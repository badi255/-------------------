import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Facebook,
  Twitter,
  Youtube,
  Instagram,
  Send,
  ExternalLink,
} from 'lucide-react';

const quickLinks = [
  { label: 'الرئيسية', href: '#hero' },
  { label: 'عن الولاية', href: '#about' },
  { label: 'الأخبار', href: '#news' },
  { label: 'الخدمات', href: '#services' },
  { label: 'السياحة', href: '#tourism' },
];

const services = [
  { label: 'الحالة المدنية', href: '#' },
  { label: 'الشباك الإلكتروني', href: '#' },
  { label: 'الصفقات العمومية', href: '#' },
  { label: 'شكاوى وعرائض', href: '#' },
  { label: 'الاستثمار', href: '#' },
];

const externalLinks = [
  { label: 'الحكومة الجزائرية', href: '#' },
  { label: 'وزارة الداخلية', href: '#' },
  { label: 'الديوان الوطني للإحصائيات', href: '#' },
  { label: 'الخزينة العامة', href: '#' },
];

export function Footer() {
  return (
    <footer id="footer" className="bg-slate-900 text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* About Column */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">تي</span>
              </div>
              <div>
                <h3 className="font-bold text-lg">ولاية تيارت</h3>
                <p className="text-slate-400 text-sm">الموقع الرسمي</p>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              ولاية تيارت.. عاصمة الهضاب العليا ومهد الحضارات القديمة، تجمع
              بين الأصالة التاريخية والتطور الحديث
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-slate-400">
                <MapPin className="w-4 h-4 text-amber-500" />
                <span>تيارت، الجزائر</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-400">
                <Phone className="w-4 h-4 text-amber-500" />
                <span>+213 46 XX XX XX</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-400">
                <Mail className="w-4 h-4 text-amber-500" />
                <span>contact@tiaret.gov.dz</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-400">
                <Clock className="w-4 h-4 text-amber-500" />
                <span>الأحد - الخميس: 8:00 - 16:30</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-6">روابط سريعة</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-amber-500 transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-lg mb-6">الخدمات</h4>
            <ul className="space-y-3">
              {services.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-amber-500 transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-bold text-lg mb-6">النشرة البريدية</h4>
            <p className="text-slate-400 text-sm mb-4">
              اشترك في نشرتنا البريدية ليصلك آخر الأخبار والإعلانات
            </p>
            <div className="flex gap-2 mb-6">
              <Input
                type="email"
                placeholder="بريدك الإلكتروني"
                className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
              />
              <Button className="bg-amber-600 hover:bg-amber-700 px-3">
                <Send className="w-4 h-4" />
              </Button>
            </div>
            <h4 className="font-bold text-sm mb-4">تابعنا على</h4>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-amber-600 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-amber-600 transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-amber-600 transition-colors"
              >
                <Youtube className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-amber-600 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <Separator className="my-10 bg-slate-800" />

        {/* External Links */}
        <div className="flex flex-wrap justify-center gap-6 mb-8">
          {externalLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-slate-400 hover:text-amber-500 transition-colors text-sm flex items-center gap-1"
            >
              {link.label}
              <ExternalLink className="w-3 h-3" />
            </a>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-slate-950 py-4">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
            <p>© 2026 ولاية تيارت. جميع الحقوق محفوظة.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-amber-500 transition-colors">
                سياسة الخصوصية
              </a>
              <a href="#" className="hover:text-amber-500 transition-colors">
                شروط الاستخدام
              </a>
              <a href="#" className="hover:text-amber-500 transition-colors">
                خريطة الموقع
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
