import { EVT } from './EVT'
import { bg } from './BG'
import { Config } from './Config'
import { rightButtonManager } from './RightButtonManager'
import { LangTextKey } from './langText'
import { Colors } from './Colors'
import { theme } from './Theme'
import { lang } from './Lang'
import { toast } from './Toast'
import { Utils } from './utils/Utils'
import { DateFormat } from './utils/DateFormat'

// 日志
class Log {
  constructor() {
    // 因为日志区域限制了最大高度，可能会出现滚动条
    // 所以使用定时器，使日志总是滚动到底部
    window.setInterval(() => {
      if (this.toBottom) {
        if (!this.logContent.matches(':hover, :focus-within')) {
          this.logContent.scrollTop = this.logContent.scrollHeight
        }
        this.toBottom = false
      }
    }, 500)

    this.showLogBtn = rightButtonManager.register({
      id: 'showLogBtn',
      title: '_查看日志',
      icon: 'list',
      order: 20,
    })
    this.showLogBtn.setAttribute('aria-expanded', 'false')
    this.showLogBtn.setAttribute('aria-controls', 'fanboxLogArea')
    rightButtonManager.show(this.showLogBtn)
    this.showLogBtn.addEventListener('click', () => this.toggleLog())

    window.addEventListener(EVT.list.clearLog, () => {
      this.removeAll()
    })
  }

  /**每个日志区域显示多少条日志 */
  // 如果日志条数超出最大值，下载器会创建多个日志区域
  private max = 100

  /**最新的日志区域里的日志条数。刷新的日志不会计入 */
  private count = 0

  private logWrap = document.createElement('div') // 日志容器的区域，当日志条数很多时，会产生多个日志容器。默认是隐藏的（display: none）
  private activeLogWrapID = 'logWrap' // 当前活跃的日志容器的 id，也是最新的一个日志容器
  private logContent = document.createElement('div') // 日志的主体区域，始终指向最新的那个日志容器内部
  private logContentClassName = 'logContent' // 日志主体区域的类名
  private logWrapClassName = 'logWrap' // 日志容器的类名，只负责样式
  private logWrapFlag = 'logWrapFlag' // 日志容器的标志，当需要查找日志区域时，使用这个类名而不是 logWrap，因为其他元素可能也具有 logWrap 类名，以应用其样式。
  /** 显示或隐藏日志的右侧按钮 */
  private showLogBtn: HTMLButtonElement

  /** 各日志分块共用的容器 */
  private logArea?: HTMLDivElement

  /** 最后一个分块下方的日志操作按钮 */
  private logButtons?: HTMLDivElement

  /**储存会刷新的日志所使用的元素（插槽），可以传入 key 来区分多个刷新区域 */
  // 每个刷新区域使用一个 span 元素，里面的文本会变化
  // 通常用于显示进度，例如 0/10, 1/10, 2/10... 10/10
  // 如果不传入 key，那么所有的刷新内容会共用 default 插槽
  private slots: { [key: string]: HTMLElement } = {
    default: document.createElement('span'),
  }

  private toBottom = false // 指示是否需要把日志滚动到底部。当有日志被添加或刷新，则为 true。滚动到底部之后复位到 false，避免一直滚动到底部。

  /**不同日志等级的文字颜色 */
  private readonly levelColor = [
    'inherit',
    Colors.textSuccess,
    Colors.textWarning,
    Colors.textError,
  ]

  /**
  添加一条日志
  @param str 日志文本，可以是 HTML
  @param level 日志等级。0: normal, 1: success, 2: warning, 3: error
  @param key 每个 key 对应一条专用的日志插槽（一个 span 元素）。

  不传入 key 时，每次调用都会新增一条日志。
  传入 key 时，不会新增日志，而是把这条日志输出到 key 对应的插槽里，替换掉该插槽之前的内容。通常用于刷新进度，例如 0/10, 1/10 ... 10/10。如果插槽还不存在，会创建它。
  注意：传入 key 的日志不计入日志条数，也不会触发"日志条数达到上限后创建新日志区域"的逻辑。
  */
  private add(str: string, level: number, key = '') {
    this.createLogArea()
    let span = document.createElement('span')
    if (key) {
      // 为需要刷新的日志使用插槽
      if (this.slots[key] === undefined) {
        this.slots[key] = span
      } else {
        span = this.slots[key]
      }
    } else {
      this.count++

      // 如果页面上的日志条数超过指定数量，则生成一个新的日志区域
      // 因为日志数量太多的话会占用很大的内存。同时显示 8000 条日志可能占用接近 1 GB 的内存
      if (this.count >= this.max) {
        // 移除 id 属性，也就是 this.activeLogWrapID
        // 下次输出日志时查找不到这个 id，就会新建一个日志区域
        this.logWrap.removeAttribute('id')
        // 滚动到底部
        this.logContent.scrollTop = this.logContent.scrollHeight
      }
    }

    // 保留链接里的参数名称，避免裸 & 被识别成 HTML 实体。
    span.innerHTML = str.replace(/&(?![a-zA-Z0-9#]+;)/g, '&amp;')

    span.style.color = this.levelColor[level]

    span.appendChild(document.createElement('br'))

    this.logContent.appendChild(span)
    this.toBottom = true // 需要把日志滚动到底部
  }

  /** 输出普通日志 */
  public log(str: string, key = '') {
    this.add(str, 0, key)
  }

  /** 输出绿色日志，常用于任务开始、任务完成的提示 */
  public success(str: string, key = '') {
    this.add(str, 1, key)
  }

  /** 输出黄色日志，常用于重要提醒、警告信息 */
  public warning(str: string, key = '') {
    this.add(str, 2, key)
  }

  /** 输出红色日志，用于错误信息 */
  public error(str: string, key = '') {
    this.add(str, 3, key)
  }

  /**将一条刷新的日志持久化 */
  // 例如当某个进度显示到 10/10 的时候，就不会再变化了，此时应该将其持久化
  // 其实就是下载器解除了对它的引用，这样它的内容就不会再变化了
  // 并且下载器会为这个 key 生成一个新的 span 元素待用
  public persistentRefresh(key: string) {
    if (key) {
      this.slots[key] = document.createElement('span')
    }
  }

  /**创建新的日志区域 */
  private createLogArea() {
    // 先检查是否存在日志区域
    let test = document.getElementById(this.activeLogWrapID)

    // 创建日志区域
    if (test === null) {
      this.count = 0

      const logWrap = document.createElement('div')
      logWrap.id = this.activeLogWrapID
      logWrap.classList.add(this.logWrapClassName, this.logWrapFlag)
      const logContent = document.createElement('div')
      logContent.classList.add(this.logContentClassName, 'beautify_scrollbar')
      logWrap.append(logContent)

      const firstLog = !this.logArea?.querySelector(`.${this.logWrapFlag}`)
      if (!this.logArea) {
        this.logArea = document.createElement('div')
        this.logArea.className = 'logArea'
        this.logArea.id = 'fanboxLogArea'
        if (Config.mobile) {
          this.logArea.classList.add('mobile')
        }
        this.logArea.innerHTML = '<div class="xzbgMask"></div>'
        document.body.prepend(this.logArea)
        theme.register(this.logArea)
        bg.useBG(this.logArea)
        this.logButtons = this.createLogButtons()
        this.logArea.append(this.logButtons)
      }
      this.logWrap = logWrap
      this.logContent = logContent
      this.logArea.insertBefore(logWrap, this.logButtons ?? null)
      if (firstLog) {
        this.setLogVisible(true)
      }
    }
  }

  /** 创建日志的导出、复制和清空按钮 */
  private createLogButtons() {
    const wrap = document.createElement('div')
    wrap.className = 'logButtons'
    const actions: [LangTextKey, () => void][] = [
      ['_导出日志', () => this.exportLogs()],
      ['_复制日志', () => void this.copyLogs()],
      [
        '_清空日志',
        () => {
          EVT.fire('clearLog')
          this.showLogBtn.focus({ preventScroll: true })
          toast.success(lang.transl('_日志已清空'))
        },
      ],
    ]
    for (const [label, run] of actions) {
      const button = document.createElement('button')
      button.type = 'button'
      button.className = 'logActionBtn'
      button.dataset.xztext = label
      button.addEventListener('click', run)
      wrap.append(button)
    }
    lang.register(wrap)
    return wrap
  }

  /** 将日志内容按显示顺序复制为纯文本 */
  private async copyLogs() {
    const logs = Array.from(
      this.logArea?.querySelectorAll<HTMLElement>(
        `.${this.logContentClassName}`,
      ) ?? [],
      (content) => content.innerText.replace(/\n$/, ''),
    )
    try {
      await navigator.clipboard.writeText(logs.join('\n'))
      toast.success(lang.transl('_已复制到剪贴板'))
    } catch {
      toast.error(lang.transl('_写入剪贴板失败'))
    }
  }

  /** 在需要时先滚动到日志区域，否则隐藏日志 */
  private toggleLog() {
    if (!this.logArea?.querySelector(`.${this.logWrapFlag}`)) {
      toast.warning(lang.transl('_没有日志'))
      return
    }
    const rect = this.logArea.getBoundingClientRect()
    if (
      this.logArea.hidden ||
      rect.bottom <= 0 ||
      rect.top >= window.innerHeight
    ) {
      this.setLogVisible(true)
      this.logArea.scrollIntoView({ block: 'start' })
    } else {
      this.setLogVisible(false)
    }
  }

  /** 同步日志区和右侧按钮的可访问状态 */
  private setLogVisible(show: boolean) {
    if (this.logArea) {
      this.logArea.hidden = !show
      this.showLogBtn.setAttribute('aria-expanded', String(show))
    }
  }

  /**把当前日志区域里的日志导出为 html 文件 */
  private exportLogs() {
    const allLogWrap = document.querySelectorAll(
      `.${this.logWrapFlag}`,
    ) as NodeListOf<HTMLDivElement>
    const logs: string[] = []
    for (const wrap of allLogWrap) {
      const content = wrap.querySelector(
        `.${this.logContentClassName}`,
      ) as HTMLDivElement
      if (content) {
        logs.push(content.innerHTML)
      }
    }

    // 没有日志时不导出
    if (logs.length === 0) {
      return
    }

    const fileName = `log-${Utils.replaceUnsafeStr(
      document.title || 'fanbox',
    )}-${DateFormat.format(new Date(), 'YYYY-MM-DD hh-mm-ss')}.html`

    const html = `<!DOCTYPE html>
        <html>
        <body>
        <div id="logWrap">
        ${logs.join('\n')}
        </div>
        </body>
        </html>`

    const blob = new Blob([html], {
      type: 'text/html',
    })
    const url = URL.createObjectURL(blob)
    Utils.downloadFile(url, fileName)

    toast.success(lang.transl('_导出日志成功'), {
      position: 'center',
    })
  }

  /** 清除日志分块及其进度插槽，下次输出时再显示日志 */
  public removeAll() {
    this.logArea
      ?.querySelectorAll(`.${this.logWrapFlag}`)
      .forEach((wrap) => wrap.remove())
    if (this.logArea) {
      this.setLogVisible(false)
    }
    this.slots = {}
    this.count = 0
  }
}

const log = new Log()
export { log }
