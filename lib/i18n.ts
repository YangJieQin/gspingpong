export type Locale = 'en' | 'zh'
export const locales: Locale[] = ['en', 'zh']
export const defaultLocale: Locale = 'en'

const dict = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      training: 'Training',
      openPlay: 'Open Play',
      team: 'The Team',
      membership: 'Membership',
      contact: 'Contact'
    },
    hero: {
      title: `Golden State\nPing Pong`,
      subtitle: 'Milpitas Ping Pong community. We offer group training, private lessons, and open play for all levels!',
      ctaPrimary: 'See Schedule',
      ctaSecondary: 'Join the Club'
    },
    footer: {
      hours: 'Hours',
      location: 'Location',
      contact: 'Contact',
      rights: 'All rights reserved.'
    },
    misc: {
      bookNow: 'Book Now',
      learnMore: 'Learn more',
      address: 'Address',
      phone: 'Phone',
      email: 'Email',
      language: '中文',
      mapTitle: 'Map to Golden State Ping Pong'
    }
  },
  zh: {
    nav: {
      home: '首页',
      about: '关于我们',
      training: '培训',
      openPlay: '自由打',
      team: '教练团队',
      membership: '会员',
      contact: '联系'
    },
    hero: {
      title: '训练 · 比赛 · 乐趣',
      subtitle: '米尔皮塔斯乒乓球社区——自由打、专业私教与联赛。',
      ctaPrimary: '查看时间表',
      ctaSecondary: '加入俱乐部'
    },
    footer: {
      hours: '营业时间',
      location: '地址',
      contact: '联系方式',
      rights: '版权所有。'
    },
    misc: {
      bookNow: '立即预约',
      learnMore: '了解更多',
      address: '地址',
      phone: '电话',
      email: '邮箱',
      language: 'EN',
      mapTitle: 'Golden State Ping Pong 地图'
    }
  }
} as const

export function getDict(locale: Locale) {
  return dict[locale] ?? dict[defaultLocale]
}
