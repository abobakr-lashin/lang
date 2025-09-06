import Lang from '@/components/lang/Lang'
import {useTranslations} from 'next-intl'
import Link from 'next/link' 

export default function Home() {
  const t = useTranslations('home')
  return (
    <div>
      <h1>{t('title')}</h1>
      <p>{t('intro')}</p>
      <div>
        <Link href="/about">{t('learn')}</Link>
        <Link href="/contact">{t('contact')}</Link>

        <Lang/>
      </div>
    </div>
  )
}
