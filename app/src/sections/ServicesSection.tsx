import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Building2,
  FileCheck,
  GraduationCap,
  HeartPulse,
  Home,
  Scale,
  ShoppingBag,
  Tractor,
  TrendingUp,
  Truck,
  ArrowLeft,
} from 'lucide-react';

const services = [
  {
    title: 'الإدارة المحلية',
    description: 'خدمات البلديات والتعمير والسكن',
    icon: Building2,
    color: 'bg-blue-500',
    items: ['تراخيص البناء', 'السكن الاجتماعي', 'التعمير'],
  },
  {
    title: 'الوثائق الإدارية',
    description: 'استخراج الوثائق الرسمية والشهادات',
    icon: FileCheck,
    color: 'bg-emerald-500',
    items: ['البطاقة الوطنية', 'جواز السفر', 'الحالة المدنية'],
  },
  {
    title: 'التعليم والتكوين',
    description: 'المدارس والجامعات والتكوين المهني',
    icon: GraduationCap,
    color: 'bg-violet-500',
    items: ['التسجيل المدرسي', 'جامعة تيارت', 'التكوين المهني'],
  },
  {
    title: 'الصحة',
    description: 'المستشفيات والعيادات والخدمات الصحية',
    icon: HeartPulse,
    color: 'bg-rose-500',
    items: ['المستشفى الجامعي', 'العيادات', 'الصيدليات'],
  },
  {
    title: 'الفلاحة',
    description: 'دعم الفلاحين والتنمية الريفية',
    icon: Tractor,
    color: 'bg-green-600',
    items: ['الدعم الفلاحي', 'التقنيات الحديثة', 'التسويق'],
  },
  {
    title: 'الاستثمار',
    description: 'فرص الاستثمار والمشاريع التنموية',
    icon: TrendingUp,
    color: 'bg-amber-500',
    items: ['المنطقة الصناعية', 'الإجراءات', 'الحوافز'],
  },
  {
    title: 'التجارة',
    description: 'النشاط التجاري والأسواق',
    icon: ShoppingBag,
    color: 'bg-cyan-500',
    items: ['الأسواق', 'الرخص التجارية', 'حماية المستهلك'],
  },
  {
    title: 'النقل',
    description: 'المواصلات والطرقات والنقل العمومي',
    icon: Truck,
    color: 'bg-orange-500',
    items: ['الطرقات', 'النقل العمومي', 'المطار'],
  },
];

const digitalServices = [
  {
    title: 'الشباك الإلكتروني',
    description: 'تتبع المعاملات إلكترونياً',
    icon: FileCheck,
  },
  {
    title: 'الحالة المدنية',
    description: 'طلبات الوثائق عن بعد',
    icon: Home,
  },
  {
    title: 'الشكاوى',
    description: 'تقديم الشكاوى والعرائض',
    icon: Scale,
  },
  {
    title: 'الصفقات',
    description: 'متابعة الصفقات العمومية',
    icon: TrendingUp,
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-emerald-100 text-emerald-800 hover:bg-emerald-100">
            خدمات المواطنين
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            الخدمات الإدارية
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            مجموعة متكاملة من الخدمات الإدارية المقدمة للمواطنين والمستثمرين
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {services.map((service) => (
            <Card
              key={service.title}
              className="group border-0 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden"
            >
              <CardContent className="p-6">
                <div
                  className={`w-14 h-14 ${service.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                >
                  <service.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-bold text-lg mb-2 group-hover:text-amber-700 transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.items.map((item) => (
                    <li
                      key={item}
                      className="text-sm text-muted-foreground flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 bg-amber-500 rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Digital Services Banner */}
        <div className="bg-gradient-to-r from-amber-600 to-amber-700 rounded-2xl p-8 md:p-12 text-white">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <Badge className="mb-4 bg-white/20 text-white hover:bg-white/20">
                الخدمات الرقمية
              </Badge>
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                شكاوى وعرائض إلكترونية
              </h3>
              <p className="text-white/90 mb-6 leading-relaxed">
                يمكنك الآن تقديم شكاويك وعرائضك إلكترونياً ومتابعتها عبر
                المنصة الرقمية للولاية
              </p>
              <Button
                variant="secondary"
                className="bg-white text-amber-700 hover:bg-white/90 gap-2"
              >
                تقديم شكوى
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {digitalServices.map((service) => (
                <Card
                  key={service.title}
                  className="bg-white/10 backdrop-blur-sm border-0 text-white hover:bg-white/20 transition-colors"
                >
                  <CardContent className="p-4">
                    <service.icon className="w-8 h-8 mb-3" />
                    <h4 className="font-semibold mb-1">{service.title}</h4>
                    <p className="text-sm text-white/70">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
