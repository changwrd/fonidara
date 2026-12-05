"use client";

import { createContext, useContext, useState, useEffect } from "react";

export type Lang = "en" | "es" | "zh" | "fr" | "ar";

export const translations = {
  en: {
    nav_problem: "Problem",
    nav_solution: "Solution",
    nav_why: "Why Fonidara",
    nav_how: "How it works",
    nav_pricing: "Pricing",
    nav_security: "Security",
    launch: "Launch app",
    hero_badge: "Live on Solana mainnet",
    hero_title_1: "Perps gave traders leverage.",
    hero_title_2: "gives them protection.",
    hero_sub:
      "Read your exposure across perp and prediction venues, price the hedge for the next event, and execute it atomically — one click, with cost and max loss shown first.",
    hero_btn_1: "Launch app",
    hero_btn_2: "Read the docs",
    hero_foot: "Non-custodial · Mainnet-live · Wallet-signed execution",
  },
  es: {
    nav_problem: "Problema",
    nav_solution: "Solución",
    nav_why: "Por qué Fonidara",
    nav_how: "Cómo funciona",
    nav_pricing: "Precios",
    nav_security: "Seguridad",
    launch: "Abrir app",
    hero_badge: "En vivo en Solana",
    hero_title_1: "Los perpetuos dieron apalancamiento.",
    hero_title_2: "les da protección.",
    hero_sub:
      "Lee tu exposición entre perpetuos y mercados de predicción, cotiza la cobertura para el próximo evento y ejecútala atómicamente, mostrando el costo y la pérdida máxima primero.",
    hero_btn_1: "Abrir app",
    hero_btn_2: "Leer docs",
    hero_foot: "Sin custodia · En vivo · Ejecución firmada",
  },
  zh: {
    nav_problem: "痛点",
    nav_solution: "解决方案",
    nav_why: "为什么选择 Fonidara",
    nav_how: "如何运作",
    nav_pricing: "定价",
    nav_security: "安全",
    launch: "启动应用",
    hero_badge: "Solana 主网已上线",
    hero_title_1: "永续合约给了交易者杠杆。",
    hero_title_2: "给了他们保护。",
    hero_sub:
      "跨永续和预测市场读取您的敞口，为下一个事件定价对冲，并原子化执行——一键操作，优先显示成本和最大损失。",
    hero_btn_1: "启动应用",
    hero_btn_2: "阅读文档",
    hero_foot: "非托管 · 主网运行 · 钱包签名",
  },
  fr: {
    nav_problem: "Problème",
    nav_solution: "Solution",
    nav_why: "Pourquoi Fonidara",
    nav_how: "Comment ça marche",
    nav_pricing: "Tarifs",
    nav_security: "Sécurité",
    launch: "Lancer l'app",
    hero_badge: "En direct sur Solana",
    hero_title_1: "Les perps ont donné l'effet de levier.",
    hero_title_2: "donne la protection.",
    hero_sub:
      "Lisez votre exposition, évaluez la couverture pour le prochain événement et exécutez-la de manière atomique, avec le coût et la perte maximale affichés en premier.",
    hero_btn_1: "Lancer l'app",
    hero_btn_2: "Lire la doc",
    hero_foot: "Non-custodial · En direct · Signé par portefeuille",
  },
  ar: {
    nav_problem: "المشكلة",
    nav_solution: "الحل",
    nav_why: "لماذا Fonidara",
    nav_how: "كيف يعمل",
    nav_pricing: "التسعير",
    nav_security: "الأمان",
    launch: "تشغيل التطبيق",
    hero_badge: "مباشر على سولانا",
    hero_title_1: "العقود الدائمة أعطت المتداولين رافعة.",
    hero_title_2: "يمنحهم الحماية.",
    hero_sub:
      "اقرأ تعرضك، وقم بتسعير التحوط للحدث التالي، ونفذه ذرياً — بنقرة واحدة، مع إظهار التكلفة والحد الأقصى للخسارة أولاً.",
    hero_btn_1: "تشغيل التطبيق",
    hero_btn_2: "قراءة المستندات",
    hero_foot: "غير احتجازي · مباشر · توقيع المحفظة",
  },
};

type Dict = typeof translations.en;

const I18nContext = createContext<{
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: keyof Dict) => string;
} | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const saved = localStorage.getItem("fonidara-lang") as Lang;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (saved && translations[saved]) setLangState(saved);
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem("fonidara-lang", l);
    // Handle RTL for Arabic
    document.documentElement.dir = l === "ar" ? "rtl" : "ltr";
  };

  const t = (key: keyof Dict) =>
    translations[lang][key] || translations.en[key];

  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
