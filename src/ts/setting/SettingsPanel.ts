import { EVT } from '../EVT'
import { lang } from '../Lang'
import { states } from '../States'
import { toast } from '../Toast'
import { SettingChangeData } from './Settings'
import { SettingsForm } from './SettingsForm'
import { SettingsPanelDownloadSummary } from './SettingsPanelDownloadSummary'
import {
  SettingsPanelLayout,
  SettingsPanelLayoutResult,
} from './SettingsPanelLayout'
import { SettingsPanelNavigation } from './SettingsPanelNavigation'
import { SettingsPanelPlacement } from './SettingsPanelPlacement'
import { SettingsPanelSections } from './SettingsPanelSections'
import { SettingsPanelShell } from './SettingsPanelShell'
import { SettingsPanelSearch } from './SettingsPanelSearch'
import {
  FoldableSection,
  PageId,
  OptionCategoryLevel1,
} from './SettingsPanelTypes'
import '../OpenCenterPanel'

class SettingsPanel {
  /** 原有的 Fanbox 设置表单 */
  private form: SettingsForm
  /** 设置面板外壳 */
  private centerPanel: HTMLDivElement
  /** 面板的滚动内容区 */
  private main: HTMLDivElement

  /** 当前导航页面 */
  private activePage: PageId = 'home'
  /** 按编号保存原始设置卡片 */
  private readonly optionElements = new Map<number, HTMLElement>()
  /** 卡片的默认分组容器 */
  private canonicalContainers!: Map<string, HTMLDivElement>
  /** 导航页面及其容器 */
  private pageEls!: Map<PageId, HTMLDivElement>
  /** 各个页面的吸顶按钮 */
  private stickyEls!: Map<PageId, HTMLButtonElement>
  /** 侧栏导航按钮 */
  private navEls!: Map<PageId, HTMLButtonElement>
  /** 常规页面的折叠区域 */
  private foldableSections!: Map<string, FoldableSection>
  /** 桌面和移动端的展开按钮 */
  private expandAllBtns: HTMLButtonElement[] = []
  /** 首页的置顶区 */
  private homePinnedContent!: HTMLDivElement
  /** 导航栏的下载进度 */
  private downloadSummary!: SettingsPanelDownloadSummary
  /** 设置搜索 */
  private searchPanel!: SettingsPanelSearch
  /** 管理侧栏导航 */
  private navigationController!: SettingsPanelNavigation
  /** 移动设置卡片 */
  private placementController!: SettingsPanelPlacement
  /** 处理折叠区域的状态 */
  private sectionController!: SettingsPanelSections

  constructor(form: SettingsForm) {
    this.form = form
    this.centerPanel = SettingsPanelShell.get()
    this.main = this.centerPanel.querySelector(
      '.settingsPanel_main',
    ) as HTMLDivElement

    if (!this.centerPanel || !this.main) {
      throw new Error('SettingsPanel shell not found')
    }

    this.sectionController = new SettingsPanelSections({
      main: this.main,
      getActivePage: () => this.activePage,
      getSearchExpandStats: () =>
        this.searchPanel?.getExpandStats() ?? { total: 0, expanded: 0 },
      setSearchAllExpanded: (shouldExpand) =>
        this.searchPanel?.setAllExpanded(shouldExpand),
      getSearchStickySections: () =>
        this.searchPanel?.getStickySections() ?? [],
    })

    for (const option of this.form.querySelectorAll('.option')) {
      const no = Number.parseInt((option as HTMLElement).dataset.no || '-1')
      if (no > -1) {
        this.optionElements.set(no, option as HTMLElement)
      }
    }
    this.buildLayout()
    this.downloadSummary = new SettingsPanelDownloadSummary(
      this.centerPanel.querySelector(
        '#settingsPanelDownloadSummary',
      ) as HTMLDivElement,
      this.form,
    )
    this.bindEvents()
    this.navigationController.switchPage('home')
    this.navigationController.updateSearchResult()
  }

  /** 构建布局并连接各个控制器 */
  private buildLayout() {
    const layout: SettingsPanelLayoutResult = new SettingsPanelLayout({
      form: this.form,
      centerPanel: this.centerPanel,
      optionElements: this.optionElements,
      getExpandedState: (section) =>
        this.sectionController.getExpandedState(section),
      applyExpandedState: (section, expanded) =>
        this.sectionController.applyExpandedState(section, expanded),
      toggleSection: (section) => this.sectionController.toggleSection(section),
      makeSectionKey: (page, id) =>
        this.sectionController.makeSectionKey(page, id),
      makeCanonicalKey: (level1, level2) =>
        this.makeCanonicalKey(level1, level2),
    }).build()

    this.pageEls = layout.pageEls
    this.stickyEls = layout.stickyEls
    this.navEls = layout.navEls
    this.foldableSections = layout.foldableSections
    this.canonicalContainers = layout.canonicalContainers
    this.homePinnedContent = layout.homePinnedContent
    this.expandAllBtns = Array.from(
      this.centerPanel.querySelectorAll<HTMLButtonElement>(
        '.settingsPanel_expandAll',
      ),
    )
    this.sectionController.connect({
      foldableSections: this.foldableSections,
      stickyEls: this.stickyEls,
      expandAllBtns: this.expandAllBtns,
    })
    this.searchPanel = new SettingsPanelSearch({
      root: layout.searchRoot,
      input: this.centerPanel.querySelector(
        '#settingsPanelSearchInput',
      ) as HTMLInputElement,
      clearButton: this.centerPanel.querySelector(
        '#settingsPanelClearSearch',
      ) as HTMLButtonElement,
      navButton: this.centerPanel.querySelector(
        '.settingsPanel_navItem[data-page="search"]',
      ) as HTMLButtonElement,
      optionElements: this.optionElements,
      getCanonicalContainer: (level1, level2) =>
        this.getCanonicalContainer(level1, level2),
      onSectionStateChange: () => {
        this.sectionController.updateExpandAllButton()
        this.sectionController.refreshStickyHeader()
      },
    })
    this.placementController = new SettingsPanelPlacement({
      optionElements: this.optionElements,
      canonicalContainers: this.canonicalContainers,
      homePinnedContent: this.homePinnedContent,
      foldableSections: this.foldableSections,
      makeSectionKey: (page, id) =>
        this.sectionController.makeSectionKey(page, id),
      resetSearchHighlight: () => this.searchPanel.resetOptionHighlight(),
    })
    this.navigationController = new SettingsPanelNavigation({
      pageEls: this.pageEls,
      navEls: this.navEls,
      searchPanel: this.searchPanel,
      getActivePage: () => this.activePage,
      setActivePage: (page) => {
        this.activePage = page
      },
      renderSearchPage: () => this.searchPanel.renderPage(),
      renderDefaultPage: (showPinnedOnHome) =>
        this.placementController.placeOptionsToDefaultContainers(
          showPinnedOnHome,
        ),
      afterRender: () => {
        this.placementController.updatePinnedSectionVisibility()
        this.sectionController.refreshEmptyCategoryHints()
        this.sectionController.updateExpandAllButton()
        window.setTimeout(() => this.sectionController.refreshStickyHeader(), 0)
      },
      playNavRipple: (button) => this.playNavRipple(button),
    })
  }

  /** 绑定面板状态和交互事件 */
  private bindEvents() {
    this.stickyEls.forEach((sticky) => {
      sticky.addEventListener('click', () => {
        const key = sticky.dataset.sectionKey
        if (!key) {
          return
        }
        if (this.sectionController.toggleSectionByKey(key)) {
          return
        }
        this.searchPanel.toggleSectionByKey(key)
      })
    })

    this.navigationController.bindEvents()

    this.expandAllBtns.forEach((btn) =>
      btn.addEventListener('click', () => {
        const allExpanded = this.sectionController.toggleAllSections()
        toast.show(
          lang.transl(allExpanded ? '_已展开所有区域' : '_已折叠所有区域'),
        )
      }),
    )

    this.main.addEventListener('scroll', () =>
      this.sectionController.refreshStickyHeader(),
    )

    window.addEventListener(EVT.list.settingChange, (event) => {
      const data = (event as CustomEvent<{ data: SettingChangeData }>).detail
        .data
      if (
        data.name === 'pinnedOptionsV2' ||
        data.name === 'showAdvancedSettings'
      ) {
        this.navigationController.renderCurrentPage()
      }

      if (data.name === 'expandedCards') {
        this.sectionController.refreshPersistedSectionStates()
      }
    })

    for (const eventName of [
      EVT.list.pageSwitchedTypeChange,
      EVT.list.pageSwitchedTypeNotChange,
    ]) {
      window.addEventListener(eventName, () => {
        window.setTimeout(() => this.navigationController.renderCurrentPage())
      })
    }

    for (const eventName of [EVT.list.crawlFinish, EVT.list.resume]) {
      window.addEventListener(eventName, () => {
        if (!states.quickCrawl && this.activePage !== 'home') {
          this.searchPanel.clear()
          this.navigationController.switchPage('home')
        }
      })
    }

    window.addEventListener(EVT.list.centerPanelOpened, () => {
      this.sectionController.refreshStickyHeader()
    })

    window.addEventListener(EVT.list.langChange, () => {
      window.setTimeout(() => {
        this.navigationController.renderCurrentPage()
      }, 0)
    })
  }

  /** 播放导航按钮的反馈动画 */
  private playNavRipple(button: HTMLButtonElement) {
    this.playRipple(button)
  }

  /** 重新播放按钮的涟漪动画 */
  private playRipple(button: HTMLButtonElement) {
    if (!button.querySelector('.ripple')) {
      return
    }
    button.classList.remove('ripple-active')
    void button.offsetWidth
    button.classList.add('ripple-active')
    window.setTimeout(() => {
      button.classList.remove('ripple-active')
    }, 650)
  }

  /** 组合一级分类和分组编号 */
  private makeCanonicalKey(level1: string, level2: string) {
    return `${level1}__${level2}`
  }

  /** 获取卡片默认所属容器 */
  private getCanonicalContainer(level1: OptionCategoryLevel1, level2: string) {
    return this.canonicalContainers.get(
      this.makeCanonicalKey(level1, level2),
    ) as HTMLDivElement
  }
}

SettingsPanelShell.init()

export { SettingsPanel }
