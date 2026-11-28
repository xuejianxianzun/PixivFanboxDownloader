import { lang } from '../Lang'
import { LangTextKey } from '../langText'
import { optionConfigs } from './OptionConfigs'
import { OptionCategoryLevel1 } from './SettingsPanelTypes'
import { SettingsForm } from './SettingsForm'
import { EVT } from '../EVT'
import { store } from '../Store'
import { SettingsPanelHelp } from './SettingsPanelHelp'
import { FoldableSection, PageId, PageIds } from './SettingsPanelTypes'

type SettingsPanelLayoutResult = {
  pageEls: Map<PageId, HTMLDivElement>
  stickyEls: Map<PageId, HTMLButtonElement>
  navEls: Map<PageId, HTMLButtonElement>
  foldableSections: Map<string, FoldableSection>
  canonicalContainers: Map<string, HTMLDivElement>
  homePinnedContent: HTMLDivElement
  searchRoot: HTMLDivElement
}

/** 设置面板的布局构建器 */
// - 负责页面容器创建
// - 首页 / 分类页 / 帮助页的 DOM 构建
// - 持久化 section 的 DOM 创建与注册
// - 首页“附加功能”区域显隐观察
class SettingsPanelLayout {
  constructor({
    form,
    centerPanel,
    optionElements,
    getExpandedState,
    applyExpandedState,
    toggleSection,
    makeSectionKey,
    makeCanonicalKey,
  }: {
    form: SettingsForm
    centerPanel: HTMLDivElement
    optionElements: Map<number, HTMLElement>
    getExpandedState: (section: FoldableSection) => boolean
    applyExpandedState: (section: FoldableSection, expanded: boolean) => void
    toggleSection: (section: FoldableSection) => void
    makeSectionKey: (page: PageId, id: string) => string
    makeCanonicalKey: (level1: OptionCategoryLevel1, level2: string) => string
  }) {
    this.form = form
    this.centerPanel = centerPanel
    this.optionElements = optionElements
    this.getExpandedState = getExpandedState
    this.applyExpandedState = applyExpandedState
    this.toggleSection = toggleSection
    this.makeSectionKey = makeSectionKey
    this.makeCanonicalKey = makeCanonicalKey
  }

  /** 原有设置表单 */
  private form: SettingsForm
  /** 查找导航按钮所用的面板 */
  private centerPanel: HTMLDivElement
  /** 按编号映射的卡片节点 */
  private optionElements: Map<number, HTMLElement>
  /** 读取折叠区域状态 */
  private getExpandedState: (section: FoldableSection) => boolean
  /** 应用折叠区域状态 */
  private applyExpandedState: (
    section: FoldableSection,
    expanded: boolean,
  ) => void
  /** 切换折叠状态 */
  private toggleSection: (section: FoldableSection) => void
  /** 生成折叠区域编号 */
  private makeSectionKey: (page: PageId, id: string) => string
  /** 生成卡片默认容器的编号 */
  private makeCanonicalKey: (
    level1: OptionCategoryLevel1,
    level2: string,
  ) => string

  /** 按页编号索引页面容器 */
  private readonly pageEls = new Map<PageId, HTMLDivElement>()
  /** 按页编号索引页面内容 */
  private readonly pageInners = new Map<PageId, HTMLDivElement>()
  /** 按页编号索引吸顶按钮 */
  private readonly stickyEls = new Map<PageId, HTMLButtonElement>()
  /** 按页编号索引导航按钮 */
  private readonly navEls = new Map<PageId, HTMLButtonElement>()
  /** 按编号索引折叠区域 */
  private readonly foldableSections = new Map<string, FoldableSection>()
  /** 按分类编号索引卡片容器 */
  private readonly canonicalContainers = new Map<string, HTMLDivElement>()
  /** 首页置顶设置的容器 */
  private homePinnedContent!: HTMLDivElement
  /** 构建首页、各个设置分组及帮助页面 */
  public build(): SettingsPanelLayoutResult {
    const crawlBtns = this.form.querySelector<HTMLElement>(
      'slot[data-name="crawlBtns"]',
    )!
    const otherBtns = this.form.querySelector<HTMLElement>(
      'slot[data-name="otherBtns"]',
    )!
    const downloadArea = this.form.querySelector<HTMLElement>(
      'slot[data-name="downloadArea"]',
    )!
    const progressBar = this.form.querySelector<HTMLElement>(
      'slot[data-name="progressBar"]',
    )!
    const downloadEmptyHint = this.createDownloadEmptyHint()

    const pagesWrap = document.createElement('div')
    pagesWrap.className = 'settingsPanel_pages'

    this.form.classList.add('settingsPanel_form')
    this.form.replaceChildren(pagesWrap)

    this.cacheNavElements()

    PageIds.forEach((page) => {
      const pageEl = document.createElement('div')
      pageEl.className = 'settingsPanel_page'
      pageEl.dataset.page = page

      const sticky = document.createElement('button')
      sticky.type = 'button'
      sticky.className = 'settingsPanel_stickyHeader'
      sticky.hidden = true
      sticky.innerHTML = `
      <span class="settingsPanel_sectionHeadMain">
        <span class="settingsPanel_sectionIconWrap hidden">
          <svg class="icon" aria-hidden="true">
            <use xlink:href=""></use>
          </svg>
        </span>
        <span class="settingsPanel_sectionTitle"></span>
      </span>
      <svg class="icon settingsPanel_sectionArrow" aria-hidden="true">
        <use xlink:href="#arrow-down-2"></use>
      </svg>
      `
      pageEl.append(sticky)

      const inner = document.createElement('div')
      inner.className = 'settingsPanel_pageInner'
      pageEl.append(inner)

      pagesWrap.append(pageEl)
      this.pageEls.set(page, pageEl)
      this.pageInners.set(page, inner)
      this.stickyEls.set(page, sticky)
    })

    this.buildHomePage(
      crawlBtns,
      otherBtns,
      downloadEmptyHint,
      downloadArea,
      progressBar,
    )
    this.buildCategoryPages()
    this.buildHelpPage()

    for (const option of this.optionElements.values()) {
      option.classList.add('settingsPanel_optionCard')
    }

    lang.register(pagesWrap)

    return {
      pageEls: this.pageEls,
      stickyEls: this.stickyEls,
      navEls: this.navEls,
      foldableSections: this.foldableSections,
      canonicalContainers: this.canonicalContainers,
      homePinnedContent: this.homePinnedContent,
      searchRoot: this.pageInners.get('search') as HTMLDivElement,
    }
  }

  /** 收集外壳的导航按钮 */
  private cacheNavElements() {
    const navButtons = this.centerPanel.querySelectorAll(
      '.settingsPanel_navItem',
    ) as NodeListOf<HTMLButtonElement>
    navButtons.forEach((button) => {
      this.navEls.set(button.dataset.page as PageId, button)
    })
  }

  /** 构建首页的置顶设置、抓取按钮和下载区域 */
  private buildHomePage(
    crawlBtns: HTMLElement,
    otherBtns: HTMLElement,
    downloadEmptyHint: HTMLDivElement,
    downloadArea: HTMLElement,
    progressBar: HTMLElement,
  ) {
    const home = this.pageInners.get('home')!

    const pinnedSection = this.createSection({
      page: 'home',
      id: 'pinnedOptions',
      titleKey: '_置顶的设置',
      iconId: 'pin-line',
      persisted: true,
      stickyEligible: true,
      type: 'title',
    })
    home.append(pinnedSection.root)
    this.homePinnedContent = pinnedSection.content

    const crawlBlock = this.createSection({
      page: 'home',
      id: 'crawlBtns',
      titleKey: '_开始抓取',
      iconId: 'rocket',
      persisted: true,
      stickyEligible: false,
      type: 'panel',
    })
    this.attachActionSlot(crawlBlock, crawlBtns)
    home.append(crawlBlock.root)

    const downloadBlock = this.createSection({
      page: 'home',
      id: 'downloadArea',
      titleKey: '_下载区域',
      iconId: 'download',
      persisted: true,
      stickyEligible: false,
      type: 'panel',
    })
    const downloadContentWrap = document.createElement('div')
    downloadContentWrap.className = 'settingsPanel_downloadContentWrap'
    downloadContentWrap.append(downloadEmptyHint, downloadArea, progressBar)
    downloadBlock.content.append(downloadContentWrap)
    home.append(downloadBlock.root)

    const otherBlock = this.createSection({
      page: 'home',
      id: 'otherBtns',
      titleKey: '_附加功能',
      iconId: 'features',
      persisted: true,
      stickyEligible: false,
      type: 'panel',
    })
    this.attachActionSlot(otherBlock, otherBtns)
    home.append(otherBlock.root)
  }

  /** 仅显示当前页面有操作按钮的区域 */
  private attachActionSlot(section: FoldableSection, slot: HTMLElement) {
    section.content.append(slot)
    const updateVisibility = () => {
      section.root.hidden = !slot.querySelector('button')
    }
    new MutationObserver(updateVisibility).observe(slot, { childList: true })
    updateVisibility()
  }

  /** 根据配置创建设置分类 */
  private buildCategoryPages() {
    const allCategories = Object.keys(
      optionConfigs.categorySchema,
    ) as OptionCategoryLevel1[]

    allCategories.forEach((page) => {
      const inner = this.pageInners.get(page)!
      const groups = Object.values(
        optionConfigs.categorySchema[page].level2,
      ).sort((a, b) => a.order - b.order)

      groups.forEach((group) => {
        const section = this.createSection({
          page,
          id: group.id,
          titleKey: group.nameKey,
          iconId: group.icon,
          persisted: true,
          stickyEligible: true,
          type: 'title',
        })
        inner.append(section.root)
        this.canonicalContainers.set(
          this.makeCanonicalKey(page, group.id),
          section.content,
        )
        // 在每个分类区域里添加空提示卡片
        this.createEmptyCategoryHint(section.content)
      })
    })
  }

  /** 创建帮助页面 */
  private buildHelpPage() {
    const help = this.pageInners.get('help')!
    new SettingsPanelHelp(help)
  }

  /** 创建常规页面的可折叠区域 */
  private createSection({
    page,
    id,
    titleKey,
    iconId,
    persisted,
    stickyEligible,
    type,
  }: {
    page: PageId
    id: string
    titleKey: LangTextKey
    iconId?: string
    persisted: boolean
    stickyEligible: boolean
    type: 'title' | 'panel'
  }) {
    const root = document.createElement('div')
    root.className =
      type === 'panel'
        ? 'settingsPanel_panelSection'
        : 'settingsPanel_titleSection'

    const header = document.createElement('button')
    header.type = 'button'
    header.className = 'settingsPanel_sectionHeader'
    root.append(header)

    const headerMain = document.createElement('span')
    headerMain.className = 'settingsPanel_sectionHeadMain'
    header.append(headerMain)

    let iconUse: SVGUseElement | undefined
    if (iconId) {
      const iconWrap = document.createElement('span')
      iconWrap.className = 'settingsPanel_sectionIconWrap'
      iconWrap.innerHTML = `
      <svg class="icon" aria-hidden="true">
        <use xlink:href="#${iconId}"></use>
      </svg>
      `
      headerMain.append(iconWrap)
      iconUse = iconWrap.querySelector('use') as SVGUseElement
    }

    const title = document.createElement('span')
    title.className = 'settingsPanel_sectionTitle'
    title.dataset.xztext = titleKey
    headerMain.append(title)

    const arrow = document.createElementNS(
      'http://www.w3.org/2000/svg',
      'svg',
    ) as SVGSVGElement
    arrow.setAttribute('class', 'icon settingsPanel_sectionArrow')
    arrow.setAttribute('aria-hidden', 'true')
    const arrowUse = document.createElementNS(
      'http://www.w3.org/2000/svg',
      'use',
    )
    arrowUse.setAttributeNS(
      'http://www.w3.org/1999/xlink',
      'xlink:href',
      '#arrow-down-2',
    )
    arrow.append(arrowUse)
    header.append(arrow)

    const contentShell = document.createElement('div')
    contentShell.className =
      type === 'panel'
        ? 'settingsPanel_sectionContentShell settingsPanel_panelContentShell'
        : 'settingsPanel_sectionContentShell settingsPanel_titleContentShell'
    root.append(contentShell)

    const contentWrap = document.createElement('div')
    contentWrap.className = 'settingsPanel_sectionContentWrap'
    contentShell.append(contentWrap)

    const content = document.createElement('div')
    content.className =
      type === 'panel'
        ? 'settingsPanel_panelContent'
        : 'settingsPanel_titleContent'
    contentWrap.append(content)

    const section: FoldableSection = {
      page,
      id,
      persisted,
      stickyEligible,
      root,
      header,
      contentShell,
      contentWrap,
      content,
      title,
      iconUse,
    }
    const key = this.makeSectionKey(page, id)
    this.foldableSections.set(key, section)
    header.dataset.sectionKey = key

    this.applyExpandedState(section, this.getExpandedState(section))

    header.addEventListener('click', () => this.toggleSection(section))

    return section
  }

  /** 创建下载区域的空状态 */
  private createDownloadEmptyHint() {
    const hint = document.createElement('div')
    hint.classList.add('secondary_hint', 'settingsPanel_downloadEmptyHint')

    const text = document.createElement('span')
    text.dataset.xztext = '_目前没有可用的抓取结果提示'
    hint.append(text)
    const update = () => {
      hint.hidden = store.result.length > 0
    }
    for (const eventName of [
      EVT.list.crawlStart,
      EVT.list.crawlFinish,
      EVT.list.resume,
    ]) {
      window.addEventListener(eventName, update)
    }
    update()
    return hint
  }

  /** 创建二级分类没有可用设置时显示的提示 */
  private createEmptyCategoryHint(content: HTMLDivElement) {
    const hint = document.createElement('div')
    hint.classList.add(
      'secondary_hint',
      'settingsPanel_emptyCategoryHint',
      'is-hidden',
    )

    const text = document.createElement('span')
    text.dataset.xztext = '_该分类里目前没有可用的内容'
    hint.append(text)

    content.append(hint)
  }
}

export { SettingsPanelLayout, SettingsPanelLayoutResult }
