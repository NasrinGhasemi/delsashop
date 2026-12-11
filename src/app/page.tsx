export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center gap-6 p-6">
      <h1 className="text-3xl font-bold text-brand-600">🛍️ فروشگاه دلسا</h1>
      <p className="text-lg leading-8 text-neutral-600">
        اگر این متن را راستبهچپ، با فونت وزیرمتن دیده میبینی، محیط کار آماده
        است. صفحهٔ اول شامل هیچ محصولی نیست — فقط یک تست.
      </p>
      <div className="flex gap-3">
        <button className="rounded-lg bg-brand-600 px-5 py-2.5 text-white transition hover:bg-brand-900">
          دکمهٔ اول
        </button>
        <button className="rounded-lg border border-neutral-300 px-5 py-2.5 transition hover:bg-neutral-50">
          دکمهٔ دوم
        </button>
      </div>
    </main>
  );
}
