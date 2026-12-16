export const SYSTEM_LANGUAGE = 'system' as const;

/** 中文版只保留简体中文一种界面语言 */
export const SUPPORTED_LOCALES = ['zh-CN'] as const;

export type LocaleCode = (typeof SUPPORTED_LOCALES)[number];
export type LanguageSetting = typeof SYSTEM_LANGUAGE | LocaleCode;

export interface LanguageOption {
  code: LocaleCode;
  nativeLabel: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'zh-CN', nativeLabel: '简体中文' },
];

/** 中文版锁定：任何输入都返回 zh-CN。 */
export function matchSupportedLocale(_tag?: string | null): LocaleCode | null {
  return 'zh-CN';
}

/** 中文版锁定：不再提供「跟随系统」或其它语言，设置值固定为 zh-CN。 */
export function normalizeLanguageSetting(_raw?: string | null): LanguageSetting {
  return 'zh-CN';
}

export function detectBrowserLocale(_candidates?: readonly string[]): LocaleCode {
  return 'zh-CN';
}

export function resolveLocaleCode(
  _setting?: LanguageSetting | string | null,
  _browserLanguages?: readonly string[],
): LocaleCode {
  return 'zh-CN';
}

export function formatMessage(
  template: string,
  params?: Record<string, string | number | null | undefined>,
): string {
  if (!params) return template;
  return template.replace(/\{([A-Za-z0-9_]+)\}/g, (all, key) => {
    const value = params[key];
    return value === undefined || value === null ? all : String(value);
  });
}
