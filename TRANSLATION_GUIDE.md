# نظام الترجمة - PBS Website

## ✅ تم التنفيذ

تم إضافة نظام ترجمة كامل للموقع يدعم **العربية** و **الإنجليزية** مع دعم RTL.

### المميزات المضافة:

1. **Language Switcher** في الـ Navbar
2. **Floating Action Buttons** للواتساب والمكالمات
3. **RTL Support** كامل للعربية
4. **LocalStorage** لحفظ اللغة المختارة

---

## 📁 ملفات الترجمة

الترجمات موجودة في:
- `messages/en.json` - الترجمة الإنجليزية
- `messages/ar.json` - الترجمة العربية

---

## 🔧 كيفية الاستخدام في Components

### 1. استيراد الـ Hook

```tsx
import { useLocale } from "@/contexts/LocaleContext";
```

### 2. استخدام الترجمة

```tsx
export default function MyComponent() {
    const { t, locale, dir } = useLocale();
    
    return (
        <div>
            <h1>{t("hero.title")}</h1>
            <p>{t("hero.description")}</p>
        </div>
    );
}
```

### 3. الوظائف المتاحة

- `t(key)` - ترجمة النص (مثال: `t("nav.home")`)
- `locale` - اللغة الحالية (`"en"` أو `"ar"`)
- `setLocale(lang)` - تغيير اللغة
- `dir` - اتجاه النص (`"ltr"` أو `"rtl"`)

---

## 📝 مثال: ترجمة صفحة كاملة

### قبل:
```tsx
export default function About() {
    return (
        <div>
            <h1>About Us</h1>
            <p>We are a construction company...</p>
        </div>
    );
}
```

### بعد:
```tsx
"use client";
import { useLocale } from "@/contexts/LocaleContext";

export default function About() {
    const { t } = useLocale();
    
    return (
        <div>
            <h1>{t("aboutPage.title")}</h1>
            <p>{t("aboutPage.overview.intro")}</p>
        </div>
    );
}
```

---

## 🎨 RTL Support

الموقع يدعم RTL تلقائياً عند اختيار العربية. تم إضافة CSS rules في `globals.css` لإصلاح مشاكل Tailwind مع RTL.

---

## 📱 Floating Actions

تم إضافة أزرار floating في أسفل يمين الشاشة:
- **WhatsApp**: رابط مباشر للواتساب
- **Phone**: رابط مباشر للاتصال

الأرقام موجودة في: `src/components/FloatingActions.tsx`

---

## 🚀 الخطوات التالية

لتطبيق الترجمة على باقي الصفحات:

1. افتح الصفحة (مثلاً `src/app/about/page.tsx`)
2. أضف `"use client"` في أول السطر
3. استورد `useLocale`
4. استبدل النصوص الثابتة بـ `t("key")`
5. تأكد أن الـ key موجود في `messages/en.json` و `messages/ar.json`

---

## 📞 أرقام التواصل

لتغيير أرقام الواتساب والهاتف، عدل الملف:
`src/components/FloatingActions.tsx`

```tsx
const phoneNumber = "+966138941919";
const whatsappNumber = "+966138941919";
```

---

## ✨ ملاحظات

- الترجمة تُحفظ في `localStorage` تلقائياً
- عند تغيير اللغة، الصفحة تتحدث فوراً
- اتجاه النص (RTL/LTR) يتغير تلقائياً
- الـ Navbar مترجم بالكامل كمثال

---

**تم بنجاح! 🎉**
