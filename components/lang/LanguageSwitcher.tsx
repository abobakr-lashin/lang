// components/home/Navbar/LanguageSwitcher.tsx
"use client"

import { useEffect, useState, useRef } from "react"
import { usePathname, useRouter } from "next/navigation"
import Image from "next/image"


type LocaleItem = { code: "ar" | "en"; label: string; flagSrc: string }

const locales: LocaleItem[] = [
  { code: "ar", label: "العربية", flagSrc: "/flags/ar.svg" },
  { code: "en", label: "English", flagSrc: "/flags/en.svg" },
]

export default function LanguageSwitcher() {
  const router = useRouter()
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const [currentLang, setCurrentLang] = useState<LocaleItem>(locales[0])
  const modalRef = useRef<HTMLDivElement>(null)

  // تحديث اللغة الحالية بناءً على المسار
  useEffect(() => {
    if (!pathname) return
    const parts = pathname.split("/").filter(Boolean)
    const first = parts[0]
    const found = locales.find(l => l.code === first)
    if (found) setCurrentLang(found)
  }, [pathname])

  const changeLanguage = (code: LocaleItem["code"]) => {
    const parts = pathname.split("/").filter(Boolean)
    const first = parts[0]
    const hasLocale =
      typeof first === "string" && locales.some(l => l.code === first)

    if (!hasLocale) {
      parts.unshift(code)
    } else {
      parts[0] = code
    }

    router.push("/" + parts.join("/"))
    setIsOpen(false)
  }

  // إغلاق عند الضغط على Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  // نقل التركيز للداخل عند فتح المودال
  useEffect(() => {
    if (isOpen && modalRef.current) {
      const firstButton = modalRef.current.querySelector<HTMLButtonElement>(
        "button"
      )
      firstButton?.focus()
    }
  }, [isOpen])

  // إغلاق المودال عند تغيير المسار
  useEffect(() => setIsOpen(false), [pathname])

  // Focus trap داخل المودال
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "Tab") return
    const focusableEls = modalRef.current?.querySelectorAll<HTMLButtonElement>(
      "button:not([disabled])"
    )
    if (!focusableEls || focusableEls.length === 0) return

    const firstEl = focusableEls[0]
    const lastEl = focusableEls[focusableEls.length - 1]

    if (e.shiftKey && document.activeElement === firstEl) {
      e.preventDefault()
      lastEl.focus()
    } else if (!e.shiftKey && document.activeElement === lastEl) {
      e.preventDefault()
      firstEl.focus()
    }
  }

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls="lang-modal"
        className="
          text-xs
          px-3 py-1.5
          inline-flex items-center gap-2
          rounded-full
          border border-[#E0D5CB]
          text-[#6B4A32]
          bg-white
          hover:bg-[#F7EFE8]
          active:scale-95
          transition
        "
      >
        <span className="relative w-5 h-5 inline-block">
          <Image
            src={currentLang.flagSrc}
            alt={currentLang.label}
            fill
            sizes="20px"
            className="object-contain rounded-full"
          />
        </span>

        <span className="flex items-center gap-1">
          {currentLang.label}
lxx        </span>
      </button>

      {isOpen && (
        <div
          id="lang-modal"
          className="fixed inset-0 z-[200] grid place-items-center w-screen bg-black/50 h-screen"
          role="dialog"
          aria-modal="true"
          ref={modalRef}
          onKeyDown={handleKeyDown}
        >
          {/* الخلفية لإغلاق المودال */}
          <button
            className="absolute inset-0"
            onClick={() => setIsOpen(false)}
            aria-label="إغلاق"
          />

          <div
            className="
              relative
              bg-white text-[#333]
              rounded-xl p-5
              w-[min(92vw,380px)]
              shadow-xl
            "
            onClick={e => e.stopPropagation()}
          >
            {/* رأس المودال */}
            <div className="flex justify-between items-center mb-4 border-b border-zinc-200 pb-2">
              <h2 className="text-sm font-semibold">اختر اللغة</h2>
              <button
                onClick={() => setIsOpen(false)}
                className="text-lg leading-none hover:text-[#BF233B] transition"
                aria-label="إغلاق اختيار اللغة"
              >
                ×
              </button>
            </div>

            {/* قائمة اللغات */}
            <ul className="space-y-2">
              {locales.map(locale => {
                const active = currentLang.code === locale.code
                return (
                  <li key={locale.code}>
                    <button
                      onClick={() => changeLanguage(locale.code)}
                      aria-current={active ? "true" : undefined}
                      className={`
                        w-full flex items-center gap-3 px-2 py-2 rounded
                        text-sm
                        hover:bg-[#F7EFE8]
                        transition
                        ${active ? "text-[#BF233B]" : "text-[#333]"}
                      `}
                    >
                      <span className="relative w-5 h-5 inline-block">
                        <Image
                          src={locale.flagSrc}
                          alt={locale.label}
                          fill
                          sizes="20px"
                          className="object-contain rounded-full"
                        />
                      </span>
                      <span className="flex-1">{locale.label}</span>
                      {active && (
                        <span className="text-[10px] rounded-full px-2 py-0.5 bg-[#BF233B]/10 border border-[#BF233B]/30">
                          الحالي
                        </span>
                      )}
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      )}
    </>
  )
}