import browser from 'webextension-polyfill'
import { bg } from '../BG'
import { BoldKeywords } from '../BoldKeywords'
import { Config } from '../Config'
import { EVT } from '../EVT'
import { lang } from '../Lang'
import { msgBox } from '../MsgBox'
import { theme } from '../Theme'
import { states } from '../States'
import { LangTextKey } from '../langText'
import { PageId, PageIds } from './SettingsPanelTypes'

/** 侧边导航里一个导航项的展示配置 */
type NavItemConfig = {
  /** 导航文案对应的 langText key */
  textKey: LangTextKey
  /** 图标的 id（不含 #） */
  lineIcon: string
  /** 是否默认隐藏该导航项 */
  hidden?: boolean
}

/** 侧边导航项的配置。key 与 PageIds 相同，所以新增/删除页面时，类型检查会提示这里需要同步修改 */
const navItemConfigs: Record<PageId, NavItemConfig> = {
  home: { textKey: '_首页_Home', lineIcon: 'home-line' },
  filter: { textKey: '_筛选', lineIcon: 'filter-line' },
  naming: { textKey: '_命名', lineIcon: 'rename-line' },
  download: { textKey: '_下载', lineIcon: 'download-line' },
  general: { textKey: '_通用', lineIcon: 'setting-line' },
  help: { textKey: '_帮助', lineIcon: 'help' },
  search: { textKey: '_搜索', lineIcon: 'search-line', hidden: true },
}

/** 设置面板的外壳 */
// - 负责 shell HTML 渲染
// - 顶部/侧边导航外壳结构
// - 语言 class 切换
// - Alt+X、点击图标开关面板
// - shell 级别的打开/关闭事件
// - sponsor 按钮、点击空白关闭等全局事件
class SettingsPanelShell {
  /** 已创建的设置面板外壳 */
  private static shell?: HTMLDivElement
  /** 支持的界面语言样式类 */
  private static allLangFlag: string[] = []
  /** 合并同一帧中的内容尺寸变化 */
  private static heightFrame = 0

  /** 创建面板并绑定事件 */
  public static init() {
    if (this.shell) {
      return this.shell
    }

    const LogoURL = browser.runtime.getURL('icon/logo128.png')
    const centerPanelHTML = `
      <div id="fanboxSettingsPanel" class="centerWrap ${'lang_' + lang.type}" role="dialog" aria-labelledby="settingsPanelTitle" tabindex="-1">
        <div class="centerWrap_head">
          <div class="settingsPanel_headerMain">
            <div class="settingsPanel_brand">
              <img class="settingsPanel_logo" src="${LogoURL}" alt="">
              <span class="settingsPanel_brandName" id="settingsPanelTitle">${Config.appName}</span>
            </div>

            <button class="centerWrap_top_btn centerWrap_searchBtnMobile" id="settingsPanelMobileSearchBtn" type="button" aria-expanded="false" data-xztitle="_搜索">
              <svg class="icon" aria-hidden="true">
                <use xlink:href="#search-in-searchbar"></use>
              </svg>
            </button>

            <button class="centerWrap_top_btn settingsPanel_expandAll centerWrap_expandAll_mobile" type="button" data-xztitle="_展开折叠所有区域">
              <svg class="icon settingsPanel_expandIcon" aria-hidden="true">
                <use xlink:href="#arrow-up"></use>
              </svg>
            </button>

            <button class="centerWrap_top_btn centerWrap_close centerWrap_close_mobile" type="button" data-xztitle="_关闭">
              <svg class="icon" aria-hidden="true">
                <use xlink:href="#close"></use>
              </svg>
            </button>
          </div>

          <div class="settingsPanel_headerActions">
            <div class="settingsPanel_headerSearch">
              <div class="settingsPanel_searchBar">
                <svg class="icon settingsPanel_searchIcon" aria-hidden="true">
                  <use xlink:href="#search-in-searchbar"></use>
                </svg>
                <input id="settingsPanelSearchInput" type="search" data-xzplaceholder="_搜索设置" data-xztitle="_搜索设置">
                <button class="settingsPanel_clearSearch" id="settingsPanelClearSearch" type="button" data-xztitle="_清除">
                  <svg class="icon" aria-hidden="true">
                    <use xlink:href="#close"></use>
                  </svg>
                </button>
              </div>
            </div>

            <button class="centerWrap_top_btn settingsPanel_expandAll centerWrap_expandAll_pc" id="settingsPanelToggleExpand" type="button" data-xztitle="_展开折叠所有区域">
              <svg class="icon settingsPanel_expandIcon" aria-hidden="true">
                <use xlink:href="#arrow-up"></use>
              </svg>
            </button>

            <div class="settingsPanel_headerMinor">
              <button class="centerWrap_top_btn settingsPanel_sponsorBtn" id="settingsPanelSponsor" type="button" data-xztitle="_赞助我">
                <svg class="icon" aria-hidden="true">
                  <use xlink:href="#heart-line"></use>
                </svg>
              </button>
            </div>

            <div class="settingsPanel_headerClose">
              <button class="centerWrap_top_btn centerWrap_close centerWrap_close_pc" type="button" data-xztitle="_关闭">
                <svg class="icon" aria-hidden="true">
                  <use xlink:href="#close"></use>
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div class="centerWrap_con">
          <aside class="settingsPanel_sidebar beautify_scrollbar">
            <nav class="settingsPanel_nav">
              ${this.createNavItems()}
            </nav>

            <div class="settingsPanel_downloadSummary" id="settingsPanelDownloadSummary">
              <div class="settingsPanel_downloadSummaryStatus">
                <svg class="icon settingsPanel_downloadSummaryStateIcon" aria-hidden="true">
                  <use xlink:href="#start"></use>
                </svg>
                <span class="settingsPanel_downloadSummaryProgress">0 / 0</span>
              </div>

              <div class="settingsPanel_downloadSummaryActions">
                <button class="settingsPanel_downloadSummaryBtn" id="settingsPanelSummaryStart" type="button" data-xztitle="_开始下载">
                  <svg class="icon" aria-hidden="true"><use xlink:href="#start"></use></svg>
                </button>
                <button class="settingsPanel_downloadSummaryBtn" id="settingsPanelSummaryPause" type="button" data-xztitle="_暂停下载">
                  <svg class="icon" aria-hidden="true"><use xlink:href="#pause"></use></svg>
                </button>
                <button class="settingsPanel_downloadSummaryBtn" id="settingsPanelSummaryStop" type="button" data-xztitle="_停止下载">
                  <svg class="icon" aria-hidden="true"><use xlink:href="#stop"></use></svg>
                </button>
              </div>
            </div>
          </aside>

          <div class="settingsPanel_main beautify_scrollbar">
            <slot data-name="form"></slot>
          </div>
        </div>
      </div>
    `

    document.body.insertAdjacentHTML('afterbegin', centerPanelHTML)
    this.shell = document.body.firstElementChild as HTMLDivElement
    if (!this.shell) {
      throw new Error('SettingsPanel shell not found')
    }

    this.observeContentHeight()
    this.bindResponsiveLayout()
    if (Config.mobile) {
      document.body.classList.add('mobile')
    }

    theme.register(this.shell)
    lang.register(this.shell)
    bg.useBG(this.shell)
    new BoldKeywords(this.shell)

    this.allLangFlag = lang.langTypes.map((type) => 'lang_' + type)
    this.setLangFlag()
    this.bindEvents()
    return this.shell
  }

  /** 获取面板外壳 */
  public static get() {
    return this.init()
  }

  /** 遍历 PageIds，用 navItemConfigs 里的配置生成全部导航项。这样导航项的顺序和数量始终与 PageIds 一致 */
  private static createNavItems() {
    const indent = ' '.repeat(14)
    return PageIds.map((page) =>
      this.createNavItem(page, navItemConfigs[page]),
    ).join('\n' + indent)
  }

  /** 生成单个导航按钮 */
  private static createNavItem(page: PageId, config: NavItemConfig) {
    const { textKey, lineIcon, hidden = false } = config
    const hiddenStr = hidden ? 'hidden' : ''
    return `<button class="settingsPanel_navItem hasRippleAnimation" data-page="${page}" type="button" ${hiddenStr}>
        <span class="settingsPanel_navIconWrap" aria-hidden="true">
          <svg class="icon settingsPanel_navIcon">
            <use xlink:href="#${lineIcon}"></use>
          </svg>
        </span>
        <span class="settingsPanel_navText" data-xztext="${textKey}"></span>
        <span class="ripple"></span>
      </button>`
  }

  /** 同步面板的语言样式类 */
  private static setLangFlag() {
    const shell = this.get()
    this.allLangFlag.forEach((flag) => {
      shell.classList.remove(flag)
    })
    shell.classList.add('lang_' + lang.type)
  }

  /** 绑定面板显隐消息和头部按钮 */
  private static bindEvents() {
    const shell = this.get()

    browser.runtime.onMessage.addListener((msg: unknown) => {
      if (
        msg &&
        typeof msg === 'object' &&
        'msg' in msg &&
        msg.msg === 'click_icon'
      ) {
        this.toggle()
      }
    })

    // 延续扩展现有的 Alt + X 快捷键。
    window.addEventListener('keydown', (event) => {
      if (event.altKey && event.code === 'KeyX' && !event.repeat) {
        this.toggle()
      }
    })

    shell.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !event.defaultPrevented) {
        EVT.fire('closeCenterPanel')
      }
    })

    shell
      .querySelectorAll('.centerWrap_close')
      .forEach((button) =>
        button.addEventListener('click', () => EVT.fire('closeCenterPanel')),
      )

    {
      const mobileSearchBtn = shell.querySelector(
        '#settingsPanelMobileSearchBtn',
      ) as HTMLButtonElement | null
      const headerSearch = shell.querySelector(
        '.settingsPanel_headerSearch',
      ) as HTMLElement | null
      const searchInput = shell.querySelector(
        '#settingsPanelSearchInput',
      ) as HTMLInputElement | null
      if (mobileSearchBtn && headerSearch) {
        mobileSearchBtn.addEventListener('click', () => {
          const willShow = !headerSearch.classList.contains('visible')
          headerSearch.classList.toggle('visible', willShow)
          mobileSearchBtn.setAttribute('aria-expanded', String(willShow))
          if (willShow) {
            searchInput?.focus()
          }
        })
      }
    }

    shell
      .querySelector('#settingsPanelSponsor')
      ?.addEventListener('click', () =>
        msgBox.show(lang.transl('_赞助方式提示'), {
          title: lang.transl('_赞助我'),
        }),
      )

    window.addEventListener(EVT.list.crawlStart, () => {
      EVT.fire('closeCenterPanel')
    })

    // 普通抓取和恢复任务后显示下载面板，快速抓取保持关闭。
    for (const eventName of [EVT.list.crawlFinish, EVT.list.resume]) {
      window.addEventListener(eventName, () => {
        if (!states.quickCrawl) {
          this.show()
        }
      })
    }

    window.addEventListener(EVT.list.openCenterPanel, () => {
      this.show()
    })

    window.addEventListener(EVT.list.closeCenterPanel, () => {
      this.close()
    })

    window.addEventListener(EVT.list.langChange, () => {
      this.setLangFlag()
    })

    shell.addEventListener('click', (e) => {
      e.stopPropagation()
    })

    document.addEventListener('click', () => {
      if (getComputedStyle(shell).display !== 'none') {
        EVT.fire('closeCenterPanel')
      }
    })
  }

  /** 显示面板并将键盘焦点移入 */
  private static show() {
    const shell = this.get()
    if (shell.style.display === 'flex') {
      return
    }
    shell.style.display = 'flex'
    this.updateHeight()
    EVT.fire('centerPanelOpened')
    shell.focus({ preventScroll: true })
  }

  /** 隐藏面板，必要时将焦点交还打开按钮 */
  private static close() {
    const shell = this.get()
    if (shell.style.display !== 'flex') {
      return
    }
    const restoreFocus = shell.contains(document.activeElement)
    shell.style.display = 'none'
    EVT.fire('centerPanelClosed')
    if (restoreFocus) {
      document.querySelector<HTMLButtonElement>('#openCenterPanelBtn')?.focus()
    }
  }

  /** 根据当前是否显示触发打开或关闭事件 */
  private static toggle() {
    const shell = this.get()
    EVT.fire(
      shell.style.display === 'flex' ? 'closeCenterPanel' : 'openCenterPanel',
    )
  }

  /** 在窄窗口中沿用移动端布局 */
  private static bindResponsiveLayout() {
    const narrow = window.matchMedia('(max-width: 700px)')
    const update = () => {
      this.get().classList.toggle('mobile', Config.mobile || narrow.matches)
      this.updateHeight()
    }
    narrow.addEventListener('change', update)
    update()
  }

  /** 监听会影响内容高度的 DOM 变化 */
  private static observeContentHeight() {
    const content = this.get().querySelector(
      '.centerWrap_con',
    ) as HTMLDivElement
    if (!content) {
      throw new Error('Settings panel content not found')
    }

    const scheduleHeight = () => {
      if (this.heightFrame || this.get().style.display !== 'flex') {
        return
      }

      this.heightFrame = requestAnimationFrame(() => {
        this.heightFrame = 0
        this.updateHeight()
      })
    }

    const resizeObserver = new ResizeObserver(scheduleHeight)
    for (const selector of [
      '.centerWrap_head',
      '.settingsPanel_nav',
      '.settingsPanel_downloadSummary',
    ]) {
      const element = this.get().querySelector(selector)
      if (element) {
        resizeObserver.observe(element)
      }
    }
    const mutationObserver = new MutationObserver(() => {
      const form = content.querySelector('.settingsPanel_form')
      if (form) {
        resizeObserver.observe(form)
        mutationObserver.disconnect()
        scheduleHeight()
      }
    })
    mutationObserver.observe(content, { childList: true, subtree: true })
    window.addEventListener('resize', scheduleHeight)
    window.visualViewport?.addEventListener('resize', scheduleHeight)
  }

  /** 将面板高度调整为内容高度，并限制在可用视口内 */
  private static updateHeight() {
    const shell = this.get()
    if (shell.style.display !== 'flex') {
      return
    }

    // 优先使用 visualViewport.height 而不是 window.innerHeight：
    // 在移动端浏览器上，innerHeight / vh 都是「地址栏隐藏后的最大视口」固定值，
    // 地址栏显隐不会改变它们。
    // visualViewport.height 反映用户当前实际可见的视口（已扣除浏览器 UI），
    // 地址栏显隐时会动态变化——这是唯一能反映「地址栏显隐后还有多少可用高度」的 API。
    const viewportHeight = window.visualViewport?.height ?? window.innerHeight
    // 最小高度为 60vh，最大高度在 PC 端是 84vh，移动端为 90vh。这个最大高度是在 .centerWrap 的样式里定义的
    const minHeight = viewportHeight * 0.6
    const maxHeight =
      viewportHeight * (shell.classList.contains('mobile') ? 0.9 : 0.84)
    const header = shell.querySelector<HTMLElement>('.centerWrap_head')!
    const main = shell.querySelector<HTMLElement>('.settingsPanel_main')!
    const sidebar = shell.querySelector<HTMLElement>('.settingsPanel_sidebar')!
    const form = main.querySelector('.settingsPanel_form')
    const mainStyle = getComputedStyle(main)
    const mainHeight =
      (form?.getBoundingClientRect().height ?? 0) +
      parseFloat(mainStyle.paddingTop) +
      parseFloat(mainStyle.paddingBottom)
    const sidebarStyle = getComputedStyle(sidebar)
    const sidebarHeight = [...sidebar.children].reduce(
      (sum, child) => {
        const style = getComputedStyle(child)
        return (
          sum +
          child.getBoundingClientRect().height +
          parseFloat(style.marginTop) +
          parseFloat(style.marginBottom)
        )
      },
      parseFloat(sidebarStyle.paddingTop) +
        parseFloat(sidebarStyle.paddingBottom),
    )
    const contentHeight = shell.classList.contains('mobile')
      ? mainHeight + sidebarHeight
      : Math.max(mainHeight, sidebarHeight)
    const useHeight = Math.min(
      Math.max(header.offsetHeight + contentHeight + 2, minHeight),
      maxHeight,
    )
    shell.style.height = `${useHeight}px`
  }
}

export { SettingsPanelShell }
