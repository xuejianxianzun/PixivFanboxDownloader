import { lang } from './Lang'
import { Colors } from './Colors'
import { Tools } from './Tools'
import { InitPageBase } from './InitPageBase'
import { API } from './API'
import { Utils } from './utils/Utils'
import { EVT } from './EVT'
import { states } from './States'
import { log } from './Log'
import { crawlInterval } from './CrawlInterval'

class InitPostPage extends InitPageBase {
  constructor() {
    super()
    this.init()
  }

  // 添加中间按钮
  protected addCrawlBtns() {
    Tools.addBtn('crawlBtns', Colors.bgBlue, '_抓取这篇投稿').addEventListener(
      'click',
      () => {
        this.readyCrawl()
      },
    )
  }

  protected initAny(): void {
    EVT.bindOnce('quickCrawl', EVT.list.quickCrawl, () => {
      if (!states.busy) {
        this.readyCrawl()
      }
    })
  }

  protected destroy() {
    Tools.clearSlot('crawlBtns')
  }

  protected nextStep() {
    this.getPostDataThreadNum = 1
    this.fetchPost()
  }

  protected async fetchPost() {
    await crawlInterval.wait()

    const url = Utils.getURLPathField(window.location.pathname, 'posts')
    try {
      const data = await API.getPost(url)
      crawlInterval.addTime()
      await this.fetchAllComments(data.body.post || data.body)
      this.afterFetchPost(data)
    } catch (error) {
      console.log(error)
      if ((error as Error).message) {
        log.error((error as Error).message)
      }
      log.error(lang.transl('_请求失败下载器会重试这个请求'))
      crawlInterval.addTime('long')
      this.fetchPost()
    }
  }
}

export { InitPostPage }
