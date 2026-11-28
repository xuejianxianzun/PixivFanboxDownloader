import { EVT } from '../EVT'
import { lang } from '../Lang'
import { toast } from '../Toast'
import { SettingChangeData, settings, setSetting } from './Settings'

/** 管理置顶的选项，保留单一表单控件实例 */
class PinOptions {
  /** 为设置卡片添加可通过键盘和触摸操作的置顶按钮 */
  public init(options: NodeListOf<HTMLElement>) {
    const buttons = new Map<number, HTMLButtonElement>()
    for (const option of options) {
      const no = Number(option.dataset.no)
      const button = document.createElement('button')
      button.className = 'settingsPanel_pinOption'
      button.type = 'button'
      button.innerHTML =
        '<svg class="icon" aria-hidden="true"><use href="#pin-line"></use></svg>'
      button.addEventListener('click', () => this.togglePinOption(no))
      option.append(button)
      this.bindLongPress(option, no)
      buttons.set(no, button)
    }

    const sync = () => {
      for (const [no, button] of buttons) {
        const pinned = settings.pinnedOptionsV2.includes(no)
        button.setAttribute('aria-pressed', String(pinned))
        button.title = lang.transl(pinned ? '_取消置顶' : '_置顶设置')
        button.setAttribute('aria-label', lang.transl('_置顶设置'))
      }
    }
    window.addEventListener(EVT.list.settingChange, (event) => {
      const data = (event as CustomEvent<{ data: SettingChangeData }>).detail
        .data
      if (data.name === 'pinnedOptionsV2') {
        sync()
      }
    })
    window.addEventListener(EVT.list.langChange, sync)
    sync()
  }

  /** 长按卡片标题或空白处时切换置顶，不干扰输入控件 */
  private bindLongPress(option: HTMLElement, no: number) {
    let timer = 0
    let startX = 0
    let startY = 0
    const cancel = () => window.clearTimeout(timer)
    option.addEventListener('pointerdown', (event) => {
      if (
        !event.isPrimary ||
        event.button !== 0 ||
        !(event.target instanceof Element)
      ) {
        return
      }
      const target = event.target
      if (target !== option && !target.closest('.settingNameStyle')) {
        return
      }
      startX = event.clientX
      startY = event.clientY
      timer = window.setTimeout(() => this.togglePinOption(no), 500)
    })
    for (const eventName of ['pointerup', 'pointercancel', 'pointerleave']) {
      option.addEventListener(eventName, cancel)
    }
    option.addEventListener('pointermove', (event) => {
      if (
        Math.abs(event.clientX - startX) > 4 ||
        Math.abs(event.clientY - startY) > 4
      ) {
        cancel()
      }
    })
  }

  /** 更新首页的置顶卡片 */
  private togglePinOption(no: number) {
    const pinned = settings.pinnedOptionsV2.includes(no)
    setSetting(
      'pinnedOptionsV2',
      pinned
        ? settings.pinnedOptionsV2.filter((id) => id !== no)
        : [...settings.pinnedOptionsV2, no],
    )
    toast.show(lang.transl(pinned ? '_取消置顶' : '_已置顶'))
  }
}

/** 置顶按钮由表单初始化一次 */
const pinOptions = new PinOptions()
export { pinOptions }
