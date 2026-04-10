import { useRef } from 'react';
import { Card } from '@/components/ui/card';
import {
  FileText,
  Building,
  GraduationCap,
  HeartPulse,
  TreePine,
  Truck,
  Users,
  Wallet,
  Briefcase,
  Scale,
  ArrowUpRight,
} from 'lucide-react';

const quickLinks = [
  {
    title: 'الحالة المدنية',
    description: 'طلبات البطاقة الوطنية وجواز السفر',
    icon: FileText,
    color: 'from-blue-500 to-blue-600',
    href: '#',
  },
  {
    title: 'البلدية',
    description: 'خدمات البلديات والتعمير',
    icon: Building,
    color: 'from-emerald-500 to-emerald-600',
    href: '#',
  },
  {
    title: 'التعليم',
    description: 'المدارس والجامعات والتكوين',
    icon: GraduationCap,
    color: 'from-violet-500 to-violet-600',
    href: '#',
  },
  {
    title: 'الصحة',
    description: 'المستشفيات والعيادات',
    icon: HeartPulse,
    color: 'from-rose-500 to-rose-600',
    href: '#',
  },
  {
    title: 'البيئة',
    description: 'حماية البيئة والتشجير',
    icon: TreePine,
    color: 'from-green-500 to-green-600',
    href: '#',
  },
  {
    title: 'النقل',
    description: 'المواصلات والطرقات',
    icon: Truck,
    color: 'from-orange-500 to-orange-600',
    href: '#',
  },
  {
    title: 'الشؤون الاجتماعية',
    description: 'الدعم الاجتماعي والرعاية',
    icon: Users,
    color: 'from-pink-500 to-pink-600',
    href: '#',
  },
  {
    title: 'المالية',
    description: 'الضرائب والرسوم',
    icon: Wallet,
    color: 'from-amber-500 to-amber-600',
    href: '#',
  },
  {
    title: 'الاستثمار',
    description: 'فرص الاستثمار والمشاريع',
    icon: Briefcase,
    color: 'from-cyan-500 to-cyan-600',
    href: '#',
  },
  {
    title: 'العدل',
    description: 'المحاكم والخدمات القانونية',
    icon: Scale,
    color: 'from-indigo-500 to-indigo-600',
    href: '#',
  },
];

export function QuickLinks() {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <section className="py-12 bg-gradient-to-b from-amber-50/50 to-white section-pattern">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
            الخدمات الإلكترونية
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            تصفح الخدمات الإلكترونية المتاحة للمواطنين والمستثمرين
          </p>
        </div>

        <div
          ref={scrollRef}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
        >
          {quickLinks.map((link) => (
            <Card
              key={link.title}
              className="group relative overflow-hidden cursor-pointer hover-lift border-0 shadow-md bg-white"
            >
              <a href={link.href} className="block p-5">
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${link.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                >
                  <link.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-foreground mb-1 group-hover:text-amber-700 transition-colors">
                  {link.title}
                </h3>
                <p className="text-xs text-muted-foreground line-clamp-2">
                  {link.description}
                </p>
                <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowUpRight className="w-4 h-4 text-amber-600" />
                </div>
              </a>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
