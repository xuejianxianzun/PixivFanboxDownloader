import { EVT } from './EVT'
import { rightButtonManager } from './RightButtonManager'
import { pageType } from './PageType'
import { states } from './States'

// 快速抓取
class QuickCrawl {
  constructor() {
    this.addBtn()
    this.setVisible()
    this.bindEvents()
  }

  private btn!: HTMLButtonElement

  private show = true // 是否显示

  // 指定在哪些页面类型里启用
  private readonly enablePageType = [pageType.list.Post]

  /** 注册右侧的快速下载入口 */
  private addBtn() {
    this.btn = rightButtonManager.register({
      id: 'quickCrawlBtn',
      title: '_快速下载本页',
      icon: 'download',
      order: 30,
    })
  }

  private bindEvents() {
    // 点击按钮启动快速抓取
    this.btn.addEventListener(
      'click',
      () => {
        this.sendDownload()
      },
      false,
    )

    // 使用快捷键 Alt + q 启动快速抓取
    window.addEventListener(
      'keydown',
      (ev) => {
        if (this.show && ev.altKey && ev.code === 'KeyQ') {
          this.sendDownload()
        }
      },
      false,
    )

    // 页面类型改变时设置按钮的显示隐藏
    window.addEventListener(EVT.list.pageSwitch, () => {
      this.setVisible()
    })
  }

  /** 空闲时才将新任务标记为快速下载 */
  private sendDownload() {
    if (states.busy) {
      return
    }

    states.quickCrawl = true
    EVT.fire('quickCrawl')
  }

  private setVisible() {
    this.show = this.enablePageType.includes(pageType.type)
    this.btn.style.display = this.show ? 'flex' : 'none'
  }
}

new QuickCrawl()
