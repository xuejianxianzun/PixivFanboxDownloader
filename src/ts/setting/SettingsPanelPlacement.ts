import { optionConfigs } from './OptionConfigs'
import { settings } from './Settings'
import {
  FoldableSection,
  OptionCategoryLevel1,
  PageId,
} from './SettingsPanelTypes'

// - 负责选项卡片回填：当前激活的页面不是搜索页时，把每个设置卡片重新放回它正常所属的位置。
// - 负责 pinnedOptions 区域的放置与显隐
// - 负责 canonical container 查找
class SettingsPanelPlacement {
  constructor({
    optionElements,
    canonicalContainers,
    homePinnedContent,
    foldableSections,
    makeSectionKey,
    resetSearchHighlight,
  }: {
    optionElements: Map<number, HTMLElement>
    canonicalContainers: Map<string, HTMLDivElement>
    homePinnedContent: HTMLDivElement
    foldableSections: Map<string, FoldableSection>
    makeSectionKey: (page: PageId, id: string) => string
    resetSearchHighlight: () => void
  }) {
    this.optionElements = optionElements
    this.canonicalContainers = canonicalContainers
    this.homePinnedContent = homePinnedContent
    this.foldableSections = foldableSections
    this.makeSectionKey = makeSectionKey
    this.resetSearchHighlight = resetSearchHighlight
  }

  /** 按编号索引设置卡片 */
  private optionElements: Map<number, HTMLElement>
  /** 设置卡片的默认分组 */
  private canonicalContainers: Map<string, HTMLDivElement>
  /** 首页的置顶设置容器 */
  private homePinnedContent: HTMLDivElement
  /** 用于查找首页的置顶区域 */
  private foldableSections: Map<string, FoldableSection>
  /** 生成可折叠区域的编号 */
  private makeSectionKey: (page: PageId, id: string) => string
  /** 恢复搜索过的卡片标题 */
  private resetSearchHighlight: () => void

  /** 仅移动位置实际有变化的卡片，保留正在编辑的表单控件的焦点 */
  public placeOptionsToDefaultContainers(showPinnedOnHome: boolean) {
    const previousCards = new Map<HTMLElement, HTMLElement>()
    for (const option of optionConfigs.options) {
      const element = this.optionElements.get(option.no)
      if (!element) {
        continue
      }

      const target =
        showPinnedOnHome && settings.pinnedOptionsV2.includes(option.no)
          ? this.homePinnedContent
          : this.getCanonicalContainer(
              option.categoryLevel1,
              option.categoryLevel2,
            )
      element.classList.toggle(
        'pinned',
        settings.pinnedOptionsV2.includes(option.no),
      )
      const previous = previousCards.get(target)
      const next = previous
        ? previous.nextElementSibling
        : target.querySelector('.option')
      if (next !== element) {
        target.insertBefore(element, next)
      }
      previousCards.set(target, element)
    }

    this.resetSearchHighlight()
  }

  /** 根据可见卡片决定是否显示首页置顶区域 */
  public updatePinnedSectionVisibility() {
    const pinnedSection = this.foldableSections.get(
      this.makeSectionKey('home', 'pinnedOptions'),
    )
    if (!pinnedSection) {
      return
    }
    pinnedSection.root.style.display = [
      ...this.homePinnedContent.querySelectorAll<HTMLElement>('.option'),
    ].some((option) => option.style.display !== 'none')
      ? 'block'
      : 'none'
  }

  /** 获取指定分类的卡片容器 */
  public getCanonicalContainer(level1: OptionCategoryLevel1, level2: string) {
    return this.canonicalContainers.get(
      this.makeCanonicalKey(level1, level2),
    ) as HTMLDivElement
  }

  /** 将两级分类组合为容器编号 */
  private makeCanonicalKey(level1: OptionCategoryLevel1, level2: string) {
    return `${level1}__${level2}`
  }
}

export { SettingsPanelPlacement }
