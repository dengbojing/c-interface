export const defaultLocale = 'zh-CN';
export const locales = [
  { id: 'zh-CN', label: '简体中文', path: '/' },
  { id: 'zh-TW', label: '繁體中文', path: '/zh-tw/' },
  { id: 'en', label: 'English', path: '/en/' },
];

export const messages = {
  "zh-CN": {
    "connection": {
      "caption": "选择节点，了解技术方向",
      "capabilities": "实现方向",
      "flow": "典型实现路径",
      "details": [
        {
          "intro": "从业务需求出发，兼顾使用体验、系统可维护性与后续扩展。",
          "capabilities": [
            ["Web 与移动应用","构建面向用户的多端应用、业务管理平台与内部工具。"],
            ["交互与业务界面","将复杂操作拆解为清晰的页面、表单和任务流程。"],
            ["模块化开发","通过组件复用、职责划分和持续迭代，让软件更易维护。"]
          ],
          "flow": ["业务需求","应用设计","软件交付"]
        },
        {
          "intro": "把信息结构、处理规则与工作流程连接起来，让数据真正服务于业务。",
          "capabilities": [
            ["数据建模","梳理实体关系、字段与规则，建立清晰和可扩展的数据结构。"],
            ["流程自动化","将重复性任务、状态流转和通知统一为可追踪的业务流程。"],
            ["查询与分析","通过检索、统计和可视化，将业务记录转化为可理解的信息。"]
          ],
          "flow": ["数据输入","规则处理","信息输出"]
        },
        {
          "intro": "让不同应用、服务与数据源通过明确的接口协作，减少系统之间的信息孤岛。",
          "capabilities": [
            ["接口与协议","定义 API 契约、数据格式和交互规则，降低系统之间的耦合。"],
            ["数据交换与同步","设计服务适配、消息传递及数据同步机制，连接不同业务系统。"],
            ["可靠性与可观测性","通过异常处理、重试策略和日志跟踪，提高集成链路的可维护性。"]
          ],
          "flow": ["系统 A","接口适配","系统 B"]
        }
      ]
    },
    "lab": { "title": "实验室", "intro": "在个人技术博客中探索设计复盘、开发实践及交互实验。", "action": "访问技术博客" },
    "metaTitle": "重庆因特菲斯信息技术有限公司｜软件开发与系统集成",
    "metaDescription": "重庆因特菲斯信息技术有限公司提供应用软件开发、业务数据与流程管理、系统集成服务。了解护理精灵的护理培训与考核功能，以及 IF 智能随访平台的患者随访、智能外呼与复诊提醒功能。",
    "language": "选择语言",
    "home": "因特菲斯 首页",
    "navigation": "主导航",
    "skip": "跳到正文",
    "toTop": "返回顶部",
    "nav": [
      "技术方向",
      "案例",
      "关于",
      "联系我们"
    ],
    "hero": [
      "把复杂需求，",
      "做成好用的软件。"
    ],
    "heroText": "专注于计算机软件与信息技术。把复杂的业务需求拆解成清晰的流程，做成易用、便于维护的应用系统。",
    "heroAction": "了解技术方向",
    "imageAlt": "16-bit 像素风书桌：墙上有白板和夜景窗户，桌上有书、笔筒和可输入命令的现代显示器",
    "bash": {"input":"输入 Bash 命令，按回车运行","output":"Bash 终端输出"},
    "directions": [
      [
        "应用软件",
        "围绕实际业务任务，设计易用的界面，开发便于维护的应用。"
      ],
      [
        "数据与流程",
        "梳理信息结构和业务规则，让记录、查询与协作有清晰的路径。"
      ],
      [
        "系统集成",
        "通过接口连接不同系统，让数据交换和业务衔接更顺畅。"
      ]
    ],
    "process": "从需求到交付",
    "steps": [
      [
        "理解需求",
        "确认用户、场景与核心问题。"
      ],
      [
        "设计与实现",
        "确定流程与界面，再开发可用版本。"
      ],
      [
        "验证与迭代",
        "用实际场景检验，根据反馈改进。"
      ]
    ],
    "copyright": "因特菲斯 版权所有",
    "brand": "因特菲斯",
    "companyName": "重庆因特菲斯信息技术有限公司",
    "cases": {
      "nursing": {
        "name": "护理精灵",
        "description": "护理人员综合能力管理平台，支持护理培训与考核。",
        "link": "进入护理精灵"
      },
      "follow-up": {
        "name": "IF智能随访平台",
        "description": "为医疗机构提供患者随访管理，支持随访规则、智能外呼和复诊提醒。",
        "link": "进入 IF 智能随访平台"
      }
    },
    "contact": {
      "heading": "商务与项目合作",
      "intro": "项目合作方向包括软件开发、系统集成，以及业务数据与流程管理。",
      "location": "联系地址",
      "email": "联系邮箱",
      "pending": "联系邮箱暂未公布。",
      "mapTitle": "金凤镇凤德路10号所在园区地图",
      "openMap": "在 OpenStreetMap 中查看"
    }
  },
  "zh-TW": {
    "connection": {
      "caption": "選擇節點，了解技術方向",
      "capabilities": "實作方向",
      "flow": "典型實作路徑",
      "details": [
        {
          "intro": "從業務需求出發，兼顧使用體驗、系統可維護性與後續擴充。",
          "capabilities": [
            ["Web 與行動應用","建置面向使用者的多端應用、業務管理平台與內部工具。"],
            ["互動與業務介面","將複雜操作拆解為清晰的頁面、表單和任務流程。"],
            ["模組化開發","透過元件重用、職責劃分和持續迭代，讓軟體更易維護。"]
          ],
          "flow": ["業務需求","應用設計","軟體交付"]
        },
        {
          "intro": "把資訊結構、處理規則與工作流程連接起來，讓資料真正服務於業務。",
          "capabilities": [
            ["資料建模","梳理實體關係、欄位與規則，建立清晰和可擴充的資料結構。"],
            ["流程自動化","將重複性任務、狀態流轉和通知統一為可追蹤的業務流程。"],
            ["查詢與分析","透過檢索、統計和視覺化，將業務紀錄轉化為可理解的資訊。"]
          ],
          "flow": ["資料輸入","規則處理","資訊輸出"]
        },
        {
          "intro": "讓不同應用、服務與資料來源透過明確的介面協作，減少系統之間的資訊孤島。",
          "capabilities": [
            ["介面與協定","定義 API 契約、資料格式和互動規則，降低系統之間的耦合。"],
            ["資料交換與同步","設計服務轉接、訊息傳遞及資料同步機制，連接不同業務系統。"],
            ["可靠性與可觀測性","透過例外處理、重試策略和日誌追蹤，提高整合鏈路的可維護性。"]
          ],
          "flow": ["系統 A","介面轉接","系統 B"]
        }
      ]
    },
    "lab": { "title": "實驗室", "intro": "在個人技術部落格中探索設計回顧、開發實踐及互動實驗。", "action": "造訪技術部落格" },
    "metaTitle": "重慶因特菲斯信息技術有限公司｜軟體開發與系統整合",
    "metaDescription": "重慶因特菲斯信息技術有限公司提供應用軟體開發、業務資料與流程管理、系統整合服務。了解護理精靈的護理培訓與考核功能，以及 IF 智能隨訪平台的病人追蹤、智慧外撥與回診提醒功能。",
    "language": "選擇語言",
    "home": "因特菲斯 首頁",
    "navigation": "主導覽",
    "skip": "跳至主要內容",
    "toTop": "返回頂端",
    "nav": [
      "技術方向",
      "案例",
      "關於",
      "聯絡我們"
    ],
    "hero": [
      "把複雜需求，",
      "做成好用的軟體。"
    ],
    "heroText": "專注於電腦軟體與資訊科技。將複雜的業務需求拆解成清楚的流程，打造易用且便於維護的應用系統。",
    "heroAction": "了解技術方向",
    "imageAlt": "16-bit 像素風書桌：牆上有白板和夜景窗戶，桌上有書、筆筒和可輸入指令的現代螢幕",
    "bash": {"input":"輸入 Bash 指令，按 Enter 執行","output":"Bash 終端機輸出"},
    "directions": [
      [
        "應用軟體",
        "從實際工作任務出發，設計易用的介面，開發便於維護的應用程式。"
      ],
      [
        "資料與流程",
        "梳理資訊結構與業務規則，讓記錄、查詢與協作有清楚的流程。"
      ],
      [
        "系統整合",
        "透過介面連接不同系統，讓資料交換與業務銜接更順暢。"
      ]
    ],
    "process": "從需求到交付",
    "steps": [
      [
        "了解需求",
        "確認使用者、使用情境與核心問題。"
      ],
      [
        "設計與實作",
        "確定流程與介面，再開發可用版本。"
      ],
      [
        "驗證與迭代",
        "以實際情境檢驗，並依回饋改進。"
      ]
    ],
    "copyright": "因特菲斯 版權所有",
    "brand": "因特菲斯",
    "companyName": "重慶因特菲斯信息技術有限公司",
    "cases": {
      "nursing": {
        "name": "護理精靈",
        "description": "護理人員綜合能力管理平台，支援護理培訓與考核。",
        "link": "進入護理精靈"
      },
      "follow-up": {
        "name": "IF智能隨訪平台",
        "description": "為醫療機構提供病人追蹤管理，支援追蹤規則、智慧外撥與回診提醒。",
        "link": "進入 IF 智能隨訪平台"
      }
    },
    "contact": {
      "heading": "商務與專案合作",
      "intro": "專案合作方向包括軟體開發、系統整合，以及業務資料與流程管理。",
      "location": "聯絡地址",
      "email": "聯絡信箱",
      "pending": "聯絡信箱尚未公布。",
      "mapTitle": "金鳳鎮鳳德路10號所在園區地圖",
      "openMap": "在 OpenStreetMap 中查看"
    }
  },
  "en": {
    "connection": {
      "caption": "Select a node to explore",
      "capabilities": "Implementation areas",
      "flow": "Typical implementation flow",
      "details": [
        {
          "intro": "Starting with business needs, we balance user experience, maintainability, and room for future growth.",
          "capabilities": [
            ["Web and mobile apps","Build cross-device applications, business management platforms, and internal tools."],
            ["Interaction and interfaces","Break complex operations into clear screens, forms, and task flows."],
            ["Modular development","Use reusable components, separation of concerns, and iteration to keep software maintainable."]
          ],
          "flow": ["Business needs","App design","Delivery"]
        },
        {
          "intro": "Connect information structures, processing rules, and workflows so data can support business operations.",
          "capabilities": [
            ["Data modeling","Define entities, fields, relationships, and rules for clear, extensible data structures."],
            ["Workflow automation","Bring repetitive tasks, state transitions, and notifications into traceable workflows."],
            ["Queries and analysis","Use search, reporting, and visualization to turn business records into understandable information."]
          ],
          "flow": ["Data input","Rule processing","Information output"]
        },
        {
          "intro": "Connect applications, services, and data sources through clear interfaces to reduce information silos.",
          "capabilities": [
            ["Interfaces and protocols","Define API contracts, data formats, and interaction rules to reduce coupling."],
            ["Data exchange and synchronization","Design service adapters, messaging, and data synchronization across business systems."],
            ["Reliability and observability","Use error handling, retry strategies, and logging to make integration paths easier to maintain."]
          ],
          "flow": ["System A","Interface adapter","System B"]
        }
      ]
    },
    "lab": { "title": "Lab", "intro": "Explore design retrospectives, engineering notes, and interactive experiments on the personal technical blog.", "action": "Visit the technical blog" },
    "metaTitle": "Chongqing Interface | Software Development and Systems Integration",
    "metaDescription": "Chongqing Interface develops software and integrates business systems. Explore Nursing Genie for nurse training and IF Smart Follow-up for patient outreach.",
    "language": "Choose language",
    "home": "Interface home",
    "navigation": "Main navigation",
    "skip": "Skip to main content",
    "toTop": "Back to top",
    "nav": [
      "Technology",
      "Case Studies",
      "About",
      "Contact"
    ],
    "hero": [
      "Complex needs.",
      "Practical software."
    ],
    "heroText": "We turn complex business requirements into clear workflows and build software that is straightforward to use and maintain.",
    "heroAction": "Explore our technology",
    "imageAlt": "16-bit pixel-art desk with books, a pencil cup, a whiteboard, and a modern interactive monitor beneath a window at night",
    "bash": {"input":"Bash command, press Enter to run","output":"Bash terminal output"},
    "directions": [
      [
        "Application software",
        "We design easy-to-use interfaces and build maintainable applications for day-to-day work."
      ],
      [
        "Data and workflows",
        "We organize data and business rules so teams can record, find, and share information more easily."
      ],
      [
        "Systems integration",
        "We connect software through interfaces so data and work can move between systems."
      ]
    ],
    "process": "From needs to delivery",
    "steps": [
      [
        "Understand needs",
        "Identify the users, their tasks, and the problem to solve."
      ],
      [
        "Design and build",
        "Define the workflow and interface, then build a working version."
      ],
      [
        "Test and improve",
        "Test in real scenarios and use feedback to make improvements."
      ]
    ],
    "copyright": "Interface. All rights reserved.",
    "brand": "Interface",
    "companyName": "Chongqing Interface Information Technology Co., Ltd.",
    "cases": {
      "nursing": {
        "name": "Nursing Genie",
        "description": "A platform for managing nursing staff competencies, training, and assessments.",
        "link": "Open Nursing Genie"
      },
      "follow-up": {
        "name": "IF Smart Follow-up Platform",
        "description": "Patient follow-up management for healthcare organizations, with configurable rules, automated outbound calls, and return-visit reminders.",
        "link": "Open IF Smart Follow-up Platform"
      }
    },
    "contact": {
      "heading": "Business and project inquiries",
      "intro": "We work with partners on software development, systems integration, and business workflows.",
      "location": "Contact address",
      "email": "Email",
      "pending": "A contact email has not been published.",
      "mapTitle": "Map of the business park at 10 Fengde Road",
      "openMap": "View on OpenStreetMap"
    }
  }
};

const findLocale = (value) => locales.find(({ id }) => id === value);
const storageKey = 'c-interface:locale';

export function resolveLocale(url, remembered) {
  const path = url.pathname.replace(/\/index\.html$/, '/');
  const route = path === '/'
    ? findLocale(remembered)
    : locales.find((locale) => locale.path === path || locale.path === path + '/');
  return findLocale(url.searchParams.get('lang')) ?? route ?? findLocale(defaultLocale);
}

export function localeUrl(url, locale) {
  const next = new URL(url);
  next.pathname = locale.path;
  next.searchParams.delete('lang');
  return next;
}

export function loadLocale() {
  const url = new URL(window.location.href);
  let remembered;
  try { remembered = window.localStorage.getItem(storageKey); } catch {}
  const locale = resolveLocale(url, remembered);
  if (url.searchParams.has('lang') || url.pathname !== locale.path) {
    if (findLocale(url.searchParams.get('lang'))) rememberLocale(locale.id);
    window.location.replace(localeUrl(url, locale));
    return null;
  }
  return locale.id;
}

function rememberLocale(id) {
  try { window.localStorage.setItem(storageKey, id); } catch {}
}

export function selectLanguage(id) {
  const locale = findLocale(id);
  if (!locale) return;
  rememberLocale(id);
  window.location.replace(localeUrl(window.location.href, locale));
}
