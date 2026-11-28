import { EVT } from './EVT'
import { Colors } from './Colors'
import { lang } from './Lang'
import { bg } from './BG'
import { Config } from './Config'
import { theme } from './Theme'

interface MsgOptional {
  btn?: string
  title?: string
  color?: string
}

export interface Msg {
  title?: string
  msg: string
  btn?: string
  color?: string
}

// 简单的消息框
class MsgBox {
  constructor() {
    this.bindEvents()
  }

  private readonly typeColor: {
    [key: string]: Colors
  } = {
    success: Colors.textSuccess,
    warning: Colors.textWarning,
    error: Colors.textError,
  }

  private bindEvents() {
    window.addEventListener(EVT.list.showMsg, (ev: CustomEventInit) => {
      const msg = ev.detail.data as Msg
      this.create(msg)
    })
  }

  private onceFlags: string[] = []

  /** 在当前标签页中只会显示一次的消息。
   *
   * 如果要再次显示该消息，需要先手动调用 resetOnce() 方法清除该标记，然后再次显示消息
   */
  public once(
    flag: string,
    msg: string,
    type: 'show' | 'warning' | 'success' | 'error' = 'show',
    arg?: MsgOptional,
  ) {
    if (this.onceFlags.includes(flag)) {
      return
    }
    this.onceFlags.push(flag)

    switch (type) {
      case 'show':
        this.show(msg, arg)
        break
      case 'warning':
        this.warning(msg, arg)
        break
      case 'success':
        this.success(msg, arg)
        break
      case 'error':
        this.error(msg, arg)
        break
      default:
        this.show(msg, arg)
        break
    }
  }

  /**
   * 清除某个 once 标记，使其对应的消息可以再次显示
   */
  public resetOnce(flag: string) {
    const index = this.onceFlags.findIndex((str) => str === flag)
    if (index > -1) {
      this.onceFlags.splice(index)
    }
  }

  public show(msg: string, arg?: MsgOptional) {
    this.create(Object.assign({}, arg, { msg: msg }))
  }

  public success(msg: string, arg?: MsgOptional) {
    this.create(
      Object.assign({ color: this.typeColor.success }, arg, { msg: msg }),
    )
  }

  public warning(msg: string, arg?: MsgOptional) {
    this.create(
      Object.assign({ color: this.typeColor.warning }, arg, { msg: msg }),
    )
  }

  public error(msg: string, arg?: MsgOptional) {
    this.create(
      Object.assign({ color: this.typeColor.error }, arg, { msg: msg }),
    )
  }

  /** 创建消息框并让关闭按钮接收键盘焦点 */
  private create(data: Msg) {
    const wrap = document.createElement('div')
    const previousFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : undefined
    wrap.classList.add('xz_msg_box')
    wrap.setAttribute('role', 'dialog')
    wrap.setAttribute('aria-label', data.title || Config.appName)
    // 在移动端上为消息框添加 mobile 标记，以应用移动端样式
    Config.mobile && wrap.classList.add('mobile')

    let colorStyle = ''
    if (data.color) {
      colorStyle = `style="color:${data.color}"`
    }

    wrap.innerHTML = `
        <div class="xzbgMask"></div>
        <p class="title" ${colorStyle}>${data.title || Config.appName}</p>
        <div class="content" ${colorStyle}>${data.msg}</div>
        <button class="btn" type="button">${
          data.btn || lang.transl('_确定')
        }</button>
      `

    theme.register(wrap)
    lang.register(wrap)

    const btn = wrap.querySelector('.btn') as HTMLButtonElement

    const close = () => {
      const restoreFocus = wrap.contains(document.activeElement)
      wrap.remove()
      window.removeEventListener(EVT.list.closeCenterPanel, close)
      if (restoreFocus) {
        previousFocus?.focus({ preventScroll: true })
      }
    }

    wrap.addEventListener('click', (event) => event.stopPropagation())
    wrap.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        close()
      }
    })
    btn.addEventListener('click', close)
    window.addEventListener(EVT.list.closeCenterPanel, close)

    document.body.append(wrap)
    btn.focus()

    bg.useBG(wrap)
  }
}

const msgBox = new MsgBox()
export { msgBox }
