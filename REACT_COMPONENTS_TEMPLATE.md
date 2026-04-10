# 🎨 نموذج مكونات React | React Components Template

**الإصدار:** 1.0  
**التاريخ:** 10 أبريل 2026  
**الغرض:** مرجع سريع لبناء المكونات

---

## 📑 جدول المحتويات

1. [مكونات الصفحة الرئيسية](#مكونات-الصفحة-الرئيسية)
2. [مكونات مشتركة](#مكونات-مشتركة)
3. [Hooks مخصصة](#hooks-مخصصة)
4. [أنماط التصميم](#أنماط-التصميم)

---

## 🏠 مكونات الصفحة الرئيسية

### 1. Home Page Component

```typescript
// app/src/pages/Home.tsx
import React, { useEffect, useState } from 'react';
import { useFetch } from '@/hooks/useFetch';
import HeroSection from '@/components/sections/HeroSection';
import StatisticsSection from '@/components/sections/StatisticsSection';
import ServicesSection from '@/components/sections/ServicesSection';
import NewsSection from '@/components/sections/NewsSection';
import TourismSection from '@/components/sections/TourismSection';
import QuickLinks from '@/components/sections/QuickLinks';
import Footer from '@/components/sections/Footer';

export default function Home() {
  const [loading, setLoading] = useState(true);
  const { data: siteData, error } = useFetch('/wp-json/wp/v2/pages?slug=home');

  useEffect(() => {
    setLoading(false);
  }, [siteData]);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorPage error={error} />;

  return (
    <main className="min-h-screen bg-white dark:bg-gray-900">
      <HeroSection 
        title="مرحباً بولاية تيارت"
        subtitle="البوابة الرسمية الرقمية"
        backgroundImage="/images/hero-background.jpg"
      />
      
      <StatisticsSection />
      <ServicesSection />
      <NewsSection />
      <TourismSection />
      <QuickLinks />
      <Footer />
    </main>
  );
}
```

### 2. Hero Section

```typescript
// app/src/components/sections/HeroSection.tsx
import React from 'react';
import { cn } from '@/lib/utils';

interface HeroSectionProps {
  title: string;
  subtitle: string;
  backgroundImage?: string;
  actions?: {
    label: string;
    href: string;
    variant?: 'primary' | 'secondary';
  }[];
}

export default function HeroSection({
  title,
  subtitle,
  backgroundImage,
  actions = [],
}: HeroSectionProps) {
  return (
    <section
      className="relative w-full h-[500px] flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage: backgroundImage ? `url(${backgroundImage})` : undefined,
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" />
      
      {/* Content */}
      <div className="relative z-10 text-center text-white px-4">
        <h1 className="text-5xl md:text-6xl font-bold mb-4 leading-tight">
          {title}
        </h1>
        
        <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto opacity-90">
          {subtitle}
        </p>
        
        {/* Action Buttons */}
        {actions.length > 0 && (
          <div className="flex flex-wrap justify-center gap-4">
            {actions.map((action) => (
              <a
                key={action.label}
                href={action.href}
                className={cn(
                  'px-8 py-3 rounded-lg font-semibold transition-all duration-300',
                  action.variant === 'secondary'
                    ? 'bg-white text-blue-600 hover:bg-gray-100'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                )}
              >
                {action.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
```

### 3. Statistics Section

```typescript
// app/src/components/sections/StatisticsSection.tsx
import React from 'react';
import { useFetch } from '@/hooks/useFetch';

interface Statistic {
  label: string;
  value: number;
  unit: string;
  icon: string;
}

export default function StatisticsSection() {
  const { data: stats, loading } = useFetch<Statistic[]>(
    '/wp-json/custom/v1/statistics'
  );

  const defaultStats: Statistic[] = [
    { label: 'السكان', value: 1850000, unit: 'نسمة', icon: '👥' },
    { label: 'المساحة', value: 18118, unit: 'كم²', icon: '🗺️' },
    { label: 'البلديات', value: 27, unit: 'بلدية', icon: '🏘️' },
    { label: 'الدوائر', value: 12, unit: 'دائرة', icon: '🏛️' },
  ];

  const displayStats = stats || defaultStats;

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-900 dark:text-white">
          إحصائيات الولاية
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {displayStats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="text-4xl mb-4">{stat.icon}</div>
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                {stat.value.toLocaleString('ar-DZ')}
              </div>
              <div className="text-gray-600 dark:text-gray-300 text-sm mb-1">
                {stat.unit}
              </div>
              <div className="text-gray-900 dark:text-white font-semibold">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

### 4. News Section

```typescript
// app/src/components/sections/NewsSection.tsx
import React, { useState } from 'react';
import { useFetch } from '@/hooks/useFetch';
import ArticleCard from '@/components/ArticleCard';
import { Button } from '@/components/ui/button';

interface Post {
  id: number;
  title: { rendered: string };
  excerpt: { rendered: string };
  featured_media: number;
  _embedded?: {
    'wp:featuredmedia'?: Array<{
      source_url: string;
      alt_text: string;
    }>;
  };
}

export default function NewsSection() {
  const [page, setPage] = useState(1);
  const { data: posts, loading } = useFetch<Post[]>(
    `/wp-json/wp/v2/posts?_embed&per_page=6&page=${page}`
  );

  return (
    <section className="py-16 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold mb-12 text-gray-900 dark:text-white">
          آخر الأخبار
        </h2>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="aspect-video bg-gray-200 animate-pulse rounded-lg" />
            ))}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts?.map((post) => (
                <ArticleCard key={post.id} post={post} />
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center gap-4 mt-12">
              <Button
                variant={page === 1 ? 'default' : 'outline'}
                disabled={page === 1}
                onClick={() => setPage(p => Math.max(1, p - 1))}
              >
                السابق
              </Button>
              <span className="flex items-center px-4">الصفحة {page}</span>
              <Button
                variant="outline"
                onClick={() => setPage(p => p + 1)}
              >
                التالي
              </Button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
```

---

## 🧩 مكونات مشتركة

### 1. Article Card Component

```typescript
// app/src/components/ArticleCard.tsx
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { formatDate } from '@/lib/utils';

interface ArticleCardProps {
  post: {
    id: number;
    title: { rendered: string };
    excerpt: { rendered: string };
    date: string;
    featured_media: number;
    _embedded?: {
      'wp:featuredmedia'?: Array<{
        source_url: string;
        alt_text: string;
      }>;
    };
  };
}

export default function ArticleCard({ post }: ArticleCardProps) {
  const imageUrl = post._embedded?.['wp:featuredmedia']?.[0].source_url
    || '/images/placeholder.jpg';

  return (
    <Link href={`/news/${post.id}`}>
      <article className="group cursor-pointer overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300">
        {/* Image */}
        <div className="relative h-48 overflow-hidden bg-gray-200">
          <Image
            src={imageUrl}
            alt={post.title.rendered}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Content */}
        <div className="p-4 bg-white dark:bg-gray-800">
          <time className="text-sm text-gray-500 dark:text-gray-400">
            {formatDate(post.date)}
          </time>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-2 group-hover:text-blue-600 line-clamp-2">
            {post.title.rendered}
          </h3>

          <p className="text-gray-600 dark:text-gray-300 text-sm mt-2 line-clamp-3">
            {post.excerpt.rendered.replace(/<[^>]*>/g, '')}
          </p>

          <div className="mt-4 text-blue-600 font-semibold group-hover:underline">
            اقرأ المزيد →
          </div>
        </div>
      </article>
    </Link>
  );
}
```

### 2. Search Component

```typescript
// app/src/components/SearchBar.tsx
import React, { useState, useCallback, useRef, useEffect } from 'react';
import { useFetch } from '@/hooks/useFetch';
import { Search, X } from 'lucide-react';

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [results, setResults] = useState<any[]>([]);
  const searchRef = useRef<HTMLDivElement>(null);
  
  const { data: searchResults } = useFetch(
    query.length > 2 ? `/wp-json/wp/v2/posts?search=${encodeURIComponent(query)}&per_page=5` : null
  );

  useEffect(() => {
    if (searchResults) setResults(searchResults);
  }, [searchResults]);

  const handleClickOutside = useCallback((e: MouseEvent) => {
    if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
      setIsOpen(false);
    }
  }, []);

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [handleClickOutside]);

  return (
    <div ref={searchRef} className="relative w-full max-w-md">
      <div className="relative flex items-center">
        <input
          type="text"
          placeholder="ابحث عن..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
        />

        {query ? (
          <button
            onClick={() => {
              setQuery('');
              setResults([]);
            }}
            className="absolute left-3 text-gray-500 hover:text-gray-700"
          >
            <X size={20} />
          </button>
        ) : (
          <Search className="absolute left-3 text-gray-500" size={20} />
        )}
      </div>

      {/* Dropdown Results */}
      {isOpen && results.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-50">
          {results.map((result) => (
            <a
              key={result.id}
              href={`/news/${result.id}`}
              className="block p-3 hover:bg-gray-100 dark:hover:bg-gray-700 border-b last:border-b-0"
            >
              <div className="font-semibold text-sm text-gray-900 dark:text-white">
                {result.title.rendered.replace(/<[^>]*>/g, '')}
              </div>
              <p className="text-xs text-gray-500 mt-1 line-clamp-1">
                {result.excerpt.rendered.replace(/<[^>]*>/g, '')}
              </p>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
```

### 3. Header Component

```typescript
// app/src/components/sections/Header.tsx
import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import SearchBar from '@/components/SearchBar';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  const navigation = [
    { name: 'الرئيسية', href: '/' },
    { name: 'عن الولاية', href: '/about' },
    { name: 'الخدمات', href: '/services' },
    { name: 'الأخبار', href: '/news' },
    { name: 'الاستثمار', href: '/investment' },
    { name: 'السياحة', href: '/tourism' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/logo.png"
              alt="تيارت"
              width={50}
              height={50}
              className="ml-2"
            />
            <span className="text-2xl font-bold text-gray-900 dark:text-white">
              ولاية تيارت
            </span>
          </Link>

          {/* Search Bar (Desktop) */}
          <div className="hidden md:flex flex-1 mx-8">
            <SearchBar />
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            {/* Theme Toggle */}
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
              aria-label="تبديل المظهر"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {/* Menu Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
              aria-label="تبديل القائمة"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className={`${isMenuOpen ? 'block' : 'hidden'} md:block py-4 md:py-0 border-t md:border-t-0 border-gray-200 dark:border-gray-800`}>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-6">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="block px-3 py-2 rounded-lg text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </nav>

        {/* Search Bar (Mobile) */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200 dark:border-gray-800">
            <SearchBar />
          </div>
        )}
      </div>
    </header>
  );
}
```

### 4. Footer Component

```typescript
// app/src/components/sections/Footer.tsx
import React from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin, Globe } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-lg font-bold mb-4">عن ولاية تيارت</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              البوابة الإلكترونية الرسمية لولاية تيارت، توفر خدمات إلكترونية متكاملة للمواطنين والمستثمرين.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">روابط سريعة</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link href="/about" className="hover:text-white transition">عن الولاية</Link></li>
              <li><Link href="/services" className="hover:text-white transition">الخدمات</Link></li>
              <li><Link href="/investment" className="hover:text-white transition">الاستثمار</Link></li>
              <li><Link href="/news" className="hover:text-white transition">الأخبار</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-lg font-bold mb-4">معلومات قانونية</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link href="/privacy" className="hover:text-white transition">سياسة الخصوصية</Link></li>
              <li><Link href="/terms" className="hover:text-white transition">شروط الاستخدام</Link></li>
              <li><Link href="/contact" className="hover:text-white transition">اتصل بنا</Link></li>
              <li><Link href="/sitemap" className="hover:text-white transition">خريطة الموقع</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-4">تواصل معنا</h3>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-1 flex-shrink-0" />
                <span>ولاية تيارت، الجزائر</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} />
                <span>+213 46 21 52 29</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} />
                <span>contact@tiaret.dz</span>
              </li>
              <li className="flex items-center gap-2">
                <Globe size={16} />
                <span>www.tiaret.dz</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <hr className="border-gray-800 my-8" />

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row items-center justify-between text-gray-400 text-sm">
          <div>
            © {currentYear} ولاية تيارت. جميع الحقوق محفوظة.
          </div>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition">Facebook</a>
            <a href="#" className="hover:text-white transition">Twitter</a>
            <a href="#" className="hover:text-white transition">LinkedIn</a>
            <a href="#" className="hover:text-white transition">YouTube</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
```

---

## 🪝 Hooks مخصصة

### 1. useFetch Hook

```typescript
// app/src/hooks/useFetch.ts
import { useState, useEffect, useCallback } from 'react';

interface UseFetchState<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
}

export function useFetch<T = any>(url: string | null): UseFetchState<T> {
  const [state, setState] = useState<UseFetchState<T>>({
    data: null,
    loading: true,
    error: null,
  });

  const fetchData = useCallback(async () => {
    if (!url) {
      setState({ data: null, loading: false, error: null });
      return;
    }

    setState({ data: null, loading: true, error: null });

    try {
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setState({ data, loading: false, error: null });
    } catch (error) {
      setState({
        data: null,
        loading: false,
        error: error instanceof Error ? error : new Error('Unknown error'),
      });
    }
  }, [url]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return state;
}
```

### 2. useLocalStorage Hook

```typescript
// app/src/hooks/useLocalStorage.ts
import { useState, useEffect } from 'react';

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(initialValue);

  // Return a wrapped version of useState's setter function that
  // persists the new value to localStorage
  const setValue = (value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    try {
      if (typeof window !== 'undefined') {
        const item = window.localStorage.getItem(key);
        if (item) {
          setStoredValue(JSON.parse(item));
        }
      }
    } catch (error) {
      console.log(error);
    }
  }, [key]);

  return [storedValue, setValue] as const;
}
```

### 3. useDebounce Hook

```typescript
// app/src/hooks/useDebounce.ts
import { useState, useEffect } from 'react';

export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}
```

---

## 🎨 أنماط التصميم

### 1. معايير Tailwind CSS

```css
/* الألوان الأساسية */
Primary: blue-600 (لروابط وأزرار الإجراء)
Secondary: gray-500 (نصوص ثانوية)
Success: green-600 (رسائل نجاح)
Warning: yellow-600 (تنبيهات)
Danger: red-600 (أخطاء)
Dark: gray-900 (خلفيات مظلمة)
Light: gray-50 (خلفيات فاتحة)

/* الفراغات */
Container Padding: px-4
Section Padding: py-16
Gap Between Items: gap-8
Card Padding: p-6

/* الـ Border Radius */
Small: rounded-lg (للعناصر الصغيرة)
Medium: rounded-xl (للعناصر المتوسطة)
Large: rounded-2xl (للعناصر الكبيرة)

/* الظلال */
Base: shadow-lg
Hover: shadow-xl
Focus: ring-2 ring-blue-500
```

### 2. Typography Scale

```
Heading 1: text-5xl md:text-6xl font-bold
Heading 2: text-4xl font-bold
Heading 3: text-3xl font-bold
Heading 4: text-2xl font-semibold
Heading 5: text-xl font-semibold
Heading 6: text-lg font-semibold
Body: text-base
Small: text-sm
Tiny: text-xs
```

### 3. Button Styles

```typescript
// Primary Button
<button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
  الفعل الأساسي
</button>

// Secondary Button
<button className="bg-gray-200 text-gray-900 px-6 py-2 rounded-lg hover:bg-gray-300 transition-colors">
  الفعل الثانوي
</button>

// Outline Button
<button className="border-2 border-blue-600 text-blue-600 px-6 py-2 rounded-lg hover:bg-blue-600 hover:text-white transition-colors">
  زر الحدود
</button>
```

---

## 📱 Responsive Design

```
Breakpoints:
sm:  640px  (الهواتف الصغيرة)
md:  768px  (الأجهزة اللوحية)
lg:  1024px (أجهزة الكمبيوتر المحمولة)
xl:  1280px (أجهزة الكمبيوتر المكتبية)
2xl: 1536px (الشاشات الكبيرة)

مثال الشبكة:
grid-cols-1      // هاتف
md:grid-cols-2   // جهاز لوحي
lg:grid-cols-3   // كمبيوتر محمول
xl:grid-cols-4   // كمبيوتر مكتبي
```

---

## 🌙 Dark Mode

```typescript
// استخدام next-themes
import { useTheme } from 'next-themes';

export default function MyComponent() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
      <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
        تبديل المظهر
      </button>
    </div>
  );
}
```

---

## 📝 نصائح عملية

```
✅ DO:
✓ استخدم المكونات القابلة لإعادة الاستخدام
✓ فصل الاهتمامات (Separation of Concerns)
✓ استخدم TypeScript للأمان من الأخطاء
✓ اختبر المكونات في الوضع المظلم
✓ تأكد من الأداء على الأجهزة المحمولة
✓ استخدم lazy loading للصور الثقيلة

❌ DON'T:
✗ لا تستخدم inline styles
✗ لا تتجاهل props validation
✗ لا تستخدم magic numbers
✗ لا تخلط بين الحجوم المختلفة
✗ لا تنسى اختبار a11y (Accessibility)
✗ لا تترك console.logs في الكود الإنتاجي
```

---

**آخر تحديث:** 10 أبريل 2026  
**الإصدار:** 1.0  
**الحالة:** 🟢 جاهز للاستخدام

