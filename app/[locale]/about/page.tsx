import { useTranslations } from 'next-intl';
import React from 'react'

export default function page() {
    const t=useTranslations('mus');
  return (
    <div>
      {t('title')}
    </div>
  )
}
