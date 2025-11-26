import { useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';
import { Locale } from '@/i18n/config';

export function useLanguage() {
  const router = useRouter();
  const locale = useLocale();

  const switchLanguage = (newLocale: Locale) => {
    document.cookie = `NEXT_LOCALE=${newLocale}; path=/; max-age=31536000`;
    router.refresh();
  };

  return {
    currentLocale: locale as Locale,
    switchLanguage,
  };
}
