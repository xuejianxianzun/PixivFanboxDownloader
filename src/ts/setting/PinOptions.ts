import { EVT } from '../EVT'
import { lang } from '../Lang'
import { toast } from '../Toast'
import { settings, setSetting } from './Settings'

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
      buttons.set(no, button)
    }

    const sync = () => {
      for (const [no, button] of buttons) {
        const pinned = settings.pinnedOptionsV2.includes(no)
        button.setAttribute('aria-pressed', String(pinned))
        button.title = lang.transl(pinned ? '_取消置顶' : '_置顶设置')
      }
    }
    window.addEventListener(EVT.list.settingChange, sync)
    window.addEventListener(EVT.list.langChange, sync)
    sync()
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
