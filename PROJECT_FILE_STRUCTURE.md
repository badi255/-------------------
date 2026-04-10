# 📁 خريطة المشروع الكاملة | Project File Structure

**الإصدار:** 1.0  
**التاريخ:** 10 أبريل 2026  
**الغرض:** دليل شامل لبنية الملفات والمجلدات

---

## 🏗️ البنية الأساسية للمشروع

```
موقع-تيارت-مع-تحسين/
│
├── 📄 README.md (دليل البدء السريع)
├── 📄 DEVELOPMENT_STRATEGY.md (✅ الخطة الاستراتيجية الشاملة)
├── 📄 IMPLEMENTATION_ROADMAP.md (✅ خارطة الطريق التفصيلية)
├── 📄 CRITICAL_RECOMMENDATIONS.md (✅ التوصيات الحاسمة)
├── 📄 REACT_COMPONENTS_TEMPLATE.md (✅ نموذج المكونات)
├── 📄 PROJECT_FILE_STRUCTURE.md (هذا الملف)
├── 📄 msilawilaya_technical_analysis.md (التحليل الحالي)
│
├── 🗂️ app/ (Front-end Application - React/Next.js 15)
│   ├── 📄 package.json
│   ├── 📄 tsconfig.json
│   ├── 📄 tailwind.config.js
│   ├── 📄 postcss.config.js
│   ├── 📄 vite.config.ts
│   ├── 📄 eslint.config.js
│   ├── 📄 .env.example
│   ├── 📄 .gitignore
│   ├── 📄 components.json
│   │
│   ├── 🗂️ src/
│   │   ├── 🗂️ app/ (Next.js App Router)
│   │   │   ├── 📄 layout.tsx (Root layout)
│   │   │   ├── 📄 page.tsx (Home page)
│   │   │   ├── 📄 globals.css
│   │   │   └── 📄 loading.tsx
│   │   │
│   │   ├── 🗂️ pages/ (Alternative pages structure)
│   │   │   ├── 📄 index.tsx
│   │   │   ├── 📄 about.tsx
│   │   │   ├── 📄 news.tsx
│   │   │   ├── 📄 [id].tsx (Dynamic routes)
│   │   │   ├── 📄 services.tsx
│   │   │   ├── 📄 contact.tsx
│   │   │   ├── 📄 tourism.tsx
│   │   │   ├── 📄 investment.tsx
│   │   │   └── 📄 404.tsx (Not found page)
│   │   │
│   │   ├── 🗂️ components/
│   │   │   ├── 🗂️ sections/ (Page sections)
│   │   │   │   ├── 📄 Header.tsx (Navigation bar)
│   │   │   │   ├── 📄 Footer.tsx (Footer section)
│   │   │   │   ├── 📄 HeroSection.tsx (Hero banner)
│   │   │   │   ├── 📄 StatisticsSection.tsx (Stats)
│   │   │   │   ├── 📄 ServicesSection.tsx (Services)
│   │   │   │   ├── 📄 NewsSection.tsx (News blocks)
│   │   │   │   ├── 📄 TourismSection.tsx (Tourism info)
│   │   │   │   ├── 📄 AboutSection.tsx (About info)
│   │   │   │   └── 📄 QuickLinks.tsx (Quick links)
│   │   │   │
│   │   │   ├── 🗂️ ui/ (shadcn/ui components)
│   │   │   │   ├── 📄 button.tsx
│   │   │   │   ├── 📄 card.tsx
│   │   │   │   ├── 📄 input.tsx
│   │   │   │   ├── 📄 textarea.tsx
│   │   │   │   ├── 📄 dialog.tsx
│   │   │   │   ├── 📄 dropdown-menu.tsx
│   │   │   │   ├── 📄 tabs.tsx
│   │   │   │   ├── 📄 badge.tsx
│   │   │   │   ├── 📄 alert.tsx
│   │   │   │   └── ... (more UI components)
│   │   │   │
│   │   │   ├── 📄 ArticleCard.tsx (News card)
│   │   │   ├── 📄 SearchBar.tsx (Search component)
│   │   │   ├── 📄 LoadingSpinner.tsx (Loading indicator)
│   │   │   ├── 📄 ErrorBoundary.tsx (Error handling)
│   │   │   ├── 📄 Pagination.tsx (Page navigation)
│   │   │   ├── 📄 Breadcrumb.tsx (Navigation trail)
│   │   │   ├── 📄 SocialShare.tsx (Social sharing)
│   │   │   └── 📄 Newsletter.tsx (Newsletter signup)
│   │   │
│   │   ├── 🗂️ hooks/ (Custom hooks)
│   │   │   ├── 📄 useFetch.ts (Data fetching)
│   │   │   ├── 📄 useLocalStorage.ts (Storage hook)
│   │   │   ├── 📄 useDebounce.ts (Debounce hook)
│   │   │   ├── 📄 useBreadcrumbs.ts (Breadcrumb logic)
│   │   │   ├── 📄 usePagination.ts (Pagination logic)
│   │   │   ├── 📄 useSearchParams.ts (URL params)
│   │   │   └── 📄 useInfiniteScroll.ts (Infinite scroll)
│   │   │
│   │   ├── 🗂️ lib/ (Utilities & helpers)
│   │   │   ├── 📄 utils.ts (Common utilities)
│   │   │   ├── 📄 api.ts (API client setup)
│   │   │   ├── 📄 formatters.ts (Date, number formatting)
│   │   │   ├── 📄 validators.ts (Form validation)
│   │   │   ├── 📄 constants.ts (Constants & config)
│   │   │   ├── 📄 classnames.ts (Classnames helper)
│   │   │   └── 📄 storage.ts (Storage utilities)
│   │   │
│   │   ├── 🗂️ styles/ (Global styles)
│   │   │   ├── 📄 globals.css (Global styles)
│   │   │   ├── 📄 theme.css (Theme variables)
│   │   │   └── 📄 animations.css (Animations)
│   │   │
│   │   ├── 🗂️ types/ (TypeScript types)
│   │   │   ├── 📄 index.ts (Type exports)
│   │   │   ├── 📄 api.ts (API types)
│   │   │   ├── 📄 components.ts (Component types)
│   │   │   └── 📄 forms.ts (Form types)
│   │   │
│   │   ├── 🗂️ contexts/ (React contexts)
│   │   │   ├── 📄 ThemeContext.tsx (Theme provider)
│   │   │   ├── 📄 AuthContext.tsx (Auth provider)
│   │   │   └── 📄 LanguageContext.tsx (Language provider)
│   │   │
│   │   ├── 🗂️ store/ (State management - Zustand)
│   │   │   ├── 📄 useAppStore.ts (Global app state)
│   │   │   ├── 📄 useUIStore.ts (UI state)
│   │   │   └── 📄 useAuthStore.ts (Auth state)
│   │   │
│   │   ├── 🗂️ public/ (Static assets)
│   │   │   ├── 🗂️ images/
│   │   │   │   ├── 📄 logo.png
│   │   │   │   ├── 📄 hero-bg.jpg
│   │   │   │   ├── 📄 placeholder.jpg
│   │   │   │   └── 🗂️ icons/ (SVG icons)
│   │   │   │
│   │   │   ├── 🗂️ fonts/ (Custom fonts)
│   │   │   │   ├── 📄 DurusArabic.woff2
│   │   │   │   └── 📄 CalSans.woff2
│   │   │   │
│   │   │   ├── 📄 robots.txt (SEO)
│   │   │   ├── 📄 sitemap.xml (SEO)
│   │   │   ├── 📄 manifest.json (PWA)
│   │   │   └── 📄 favicon.ico (Favicon)
│   │   │
│   │   └── 📄 main.tsx (Entry point)
│   │
│   └── 🗂️ __tests__/ (Tests)
│       ├── 📄 setup.ts (Test setup)
│       ├── 🗂️ unit/
│       │   ├── 📄 hooks.test.ts
│       │   ├── 📄 utils.test.ts
│       │   └── 📄 formatters.test.ts
│       │
│       ├── 🗂️ integration/
│       │   ├── 📄 api.test.ts
│       │   └── 📄 components.test.tsx
│       │
│       └── 🗂️ e2e/ (Cypress tests)
│           ├── 📄 home.cy.ts
│           ├── 📄 search.cy.ts
│           └── 📄 navigation.cy.ts
│
├── 🗂️ wordpress/ (Back-end - WordPress)
│   ├── 📄 wp-config.php
│   ├── 📄 wp-config-docker.php
│   ├── 📄 .env.example
│   │
│   ├── 🗂️ wp-content/
│   │   ├── 🗂️ themes/
│   │   │   └── 🗂️ msilawilaya-custom/
│   │   │       ├── 📄 style.css
│   │   │       ├── 📄 functions.php
│   │   │       ├── 📄 index.php
│   │   │       ├── 🗂️ inc/
│   │   │       │   ├── 📄 rest-api.php (Custom API routes)
│   │   │       │   ├── 📄 helpers.php (Helper functions)
│   │   │       │   ├── 📄 security.php (Security functions)
│   │   │       │   └── 📄 maintenance.php (Maintenance functions)
│   │   │       │
│   │   │       ├── 🗂️ template-parts/
│   │   │       │   ├── 📄 header.php
│   │   │       │   └── 📄 footer.php
│   │   │       │
│   │   │       └── 🗂️ assets/ (Minimal assets)
│   │   │           ├── 🗂️ css/
│   │   │           └── 🗂️ js/
│   │   │
│   │   ├── 🗂️ plugins/
│   │   │   ├── 🗂️ msilawilaya-functionality/
│   │   │   │   ├── 📄 plugin.php (Plugin header)
│   │   │   │   ├── 📄 functions.php
│   │   │   │   │
│   │   │   │   ├── 🗂️ inc/
│   │   │   │   │   ├── 📄 custom-post-types.php
│   │   │   │   │   ├── 📄 custom-taxonomies.php
│   │   │   │   │   ├── 📄 acf-fields.php
│   │   │   │   │   ├── 📄 rest-endpoints.php
│   │   │   │   │   └── 📄 api-routes.php
│   │   │   │   │
│   │   │   │   ├── 🗂️ migrations/
│   │   │   │   │   ├── 📄 001_initial_setup.sql
│   │   │   │   │   ├── 📄 002_add_custom_tables.sql
│   │   │   │   │   └── 📄 003_optimize_indexes.sql
│   │   │   │   │
│   │   │   │   ├── 🗂️ assets/
│   │   │   │   │   ├── 🗂️ css/
│   │   │   │   │   └── 🗂️ js/
│   │   │   │   │
│   │   │   │   └── 📄 README.md
│   │   │   │
│   │   │   ├── 🗂️ advanced-custom-fields/
│   │   │   ├── 🗂️ yoast-seo/ / rank-math/
│   │   │   ├── 🗂️ wordfence/
│   │   │   └── (Essential plugins only)
│   │   │
│   │   └── 🗂️ uploads/ (Media files)
│   │       └── (Auto-generated by WordPress)
│   │
│   ├── 🗂️ database/
│   │   ├── 📄 structure.sql (Database schema)
│   │   ├── 📄 seed-data.sql (Initial data)
│   │   ├── 🗂️ migrations/
│   │   │   ├── 📄 001_create_tables.sql
│   │   │   ├── 📄 002_add_indexes.sql
│   │   │   ├── 📄 003_partition_tables.sql
│   │   │   └── 📄 004_create_custom_tables.sql
│   │   │
│   │   └── 🗂️ backups/
│   │       ├── 📄 msilawilaya_backup_20260410.sql.gz
│   │       └── (Daily backups)
│   │
│   └── 📄 README.md (Backend documentation)
│
├── 🗂️ docker/ (Docker configuration)
│   ├── 📄 Dockerfile (App container)
│   ├── 📄 docker-compose.yml (Production)
│   ├── 📄 docker-compose.dev.yml (Development)
│   ├── 🗂️ nginx/ (Web server config)
│   │   ├── 📄 Dockerfile
│   │   ├── 📄 nginx.conf
│   │   └── 📄 conf.d/default.conf
│   │
│   ├── 🗂️ php/ (PHP config)
│   │   ├── 📄 Dockerfile
│   │   └── 📄 php.ini
│   │
│   └── 🗂️ mysql/ (Database config)
│       ├── 📄 Dockerfile
│       └── 📄 my.cnf
│
├── 🗂️ scripts/ (Automation scripts)
│   ├── 📄 deploy.sh (Deployment script)
│   ├── 📄 migrate.sh (Database migration)
│   ├── 📄 backup.sh (Backup script)
│   ├── 📄 restore.sh (Restore script)
│   ├── 📄 setup.sh (Initial setup)
│   ├── 📄 health-check.sh (Health monitoring)
│   ├── 📄 smoke-tests.sh (Quick tests)
│   └── 📄 cleanup.sh (Cleanup script)
│
├── 🗂️ .github/ (GitHub workflows)
│   └── 🗂️ workflows/
│       ├── 📄 ci.yml (Build & test)
│       ├── 📄 deploy.yml (Auto-deploy)
│       ├── 📄 security.yml (Security scan)
│       └── 📄 lighthouse.yml (Performance audit)
│
├── 🗂️ docs/ (Documentation)
│   ├── 📄 README.md (Main documentation)
│   ├── 📄 ARCHITECTURE.md (System architecture)
│   ├── 📄 API.md (API documentation)
│   ├── 📄 DATABASE.md (Database documentation)
│   ├── 📄 DEPLOYMENT.md (Deployment guide)
│   ├── 📄 TROUBLESHOOTING.md (Troubleshooting guide)
│   ├── 📄 MAINTENANCE.md (Maintenance procedures)
│   ├── 📄 SECURITY.md (Security guidelines)
│   ├── 📄 PERFORMANCE.md (Performance optimization)
│   └── 📄 CONTRIBUTING.md (Contribution guidelines)
│
├── 🗂️ config/ (Configuration files)
│   ├── 📄 environment.ts (Environment config)
│   ├── 📄 database.ts (Database config)
│   ├── 📄 cache.ts (Cache config)
│   ├── 📄 security.ts (Security config)
│   └── 📄 api.ts (API config)
│
├── 🗂️ tests/ (Test files)
│   ├── 🗂️ unit/
│   ├── 🗂️ integration/
│   ├── 🗂️ e2e/
│   └── 🗂️ performance/
│
├── 🗂️ logs/ (Application logs)
│   ├── 📄 app.log (Application logs)
│   ├── 📄 error.log (Error logs)
│   ├── 📄 access.log (Access logs)
│   └── (Auto-generated)
│
├── 🗂️ cache/ (Cache files)
│   └── (Auto-generated)
│
├── 📄 .env.production (Production variables)
├── 📄 .env.staging (Staging variables)
├── 📄 .env.development (Development variables)
├── 📄 .gitignore (Git ignore rules)
├── 📄 docker-compose.yml (Docker compose)
├── 📄 Makefile (Common tasks)
├── 📄 LICENSE (MIT License)
└── 📄 .renovaterc (Dependency updates)
```

---

## 📄 وصف الملفات الرئيسية

### Root Level Files:

```
README.md
  ├─ الغرض: دليل البدء السريع
  ├─ المحتوى: تثبيت، تشغيل، الأوامر الأساسية
  └─ الاستخدام: لكل شخص جديد يريد فهم المشروع

DEVELOPMENT_STRATEGY.md
  ├─ الغرض: الخطة الاستراتيجية الشاملة
  ├─ المحتوى: التحليل، المتطلبات، المراحل
  └─ الاستخدام: للقادة والمديرين

IMPLEMENTATION_ROADMAP.md
  ├─ الغرض: خريطة الطريق العملية
  ├─ المحتوى: جداول زمنية، مهام يومية
  └─ الاستخدام: لفريق التطوير

CRITICAL_RECOMMENDATIONS.md
  ├─ الغرض: التوصيات والملاحظات الهامة
  ├─ المحتوى: الأولويات الحاسمة والتحذيرات
  └─ الاستخدام: للمديرين والمطورين الرئيسيين

REACT_COMPONENTS_TEMPLATE.md
  ├─ الغرض: نموذج عملي للمكونات
  ├─ المحتوى: كود جاهز، أمثلة، أنماط
  └─ الاستخدام: للمطورين الأماميين
```

---

## 🗂️ هيكل App (React/Next.js)

### `app/src/` Structure:

```
src/
├── app/             → Next.js App Router (pages نهائية)
├── pages/           → صفحات قابلة للتشغيل
├── components/      → مكونات React
│   ├── sections/   → أقسام الصفحات (Header, Footer, etc.)
│   ├── ui/         → مكونات UI الأساسية
│   └── ...
├── hooks/           → Hooks مخصصة
├── lib/             → دوال مساعدة (utilities)
├── styles/          → ملفات التنسيق العام
├── types/           → TypeScript types
├── contexts/        → React contexts
├── store/           → State management (Zustand)
├── __tests__/       → ملفات الاختبار
└── main.tsx         → نقطة الدخول
```

---

## 🗂️ هيكل WordPress

### `wordpress/wp-content/` Structure:

```
wp-content/
├── themes/
│   └── msilawilaya-custom/  → Theme مخصص (داخلي فقط)
│       ├── inc/
│       │   ├── rest-api.php
│       │   ├── helpers.php
│       │   └── security.php
│       └── ...
│
├── plugins/
│   ├── msilawilaya-functionality/  → Plugin مخصص
│   │   ├── plugin.php
│   │   ├── inc/
│   │   │   ├── custom-post-types.php
│   │   │   ├── custom-taxonomies.php
│   │   │   └── rest-endpoints.php
│   │   └── migrations/
│   │
│   └── (Essential plugins only)
│       ├── advanced-custom-fields/
│       ├── yoast-seo/ or rank-math/
│       └── wordfence/
│
└── uploads/  → صور وملفات (auto-generated)
```

---

## 🧪 هيكل الاختبارات

### `__tests__/` و `tests/` Structure:

```
__tests__/ (في app)
├── unit/            → اختبارات وحدة
│   ├── hooks.test.ts
│   ├── utils.test.ts
│   └── formatters.test.ts
│
├── integration/      → اختبارات تكاملية
│   ├── api.test.ts
│   └── components.test.tsx
│
└── e2e/ (Cypress)    → اختبارات end-to-end
    ├── home.cy.ts
    ├── search.cy.ts
    └── navigation.cy.ts

tests/ (Root level)
├── unit/
├── integration/
├── e2e/
└── performance/
```

---

## 📊 أولويات الملفات

### Critical ⚠️ (يجب إنشاء أولاً):

```
1. DEVELOPMENT_STRATEGY.md     ✅ تم إنشاء
2. IMPLEMENTATION_ROADMAP.md   ✅ تم إنشاء
3. CRITICAL_RECOMMENDATIONS.md ✅ تم إنشاء
4. app/src/components/         → قريباً
5. wordpress/wp-content/       → قريباً
6. docker/                     → قريباً
```

### Important 📋 (يجب إنشاء لاحقاً):

```
7. REACT_COMPONENTS_TEMPLATE.md ✅ تم إنشاء
8. docs/API.md
9. docs/DATABASE.md
10. docker-compose.yml
11. .github/workflows/
```

### Optional 💡 (يمكن إنشاء لاحقاً):

```
12. tests/
13. config/
14. scripts/
15. logs/
16. cache/
```

---

## 🚀 الخطوات السريعة لبدء المشروع

### 1. Clone من Git:

```bash
git clone https://github.com/tiaret-wilaya/website.git
cd website
```

### 2. إعداد المتغيرات:

```bash
# Frontend
cp app/.env.example app/.env.development

# Backend
# (إذا كان موجوداً)
cp wordpress/.env.example wordpress/.env.development
```

### 3. تثبيت الاعتماديات:

```bash
# Frontend
cd app
npm install

# Backend (إذا لزم)
# composer install
```

### 4. تشغيل التطوير:

```bash
# Frontend (من المجلد app)
npm run dev

# Backend
# docker-compose -f docker-compose.dev.yml up
```

---

## 📝 معايير الملفات

### File Naming:

```
Components:      PascalCase.tsx      (HeroSection.tsx)
Hooks:          camelCase.ts        (useFetch.ts)
Utils:          camelCase.ts        (formatters.ts)
Types:          PascalCase.ts       (Types.ts)
Tests:          *.test.ts or *.spec.ts
Styles:         kebab-case.css      (globals.css)
```

### File Size Guidelines:

```
Components:     < 300 lines (التقسيم إذا زاد)
Hooks:          < 150 lines
Utils:          < 200 lines
Types:          < 100 lines
```

### Comment Guidelines:

```typescript
// استخدم comments للشرح المعقد فقط
// لا تعلق الواضح

// ✅ جيد:
// تصفية النتائج حسب الفئة
const filtered = items.filter(i => i.category === category);

// ❌ سيء:
// حلقة عبر العناصر
items.forEach(item => { ... });
```

---

## 🔄 Git Workflow

### Branch Strategy:

```
main                    (Production)
├─ release/1.0.0        (Release candidate)
└─ develop              (Integration)
   ├─ feature/auth      (Feature branch)
   ├─ feature/search    (Feature branch)
   ├─ bugfix/fix-xyz    (Bugfix branch)
   └─ hotfix/critical   (Hotfix branch)
```

### Commit Style:

```
feat(auth): implement JWT authentication
fix(search): resolve query timeout issue
docs(readme): update installation guide
test(home): add component tests
refactor(db): optimize queries
style(ui): update button styling
perf(cache): improve redis performance
chore(deps): update dependencies
```

---

## 📦 الملفات المهمة بمحتواها

### `.env.development`:

```env
# Frontend
VITE_API_URL=http://localhost:3000
VITE_APP_NAME="Tiaret Wilaya"
VITE_APP_VERSION="1.0.0"
VITE_ENABLE_DEBUG=true

# Analytics
VITE_GA_ID=null
VITE_GTM_ID=null
```

### `package.json`:

```json
{
  "name": "tiaret-wilaya-website",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "lint": "eslint .",
    "test": "jest",
    "test:watch": "jest --watch",
    "preview": "vite preview"
  }
}
```

### `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  }
}
```

---

## 🎯 Checklist للملفات المطلوبة

### Documentation:
- [x] README.md
- [x] DEVELOPMENT_STRATEGY.md
- [x] IMPLEMENTATION_ROADMAP.md
- [x] CRITICAL_RECOMMENDATIONS.md
- [x] REACT_COMPONENTS_TEMPLATE.md
- [ ] docs/API.md
- [ ] docs/DATABASE.md
- [ ] docs/DEPLOYMENT.md
- [ ] docs/ARCHITECTURE.md

### Code Structure:
- [ ] app/src/pages/
- [ ] app/src/components/
- [ ] app/src/hooks/
- [ ] app/src/lib/
- [ ] wordpress/wp-content/plugins/
- [ ] wordpress/database/

### Configuration:
- [ ] docker-compose.yml
- [ ] .github/workflows/
- [ ] scripts/
- [ ] config/

### Tests:
- [ ] Unit tests setup
- [ ] Integration tests setup
- [ ] E2E tests setup

---

**آخر تحديث:** 10 أبريل 2026  
**الإصدار:** 1.0  
**الحالة:** 🟢 جاهز للاستخدام

