import { lang } from '../Lang'
import { Tools } from '../Tools'
import { LangTextKey } from '../langText'
import { Utils } from '../utils/Utils'
import { optionConfigs } from './OptionConfigs'
import { OptionCategoryLevel1 } from './SettingsPanelTypes'
import { FoldableSection } from './SettingsPanelTypes'

type SearchMatch = {
  matchedByName: boolean
}

type SearchRestorePage = 'home' | OptionCategoryLevel1 | 'help'

class SettingsPanelSearch {
  constructor({
    root,
    input,
    clearButton,
    navButton,
    optionElements,
    getCanonicalContainer,
    onSectionStateChange,
  }: {
    root: HTMLDivElement
    input: HTMLInputElement
    clearButton: HTMLButtonElement
    navButton: HTMLButtonElement
    optionElements: Map<number, HTMLElement>
    getCanonicalContainer: (
      level1: OptionCategoryLevel1,
      level2: string,
    ) => HTMLDivElement
    onSectionStateChange: () => void
  }) {
    this.root = root
    this.input = input
    this.clearButton = clearButton
    this.navButton = navButton
    this.optionElements = optionElements
    this.getCanonicalContainer = getCanonicalContainer
    this.onSectionStateChange = onSectionStateChange

    this.summary = document.createElement('p')
    this.summary.setAttribute('role', 'status')
    this.summary.className = 'settingsPanel_searchSummary'
    this.groupsWrap = document.createElement('div')
    this.groupsWrap.className = 'settingsPanel_searchGroups'
    this.root.append(this.summary, this.groupsWrap)

    this.updateControlState()
  }

  /** 搜索页面的内容容器 */
  private root: HTMLDivElement
  /** 搜索输入框 */
  private input: HTMLInputElement
  /** 清除搜索的按钮 */
  private clearButton: HTMLButtonElement
  /** 搜索页导航按钮 */
  private navButton: HTMLButtonElement
  /** 搜索匹配条数或空状态 */
  private summary: HTMLParagraphElement
  /** 搜索结果分组的容器 */
  private groupsWrap: HTMLDivElement
  /** 当前用于匹配的搜索词 */
  private keyword = ''
  /** 退出搜索时恢复的页面 */
  private lastNonSearchPage: SearchRestorePage = 'home'
  /** 通知导航重新渲染搜索页 */
  private onResultChange?: () => void
  /** 通知面板更新折叠状态 */
  private onSectionStateChange: () => void

  /** 原始设置卡片 */
  private readonly optionElements: Map<number, HTMLElement>
  /** 查询卡片默认容器 */
  private readonly getCanonicalContainer: (
    level1: OptionCategoryLevel1,
    level2: string,
  ) => HTMLDivElement
  /** 当前结果中可折叠的分组 */
  private readonly sections = new Map<string, FoldableSection>()
  /** 当前搜索期间的分组折叠状态 */
  private readonly sectionState = new Map<string, boolean>()
  /** 输入停顿后刷新搜索结果 */
  private readonly debouncedResultChange = Utils.debounce(() => {
    this.onResultChange?.()
  }, 200)

  /** 绑定搜索输入及清除按钮 */
  public bindEvents(onResultChange: () => void) {
    this.onResultChange = onResultChange

    this.input.addEventListener('input', () => {
      this.debouncedResultChange()
      this.updateClearButton()
    })

    this.clearButton.addEventListener('click', () => {
      this.clear()
      this.input.focus()
      this.onResultChange?.()
    })
  }

  /** 记录退出搜索时应进入的页面 */
  public setLastNonSearchPage(page: SearchRestorePage) {
    this.lastNonSearchPage = page
  }

  /** 获取清除搜索后恢复的页面 */
  public getLastNonSearchPage() {
    return this.lastNonSearchPage
  }

  /** 检查当前是否正在搜索 */
  public hasKeyword() {
    return this.keyword !== ''
  }

  /** 读取搜索词并更新入口的显隐 */
  public updateResult() {
    this.keyword = this.input.value.trim()
    this.navButton.hidden = this.keyword === ''

    if (this.keyword === '') {
      this.updateSearchOptionHighlight(new Map())
      return false
    }

    return true
  }

  /** 清空输入和搜索高亮 */
  public clear() {
    this.input.value = ''
    this.keyword = ''
    this.updateControlState()
    this.resetOptionHighlight()
  }

  /** 重建搜索分组并移动原始卡片 */
  public renderPage() {
    this.resetOptionHighlight()
    this.sections.clear()
    this.groupsWrap.replaceChildren()

    const matchMap = this.findSearchMatches(this.keyword)
    const groupOrder: string[] = []

    optionConfigs.options.forEach((option) => {
      const match = matchMap.get(option.no)
      if (!match) {
        return
      }

      const optionElement = this.optionElements.get(option.no)
      if (!optionElement || this.isOptionCardHidden(optionElement)) {
        return
      }

      const groupKey = this.makeSectionKey(
        `${option.categoryLevel1}__${option.categoryLevel2}`,
      )
      if (!this.sections.has(groupKey)) {
        const section = this.createSearchSection(
          option.categoryLevel1,
          option.categoryLevel2,
        )
        this.sections.set(groupKey, section)
        groupOrder.push(groupKey)
        this.groupsWrap.append(section.root)
      }

      this.sections.get(groupKey)!.content.append(optionElement)
    })

    this.placeUnmatchedOptionsBack(matchMap)
    this.updateSearchOptionHighlight(matchMap)

    if (groupOrder.length === 0) {
      this.summary.dataset.xztext = '_没有找到符合条件的设置的提示'
      this.summary.innerHTML = lang.transl('_没有找到符合条件的设置的提示')
      return
    }

    delete this.summary.dataset.xztext
    this.summary.innerHTML = lang.transl(
      '_找到x条与搜索词有关的设置',
      groupOrder
        .map((key) => this.sections.get(key)!.content.children.length)
        .reduce((total, count) => total + count, 0)
        .toString(),
      Tools.escapeHtml(this.keyword),
    )
  }

  /** 通过吸顶按钮切换搜索结果分组 */
  public toggleSectionByKey(key: string) {
    const section = this.sections.get(key)
    if (!section) {
      return false
    }
    this.toggleSection(section)
    return true
  }

  /** 批量更新搜索分组折叠状态 */
  public setAllExpanded(shouldExpand: boolean) {
    this.sections.forEach((section, key) => {
      this.sectionState.set(key, shouldExpand)
      this.applyExpandedState(section, shouldExpand)
    })
  }

  /** 统计搜索区域的展开状态 */
  public getExpandStats() {
    let expanded = 0
    for (const section of this.sections.values()) {
      if (this.getExpandedState(section)) {
        expanded++
      }
    }
    return {
      total: this.sections.size,
      expanded,
    }
  }

  /** 获取有资格显示吸顶按钮的分组 */
  public getStickySections() {
    return [...this.sections.values()].filter(
      (section) => section.stickyEligible && this.getExpandedState(section),
    )
  }

  /** 恢复卡片名称的显示 */
  public resetOptionHighlight() {
    this.updateSearchOptionHighlight(new Map())
  }

  /** 更新搜索按钮状态 */
  private updateControlState() {
    this.updateClearButton()
    this.navButton.hidden = this.input.value.trim() === ''
  }

  /** 更新清除按钮的显隐 */
  private updateClearButton() {
    this.clearButton.classList.toggle('visible', this.input.value.trim() !== '')
  }

  /** 匹配可见设置的名称、文本和提示 */
  private findSearchMatches(keyword: string) {
    const result = new Map<number, SearchMatch>()
    const lowerKeyword = keyword.toLowerCase()

    for (const option of optionConfigs.options) {
      const element = this.optionElements.get(option.no)
      if (!element || this.isOptionCardHidden(element)) {
        continue
      }

      const name =
        this.findOptionNameTarget(element)?.textContent?.toLowerCase() ?? ''
      if (name.includes(lowerKeyword)) {
        result.set(option.no, { matchedByName: true })
        continue
      }

      const words = [
        element.textContent,
        ...Array.from(
          element.querySelectorAll<HTMLElement>('[data-tip], [title]'),
          (node) => node.dataset.tip || node.title,
        ),
      ]
      if (words.some((word) => word?.toLowerCase().includes(lowerKeyword))) {
        result.set(option.no, { matchedByName: false })
      }
    }

    return result
  }

  /** 检查当前页面是否允许显示该设置 */
  private isOptionCardHidden(option: HTMLElement) {
    return option.style.display === 'none'
  }

  /** 把未匹配的设置放回默认分组 */
  private placeUnmatchedOptionsBack(matchMap: Map<number, SearchMatch>) {
    for (const option of optionConfigs.options) {
      if (matchMap.has(option.no)) {
        continue
      }

      const element = this.optionElements.get(option.no)
      if (!element) {
        continue
      }

      this.getCanonicalContainer(
        option.categoryLevel1,
        option.categoryLevel2,
      ).append(element)
    }
  }

  /** 高亮名称中匹配的内容 */
  private updateSearchOptionHighlight(matchMap: Map<number, SearchMatch>) {
    optionConfigs.options.forEach((option) => {
      const element = this.optionElements.get(option.no)
      if (!element) {
        return
      }

      const target = this.findOptionNameTarget(element)
      if (!target) {
        return
      }

      const match = matchMap.get(option.no)
      if (!match?.matchedByName || this.keyword === '') {
        if (target.querySelector('.settingsPanel_searchMark')) {
          const key = target.dataset.xztext as LangTextKey | undefined
          if (key) {
            lang.updateText(target, key)
          } else {
            target.textContent = target.textContent
          }
        }
        return
      }

      target.innerHTML = this.highlightText(
        target.textContent ?? '',
        this.keyword,
      )
    })
  }

  /** 查找可以高亮的设置标题 */
  private findOptionNameTarget(option: HTMLElement) {
    const label = option.querySelector<HTMLElement>('.settingNameStyle')
    return (
      label?.querySelector<HTMLElement>('[data-xztext], .key') ?? label ?? null
    )
  }

  /** 高亮搜索词，并对输出文本进行转义 */
  private highlightText(text: string, keyword: string) {
    const lowerText = text.toLowerCase()
    const lowerKeyword = keyword.toLowerCase()

    if (!lowerKeyword) {
      return Tools.escapeHtml(text)
    }

    let cursor = 0
    let html = ''
    while (cursor < text.length) {
      const index = lowerText.indexOf(lowerKeyword, cursor)
      if (index === -1) {
        html += Tools.escapeHtml(text.slice(cursor))
        break
      }

      html += Tools.escapeHtml(text.slice(cursor, index))
      html += `<mark class="settingsPanel_searchMark">${Tools.escapeHtml(
        text.slice(index, index + keyword.length),
      )}</mark>`
      cursor = index + keyword.length
    }

    return html
  }

  /** 创建只在搜索结果中出现的分组 */
  private createSearchSection(level1: OptionCategoryLevel1, level2: string) {
    const group = optionConfigs.categorySchema[level1].level2[level2]
    const title = `${lang.transl(
      optionConfigs.categorySchema[level1].nameKey,
    )} / ${lang.transl(group.nameKey)}`

    const root = document.createElement('div')
    root.className = 'settingsPanel_titleSection'

    const header = document.createElement('button')
    header.type = 'button'
    header.className = 'settingsPanel_sectionHeader'
    header.innerHTML = `
      <span class="settingsPanel_sectionHeadMain"></span>
      <svg class="icon settingsPanel_sectionArrow" aria-hidden="true">
        <use xlink:href="#arrow-down-2"></use>
      </svg>
    `
    root.append(header)

    const headerMain = header.querySelector(
      '.settingsPanel_sectionHeadMain',
    ) as HTMLSpanElement
    let iconUse: SVGUseElement | undefined
    if (group.icon) {
      const iconWrap = document.createElement('span')
      iconWrap.className = 'settingsPanel_sectionIconWrap'
      iconWrap.innerHTML = `
        <svg class="icon" aria-hidden="true">
          <use xlink:href="#${group.icon}"></use>
        </svg>
      `
      headerMain.append(iconWrap)
      iconUse = iconWrap.querySelector('use') as SVGUseElement
    }

    const titleEl = document.createElement('span')
    titleEl.className = 'settingsPanel_sectionTitle'
    headerMain.append(titleEl)

    const contentShell = document.createElement('div')
    contentShell.className =
      'settingsPanel_sectionContentShell settingsPanel_titleContentShell'
    root.append(contentShell)

    const contentWrap = document.createElement('div')
    contentWrap.className = 'settingsPanel_sectionContentWrap'
    contentShell.append(contentWrap)

    const content = document.createElement('div')
    content.className = 'settingsPanel_titleContent'
    contentWrap.append(content)

    const section: FoldableSection = {
      page: 'search',
      id: `${level1}__${level2}`,
      persisted: false,
      stickyEligible: true,
      root,
      header,
      contentShell,
      contentWrap,
      content,
      title: titleEl,
      iconUse,
    }
    section.title.textContent = title

    this.applyExpandedState(
      section,
      this.sectionState.get(this.makeSectionKey(section.id)) ?? true,
    )

    header.dataset.sectionKey = this.makeSectionKey(section.id)
    header.addEventListener('click', () => this.toggleSection(section))

    return section
  }

  /** 切换搜索分组的展开状态 */
  private toggleSection(section: FoldableSection) {
    const expanded = !this.getExpandedState(section)
    this.sectionState.set(this.makeSectionKey(section.id), expanded)
    this.applyExpandedState(section, expanded)
    this.onSectionStateChange()
  }

  /** 读取搜索分组的临时折叠状态 */
  private getExpandedState(section: FoldableSection) {
    return this.sectionState.get(this.makeSectionKey(section.id)) ?? true
  }

  /** 更新搜索分组界面及辅助技术状态 */
  private applyExpandedState(section: FoldableSection, expanded: boolean) {
    section.root.classList.toggle('expanded', expanded)
    section.root.classList.toggle('collapsed', !expanded)
    section.header.setAttribute('aria-expanded', expanded ? 'true' : 'false')
    section.contentWrap.toggleAttribute('inert', !expanded)
    section.contentWrap.setAttribute('aria-hidden', expanded ? 'false' : 'true')
  }

  /** 添加搜索页前缀以区分常规区域 */
  private makeSectionKey(id: string) {
    return `search__${id}`
  }
}

export { SearchRestorePage, SettingsPanelSearch }
