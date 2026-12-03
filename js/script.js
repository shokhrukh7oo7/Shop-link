/* =====================================
   1. TRANSLATIONS
===================================== */

const translations = {
  ru: {
    online: "ОНЛАЙН-МАГАЗИН",
    slogan: "Уют начинается с деталей",

    adminTitle: "Написать админу",
    adminDescription: "Заказы, вопросы и консультация",

    channelTitle: "Наш Telegram-канал",
    channelDescription: "Новинки, коллекции и специальные предложения",

    instagramTitle: "Наш Instagram",
    instagramDescription: "Фото, видео и отзывы покупателей",

    phoneTitle: "Вход в магазин Uzum",
    phoneDescription: "Товары и акции",

    delivery: "Доставка по всему Узбекистану",
    footerText: "С теплом к вашему дому",

    pageTitle: "Royal Uzum Market",
    pageDescription: "Royal Shop — домашний текстиль. Свяжитесь с нами через Telegram, Instagram или по телефону.",
  },

  uz: {
    online: "ONLAYN DO‘KON",
    slogan: "Qulaylik kichik detallardan boshlanadi",

    adminTitle: "Adminga yozish",
    adminDescription: "Buyurtmalar, savollar va maslahat",

    channelTitle: "Telegram kanalimiz",
    channelDescription: "Yangiliklar, kolleksiyalar va chegirmalar",

    instagramTitle: "Instagram sahifamiz",
    instagramDescription: "Rasmlar, videolar va mijozlar fikrlari",

    phoneTitle: "Uzumdagi do'konga kirish",
    phoneDescription: "Tovarlar va chegirmalar",

    delivery: "Butun O‘zbekiston bo‘ylab yetkazib berish",
    footerText: "Uyingizga mehr bilan",

    pageTitle: "Royal Uzum Market",
    pageDescription: "Royal Shop — uy tekstili. Telegram, Instagram yoki telefon orqali biz bilan bog‘laning.",
  },

  en: {
    online: "ONLINE STORE",
    slogan: "Comfort starts with the details",

    adminTitle: "Contact Admin",
    adminDescription: "Orders, questions and assistance",

    channelTitle: "Our Telegram Channel",
    channelDescription: "New arrivals, collections and sales",

    instagramTitle: "Our Instagram",
    instagramDescription: "Photos, videos and customer reviews",

    phoneTitle: "Entering the shop on Uzum",
    phoneDescription: "Products and promotions",

    delivery: "Delivery across Uzbekistan",
    footerText: "With warmth for your home",

    pageTitle: "Royal Uzum Market",
    pageDescription: "Royal Shop — home textiles. Contact us via Telegram, Instagram or phone.",
  },
};

/* =====================================
   2. LANGUAGE SWITCHER
===================================== */

const languageButtons = document.querySelectorAll(".lang-btn");
const translatableElements = document.querySelectorAll("[data-i18n]");

const metaDescription = document.querySelector('meta[name="description"]');

function setLanguage(lang) {
  if (!translations[lang]) return;

  const dictionary = translations[lang];

  // Update HTML language
  document.documentElement.lang = lang;

  // Update page title
  document.title = dictionary.pageTitle;

  // Update meta description
  if (metaDescription) {
    metaDescription.content = dictionary.pageDescription;
  }

  // Update all texts
  translatableElements.forEach((element) => {
    const key = element.dataset.i18n;

    if (dictionary[key]) {
      element.classList.add("text-changing");

      setTimeout(() => {
        element.textContent = dictionary[key];
        element.classList.remove("text-changing");
      }, 180);
    }
  });

  // Update active button
  languageButtons.forEach((button) => {
    const isActive = button.dataset.lang === lang;

    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  // Save selected language
  localStorage.setItem("selectedLanguage", lang);
}

// Language button events
languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedLang = button.dataset.lang;
    setLanguage(selectedLang);
  });
});

// Load saved language
const savedLanguage = localStorage.getItem("selectedLanguage") || "ru";

setLanguage(savedLanguage);

/* =====================================
   3. 3D CARD EFFECT
===================================== */

const cards = document.querySelectorAll(".link-card");

const isTouchDevice = window.matchMedia("(hover: none)").matches;

if (!isTouchDevice) {
  cards.forEach((card) => {
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();

      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateY = ((x - centerX) / centerX) * 4;
      const rotateX = ((centerY - y) / centerY) * 4;

      card.style.transform = `
        perspective(900px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        translateY(-5px)
      `;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}
