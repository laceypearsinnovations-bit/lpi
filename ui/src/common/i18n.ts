import i18n, { type InitOptions } from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";
import translationEN from "../assets/locales/en/translations.json";
import translationES from "../assets/locales/es/translations.json";

export const defaultNS = "translations";
export const resources = {
	en: { translations: translationEN },
	es: { translations: translationES },
} as const;

const i18nOptions: InitOptions = {
	defaultNS,
	ns: [defaultNS],
	resources,
	initAsync: false,
	// Match the prerendered HTML on the browser's first render.
	lng: "en",
	fallbackLng: "en",
	supportedLngs: ["en", "es"],
	detection: { caches: [] },
	interpolation: {
		escapeValue: false, // not needed for react as it escapes by default
	},
};

const languageDetector = new LanguageDetector();

void i18n.use(initReactI18next).use(languageDetector).init(i18nOptions);

export async function detectBrowserLanguage(): Promise<void> {
	await i18n.changeLanguage();
}

export async function setLanguage(language: "en" | "es"): Promise<void> {
	await i18n.changeLanguage(language);
	languageDetector.cacheUserLanguage(language, ["localStorage"]);
}
