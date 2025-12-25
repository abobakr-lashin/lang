import Link from "next/link"
import Image from "next/image"

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#F7EFE8] px-6 py-16">
      <section className="max-w-4xl w-full flex flex-col md:flex-row items-center gap-12">

        {/* النص */}
        <div className="flex-1 text-center md:text-left">
          <p className="text-3xl font-semibold tracking-wide text-[#BF233B] mb-2">
            404
          </p>

          <h1 className="text-4xl md:text-5xl font-extrabold text-[#4A403A] leading-tight">
            الصفحة غير موجودة
          </h1>

          <p className="text-lg font-medium text-[#6E4A32] mt-2">
            الرابط غير صحيح أو لم يعد متوفرًا
          </p>

          <p className="mt-6 text-[#7A7A7A] leading-relaxed text-sm md:text-base">
            تحقّق من الرابط أو ارجع للصفحة الرئيسية
            يمكنك أيضًا التواصل معنا إذا احتجت مساعدة.
          </p>

          <div className="mt-8 flex flex-wrap gap-4 justify-center md:justify-start">

            {/* زر الصفحة الرئيسية */}
            <Link
              href="/"
              className="rounded-full bg-[#6E4A32] px-8 py-3 text-sm md:text-base text-white font-medium hover:bg-[#5c3e2a] transition"
            >
              العودة للرئيسية
            </Link>

            {/* زر واتساب */}
            <Link
              href="https://wa.me/yourNumber"
              className="rounded-full border border-[#6E4A32] text-[#6E4A32] px-8 py-3 text-sm md:text-base font-medium hover:bg-green-700 hover:text-white transition"
            >
              تواصل معنا
            </Link>
          </div>
        </div>

        {/* اللوجو */}
        <div className="flex-1 flex flex-col items-center gap-6">
          <Image
            width={220}
            height={220}
            src="/logo.svg"
            alt="Zia Vision"
            className="w-40 md:w-56 select-none"
          />
        </div>

      </section>
    </main>
  )
}