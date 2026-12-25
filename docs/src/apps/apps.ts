/**
 * 应用列表数据：站点「应用」页（/apps/）与导航栏应用菜单共用。
 * 新增应用时，在对应分组数组顶部追加一条记录。
 */

export interface AppLink {
  /** 入口名称，如「App Store」「支持」「隐私政策」 */
  text: string;
  /**
   * 链接地址。站内地址以 / 开头（相对站点根），在当前页跳转；
   * 站外地址在新标签页打开。
   */
  link: string;
}

export interface AppItem {
  /** 应用名称 */
  name: string;
  /** 一句话定位 */
  desc: string;
  /** 平台标签，如 macOS、Web */
  platform: string;
  /** 主入口：导航栏应用菜单点击后跳转 */
  link: string;
  /** 图标（public 目录下的图片路径），优先于 icon */
  image?: string;
  /** 图标（emoji），与 image 二选一 */
  icon?: string;
  /** 相关信息入口，展示在「应用」页卡片底部 */
  links: AppLink[];
}

export interface AppSection {
  /** 分组标题 */
  title: string;
  apps: AppItem[];
}

/** 是否为站外链接 */
export function isExternalLink(link: string): boolean {
  return /^(?:https?:)?\/\//i.test(link);
}

export const appSections: AppSection[] = [
  {
    title: 'App Store',
    apps: [
      {
        name: 'Realtime Subtitle',
        desc: 'macOS 实时字幕工具',
        platform: 'macOS',
        link: 'https://apps.apple.com/cn/app/realtime-subtitle/id6814721341?mt=12',
        image: '/apps/realtime-subtitle.png',
        links: [
          {
            text: 'App Store',
            link: 'https://apps.apple.com/cn/app/realtime-subtitle/id6814721341?mt=12'
          }
        ]
      },
      {
        name: 'ZoneBar',
        desc: '菜单栏日历和多时区时间',
        platform: 'macOS',
        link: 'https://apps.apple.com/cn/app/zonebar-%E8%8F%9C%E5%8D%95%E6%A0%8F%E6%97%A5%E5%8E%86%E5%92%8C%E5%A4%9A%E6%97%B6%E5%8C%BA%E6%97%B6%E9%97%B4/id6787395500?mt=12',
        image: '/apps/zonebar.png',
        links: [
          {
            text: 'App Store',
            link: 'https://apps.apple.com/cn/app/zonebar-%E8%8F%9C%E5%8D%95%E6%A0%8F%E6%97%A5%E5%8E%86%E5%92%8C%E5%A4%9A%E6%97%B6%E5%8C%BA%E6%97%B6%E9%97%B4/id6787395500?mt=12'
          }
        ]
      },
      {
        name: 'Fast2FA',
        desc: '2FA 两步验证工具',
        platform: 'macOS',
        link: 'https://apps.apple.com/cn/app/fast2fa-authenticator/id6762446272?mt=12',
        image: '/apps/fast2fa.png',
        links: [
          {
            text: 'App Store',
            link: 'https://apps.apple.com/cn/app/fast2fa-authenticator/id6762446272?mt=12'
          }
        ]
      }
    ]
  },
  {
    title: '我的应用',
    apps: [
      {
        name: 'TransNative',
        desc: '原生的 macOS 菜单栏翻译应用',
        platform: 'macOS',
        link: '/app/transnative/',
        image: '/apps/transnative.png',
        links: [
          { text: '官网', link: '/app/transnative/' },
          { text: '支持', link: '/app/transnative/support/' },
          { text: '隐私政策', link: '/app/transnative/privacy/' }
        ]
      },
      {
        name: 'Snipin',
        desc: '轻量极速的 macOS 截图与标注工具',
        platform: 'macOS',
        link: '/app/snipin/',
        image: '/apps/snipin.png',
        links: [
          { text: '官网', link: '/app/snipin/' },
          { text: '支持', link: '/app/snipin/support/' },
          { text: '隐私政策', link: '/app/snipin/privacy/' }
        ]
      },
      {
        name: '航图',
        desc: '精选网址导航',
        platform: 'Web',
        link: 'https://nav.imarkr.com/',
        image: '/apps/hangtu.svg',
        links: [{ text: '官网', link: 'https://nav.imarkr.com/' }]
      }
    ]
  }
];
