import { Config } from './Config'
import { EVT } from './EVT'
import type { SettingChangeData } from './setting/Settings'

type ThemeName = 'white' | 'dark'

// 下载器的主题默认跟随页面主题。如果用户设置了下载器主题，则不再跟随页面主题
class Theme {
  constructor() {
    this.bindEvents()
  }

  private readonly allTheme = ['white', 'dark']

  private readonly defaultTheme: ThemeName = 'white' // 默认主题

  private theme: ThemeName = 'white' // 保存当前使用的主题

  private settingTheme = '' // 保存用户设置的下载器主题

  private elList: Element[] = [] // 保存已注册的元素

  // 主题标记以及对应的 className
  // 把需要响应主题变化的元素注册到这个组件里，元素会被添加当前主题的 className
  private readonly classNameMap = new Map([
    ['white', 'theme-white'],
    ['dark', 'theme-dark'],
  ])

  // 页面上储存的主题标记，与本组件里的主题的对应关系
  private readonly htmlFlagMap: Map<string, ThemeName> = new Map([
    ['', 'white'],
    ['default', 'white'],
    ['light', 'white'],
    ['dark', 'dark'],
  ])

  /** 系统主题作为页面没有主题标记或可识别背景时的后备 */
  private readonly systemTheme = window.matchMedia(
    '(prefers-color-scheme: dark)',
  )

  /** 监听扩展设置、页面主题标记和系统偏好 */
  private bindEvents() {
    window.addEventListener(EVT.list.settingChange, (event) => {
      const data = (event as CustomEvent<{ data: SettingChangeData }>).detail
        .data
      if (data.name === 'theme' && typeof data.value === 'string') {
        this.settingTheme = data.value
        this.setTheme(data.value)
      }
    })

    const update = () => this.setTheme(this.settingTheme)
    this.systemTheme.addEventListener('change', update)
    const observer = new MutationObserver(update)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: [
        'class',
        'style',
        'data-immersive-translate-page-theme',
        'data-darkreader-mode',
      ],
    })
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ['class', 'style'],
    })
    update()
  }

  /** 检查 body 的 background，用“感知亮度”判断页面现在整体更接近亮色还是暗色。 */
  // Dark Reader 等扩展可以修改页面的实际背景色，Fanbox 的其他主题标记可能没有更新。
  private getThemeFromBackgroundColor(): ThemeName | null {
    const color = getComputedStyle(document.body)['backgroundColor']
    const rgba = this.parseBackgroundColor(color)
    if (!rgba) {
      return null
    }

    if (rgba.alpha === 0) {
      return null
    }

    // 使用感知亮度而不是 RGB 平均值。因为人眼对绿色最敏感，对蓝色最不敏感，
    // 所以 0.299 / 0.587 / 0.114 这组权重更符合“看起来亮还是暗”的直觉。
    const brightness = 0.299 * rgba.red + 0.587 * rgba.green + 0.114 * rgba.blue

    // 接近纯白时判定为亮色；接近 #222 或更暗时判定为暗色；中间区域返回 null，交给正常流程继续判断。
    if (brightness >= 245) {
      return 'white'
    }

    if (brightness <= 34) {
      return 'dark'
    }

    return null
  }

  /** 读取浏览器计算的 RGB 颜色及不透明度 */
  private parseBackgroundColor(color: string) {
    const match = color.match(
      /rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d*\.?\d+))?\)/,
    )
    if (!match) {
      return null
    }

    return {
      red: Number(match[1]),
      green: Number(match[2]),
      blue: Number(match[3]),
      alpha: match[4] === undefined ? 1 : Number(match[4]),
    }
  }

  /** 读取 Fanbox 页面主题，保留原有的沉浸式翻译和移动端主题检测 */
  private getThemeFromHtml(): ThemeName {
    const pageFlag =
      document.documentElement.dataset.immersiveTranslatePageTheme
    const pageTheme =
      (pageFlag ? this.htmlFlagMap.get(pageFlag) : undefined) ??
      (Config.mobile && document.body.classList.contains('dark')
        ? 'dark'
        : undefined) ??
      this.getThemeFromBackgroundColor() ??
      (this.systemTheme.matches ? 'dark' : this.defaultTheme)

    EVT.fire('getPageTheme', pageTheme)
    return pageTheme
  }

  /** 将扩展主题应用到已注册的控件 */
  private setTheme(flag: string) {
    // 如果用户设置了下载器主题，则始终使用下载器主题（忽略页面主题）
    if (this.allTheme.includes(this.settingTheme)) {
      flag = this.settingTheme
    }

    let result: ThemeName = 'white' // 储存根据标记所选择的主题

    // 根据标记，设置要使用的主题
    switch (flag) {
      case 'white':
        result = 'white'
        break
      case 'dark':
        result = 'dark'
        break
      default:
        // 如果传递的值是本模块不能识别的，包括 'auto'，就都自动获取
        result = this.getThemeFromHtml() || this.defaultTheme
        break
    }

    // 如果计算出的主题和当前主题不同，则执行变化
    if (result !== this.theme) {
      this.theme = result

      for (const el of this.elList) {
        this.setClass(el)
      }
    }
  }

  // 把元素注册到本组件里
  public register(el: Element) {
    this.elList.push(el)
    this.setClass(el)
  }

  // 给元素设置主题对应的 className
  private setClass(el: Element) {
    // 先清除所有主题颜色的 className
    for (const className of this.classNameMap.values()) {
      if (el.classList.contains(className)) {
        el.classList.remove(className)
      }
    }
    // 添加当前主题对应的 className
    const name = this.classNameMap.get(this.theme)
    name && el.classList.add(name)
  }
}

const theme = new Theme()
export { theme }
