import { EVT } from '../EVT'
import { Tools } from '../Tools'
import { lang } from '../Lang'
import { settings, setSetting } from './Settings'
import { toast } from '../Toast'
import { nameRuleManager } from './NameRuleManager'
import { theme } from '../Theme'

// 保存和加载命名规则列表
class SaveNamingRule {
  constructor(ruleInput: HTMLInputElement) {
    this.ruleInput = ruleInput

    Tools.clearSlot('saveNamingRule')
    const wrap = Tools.useSlot('saveNamingRule', this.html) as HTMLElement
    this.wrap = wrap
    theme.register(wrap)
    lang.register(wrap)

    this.saveBtn = wrap.querySelector('button.nameSave')! as HTMLButtonElement
    this.loadBtn = wrap.querySelector('button.nameLoad')! as HTMLButtonElement
    this.listWrap = wrap.querySelector('ul.namingRuleList')! as HTMLUListElement

    this.createList()
    this.show = false
    this.bindEvents()
  }

  private readonly limit = 20 // 最大保存数量
  private saveBtn: HTMLButtonElement
  private loadBtn: HTMLButtonElement
  private listWrap: HTMLElement
  /** 保存按钮、加载按钮及其列表的容器 */
  private wrap: HTMLElement
  private ruleInput: HTMLInputElement
  private _show = false // 是否显示列表

  /** 同步列表显隐和加载按钮状态 */
  private set show(expanded: boolean) {
    this._show = expanded
    this.listWrap.hidden = !expanded
    this.wrap.classList.toggle('expanded', expanded)
    this.loadBtn.setAttribute('aria-expanded', String(expanded))
  }

  private get show() {
    return this._show
  }

  private bindEvents() {
    this.saveBtn.addEventListener('click', () => {
      this.add(this.ruleInput.value)
    })

    this.loadBtn.addEventListener('click', () => {
      this.show = !this.show
    })

    this.wrap.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && this.show) {
        event.stopPropagation()
        this.show = false
        this.loadBtn.focus()
      }
    })

    document.addEventListener(
      'click',
      (event) => {
        if (
          this.show &&
          event.target instanceof Node &&
          !this.wrap.contains(event.target)
        ) {
          this.show = false
        }
      },
      true,
    )

    // 设置发生变化时重新创建列表
    window.addEventListener(EVT.list.settingChange, (ev: CustomEventInit) => {
      const data = ev.detail.data as any
      if (data.name === 'namingRuleList') {
        this.createList()
      }
    })
  }

  private add(rule: string) {
    if (settings.namingRuleList.length === this.limit) {
      this.delete(0)
    }
    // 如果这个规则已存在，不会重复添加它
    if (!settings.namingRuleList.includes(rule)) {
      const list = Array.from(settings.namingRuleList)
      list.push(rule)
      setSetting('namingRuleList', list)
    }

    toast.success(lang.transl('_已保存命名规则'))
  }

  private delete(index: number) {
    const list = Array.from(settings.namingRuleList)
    list.splice(index, 1)
    setSetting('namingRuleList', list)
  }

  private select(rule: string) {
    this.ruleInput.value = rule
    nameRuleManager.rule = rule
  }

  /** 生成可键盘加载或删除的已保存规则 */
  private createList() {
    this.listWrap.replaceChildren()
    for (const [index, rule] of settings.namingRuleList.entries()) {
      const item = document.createElement('li')
      const load = document.createElement('button')
      load.type = 'button'
      load.className = 'rule textButton'
      load.textContent = rule
      load.title = rule
      load.addEventListener('click', () => {
        this.select(rule)
        this.show = false
        this.loadBtn.focus()
      })
      const remove = document.createElement('button')
      remove.type = 'button'
      remove.className = 'delete textButton'
      remove.dataset.xztitle = '_删除'
      remove.title = lang.transl('_删除')
      remove.textContent = '×'
      remove.addEventListener('click', () => {
        this.delete(index)
        this.loadBtn.focus()
      })
      item.append(load, remove)
      this.listWrap.append(item)
    }

    if (!settings.namingRuleList.length) {
      const item = document.createElement('li')
      const text = document.createElement('i')
      lang.updateText(text, '_没有数据可供使用')
      item.append(text)
      this.listWrap.append(item)
    }
  }

  /** 命名规则操作的 DOM 模板 */
  private readonly html = `
  <div class="saveNamingRuleWrap">
  <button class="nameSave textButton borderButton has_tip" type="button" data-xztip="_保存命名规则提示" data-xztext="_保存"></button>
  <button class="nameLoad textButton borderButton" type="button" aria-controls="fanboxNamingRuleList" data-xztext="_加载"></button>
  <ul class="namingRuleList" id="fanboxNamingRuleList" hidden></ul>
  </div>`
}

export { SaveNamingRule }
