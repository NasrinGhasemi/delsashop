# دلسا — پیشرفت پروژه

## گام ۱ ✅ — محیط کار و RTL

### اهداف

- [ ] Node.js + npm
- [ ] پروژهٔ Next.js
- [ ] فارسی و RTL
- [ ] فونت محلی
- [ ] GitHub

### کار انجامشده

- Node.js v22.22.0 + npm v10.9.4
- `npx create-next-app@latest` با:
  - TypeScript ✅
  - ESLint ✅
  - Tailwind CSS ✅
  - App Router ✅
  - src/ directory ✅
- فونت Vazirmatn از `public/fonts/` لود میشود
- صفحهٔ اصلی فارسی و راستبهچپ
- GitHub: https://github.com/NasrinGhasemi/delsashop

### فایلهای اصلی

- `src/app/layout.tsx` — قالب کلی
- `src/app/globals.css` — استایلهای سراسری و فونت
- `src/app/page.tsx` — صفحهٔ اصلی
- `public/fonts/` — 11 وزن فونت Vazirmatn

### نکات یادگرفتهشده

1. `export default` یعنی تابع اصلی فایل
2. `className` از Tailwind میآید
3. `dir="rtl"` برای راستبهچپ
4. فونت محلی = سریع + بدون وابستگی CDN

---

## گام ۲ ⏳ — JavaScript و TypeScript اساسی
