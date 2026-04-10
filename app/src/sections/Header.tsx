import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';
import {
  Menu,
  ChevronDown,
  Home,
  Building2,
  TrendingUp,
  Briefcase,
  FileText,
  Monitor,
  Heart,
  MessageSquare,
  Phone,
  Moon,
  Sun,
  Search,
} from 'lucide-react';

const navItems = [
  { label: 'الرئيسية', href: '#hero', icon: Home },
  {
    label: 'الولاية',
    href: '#about',
    icon: Building2,
    children: [
      { label: 'نبذة تاريخية', href: '#about' },
      { label: 'الموقع الجغرافي', href: '#about' },
      { label: 'التقسيم الإداري', href: '#about' },
    ],
  },
  { label: 'التنمية المحلية', href: '#services', icon: TrendingUp },
  { label: 'الاستثمار', href: '#services', icon: Briefcase },
  { label: 'الصفقات العمومية', href: '#news', icon: FileText },
  { label: 'الشباك الإلكتروني', href: '#services', icon: Monitor },
  { label: 'السياحة', href: '#tourism', icon: Heart },
  { label: 'شكاوى وعرائض', href: '#footer', icon: MessageSquare },
  { label: 'اتصل بنا', href: '#footer', icon: Phone },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-lg shadow-lg'
          : 'bg-transparent'
      }`}
    >
      {/* Top Bar */}
      <div
        className={`bg-gradient-to-r from-amber-800 to-amber-700 text-white transition-all duration-300 ${
          isScrolled ? 'h-0 overflow-hidden' : 'h-10'
        }`}
      >
        <div className="container mx-auto px-4 h-full flex items-center justify-between text-sm">
          <div className="flex items-center gap-4">
            <span>الجمعة، 10 أبريل 2026</span>
            <span className="hidden md:inline">|</span>
            <span className="hidden md:inline">الجمهورية الجزائرية الديمقراطية الشعبية</span>
          </div>
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:text-amber-100 hover:bg-white/10"
            >
              الحالة المدنية عن بعد
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:text-amber-100 hover:bg-white/10"
            >
              English
            </Button>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-3">
            <div className="w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-amber-600 to-amber-800 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-lg md:text-xl">تي</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="font-bold text-lg md:text-xl text-amber-900 dark:text-amber-100 leading-tight">
                ولاية تيارت
              </h1>
              <p className="text-xs text-muted-foreground">الموقع الرسمي</p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) =>
              item.children ? (
                <DropdownMenu key={item.label}>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      className="flex items-center gap-1 text-foreground hover:text-amber-700 hover:bg-amber-50"
                    >
                      {item.label}
                      <ChevronDown className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48">
                    {item.children.map((child) => (
                      <DropdownMenuItem key={child.label} asChild>
                        <a
                          href={child.href}
                          className="cursor-pointer text-right"
                        >
                          {child.label}
                        </a>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button
                  key={item.label}
                  variant="ghost"
                  asChild
                  className="text-foreground hover:text-amber-700 hover:bg-amber-50"
                >
                  <a href={item.href}>{item.label}</a>
                </Button>
              )
            )}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="hidden md:flex"
            >
              {isDark ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="hidden md:flex"
            >
              <Search className="w-5 h-5" />
            </Button>

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <div className="flex flex-col gap-4 mt-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-amber-600 to-amber-800 rounded-xl flex items-center justify-center">
                      <span className="text-white font-bold text-xl">تي</span>
                    </div>
                    <div>
                      <h2 className="font-bold text-lg">ولاية تيارت</h2>
                      <p className="text-sm text-muted-foreground">
                        الموقع الرسمي
                      </p>
                    </div>
                  </div>
                  {navItems.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-amber-50 transition-colors"
                    >
                      <item.icon className="w-5 h-5 text-amber-600" />
                      <span>{item.label}</span>
                    </a>
                  ))}
                  <div className="border-t pt-4 mt-4">
                    <Button
                      variant="outline"
                      className="w-full justify-start gap-2"
                      onClick={toggleTheme}
                    >
                      {isDark ? (
                        <>
                          <Sun className="w-5 h-5" />
                          الوضع النهاري
                        </>
                      ) : (
                        <>
                          <Moon className="w-5 h-5" />
                          الوضع الليلي
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
