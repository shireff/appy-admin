// import i18n from "i18next";
// import LanguageDetector from "i18next-browser-languagedetector";
// import { initReactI18next } from "react-i18next";

// import { ELocalStorageKeys } from "./../../src/constants/keys";
// import enTranslations from "../locales/en/translation.json";
// import plTranslations from "../locales/pl/translation.json";

// const currentLanguage =
//   localStorage.getItem(ELocalStorageKeys.LANGUAGE) || i18n.language || "en";

// const CACHE_DURATION: number = 7 * 24 * 60 * 60 * 1000; // 1 week

// // Initialize empty in-memory cache
// let inMemoryCache: CacheStructure = { translations: {}, expiry: Date.now() };

// let pendingUpdates: { [key: string]: string } = {};

// i18n
//   .use(LanguageDetector)
//   .use(initReactI18next)
//   .init({
//     resources: {
//       en: { translations: enTranslations },
//       pl: { translations: plTranslations },
//     },
//     lng: currentLanguage,
//     fallbackLng: "en",
//     supportedLngs: ["en", "pl"],
//     interpolation: {
//       escapeValue: false,
//     },
//     ns: ["translations"],
//     defaultNS: "translations",
//   });

// // Cache interfaces
// interface LanguageTranslations {
//   [key: string]: string;
// }

// interface CacheStructure {
//   translations: {
//     [language: string]: LanguageTranslations;
//   };
//   expiry: number;
// }

// function isLocalStorageAvailable(): boolean {
//   return (
//     typeof window !== "undefined" && typeof window.localStorage !== "undefined"
//   );
// }

// function load(key: string): {
//   value: string;
//   source: "in-memory cache" | "localStorage" | "not found" | "files";
//   duration: number;
// } {
//   const startTime = performance.now();

//   //load from in-memory cache if it is in there...
//   if (
//     inMemoryCache &&
//     Date.now() < inMemoryCache.expiry &&
//     inMemoryCache.translations[currentLanguage]?.[key]
//   ) {
//     const duration = performance.now() - startTime;
//     return {
//       value: inMemoryCache.translations[currentLanguage][key],
//       source: "in-memory cache",
//       duration,
//     };
//   }

//   //load from local storage if it is saved in there
//   if (isLocalStorageAvailable()) {
//     const storedCache = localStorage.getItem("translations");
//     if (storedCache) {
//       const cache: CacheStructure = JSON.parse(storedCache);
//       if (
//         Date.now() < cache.expiry &&
//         cache.translations[currentLanguage]?.[key]
//       ) {
//         inMemoryCache = cache; // Update in-memory cache for efficiency
//         const duration = performance.now() - startTime;
//         return {
//           value: cache.translations[currentLanguage][key],
//           source: "localStorage",
//           duration,
//         };
//       }
//     }
//   }

//   //find in files...
//   if (i18n.exists(key)) {
//     const value = i18n.t(key) as string;
//     const duration = performance.now() - startTime;
//     return { value: value, source: "files", duration };
//   }

//   console.warn(`i18n key '${key}' does not exist.`);

//   const duration = performance.now() - startTime;
//   return { value: key, source: "not found", duration };
// }

// function debounce(
//   fn: (...args: any[]) => void,
//   delay: number
// ): (...args: any[]) => void {
//   let timer: number | null = null;
//   return function (...args: any[]) {
//     if (timer !== null) {
//       clearTimeout(timer);
//     }
//     timer = window.setTimeout(() => {
//       fn(...args);
//     }, delay);
//   };
// }

// function queueSaveToCache(key: string, value: string): void {
//   pendingUpdates[key] = value;
//   debouncedSaveToCache();
// }

// const debouncedSaveToCache = debounce(() => {
//   if (!inMemoryCache || Date.now() >= inMemoryCache.expiry) {
//     inMemoryCache = { translations: {}, expiry: Date.now() + CACHE_DURATION };
//   }

//   if (!inMemoryCache.translations[currentLanguage]) {
//     inMemoryCache.translations[currentLanguage] = {};
//   }

//   inMemoryCache.translations[currentLanguage] = {
//     ...inMemoryCache.translations[currentLanguage],
//     ...pendingUpdates,
//   };

//   if (isLocalStorageAvailable()) {
//     localStorage.setItem("translations", JSON.stringify(inMemoryCache));
//   }

//   pendingUpdates = {}; // Clear pending updates after saving
// }, 500);

// function loadAndSave(key: string): string {
//   const { value, source, duration } = load(key);
//   if (source === "not found" || source === "files") {
//     queueSaveToCache(key, value);
//   }
//   console.log(
//     `Loading '${key}': ${
//       value ? `Retrieved from ${source}` : `Loading from ${source}`
//     }. Time taken: ${duration.toFixed(5)} ms.`
//   );
//   return value;
// }

// export default i18n;
// export { loadAndSave as loadTranslation };

import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import HttpApi from "i18next-http-backend";

i18n
  .use(HttpApi)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: "en",
    debug: true,
    interpolation: {
      escapeValue: false,
    },
    backend: {
      loadPath: "/locales/{{lng}}.json",
    },
  });

export default i18n;
