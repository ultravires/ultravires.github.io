import { useData } from 'vitepress';

/** 嵌套的翻译文案树，叶子节点为字符串 */
type TranslationTree = { [key: string]: string | TranslationTree };

interface SearchTranslationsOptions {
  translations?: TranslationTree;
  locales?: Record<string, { translations?: TranslationTree }>;
}

function isTranslationTree(value: unknown): value is TranslationTree {
  return typeof value === 'object' && value !== null;
}

/**
 * 按 `a.b.c` 形式的 key 依次在 locale、主题配置与默认文案中查找翻译，
 * 前一层缺失时回退到下一层。
 */
export function createSearchTranslate(
  defaultTranslations: TranslationTree
): (key: string) => string {
  const { localeIndex, theme } = useData();

  function translate(key: string): string {
    const keyPath = key.split('.');
    const themeObject = theme.value.search?.options as
      SearchTranslationsOptions | undefined;

    const locales = themeObject?.locales?.[localeIndex.value]?.translations;
    const translations = themeObject?.translations;

    let localeResult: TranslationTree | null = locales ?? null;
    let translationResult: TranslationTree | null = translations ?? null;
    let defaultResult: TranslationTree | null = defaultTranslations;

    const lastKey = keyPath.pop()!;
    for (const k of keyPath) {
      let fallbackResult: TranslationTree | null = null;
      const foundInFallback: string | TranslationTree | undefined =
        defaultResult?.[k];
      if (isTranslationTree(foundInFallback)) {
        fallbackResult = defaultResult = foundInFallback;
      }
      const foundInTranslation: string | TranslationTree | undefined =
        translationResult?.[k];
      if (isTranslationTree(foundInTranslation)) {
        fallbackResult = translationResult = foundInTranslation;
      }
      const foundInLocale: string | TranslationTree | undefined =
        localeResult?.[k];
      if (isTranslationTree(foundInLocale)) {
        fallbackResult = localeResult = foundInLocale;
      }
      // Put fallback into unresolved results
      if (!foundInFallback) {
        defaultResult = fallbackResult;
      }
      if (!foundInTranslation) {
        translationResult = fallbackResult;
      }
      if (!foundInLocale) {
        localeResult = fallbackResult;
      }
    }

    const resolved =
      localeResult?.[lastKey] ??
      translationResult?.[lastKey] ??
      defaultResult?.[lastKey];
    return typeof resolved === 'string' ? resolved : '';
  }

  return translate;
}
