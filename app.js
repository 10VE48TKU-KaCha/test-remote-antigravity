/* ==========================================================================
   MORI NO CHA — Vibrant Modern Responsive Japanese Tea House Logic
   Theme Switcher, Favorites Wishlist, Sort & Search, Tea Sommelier,
   Smart Cup Scaler, Timer, Cart & Scroll Spy
   ========================================================================== */

(() => {
  'use strict';

  const FREE_SHIPPING_THRESHOLD = 1200;
  const SHIPPING_FEE = 60;
  const PROMO_CODES = {
    FIRST10: { rate: 0.1, label: 'ส่วนลดสมาชิกใหม่ 10%' },
    MATCHA100: { flat: 100, minSubtotal: 1000, label: 'ส่วนลด ฿100 (ขั้นต่ำ ฿1,000)' }
  };

  const PRODUCTS = [
    {
      id: 'hikari',
      category: 'ceremonial',
      tagTone: 'jade',
      gradeLabel: 'Ceremonial · Single Cultivar',
      jpTitle: 'HIKARI · 光',
      name: 'ฮิคาริ — ซามิโดริ เกรดพิธีการสูงสุด',
      origin: 'Uji, Kyoto · First Harvest (Samidori)',
      image: 'assets/hikari-matcha.webp',
      imageAlt: 'กระป๋องมัทฉะสีเขียวเข้มรุ่นฮิคาริพร้อมผงมัทฉะสีเขียวมรกตและช้อนตักชาไม้ไผ่',
      shortDesc: 'มัทฉะสายพันธุ์เดี่ยว Samidori คลุมแสง 21 วัน อูมามิเข้มข้น เนื้อครีมมี่ หอมถั่วพิสตาชิโอ ไม่ขมฝาด',
      brewMeta: { temp: '78°C', time: '20 วิ', style: 'Usucha / Koicha' },
      notes: ['อูมามิสูง', 'พิสตาชิโอ', 'ครีมมี่', 'ชงเพียว'],
      profile: { umami: 5, sweetness: 5, body: 4, astringency: 1 },
      brewTip: 'เหมาะที่สุดสำหรับชงเพียว (Usucha 2g / น้ำ 60ml อุณหภูมิ 78°C) หรือ Koicha',
      variants: [
        { id: 'hikari-30', label: 'กระป๋อง 30g', servings: 'ชงได้ ~15 แก้ว', price: 890 },
        { id: 'hikari-50', label: 'กระป๋อง 50g', servings: 'ชงได้ ~25 แก้ว', price: 1420 }
      ]
    },
    {
      id: 'suisei',
      category: 'ceremonial',
      tagTone: 'jade',
      gradeLabel: 'Ceremonial · Everyday',
      jpTitle: 'SUISEI · 翠星',
      name: 'ซุยเซ — เกรดพิธีการ ดื่มได้ทุกวัน',
      origin: 'Uji, Kyoto · Okumidori & Yabukita',
      image: 'assets/suisei-matcha.webp',
      imageAlt: 'กระปุกชาสีครีมรุ่นซุยเซพร้อมกระชอนร่อนผงมัทฉะละเอียดบนจานหินชนวนสีดำ',
      shortDesc: 'เบลนด์ยอดอ่อนฤดูแรกที่ให้สมดุลระหว่างความสดชื่นและหวานปลายลิ้น ดื่มง่ายทั้งชงเพียวและลาเต้ไลท์',
      brewMeta: { temp: '78°C', time: '20 วิ', style: 'เพียว & ลาเต้ไลท์' },
      notes: ['หวานปลายลิ้น', 'สดชื่น', 'ดอกไม้ขาว', 'ดื่มง่าย'],
      profile: { umami: 4, sweetness: 4, body: 3, astringency: 2 },
      brewTip: 'อเนกประสงค์ที่สุด ชงเพียวก็ได้กลิ่นหอมสดชื่น หรือเติมนมโอ๊ตเย็นก็ละมุนกำลังดี',
      variants: [
        { id: 'suisei-30', label: 'กระป๋อง 30g', servings: 'ชงได้ ~15 แก้ว', price: 590 },
        { id: 'suisei-50', label: 'กระป๋อง 50g', servings: 'ชงได้ ~25 แก้ว', price: 950 }
      ]
    },
    {
      id: 'kumo',
      category: 'latte',
      tagTone: 'amber',
      gradeLabel: 'Barista · Latte Blend',
      jpTitle: 'KUMO · 雲',
      name: 'คุโมะ — เกรดบาริสต้า สำหรับมัทฉะลาเต้',
      origin: 'Uji & Wazuka, Kyoto',
      image: 'assets/kumo-latte.webp',
      imageAlt: 'แก้วมัทฉะลาเต้เย็นรุ่นคุโมะแยกชั้นสีเขียวมรกตกับนมโอ๊ตอย่างสวยงาม',
      shortDesc: 'คัดใบชาบอดี้แน่น หอมโทนถั่วคั่วและดาร์กช็อกโกแลต สีเขียวเข้มสวยเด่นชัด ไม่จมเมื่อผสมนมสดหรือนมโอ๊ต',
      brewMeta: { temp: '80°C', time: '25 วิ', style: 'Iced Latte' },
      notes: ['บอดี้แน่น', 'ถั่วคั่ว', 'ดาร์กช็อกโกแลต', 'สู้รสนม'],
      profile: { umami: 3, sweetness: 3, body: 5, astringency: 2 },
      brewTip: 'แนะนำ 3.5g ตีกับน้ำอุ่น 40ml แล้วเทราดบนน้ำแข็งและนมโอ๊ตเย็น 130ml',
      variants: [
        { id: 'kumo-50', label: 'ซองซิป 50g', servings: 'ชงได้ ~15 แก้ว', price: 450 },
        { id: 'kumo-100', label: 'กระปุก 100g', servings: 'ชงได้ ~30 แก้ว', price: 820 }
      ]
    },
    {
      id: 'kagari',
      category: 'latte',
      tagTone: 'amber',
      gradeLabel: 'Roasted · Low Caffeine',
      jpTitle: 'KAGARI · 篝',
      name: 'คางาริ — โฮจิฉะคั่วก้านชาอุจิ (Karigane)',
      origin: 'Uji, Kyoto · Slow-Roasted Stems',
      image: 'assets/hojicha-tea.webp',
      imageAlt: 'ถ้วยชาโฮจิฉะสีอำพันอุ่นๆ คู่กับกระปุกชาสีดำด้านและก้านชาคั่วบนโต๊ะหิน',
      shortDesc: 'ก้านชาคาริกาเนะคัดพิเศษคั่วไฟอ่อนจนได้กลิ่นคาราเมลและเฮเซลนัทอุ่นละมุน คาเฟอีนต่ำ ดื่มได้ทั้งร้อน เย็น และชงลาเต้ช่วงบ่าย-ค่ำ',
      brewMeta: { temp: '90°C', time: '45 วิ', style: 'ร้อน / เย็น / ลาเต้' },
      notes: ['คาราเมลคั่ว', 'เฮเซลนัท', 'คาเฟอีนต่ำ', 'ดื่มช่วงค่ำ'],
      profile: { umami: 2, sweetness: 4, body: 4, astringency: 1 },
      brewTip: 'ชงร้อนด้วยน้ำ 90°C ปริมาณ 150ml แช่ 45 วินาที หรือชงเข้มผสมนมโอ๊ตอุ่นได้หอมละมุน',
      variants: [
        { id: 'kagari-60', label: 'กระป๋อง 60g', servings: 'ชงได้ ~15 กา', price: 490 },
        { id: 'kagari-120', label: 'รีฟิล 120g', servings: 'ชงได้ ~30 กา', price: 860 }
      ]
    },
    {
      id: 'shizuku',
      category: 'loose',
      tagTone: 'teal',
      gradeLabel: 'Shade-Grown · Loose Leaf',
      jpTitle: 'SHIZUKU · 雫',
      name: 'ชิซุคุ — เกียวคุโระยอดอ่อนอุจิ (Gyokuro)',
      origin: 'Uji, Kyoto · Gokou Cultivar Loose Leaf',
      image: 'assets/gyokuro-tea.webp',
      imageAlt: 'กาน้ำชาเซรามิกคิวสุสีขาวและถ้วยชาเกียวคุโระสีเขียวมรกตใสพร้อมใบชาเข็มสีเขียวเข้ม',
      shortDesc: 'ราชาแห่งชาใบญี่ปุ่นที่คลุมแสงนานกว่า 21 วัน ให้รสอูมามิหวานชุ่มคอลุ่มลึกดุจน้ำซุปดาชิ ชงซ้ำได้ถึง 3 น้ำในกาคิวสุ',
      brewMeta: { temp: '55°C', time: '90 วิ', style: 'ชงกา Kyusu (3 น้ำ)' },
      notes: ['อูมามิลุ่มลึก', 'หวานชุ่มคอ', 'ชงกา Kyusu', 'ชงได้ 3 น้ำ'],
      profile: { umami: 5, sweetness: 5, body: 3, astringency: 1 },
      brewTip: 'ใช้น้ำอุ่นอุณหภูมิต่ำ 55°C ปริมาณ 60ml ต่อใบชา 5g แช่ 90 วินาทีในน้ำแรก',
      variants: [
        { id: 'shizuku-50', label: 'กระป๋อง 50g', servings: 'ชงได้ ~10 กา (30 น้ำ)', price: 790 },
        { id: 'shizuku-100', label: 'กระป๋อง 100g', servings: 'ชงได้ ~20 กา (60 น้ำ)', price: 1450 }
      ]
    },
    {
      id: 'ritual-set',
      category: 'teaware',
      tagTone: 'charcoal',
      gradeLabel: 'Complete Starter Kit',
      jpTitle: 'UJI RITUAL SET · 茶道具',
      name: 'ชุดชงมัทฉะครบเซ็ต 4 ชิ้น + ชาทดลอง',
      origin: 'Handcrafted Stoneware & 100-Prong Bamboo',
      image: 'assets/ritual-set.webp',
      imageAlt: 'ชุดอุปกรณ์ชงมัทฉะครบเซ็ตบนถาดไม้ฮิโนกิ มีชามเซรามิก แปรงไม้ไผ่ 100 ซี่ ที่วางแปรง และช้อนตักชา',
      shortDesc: 'ครบทุกชิ้นสำหรับเริ่มต้นชงชาที่บ้าน: ชามเซรามิกงานมือ, แปรงไม้ไผ่ 100 ซี่, ที่วางแปรง, ช้อนตักชา พร้อมแถม Suisei 15g',
      brewMeta: { temp: 'ครบ 4 ชิ้น', time: 'แถมชา 15g', style: 'Starter Kit' },
      notes: ['ครบพร้อมชง', 'แปรง 100 ซี่', 'แถมชา 15g', 'เหมาะเป็นของขวัญ'],
      profile: { umami: 4, sweetness: 4, body: 4, astringency: 1 },
      brewTip: 'แช่ปลายแปรงไม้ไผ่ในน้ำอุ่น 15 วินาทีก่อนตีชาทุกครั้ง เพื่อช่วยให้ก้านไผ่นุ่มและตีฟองเนียนขึ้น',
      variants: [
        { id: 'set-kuro', label: 'ชามดำ Kuro', servings: 'ครบ 4 ชิ้น + ชา 15g', price: 1690 },
        { id: 'set-shino', label: 'ชามครีม Shino', servings: 'ครบ 4 ชิ้น + ชา 15g', price: 1690 }
      ]
    }
  ];

  const RECIPES = {
    usucha: {
      title: 'ชงเพียวแบบบาง (Usucha · 薄茶)',
      kicker: 'WHISKING TIMER · จับเวลาตีฟอง',
      recommendedProductId: 'hikari',
      seconds: 20,
      tip: 'ขยับข้อมือเป็นตัว W หรือ M เร็วๆ บนผิวน้ำเพื่อสร้างไมโครโฟมเนียนละเอียด',
      buildSpecs: (n) => [
        { value: `${2 * n}g`, label: `ผงมัทฉะ (${2 * n} ช้อนฉะชากุ)` },
        { value: `${60 * n} ml`, label: 'น้ำกรองสะอาด' },
        { value: '78°C', label: 'อุณหภูมิน้ำ' },
        { value: '20 วินาที', label: 'เวลาตีฟอง' }
      ],
      buildSteps: (n) => [
        'อุ่นชามชะวันด้วยน้ำร้อนแล้วเททิ้ง เช็ดให้แห้งเพื่อให้ชาคงอุณหภูมิได้ดี',
        `ร่อนผงมัทฉะ ${2 * n} กรัมผ่านกระชอนตาถี่ลงในชาม เพื่อไม่ให้จับตัวเป็นก้อน`,
        `รินน้ำอุ่น 78°C ปริมาณ ${60 * n} มล. ลงไปเบาๆ (หลีกเลี่ยงน้ำเดือดเพราะจะทำให้ชาขม)`,
        'กดปุ่มจับเวลา 20 วินาที แล้วตีด้วยแปรงไม้ไผ่เป็นรูปตัว M/W เร็วๆ ก่อนผ่อนมือตีวนช้าๆ เก็บฟองละเอียด'
      ]
    },
    latte: {
      title: 'มัทฉะลาเต้เย็น (Iced Matcha Latte)',
      kicker: 'SHOT WHISK TIMER · จับเวลาตีช็อต',
      recommendedProductId: 'kumo',
      seconds: 25,
      tip: 'ตีช็อตมัทฉะให้เข้มข้นและละลายเนียนทั่วถึงก่อนเทราดบนน้ำแข็งเพื่อให้แยกชั้นสวยงาม',
      buildSpecs: (n) => [
        { value: `${+(3.5 * n).toFixed(1)}g`, label: 'ผงมัทฉะ (แนะนำ Kumo)' },
        { value: `${40 * n} ml`, label: 'น้ำอุ่น 80°C ตีช็อต' },
        { value: `${130 * n} ml`, label: 'นมโอ๊ต / นมสดเย็น' },
        { value: '25 วินาที', label: 'เวลาตีช็อต' }
      ],
      buildSteps: (n) => [
        `ร่อนผงมัทฉะ ${+(3.5 * n).toFixed(1)} กรัมลงในชาม เติมน้ำอุ่น 80°C ปริมาณ ${40 * n} มล.`,
        'ตีด้วยแปรงไม้ไผ่ 25 วินาทีจนช็อตชาละลายเนียนและมีฟองบางๆ ด้านบน',
        `ใส่น้ำแข็งเต็มแก้ว เทนมโอ๊ตหรือนมสดเย็นรวม ${130 * n} มล. (เติมไซรัปเมเปิลตามชอบ)`,
        'ค่อยๆ รินช็อตมัทฉะผ่านหลังช้อนลงบนน้ำแข็ง จะได้ชั้นสีเขียวมรกตตัดสีขาวนวลสวยงาม'
      ]
    },
    koicha: {
      title: 'ชงเข้มข้นแบบพิธีการ (Koicha · 濃茶)',
      kicker: 'KNEADING TIMER · จับเวลานวดชา',
      recommendedProductId: 'hikari',
      seconds: 30,
      tip: 'สำหรับการชง Koicha ไม่ต้องตีให้เกิดฟอง แต่ใช้การคนและนวดช้าๆ ให้เนื้อเนียนเงาเหมือนช็อกโกแลตละลาย',
      buildSpecs: (n) => [
        { value: `${4 * n}g`, label: 'ผงมัทฉะ (แนะนำ Hikari)' },
        { value: `${30 * n} ml`, label: 'น้ำอุ่น' },
        { value: '75°C', label: 'อุณหภูมิน้ำ' },
        { value: '30 วินาที', label: 'เวลานวดชา' }
      ],
      buildSteps: (n) => [
        'เลือกใช้มัทฉะเกรดพิธีการสูงสุดอย่าง Hikari เท่านั้น เพื่อให้ได้รสหวานอูมามิไม่ฝาด',
        `ร่อนผงมัทฉะ ${4 * n} กรัมลงในชามอุ่น เติมน้ำอุ่น 75°C เพียงครึ่งหนึ่ง (${15 * n} มล.) ก่อน`,
        'ใช้แปรงค่อยๆ นวดวนช้าๆ จากก้นชามให้เนื้อชาเนียนเป็นครีมข้นเงา',
        `เติมน้ำที่เหลืออีก ${15 * n} มล. แล้วคนเบาๆ ให้เข้ากัน ยกจิบทีละน้อยเพื่อสัมผัสรสอูมามิเต็มคำ`
      ]
    },
    hojicha: {
      title: 'โฮจิฉะคั่วร้อน (Uji Karigane Hojicha)',
      kicker: 'STEEPING TIMER · จับเวลาแช่ชา',
      recommendedProductId: 'kagari',
      seconds: 45,
      tip: 'ใช้น้ำร้อน 90°C เพื่อปลุกกลิ่นหอมคาราเมลและถั่วคั่วจากก้านชาคาริกาเนะอย่างเต็มที่',
      buildSpecs: (n) => [
        { value: `${4 * n}g`, label: 'ก้านชาโฮจิฉะ Kagari' },
        { value: `${150 * n} ml`, label: 'น้ำร้อนสะอาด' },
        { value: '90°C', label: 'อุณหภูมิน้ำ' },
        { value: '45 วินาที', label: 'เวลาแช่ชา' }
      ],
      buildSteps: (n) => [
        `ตักก้านชาโฮจิฉะ Kagari ปริมาณ ${4 * n} กรัมใส่กาน้ำชาที่มีตะแกรงกรอง`,
        `รินน้ำร้อน 90°C ปริมาณ ${150 * n} มล. ลงไปให้ท่วมใบชาเพื่อปลุกกลิ่นหอมคั่ว`,
        'ปิดฝากาและกดจับเวลา 45 วินาที ไม่ควรแช่นานเกินไปเพื่อคงความนุ่มละมุน',
        'รินชาออกจนหยดสุดท้ายลงถ้วยอุ่น ดื่มผ่อนคลายได้ทั้งช่วงบ่ายและก่อนนอน (ชงซ้ำน้ำสองได้อีก 20 วินาที)'
      ]
    },
    gyokuro: {
      title: 'เกียวคุโระชงกาคิวสุ (Uji Gyokuro)',
      kicker: 'INFUSION TIMER · จับเวลาชงชาใบ',
      recommendedProductId: 'shizuku',
      seconds: 90,
      tip: 'หัวใจของเกียวคุโระคือน้ำอุณหภูมิต่ำ 55°C เพื่อสกัดกรดอะมิโน L-Theanine ให้ได้รสหวานอูมามิบริสุทธิ์',
      buildSpecs: (n) => [
        { value: `${5 * n}g`, label: 'ใบชาเกียวคุโระ Shizuku' },
        { value: `${60 * n} ml`, label: 'น้ำอุ่นอุณหภูมิต่ำ' },
        { value: '55°C', label: 'อุณหภูมิน้ำ' },
        { value: '90 วินาที', label: 'เวลาแช่น้ำแรก' }
      ],
      buildSteps: (n) => [
        `พักน้ำต้มสุกในถ้วยพักน้ำจนอุณหภูมิลดลงเหลือ 55°C (ปริมาณ ${60 * n} มล.)`,
        `ใส่ใบชาเกียวคุโระ Shizuku ${5 * n} กรัมลงในกา Kyusu แล้วค่อยๆ รินน้ำอุ่นลงไป`,
        'กดจับเวลา 90 วินาที ปล่อยให้ยอดอ่อนคลี่ใบออกอย่างช้าๆ โดยไม่ต้องเขย่ากา',
        'รินแบ่งสลับทีละน้อยจนหยดสุดท้าย (Golden Drop) และสามารถชงซ้ำน้ำที่ 2–3 ด้วยน้ำ 65°C นาน 30 วินาที'
      ]
    }
  };

  // Application State
  const state = {
    theme: 'light',
    filter: 'all',
    sortBy: 'featured',
    searchQuery: '',
    favorites: [],
    selectedVariants: {
      hikari: 'hikari-30',
      suisei: 'suisei-30',
      kumo: 'kumo-50',
      kagari: 'kagari-60',
      shizuku: 'shizuku-50',
      'ritual-set': 'set-kuro'
    },
    finder: {
      style: 'pure',
      flavor: 'umami'
    },
    recipe: 'usucha',
    servings: 1,
    timer: {
      total: 20,
      remaining: 20,
      running: false,
      intervalId: null
    },
    cart: [],
    promoCode: '',
    promoFeedback: { text: '', ok: false },
    drawerMode: 'cart',
    lastOrder: null
  };

  function loadPersistedState() {
    try {
      const rawCart = window.localStorage.getItem('mnc_cart_v2');
      if (rawCart) {
        const parsed = JSON.parse(rawCart);
        if (Array.isArray(parsed)) state.cart = parsed;
      }
      const rawFavs = window.localStorage.getItem('mnc_favs_v1');
      if (rawFavs) {
        const parsed = JSON.parse(rawFavs);
        if (Array.isArray(parsed)) state.favorites = parsed;
      }
      const savedTheme = window.localStorage.getItem('mnc_theme_v1');
      if (savedTheme === 'dark' || savedTheme === 'light') {
        state.theme = savedTheme;
      }
    } catch (_) {
      // Ignore storage access errors
    }
    document.documentElement.setAttribute('data-theme', state.theme);
  }

  function saveCart() {
    try {
      window.localStorage.setItem('mnc_cart_v2', JSON.stringify(state.cart));
    } catch (_) {}
  }

  function saveFavorites() {
    try {
      window.localStorage.setItem('mnc_favs_v1', JSON.stringify(state.favorites));
    } catch (_) {}
  }

  function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', state.theme);
    try {
      window.localStorage.setItem('mnc_theme_v1', state.theme);
    } catch (_) {}
    showToast(state.theme === 'dark' ? 'เปลี่ยนเป็นโหมดบาร์ชาเข้ม (Evening Tea Lounge)' : 'เปลี่ยนเป็นโหมดสว่างสดใส (Daytime Tea Room)');
  }

  function formatTHB(amount) {
    return '฿' + Math.round(amount).toLocaleString('th-TH');
  }

  function getProductById(id) {
    return PRODUCTS.find((p) => p.id === id);
  }

  function getVariant(product, variantId) {
    return product.variants.find((v) => v.id === variantId) || product.variants[0];
  }

  let toastTimeout = null;
  function showToast(message) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('is-visible');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      el.classList.remove('is-visible');
    }, 2600);
  }

  function updateFavoritesUI() {
    const favBtn = document.getElementById('header-fav-btn');
    const favCount = document.getElementById('header-fav-count');
    if (favCount) favCount.textContent = String(state.favorites.length);
    if (favBtn) favBtn.classList.toggle('has-items', state.favorites.length > 0);
  }

  function toggleFavorite(productId) {
    const product = getProductById(productId);
    if (!product) return;
    const idx = state.favorites.indexOf(productId);
    if (idx >= 0) {
      state.favorites.splice(idx, 1);
      showToast(`นำ "${product.jpTitle.split('·')[0].trim()}" ออกจากรายการที่ถูกใจแล้ว`);
    } else {
      state.favorites.push(productId);
      showToast(`บันทึก "${product.jpTitle.split('·')[0].trim()}" ไว้ในรายการที่ถูกใจแล้ว ♥`);
    }
    saveFavorites();
    updateFavoritesUI();
    renderProducts();
  }

  function setCategoryFilter(filterName) {
    state.filter = filterName;
    document.querySelectorAll('.filter-bar [data-filter]').forEach((b) => {
      const active = b.dataset.filter === filterName;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });
    renderProducts();
  }

  // =========================================================================
  // 1. Render Product Catalog (Category + Favorites + Search + Sort)
  // =========================================================================
  function renderProducts() {
    const grid = document.getElementById('product-grid');
    const countEl = document.getElementById('collection-count');
    if (!grid) return;

    const query = state.searchQuery.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      const matchesCat =
        state.filter === 'all'
          ? true
          : state.filter === 'favorites'
          ? state.favorites.includes(p.id)
          : p.category === state.filter;
      if (!matchesCat) return false;
      if (!query) return true;
      const haystack = [p.name, p.jpTitle, p.origin, p.shortDesc, p.gradeLabel, ...p.notes]
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    });

    if (state.sortBy === 'price-asc') {
      list = [...list].sort(
        (a, b) =>
          getVariant(a, state.selectedVariants[a.id]).price -
          getVariant(b, state.selectedVariants[b.id]).price
      );
    } else if (state.sortBy === 'price-desc') {
      list = [...list].sort(
        (a, b) =>
          getVariant(b, state.selectedVariants[b.id]).price -
          getVariant(a, state.selectedVariants[a.id]).price
      );
    } else if (state.sortBy === 'umami-desc') {
      list = [...list].sort((a, b) => b.profile.umami - a.profile.umami);
    }

    if (countEl) {
      countEl.textContent = `แสดง ${list.length} จาก ${PRODUCTS.length} รายการ`;
    }

    if (list.length === 0) {
      const emptyMsg =
        state.filter === 'favorites'
          ? 'ยังไม่มีชาในรายการที่ถูกใจ กดไอคอนหัวใจบนการ์ดชาเพื่อบันทึกได้เลยครับ'
          : `ไม่พบชาที่ตรงกับคำค้นหา “${state.searchQuery.replace(/</g, '&lt;')}”`;
      grid.innerHTML = `
        <div class="product-empty">
          <p style="margin: 0 0 0.85rem;">${emptyMsg}</p>
          <button type="button" class="btn btn--secondary btn--sm" id="reset-search-btn">แสดงชาทั้งหมด</button>
        </div>
      `;
      return;
    }

    grid.innerHTML = list
      .map((product) => {
        const activeVariant = getVariant(product, state.selectedVariants[product.id]);
        const isLiked = state.favorites.includes(product.id);
        const variantButtons = product.variants
          .map(
            (v) => `
              <button
                type="button"
                class="variant-btn ${v.id === activeVariant.id ? 'is-selected' : ''}"
                data-action="select-variant"
                data-product="${product.id}"
                data-variant="${v.id}"
              >${v.label}</button>
            `
          )
          .join('');

        const noteChips = product.notes
          .map((n) => `<span class="note-chip">${n}</span>`)
          .join('');

        return `
          <article class="product-card" data-product-card="${product.id}">
            <div class="product-media">
              <img src="${product.image}" alt="${product.imageAlt}" width="840" height="630" loading="lazy" />
              <span class="product-grade-tag tag--${product.tagTone}">${product.gradeLabel}</span>
              <button
                type="button"
                class="card-fav-btn ${isLiked ? 'is-liked' : ''}"
                data-action="toggle-favorite"
                data-product="${product.id}"
                aria-label="${isLiked ? 'นำออกจากรายการถูกใจ' : 'บันทึกเป็นชาที่ถูกใจ'}"
                aria-pressed="${isLiked}"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </button>
            </div>
            <div class="product-body">
              <div class="product-head">
                <div>
                  <span class="product-jp">${product.jpTitle}</span>
                  <h3 class="product-name">${product.name}</h3>
                </div>
                <div class="product-price-wrap">
                  <span class="product-price">${formatTHB(activeVariant.price)}</span>
                  <span class="product-servings">${activeVariant.servings}</span>
                </div>
              </div>

              <div class="product-brew-meta">
                <span>อุณหภูมิ <strong>${product.brewMeta.temp}</strong></span>
                <span>เวลา <strong>${product.brewMeta.time}</strong></span>
                <span>อูมามิ <strong>${product.profile.umami}/5</strong></span>
              </div>

              <p class="product-desc">${product.shortDesc}</p>

              <div class="product-notes">${noteChips}</div>

              <div class="variant-group">
                <span class="variant-label">เลือกขนาด / แบบ:</span>
                <div class="variant-options">${variantButtons}</div>
              </div>

              <div class="product-footer">
                <button
                  type="button"
                  class="btn btn--primary btn--sm"
                  data-action="add-to-cart"
                  data-product="${product.id}"
                  data-variant="${activeVariant.id}"
                >เพิ่มลงตะกร้า · ${formatTHB(activeVariant.price)}</button>
                <button
                  type="button"
                  class="btn btn--secondary btn--sm"
                  data-action="open-modal"
                  data-product="${product.id}"
                >โปรไฟล์ชา</button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  // =========================================================================
  // 2. Tea Sommelier Finder Recommendation
  // =========================================================================
  function computeRecommendation() {
    const { style, flavor } = state.finder;
    if (style === 'starter') {
      return {
        productId: 'ritual-set',
        variantId: 'set-kuro',
        reason: 'เริ่มต้นง่ายที่สุดในกล่องเดียว ได้ครบทั้งชามเซรามิก แปรงไม้ไผ่ 100 ซี่ และมัทฉะเกรดพิธีการ Suisei ให้ลองชงได้ทันที'
      };
    }
    if (style === 'loose') {
      if (flavor === 'bold') {
        return {
          productId: 'kagari',
          variantId: 'kagari-60',
          reason: 'Kagari โฮจิฉะคั่วก้านชาอุจิ หอมคาราเมลและเฮเซลนัทอุ่นละมุน คาเฟอีนต่ำ ดื่มผ่อนคลายได้แม้ช่วงเย็น'
        };
      }
      return {
        productId: 'shizuku',
        variantId: 'shizuku-50',
        reason: 'Shizuku เกียวคุโระยอดอ่อนคลุมแสง มอบรสอูมามิหวานชุ่มคอ ชงผ่านกาคิวสุด้วยน้ำ 55°C ได้ถึง 3 น้ำ'
      };
    }
    if (style === 'latte') {
      if (flavor === 'bold') {
        return {
          productId: 'kumo',
          variantId: 'kumo-50',
          reason: 'Kumo ถูกเบลนด์ให้บอดี้แน่น หอมโทนถั่วคั่วและดาร์กช็อกโกแลต รสชาชัดเต็มคำเมื่อผสมกับนมโอ๊ตหรือนมวัวเย็น'
        };
      }
      return {
        productId: 'suisei',
        variantId: 'suisei-30',
        reason: 'Suisei ให้รสหวานละมุนและสีเขียวสด ชงเป็นมัทฉะลาเต้โทนไลท์นุ่มนวล และยังชงเพียวในวันที่อยากดื่มชาใสได้ด้วย'
      };
    }
    if (flavor === 'umami') {
      return {
        productId: 'hikari',
        variantId: 'hikari-30',
        reason: 'Hikari สายพันธุ์เดี่ยว Samidori มอบอูมามิเข้มข้น นุ่มครีมมี่ และกลิ่นพิสตาชิโอชัด เหมาะที่สุดสำหรับการชงเพียว Usucha'
      };
    }
    if (flavor === 'bold') {
      return {
        productId: 'kumo',
        variantId: 'kumo-50',
        reason: 'หากชอบชงเพียวแบบเข้มข้นมีบอดี้ชัดและติดโทนคั่วหอมแบบญี่ปุ่นดั้งเดิม Kumo จะตอบโจทย์ความเข้มได้ดีครับ'
      };
    }
    return {
      productId: 'suisei',
      variantId: 'suisei-30',
      reason: 'Suisei ให้บาลานซ์ที่ดื่มง่ายที่สุด หอมสดชื่น หวานปลายลิ้น เหมาะเป็นมัทฉะชงเพียวแก้วประจำทุกเช้า'
    };
  }

  function renderProfileBar(label, value) {
    return `
      <div class="bar-row">
        <span>${label}</span>
        <div class="bar-track"><div class="bar-fill" style="width: ${value * 20}%;"></div></div>
        <span style="text-align: right; color: var(--mnc-ink-muted);">${value}/5</span>
      </div>
    `;
  }

  function renderFinderResult() {
    const container = document.getElementById('finder-result');
    if (!container) return;

    const rec = computeRecommendation();
    const product = getProductById(rec.productId);
    const variant = getVariant(product, rec.variantId);

    container.innerHTML = `
      <span class="finder-result-kicker">แนะนำสำหรับคุณ · SOMMELIER PICK</span>
      <div class="finder-result-head">
        <img class="finder-result-thumb" src="${product.image}" alt="${product.imageAlt}" width="68" height="68" />
        <div>
          <h3 class="finder-result-title">${product.name}</h3>
          <span class="finder-result-price">${variant.label} · ${formatTHB(variant.price)}</span>
        </div>
      </div>
      <p class="finder-result-reason">${rec.reason}</p>
      <div class="finder-mini-bars">
        ${renderProfileBar('ความอูมามิ', product.profile.umami)}
        ${renderProfileBar('ความหวาน', product.profile.sweetness)}
        ${renderProfileBar('ความเข้มบอดี้', product.profile.body)}
      </div>
      <div class="finder-actions">
        <button
          type="button"
          class="btn btn--primary btn--sm"
          style="flex: 1;"
          id="finder-add-btn"
          data-action="add-to-cart"
          data-product="${product.id}"
          data-variant="${variant.id}"
        >เพิ่ม ${product.jpTitle.split('·')[0].trim()} ลงตะกร้า</button>
        <button
          type="button"
          class="btn btn--secondary btn--sm"
          data-action="open-modal"
          data-product="${product.id}"
        >ดูรายละเอียด</button>
      </div>
    `;
  }

  // =========================================================================
  // 3. Brewing Ritual Studio, Cup Scaler & Live Timer
  // =========================================================================
  const RING_CIRCUMFERENCE = 2 * Math.PI * 75;

  function stopTimer() {
    if (state.timer.intervalId) {
      clearInterval(state.timer.intervalId);
      state.timer.intervalId = null;
    }
    state.timer.running = false;
  }

  function updateTimerUI() {
    const display = document.getElementById('timer-display');
    const status = document.getElementById('timer-status');
    const ring = document.getElementById('timer-progress-ring');
    const startBtn = document.getElementById('timer-start-btn');
    if (!display || !ring || !startBtn || !status) return;

    display.textContent = `${state.timer.remaining}s`;
    const ratio = state.timer.total > 0 ? (state.timer.total - state.timer.remaining) / state.timer.total : 0;
    ring.style.strokeDasharray = `${RING_CIRCUMFERENCE}`;
    ring.style.strokeDashoffset = `${RING_CIRCUMFERENCE * ratio}`;

    if (state.timer.remaining === 0) {
      status.textContent = 'ครบเวลาแล้ว พร้อมเสิร์ฟ!';
      startBtn.textContent = 'จับเวลาอีกครั้ง';
    } else if (state.timer.running) {
      status.textContent = 'กำลังจับเวลา...';
      startBtn.textContent = 'หยุดชั่วคราว';
    } else if (state.timer.remaining < state.timer.total) {
      status.textContent = 'พักชั่วคราว';
      startBtn.textContent = 'ทำต่อ';
    } else {
      status.textContent = 'พร้อมจับเวลา';
      startBtn.textContent = 'เริ่มจับเวลา';
    }
  }

  function renderRecipe(resetCountdown = true) {
    const card = document.getElementById('ritual-recipe-card');
    const tipEl = document.getElementById('timer-tip');
    const kickerEl = document.getElementById('timer-kicker');
    if (!card) return;

    const recipe = RECIPES[state.recipe];
    const recProduct = getProductById(recipe.recommendedProductId);
    const recVariant = recProduct ? getVariant(recProduct, state.selectedVariants[recProduct.id]) : null;
    const specs = recipe.buildSpecs(state.servings);
    const steps = recipe.buildSteps(state.servings);

    const specsHtml = specs
      .map(
        (s) => `
          <div class="spec-cell">
            <span class="spec-value">${s.value}</span>
            <span class="spec-label">${s.label}</span>
          </div>
        `
      )
      .join('');

    const stepsHtml = steps
      .map(
        (step, i) => `
          <li>
            <span class="step-badge">${i + 1}</span>
            <span>${step}</span>
          </li>
        `
      )
      .join('');

    const recBarHtml =
      recProduct && recVariant
        ? `
          <div class="ritual-recommend-bar">
            <span>ชาแนะนำสำหรับสูตรนี้: <strong>${recProduct.jpTitle.split('·')[0].trim()} (${recVariant.label})</strong> · ${formatTHB(recVariant.price)}</span>
            <button
              type="button"
              class="btn btn--primary btn--sm"
              data-action="add-to-cart"
              data-product="${recProduct.id}"
              data-variant="${recVariant.id}"
            >เพิ่มลงตะกร้า</button>
          </div>
        `
        : '';

    card.innerHTML = `
      <h3 class="product-name" style="margin-bottom: 1.15rem;">${recipe.title} · ${state.servings} แก้ว</h3>
      <div class="ritual-specs">${specsHtml}</div>
      <ol class="ritual-steps">${stepsHtml}</ol>
      ${recBarHtml}
    `;

    if (tipEl) tipEl.textContent = recipe.tip;
    if (kickerEl) kickerEl.textContent = recipe.kicker;

    if (resetCountdown) {
      stopTimer();
      state.timer.total = recipe.seconds;
      state.timer.remaining = recipe.seconds;
      updateTimerUI();
    }
  }

  function toggleTimer() {
    if (state.timer.running) {
      stopTimer();
      updateTimerUI();
      return;
    }

    if (state.timer.remaining === 0) {
      state.timer.remaining = state.timer.total;
    }

    state.timer.running = true;
    updateTimerUI();

    state.timer.intervalId = setInterval(() => {
      state.timer.remaining = Math.max(0, state.timer.remaining - 1);
      if (state.timer.remaining === 0) {
        stopTimer();
        showToast('ครบเวลาชงชาแล้ว! พร้อมยกเสิร์ฟครับ');
      }
      updateTimerUI();
    }, 1000);
  }

  function resetTimer() {
    stopTimer();
    state.timer.remaining = state.timer.total;
    updateTimerUI();
  }

  // =========================================================================
  // 4. Shopping Cart & Checkout Drawer
  // =========================================================================
  function getCartTotals() {
    const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;

    let discount = 0;
    const promo = PROMO_CODES[state.promoCode];
    if (promo && subtotal > 0) {
      if (promo.rate) {
        discount = Math.round(subtotal * promo.rate);
      } else if (promo.flat && subtotal >= (promo.minSubtotal || 0)) {
        discount = promo.flat;
      }
    }

    const total = Math.max(0, subtotal - discount + shipping);
    const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
    return { subtotal, shipping, discount, total, totalQty };
  }

  function addToCart(productId, variantId) {
    const product = getProductById(productId);
    if (!product) return;
    const variant = getVariant(product, variantId);

    const existing = state.cart.find((item) => item.variantId === variant.id);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({
        productId: product.id,
        variantId: variant.id,
        name: product.name,
        variantLabel: variant.label,
        price: variant.price,
        image: product.image,
        qty: 1
      });
    }

    state.drawerMode = 'cart';
    saveCart();
    renderCart();
    showToast(`เพิ่ม "${product.name} (${variant.label})" ลงตะกร้าแล้ว`);
  }

  function updateItemQty(variantId, delta) {
    const idx = state.cart.findIndex((item) => item.variantId === variantId);
    if (idx === -1) return;
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) {
      state.cart.splice(idx, 1);
    }
    saveCart();
    renderCart();
  }

  function removeItem(variantId) {
    state.cart = state.cart.filter((item) => item.variantId !== variantId);
    saveCart();
    renderCart();
  }

  function applyPromoCode(rawCode) {
    const code = rawCode.trim().toUpperCase();
    if (!code) {
      state.promoCode = '';
      state.promoFeedback = { text: '', ok: false };
      renderCart();
      return;
    }

    const promo = PROMO_CODES[code];
    const { subtotal } = getCartTotals();

    if (!promo) {
      state.promoCode = '';
      state.promoFeedback = { text: 'ไม่พบโค้ดส่วนลดนี้ (ลองใช้ FIRST10)', ok: false };
    } else if (promo.minSubtotal && subtotal < promo.minSubtotal) {
      state.promoCode = '';
      state.promoFeedback = { text: `โค้ด ${code} ใช้ได้เมื่อสั่งซื้อครบ ${formatTHB(promo.minSubtotal)}`, ok: false };
    } else {
      state.promoCode = code;
      state.promoFeedback = { text: `ใช้โค้ด ${code} สำเร็จ: ${promo.label}`, ok: true };
    }
    renderCart();
  }

  function renderCart() {
    const headerBadge = document.getElementById('header-cart-count');
    const headerLabel = document.getElementById('header-cart-label');
    const mobileBadge = document.getElementById('mobile-cart-count');
    const shippingBar = document.getElementById('shipping-bar');
    const body = document.getElementById('drawer-body');
    const footer = document.getElementById('drawer-footer');
    const title = document.getElementById('drawer-heading');

    const { subtotal, shipping, discount, total, totalQty } = getCartTotals();

    if (headerBadge) headerBadge.textContent = String(totalQty);
    if (mobileBadge) mobileBadge.textContent = String(totalQty);
    if (headerLabel) headerLabel.textContent = subtotal > 0 ? formatTHB(subtotal) : 'ตะกร้า';

    if (!shippingBar || !body || !footer || !title) return;

    if (state.drawerMode === 'receipt') {
      shippingBar.style.display = 'none';
    } else {
      shippingBar.style.display = 'block';
      const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
      const pct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
      shippingBar.innerHTML = `
        <div>${
          remaining === 0 && subtotal > 0
            ? 'ยินดีด้วย! ออเดอร์นี้ได้รับสิทธิ์ <strong>ส่งฟรีทั่วไทย</strong>'
            : `สั่งซื้อเพิ่มอีก <strong>${formatTHB(remaining)}</strong> เพื่อรับสิทธิ์ส่งฟรีทั่วไทย`
        }</div>
        <div class="shipping-progress">
          <div class="shipping-progress-fill" style="width: ${pct}%;"></div>
        </div>
      `;
    }

    if (state.drawerMode === 'receipt' && state.lastOrder) {
      const esc = (str) =>
        String(str)
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;');
      title.textContent = 'ยืนยันคำสั่งซื้อเรียบร้อย';
      body.innerHTML = `
        <div class="order-receipt">
          <div class="receipt-check" aria-hidden="true">✓</div>
          <h3 class="product-name" style="margin-bottom: 0.25rem;">ขอบคุณคุณ ${esc(state.lastOrder.customerName)}</h3>
          <span class="receipt-id">${esc(state.lastOrder.orderId)}</span>
          <p style="font-size: 0.9rem; color: var(--mnc-ink-soft); margin: 0;">
            ยอดชำระสุทธิ <strong>${formatTHB(state.lastOrder.total)}</strong><br />
            วิธีชำระเงิน: ${esc(state.lastOrder.paymentLabel)}<br />
            จัดส่งไปที่: ${esc(state.lastOrder.address)}
          </p>
          <p class="receipt-demo-note">
            * หน้านี้เป็นระบบจำลองการสั่งซื้อสำหรับต้นแบบเว็บไซต์ (ไม่มีการตัดเงินจริง)
          </p>
          <button type="button" class="btn btn--primary btn--full" id="receipt-done-btn">เลือกชมชาต่อ</button>
        </div>
      `;
      footer.innerHTML = '';
      footer.style.display = 'none';
      return;
    }

    footer.style.display = 'block';

    if (state.drawerMode === 'checkout') {
      title.textContent = 'กรอกข้อมูลจัดส่ง';
      body.innerHTML = `
        <form class="checkout-form" id="checkout-form">
          <div class="form-group">
            <label for="cust-name">ชื่อ-นามสกุลผู้รับ *</label>
            <input class="input-field" id="cust-name" name="name" type="text" required placeholder="เช่น ณัฐชา ใจดี" />
          </div>
          <div class="form-group">
            <label for="cust-phone">เบอร์โทรศัพท์ *</label>
            <input class="input-field" id="cust-phone" name="phone" type="tel" required placeholder="08X-XXX-XXXX" />
          </div>
          <div class="form-group">
            <label for="cust-address">ที่อยู่จัดส่ง *</label>
            <textarea class="input-field" id="cust-address" name="address" rows="3" required placeholder="บ้านเลขที่ ถนน แขวง/ตำบล เขต/อำเภอ จังหวัด รหัสไปรษณีย์"></textarea>
          </div>
          <div class="form-group">
            <label>ช่องทางการชำระเงิน</label>
            <div class="payment-options">
              <label class="payment-option">
                <input type="radio" name="payment" value="PromptPay QR" checked />
                <span>พร้อมเพย์ (PromptPay QR)</span>
              </label>
              <label class="payment-option">
                <input type="radio" name="payment" value="โอนผ่านธนาคาร" />
                <span>โอนเงินผ่านธนาคาร</span>
              </label>
              <label class="payment-option">
                <input type="radio" name="payment" value="เก็บเงินปลายทาง (COD)" />
                <span>เก็บเงินปลายทาง (COD)</span>
              </label>
            </div>
          </div>
        </form>
      `;

      footer.innerHTML = `
        <div class="summary-rows">
          <div class="summary-row summary-row--total">
            <span>ยอดชำระสุทธิ (${totalQty} ชิ้น)</span>
            <span>${formatTHB(total)}</span>
          </div>
        </div>
        <div style="display: flex; gap: 0.65rem;">
          <button type="button" class="btn btn--secondary" id="checkout-back-btn">ย้อนกลับ</button>
          <button type="submit" form="checkout-form" class="btn btn--primary" style="flex: 1;" id="checkout-submit-btn">ยืนยันคำสั่งซื้อ</button>
        </div>
      `;
      return;
    }

    title.textContent = `ตะกร้าสินค้า (${totalQty})`;

    if (state.cart.length === 0) {
      body.innerHTML = `
        <div class="cart-empty">
          <p>ยังไม่มีสินค้าในตะกร้าของคุณ</p>
          <button type="button" class="btn btn--primary btn--sm" id="empty-browse-btn">สำรวจคลังชาเลย</button>
        </div>
      `;
      footer.style.display = 'none';
      return;
    }

    const itemsHtml = state.cart
      .map(
        (item) => `
          <div class="cart-item">
            <img class="cart-item-img" src="${item.image}" alt="${item.name}" width="68" height="68" />
            <div class="cart-item-info">
              <div class="cart-item-top">
                <div>
                  <div class="cart-item-title">${item.name}</div>
                  <div class="cart-item-variant">${item.variantLabel}</div>
                </div>
                <button type="button" class="cart-remove" data-action="remove-item" data-variant="${item.variantId}">ลบ</button>
              </div>
              <div class="cart-item-bottom">
                <div class="qty-control">
                  <button type="button" class="qty-btn" data-action="qty-dec" data-variant="${item.variantId}" aria-label="ลดจำนวน">−</button>
                  <span class="qty-val">${item.qty}</span>
                  <button type="button" class="qty-btn" data-action="qty-inc" data-variant="${item.variantId}" aria-label="เพิ่มจำนวน">+</button>
                </div>
                <span class="cart-item-price">${formatTHB(item.price * item.qty)}</span>
              </div>
            </div>
          </div>
        `
      )
      .join('');

    body.innerHTML = `
      <div class="cart-items">${itemsHtml}</div>
      <div class="promo-row">
        <input class="input-field" id="promo-input" type="text" placeholder="โค้ดส่วนลด (เช่น FIRST10)" value="${state.promoCode}" aria-label="กรอกโค้ดส่วนลด" />
        <button type="button" class="btn btn--secondary btn--sm" id="promo-apply-btn">ใช้โค้ด</button>
      </div>
      <div class="promo-msg ${state.promoFeedback.ok ? 'is-ok' : 'is-err'}">${state.promoFeedback.text}</div>
    `;

    footer.innerHTML = `
      <div class="summary-rows">
        <div class="summary-row">
          <span>ยอดรวมสินค้า</span>
          <span>${formatTHB(subtotal)}</span>
        </div>
        ${
          discount > 0
            ? `<div class="summary-row" style="color: var(--mnc-success);">
                <span>ส่วนลด (${state.promoCode})</span>
                <span>−${formatTHB(discount)}</span>
              </div>`
            : ''
        }
        <div class="summary-row">
          <span>ค่าจัดส่ง</span>
          <span>${shipping === 0 ? 'ฟรี' : formatTHB(shipping)}</span>
        </div>
        <div class="summary-row summary-row--total">
          <span>ยอดรวมสุทธิ</span>
          <span>${formatTHB(total)}</span>
        </div>
      </div>
      <button type="button" class="btn btn--primary btn--full" id="proceed-checkout-btn">ดำเนินการสั่งซื้อ</button>
    `;
  }

  // =========================================================================
  // 5. Drawer & Product Detail Modal Open/Close
  // =========================================================================
  function openCartDrawer() {
    closeProductModal();
    state.drawerMode = state.drawerMode === 'receipt' ? 'cart' : state.drawerMode;
    renderCart();
    document.getElementById('cart-drawer')?.classList.add('is-open');
    document.getElementById('cart-drawer')?.setAttribute('aria-hidden', 'false');
    document.getElementById('backdrop')?.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeCartDrawer() {
    document.getElementById('cart-drawer')?.classList.remove('is-open');
    document.getElementById('cart-drawer')?.setAttribute('aria-hidden', 'true');
    if (!document.getElementById('product-modal')?.classList.contains('is-open')) {
      document.getElementById('backdrop')?.classList.remove('is-open');
      document.body.style.overflow = '';
    }
  }

  function openProductModal(productId) {
    const product = getProductById(productId);
    const modal = document.getElementById('product-modal');
    const panel = document.getElementById('product-modal-panel');
    if (!product || !modal || !panel) return;

    const activeVariant = getVariant(product, state.selectedVariants[product.id]);

    panel.innerHTML = `
      <div class="modal-grid">
        <img class="modal-img" src="${product.image}" alt="${product.imageAlt}" />
        <div class="modal-content">
          <div class="modal-top">
            <div>
              <span class="product-jp">${product.jpTitle}</span>
              <h3 class="product-name" id="modal-title">${product.name}</h3>
            </div>
            <button type="button" class="icon-close" id="modal-close-btn" aria-label="ปิดหน้าต่างรายละเอียด">×</button>
          </div>

          <div style="font-size: 0.84rem; color: var(--mnc-ink-muted);">${product.origin}</div>
          <p class="product-desc">${product.shortDesc}</p>

          <div class="profile-bars">
            ${renderProfileBar('ความอูมามิ', product.profile.umami)}
            ${renderProfileBar('ความหวานละมุน', product.profile.sweetness)}
            ${renderProfileBar('บอดี้เข้มข้น', product.profile.body)}
            ${renderProfileBar('ความฝาด', product.profile.astringency)}
          </div>

          <p style="font-size: 0.88rem; color: var(--mnc-ink-soft); margin: 0;">
            <strong>คำแนะนำการชง:</strong> ${product.brewTip}
          </p>

          <button
            type="button"
            class="btn btn--primary btn--full"
            data-action="modal-add-to-cart"
            data-product="${product.id}"
            data-variant="${activeVariant.id}"
          >เพิ่มลงตะกร้า (${activeVariant.label}) · ${formatTHB(activeVariant.price)}</button>
        </div>
      </div>
    `;

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.getElementById('backdrop')?.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeProductModal() {
    const modal = document.getElementById('product-modal');
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    if (!document.getElementById('cart-drawer')?.classList.contains('is-open')) {
      document.getElementById('backdrop')?.classList.remove('is-open');
      document.body.style.overflow = '';
    }
  }

  // =========================================================================
  // 6. Scroll Progress, Back-to-Top & Scroll-Spy Active Navigation
  // =========================================================================
  function initScrollTracking() {
    const header = document.getElementById('site-header');
    const progressEl = document.getElementById('scroll-progress');
    const backToTop = document.getElementById('back-to-top');
    const sections = ['top', 'collection', 'tasting', 'origin', 'ritual', 'reviews']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const updateOnScroll = () => {
      const y = window.scrollY;
      if (header) header.classList.toggle('is-scrolled', y > 12);
      if (backToTop) backToTop.classList.toggle('is-visible', y > 420);

      if (progressEl) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0;
        progressEl.style.width = `${pct}%`;
      }

      let activeId = 'top';
      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= 160) activeId = sec.id;
      }

      document.querySelectorAll('[data-nav-section]').forEach((link) => {
        link.classList.toggle('is-active', link.dataset.navSection === activeId);
      });
    };

    window.addEventListener('scroll', updateOnScroll, { passive: true });
    updateOnScroll();
  }

  // =========================================================================
  // 7. Event Binding & Initialization
  // =========================================================================
  function initEvents() {
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileNav = document.getElementById('mobile-nav');
    if (menuBtn && mobileNav) {
      menuBtn.addEventListener('click', () => {
        const open = mobileNav.classList.toggle('is-open');
        menuBtn.setAttribute('aria-expanded', String(open));
      });
      mobileNav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          mobileNav.classList.remove('is-open');
          menuBtn.setAttribute('aria-expanded', 'false');
        });
      });
    }

    // Header Accessories
    document.getElementById('theme-toggle-btn')?.addEventListener('click', toggleTheme);

    document.getElementById('header-search-btn')?.addEventListener('click', () => {
      document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => document.getElementById('tea-search-input')?.focus(), 380);
    });

    document.getElementById('header-fav-btn')?.addEventListener('click', () => {
      setCategoryFilter('favorites');
      document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
    });

    document.getElementById('back-to-top')?.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Hero Quick Mood Pills
    document.querySelectorAll('[data-mood-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setCategoryFilter(btn.dataset.moodFilter);
        document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
      });
    });

    // Search & Sort
    const searchInput = document.getElementById('tea-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        state.searchQuery = e.target.value;
        renderProducts();
      });
    }

    const sortSelect = document.getElementById('tea-sort-select');
    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        state.sortBy = e.target.value;
        renderProducts();
      });
    }

    // Category filter tabs
    document.querySelectorAll('.filter-bar [data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => setCategoryFilter(btn.dataset.filter));
    });

    // Finder choice buttons
    document.getElementById('finder-style-choices')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-style]');
      if (!btn) return;
      state.finder.style = btn.dataset.style;
      document.querySelectorAll('#finder-style-choices .choice-pill').forEach((b) => {
        b.classList.toggle('is-active', b === btn);
      });
      renderFinderResult();
    });

    document.getElementById('finder-flavor-choices')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-flavor]');
      if (!btn) return;
      state.finder.flavor = btn.dataset.flavor;
      document.querySelectorAll('#finder-flavor-choices .choice-pill').forEach((b) => {
        b.classList.toggle('is-active', b === btn);
      });
      renderFinderResult();
    });

    // Servings scaler pills
    document.getElementById('servings-pills')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-servings]');
      if (!btn) return;
      state.servings = Number(btn.dataset.servings) || 1;
      document.querySelectorAll('#servings-pills .serving-pill').forEach((b) => {
        b.classList.toggle('is-active', b === btn);
      });
      renderRecipe(false);
    });

    // Ritual recipe tabs
    document.querySelectorAll('.ritual-tabs [data-recipe]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.recipe = btn.dataset.recipe;
        document.querySelectorAll('.ritual-tabs [data-recipe]').forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        renderRecipe(true);
      });
    });

    // Timer buttons
    document.getElementById('timer-start-btn')?.addEventListener('click', toggleTimer);
    document.getElementById('timer-reset-btn')?.addEventListener('click', resetTimer);

    // Cart & Modal open/close triggers
    document.getElementById('cart-open-btn')?.addEventListener('click', openCartDrawer);
    document.getElementById('mobile-cart-open-btn')?.addEventListener('click', openCartDrawer);
    document.getElementById('cart-close-btn')?.addEventListener('click', closeCartDrawer);
    document.getElementById('backdrop')?.addEventListener('click', () => {
      closeCartDrawer();
      closeProductModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeCartDrawer();
        closeProductModal();
      }
    });

    // Delegated button actions
    document.addEventListener('click', (e) => {
      const target = e.target.closest('button');
      if (!target) return;

      const action = target.dataset.action;

      if (target.id === 'reset-search-btn') {
        state.searchQuery = '';
        if (searchInput) searchInput.value = '';
        setCategoryFilter('all');
        return;
      }

      if (action === 'toggle-favorite') {
        toggleFavorite(target.dataset.product);
        return;
      }

      if (action === 'select-variant') {
        state.selectedVariants[target.dataset.product] = target.dataset.variant;
        renderProducts();
        return;
      }

      if (action === 'add-to-cart') {
        addToCart(target.dataset.product, target.dataset.variant);
        return;
      }

      if (action === 'open-modal') {
        openProductModal(target.dataset.product);
        return;
      }

      if (action === 'modal-add-to-cart') {
        addToCart(target.dataset.product, target.dataset.variant);
        closeProductModal();
        openCartDrawer();
        return;
      }

      if (target.id === 'modal-close-btn') {
        closeProductModal();
        return;
      }

      if (action === 'qty-inc') {
        updateItemQty(target.dataset.variant, 1);
        return;
      }

      if (action === 'qty-dec') {
        updateItemQty(target.dataset.variant, -1);
        return;
      }

      if (action === 'remove-item') {
        removeItem(target.dataset.variant);
        return;
      }

      if (target.id === 'promo-apply-btn') {
        const input = document.getElementById('promo-input');
        applyPromoCode(input ? input.value : '');
        return;
      }

      if (target.id === 'proceed-checkout-btn') {
        state.drawerMode = 'checkout';
        renderCart();
        return;
      }

      if (target.id === 'checkout-back-btn') {
        state.drawerMode = 'cart';
        renderCart();
        return;
      }

      if (target.id === 'empty-browse-btn' || target.id === 'receipt-done-btn') {
        state.drawerMode = 'cart';
        closeCartDrawer();
        document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    });

    // Checkout form submit
    document.addEventListener('submit', (e) => {
      if (e.target && e.target.id === 'checkout-form') {
        e.preventDefault();
        const formData = new FormData(e.target);
        const { total } = getCartTotals();
        const randNum = Math.floor(1000 + Math.random() * 9000);

        state.lastOrder = {
          orderId: `MNC-2026-${randNum}`,
          customerName: String(formData.get('name') || '').trim(),
          address: String(formData.get('address') || '').trim(),
          paymentLabel: String(formData.get('payment') || 'PromptPay QR'),
          total
        };

        state.cart = [];
        state.promoCode = '';
        state.promoFeedback = { text: '', ok: false };
        state.drawerMode = 'receipt';
        saveCart();
        renderCart();
      }
    });
  }

  function initScrollReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    els.forEach((el) => observer.observe(el));
  }

  // Boot
  loadPersistedState();
  updateFavoritesUI();
  renderProducts();
  renderFinderResult();
  renderRecipe(true);
  renderCart();
  initEvents();
  initScrollTracking();
  initScrollReveal();
})();
