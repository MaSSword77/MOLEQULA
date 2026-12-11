/* ==========================================================================
   MOLEQULA BEAUTY HALL («Молекула бьюти холл», Владимир)
   Все контакты, адрес, часы работы, направления и подтверждённые цены
   взяты исключительно из открытых источников.
   Услуги, цены, фото и наличие можно редактировать в Панели менеджера (admin.html).
   ========================================================================== */

const MOLEQULA_CONFIG = {
  id: "molequla-vladimir",
  brand: {
    name: "MOLEQULA BEAUTY HALL",
    shortName: "MOLEQULA",
    tagline: "Салон красоты и обучающий центр во Владимире",
    city: "Владимир",
    workingHours: "Ежедневно 09:00 – 20:00",
    rating: "5.0",
    award: "Хорошее место"
  },
  contacts: {
    phoneSalon: "+7 (910) 097-77-17",
    phoneSalonHref: "tel:+79100977717",
    phoneAcademy: "+7 (910) 097-00-97",
    phoneAcademyHref: "tel:+79100970097",
    vkUrl: "https://vk.com/molequla_beautyhall",
    vkHandle: "@molequla_beautyhall",
    telegramUsername: "",
    whatsappPhone: "",
    email: "",
    address: "г. Владимир, ул. Мира, 61А (БЦ «Сити», 3 корпус, 3 этаж, офис 324)"
  },
  directions: [
    {
      category: "hair",
      eyebrow: "01 · ПАРИКМАХЕРСКИЙ ЗАЛ",
      title: "Стрижки, сложные окрашивания и уход",
      desc: "Женские, мужские и детские стрижки, техники Airtouch, балаяж и мелирование, кератиновое выпрямление, ботокс, полировка и SPA-уход для волос.",
      priceFrom: "от 800 ₽",
      image: "./assets/images/interior.jpg"
    },
    {
      category: "nails",
      eyebrow: "02 · НОГТЕВОЙ СЕРВИС И ВИЗАЖ",
      title: "Маникюр, педикюр и визаж",
      desc: "Аппаратный и классический маникюр и педикюр, покрытие гель-лаком, пудровый маникюр, наращивание ногтей, дизайн, парафинотерапия и визаж.",
      priceFrom: "По запросу",
      image: "./assets/images/manicure.jpg"
    },
    {
      category: "academy",
      eyebrow: "03 · ОБУЧАЮЩИЙ ЦЕНТР",
      title: "Курсы и мастер-классы для мастеров",
      desc: "Профессиональное обучение бьюти-мастеров, повышение квалификации, интенсивы по сложным техникам окрашивания и Airtouch, аренда учебного зала.",
      priceFrom: "По запросу",
      image: "./assets/images/academy.jpg"
    },
    {
      category: "care",
      eyebrow: "04 · ПРОФКОСМЕТИКА",
      title: "Профессиональный уход для волос",
      desc: "Подбор и продажа профессиональной косметики для домашнего ухода за волосами в салоне.",
      priceFrom: "По запросу",
      image: "./assets/images/hero-centerpiece.jpg"
    }
  ],
  categories: [
    { id: "all", label: "Все услуги" },
    { id: "hair", label: "Волосы и окрашивание" },
    { id: "nails", label: "Ногтевой сервис и визаж" },
    { id: "academy", label: "Обучение и зал" },
    { id: "care", label: "Косметика" }
  ],
  menu: [
    {
      id: "hair-cut",
      category: "hair",
      name: "Женские, мужские и детские стрижки",
      desc: "",
      weight: "",
      price: 800,
      image: "./assets/images/interior.jpg",
      available: true
    },
    {
      id: "hair-color",
      category: "hair",
      name: "Сложные окрашивания (Airtouch, балаяж, мелирование)",
      desc: "",
      weight: "",
      price: null,
      image: "./assets/images/interior.jpg",
      available: true
    },
    {
      id: "hair-spa",
      category: "hair",
      name: "Уход за волосами (кератин, ботокс, полировка, SPA)",
      desc: "",
      weight: "",
      price: null,
      image: "./assets/images/hero-centerpiece.jpg",
      available: true
    },
    {
      id: "hair-style",
      category: "hair",
      name: "Свадебные и вечерние причёски, стрижка бороды",
      desc: "",
      weight: "",
      price: null,
      image: "./assets/images/interior.jpg",
      available: true
    },
    {
      id: "nails-manicure",
      category: "nails",
      name: "Маникюр (аппаратный, классический, мужской, пудровый)",
      desc: "",
      weight: "",
      price: null,
      image: "./assets/images/manicure.jpg",
      available: true
    },
    {
      id: "nails-pedicure",
      category: "nails",
      name: "Педикюр (аппаратный, классический) и парафинотерапия",
      desc: "",
      weight: "",
      price: null,
      image: "./assets/images/manicure.jpg",
      available: true
    },
    {
      id: "nails-ext",
      category: "nails",
      name: "Покрытие гель-лаком, наращивание ногтей (гель/акрил), дизайн",
      desc: "",
      weight: "",
      price: null,
      image: "./assets/images/manicure.jpg",
      available: true
    },
    {
      id: "makeup",
      category: "nails",
      name: "Визаж",
      desc: "",
      weight: "",
      price: null,
      image: "./assets/images/hero-centerpiece.jpg",
      available: true
    },
    {
      id: "academy-courses",
      category: "academy",
      name: "Профессиональные курсы и повышение квалификации (в т.ч. Airtouch)",
      desc: "",
      weight: "",
      price: null,
      image: "./assets/images/academy.jpg",
      available: true
    },
    {
      id: "academy-rent",
      category: "academy",
      name: "Аренда учебного зала для мастер-классов",
      desc: "",
      weight: "",
      price: null,
      image: "./assets/images/academy.jpg",
      available: true
    },
    {
      id: "care-retail",
      category: "care",
      name: "Подбор и продажа профессиональной косметики для волос",
      desc: "",
      weight: "",
      price: null,
      image: "./assets/images/hero-centerpiece.jpg",
      available: true
    }
  ],
  owner: {
    pin: "1234",
    telegramBot: {
      token: "",
      chatId: ""
    }
  }
};
