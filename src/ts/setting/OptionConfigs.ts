import { LangTextKey } from '../langText'
import { ExpandedCards, OptionCategoryLevel1 } from './SettingsPanelTypes'

/** 设置分组的标题、图标和卡片编号 */
type Group = {
  id: string
  nameKey: LangTextKey
  icon: string
  numbers: number[]
}

/** Fanbox 设置在导航和搜索结果中的分组及顺序 */
const categories: Record<
  OptionCategoryLevel1,
  { nameKey: LangTextKey; groups: Group[] }
> = {
  filter: {
    nameKey: '_筛选',
    groups: [
      {
        id: 'scope',
        nameKey: '_分组_抓取范围',
        icon: 'category-scope-line',
        numbers: [21, 9, 7, 10],
      },
      {
        id: 'fileType',
        nameKey: '_文件类型',
        icon: 'category-work-type-line',
        numbers: [2],
      },
      {
        id: 'keywords',
        nameKey: '_分组_标题与文件名',
        icon: 'category-tag-title-line',
        numbers: [23, 24, 54, 55],
      },
    ],
  },
  naming: {
    nameKey: '_命名',
    groups: [
      {
        id: 'names',
        nameKey: '_分组_文件夹和文件的名字',
        icon: 'category-names-line',
        numbers: [13, 33, 31, 46],
      },
    ],
  },
  download: {
    nameKey: '_下载',
    groups: [
      {
        id: 'behavior',
        nameKey: '_分组_下载行为',
        icon: 'category-strategy-line',
        numbers: [17, 16, 52, 57, 56, 62, 58],
      },
      {
        id: 'record',
        nameKey: '_分组_下载记录',
        icon: 'category-download-record-line',
        numbers: [28],
      },
      {
        id: 'files',
        nameKey: '_分组_保存内容',
        icon: 'category-metadata-line',
        numbers: [59, 22, 20, 19, 61],
      },
    ],
  },
  general: {
    nameKey: '_通用',
    groups: [
      {
        id: 'language',
        nameKey: '_分组_语言',
        icon: 'category-language-line',
        numbers: [32],
      },
      {
        id: 'operation',
        nameKey: '_分组_操作方式',
        icon: 'category-operation-line',
        numbers: [18],
      },
      {
        id: 'appearance',
        nameKey: '_分组_外观',
        icon: 'category-appearance-line',
        numbers: [60, 41, 53],
      },
      {
        id: 'manage',
        nameKey: '_分组_管理设置',
        icon: 'category-manage-settings-line',
        numbers: [37],
      },
    ],
  },
}

/** 根据分组生成导航及卡片定位需要的数据 */
const optionConfigs = {
  categorySchema: Object.fromEntries(
    (
      Object.entries(categories) as [
        OptionCategoryLevel1,
        (typeof categories)[OptionCategoryLevel1],
      ][]
    ).map(([page, category]) => [
      page,
      {
        nameKey: category.nameKey,
        level2: Object.fromEntries(
          category.groups.map((group, order) => [
            group.id,
            { ...group, order },
          ]),
        ),
      },
    ]),
  ) as Record<
    OptionCategoryLevel1,
    { nameKey: LangTextKey; level2: Record<string, Group & { order: number }> }
  >,
  options: (Object.keys(categories) as OptionCategoryLevel1[]).flatMap(
    (categoryLevel1) =>
      categories[categoryLevel1].groups.flatMap((group) =>
        group.numbers.map((no) => ({
          no,
          categoryLevel1,
          categoryLevel2: group.id,
        })),
      ),
  ),
}

/** 首页展开常用操作，各设置分类展开第一组 */
const defaultExpandedCards: ExpandedCards = {
  home: {
    pinnedOptions: true,
    crawlBtns: true,
    downloadArea: false,
    otherBtns: false,
  },
}

for (const page of Object.keys(categories) as OptionCategoryLevel1[]) {
  defaultExpandedCards[page] = Object.fromEntries(
    categories[page].groups.map((group, index) => [group.id, index === 0]),
  )
}

export { defaultExpandedCards, optionConfigs }
