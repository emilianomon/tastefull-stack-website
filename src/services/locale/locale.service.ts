import { CookieSource } from '@self/sources';
import type { LocaleCode } from '@self/types';
import type { Cookies } from '@sveltejs/kit';

class LocaleService {

  public readonly cookieName = 'tastefull-stack-locale';
  public readonly fallback: LocaleCode = 'enUs';
  private readonly codes: Array<LocaleCode> = [
    'enUs',
    'ptBr',
    'esEs',
  ];

  public isValid(value: string): value is LocaleCode {
    return this.codes.some((code) => code === value);
  }

  public read(cookies: Cookies, acceptLanguage: string | null = null) {
    const saved = CookieSource.read(cookies, this.cookieName);

    if(saved && this.isValid(saved)) {
      return saved;
    }

    let locale = this.fallback;
    let highestQuality = 0;

    for(const entry of acceptLanguage?.split(',') ?? []) {
      const [range, ...parameters] = entry.trim().split(';');

      if(!range || !/^[a-z]{1,8}(?:-[a-z0-9]{1,8})*$/i.test(range.trim()) || parameters.length > 1) {
        continue;
      }

      const weight = parameters[0]?.trim();

      if(weight !== undefined && !/^q=(?:0(?:\.\d{0,3})?|1(?:\.0{0,3})?)$/i.test(weight)) {
        continue;
      }

      const quality = weight === undefined ? 1 : Number(weight.slice(2));

      if(quality <= highestQuality) {
        continue;
      }

      let candidate: LocaleCode;

      switch(range.trim().toLowerCase().split('-')[0]) {
        case 'en':
          candidate = 'enUs';
          break;
        case 'pt':
          candidate = 'ptBr';
          break;
        case 'es':
          candidate = 'esEs';
          break;
        default:
          continue;
      }

      locale = candidate;
      highestQuality = quality;
    }

    return locale;
  }

  public resolveHtmlLang(locale: LocaleCode) {
    switch(locale) {
      case 'ptBr':
        return 'pt-BR';
      case 'esEs':
        return 'es-ES';
      case 'enUs':
        return 'en';
    }
  }

  public write(cookies: Cookies, locale: LocaleCode) {
    CookieSource.write(cookies, this.cookieName, locale);
  }
}

const service = new LocaleService();

export { service as LocaleService };
