'use client';

import { useEffect } from 'react';
import { type Locale } from '@/lib/i18n';

interface LocaleSetterProps {
  locale: Locale;
}

export default function LocaleSetter({ locale }: LocaleSetterProps) {
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return null;
}

