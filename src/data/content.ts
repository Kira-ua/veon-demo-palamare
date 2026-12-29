// Links and price rows of the homepage. Source: design/content-uk.md and veon/client.json.
export const links = {
  booking: "https://beautyprosoftware.com/b/405202/order/gender",
  phone: "tel:+380672646216",
  email: "mailto:salonpalamargroup@gmail.com",
  route: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Львів, вул. Щирецька, 36")}`,
  education: "https://www.instagram.com/palamareeducation/",
  mentoring: "https://www.instagram.com/palamar.y.v/",
};
export const phoneText = "+38 (067) 264-62-16";
export const emailText = "salonpalamargroup@gmail.com";
export const futureNote = "Розділ у розробці";

export const nav = [
  ["Послуги та ціни", "#poslugy"],
  ["Трихологія", "#trykholohiya"],
  ["Про студію", "#studiya"],
  ["Навчання", "#navchannya"],
  ["Контакти", "#kontakty"],
] as const;

export const socials = [
  ["Instagram", "https://www.instagram.com/palamare_studio/"],
  ["Facebook", "https://www.facebook.com/StudioPalamare"],
  ["YouTube", "https://www.youtube.com/channel/UCnUqI7K0h-cNShtjSqY3mVQ"],
  ["TikTok", "https://www.tiktok.com/@palamare_studio"],
] as const;

export interface Table { head: string[]; rows: string[][]; }
const EXPERT = "Expert стиліст";
const YULIIA = "Юлія Паламар";

export const haircuts: { id: string; label: string; tables: Table[]; duration: boolean }[] = [
  {
    id: "zhinkam", label: "Жінкам", duration: true,
    tables: [
      { head: ["Послуга", EXPERT, YULIIA], rows: [["Жіноча стрижка", "2000 грн", "4000 грн"], ["Стрижка гривки", "600 грн", "—"]] },
      { head: ["Укладка", "Ціна"], rows: [["Укладка, залежно від довжини", "900–1100 грн"], ["Накрутка, залежно від довжини", "1050–1250 грн"]] },
    ],
  },
  {
    id: "cholovikam", label: "Чоловікам", duration: true,
    tables: [{ head: ["Послуга", EXPERT, YULIIA], rows: [["Чоловіча стрижка", "1000 грн", "3000 грн"], ["Подовжена чоловіча стрижка", "1200 грн", "—"]] }],
  },
  {
    id: "rodyni", label: "Дітям і родині", duration: false,
    tables: [{ head: ["Послуга", EXPERT], rows: [["Хлопчик до 12 років", "800 грн"], ["Дівчинка до 12 років", "1200 грн"], ["Тато та син до 10 років", "1600 грн"], ["Мама та донька до 10 років", "2700 грн"]] }],
  },
];

export const coloring: Table = {
  head: ["Послуга", "Спеціаліст", "Експерт-колорист"],
  rows: [
    ["Тонування або темне тон у тон", "3000–4000 грн", "3500–4500 грн"],
    ["Світле тон у тон", "4500–5500 грн", "5000–6000 грн"],
    ["У техніці", "—", "від 6000 грн"],
    ["Вихід з чорного", "—", "від 8000 грн"],
  ],
};

export const procedures: Table = {
  head: ["Процедура", "Жінкам", "Чоловікам"],
  rows: [
    ["Трихологічна процедура, Ольга Паламар", "3500–4100 грн", "3000–3500 грн"],
    ["Трихологічна процедура, молодший спеціаліст", "2500–2900 грн", "2200–2500 грн"],
    ["Відновлення волосся B-REFIBRE", "2500–2900 грн", "2200–2500 грн"],
    ["Детокс волосся і шкіри голови OXYGEN", "—", "1500 грн"],
  ],
};
export const lengthCare: Table = {
  head: ["Догляд за довжиною", "Ціна"],
  rows: [
    ["Реконструкція HAHONICO, 1–2 довжина", "від 2800–3300 грн"],
    ["Реконструкція HAHONICO, 3–4 довжина", "від 3300–4000 грн"],
    ["Відновлення PRODIGE", "2800–3500 грн"],
  ],
};
