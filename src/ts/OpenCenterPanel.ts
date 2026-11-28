import { EVT } from './EVT'
import { lang } from './Lang'
import { rightButtonManager } from './RightButtonManager'

// 页面右侧的按钮，点击可以打开设置面板
class OpenCenterPanel {
  constructor() {
    this.addBtn()
    this.show()
    this.bindEvents()
  }

  /** 设置面板的打开与关闭按钮 */
  private btn: HTMLButtonElement = document.createElement('button')

  /**设置面板是否处于显示状态 */
  private panelOpened = false

  /** 注册右侧的设置面板按钮 */
  private addBtn() {
    this.btn = rightButtonManager.register({
      id: 'openCenterPanelBtn',
      title: '_显示下载面板',
      icon: 'open',
      order: 10,
    })
    this.btn.setAttribute('aria-controls', 'fanboxSettingsPanel')
    this.btn.setAttribute('aria-expanded', 'false')
  }

  /** 切换面板并同步按钮状态 */
  private bindEvents() {
    // 这里阻止事件冒泡是为了配合 CenterPanel 的“点击页面其他部分隐藏 CenterPanel”的效果
    this.btn.addEventListener('click', (e) => {
      e.stopPropagation()
      if (this.panelOpened) {
        EVT.fire('closeCenterPanel')
      } else {
        EVT.fire('openCenterPanel')
      }
    })

    window.addEventListener(EVT.list.centerPanelOpened, () => {
      this.panelOpened = true
      this.btn.dataset.xztitle = '_隐藏下载面板'
      this.btn.title = lang.transl('_隐藏下载面板')
      this.btn.setAttribute('aria-expanded', 'true')
    })

    window.addEventListener(EVT.list.centerPanelClosed, () => {
      this.panelOpened = false
      this.btn.dataset.xztitle = '_显示下载面板'
      this.btn.title = lang.transl('_显示下载面板')
      this.btn.setAttribute('aria-expanded', 'false')
    })
  }

  /** 显示侧边入口，无论面板是否打开 */
  private show() {
    rightButtonManager.show(this.btn)
  }
}

new OpenCenterPanel()
