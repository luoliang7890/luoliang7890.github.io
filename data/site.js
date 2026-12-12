// 由 data/site.json 自动生成，请勿手改。修改后运行：python3 scripts/build_data.py
window.SITE_DATA = {
  "_说明": "本文件是站点唯一需要维护的清单：studio 为工作室信息，apps 为应用列表。页面 index.html 通过同目录的 site.js 读取（site.js 由本文件自动生成，请勿手改 site.js）。",
  "schemaVersion": 1,
  "defaultLocale": "zh-Hans",
  "supportedLocales": [
    "zh-Hans",
    "en"
  ],
  "_多语言说明": "首页支持简体中文和英文切换，默认 zh-Hans。右上角下拉框切换语言，选择记在浏览器本地。文案按语言代码存放；缺少某种语言时回退到 defaultLocale。",
  "studio": {
    "name": {
      "zh-Hans": "luoliang app team",
      "en": "luoliang app team"
    },
    "slogan": {
      "zh-Hans": "认真做好每一款应用",
      "en": "Made with care, every app"
    },
    "intro": {
      "zh-Hans": "我们做实用的应用，每一款都围绕用户切身需求来做。你可以在这里查看这些应用，以及它们的介绍和支持信息。",
      "en": "We make practical apps, and each one is built around what users actually need. Here you can browse these apps, along with their introductions and support information."
    },
    "contactEmail": "luoliang7890@126.com",
    "_联系邮箱说明": "这一个邮箱同时是开发者邮箱、App Store Connect 账号邮箱、页面联系人邮箱和 GitHub 账号邮箱。须经用户确认后再填写；留空时页面显示占位文字。也可写在本地凭据 config/asc.credentials.json 的 accountEmail，同步时复制到这里。",
    "appStoreDeveloperUrl": ""
  },
  "ui": {
    "zh-Hans": {
      "navApps": "应用",
      "navContact": "联系我们",
      "heroCtaExplore": "浏览应用",
      "heroCtaContact": "联系我们",
      "statApps": "款应用",
      "appsEyebrow": "我们的应用",
      "appsTitle": "应用一览",
      "cardCta": "查看详情",
      "exampleBadge": "示例",
      "beliefsEyebrow": "理念",
      "beliefsTitle": "我们在意的事",
      "contactEyebrow": "联系我们",
      "contactTitle": "有问题或建议？",
      "contactSubtitle": "欢迎通过邮件与我们联系。",
      "contactEmailPending": "联系邮箱待确认",
      "navBeliefs": "理念",
      "langLabel": "语言",
      "themeToggle": "切换深浅色"
    },
    "en": {
      "navApps": "Apps",
      "navBeliefs": "Beliefs",
      "navContact": "Contact",
      "heroCtaExplore": "Browse apps",
      "heroCtaContact": "Contact us",
      "statApps": "apps",
      "appsEyebrow": "Our apps",
      "appsTitle": "All apps",
      "cardCta": "View details",
      "exampleBadge": "Example",
      "beliefsEyebrow": "Beliefs",
      "beliefsTitle": "What we care about",
      "contactEyebrow": "Contact us",
      "contactTitle": "Questions or suggestions?",
      "contactSubtitle": "Feel free to email us.",
      "contactEmailPending": "Contact email pending",
      "langLabel": "Language",
      "themeToggle": "Toggle light and dark mode"
    }
  },
  "beliefs": [
    {
      "title": {
        "zh-Hans": "专注体验",
        "en": "Focus on experience"
      },
      "desc": {
        "zh-Hans": "把常用操作做顺手，打开就能完成要做的事。",
        "en": "Make everyday actions smooth, so you can finish what you came to do."
      }
    },
    {
      "title": {
        "zh-Hans": "简洁可靠",
        "en": "Simple and reliable"
      },
      "desc": {
        "zh-Hans": "界面保持清楚，功能按实际用途来做，不堆多余步骤。",
        "en": "Keep the interface clear, and build features around their actual purpose, without extra steps."
      }
    },
    {
      "title": {
        "zh-Hans": "持续改进",
        "en": "Keep improving"
      },
      "desc": {
        "zh-Hans": "根据使用中遇到的问题继续调整，让应用更好用。",
        "en": "Keep adjusting based on problems found in use, so the apps become easier to use."
      }
    }
  ],
  "sync": {
    "appStoreConnect": {
      "enabled": true,
      "status": "synced",
      "note": "由 scripts/sync_apps.py 执行：用本地凭据（config/asc.credentials.json，已 gitignore）调用 App Store Connect API 列出应用，再用公开 iTunes Lookup 补 mzstatic 图标链接和 App Store 页面链接，写回 apps。缺少凭据时不改动数据。",
      "credentialsFile": "config/asc.credentials.json",
      "lastSyncedAt": "2026-12-12T01:36:33-08:00"
    }
  },
  "apps": [
    {
      "id": "table",
      "isExample": false,
      "platforms": [
        "iPhone",
        "iPad"
      ],
      "ascLocales": [
        "en-US"
      ],
      "accent": {
        "from": "#3b82f6",
        "to": "#6366f1"
      },
      "locales": {
        "zh-Hans": {
          "name": "SnapTable-sheet",
          "tagline": "",
          "blurb": "",
          "highlights": []
        },
        "en": {
          "name": "SnapTable-sheet",
          "tagline": "Photo tables to Excel & CSV",
          "blurb": "",
          "highlights": []
        }
      },
      "appleId": "6845347970",
      "bundleId": "liang.snap.table",
      "iconUrl": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/68/5d/f2/685df230-a32b-334c-dafa-214ca8a2dc20/AppIcon-1x_U007epad-0-1-0-85-220-0.png/512x512bb.jpg",
      "appStoreUrl": "https://apps.apple.com/cn/app/snaptable-sheet/id6845347970?uo=4",
      "order": 1,
      "siteUrl": "table/"
    },
    {
      "id": "qhcam",
      "isExample": false,
      "platforms": [
        "iPhone"
      ],
      "ascLocales": [
        "zh-Hans"
      ],
      "accent": {
        "from": "#f59e0b",
        "to": "#ef4444"
      },
      "locales": {
        "zh-Hans": {
          "name": "Memorise Mobile Camera",
          "tagline": "Wi-Fi智能连接",
          "blurb": "",
          "highlights": []
        }
      },
      "appleId": "1504037009",
      "bundleId": "luo.liang.qhcam",
      "iconUrl": "",
      "appStoreUrl": "https://apps.apple.com/cn/app/id1504037009",
      "order": 2,
      "siteUrl": "qhcam/"
    },
    {
      "id": "wjcsh",
      "isExample": false,
      "platforms": [
        "iPhone",
        "iPad"
      ],
      "ascLocales": [
        "zh-Hans"
      ],
      "accent": {
        "from": "#10b981",
        "to": "#0ea5e9"
      },
      "locales": {
        "zh-Hans": {
          "name": "换机助手一键换机-手机克隆",
          "tagline": "近场互传 · 本机整理更省心 - 靠近即传 · 不经云端",
          "blurb": "",
          "highlights": []
        }
      },
      "appleId": "6801724594",
      "bundleId": "dian.hao.wjcsh",
      "iconUrl": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/c9/d7/cc/c9d7ccc0-e17d-758a-6996-af318aab6a18/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg",
      "appStoreUrl": "https://apps.apple.com/cn/app/%E6%8D%A2%E6%9C%BA%E5%8A%A9%E6%89%8B%E4%B8%80%E9%94%AE%E6%8D%A2%E6%9C%BA-%E6%89%8B%E6%9C%BA%E5%85%8B%E9%9A%86/id6801724594?uo=4",
      "order": 3,
      "siteUrl": "wjcsh/"
    },
    {
      "id": "cpdq",
      "isExample": false,
      "platforms": [
        "iPhone",
        "iPad"
      ],
      "ascLocales": [
        "zh-Hans"
      ],
      "accent": {
        "from": "#8b5cf6",
        "to": "#ec4899"
      },
      "locales": {
        "zh-Hans": {
          "name": "菜谱大全 - 厨房里的美食指南",
          "tagline": "厨房里必备菜谱大全",
          "blurb": "",
          "highlights": []
        }
      },
      "appleId": "6806134795",
      "bundleId": "com.yiwan.cpdq",
      "iconUrl": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/90/15/50/90155084-f093-452c-a3f0-12f38ceeb573/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg",
      "appStoreUrl": "https://apps.apple.com/cn/app/%E8%8F%9C%E8%B0%B1%E5%A4%A7%E5%85%A8-%E5%8E%A8%E6%88%BF%E9%87%8C%E7%9A%84%E7%BE%8E%E9%A3%9F%E6%8C%87%E5%8D%97/id6806134795?uo=4",
      "order": 4,
      "siteUrl": "cpdq/"
    },
    {
      "id": "hm",
      "isExample": false,
      "platforms": [
        "iPhone",
        "iPad"
      ],
      "ascLocales": [
        "zh-Hans"
      ],
      "accent": {
        "from": "#0ea5e9",
        "to": "#14b8a6"
      },
      "locales": {
        "zh-Hans": {
          "name": "电工证宝典-电工证考试题库",
          "tagline": "非常全面的电工试题，提升你的电工能力",
          "blurb": "",
          "highlights": []
        }
      },
      "appleId": "6794274698",
      "bundleId": "ysm.dgt.prictice.hm",
      "iconUrl": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/2e/25/e2/2e25e272-aec1-d9e7-9528-e70084aeeed7/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg",
      "appStoreUrl": "https://apps.apple.com/cn/app/%E7%94%B5%E5%B7%A5%E8%AF%81%E5%AE%9D%E5%85%B8-%E7%94%B5%E5%B7%A5%E8%AF%81%E8%80%83%E8%AF%95%E9%A2%98%E5%BA%93/id6794274698?uo=4",
      "order": 5,
      "siteUrl": "hm/"
    },
    {
      "id": "syxj",
      "isExample": false,
      "platforms": [
        "iPhone"
      ],
      "ascLocales": [
        "zh-Hans"
      ],
      "accent": {
        "from": "#3b82f6",
        "to": "#6366f1"
      },
      "locales": {
        "zh-Hans": {
          "name": "水印相机-改改水印-时间地点工作打卡",
          "tagline": "时间地点自定义水印相机拍照打卡",
          "blurb": "",
          "highlights": []
        }
      },
      "appleId": "6828432405",
      "bundleId": "ll.dian.syxj",
      "iconUrl": "",
      "appStoreUrl": "https://apps.apple.com/cn/app/id6828432405",
      "order": 6,
      "siteUrl": "syxj/"
    },
    {
      "id": "wenjiangl",
      "isExample": false,
      "platforms": [
        "iPhone"
      ],
      "ascLocales": [
        "zh-Hans"
      ],
      "accent": {
        "from": "#f59e0b",
        "to": "#ef4444"
      },
      "locales": {
        "zh-Hans": {
          "name": "exe文件-mt文件管理器",
          "tagline": "本机压缩、解压和私密相册",
          "blurb": "",
          "highlights": []
        }
      },
      "appleId": "6827926117",
      "bundleId": "ll.dian.wenjiangl",
      "iconUrl": "",
      "appStoreUrl": "https://apps.apple.com/cn/app/id6827926117",
      "order": 7,
      "siteUrl": "wenjiangl/"
    },
    {
      "id": "laohli",
      "isExample": false,
      "platforms": [
        "iPhone"
      ],
      "ascLocales": [
        "zh-Hans"
      ],
      "accent": {
        "from": "#10b981",
        "to": "#0ea5e9"
      },
      "locales": {
        "zh-Hans": {
          "name": "黄历万年历-传统黄历查询",
          "tagline": "每天待办工作备忘录，传统节假日提醒",
          "blurb": "",
          "highlights": []
        }
      },
      "appleId": "6821892493",
      "bundleId": "ll.com.laohli",
      "iconUrl": "",
      "appStoreUrl": "https://apps.apple.com/cn/app/id6821892493",
      "order": 8,
      "siteUrl": "laohli/"
    },
    {
      "id": "yiwtqsy",
      "isExample": false,
      "platforms": [
        "iPhone"
      ],
      "ascLocales": [
        "zh-Hans"
      ],
      "accent": {
        "from": "#8b5cf6",
        "to": "#ec4899"
      },
      "locales": {
        "zh-Hans": {
          "name": "去水印大师-视频去水印&图片去水印",
          "tagline": "一键去除照片视频水印文字logo",
          "blurb": "",
          "highlights": []
        }
      },
      "appleId": "6812601203",
      "bundleId": "luol.dian.yiwtqsy",
      "iconUrl": "",
      "appStoreUrl": "https://apps.apple.com/cn/app/id6812601203",
      "order": 9,
      "siteUrl": "yiwtqsy/"
    },
    {
      "id": "yybjq",
      "isExample": false,
      "platforms": [
        "iPhone"
      ],
      "ascLocales": [
        "zh-Hans"
      ],
      "accent": {
        "from": "#0ea5e9",
        "to": "#14b8a6"
      },
      "locales": {
        "zh-Hans": {
          "name": "音频剪辑 - 音频编辑语音裁剪大师 · 音效编辑混音软件",
          "tagline": "本机剪辑与语音，隐私友好的本地音频工具",
          "blurb": "",
          "highlights": []
        }
      },
      "appleId": "6801740624",
      "bundleId": "dian.hao.yybjq",
      "iconUrl": "",
      "appStoreUrl": "https://apps.apple.com/cn/app/id6801740624",
      "order": 10,
      "siteUrl": "yybjq/"
    },
    {
      "id": "bzrgzt",
      "isExample": false,
      "platforms": [
        "iPhone"
      ],
      "ascLocales": [
        "zh-Hans"
      ],
      "accent": {
        "from": "#3b82f6",
        "to": "#6366f1"
      },
      "locales": {
        "zh-Hans": {
          "name": "班主任小助手 - 工作台",
          "tagline": "本地管理班级事务",
          "blurb": "",
          "highlights": []
        }
      },
      "appleId": "6802226513",
      "bundleId": "csjf.tfef.bzrgzt",
      "iconUrl": "",
      "appStoreUrl": "https://apps.apple.com/cn/app/id6802226513",
      "order": 11,
      "siteUrl": "bzrgzt/"
    },
    {
      "id": "tslj",
      "isExample": false,
      "platforms": [
        "iPhone"
      ],
      "ascLocales": [
        "zh-Hans"
      ],
      "accent": {
        "from": "#f59e0b",
        "to": "#ef4444"
      },
      "locales": {
        "zh-Hans": {
          "name": "滤镜相机 - 复古胶片和CCD效果",
          "tagline": "本机修图，照片不上传，滤镜调色",
          "blurb": "",
          "highlights": []
        }
      },
      "appleId": "6802225258",
      "bundleId": "dian.hao.tslj",
      "iconUrl": "",
      "appStoreUrl": "https://apps.apple.com/cn/app/id6802225258",
      "order": 12,
      "siteUrl": "tslj/"
    },
    {
      "id": "aemoji",
      "isExample": false,
      "platforms": [
        "iPhone",
        "iPad"
      ],
      "ascLocales": [
        "zh-Hans"
      ],
      "accent": {
        "from": "#10b981",
        "to": "#0ea5e9"
      },
      "locales": {
        "zh-Hans": {
          "name": "GIF表情包 - GIF表情包大全，表情包制作，斗图神器",
          "tagline": "gif表情包制作，朋友圈斗图神器",
          "blurb": "",
          "highlights": []
        }
      },
      "appleId": "1495145908",
      "bundleId": "liang.luo.aemoji",
      "iconUrl": "https://is1-ssl.mzstatic.com/image/thumb/Purple123/v4/4e/f4/00/4ef400a0-b150-93f5-03bc-0b6a7042bdd7/AppIcon-0-0-1x_U007emarketing-0-0-0-7-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/512x512bb.jpg",
      "appStoreUrl": "https://apps.apple.com/cn/app/gif%E8%A1%A8%E6%83%85%E5%8C%85-gif%E8%A1%A8%E6%83%85%E5%8C%85%E5%A4%A7%E5%85%A8-%E8%A1%A8%E6%83%85%E5%8C%85%E5%88%B6%E4%BD%9C-%E6%96%97%E5%9B%BE%E7%A5%9E%E5%99%A8/id1495145908?uo=4",
      "order": 13,
      "siteUrl": "aemoji/"
    }
  ]
};
