type NewOption = {
  id: number
  time: number
}

/** 显示近期新增设置的角标 */
class Options {
  /** 初始化角标时使用的当前时间 */
  private readonly now = Date.now()
  /** 从设置添加起保留角标的时长 */
  private readonly newRange = 1000 * 60 * 60 * 24 * 90
  /** 设置编号及添加时间 */
  private readonly newOptions: NewOption[] = [
    {
      // 颜色主题
      id: 60,
      // 2026-04-29
      time: 1777455427080,
    },
    {
      // 保存投稿中的评论
      id: 61,
      // 2026-08-11
      time: 1786406400000,
    },
    {
      // 文件名重复时的处理方式
      id: 62,
      // 2026-09-08
      time: 1788799748741,
    },
  ]

  /** 为仍在显示期限内的设置添加角标 */
  public init(allOptions: NodeListOf<HTMLElement>) {
    for (const option of allOptions) {
      const added = this.newOptions.find(
        (item) => item.id === Number(option.dataset.no),
      )
      if (!added || this.now - added.time > this.newRange) {
        continue
      }
      option.classList.add('new')
      option.insertAdjacentHTML(
        'afterbegin',
        '<span class="settingsPanel_newBadge" aria-hidden="true"><svg class="icon settingsPanel_newBadgeIcon"><use href="#new"></use></svg></span>',
      )
    }
  }
}

/** 由设置表单初始化的角标管理器 */
const options = new Options()
export { options }
