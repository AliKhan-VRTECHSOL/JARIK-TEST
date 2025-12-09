import { locales, defaultLocale, type Locale } from '@/lib/i18n';
import { notFound } from 'next/navigation';
import LocaleSetter from '@/components/LocaleSetter';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: Locale };
}) {
  const { locale } = params;

  if (!locales.includes(locale)) {
    notFound();
  }

  return (
    <>
      <LocaleSetter locale={locale} />
      {children}
    </>
  );
}

