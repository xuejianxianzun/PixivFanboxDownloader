import { Config } from '../Config'
import { SearchRestorePage, SettingsPanelSearch } from './SettingsPanelSearch'
import { PageId } from './SettingsPanelTypes'

// - 管理导航按钮事件
// - 管理页面切换
// - 管理搜索页进入/退出
// - 管理“当前页渲染”触发
class SettingsPanelNavigation {
  constructor({
    pageEls,
    navEls,
    searchPanel,
    getActivePage,
    setActivePage,
    renderSearchPage,
    renderDefaultPage,
    afterRender,
    playNavRipple,
  }: {
    pageEls: Map<PageId, HTMLDivElement>
    navEls: Map<PageId, HTMLButtonElement>
    searchPanel: SettingsPanelSearch
    getActivePage: () => PageId
    setActivePage: (page: PageId) => void
    renderSearchPage: () => void
    renderDefaultPage: (showPinnedOnHome: boolean) => void
    afterRender: () => void
    playNavRipple: (button: HTMLButtonElement) => void
  }) {
    this.pageEls = pageEls
    this.navEls = navEls
    this.searchPanel = searchPanel
    this.getActivePage = getActivePage
    this.setActivePage = setActivePage
    this.renderSearchPage = renderSearchPage
    this.renderDefaultPage = renderDefaultPage
    this.afterRender = afterRender
    this.playNavRipple = playNavRipple
  }

  /** 导航页面与容器 */
  private pageEls: Map<PageId, HTMLDivElement>
  /** 导航页面与按钮 */
  private navEls: Map<PageId, HTMLButtonElement>
  /** 管理搜索输入及结果 */
  private searchPanel: SettingsPanelSearch
  /** 读取当前页 */
  private getActivePage: () => PageId
  /** 更新当前页 */
  private setActivePage: (page: PageId) => void
  /** 渲染搜索结果 */
  private renderSearchPage: () => void
  /** 恢复常规设置布局 */
  private renderDefaultPage: (showPinnedOnHome: boolean) => void
  /** 渲染后同步其他界面状态 */
  private afterRender: () => void
  /** 播放导航反馈动画 */
  private playNavRipple: (button: HTMLButtonElement) => void

  /** 绑定导航和搜索事件 */
  public bindEvents() {
    this.navEls.forEach((button, page) => {
      button.addEventListener('click', () => {
        this.playNavRipple(button)
        this.handleNavRequest(page)
      })
      if (!Config.mobile) {
        button.addEventListener('pointerenter', (event) => {
          if (event.pointerType === 'mouse') {
            this.handleNavRequest(page)
          }
        })
      }
    })

    this.searchPanel.bindEvents(() => this.updateSearchResult())
  }

  /** 选择页面并更新导航样式 */
  public switchPage(page: PageId) {
    this.setActivePage(page)
    if (page !== 'search') {
      this.searchPanel.setLastNonSearchPage(page as SearchRestorePage)
    }

    this.pageEls.forEach((pageEl, key) => {
      pageEl.classList.toggle('active', key === page)
    })
    this.navEls.forEach((button, key) => {
      button.classList.toggle('active', key === page)
      if (key === page) {
        button.setAttribute('aria-current', 'page')
      } else {
        button.removeAttribute('aria-current')
      }
    })

    this.renderCurrentPage()
  }

  /** 根据当前页面重新放置卡片 */
  public renderCurrentPage() {
    if (this.getActivePage() === 'search') {
      this.renderSearchPage()
    } else {
      this.renderDefaultPage(this.getActivePage() === 'home')
    }

    this.afterRender()
  }

  /** 显示搜索结果或恢复原页面 */
  public updateSearchResult() {
    if (!this.searchPanel.updateResult()) {
      this.switchPage(this.searchPanel.getLastNonSearchPage())
      return
    }

    this.switchPage('search')
  }

  /** 处理进入和离开搜索页 */
  private handleNavRequest(page: PageId) {
    if (page === 'search' && !this.searchPanel.hasKeyword()) {
      return
    }

    if (this.searchPanel.hasKeyword() && page !== 'search') {
      this.searchPanel.setLastNonSearchPage(page as SearchRestorePage)
      if (this.getActivePage() === 'search') {
        this.searchPanel.clear()
        this.updateSearchResult()
      }
      return
    }

    this.switchPage(page)
  }
}

export { SettingsPanelNavigation }
