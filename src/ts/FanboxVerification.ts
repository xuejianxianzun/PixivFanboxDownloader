import browser from 'webextension-polyfill'
import { EVT } from './EVT'
import { lang } from './Lang'
import { log } from './Log'

/** 在内容脚本中协调 Fanbox 官方验证 */
class FanboxVerification {
  /** 当前页面正在进行的验证 */
  private pending: Promise<boolean> | null = null

  /** 本次抓取中自动验证失败的请求 */
  private failedRequest: string | null = null

  /** 开始新抓取时重置失败状态 */
  constructor() {
    window.addEventListener(EVT.list.crawlStart, () => {
      this.failedRequest = null
    })
  }

  /** 读取 Fanbox PoP 验证错误；非此错误返回 undefined，缺少验证地址返回 null */
  public async getRedirect(
    response: Response,
    requestUrl: string,
  ): Promise<string | null | undefined> {
    if (response.status !== 403) {
      return undefined
    }

    try {
      if (new URL(requestUrl).origin !== 'https://api.fanbox.cc') {
        return undefined
      }

      const data: unknown = await response.json()
      if (!data || typeof data !== 'object') {
        return undefined
      }
      const error = data as { error?: unknown; body?: unknown }
      if (error.error !== 'pop_signature_required') {
        return undefined
      }
      if (!error.body || typeof error.body !== 'object') {
        return null
      }
      const body = error.body as { redirectTo?: unknown }
      return typeof body.redirectTo === 'string' && body.redirectTo
        ? body.redirectTo
        : null
    } catch {
      return undefined
    }
  }

  /** 验证失败后，本次抓取不再反复打开验证页面 */
  public canVerify(): boolean {
    return this.failedRequest === null
  }

  /** 请求后台在同一浏览器会话中打开官方验证页面 */
  public async verify(redirectTo: string): Promise<boolean> {
    if (this.pending) {
      return this.pending
    }

    log.warning(lang.transl('_正在自动完成Fanbox验证'))
    const pending = this.sendVerificationRequest(redirectTo)
    this.pending = pending
    try {
      return await pending
    } finally {
      if (this.pending === pending) {
        this.pending = null
      }
    }
  }

  /** 限制后台响应时间，避免消息丢失时一直等待 */
  private async sendVerificationRequest(redirectTo: string): Promise<boolean> {
    let timer = 0
    try {
      const result: unknown = await Promise.race([
        browser.runtime.sendMessage({
          msg: 'verify_fanbox_pop',
          redirectTo,
        }),
        new Promise<boolean>((resolve) => {
          timer = window.setTimeout(() => resolve(false), 35000)
        }),
      ])
      return result === true
    } catch {
      return false
    } finally {
      window.clearTimeout(timer)
    }
  }

  /** 自动验证后请求成功 */
  public verified() {
    log.success(lang.transl('_Fanbox验证完成'))
  }

  /** 自动验证失败时提示用户，并避免重复打开标签页 */
  public failed(requestUrl: string) {
    if (this.failedRequest !== null) {
      return
    }
    this.failedRequest = requestUrl
    log.warning(lang.transl('_Fanbox自动验证未完成'))
  }

  /** 用户手动完成验证后，允许后续请求再次自动验证 */
  public requestSucceeded(requestUrl: string) {
    if (this.failedRequest === requestUrl) {
      this.failedRequest = null
    }
  }
}

/** 当前页面的验证管理器 */
const fanboxVerification = new FanboxVerification()
export { fanboxVerification }
