import { EVT } from './EVT'
import { lang } from './Lang'
import { store } from './Store'
import { Utils } from './utils/Utils'
import { Config } from './Config'
import { msgBox } from './MsgBox'
import { toast } from './Toast'
import { theme } from './Theme'
import { Tools } from './Tools'
import { bg } from './BG'

export type OutputData = {
  content: string
  title: string
}

// 输出面板
class OutputPanel {
  constructor() {
    this.addOutPutPanel()

    theme.register(this.outputPanel)
    lang.register(this.outputPanel)
    bg.useBG(this.outputPanel)

    this.bindEvents()
  }

  private outputPanel!: HTMLDivElement // 输出面板

  private outputTitle!: HTMLDivElement // 标题容器

  private outputContent!: HTMLDivElement // 内容容器

  private copyBtn!: HTMLButtonElement

  /** 关闭输出的原生按钮 */
  private closeBtn!: HTMLButtonElement
  /** 打开输出前聚焦的控件 */
  private previousFocus?: HTMLElement

  private bindEvents() {
    this.closeBtn.addEventListener('click', () => {
      this.close()
    })

    this.outputPanel.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        this.close()
      }
    })

    this.outputPanel.addEventListener('click', (e) => {
      const ev = e || window.event
      ev.stopPropagation()
    })

    document.addEventListener('click', () => {
      if (this.outputPanel.style.display !== 'none') {
        this.close()
      }
    })

    window.addEventListener(EVT.list.closeCenterPanel, () => {
      this.close()
    })

    // 复制输出内容
    this.copyBtn.addEventListener('click', () => {
      const selection = window.getSelection()
      if (!selection) {
        return
      }
      const range = document.createRange()
      range.selectNodeContents(this.outputContent)
      selection.removeAllRanges()
      selection.addRange(range)
      if (document.execCommand('copy')) {
        selection.removeAllRanges()
        toast.success(lang.transl('_已复制到剪贴板'))
      } else {
        toast.error(lang.transl('_写入剪贴板失败'))
      }
    })

    window.addEventListener(EVT.list.output, (ev: CustomEventInit) => {
      this.output(ev.detail.data)
    })
  }

  private addOutPutPanel() {
    const html = `
    <div class="outputWrap" role="dialog" aria-labelledby="fanboxOutputTitle">
    <div class="xzbgMask"></div>
    <div class="outputHeader">
      <div class="outputTitle" id="fanboxOutputTitle" data-xztext="_输出信息"></div>
      <button class="outputClose" type="button" data-xztitle="_关闭">
        <svg class="icon" aria-hidden="true"><use href="#close"></use></svg>
      </button>
    </div>
    <div class="outputContent beautify_scrollbar"></div>
    <div class="outputFooter">
    <button class="outputCopy hasRippleAnimation" type="button">
      <span data-xztext="_复制"></span>
      <span class="ripple"></span>
    </button>
    </div>
    </div>
    `
    document.body.insertAdjacentHTML('beforebegin', html)

    this.outputPanel = document.querySelector('.outputWrap')! as HTMLDivElement

    // 在移动端上为输出面板添加 mobile 标记，以应用移动端样式
    Config.mobile && this.outputPanel.classList.add('mobile')

    this.outputTitle = this.outputPanel.querySelector(
      '.outputTitle',
    )! as HTMLDivElement

    this.outputContent = this.outputPanel.querySelector(
      '.outputContent',
    )! as HTMLDivElement

    this.copyBtn = this.outputPanel.querySelector(
      '.outputCopy',
    )! as HTMLButtonElement

    this.closeBtn = this.outputPanel.querySelector(
      '.outputClose',
    )! as HTMLButtonElement
  }

  // 输出内容
  private output(data: OutputData) {
    if (!data.content) {
      return toast.error(lang.transl('_没有数据可供使用'))
    }

    if (store.result.length < Config.outputMax) {
      this.copyBtn.disabled = false
      lang.updateText(this.outputTitle, data.title)
      this.outputContent.innerHTML = data.content
      if (
        this.outputPanel.style.display !== 'block' &&
        document.activeElement instanceof HTMLElement
      ) {
        this.previousFocus = document.activeElement
      }
      this.outputPanel.style.display = 'block'
      this.closeBtn.focus({ preventScroll: true })
    } else {
      // 如果结果较多，则不直接输出，改为保存 txt 文件
      const file = new Blob([data.content], {
        type: 'text/plain',
      })
      const url = URL.createObjectURL(file)
      const fileName = `output-fanbox-${Tools.formatDateTimeInFilename()}.txt`
      Utils.downloadFile(url, fileName)

      this.copyBtn.disabled = true
      msgBox.warning(lang.transl('_输出内容太多已经为你保存到文件'))
    }
  }

  // 关闭输出面板
  private close() {
    const restoreFocus = this.outputPanel.contains(document.activeElement)
    this.outputPanel.style.display = 'none'
    this.outputContent.innerHTML = ''
    lang.updateText(this.outputTitle, '_输出信息')
    if (restoreFocus) {
      this.previousFocus?.focus({ preventScroll: true })
    }
    this.previousFocus = undefined
  }
}

new OutputPanel()
