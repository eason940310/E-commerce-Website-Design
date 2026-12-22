
// Complete Product Catalog with Brands, Versions, and Promo Offers
const PRODUCTS = [
  // ================= 手機 (phone) =================
  {
    id: "ph-apple-16p",
    page: "phone",
    category: "手機",
    subCategory: "旗艦手機",
    brand: "Apple",
    name: "iPhone 16 Pro Max",
    desc: "A18 Pro 晶片、5 倍光學變焦望遠相機、航太級鈦金屬設計。",
    promoTitle: "限時禮遇｜現折 NT$2,500 + 贈 MagSafe 保護殼",
    isPromo: true,
    versions: [
      { label: "256GB 原色鈦金屬", price: 42400, orig: 44900 },
      { label: "512GB 沙漠鈦金屬", price: 49400, orig: 51900 },
      { label: "1TB 黑色鈦金屬", price: 56400, orig: 58900 }
    ],
    icon: "phone"
  },
  {
    id: "ph-samsung-s25u",
    page: "phone",
    category: "手機",
    subCategory: "旗艦手機",
    brand: "Samsung",
    name: "Galaxy S25 Ultra",
    desc: "內建 S Pen、Galaxy AI 即時翻譯與 2 億畫素超清晰夜拍鏡頭。",
    promoTitle: "旗艦特惠｜現折 NT$3,000 + 贈 45W 快充組",
    isPromo: true,
    versions: [
      { label: "12G/256GB 鈦黑", price: 40900, orig: 43900 },
      { label: "12G/512GB 鈦銀", price: 44900, orig: 47900 },
      { label: "16G/1TB 鈦灰", price: 52900, orig: 55900 }
    ],
    icon: "phone"
  },
  {
    id: "ph-google-p9p",
    page: "phone",
    category: "手機",
    subCategory: "AI 手機",
    brand: "Google",
    name: "Pixel 9 Pro XL",
    desc: "Google Tensor G4 晶片，搭載 Gemini 深度整合與專業級三鏡頭系統。",
    promoTitle: "AI 專案｜買就送 Google One 2TB 半年訂閱",
    isPromo: false,
    versions: [
      { label: "16G/256GB 曜石黑", price: 36990, orig: 39990 },
      { label: "16G/512GB 陶瓷米", price: 40990, orig: 43990 }
    ],
    icon: "phone"
  },
  {
    id: "ph-xiaomi-15u",
    page: "phone",
    category: "手機",
    subCategory: "影像旗艦",
    brand: "小米",
    name: "Xiaomi 15 Ultra 徠卡版",
    desc: "徠卡 Summilux 光學鏡頭、1 吋大底感光元件與 90W 極速快充。",
    promoTitle: "早鳥加碼｜現折 NT$2,000 + 贈專業攝影手把",
    isPromo: true,
    versions: [
      { label: "16G/512GB 經典黑銀", price: 32999, orig: 34999 },
      { label: "16G/1TB 素皮黑", price: 36999, orig: 38999 }
    ],
    icon: "phone"
  },
  {
    id: "ph-sony-x1vi",
    page: "phone",
    category: "手機",
    subCategory: "影音旗艦",
    brand: "SONY",
    name: "Xperia 1 VI",
    desc: "85-170mm 連續光學變焦、Bravia 顯示技術與 3.5mm 職人耳機孔。",
    promoTitle: "索粉回饋｜現折 NT$2,500 + 贈原廠立架背蓋",
    isPromo: false,
    versions: [
      { label: "12G/256GB 墨綠", price: 37490, orig: 39990 },
      { label: "12G/512GB 夜黑", price: 41490, orig: 43990 }
    ],
    icon: "phone"
  },
  {
    id: "ph-asus-zf11u",
    page: "phone",
    category: "手機",
    subCategory: "AI 旗艦",
    brand: "ASUS",
    name: "Zenfone 11 Ultra",
    desc: "六軸防手震 Hybrid 雲台 3.0、AI 錄音筆記與 5500mAh 超長續航。",
    promoTitle: "台灣品牌月｜現折 NT$1,800 享 12 期零利率",
    isPromo: false,
    versions: [
      { label: "12G/256GB 永恆黑", price: 28190, orig: 29990 },
      { label: "16G/512GB 迷霧灰", price: 32190, orig: 33990 }
    ],
    icon: "phone"
  },

  // ================= 電腦硬體 (pc - hardware) =================
  {
    id: "pc-gpu-5080",
    page: "pc",
    group: "電腦",
    category: "顯示卡",
    brand: "ASUS ROG",
    name: "ROG Astral GeForce RTX 5080",
    desc: "四風扇散熱架構、超合金供電模組，專為 4K 光線追蹤與 AI 運算打造。",
    promoTitle: "裝機優惠｜加購電源現折 NT$1,500",
    isPromo: true,
    versions: [
      { label: "16GB GDDR7 OC 超頻版", price: 43990, orig: 45990 },
      { label: "16GB GDDR7 一體式水冷版", price: 48990, orig: 50990 }
    ],
    icon: "gpu"
  },
  {
    id: "pc-gpu-msi4070s",
    page: "pc",
    group: "電腦",
    category: "顯示卡",
    brand: "MSI",
    name: "GeForce RTX 4070 Ti SUPER GAMING X SLIM",
    desc: "輕量化三風扇 TRI FROZR 3 散熱設計，兼顧高幀率與靜音表現。",
    promoTitle: "熱銷特價｜現折 NT$2,000 + 贈顯卡支撐架",
    isPromo: false,
    versions: [
      { label: "16GB 經典黑", price: 28900, orig: 30900 },
      { label: "16GB 純白特別版", price: 29900, orig: 31900 }
    ],
    icon: "gpu"
  },
  {
    id: "pc-cpu-9800x3d",
    page: "pc",
    group: "電腦",
    category: "cpu",
    brand: "AMD",
    name: "Ryzen 7 9800X3D 處理器",
    desc: "第二代 3D V-Cache 技術、8 核心 16 執行緒，電競幀率王者。",
    promoTitle: "電競神U｜搭主機板現折 NT$1,000",
    isPromo: true,
    versions: [
      { label: "代理商盒裝版 (無風扇)", price: 16450, orig: 17200 },
      { label: "含旗艦 360 水冷超值包", price: 20900, orig: 22400 }
    ],
    icon: "cpu"
  },
  {
    id: "pc-cpu-i9",
    page: "pc",
    group: "電腦",
    category: "cpu",
    brand: "Intel",
    name: "Core Ultra 9 285K 處理器",
    desc: "24 核心混合架構、內建 NPU AI 引擎，高負載渲染與創作首選。",
    promoTitle: "創作者專案｜現折 NT$1,200 + 贈散熱膏",
    isPromo: false,
    versions: [
      { label: "LGA1851 正式盒裝版", price: 19800, orig: 21000 }
    ],
    icon: "cpu"
  },
  {
    id: "pc-ram-corsair",
    page: "pc",
    group: "電腦",
    category: "ram",
    brand: "Corsair",
    name: "DOMINATOR TITANIUM DDR5 記憶體",
    desc: "DHX 專利散熱技術與可替換式頂部導光條，極致低延遲超頻效能。",
    promoTitle: "雙通道特惠｜現折 NT$600",
    isPromo: false,
    versions: [
      { label: "32GB (16Gx2) 6000MHz 黑", price: 5490, orig: 6090 },
      { label: "64GB (32Gx2) 6400MHz 白", price: 9890, orig: 10590 }
    ],
    icon: "ram"
  },
  {
    id: "pc-psu-seasonic",
    page: "pc",
    group: "電腦",
    category: "電源",
    brand: "Seasonic",
    name: "VERTEX GX ATX 3.1 全模組電源供應器",
    desc: "80 PLUS 金牌認證、原生 12V-2x6 顯示卡供電線材，十年原廠保固。",
    promoTitle: "十年保固專案｜現折 NT$500 + 贈壓紋線組",
    isPromo: false,
    versions: [
      { label: "850W 金牌全模組", price: 4690, orig: 5190 },
      { label: "1000W 金牌全模組", price: 5690, orig: 6190 },
      { label: "1200W 白金牌全模組", price: 7490, orig: 8190 }
    ],
    icon: "psu"
  },
  {
    id: "pc-case-lianli",
    page: "pc",
    group: "電腦",
    category: "機殼",
    brand: "Lian Li",
    name: "O11 VISION COMPACT 雙艙海景機殼",
    desc: "三面無立柱鋼化玻璃視野、支援背插式主機板與隱藏式理線設計。",
    promoTitle: "美學裝機｜加購積木風扇享 85 折",
    isPromo: false,
    versions: [
      { label: "極致黑 (含網孔頂蓋)", price: 3790, orig: 4100 },
      { label: "純淨白 (含網孔頂蓋)", price: 3990, orig: 4300 }
    ],
    icon: "case"
  },

  // ================= 電腦配件 (pc - accessories) =================
  {
    id: "acc-mouse-gpx2",
    page: "pc",
    group: "電腦配件",
    category: "滑鼠",
    brand: "Logitech",
    name: "PRO X SUPERLIGHT 2 無線電競滑鼠",
    desc: "60g 極致輕量化設計、LIGHTFORCE 混合微動與 HERO 2 感應器。",
    promoTitle: "職業選手指定｜現折 NT$700 + 贈原廠防滑貼",
    isPromo: true,
    versions: [
      { label: "石墨黑 (8000Hz 回報率)", price: 4290, orig: 4990 },
      { label: "極地白 (8000Hz 回報率)", price: 4290, orig: 4990 }
    ],
    icon: "mouse"
  },
  {
    id: "acc-headset-sony",
    page: "pc",
    group: "電腦配件",
    category: "耳機",
    brand: "SONY",
    name: "WH-1000XM5 無線降噪耳罩式耳機",
    desc: "雙晶片八麥克風業界頂級主動降噪，30 小時長效續航與高解析音質。",
    promoTitle: "旗艦降噪禮遇｜現折 NT$1,500 + 贈耳機收納架",
    isPromo: true,
    versions: [
      { label: "靜謐黑", price: 9400, orig: 10900 },
      { label: "鉑金銀", price: 9400, orig: 10900 }
    ],
    icon: "headset"
  },
  {
    id: "acc-speaker-edifier",
    page: "pc",
    group: "電腦配件",
    category: "喇叭",
    brand: "Edifier",
    name: "QR65 桌面 Hi-Res 監聽光效喇叭",
    desc: "LDAC 高解析無線傳輸、內建 65W 氮化鎵快充埠與深淵鏡面燈效。",
    promoTitle: "桌面美學｜現折 NT$800 + 贈專屬鋁合金角架",
    isPromo: false,
    versions: [
      { label: "曜石黑 (含桌面增高架)", price: 8990, orig: 9790 },
      { label: "珍珠白 (含桌面增高架)", price: 8990, orig: 9790 }
    ],
    icon: "speaker"
  },

  // ================= 螢幕 (pc - accessories - 螢幕 -> asus, aoc, rog, acer...) =================
  {
    id: "mon-asus-pa279",
    page: "pc",
    group: "電腦配件",
    category: "螢幕",
    brand: "ASUS",
    name: "ProArt Display PA279CRV 4K 專業螢幕",
    desc: "99% DCI-P3 廣色域、Calman 認證 Delta E < 2 色準與 USB-C 96W 供電。",
    promoTitle: "設計創作專案｜現折 NT$1,500 + 贈螢幕掛燈",
    isPromo: false,
    versions: [
      { label: "27 吋 4K IPS 專業校色版", price: 14400, orig: 15900 },
      { label: "32 吋 4K IPS 旗艦版", price: 21400, orig: 22900 }
    ],
    icon: "monitor"
  },
  {
    id: "mon-rog-pg32ucdm",
    page: "pc",
    group: "電腦配件",
    category: "螢幕",
    brand: "ROG",
    name: "ROG Swift OLED PG32UCDM 電競螢幕",
    desc: "32 吋 4K QD-OLED 面板、240Hz 更新率、0.03ms 極速反應與石墨烯散熱。",
    promoTitle: "頂級電競旗艦｜現折 NT$3,000 + 三年防烙印保固",
    isPromo: true,
    versions: [
      { label: "32 吋 4K 240Hz QD-OLED", price: 39900, orig: 42900 },
      { label: "27 吋 2K 360Hz QD-OLED", price: 29900, orig: 32900 }
    ],
    icon: "monitor"
  },
  {
    id: "mon-aoc-ag276",
    page: "pc",
    group: "電腦配件",
    category: "螢幕",
    brand: "AOC",
    name: "AGON PRO AG276QZD2 QD-OLED 電競顯示器",
    desc: "27 吋 QHD 240Hz OLED 面板、Adaptive-Sync 同步技術與人體工學支架。",
    promoTitle: "高 CP 值 OLED｜現折 NT$2,000",
    isPromo: false,
    versions: [
      { label: "27 吋 2K 240Hz 槍灰色", price: 21900, orig: 23900 }
    ],
    icon: "monitor"
  },
  {
    id: "mon-acer-xv275k",
    page: "pc",
    group: "電腦配件",
    category: "螢幕",
    brand: "Acer",
    name: "Nitro XV275K P3 MiniLED 4K 顯示器",
    desc: "576 區 MiniLED 局部調光、HDR1000 峰值亮度與 160Hz 高更新率。",
    promoTitle: "HDR 視覺震撼｜現折 NT$1,800",
    isPromo: false,
    versions: [
      { label: "27 吋 4K 160Hz MiniLED", price: 17100, orig: 18900 },
      { label: "32 吋 4K 144Hz IPS", price: 15900, orig: 17500 }
    ],
    icon: "monitor"
  },

  // ================= 3C家電 (appliance) =================
  {
    id: "app-fridge-hitachi",
    page: "appliance",
    category: "冰箱",
    brand: "Hitachi",
    name: "日本原裝六門琉璃變頻冰箱 614L",
    desc: "白金觸媒真空冰溫室、急速冷凍鎖鮮與無邊框鏡面玻璃美學設計。",
    promoTitle: "政府節能補助 + 貨物稅減免最高省 NT$5,000",
    isPromo: true,
    versions: [
      { label: "614L 琉璃黑 (右開)", price: 78900, orig: 84900 },
      { label: "614L 琉璃白 (右開)", price: 78900, orig: 84900 }
    ],
    icon: "fridge"
  },
  {
    id: "app-fridge-panasonic",
    page: "appliance",
    category: "冰箱",
    brand: "Panasonic",
    name: "台灣製四門變頻玻璃電冰箱 610L",
    desc: "nanoe™ X 健康科技抑菌除臭、-3°C 微凍結保鮮室與 AI 智慧節能。",
    promoTitle: "一級能效優惠｜現折 NT$3,500 + 含基本安裝",
    isPromo: false,
    versions: [
      { label: "610L 翡翠黑", price: 43400, orig: 46900 },
      { label: "500L 晶鑽灰", price: 37900, orig: 41000 }
    ],
    icon: "fridge"
  },
  {
    id: "app-dish-bosch",
    page: "appliance",
    category: "洗碗機",
    brand: "Bosch",
    name: "8 系列沸石獨立式洗碗機",
    desc: "專利 Zeolith® 沸石烘乾技術、70°C 高溫殺菌與 Home Connect 遠端操控。",
    promoTitle: "廚房升級專案｜現折 NT$4,000 + 贈洗碗錠半年份",
    isPromo: true,
    versions: [
      { label: "14 人份 不鏽鋼銀 (獨立式)", price: 54900, orig: 58900 },
      { label: "14 人份 極簡黑 (嵌入式)", price: 57900, orig: 61900 }
    ],
    icon: "dishwasher"
  },
  {
    id: "app-tv-sony65",
    page: "appliance",
    category: "電視",
    brand: "SONY",
    name: "BRAVIA 9 Mini LED 4K 智慧顯示器",
    desc: "XR 認知智慧處理器、極致控光技術與多音域環繞聲場螢幕發聲。",
    promoTitle: "劇院旗艦禮遇｜現折 NT$5,000 + 贈原廠壁掛安裝",
    isPromo: true,
    versions: [
      { label: "65 吋 4K Mini LED", price: 84900, orig: 89900 },
      { label: "75 吋 4K Mini LED", price: 119900, orig: 126900 }
    ],
    icon: "tv"
  },
  {
    id: "app-tv-lg65",
    page: "appliance",
    category: "電視",
    brand: "LG",
    name: "OLED evo G4 零間隙藝廊 4K 電視",
    desc: "α11 AI 4K 影音處理晶片、自體發光純黑對比與超薄貼牆設計。",
    promoTitle: "藝廊美學特惠｜現折 NT$4,500",
    isPromo: false,
    versions: [
      { label: "65 吋 OLED evo", price: 79900, orig: 84400 },
      { label: "55 吋 OLED evo", price: 56900, orig: 60900 }
    ],
    icon: "tv"
  },

  // Apple 型號擴充
  { id: "ph-apple-17pm", page: "phone", category: "手機", subCategory: "旗艦手機", brand: "Apple", name: "iPhone 17 Pro Max", desc: "新一代 Pro 影像系統與高效能旗艦手機。", promoTitle: "新機上市｜指定容量優惠", isPromo: true, versions: [{ label: "256GB 星宇橙", price: 44900, orig: 46900 }, { label: "512GB 深藍色", price: 51900, orig: 53900 }, { label: "1TB 銀色", price: 58900, orig: 60900 }], icon: "phone" },
  { id: "ph-apple-17pro", page: "phone", category: "手機", subCategory: "旗艦手機", brand: "Apple", name: "iPhone 17 Pro", desc: "Pro 級相機系統與高效能處理器。", promoTitle: "新機上市｜指定容量優惠", isPromo: false, versions: [{ label: "256GB 星宇橙", price: 38900, orig: 40900 }, { label: "512GB 深藍色", price: 45900, orig: 47900 }], icon: "phone" },
  { id: "ph-apple-17", page: "phone", category: "手機", subCategory: "標準手機", brand: "Apple", name: "iPhone 17", desc: "兼具日常拍攝、效能與智慧功能的標準款。", promoTitle: "指定容量現折 NT$1,000", isPromo: false, versions: [{ label: "256GB 黑色", price: 29900, orig: 30900 }, { label: "512GB 淺紫色", price: 36900, orig: 37900 }], icon: "phone" },
  { id: "ph-apple-air", page: "phone", category: "手機", subCategory: "輕薄手機", brand: "Apple", name: "iPhone Air", desc: "輕薄機身設計，適合日常攜帶使用。", promoTitle: "輕薄新選擇｜加購配件優惠", isPromo: false, versions: [{ label: "256GB 天藍色", price: 33900, orig: 34900 }, { label: "512GB 雲白色", price: 40900, orig: 41900 }], icon: "phone" },
  // 電腦配件製造商擴充
  { id: "acc-ssd-samsung", page: "pc", group: "電腦配件", category: "儲存裝置", brand: "Samsung", name: "990 PRO NVMe PCIe 4.0 SSD", desc: "高效能 NVMe 固態硬碟，適合遊戲與大型檔案工作。", promoTitle: "指定容量現折 NT$300", isPromo: false, versions: [{ label: "1TB 散熱片版", price: 3290, orig: 3590 }, { label: "2TB 散熱片版", price: 5690, orig: 6190 }], icon: "ssd" },
  { id: "acc-router-asus", page: "pc", group: "電腦配件", category: "網路設備", brand: "ASUS", name: "RT-BE88U Wi-Fi 7 無線路由器", desc: "新世代 Wi-Fi 7 無線網路與高速有線連線。", promoTitle: "網路升級優惠", isPromo: false, versions: [{ label: "Wi-Fi 7 標準版", price: 8990, orig: 9990 }, { label: "Mesh 節點組合", price: 12990, orig: 13990 }], icon: "router" },
  { id: "acc-light-xiaomi", page: "pc", group: "電腦配件", category: "桌面周邊", brand: "小米", name: "米家螢幕掛燈 1S", desc: "桌面照明配件，提供亮度與色溫調整。", promoTitle: "桌面佈置組合優惠", isPromo: false, versions: [{ label: "標準版 黑色", price: 1095, orig: 1295 }, { label: "含無線控制器組", price: 1495, orig: 1695 }], icon: "lightbar" },
  { id: "acc-webcam-google", page: "pc", group: "電腦配件", category: "視訊設備", brand: "Google", name: "Google Meet 視訊周邊套組", desc: "適合遠距會議與線上課程的視訊周邊搭配組合。", promoTitle: "居家辦公套組優惠", isPromo: false, versions: [{ label: "入門視訊組", price: 2490, orig: 2790 }, { label: "高畫質視訊組", price: 3990, orig: 4390 }], icon: "webcam" },
  // 3C 家電製造商擴充
  { id: "app-tv-samsung", page: "appliance", category: "電視", brand: "Samsung", name: "Neo QLED 4K 智慧顯示器", desc: "量子 Mini LED 顯示技術與智慧電視平台。", promoTitle: "指定尺寸現折 NT$3,000", isPromo: true, versions: [{ label: "55 吋 4K Neo QLED", price: 45900, orig: 48900 }, { label: "65 吋 4K Neo QLED", price: 62900, orig: 66900 }], icon: "tv" },
  { id: "app-air-xiaomi", page: "appliance", category: "空氣清淨機", brand: "小米", name: "米家智慧空氣清淨機", desc: "居家空氣循環與濾淨設備，可搭配智慧家庭控制。", promoTitle: "濾芯組合優惠", isPromo: false, versions: [{ label: "標準版", price: 3295, orig: 3595 }, { label: "Pro 大坪數版", price: 5995, orig: 6495 }], icon: "airpurifier" },
  { id: "app-projector-sony", page: "appliance", category: "投影機", brand: "SONY", name: "BRAVIA 家庭影音投影組", desc: "家庭影音投影設備組合，適合打造個人影音空間。", promoTitle: "指定組合現折 NT$2,000", isPromo: false, versions: [{ label: "標準影音組", price: 29900, orig: 31900 }, { label: "劇院升級組", price: 42900, orig: 44900 }], icon: "projector" },
  { id: "app-smart-google", page: "appliance", category: "智慧家庭", brand: "Google", name: "Google Nest 智慧家庭中控組", desc: "整合智慧家庭控制與語音助理功能。", promoTitle: "多件組合優惠", isPromo: false, versions: [{ label: "單機入門組", price: 3290, orig: 3590 }, { label: "中控＋感測器組", price: 4990, orig: 5490 }], icon: "smarthub" },
  { id: "app-router-asus", page: "appliance", category: "智慧家庭", brand: "ASUS", name: "ASUS ZenWiFi 家用 Mesh 網路組", desc: "家用 Mesh 無線網路設備，改善多房間網路涵蓋。", promoTitle: "雙機組合優惠", isPromo: false, versions: [{ label: "單機組", price: 4990, orig: 5490 }, { label: "雙機組", price: 8990, orig: 9990 }], icon: "mesh" }

];

// Minimal Monochrome Vector Icons
function getProductSVG(type) {
  const stroke = "#1D1D1F";
  const svgs = {
    phone: `<svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="${stroke}" stroke-width="2"><rect x="19" y="6" width="26" height="52" rx="6" fill="#F5F5F7"/><line x1="28" y1="11" x2="36" y2="11" stroke-linecap="round"/><circle cx="32" cy="51" r="1.5" fill="${stroke}"/></svg>`,
    gpu: `<svg width="72" height="64" viewBox="0 0 72 64" fill="none" stroke="${stroke}" stroke-width="2"><rect x="8" y="16" width="56" height="30" rx="5" fill="#F5F5F7"/><circle cx="24" cy="31" r="8"/><circle cx="48" cy="31" r="8"/><line x1="14" y1="46" x2="38" y2="46" stroke-width="3"/></svg>`,
    cpu: `<svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="${stroke}" stroke-width="2"><rect x="16" y="16" width="32" height="32" rx="4" fill="#F5F5F7"/><rect x="23" y="23" width="18" height="18" rx="2"/><path d="M24 10v6M32 10v6M40 10v6M24 48v6M32 48v6M40 48v6M10 24h6M10 32h6M10 40h6M48 24h6M48 32h6M48 40h6"/></svg>`,
    ram: `<svg width="72" height="64" viewBox="0 0 72 64" fill="none" stroke="${stroke}" stroke-width="2"><rect x="8" y="20" width="56" height="22" rx="3" fill="#F5F5F7"/><rect x="14" y="25" width="8" height="10"/><rect x="26" y="25" width="8" height="10"/><rect x="38" y="25" width="8" height="10"/><rect x="50" y="25" width="8" height="10"/></svg>`,
    psu: `<svg width="68" height="64" viewBox="0 0 68 64" fill="none" stroke="${stroke}" stroke-width="2"><rect x="10" y="14" width="48" height="36" rx="5" fill="#F5F5F7"/><circle cx="30" cy="32" r="11"/><circle cx="30" cy="32" r="4"/><rect x="46" y="22" width="6" height="6"/><rect x="46" y="34" width="6" height="6"/></svg>`,
    case: `<svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="${stroke}" stroke-width="2"><rect x="16" y="8" width="32" height="48" rx="4" fill="#F5F5F7"/><line x1="26" y1="8" x2="26" y2="56"/><circle cx="37" cy="22" r="5"/><circle cx="37" cy="38" r="5"/></svg>`,
    mouse: `<svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="${stroke}" stroke-width="2"><rect x="20" y="10" width="24" height="44" rx="12" fill="#F5F5F7"/><line x1="32" y1="18" x2="32" y2="26" stroke-width="2.5" stroke-linecap="round"/></svg>`,
    headset: `<svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="${stroke}" stroke-width="2"><path d="M14 34v-4a18 18 0 0136 0v4"/><rect x="10" y="32" width="8" height="16" rx="4" fill="#F5F5F7"/><rect x="46" y="32" width="8" height="16" rx="4" fill="#F5F5F7"/></svg>`,
    speaker: `<svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="${stroke}" stroke-width="2"><rect x="18" y="10" width="28" height="44" rx="5" fill="#F5F5F7"/><circle cx="32" cy="23" r="4"/><circle cx="32" cy="39" r="8"/></svg>`,
    monitor: `<svg width="72" height="64" viewBox="0 0 72 64" fill="none" stroke="${stroke}" stroke-width="2"><rect x="8" y="10" width="56" height="36" rx="4" fill="#F5F5F7"/><path d="M36 46v8M24 54h24" stroke-linecap="round"/></svg>`,
    fridge: `<svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="${stroke}" stroke-width="2"><rect x="18" y="6" width="28" height="52" rx="4" fill="#F5F5F7"/><line x1="18" y1="28" x2="46" y2="28"/><line x1="32" y1="6" x2="32" y2="58"/></svg>`,
    dishwasher: `<svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="${stroke}" stroke-width="2"><rect x="12" y="10" width="40" height="44" rx="4" fill="#F5F5F7"/><line x1="12" y1="20" x2="52" y2="20"/><circle cx="42" cy="15" r="1.5" fill="${stroke}"/><circle cx="46" cy="15" r="1.5" fill="${stroke}"/></svg>`,
    tv: `<svg width="72" height="64" viewBox="0 0 72 64" fill="none" stroke="${stroke}" stroke-width="2"><rect x="6" y="12" width="60" height="36" rx="3" fill="#F5F5F7"/><path d="M22 48l-4 6M50 48l4 6" stroke-linecap="round"/></svg>`,
    ssd: `<svg width="72" height="64" viewBox="0 0 72 64" fill="none" stroke="${stroke}" stroke-width="2"><rect x="10" y="20" width="52" height="24" rx="3" fill="#F5F5F7"/><rect x="18" y="25" width="14" height="14" rx="2"/><rect x="36" y="25" width="14" height="14" rx="2"/><path d="M10 28h-4M10 36h-4"/></svg>`,
    router: `<svg width="72" height="64" viewBox="0 0 72 64" fill="none" stroke="${stroke}" stroke-width="2"><rect x="10" y="34" width="52" height="14" rx="4" fill="#F5F5F7"/><path d="M18 34L14 14M30 34L28 12M42 34L44 12M54 34L58 14" stroke-linecap="round"/><circle cx="22" cy="41" r="1.5" fill="${stroke}"/><circle cx="30" cy="41" r="1.5" fill="${stroke}"/></svg>`,
    lightbar: `<svg width="72" height="64" viewBox="0 0 72 64" fill="none" stroke="${stroke}" stroke-width="2"><rect x="8" y="24" width="56" height="8" rx="4" fill="#F5F5F7"/><path d="M30 32v8h12v-8"/><path d="M16 38l-4 8M36 38v9M56 38l4 8" stroke-dasharray="2 2"/></svg>`,
    webcam: `<svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="${stroke}" stroke-width="2"><rect x="14" y="16" width="36" height="22" rx="11" fill="#F5F5F7"/><circle cx="32" cy="27" r="6"/><path d="M24 38l-4 10h24l-4-10"/></svg>`,
    airpurifier: `<svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="${stroke}" stroke-width="2"><rect x="18" y="8" width="28" height="48" rx="6" fill="#F5F5F7"/><circle cx="32" cy="24" r="6"/><path d="M23 38h18M23 43h18M23 48h18" stroke-linecap="round"/></svg>`,
    projector: `<svg width="72" height="64" viewBox="0 0 72 64" fill="none" stroke="${stroke}" stroke-width="2"><rect x="10" y="20" width="52" height="24" rx="5" fill="#F5F5F7"/><circle cx="46" cy="32" r="8"/><circle cx="46" cy="32" r="3"/><path d="M18 27h12M18 33h12M18 39h12"/></svg>`,
    smarthub: `<svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="${stroke}" stroke-width="2"><rect x="12" y="14" width="40" height="26" rx="4" fill="#F5F5F7"/><path d="M22 40l-2 10h24l-2-10"/></svg>`,
    mesh: `<svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="${stroke}" stroke-width="2"><rect x="14" y="14" width="16" height="36" rx="8" fill="#F5F5F7"/><rect x="34" y="18" width="16" height="32" rx="8" fill="#F5F5F7"/></svg>`
  };
  return svgs[type] || svgs.phone;
}

// Selected versions map per product id
const selectedVersions = {};
PRODUCTS.forEach(p => { selectedVersions[p.id] = 0; });

// Cart State (Persisted across all HTML files via localStorage)
let cart = JSON.parse(localStorage.getItem("aerotech_apple_cart") || "[]");
let appliedPromoCode = localStorage.getItem("aerotech_promo_code") || "";

function saveCart() {
  localStorage.setItem("aerotech_apple_cart", JSON.stringify(cart));
  updateCartUI();
}

function showToast(msg) {
  let toast = document.getElementById("global-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "global-toast";
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

function selectVersion(productId, idx) {
  selectedVersions[productId] = idx;
  const prod = PRODUCTS.find(p => p.id === productId);
  if (!prod) return;
  const ver = prod.versions[idx];
  const card = document.querySelector(`[data-product-id="${productId}"]`);
  if (card) {
    card.querySelectorAll(".version-pill").forEach((btn, i) => {
      btn.classList.toggle("selected", i === idx);
    });
    const origEl = card.querySelector(".original-price");
    const currEl = card.querySelector(".current-price");
    if (origEl) origEl.textContent = `NT$ ${ver.orig.toLocaleString()}`;
    if (currEl) currEl.textContent = `NT$ ${ver.price.toLocaleString()}`;
  }
}

function addToCart(productId) {
  const prod = PRODUCTS.find(p => p.id === productId);
  if (!prod) return;
  const vIdx = selectedVersions[productId] || 0;
  const ver = prod.versions[vIdx];
  const key = `${prod.id}__${vIdx}`;
  const existing = cart.find(item => item.key === key);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      key,
      id: prod.id,
      brand: prod.brand,
      name: prod.name,
      version: ver.label,
      price: ver.price,
      qty: 1
    });
  }
  saveCart();
  showToast(`已加入購物袋：${prod.name} (${ver.label})`);
}

function changeQty(key, delta) {
  const idx = cart.findIndex(i => i.key === key);
  if (idx === -1) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) {
    cart.splice(idx, 1);
  }
  saveCart();
}

function applyPromo() {
  const input = document.getElementById("promo-input");
  if (!input) return;
  const code = input.value.trim().toUpperCase();
  if (code === "APPLE2026" || code === "BLACK1000") {
    appliedPromoCode = code;
    localStorage.setItem("aerotech_promo_code", code);
    updateCartUI();
    showToast(`優惠代碼 ${code} 已套用`);
  } else {
    showToast("無效代碼，請輸入 APPLE2026 或 BLACK1000");
  }
}

function toggleCart(forceOpen) {
  const drawer = document.getElementById("cart-drawer");
  const overlay = document.getElementById("cart-overlay");
  if (!drawer || !overlay) return;
  const shouldOpen = typeof forceOpen === "boolean" ? forceOpen : !drawer.classList.contains("open");
  drawer.classList.toggle("open", shouldOpen);
  overlay.classList.toggle("open", shouldOpen);
}

function checkoutCart() {
  if (cart.length === 0) {
    showToast("您的購物袋目前是空的");
    return;
  }
  cart = [];
  appliedPromoCode = "";
  localStorage.removeItem("aerotech_promo_code");
  saveCart();
  toggleCart(false);
  showToast("訂單已成立！感謝您的選購");
}

function updateCartUI() {
  const countEl = document.getElementById("cart-count");
  const listEl = document.getElementById("cart-items-list");
  const subEl = document.getElementById("cart-subtotal");
  const discEl = document.getElementById("cart-discount");
  const totalEl = document.getElementById("cart-total");
  const promoInput = document.getElementById("promo-input");

  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  if (countEl) countEl.textContent = totalCount;
  if (promoInput && appliedPromoCode) promoInput.value = appliedPromoCode;

  if (!listEl) return;

  if (cart.length === 0) {
    listEl.innerHTML = `<div style="text-align:center; padding:48px 12px; color:#86868B; font-size:14px;">您的購物袋目前沒有商品。</div>`;
  } else {
    listEl.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div>
          <div class="cart-item-title">${item.brand} ${item.name}</div>
          <div class="cart-item-meta">版本規格：${item.version}</div>
          <div class="qty-controls">
            <button class="qty-btn" onclick="changeQty('${item.key}', -1)">−</button>
            <span class="qty-val">${item.qty}</span>
            <button class="qty-btn" onclick="changeQty('${item.key}', 1)">+</button>
          </div>
        </div>
        <div style="text-align:right;">
          <div style="font-weight:600; font-size:14px;">NT$ ${(item.price * item.qty).toLocaleString()}</div>
          <button onclick="changeQty('${item.key}', -999)" style="background:none;border:none;color:#86868B;font-size:11px;cursor:pointer;margin-top:8px;">移除</button>
        </div>
      </div>
    `).join("");
  }

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  let discount = 0;
  if (subtotal > 0) {
    if (appliedPromoCode === "APPLE2026") discount = Math.round(subtotal * 0.1);
    if (appliedPromoCode === "BLACK1000") discount = Math.min(1000, subtotal);
  }
  const finalTotal = Math.max(0, subtotal - discount);

  if (subEl) subEl.textContent = `NT$ ${subtotal.toLocaleString()}`;
  if (discEl) discEl.textContent = discount > 0 ? `- NT$ ${discount.toLocaleString()}` : "NT$ 0";
  if (totalEl) totalEl.textContent = `NT$ ${finalTotal.toLocaleString()}`;
}

function renderProductCard(p) {
  const vIdx = selectedVersions[p.id] || 0;
  const currentVer = p.versions[vIdx];
  const versionButtons = p.versions.map((v, idx) => `
    <button type="button" class="version-pill ${idx === vIdx ? 'selected' : ''}" onclick="selectVersion('${p.id}', ${idx})">
      ${v.label}
    </button>
  `).join("");

  return `
    <article class="product-card" data-product-id="${p.id}">
      <div>
        <div class="card-top-meta">
          <span class="brand-tag">${p.brand}</span>
          <span class="category-tag">${p.category}</span>
        </div>
        <div class="product-visual" onclick="open3DPreview('${p.id}')" title="點擊開啟 360° 3D 實體預覽">
          ${getProductSVG(p.icon)}
          <span class="preview-3d-badge">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
              <path d="M12 2L2 7l10 5 10-5-10-5z"/>
              <path d="M2 17l10 5 10-5"/>
              <path d="M2 12l10 5 10-5"/>
            </svg>
            3D 實體預覽
          </span>
        </div>
        <h3 class="product-name" onclick="open3DPreview('${p.id}')" title="點擊檢視 3D 模型">${p.name}</h3>
        <p class="product-desc">${p.desc}</p>
        <div class="promo-field">
          <span class="promo-field-label">優惠項目</span>
          <span class="promo-field-text">${p.promoTitle}</span>
        </div>
        <div class="version-group">
          <span class="version-label">選擇版本 / 規格</span>
          <div class="version-options">
            ${versionButtons}
          </div>
        </div>
      </div>
      <div class="card-footer">
        <div class="price-block">
          <span class="original-price">NT$ ${currentVer.orig.toLocaleString()}</span>
          <span class="current-price">NT$ ${currentVer.price.toLocaleString()}</span>
        </div>
        <button type="button" class="add-cart-btn" onclick="addToCart('${p.id}')">加入購物袋</button>
      </div>
    </article>
  `;
}

// Interactive Monochrome Particle & Ripple Background
let bgMode = 1; // 1 = standard, 2 = high sensitivity, 0 = paused
function cycleBgMode() {
  bgMode = (bgMode + 1) % 3;
  const label = document.getElementById("bg-mode-label");
  if (label) {
    label.textContent = bgMode === 1 ? "互動背景：標準" : bgMode === 2 ? "互動背景：高感應" : "互動背景：靜止";
  }
}

function initInteractiveBackground() {
  const canvas = document.getElementById("bg-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const mouse = { x: -9999, y: -9999 };
  const ripples = [];

  window.addEventListener("mousemove", e => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener("click", e => {
    if (bgMode === 0) return;
    ripples.push({ x: e.clientX, y: e.clientY, r: 4, alpha: 0.25 });
  });

  const count = Math.min(65, Math.floor((width * height) / 22000));
  const nodes = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.45,
    vy: (Math.random() - 0.5) * 0.45,
    r: Math.random() * 1.8 + 1
  }));

  function animate() {
    ctx.clearRect(0, 0, width, height);
    if (bgMode !== 0) {
      const linkDist = bgMode === 2 ? 175 : 130;
      const mouseDist = bgMode === 2 ? 220 : 155;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx * (bgMode === 2 ? 1.5 : 1);
        n.y += n.vy * (bgMode === 2 ? 1.5 : 1);

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        const dxm = n.x - mouse.x;
        const dym = n.y - mouse.y;
        const distM = Math.hypot(dxm, dym);
        if (distM < mouseDist && distM > 0) {
          const force = (mouseDist - distM) / mouseDist;
          n.x += (dxm / distM) * force * 1.2;
          n.y += (dym / distM) * force * 1.2;

          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(29, 29, 31, ${force * 0.22})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(134, 134, 139, 0.35)";
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const n2 = nodes[j];
          const d = Math.hypot(n.x - n2.x, n.y - n2.y);
          if (d < linkDist) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.strokeStyle = `rgba(134, 134, 139, ${(1 - d / linkDist) * 0.16})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 3.5;
        rp.alpha -= 0.006;
        if (rp.alpha <= 0) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(29, 29, 31, ${rp.alpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
    requestAnimationFrame(animate);
  }
  animate();
}

document.addEventListener("DOMContentLoaded", () => {
  initInteractiveBackground();
  updateCartUI();
});


// ============================================================================

// ============================================================================
// Interactive 3D Physical Product Preview Studio (Three.js WebGL PBR Engine)
// ============================================================================
const P3D_MATERIALS = [
  { id: "obsidian", name: "曜石霧黑", hex: "#23262E", bodyColor: 0x262932, metalness: 0.72, roughness: 0.28, accentColor: 0x3b82f6 },
  { id: "titanium", name: "原色鈦銀", hex: "#B4BAC4", bodyColor: 0xb8bec8, metalness: 0.88, roughness: 0.22, accentColor: 0x0ea5e9 },
  { id: "aeroblue", name: "極光蒼藍", hex: "#3B6FE8", bodyColor: 0x386ce4, metalness: 0.78, roughness: 0.25, accentColor: 0x93c5fd },
  { id: "ceramic", name: "陶瓷皓白", hex: "#ECEEF2", bodyColor: 0xf1f3f7, metalness: 0.18, roughness: 0.16, accentColor: 0x6366f1 },
  { id: "desert", name: "沙漠鈦金", hex: "#C8B197", bodyColor: 0xcab296, metalness: 0.86, roughness: 0.24, accentColor: 0xf59e0b }
];

const P3D_STATE = {
  isOpen: false,
  product: null,
  rotY: -0.45,
  rotX: 0.18,
  targetRotY: -0.45,
  targetRotX: 0.18,
  zoom: 1.0,
  targetZoom: 1.0,
  autoRotate: true,
  exploded: false,
  explodeProgress: 0,
  materialIdx: 0,
  arMode: false,
  activeTab: "specs",
  dragging: false,
  lastX: 0,
  lastY: 0,
  rafId: null,
  // Three.js references
  renderer: null,
  scene: null,
  camera: null,
  productGroup: null,
  turntableGroup: null,
  gridHelper: null,
  envMap: null,
  animatedParts: [],
  explodeParts: [],
  hotspots3D: [],
  clock: null
};

function ensure3DModalDOM() {
  if (document.getElementById("preview-3d-overlay")) return;

  const overlay = document.createElement("div");
  overlay.id = "preview-3d-overlay";
  overlay.className = "preview-3d-overlay";
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) close3DPreview();
  });

  overlay.innerHTML = `
    <div class="preview-3d-modal" role="dialog" aria-modal="true" aria-label="3D 商品實體預覽">
      <div class="p3d-topbar">
        <div class="p3d-brand-title">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#60A5FA" stroke-width="2.2">
            <path d="M12 2L2 7l10 5 10-5-10-5z"/>
            <path d="M2 17l10 5 10-5"/>
            <path d="M2 12l10 5 10-5"/>
          </svg>
          <span>AeroTech 3D 實體展示空間</span>
          <span class="p3d-badge-pill">WebGL PBR · Three.js 實體渲染</span>
        </div>
        <button type="button" class="p3d-close-btn" onclick="close3DPreview()" title="關閉預覽">✕</button>
      </div>

      <div class="p3d-body">
        <!-- Left 3D Stage -->
        <div class="p3d-stage-col">
          <div class="p3d-viewport" id="p3d-viewport">
            <canvas id="p3d-canvas"></canvas>
            <div class="p3d-hotspots-layer" id="p3d-hotspots"></div>

            <div class="p3d-hud-top">
              <div class="p3d-hud-title">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#60A5FA" stroke-width="2">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
                </svg>
                <span>互動式 3D 實體預覽</span>
              </div>
              <div class="p3d-hud-btns">
                <button type="button" class="p3d-mini-btn active" id="p3d-btn-spin" onclick="toggle3DAutoRotate()">↻ 360° 旋轉</button>
                <button type="button" class="p3d-mini-btn" id="p3d-btn-ar" onclick="toggle3DARMode()">⌖ 空間網格</button>
              </div>
            </div>

            <div class="p3d-zoom-stack">
              <button type="button" class="p3d-zoom-btn" onclick="adjust3DZoom(0.18)" title="放大">+</button>
              <button type="button" class="p3d-zoom-btn" onclick="adjust3DZoom(-0.18)" title="縮小">−</button>
            </div>

            <div class="p3d-drag-hint">滑鼠拖曳可 360° 自由檢視・滾輪縮放細節</div>

            <div class="p3d-angle-bar">
              <button type="button" class="p3d-angle-btn active" data-angle="front" onclick="set3DAngle('front', this)">正面</button>
              <button type="button" class="p3d-angle-btn" data-angle="side" onclick="set3DAngle('side', this)">側面</button>
              <button type="button" class="p3d-angle-btn" data-angle="back" onclick="set3DAngle('back', this)">背面</button>
              <button type="button" class="p3d-angle-btn" data-angle="top" onclick="set3DAngle('top', this)">俯視</button>
              <button type="button" class="p3d-angle-btn" data-angle="explode" onclick="toggle3DExplode(this)">結構拆解</button>
            </div>
          </div>

          <div class="p3d-toolbar-grid">
            <div class="p3d-tool-box">
              <span class="p3d-tool-label">3D 檢視工具列</span>
              <div class="p3d-tool-row">
                <button type="button" class="p3d-mini-btn" onclick="reset3DView()">↺ 重設視角</button>
                <button type="button" class="p3d-mini-btn" id="p3d-btn-explode-2" onclick="toggle3DExplode()">❖ 拆解視圖</button>
              </div>
            </div>
            <div class="p3d-tool-box">
              <span class="p3d-tool-label">機身質感切換</span>
              <div class="p3d-tool-row" id="p3d-mat-btns"></div>
            </div>
            <div class="p3d-tool-box">
              <span class="p3d-tool-label">渲染管線狀態</span>
              <div class="p3d-tool-row">
                <span class="p3d-mini-btn" style="cursor:default;">⚡ WebGL PBR HDRI</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Info & Actions -->
        <div class="p3d-info-col">
          <div>
            <div class="p3d-meta-badges">
              <span class="p3d-brand-chip" id="p3d-brand">BRAND</span>
              <span class="p3d-cat-text" id="p3d-category">CATEGORY</span>
            </div>
            <h2 class="p3d-title" id="p3d-name">Product Name</h2>
            <div class="p3d-price-row">
              <span class="p3d-price" id="p3d-price">NT$ 0</span>
              <span class="p3d-orig-price" id="p3d-orig">NT$ 0</span>
            </div>
            <div class="p3d-rating">
              ★★★★★ <span>4.9 (128 則 3D 實測評價)</span>
            </div>

            <span class="p3d-section-lbl">外觀配色與材質：<strong id="p3d-mat-name" style="color:#60A5FA;">曜石霧黑</strong></span>
            <div class="p3d-swatches" id="p3d-swatches"></div>

            <span class="p3d-section-lbl">選擇容量 / 規格版本</span>
            <div class="p3d-versions" id="p3d-versions"></div>

            <div class="p3d-cta-stack">
              <button type="button" class="p3d-btn-gradient" id="p3d-add-cart-btn">加入購物袋</button>
              <button type="button" class="p3d-btn-secondary" id="p3d-buy-now-btn">立即結帳購買</button>
            </div>
          </div>

          <div>
            <div class="p3d-tabs">
              <button type="button" class="p3d-tab active" id="p3d-tab-specs" onclick="switch3DTab('specs')">產品規格特色</button>
              <button type="button" class="p3d-tab" id="p3d-tab-meta" onclick="switch3DTab('meta')">3D 互動模型資訊</button>
            </div>
            <div class="p3d-tab-panel" id="p3d-tab-content"></div>
          </div>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  const vp = document.getElementById("p3d-viewport");
  vp.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button")) return;
    P3D_STATE.dragging = true;
    P3D_STATE.autoRotate = false;
    updateSpinButtonUI();
    P3D_STATE.lastX = e.clientX;
    P3D_STATE.lastY = e.clientY;
    vp.setPointerCapture(e.pointerId);
  });

  vp.addEventListener("pointermove", (e) => {
    if (!P3D_STATE.dragging) return;
    const dx = e.clientX - P3D_STATE.lastX;
    const dy = e.clientY - P3D_STATE.lastY;
    P3D_STATE.lastX = e.clientX;
    P3D_STATE.lastY = e.clientY;
    P3D_STATE.targetRotY += dx * 0.012;
    P3D_STATE.targetRotX = Math.max(-1.1, Math.min(1.15, P3D_STATE.targetRotX + dy * 0.01));
  });

  vp.addEventListener("pointerup", () => {
    P3D_STATE.dragging = false;
  });

  vp.addEventListener("wheel", (e) => {
    e.preventDefault();
    adjust3DZoom(e.deltaY < 0 ? 0.12 : -0.12);
  }, { passive: false });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && P3D_STATE.isOpen) {
      close3DPreview();
    }
  });
}

// ============================================================================
// Procedural HDRI Studio Environment & Dynamic PBR Textures
// ============================================================================
function createStudioEnvMap(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x141822);

  // Softbox studio light panels for realistic metallic & glass reflections
  const panelGeo = new THREE.PlaneGeometry(14, 14);
  const topPanel = new THREE.Mesh(panelGeo, new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide }));
  topPanel.position.set(0, 10, 0);
  topPanel.rotation.x = Math.PI / 2;
  envScene.add(topPanel);

  const leftStrip = new THREE.Mesh(new THREE.PlaneGeometry(4, 18), new THREE.MeshBasicMaterial({ color: 0x93c5fd, side: THREE.DoubleSide }));
  leftStrip.position.set(-11, 2, 4);
  leftStrip.lookAt(0, 0, 0);
  envScene.add(leftStrip);

  const rightStrip = new THREE.Mesh(new THREE.PlaneGeometry(4, 18), new THREE.MeshBasicMaterial({ color: 0xfde68a, side: THREE.DoubleSide }));
  rightStrip.position.set(11, 3, -3);
  rightStrip.lookAt(0, 0, 0);
  envScene.add(rightStrip);

  const frontRing = new THREE.Mesh(new THREE.RingGeometry(4, 5.2, 48), new THREE.MeshBasicMaterial({ color: 0xe0f2fe, side: THREE.DoubleSide }));
  frontRing.position.set(0, 2, 12);
  envScene.add(frontRing);

  const rt = pmrem.fromScene(envScene, 0.035);
  pmrem.dispose();
  return rt.texture;
}

function createScreenTexture(prod, mode = "phone") {
  const canvas = document.createElement("canvas");
  canvas.width = mode === "phone" ? 512 : 1024;
  canvas.height = mode === "phone" ? 1024 : 576;
  const ctx = canvas.getContext("2d");

  const w = canvas.width;
  const h = canvas.height;

  // Deep rich OLED wallpaper gradient
  const grad = ctx.createLinearGradient(0, 0, w, h);
  if (prod.brand === "Apple") {
    grad.addColorStop(0, "#090d16");
    grad.addColorStop(0.35, "#1e3a8a");
    grad.addColorStop(0.7, "#3b82f6");
    grad.addColorStop(1, "#0f172a");
  } else if (prod.brand === "ROG" || prod.brand === "ASUS ROG" || prod.brand === "AOC") {
    grad.addColorStop(0, "#09090b");
    grad.addColorStop(0.45, "#7f1d1d");
    grad.addColorStop(0.8, "#dc2626");
    grad.addColorStop(1, "#18181b");
  } else if (prod.brand === "SONY" || prod.brand === "LG") {
    grad.addColorStop(0, "#020617");
    grad.addColorStop(0.5, "#0f766e");
    grad.addColorStop(1, "#1e1b4b");
  } else {
    grad.addColorStop(0, "#0b1120");
    grad.addColorStop(0.5, "#312e81");
    grad.addColorStop(1, "#0284c7");
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Luminous abstract waves / orbs
  for (let i = 0; i < 4; i++) {
    const rg = ctx.createRadialGradient(
      w * (0.25 + i * 0.2), h * (0.3 + (i % 2) * 0.35), 10,
      w * (0.25 + i * 0.2), h * (0.3 + (i % 2) * 0.35), w * 0.45
    );
    rg.addColorStop(0, "rgba(147, 197, 253, 0.35)");
    rg.addColorStop(1, "rgba(15, 23, 42, 0)");
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, w, h);
  }

  // UI Clock & Brand Header on screen
  ctx.fillStyle = "rgba(255,255,255,0.92)";
  ctx.textAlign = "center";
  if (mode === "phone") {
    ctx.font = "700 84px -apple-system, Inter, sans-serif";
    ctx.fillText("09:41", w / 2, 230);
    ctx.font = "500 24px -apple-system, Noto Sans TC, sans-serif";
    ctx.fillStyle = "rgba(255,255,255,0.75)";
    ctx.fillText(`${prod.brand} · ${prod.name}`, w / 2, 275);

    // Bottom glass dock & widgets
    ctx.fillStyle = "rgba(255,255,255,0.14)";
    roundRectCanvas(ctx, 44, h - 135, w - 88, 92, 28);
    ctx.fill();
    const dockColors = ["#34d399", "#38bdf8", "#f472b6", "#fbbf24"];
    dockColors.forEach((c, idx) => {
      ctx.fillStyle = c;
      roundRectCanvas(ctx, 74 + idx * 96, h - 115, 64, 54, 15);
      ctx.fill();
    });
  } else {
    ctx.font = "700 44px -apple-system, Inter, sans-serif";
    ctx.fillText(prod.name, w / 2, h / 2 - 12);
    ctx.font = "400 22px -apple-system, Noto Sans TC, sans-serif";
    ctx.fillStyle = "rgba(255,255,255,0.78)";
    ctx.fillText(`${prod.brand} 4K HDR · 10-Bit Pro Display`, w / 2, h / 2 + 30);

    // Bottom macOS/Windows style taskbar
    ctx.fillStyle = "rgba(15,23,42,0.55)";
    roundRectCanvas(ctx, w * 0.25, h - 54, w * 0.5, 36, 14);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.encoding = THREE.sRGBEncoding;
  tex.anisotropy = 4;
  return tex;
}

function createLabelTexture(brand, title, sub, bgHex = "#181b24", fgHex = "#ffffff") {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, 512, 256);

  ctx.strokeStyle = "rgba(255,255,255,0.15)";
  ctx.lineWidth = 4;
  ctx.strokeRect(10, 10, 492, 236);

  ctx.fillStyle = "#60a5fa";
  ctx.font = "700 26px Inter, sans-serif";
  ctx.fillText(brand.toUpperCase(), 32, 62);

  ctx.fillStyle = fgHex;
  ctx.font = "700 32px Noto Sans TC, sans-serif";
  ctx.fillText(title.slice(0, 18), 32, 122);

  ctx.fillStyle = "rgba(255,255,255,0.65)";
  ctx.font = "400 22px Noto Sans TC, sans-serif";
  ctx.fillText(sub.slice(0, 26), 32, 174);

  const tex = new THREE.CanvasTexture(canvas);
  tex.encoding = THREE.sRGBEncoding;
  return tex;
}

function roundRectCanvas(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

// Helper: Extruded Rounded Box Geometry for realistic beveled phones, appliances, GPUs
function createRoundedBoxGeometry(width, height, depth, radius = 0.08, smoothness = 4) {
  const shape = new THREE.Shape();
  const eps = 0.00001;
  const r = Math.min(radius, width / 2 - eps, height / 2 - eps);
  const x = -width / 2;
  const y = -height / 2;

  shape.moveTo(x, y + r);
  shape.lineTo(x, y + height - r);
  shape.quadraticCurveTo(x, y + height, x + r, y + height);
  shape.lineTo(x + width - r, y + height);
  shape.quadraticCurveTo(x + width, y + height, x + width, y + height - r);
  shape.lineTo(x + width, y + r);
  shape.quadraticCurveTo(x + width, y, x + width - r, y);
  shape.lineTo(x + r, y);
  shape.quadraticCurveTo(x, y, x, y + r);

  const extrudeSettings = {
    depth: Math.max(0.01, depth - r * 0.4),
    bevelEnabled: true,
    bevelSegments: smoothness,
    steps: 1,
    bevelSize: r * 0.2,
    bevelThickness: r * 0.2
  };
  const geo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
  geo.center();
  return geo;
}

// Helper: Realistic multi-blade axial fan assembly
function createAxialFanMesh(radius, bladeCount = 9, accentHex = 0x3b82f6) {
  const fanGroup = new THREE.Group();

  // Outer shroud ring
  const ringGeo = new THREE.TorusGeometry(radius, radius * 0.07, 12, 36);
  const ringMat = new THREE.MeshStandardMaterial({ color: 0x181b22, metalness: 0.7, roughness: 0.3 });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  fanGroup.add(ring);

  // Glowing accent ring
  const glowRing = new THREE.Mesh(
    new THREE.TorusGeometry(radius * 0.94, radius * 0.025, 8, 36),
    new THREE.MeshBasicMaterial({ color: accentHex })
  );
  fanGroup.add(glowRing);

  // Center hub
  const hub = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.28, radius * 0.28, radius * 0.14, 24),
    new THREE.MeshStandardMaterial({ color: 0x272b36, metalness: 0.85, roughness: 0.2 })
  );
  hub.rotation.x = Math.PI / 2;
  fanGroup.add(hub);

  // Swept blades
  const bladeMat = new THREE.MeshStandardMaterial({ color: 0x1f2430, metalness: 0.5, roughness: 0.35, side: THREE.DoubleSide });
  const bladeGeo = new THREE.BoxGeometry(radius * 0.62, radius * 0.18, 0.012);
  for (let i = 0; i < bladeCount; i++) {
    const angle = (i / bladeCount) * Math.PI * 2;
    const pivot = new THREE.Group();
    pivot.rotation.z = angle;
    const blade = new THREE.Mesh(bladeGeo, bladeMat);
    blade.position.set(radius * 0.54, 0, 0);
    blade.rotation.x = 0.42;
    pivot.add(blade);
    fanGroup.add(pivot);
  }

  return fanGroup;
}

// Helper: Camera Lens Ring + Glass Optic
function createCameraLens(outerR, depth, glassTint = 0x1d4ed8) {
  const g = new THREE.Group();
  const bezel = new THREE.Mesh(
    new THREE.CylinderGeometry(outerR, outerR * 1.04, depth, 28),
    new THREE.MeshStandardMaterial({ color: 0x1f242d, metalness: 0.92, roughness: 0.18 })
  );
  bezel.rotation.x = Math.PI / 2;
  g.add(bezel);

  const glass = new THREE.Mesh(
    new THREE.CylinderGeometry(outerR * 0.76, outerR * 0.76, depth + 0.012, 24),
    new THREE.MeshPhysicalMaterial({
      color: glassTint,
      metalness: 0.1,
      roughness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      reflectivity: 1.0
    })
  );
  glass.rotation.x = Math.PI / 2;
  g.add(glass);

  const innerCore = new THREE.Mesh(
    new THREE.SphereGeometry(outerR * 0.36, 16, 12),
    new THREE.MeshBasicMaterial({ color: 0x090d16 })
  );
  innerCore.position.z = depth * 0.32;
  g.add(innerCore);
  return g;
}

function registerExplode(mesh, offsetVec) {
  P3D_STATE.explodeParts.push({
    mesh,
    basePos: mesh.position.clone(),
    offset: new THREE.Vector3(offsetVec[0], offsetVec[1], offsetVec[2])
  });
}

// ============================================================================
// Build Detailed 3D Product Meshes per Category & Brand
// ============================================================================
function buildReal3DProduct(prod) {
  const root = new THREE.Group();
  P3D_STATE.animatedParts = [];
  P3D_STATE.explodeParts = [];
  P3D_STATE.hotspots3D = [];

  const matCfg = P3D_MATERIALS[P3D_STATE.materialIdx];
  const bodyMat = new THREE.MeshStandardMaterial({
    color: matCfg.bodyColor,
    metalness: matCfg.metalness,
    roughness: matCfg.roughness
  });
  const darkMetalMat = new THREE.MeshStandardMaterial({ color: 0x181b22, metalness: 0.85, roughness: 0.25 });
  const silverMetalMat = new THREE.MeshStandardMaterial({ color: 0xd1d5db, metalness: 0.92, roughness: 0.18 });
  const accentMat = new THREE.MeshStandardMaterial({
    color: matCfg.accentColor,
    emissive: matCfg.accentColor,
    emissiveIntensity: 0.35,
    metalness: 0.5,
    roughness: 0.25
  });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.34,
    roughness: 0.06,
    metalness: 0.1,
    clearcoat: 1.0
  });

  const type = prod.icon || "phone";

  // --------------------------------------------------------------------------
  // 1. SMARTPHONES (Brand-specific camera bumps: Apple, Samsung, Google, Xiaomi, Sony/ASUS)
  // --------------------------------------------------------------------------
  if (type === "phone") {
    const isUltraSquare = prod.brand === "Samsung" || prod.brand === "SONY";
    const cornerR = isUltraSquare ? 0.05 : 0.22;
    const isAir = prod.id === "ph-apple-air";
    const thickness = isAir ? 0.11 : 0.16;

    // Titanium / Aluminum Frame
    const chassis = new THREE.Mesh(createRoundedBoxGeometry(1.46, 2.98, thickness, cornerR, 6), bodyMat);
    root.add(chassis);

    // Back Frosted Glass Panel
    const backGlass = new THREE.Mesh(
      createRoundedBoxGeometry(1.38, 2.90, 0.02, cornerR * 0.9, 5),
      new THREE.MeshPhysicalMaterial({
        color: matCfg.bodyColor,
        metalness: 0.25,
        roughness: 0.32,
        clearcoat: 0.85
      })
    );
    backGlass.position.z = -thickness / 2 - 0.005;
    root.add(backGlass);
    registerExplode(backGlass, [0, 0, -0.35]);

    // Front OLED Display with Live Wallpaper Texture
    const screenTex = createScreenTexture(prod, "phone");
    const screenMesh = new THREE.Mesh(
      createRoundedBoxGeometry(1.36, 2.88, 0.02, cornerR * 0.88, 5),
      new THREE.MeshStandardMaterial({ map: screenTex, roughness: 0.12, metalness: 0.1 })
    );
    screenMesh.position.z = thickness / 2 + 0.006;
    root.add(screenMesh);
    registerExplode(screenMesh, [0, 0, 0.45]);

    // Dynamic Island / Front punch-hole
    const islandW = prod.brand === "Apple" ? 0.36 : 0.09;
    const island = new THREE.Mesh(createRoundedBoxGeometry(islandW, 0.08, 0.015, 0.04, 4), darkMetalMat);
    island.position.set(0, 1.26, thickness / 2 + 0.016);
    root.add(island);
    registerExplode(island, [0, 0, 0.55]);

    // Side Power & Volume Buttons
    const btn1 = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.36, 0.05), silverMetalMat);
    btn1.position.set(0.74, 0.45, 0);
    root.add(btn1);
    registerExplode(btn1, [0.3, 0, 0]);

    // Brand-specific Rear Camera Architecture
    const camGroup = new THREE.Group();
    if (prod.brand === "Google") {
      // Pixel Horizontal Visor Bar
      const visor = new THREE.Mesh(createRoundedBoxGeometry(1.32, 0.42, 0.09, 0.18, 5), silverMetalMat);
      visor.position.set(0, 0.88, -thickness / 2 - 0.045);
      camGroup.add(visor);
      [-0.36, 0, 0.36].forEach(lx => {
        const lens = createCameraLens(0.12, 0.06, 0x1e3a8a);
        lens.position.set(lx, 0.88, -thickness / 2 - 0.085);
        camGroup.add(lens);
      });
    } else if (prod.brand === "小米") {
      // Xiaomi 15 Ultra Circular Leica Camera Island
      const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.56, 0.10, 36), darkMetalMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.set(0, 0.78, -thickness / 2 - 0.05);
      camGroup.add(ring);
      const goldTrim = new THREE.Mesh(new THREE.TorusGeometry(0.54, 0.018, 12, 36), new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.9, roughness: 0.2 }));
      goldTrim.position.set(0, 0.78, -thickness / 2 - 0.095);
      camGroup.add(goldTrim);
      [[-0.2, 0.92], [0.2, 0.92], [-0.2, 0.64], [0.2, 0.64]].forEach(([lx, ly]) => {
        const lens = createCameraLens(0.13, 0.06, 0x0f172a);
        lens.position.set(lx, ly, -thickness / 2 - 0.095);
        camGroup.add(lens);
      });
    } else if (prod.brand === "Samsung") {
      // Galaxy S25 Ultra Floating Individual Rings
      [[-0.42, 1.12], [-0.42, 0.78], [-0.42, 0.44], [-0.14, 0.95], [-0.14, 0.62]].forEach(([lx, ly], idx) => {
        const lens = createCameraLens(idx < 3 ? 0.125 : 0.085, 0.08, 0x1d4ed8);
        lens.position.set(lx, ly, -thickness / 2 - 0.04);
        camGroup.add(lens);
      });
    } else {
      // Apple / SONY / ASUS Classic Square-Round Camera Bump
      const bump = new THREE.Mesh(createRoundedBoxGeometry(0.64, 0.68, 0.07, 0.14, 5), bodyMat);
      bump.position.set(-0.32, 0.96, -thickness / 2 - 0.035);
      camGroup.add(bump);
      [[-0.45, 1.10], [-0.45, 0.82], [-0.19, 0.96]].forEach(([lx, ly]) => {
        const lens = createCameraLens(0.115, 0.07, 0x2563eb);
        lens.position.set(lx, ly, -thickness / 2 - 0.065);
        camGroup.add(lens);
      });
    }
    root.add(camGroup);
    registerExplode(camGroup, [0, 0, -0.58]);

    P3D_STATE.hotspots3D = [
      { label: "超瓷晶盾 OLED 高刷螢幕", pos: new THREE.Vector3(-0.45, 0.55, 0.12) },
      { label: "航太級金屬精密中框", pos: new THREE.Vector3(0.75, 0.2, 0) },
      { label: "旗艦大底光學鏡頭組", pos: new THREE.Vector3(-0.35, 0.95, -0.18) }
    ];
  }

  // --------------------------------------------------------------------------
  // 2. GRAPHICS CARD (GPU with Spinning Axial Fans, Fin Stack & Backplate)
  // --------------------------------------------------------------------------
  else if (type === "gpu") {
    // Heatsink fin stack core
    const heatsink = new THREE.Mesh(new THREE.BoxGeometry(3.25, 1.28, 0.34), silverMetalMat);
    root.add(heatsink);

    // Individual copper heatpipes
    for (let i = -2; i <= 2; i++) {
      const pipe = new THREE.Mesh(
        new THREE.CylinderGeometry(0.025, 0.025, 3.3, 12),
        new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.9, roughness: 0.2 })
      );
      pipe.rotation.z = Math.PI / 2;
      pipe.position.set(0, i * 0.22, 0.04);
      root.add(pipe);
    }

    // Front Armor Shroud
    const shroud = new THREE.Mesh(createRoundedBoxGeometry(3.38, 1.38, 0.16, 0.08, 4), bodyMat);
    shroud.position.z = 0.22;
    root.add(shroud);
    registerExplode(shroud, [0, 0, 0.52]);

    // 3 Spinning Axial Fans
    const fanX = [-1.02, 0, 1.02];
    fanX.forEach((fx, idx) => {
      const fan = createAxialFanMesh(0.46, 9, matCfg.accentColor);
      fan.position.set(fx, 0, 0.30);
      root.add(fan);
      registerExplode(fan, [0, 0, 0.82]);
      P3D_STATE.animatedParts.push({ mesh: fan, axis: "z", speed: idx === 1 ? -0.14 : 0.14 });
    });

    // Metal Backplate
    const backplate = new THREE.Mesh(createRoundedBoxGeometry(3.32, 1.32, 0.05, 0.05, 3), darkMetalMat);
    backplate.position.z = -0.22;
    root.add(backplate);
    registerExplode(backplate, [0, 0, -0.48]);

    // PCIe Gold Finger Connector
    const pcie = new THREE.Mesh(
      new THREE.BoxGeometry(1.45, 0.14, 0.03),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.95, roughness: 0.15 })
    );
    pcie.position.set(-0.45, -0.72, -0.05);
    root.add(pcie);

    P3D_STATE.hotspots3D = [
      { label: "正逆轉軸向散熱風扇", pos: new THREE.Vector3(-1.02, 0.15, 0.35) },
      { label: "高密度均熱板散熱鰭片", pos: new THREE.Vector3(0.45, 0.66, 0.0) },
      { label: "強化金屬防彎背板", pos: new THREE.Vector3(0.85, -0.25, -0.26) }
    ];
  }

  // --------------------------------------------------------------------------
  // 3. CPU PROCESSOR (Green PCB + Gold Pins + Nickel IHS Lid)
  // --------------------------------------------------------------------------
  else if (type === "cpu") {
    const pcb = new THREE.Mesh(
      createRoundedBoxGeometry(2.05, 2.05, 0.10, 0.05, 3),
      new THREE.MeshStandardMaterial({ color: 0x155e42, metalness: 0.4, roughness: 0.45 })
    );
    root.add(pcb);
    registerExplode(pcb, [0, 0, -0.35]);

    // Gold contact array on back
    const goldPad = new THREE.Mesh(
      new THREE.BoxGeometry(1.65, 1.65, 0.02),
      new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.95, roughness: 0.18 })
    );
    goldPad.position.z = -0.06;
    root.add(goldPad);

    // Nickel-plated Copper IHS Heatspreader
    const ihs = new THREE.Mesh(createRoundedBoxGeometry(1.62, 1.62, 0.16, 0.10, 4), silverMetalMat);
    ihs.position.z = 0.11;
    root.add(ihs);
    registerExplode(ihs, [0, 0, 0.42]);

    // Laser-etched brand badge on top
    const labelTex = createLabelTexture(prod.brand, prod.name, "Multi-Core Architecture", "#cbd5e1", "#0f172a");
    const cap = new THREE.Mesh(
      new THREE.PlaneGeometry(1.32, 1.32),
      new THREE.MeshStandardMaterial({ map: labelTex, metalness: 0.75, roughness: 0.25 })
    );
    cap.position.z = 0.195;
    root.add(cap);
    registerExplode(cap, [0, 0, 0.45]);

    P3D_STATE.hotspots3D = [
      { label: "鍍鎳無氧銅散熱頂蓋 (IHS)", pos: new THREE.Vector3(0.55, 0.55, 0.2) },
      { label: "高密度多層有機封裝基板", pos: new THREE.Vector3(-0.88, -0.82, -0.05) }
    ];
  }

  // --------------------------------------------------------------------------
  // 4. RAM MEMORY / NVMe M.2 SSD
  // --------------------------------------------------------------------------
  else if (type === "ram" || type === "ssd") {
    const isSSD = type === "ssd";
    const w = isSSD ? 2.75 : 3.25;
    const h = isSSD ? 0.85 : 0.96;
    const d = isSSD ? 0.24 : 0.18;

    const heatspreader = new THREE.Mesh(createRoundedBoxGeometry(w, h, d, 0.05, 4), bodyMat);
    root.add(heatspreader);

    // Finned top or RGB light bar
    const topBar = new THREE.Mesh(createRoundedBoxGeometry(w * 0.98, 0.18, d * 1.05, 0.04, 3), accentMat);
    topBar.position.y = h / 2 + 0.08;
    root.add(topBar);
    registerExplode(topBar, [0, 0.45, 0]);

    // Gold M.2 / DDR5 connector pins
    const pins = new THREE.Mesh(
      new THREE.BoxGeometry(isSSD ? 0.16 : w * 0.9, isSSD ? h * 0.72 : 0.14, 0.04),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.95, roughness: 0.15 })
    );
    if (isSSD) {
      pins.position.set(-w / 2 - 0.07, 0, 0);
    } else {
      pins.position.set(0, -h / 2 - 0.06, 0);
    }
    root.add(pins);

    P3D_STATE.hotspots3D = [
      { label: isSSD ? "雙面鋁合金散熱盔甲" : "全景動態 RGB 導光條", pos: new THREE.Vector3(0.4, h / 2 + 0.1, 0.08) },
      { label: isSSD ? "PCIe 4.0 x4 高速金手指" : "陽極氧化散熱鰭片", pos: new THREE.Vector3(-0.8, 0, 0.12) }
    ];
  }

  // --------------------------------------------------------------------------
  // 5. POWER SUPPLY (PSU with 135mm Fan & Modular Ports)
  // --------------------------------------------------------------------------
  else if (type === "psu") {
    const housing = new THREE.Mesh(createRoundedBoxGeometry(2.25, 1.38, 2.15, 0.06, 4), bodyMat);
    root.add(housing);

    const topFan = createAxialFanMesh(0.56, 11, matCfg.accentColor);
    topFan.rotation.x = -Math.PI / 2;
    topFan.position.set(0, 0.71, 0);
    root.add(topFan);
    registerExplode(topFan, [0, 0.55, 0]);
    P3D_STATE.animatedParts.push({ mesh: topFan, axis: "y", speed: 0.09 });

    // Modular sockets panel
    const panel = new THREE.Mesh(new THREE.BoxGeometry(1.95, 1.05, 0.06), darkMetalMat);
    panel.position.set(0, 0, 1.08);
    root.add(panel);
    registerExplode(panel, [0, 0, 0.45]);

    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 4; c++) {
        const port = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.24, 0.08), silverMetalMat);
        port.position.set(-0.62 + c * 0.42, 0.22 - r * 0.42, 1.10);
        root.add(port);
        registerExplode(port, [0, 0, 0.55]);
      }
    }

    P3D_STATE.hotspots3D = [
      { label: "135mm FDB 液態軸承風扇", pos: new THREE.Vector3(0, 0.76, 0) },
      { label: "ATX 3.1 全模組化輸出埠", pos: new THREE.Vector3(0.45, 0.2, 1.15) }
    ];
  }

  // --------------------------------------------------------------------------
  // 6. PC CASE (Dual-Chamber Panoramic Tempered Glass Case)
  // --------------------------------------------------------------------------
  else if (type === "case") {
    // Inner structural frame & PSU chamber
    const frame = new THREE.Mesh(createRoundedBoxGeometry(1.75, 2.85, 2.55, 0.05, 3), bodyMat);
    root.add(frame);

    // Internal Glowing RGB Fans & AIO Pump
    [-0.75, 0, 0.75].forEach((fy, idx) => {
      const fan = createAxialFanMesh(0.32, 7, matCfg.accentColor);
      fan.position.set(-0.15, fy, -0.85);
      root.add(fan);
      P3D_STATE.animatedParts.push({ mesh: fan, axis: "z", speed: 0.12 + idx * 0.01 });
    });

    const aioPump = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.18, 24), accentMat);
    aioPump.rotation.z = Math.PI / 2;
    aioPump.position.set(0.15, 0.35, 0.1);
    root.add(aioPump);

    // Side & Front Panoramic Tempered Glass Panels
    const sideGlass = new THREE.Mesh(new THREE.BoxGeometry(0.04, 2.68, 2.40), glassMat);
    sideGlass.position.set(0.89, 0, 0);
    root.add(sideGlass);
    registerExplode(sideGlass, [0.65, 0, 0]);

    const frontGlass = new THREE.Mesh(new THREE.BoxGeometry(1.62, 2.68, 0.04), glassMat);
    frontGlass.position.set(0, 0, 1.29);
    root.add(frontGlass);
    registerExplode(frontGlass, [0, 0, 0.65]);

    P3D_STATE.hotspots3D = [
      { label: "無立柱全景鋼化玻璃側板", pos: new THREE.Vector3(0.92, 0.45, 0.4) },
      { label: "雙艙分流散熱風道", pos: new THREE.Vector3(-0.15, 0.75, -0.82) }
    ];
  }

  // --------------------------------------------------------------------------
  // 7. GAMING MOUSE (Sculpted Ergonomic Shell + Scroll Wheel)
  // --------------------------------------------------------------------------
  else if (type === "mouse") {
    const base = new THREE.Mesh(createRoundedBoxGeometry(1.26, 0.38, 2.28, 0.45, 6), darkMetalMat);
    base.position.y = -0.18;
    root.add(base);

    // Sculpted palm shell using scaled sphere/capsule
    const palmGeo = new THREE.SphereGeometry(0.95, 32, 24);
    palmGeo.scale(0.66, 0.56, 1.22);
    const palm = new THREE.Mesh(palmGeo, bodyMat);
    palm.position.set(0, 0.06, -0.05);
    root.add(palm);
    registerExplode(palm, [0, 0.52, 0]);

    // Scroll wheel
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.14, 24), accentMat);
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(0, 0.34, 0.65);
    root.add(wheel);
    registerExplode(wheel, [0, 0.72, 0.25]);

    P3D_STATE.hotspots3D = [
      { label: "60g 超輕量化人體工學背殼", pos: new THREE.Vector3(0, 0.55, -0.25) },
      { label: "光學微動與高精度滾輪", pos: new THREE.Vector3(0, 0.44, 0.68) }
    ];
  }

  // --------------------------------------------------------------------------
  // 8. HEADSET (Curved Arch Headband + Swivel Acoustic Earcups)
  // --------------------------------------------------------------------------
  else if (type === "headset") {
    // Curved headband arch
    const archGeo = new THREE.TorusGeometry(1.06, 0.11, 16, 48, Math.PI);
    const arch = new THREE.Mesh(archGeo, bodyMat);
    arch.position.set(0, 0.15, 0);
    root.add(arch);
    registerExplode(arch, [0, 0.52, 0]);

    [-1, 1].forEach(side => {
      // Yoke slider
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.65, 16), silverMetalMat);
      arm.position.set(side * 1.04, -0.12, 0);
      root.add(arm);

      // Outer cup shell
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.42, 0.26, 32), bodyMat);
      cup.rotation.z = Math.PI / 2;
      cup.position.set(side * 1.02, -0.52, 0);
      root.add(cup);
      registerExplode(cup, [side * 0.55, 0, 0]);

      // Plush memory foam cushion
      const pad = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.12, 16, 32), darkMetalMat);
      pad.rotation.y = Math.PI / 2;
      pad.position.set(side * 0.86, -0.52, 0);
      root.add(pad);
      registerExplode(pad, [side * 0.35, 0, 0]);

      // Accent ring
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.02, 12, 32), accentMat);
      ring.rotation.y = Math.PI / 2;
      ring.position.set(side * 1.15, -0.52, 0);
      root.add(ring);
      registerExplode(ring, [side * 0.72, 0, 0]);
    });

    P3D_STATE.hotspots3D = [
      { label: "無段式減壓頭梁結構", pos: new THREE.Vector3(0, 1.25, 0) },
      { label: "雙晶片主動降噪聲學腔體", pos: new THREE.Vector3(1.16, -0.52, 0.2) }
    ];
  }

  // --------------------------------------------------------------------------
  // 9. DESKTOP SPEAKER (Acoustic Cabinet + Tweeter + Long-Throw Woofer)
  // --------------------------------------------------------------------------
  else if (type === "speaker") {
    const cabinet = new THREE.Mesh(createRoundedBoxGeometry(1.56, 2.38, 1.48, 0.12, 5), bodyMat);
    root.add(cabinet);

    // Silk dome tweeter
    const tweeter = createCameraLens(0.24, 0.12, matCfg.accentColor);
    tweeter.position.set(0, 0.64, 0.74);
    root.add(tweeter);
    registerExplode(tweeter, [0, 0, 0.52]);

    // Bass woofer cone
    const wooferRing = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.06, 16, 32), silverMetalMat);
    wooferRing.position.set(0, -0.36, 0.75);
    root.add(wooferRing);
    const wooferCone = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.16, 0.16, 32), darkMetalMat);
    wooferCone.rotation.x = Math.PI / 2;
    wooferCone.position.set(0, -0.36, 0.71);
    root.add(wooferCone);
    registerExplode(wooferRing, [0, 0, 0.62]);
    registerExplode(wooferCone, [0, 0, 0.55]);

    P3D_STATE.hotspots3D = [
      { label: "Hi-Res 絲膜球頂高音單體", pos: new THREE.Vector3(0, 0.64, 0.82) },
      { label: "長衝程低音反射單體", pos: new THREE.Vector3(0, -0.36, 0.84) }
    ];
  }

  // --------------------------------------------------------------------------
  // 10. MONITOR & 4K SMART TV (Ultra-thin Bezel + Live 4K Screen + Stand)
  // --------------------------------------------------------------------------
  else if (type === "monitor" || type === "tv") {
    const isTV = type === "tv";
    const w = isTV ? 3.65 : 3.35;
    const h = isTV ? 2.12 : 1.94;
    const d = isTV ? 0.09 : 0.13;
    const yOffset = isTV ? 0.22 : 0.35;

    const bezel = new THREE.Mesh(createRoundedBoxGeometry(w, h, d, 0.04, 4), isTV ? darkMetalMat : bodyMat);
    bezel.position.y = yOffset;
    root.add(bezel);

    const screenTex = createScreenTexture(prod, "display");
    const panel = new THREE.Mesh(
      new THREE.PlaneGeometry(w - 0.10, h - 0.10),
      new THREE.MeshStandardMaterial({ map: screenTex, roughness: 0.10, metalness: 0.08 })
    );
    panel.position.set(0, yOffset, d / 2 + 0.005);
    root.add(panel);
    registerExplode(panel, [0, 0, 0.55]);

    if (isTV) {
      // Dual sleek metal blade feet
      [-1.18, 1.18].forEach(fx => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.42, 0.68), silverMetalMat);
        leg.position.set(fx, yOffset - h / 2 - 0.16, 0.04);
        root.add(leg);
        registerExplode(leg, [0, -0.38, 0]);
      });
    } else {
      // Ergonomic monitor neck & flat base
      const neck = new THREE.Mesh(new THREE.BoxGeometry(0.26, 1.38, 0.18), silverMetalMat);
      neck.position.set(0, -0.42, -0.18);
      root.add(neck);
      registerExplode(neck, [0, 0, -0.45]);

      const foot = new THREE.Mesh(createRoundedBoxGeometry(1.48, 0.08, 0.92, 0.04, 3), darkMetalMat);
      foot.position.set(0, -1.12, 0.12);
      root.add(foot);
      registerExplode(foot, [0, -0.38, 0]);
    }

    P3D_STATE.hotspots3D = [
      { label: isTV ? "4K Mini LED / OLED 旗艦面板" : "廣色域專業校色顯示面板", pos: new THREE.Vector3(-0.95, yOffset + 0.35, 0.10) },
      { label: isTV ? "零間隙極窄金屬邊框" : "人體工學多向調節支架", pos: new THREE.Vector3(0.4, isTV ? yOffset - 0.6 : -0.5, -0.15) }
    ];
  }

  // --------------------------------------------------------------------------
  // 11. SCREEN LIGHT BAR (Xiaomi Mijia Monitor Light Bar 1S)
  // --------------------------------------------------------------------------
  else if (type === "lightbar") {
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 3.1, 24), bodyMat);
    bar.rotation.z = Math.PI / 2;
    bar.position.set(0, 0.35, 0.15);
    root.add(bar);

    // Warm/Cool LED diffuser strip
    const ledStrip = new THREE.Mesh(
      new THREE.BoxGeometry(2.95, 0.06, 0.08),
      new THREE.MeshBasicMaterial({ color: 0xfef3c7 })
    );
    ledStrip.position.set(0, 0.25, 0.18);
    root.add(ledStrip);

    // Gravity counterweight clamp
    const clamp = new THREE.Mesh(createRoundedBoxGeometry(0.46, 0.54, 0.62, 0.08, 4), darkMetalMat);
    clamp.position.set(0, 0.18, -0.18);
    root.add(clamp);
    registerExplode(clamp, [0, 0, -0.45]);

    // Wireless puck controller
    const puck = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.34, 0.18, 32), silverMetalMat);
    puck.position.set(0.95, -0.65, 0.45);
    root.add(puck);
    registerExplode(puck, [0.35, -0.25, 0.35]);

    P3D_STATE.hotspots3D = [
      { label: "非對稱前向投光光學燈管", pos: new THREE.Vector3(-0.7, 0.35, 0.24) },
      { label: "2.4GHz 無線旋鈕控制器", pos: new THREE.Vector3(0.95, -0.52, 0.45) }
    ];
  }

  // --------------------------------------------------------------------------
  // 12. WI-FI 7 ROUTER & MESH NODES
  // --------------------------------------------------------------------------
  else if (type === "router" || type === "mesh") {
    if (type === "mesh") {
      // Dual cylindrical ZenWiFi towers
      [-0.72, 0.72].forEach((mx, idx) => {
        const h = idx === 0 ? 2.25 : 1.95;
        const tower = new THREE.Mesh(createRoundedBoxGeometry(0.88, h, 0.88, 0.28, 6), bodyMat);
        tower.position.set(mx, (h - 2.25) / 2, 0);
        root.add(tower);
        registerExplode(tower, [mx * 0.45, 0, 0]);

        const led = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.04, 0.04), accentMat);
        led.position.set(mx, -0.75, 0.44);
        root.add(led);
      });
    } else {
      // Aggressive multi-antenna Wi-Fi 7 router
      const base = new THREE.Mesh(createRoundedBoxGeometry(2.55, 0.42, 1.55, 0.10, 4), bodyMat);
      base.position.y = -0.25;
      root.add(base);

      const ledBar = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.05, 0.06), accentMat);
      ledBar.position.set(0, -0.25, 0.78);
      root.add(ledBar);

      [-0.95, -0.32, 0.32, 0.95].forEach((ax, idx) => {
        const ant = new THREE.Mesh(createRoundedBoxGeometry(0.11, 1.45, 0.16, 0.04, 3), darkMetalMat);
        ant.position.set(ax, 0.55, -0.55);
        ant.rotation.x = -0.18;
        ant.rotation.z = (idx - 1.5) * -0.08;
        root.add(ant);
        registerExplode(ant, [0, 0.48, -0.25]);
      });
    }

    P3D_STATE.hotspots3D = [
      { label: "Wi-Fi 7 多頻段高增益天線陣列", pos: new THREE.Vector3(0.4, 0.75, -0.45) },
      { label: "10G 疾速網路交換核心", pos: new THREE.Vector3(0, -0.22, 0.82) }
    ];
  }

  // --------------------------------------------------------------------------
  // 13. WEBCAM / SMART HOME HUB
  // --------------------------------------------------------------------------
  else if (type === "webcam" || type === "smarthub") {
    if (type === "webcam") {
      const pod = new THREE.Mesh(createRoundedBoxGeometry(1.85, 0.78, 0.68, 0.34, 6), bodyMat);
      pod.position.y = 0.25;
      root.add(pod);

      const lens = createCameraLens(0.26, 0.14, 0x2563eb);
      lens.position.set(0, 0.25, 0.35);
      root.add(lens);
      registerExplode(lens, [0, 0, 0.55]);

      const stand = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.65, 0.45), silverMetalMat);
      stand.position.set(0, -0.38, -0.05);
      root.add(stand);
    } else {
      // Google Nest Smart Display + Fabric Speaker Base
      const screenTex = createScreenTexture(prod, "display");
      const display = new THREE.Mesh(createRoundedBoxGeometry(2.35, 1.48, 0.10, 0.12, 5), bodyMat);
      display.position.set(0, 0.28, 0.18);
      display.rotation.x = -0.22;
      root.add(display);

      const face = new THREE.Mesh(
        new THREE.PlaneGeometry(2.18, 1.32),
        new THREE.MeshStandardMaterial({ map: screenTex, roughness: 0.15 })
      );
      face.position.set(0, 0.29, 0.24);
      face.rotation.x = -0.22;
      root.add(face);
      registerExplode(face, [0, 0, 0.52]);

      const base = new THREE.Mesh(createRoundedBoxGeometry(1.45, 0.75, 0.95, 0.35, 6), silverMetalMat);
      base.position.set(0, -0.35, -0.22);
      root.add(base);
    }

    P3D_STATE.hotspots3D = [
      { label: type === "webcam" ? "4K AI 自動取景廣角鏡頭" : "7 吋智慧家庭中控觸控螢幕", pos: new THREE.Vector3(0, 0.35, 0.35) },
      { label: "遠場波束成形麥克風陣列", pos: new THREE.Vector3(0.65, 0.05, 0.1) }
    ];
  }

  // --------------------------------------------------------------------------
  // 14. REFRIGERATOR (6-Door / 4-Door Glass Mirror Refrigerator)
  // --------------------------------------------------------------------------
  else if (type === "fridge") {
    const cabinet = new THREE.Mesh(createRoundedBoxGeometry(1.78, 3.18, 1.56, 0.06, 4), darkMetalMat);
    cabinet.position.z = -0.05;
    root.add(cabinet);

    const glassDoorMat = new THREE.MeshPhysicalMaterial({
      color: matCfg.bodyColor,
      metalness: 0.35,
      roughness: 0.12,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05
    });

    // Upper French Doors
    [-0.44, 0.44].forEach((dx, idx) => {
      const door = new THREE.Mesh(createRoundedBoxGeometry(0.84, 1.66, 0.09, 0.03, 3), glassDoorMat);
      door.position.set(dx, 0.68, 0.78);
      root.add(door);
      registerExplode(door, [idx === 0 ? -0.38 : 0.38, 0, 0.52]);
    });

    // Middle & Lower Drawers
    const drawer1 = new THREE.Mesh(createRoundedBoxGeometry(1.70, 0.62, 0.09, 0.03, 3), glassDoorMat);
    drawer1.position.set(0, -0.52, 0.78);
    root.add(drawer1);
    registerExplode(drawer1, [0, 0, 0.65]);

    const drawer2 = new THREE.Mesh(createRoundedBoxGeometry(1.70, 0.68, 0.09, 0.03, 3), glassDoorMat);
    drawer2.position.set(0, -1.21, 0.78);
    root.add(drawer2);
    registerExplode(drawer2, [0, 0, 0.45]);

    P3D_STATE.hotspots3D = [
      { label: "無邊框強化琉璃鏡面門板", pos: new THREE.Vector3(0.45, 0.85, 0.86) },
      { label: "獨立真空冰溫保鮮抽屜", pos: new THREE.Vector3(0, -0.52, 0.86) }
    ];
  }

  // --------------------------------------------------------------------------
  // 15. DISHWASHER (Stainless Steel / Built-in Zeolith Dishwasher)
  // --------------------------------------------------------------------------
  else if (type === "dishwasher") {
    const body = new THREE.Mesh(createRoundedBoxGeometry(1.98, 2.58, 1.88, 0.05, 4), bodyMat);
    root.add(body);

    const controlBar = new THREE.Mesh(createRoundedBoxGeometry(1.88, 0.36, 0.10, 0.03, 3), darkMetalMat);
    controlBar.position.set(0, 1.04, 0.96);
    root.add(controlBar);
    registerExplode(controlBar, [0, 0, 0.52]);

    const frontDoor = new THREE.Mesh(createRoundedBoxGeometry(1.88, 2.04, 0.09, 0.03, 3), silverMetalMat);
    frontDoor.position.set(0, -0.20, 0.96);
    root.add(frontDoor);
    registerExplode(frontDoor, [0, 0, 0.42]);

    const handle = new THREE.Mesh(createRoundedBoxGeometry(1.28, 0.08, 0.12, 0.04, 3), accentMat);
    handle.position.set(0, 0.64, 1.04);
    root.add(handle);
    registerExplode(handle, [0, 0, 0.62]);

    P3D_STATE.hotspots3D = [
      { label: "觸控式智慧洗程顯示面板", pos: new THREE.Vector3(0.45, 1.06, 1.04) },
      { label: "Zeolith® 沸石烘乾不鏽鋼門板", pos: new THREE.Vector3(-0.35, -0.2, 1.04) }
    ];
  }

  // --------------------------------------------------------------------------
  // 16. AIR PURIFIER (Xiaomi Smart Cylindrical/Rounded Tower + OLED Ring)
  // --------------------------------------------------------------------------
  else if (type === "airpurifier") {
    const tower = new THREE.Mesh(createRoundedBoxGeometry(1.38, 2.95, 1.38, 0.24, 6), bodyMat);
    root.add(tower);

    // Top fan grille
    const grille = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 0.06, 32), darkMetalMat);
    grille.position.set(0, 1.48, 0);
    root.add(grille);
    registerExplode(grille, [0, 0.55, 0]);

    // Spinning internal impeller
    const fan = createAxialFanMesh(0.48, 9, matCfg.accentColor);
    fan.rotation.x = -Math.PI / 2;
    fan.position.set(0, 1.44, 0);
    root.add(fan);
    P3D_STATE.animatedParts.push({ mesh: fan, axis: "y", speed: 0.14 });

    // Front circular OLED AQI display
    const oledBezel = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.06, 32), darkMetalMat);
    oledBezel.rotation.x = Math.PI / 2;
    oledBezel.position.set(0, 0.58, 0.70);
    root.add(oledBezel);
    registerExplode(oledBezel, [0, 0, 0.45]);

    const aqiRing = new THREE.Mesh(new THREE.TorusGeometry(0.20, 0.022, 12, 32), new THREE.MeshBasicMaterial({ color: 0x10b981 }));
    aqiRing.position.set(0, 0.58, 0.735);
    root.add(aqiRing);
    registerExplode(aqiRing, [0, 0, 0.48]);

    P3D_STATE.hotspots3D = [
      { label: "360° 螺旋循環出風口", pos: new THREE.Vector3(0, 1.50, 0.25) },
      { label: "OLED 空氣品質即時監測環", pos: new THREE.Vector3(0, 0.58, 0.78) }
    ];
  }

  // --------------------------------------------------------------------------
  // 17. HOME THEATER PROJECTOR (SONY BRAVIA Projector Lens + Vents)
  // --------------------------------------------------------------------------
  else if (type === "projector") {
    const chassis = new THREE.Mesh(createRoundedBoxGeometry(2.55, 1.05, 2.25, 0.14, 5), bodyMat);
    root.add(chassis);

    // Large Cinema Glass Projection Lens
    const mainLens = createCameraLens(0.38, 0.28, 0x38bdf8);
    mainLens.position.set(0.55, 0.05, 1.15);
    root.add(mainLens);
    registerExplode(mainLens, [0, 0, 0.65]);

    // Soft light cone beam hint
    const beamGeo = new THREE.ConeGeometry(0.68, 1.35, 32, 1, true);
    const beamMat = new THREE.MeshBasicMaterial({
      color: 0x60a5fa,
      transparent: true,
      opacity: 0.10,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const beam = new THREE.Mesh(beamGeo, beamMat);
    beam.rotation.x = -Math.PI / 2;
    beam.position.set(0.55, 0.05, 1.85);
    root.add(beam);

    // Side cooling louver fins
    for (let i = -3; i <= 3; i++) {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.62, 0.12), darkMetalMat);
      fin.position.set(-1.28, 0, i * 0.22);
      root.add(fin);
    }

    P3D_STATE.hotspots3D = [
      { label: "4K 高解析大口徑投影鏡頭", pos: new THREE.Vector3(0.55, 0.25, 1.30) },
      { label: "低噪雙通道散熱風道", pos: new THREE.Vector3(-1.30, 0.15, 0.2) }
    ];
  }

  return root;
}

// ============================================================================
// Initialize Three.js WebGL Renderer & Scene
// ============================================================================
function initThreeJSStage() {
  const canvas = document.getElementById("p3d-canvas");
  const rect = canvas.parentElement.getBoundingClientRect();

  if (!P3D_STATE.renderer) {
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance"
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(rect.width, rect.height, false);
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    const scene = new THREE.Scene();
    const envMap = createStudioEnvMap(renderer);
    scene.environment = envMap;

    const camera = new THREE.PerspectiveCamera(36, rect.width / rect.height, 0.1, 100);
    camera.position.set(0, 0.35, 6.2);
    camera.lookAt(0, -0.05, 0);

    // Three-point studio lighting
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x1e293b, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
    keyLight.position.set(4.5, 6.5, 5.5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x60a5fa, 0.95);
    rimLight.position.set(-5.0, 3.5, -4.5);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0xfde68a, 0.45);
    fillLight.position.set(3.5, -2.0, 4.0);
    scene.add(fillLight);


    // Turntable Pedestal Group (極簡亮銀展示圓盤)
    const turntableGroup = new THREE.Group();
    turntableGroup.position.y = -1.78;

    const discTop = new THREE.Mesh(
      new THREE.CylinderGeometry(1.75, 1.82, 0.08, 64),
      new THREE.MeshStandardMaterial({ color: 0xe4e4e7, metalness: 0.25, roughness: 0.35 })
    );
    turntableGroup.add(discTop);

    const glowRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.80, 0.015, 12, 64),
      new THREE.MeshBasicMaterial({ color: 0x18181b })
    );
    glowRing.rotation.x = Math.PI / 2;
    glowRing.position.y = 0.042;
    turntableGroup.add(glowRing);

    // Soft contact shadow disc
    const shadowCanvas = document.createElement("canvas");
    shadowCanvas.width = 256;
    shadowCanvas.height = 256;
    const sctx = shadowCanvas.getContext("2d");
    const sgrad = sctx.createRadialGradient(128, 128, 12, 128, 128, 124);
    sgrad.addColorStop(0, "rgba(0,0,0,0.68)");
    sgrad.addColorStop(1, "rgba(0,0,0,0)");
    sctx.fillStyle = sgrad;
    sctx.fillRect(0, 0, 256, 256);
    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    const contactShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, 3.2),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })
    );
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.y = 0.045;
    turntableGroup.add(contactShadow);

    scene.add(turntableGroup);

    // Optional AR Spatial Grid
    const gridHelper = new THREE.GridHelper(10, 20, 0x18181b, 0xd4d4d8);
    gridHelper.position.y = -1.83;
    gridHelper.visible = false;
    scene.add(gridHelper);

    P3D_STATE.renderer = renderer;
    P3D_STATE.scene = scene;
    P3D_STATE.camera = camera;
    P3D_STATE.turntableGroup = turntableGroup;
    P3D_STATE.gridHelper = gridHelper;
    P3D_STATE.envMap = envMap;
    P3D_STATE.clock = new THREE.Clock();
  }
}

function rebuildCurrent3DModel() {
  if (!P3D_STATE.scene || !P3D_STATE.product) return;
  if (P3D_STATE.productGroup) {
    P3D_STATE.scene.remove(P3D_STATE.productGroup);
  }
  const model = buildReal3DProduct(P3D_STATE.product);
  P3D_STATE.productGroup = model;
  P3D_STATE.scene.add(model);
}

function open3DPreview(productId) {
  const prod = PRODUCTS.find(p => p.id === productId);
  if (!prod) return;

  ensure3DModalDOM();
  P3D_STATE.product = prod;
  P3D_STATE.isOpen = true;
  P3D_STATE.rotY = -0.45;
  P3D_STATE.rotX = 0.16;
  P3D_STATE.targetRotY = -0.45;
  P3D_STATE.targetRotX = 0.16;
  P3D_STATE.zoom = 1.0;
  P3D_STATE.targetZoom = 1.0;
  P3D_STATE.autoRotate = true;
  P3D_STATE.exploded = false;
  P3D_STATE.explodeProgress = 0;
  P3D_STATE.arMode = false;

  document.getElementById("p3d-brand").textContent = prod.brand;
  document.getElementById("p3d-category").textContent = prod.category;
  document.getElementById("p3d-name").textContent = prod.name;

  render3DMaterialsUI();
  render3DVersionsUI();
  switch3DTab("specs");
  updateSpinButtonUI();
  document.getElementById("p3d-btn-ar").classList.remove("active");
  document.getElementById("p3d-btn-explode-2").classList.remove("active");
  document.querySelectorAll(".p3d-angle-btn").forEach((b, idx) => b.classList.toggle("active", idx === 0));

  document.getElementById("p3d-add-cart-btn").onclick = () => addToCart(prod.id);
  document.getElementById("p3d-buy-now-btn").onclick = () => {
    addToCart(prod.id);
    close3DPreview();
    toggleCart(true);
  };

  const overlay = document.getElementById("preview-3d-overlay");
  overlay.classList.add("open");
  document.body.style.overflow = "hidden";

  if (typeof THREE !== "undefined") {
    initThreeJSStage();
    if (P3D_STATE.gridHelper) P3D_STATE.gridHelper.visible = false;
    rebuildCurrent3DModel();
    start3DRenderLoop();
  }
}

function close3DPreview() {
  P3D_STATE.isOpen = false;
  if (P3D_STATE.rafId) {
    cancelAnimationFrame(P3D_STATE.rafId);
    P3D_STATE.rafId = null;
  }
  const overlay = document.getElementById("preview-3d-overlay");
  if (overlay) overlay.classList.remove("open");
  document.body.style.overflow = "";
}

function render3DMaterialsUI() {
  const mat = P3D_MATERIALS[P3D_STATE.materialIdx];
  document.getElementById("p3d-mat-name").textContent = mat.name;

  const swatchesEl = document.getElementById("p3d-swatches");
  swatchesEl.innerHTML = P3D_MATERIALS.map((m, idx) => `
    <button type="button" class="p3d-swatch ${idx === P3D_STATE.materialIdx ? 'active' : ''}"
      style="background:${m.hex};" title="${m.name}" onclick="select3DMaterial(${idx})"></button>
  `).join("");

  const matBtnsEl = document.getElementById("p3d-mat-btns");
  matBtnsEl.innerHTML = P3D_MATERIALS.slice(0, 3).map((m, idx) => `
    <button type="button" class="p3d-mini-btn ${idx === P3D_STATE.materialIdx ? 'active' : ''}"
      onclick="select3DMaterial(${idx})">${m.name}</button>
  `).join("");
}

function select3DMaterial(idx) {
  P3D_STATE.materialIdx = idx;
  render3DMaterialsUI();
  rebuildCurrent3DModel();
}

function render3DVersionsUI() {
  const prod = P3D_STATE.product;
  if (!prod) return;
  const vIdx = selectedVersions[prod.id] || 0;
  const ver = prod.versions[vIdx];

  document.getElementById("p3d-price").textContent = `NT$ ${ver.price.toLocaleString()}`;
  document.getElementById("p3d-orig").textContent = `NT$ ${ver.orig.toLocaleString()}`;

  const verContainer = document.getElementById("p3d-versions");
  verContainer.innerHTML = prod.versions.map((v, idx) => `
    <button type="button" class="p3d-ver-btn ${idx === vIdx ? 'active' : ''}"
      onclick="select3DVersion('${prod.id}', ${idx})">${v.label}</button>
  `).join("");
}

function select3DVersion(productId, idx) {
  selectVersion(productId, idx);
  render3DVersionsUI();
}

function updateSpinButtonUI() {
  const btn = document.getElementById("p3d-btn-spin");
  if (btn) btn.classList.toggle("active", P3D_STATE.autoRotate);
}

function toggle3DAutoRotate() {
  P3D_STATE.autoRotate = !P3D_STATE.autoRotate;
  updateSpinButtonUI();
}

function toggle3DARMode() {
  P3D_STATE.arMode = !P3D_STATE.arMode;
  document.getElementById("p3d-btn-ar").classList.toggle("active", P3D_STATE.arMode);
  if (P3D_STATE.gridHelper) {
    P3D_STATE.gridHelper.visible = P3D_STATE.arMode;
  }
}

function adjust3DZoom(delta) {
  P3D_STATE.targetZoom = Math.max(0.62, Math.min(1.85, P3D_STATE.targetZoom + delta));
}

function reset3DView() {
  P3D_STATE.targetRotY = -0.45;
  P3D_STATE.targetRotX = 0.16;
  P3D_STATE.targetZoom = 1.0;
  P3D_STATE.exploded = false;
  P3D_STATE.autoRotate = true;
  updateSpinButtonUI();
  document.getElementById("p3d-btn-explode-2").classList.remove("active");
  document.querySelectorAll(".p3d-angle-btn").forEach((b, idx) => b.classList.toggle("active", idx === 0));
}

function set3DAngle(angle, btn) {
  P3D_STATE.autoRotate = false;
  updateSpinButtonUI();
  document.querySelectorAll(".p3d-angle-btn").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");

  if (angle === "front") {
    P3D_STATE.targetRotY = 0;
    P3D_STATE.targetRotX = 0.08;
  } else if (angle === "side") {
    P3D_STATE.targetRotY = Math.PI / 2;
    P3D_STATE.targetRotX = 0.08;
  } else if (angle === "back") {
    P3D_STATE.targetRotY = Math.PI;
    P3D_STATE.targetRotX = 0.08;
  } else if (angle === "top") {
    P3D_STATE.targetRotY = 0;
    P3D_STATE.targetRotX = 0.92;
  }
}

function toggle3DExplode(btn) {
  P3D_STATE.exploded = !P3D_STATE.exploded;
  document.getElementById("p3d-btn-explode-2").classList.toggle("active", P3D_STATE.exploded);
  if (btn) btn.classList.toggle("active", P3D_STATE.exploded);
}

function switch3DTab(tab) {
  P3D_STATE.activeTab = tab;
  document.getElementById("p3d-tab-specs").classList.toggle("active", tab === "specs");
  document.getElementById("p3d-tab-meta").classList.toggle("active", tab === "meta");

  const prod = P3D_STATE.product;
  const contentEl = document.getElementById("p3d-tab-content");
  if (!prod || !contentEl) return;

  if (tab === "specs") {
    contentEl.innerHTML = `
      <p style="margin-bottom:6px; color:#E5E7EB;">${prod.desc}</p>
      <p><strong>優惠禮遇：</strong>${prod.promoTitle}</p>
      <p><strong>保固與服務：</strong>原廠一年保固・全館 12 期零利率・支援 WebGL 360° 實體檢視</p>
    `;
  } else {
    const slug = prod.id.replace(/[^a-zA-Z0-9]/g, "_");
    contentEl.innerHTML = `
      <div><strong>Model Asset:</strong> AeroTech_${slug}_PBR.glb</div>
      <div><strong>Shader Pipeline:</strong> Three.js ACESFilmic + PMREM Studio HDRI</div>
      <div><strong>Materials:</strong> MeshPhysicalMaterial (Metalness / Clearcoat / Roughness)</div>
      <div><strong>Interactive Features:</strong> 360° Orbit, Exploded View, Live Fan & OLED Shaders</div>
    `;
  }
}

function start3DRenderLoop() {
  if (P3D_STATE.rafId) cancelAnimationFrame(P3D_STATE.rafId);

  const canvas = document.getElementById("p3d-canvas");
  const hotspotsLayer = document.getElementById("p3d-hotspots");

  function frame() {
    if (!P3D_STATE.isOpen || !P3D_STATE.product || !P3D_STATE.renderer) return;

    const rect = canvas.parentElement.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      P3D_STATE.renderer.setSize(rect.width, rect.height, false);
      P3D_STATE.camera.aspect = rect.width / rect.height;
      P3D_STATE.camera.updateProjectionMatrix();
    }

    if (P3D_STATE.autoRotate && !P3D_STATE.dragging) {
      P3D_STATE.targetRotY += 0.0085;
    }

    // Smooth damping interpolation
    P3D_STATE.rotY += (P3D_STATE.targetRotY - P3D_STATE.rotY) * 0.12;
    P3D_STATE.rotX += (P3D_STATE.targetRotX - P3D_STATE.rotX) * 0.12;
    P3D_STATE.zoom += (P3D_STATE.targetZoom - P3D_STATE.zoom) * 0.14;

    const targetExplode = P3D_STATE.exploded ? 1.0 : 0.0;
    P3D_STATE.explodeProgress += (targetExplode - P3D_STATE.explodeProgress) * 0.12;

    if (P3D_STATE.productGroup) {
      P3D_STATE.productGroup.rotation.y = P3D_STATE.rotY;
      P3D_STATE.productGroup.rotation.x = P3D_STATE.rotX;
      // Subtle floating levitation
      const t = P3D_STATE.clock ? P3D_STATE.clock.getElapsedTime() : 0;
      P3D_STATE.productGroup.position.y = Math.sin(t * 1.8) * 0.035;
    }

    if (P3D_STATE.turntableGroup) {
      P3D_STATE.turntableGroup.rotation.y = P3D_STATE.rotY;
    }

    if (P3D_STATE.camera) {
      P3D_STATE.camera.position.z = 6.2 / P3D_STATE.zoom;
    }

    // Animate spinning fans
    P3D_STATE.animatedParts.forEach(item => {
      item.mesh.rotation[item.axis] += item.speed;
    });

    // Animate exploded view parts
    P3D_STATE.explodeParts.forEach(ep => {
      ep.mesh.position.copy(ep.basePos).addScaledVector(ep.offset, P3D_STATE.explodeProgress);
    });

    P3D_STATE.renderer.render(P3D_STATE.scene, P3D_STATE.camera);

    // Project 3D hotspots to 2D screen coordinates
    if (hotspotsLayer && P3D_STATE.productGroup && P3D_STATE.hotspots3D.length > 0) {
      P3D_STATE.productGroup.updateMatrixWorld();
      const W = rect.width;
      const H = rect.height;
      const html = P3D_STATE.hotspots3D.map(hs => {
        const worldPos = hs.pos.clone().applyMatrix4(P3D_STATE.productGroup.matrixWorld);
        const projected = worldPos.clone().project(P3D_STATE.camera);
        const sx = (projected.x * 0.5 + 0.5) * W;
        const sy = (-(projected.y * 0.5) + 0.5) * H;
        const visible = projected.z < 1 && worldPos.z > -0.85 && sx > 28 && sx < W - 28 && sy > 28 && sy < H - 28;
        return `
          <div class="p3d-hotspot" style="left:${sx.toFixed(1)}px; top:${sy.toFixed(1)}px; opacity:${visible ? 1 : 0};">
            <span class="p3d-hotspot-dot"></span>
            <span class="p3d-hotspot-label">${hs.label}</span>
          </div>
        `;
      }).join("");
      hotspotsLayer.innerHTML = html;
    }

    P3D_STATE.rafId = requestAnimationFrame(frame);
  }

  P3D_STATE.rafId = requestAnimationFrame(frame);
}
(() => {
  // 多語系字典（可依你網站其他文字繼續擴充）
  const i18nData = {
    zh: {
      marquee: "歡迎光臨 3C 旗艦館！全館滿額免運，PC、手機、優惠專區限時特賣中！",
      visitorLabel: "累計訪客數：",
      navHome: "首頁",
      nav3C: "3C 電子",
      navPC: "電腦專區",
      navPhone: "手機專區",
      navPromo: "優惠活動"
    },
    en: {
      marquee: "Welcome to our 3C Flagship Store! Free shipping on qualifying orders. Shop PC, Phone & Promo deals now!",
      visitorLabel: "Total Visitors: ",
      navHome: "Home",
      nav3C: "3C Electronics",
      navPC: "PC",
      navPhone: "Phones",
      navPromo: "Promotions"
    },
    ja: {
      marquee: "3Cフラッグシップストアへようこそ！対象注文は送料無料。PC・スマホ・セール商品を今すぐチェック！",
      visitorLabel: "累計訪問者数：",
      navHome: "ホーム",
      nav3C: "3C家電",
      navPC: "パソコン",
      navPhone: "スマートフォン",
      navPromo: "キャンペーン"
    }
  };

  function applyLanguage(lang) {
    const dict = i18nData[lang] || i18nData.zh;

    // 更新跑馬燈
    const marqueeEl = document.getElementById("marquee-text");
    if (marqueeEl) {
      marqueeEl.textContent = dict.marquee;
    }

    // 更新所有標記 data-i18n 的元素
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    // 更新 HTML lang 屬性
    document.documentElement.lang = lang === "zh" ? "zh-Hant" : lang;

    // 更新按鈕樣式
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
    });

    // 記住使用者的語系選擇
    localStorage.setItem("site_lang", lang);
  }

  function initVisitorCounter() {
    const countEl = document.getElementById("visitor-count");
    if (!countEl) return;

    const storageKey = "site_visitor_count";
    const sessionKey = "site_visited_in_session";

    // 若想從某個基數開始（例如 1000），可修改下面的預設值
    let count = parseInt(localStorage.getItem(storageKey) || "1000", 10);

    // 同一分頁工作階段內只加 1 次，避免重新整理一直暴增
    if (!sessionStorage.getItem(sessionKey)) {
      count += 1;
      localStorage.setItem(storageKey, String(count));
      sessionStorage.setItem(sessionKey, "1");
    }

    countEl.textContent = String(count).padStart(6, "0");
  }

  document.addEventListener("DOMContentLoaded", () => {
    // 綁定語系按鈕點擊事件
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLanguage(btn.getAttribute("data-lang"));
      });
    });

    // 初始化語系與訪客計數器
    const savedLang = localStorage.getItem("site_lang") || "zh";
    applyLanguage(savedLang);
    initVisitorCounter();
  });
})();
