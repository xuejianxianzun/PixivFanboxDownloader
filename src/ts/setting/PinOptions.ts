import { EVT } from '../EVT'
import { lang } from '../Lang'
import { toast } from '../Toast'
import { Utils } from '../utils/Utils'
import { SettingChangeData, settings, setSetting } from './Settings'

/** 管理置顶的选项，保留单一表单控件实例 */
class PinOptions {
  /** 为设置卡片绑定长按手势并同步置顶样式 */
  public init(options: NodeListOf<HTMLElement>) {
    for (const option of options) {
      this.bindLongPress(option, Number(option.dataset.no))
    }

    const sync = () => {
      for (const option of options) {
        option.classList.toggle(
          'pinned',
          settings.pinnedOptionsV2.includes(Number(option.dataset.no)),
        )
      }
    }
    window.addEventListener(EVT.list.settingChange, (event) => {
      const data = (event as CustomEvent<{ data: SettingChangeData }>).detail
        .data
      if (data.name === 'pinnedOptionsV2') {
        sync()
      }
    })
    sync()
  }

  /** 长按设置卡片时切换置顶 */
  private bindLongPress(option: HTMLElement, no: number) {
    Utils.longPress(option, (event) => {
      if (this.isTextInput(event.target)) {
        return
      }

      this.togglePinOption(no)
    })
  }

  /** 判断长按是否发生在输入框等元素里
   *
   * 这些元素上的长按通常是想选择文本（或调出上下文菜单），不应该被当成「长按设置项」处理
   */
  private isTextInput(target: EventTarget | null) {
    if (!(target instanceof Element)) {
      return false
    }

    return !!target.closest(
      'input, textarea, select, [contenteditable="true"], [contenteditable=""]',
    )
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
    if (pinned) {
      toast.warning(lang.transl('_取消置顶'))
    } else {
      toast.success(lang.transl('_已置顶'))
    }
  }
}

/** 置顶手势由表单初始化一次 */
const pinOptions = new PinOptions()
export { pinOptions }
