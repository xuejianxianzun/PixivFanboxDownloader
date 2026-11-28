import { EVT } from '../EVT'
import { lang } from '../Lang'
import { LangTextKey } from '../langText'
import { Utils } from '../utils/Utils'
import { settings, setSetting } from './Settings'
import { SettingsForm } from './SettingsForm'

type DownloadSummaryState = 'start' | 'loading' | 'pause' | 'stop' | 'complete'

/** 在设置面板上始终显示的下载摘要区域 */
class SettingsPanelDownloadSummary {
  constructor(wrap: HTMLDivElement, form: SettingsForm) {
    this.wrap = wrap
    this.form = form

    this.stateSVG = this.wrap.querySelector(
      '.settingsPanel_downloadSummaryStateIcon',
    ) as SVGSVGElement
    this.progress = this.wrap.querySelector(
      '.settingsPanel_downloadSummaryProgress',
    ) as HTMLSpanElement
    this.stateIconUse = this.wrap.querySelector(
      '.settingsPanel_downloadSummaryStateIcon use',
    ) as SVGUseElement

    this.bindEvents()
    this.update(0, 0)
  }

  /** 下载摘要容器 */
  private wrap: HTMLDivElement
  /** 包含现有下载操作的表单 */
  private form: SettingsForm
  /** 表示下载状态的图标 */
  private stateSVG: SVGSVGElement
  /** 显示完成数和总数 */
  private progress: HTMLSpanElement
  /** 图标引用，可随状态修改 */
  private stateIconUse: SVGUseElement
  /** 当前下载状态 */
  private state: DownloadSummaryState = 'start'

  /** 将摘要按钮连接到下载操作并同步状态 */
  private bindEvents() {
    this.wrap
      .querySelector('#settingsPanelSummaryStart')
      ?.addEventListener('click', () => this.clickRealButton('.startDownload'))
    this.wrap
      .querySelector('#settingsPanelSummaryPause')
      ?.addEventListener('click', () => this.clickRealButton('.pauseDownload'))
    this.wrap
      .querySelector('#settingsPanelSummaryStop')
      ?.addEventListener('click', () => this.clickRealButton('.stopDownload'))

    window.addEventListener(EVT.list.langChange, () => {
      this.setState(this.state)
    })
    window.addEventListener(EVT.list.crawlStart, () => this.update(0, 0))
    window.addEventListener(EVT.list.downloadProgress, (event) => {
      const { downloaded, total } = (
        event as CustomEvent<{ data: { downloaded: number; total: number } }>
      ).detail.data
      this.update(downloaded, total)
    })
    ;[EVT.list.crawlStart, EVT.list.crawlFinish].forEach((eventName) => {
      window.addEventListener(eventName, () => {
        this.setState('start')
      })
    })

    window.addEventListener(EVT.list.resume, () => {
      this.setState('pause')
    })

    window.addEventListener(EVT.list.downloadStart, () => {
      this.setState('loading')
    })
    window.addEventListener(EVT.list.downloadPause, () => {
      this.setState('pause')
    })
    window.addEventListener(EVT.list.downloadStop, () => {
      this.setState('stop')
    })
    window.addEventListener(EVT.list.downloadComplete, () => {
      this.setState('complete')
    })
    ;[EVT.list.crawlFinish, EVT.list.resume, EVT.list.downloadStart].forEach(
      (eventName) => {
        window.addEventListener(eventName, () => {
          this.expandHomeDownloadSection()
        })
      },
    )
  }

  /** 显示已有下载任务及其进度 */
  private update(downloaded: number, total: number) {
    this.progress.textContent = `${downloaded} / ${total}`
    this.wrap.style.display = total > 0 ? 'flex' : 'none'

    if (total === 0) {
      this.setState('start')
      return
    }

    if (downloaded >= total) {
      this.setState('complete')
      return
    }

    if (this.state === 'complete') {
      this.setState('start')
    }
  }

  /** 为下载状态选择对应的图标和名称 */
  private setState(state: DownloadSummaryState) {
    this.state = state
    switch (state) {
      case 'loading':
        this.setSummaryState('_正在下载中', 'loading')
        return
      case 'pause':
        this.setSummaryState('_已暂停', 'pause')
        return
      case 'stop':
        this.setSummaryState('_已停止', 'stop')
        return
      case 'complete':
        this.setSummaryState('_下载完毕', 'complete')
        return
      default:
        this.setSummaryState('_未开始下载', 'start')
        return
    }
  }

  /** 更新图标及其可访问名称 */
  private setSummaryState(textKey: LangTextKey, iconId: string) {
    this.stateSVG.classList.toggle('is-loading', iconId === 'loading')
    this.wrap.dataset.state = this.state
    this.stateSVG.setAttribute('aria-hidden', 'false')
    this.stateSVG.setAttribute('role', 'img')
    this.stateSVG.setAttribute('aria-label', lang.transl(textKey))
    this.stateIconUse.setAttribute('xlink:href', `#${iconId}`)
  }

  /** 在任务可用时展开首页下载区域 */
  private expandHomeDownloadSection() {
    if (settings.expandedCards.home?.downloadArea !== false) {
      return
    }

    const nextExpandedCards = Utils.deepCopy(settings.expandedCards)
    ;(nextExpandedCards.home ??= {}).downloadArea = true
    setSetting('expandedCards', nextExpandedCards)
  }

  /** 复用下载区现有的操作按钮 */
  private clickRealButton(selector: string) {
    const button = this.form.querySelector(selector) as HTMLButtonElement | null
    button?.click()
  }
}

export { SettingsPanelDownloadSummary }
