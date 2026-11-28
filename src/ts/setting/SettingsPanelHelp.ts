import { Config } from '../Config'
import { EVT } from '../EVT'
import { lang } from '../Lang'
import { LangTextKey } from '../langText'
import { msgBox } from '../MsgBox'

/** 用新的帮助卡片展示 Fanbox 已有的帮助操作 */
class SettingsPanelHelp {
  constructor(root: HTMLDivElement) {
    const actions: {
      textKey: LangTextKey
      iconId: string
      href?: string
      run?: () => void
    }[] = [
      {
        textKey: '_常见问题',
        iconId: 'help',
        run: () => {
          let text =
            lang.transl('_常见问题说明') + lang.transl('_账户可能被封禁的警告')
          if (Config.mobile) {
            text += lang.transl('_移动端浏览器可能不会建立文件夹的说明')
          }
          msgBox.show(text, { title: lang.transl('_常见问题') })
        },
      },
      {
        textKey: '_最近更新',
        iconId: 'new-2',
        run: () => EVT.fire('showRecentUpdates'),
      },
      {
        textKey: '_github',
        iconId: 'github',
        href: 'https://github.com/xuejianxianzun/PixivFanboxDownloader',
      },
      {
        textKey: '_Discord',
        iconId: 'discord',
        href: 'https://discord.gg/u4wVMy7xJM',
      },
      {
        textKey: '_pixivDownloader',
        iconId: 'box-open',
        run: () =>
          msgBox.show(lang.transl('_pixivDownloader的说明'), {
            title: 'Powerful Pixiv Downloader',
          }),
      },
      {
        textKey: '_赞助我',
        iconId: 'heart-line',
        run: () =>
          msgBox.show(lang.transl('_赞助方式提示'), {
            title: lang.transl('_赞助我'),
          }),
      },
    ]
    const actionsWrap = document.createElement('div')
    actionsWrap.className = 'settingsPanel_helpActions'
    root.append(actionsWrap)

    for (const action of actions) {
      const button = action.href
        ? document.createElement('a')
        : document.createElement('button')
      if (button instanceof HTMLAnchorElement) {
        button.href = action.href!
        button.target = '_blank'
        button.rel = 'noopener noreferrer'
      } else {
        button.type = 'button'
        if (action.run) {
          button.addEventListener('click', action.run)
        }
      }
      button.className = 'settingsPanel_helpAction hasRippleAnimation'
      button.innerHTML = `
      <svg class="icon settingsPanel_helpActionIcon" aria-hidden="true">
        <use xlink:href="#${action.iconId}"></use>
      </svg>
      <span data-xztext="${action.textKey}"></span>
      <span class="ripple"></span>
      `
      actionsWrap.append(button)
    }
  }
}

export { SettingsPanelHelp }
