import browser from 'webextension-polyfill'
import { Config } from './Config'

/** 通过后台标签页执行 Fanbox 官方验证 */
class FanboxVerificationBackground {
  /** 同一浏览器会话只执行一个验证任务 */
  private readonly pending = new Map<string, Promise<boolean>>()

  /** 等待时间短于 Chrome Service Worker 的空闲回收时间 */
  private readonly timeout = 25000

  /** 校验验证地址，并合并同一会话中的并发请求 */
  public verify(
    redirectTo: unknown,
    sender: browser.Runtime.MessageSender,
  ): Promise<boolean> {
    const url = this.getVerificationURL(redirectTo)
    const sourceTab = sender.tab
    if (
      !url ||
      sourceTab?.id === undefined ||
      sourceTab.windowId === undefined ||
      sourceTab.windowId < 0
    ) {
      return Promise.resolve(false)
    }

    const store =
      sourceTab.cookieStoreId ||
      (Config.isFirefox ? `tab-${sourceTab.id}` : 'default')
    const key = `${sourceTab.incognito ? 'private' : 'normal'}:${store}`
    const existing = this.pending.get(key)
    if (existing) {
      return existing
    }

    const pending = this.openVerificationTab(
      url,
      sourceTab.id,
      sourceTab.windowId,
    )
      .catch(() => false)
      .finally(() => {
        if (this.pending.get(key) === pending) {
          this.pending.delete(key)
        }
      })
    this.pending.set(key, pending)
    return pending
  }

  /** 只允许打开 Fanbox 官方的 PoP 验证页面 */
  private getVerificationURL(redirectTo: unknown): string | null {
    if (typeof redirectTo !== 'string') {
      return null
    }
    try {
      const url = new URL(redirectTo, 'https://www.fanbox.cc')
      if (
        url.origin !== 'https://www.fanbox.cc' ||
        url.pathname !== '/pop' ||
        url.username ||
        url.password
      ) {
        return null
      }
      return url.href
    } catch {
      return null
    }
  }

  /** 在原标签页所属窗口和容器中打开验证页面 */
  private async openVerificationTab(
    url: string,
    sourceTabId: number,
    windowId: number,
  ): Promise<boolean> {
    const activatedTabs = new Set<number>()
    const onActivated = (info: browser.Tabs.OnActivatedActiveInfoType) => {
      if (info.windowId === windowId) {
        activatedTabs.add(info.tabId)
      }
    }
    browser.tabs.onActivated.addListener(onActivated)

    let tabId: number | undefined
    let initiallyActive = false
    try {
      const tab = await browser.tabs.create({
        url,
        active: false,
        windowId,
        openerTabId: sourceTabId,
      })
      tabId = tab.id
      if (tabId === undefined) {
        return false
      }
      initiallyActive = tab.active
      return await this.waitForVerification(tabId)
    } finally {
      try {
        if (tabId !== undefined) {
          const current = await browser.tabs.get(tabId)
          if (
            !initiallyActive &&
            !activatedTabs.has(tabId) &&
            !current.active
          ) {
            await browser.tabs.remove(tabId)
          }
        }
      } catch {
        // 用户可能已经关闭了验证标签页
      } finally {
        browser.tabs.onActivated.removeListener(onActivated)
      }
    }
  }

  /** 等待验证页跳转，无需等待跳转后的页面完全加载；超时后也让原请求重试一次 */
  private waitForVerification(tabId: number): Promise<boolean> {
    return new Promise((resolve) => {
      let finished = false
      const finish = (result: boolean) => {
        if (finished) {
          return
        }
        finished = true
        clearTimeout(timer)
        browser.tabs.onUpdated.removeListener(onUpdated)
        browser.tabs.onRemoved.removeListener(onRemoved)
        resolve(result)
      }
      const checkTab = (tab: browser.Tabs.Tab, url = tab.url) => {
        if (!url) {
          return
        }
        try {
          const current = new URL(url)
          if (
            current.origin === 'https://www.fanbox.cc' &&
            current.pathname.replace(/\/+$/, '') !== '/pop'
          ) {
            finish(true)
          }
        } catch {
          // 页面地址尚未准备好
        }
      }
      const onUpdated = (
        updatedTabId: number,
        change: browser.Tabs.OnUpdatedChangeInfoType,
        tab: browser.Tabs.Tab,
      ) => {
        if (updatedTabId === tabId) {
          checkTab(tab, change.url || tab.url)
        }
      }
      const onRemoved = (removedTabId: number) => {
        if (removedTabId === tabId) {
          finish(false)
        }
      }
      const timer = setTimeout(() => finish(true), this.timeout)

      browser.tabs.onUpdated.addListener(onUpdated)
      browser.tabs.onRemoved.addListener(onRemoved)
      browser.tabs
        .get(tabId)
        .then(checkTab)
        .catch(() => finish(false))
    })
  }
}

/** 后台验证管理器 */
const fanboxVerificationBackground = new FanboxVerificationBackground()
export { fanboxVerificationBackground }
