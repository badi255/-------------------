import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  MapPin,
  Users,
  Calendar,
  Maximize,
  Landmark,
  BookOpen,
  ArrowLeft,
} from 'lucide-react';

const stats = [
  { label: 'عدد السكان', value: '900,000+', icon: Users },
  { label: 'المساحة', value: '20,673 كم²', icon: Maximize },
  { label: 'عدد الدوائر', value: '14', icon: Landmark },
  { label: 'عدد البلديات', value: '42', icon: MapPin },
];

const highlights = [
  {
    title: 'عاصمة الرستميين',
    description:
      'كانت تيارت عاصمة للدولة الرستمية (761-909م)، أول دولة إسلامية مستقلة في المغرب العربي',
    icon: Landmark,
  },
  {
    title: 'مهد ابن خلدون',
    description:
      'في قرية بني سلامة بتيارت كتب عبد الرحمن بن خلدون جزءاً من مقدمته الشهيرة',
    icon: BookOpen,
  },
  {
    title: 'عاصمة الأمير عبد القادر',
    description:
      'اتخذ الأمير عبد القادر من تاقدمت عاصمة لدولته الجزائرية الحديثة',
    icon: MapPin,
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-gradient-to-b from-white to-amber-50/30 section-pattern">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-amber-100 text-amber-800 hover:bg-amber-100">
            نبذة عن الولاية
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            ولاية تيارت.. عاصمة الهضاب العليا
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            تقع ولاية تيارت في الشمال الغربي للجزائر، تبعد حوالي 290 كم عن
            العاصمة. تتميز بموقعها الاستراتيجي في الهضاب العليا وتاريخها
            العريق الذي يمتد عبر العصور
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {stats.map((stat) => (
            <Card
              key={stat.label}
              className="p-6 text-center border-0 shadow-lg bg-white hover:shadow-xl transition-shadow"
            >
              <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-6 h-6 text-amber-700" />
              </div>
              <div className="text-2xl md:text-3xl font-bold text-amber-700 mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </Card>
          ))}
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80"
                alt="Tiaret Landscape"
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </div>
            {/* Floating Card */}
            <Card className="absolute -bottom-6 -right-6 p-4 border-0 shadow-xl bg-white max-w-xs hidden md:block">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-amber-600 rounded-lg flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">التأسيس</p>
                  <p className="font-bold text-lg">761 ميلادي</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Content Side */}
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-6">
              تاريخ عريق وحضارة متأصلة
            </h3>
            <div className="space-y-6">
              {highlights.map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-amber-700" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">
                      {item.title}
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Button className="bg-amber-600 hover:bg-amber-700 gap-2">
                المزيد عن الولاية
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Location Info */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6 border-0 shadow-md bg-white">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center">
                <MapPin className="w-7 h-7 text-blue-600" />
              </div>
              <div>
                <h4 className="font-semibold mb-1">الموقع الجغرافي</h4>
                <p className="text-sm text-muted-foreground">
                  الشمال الغربي للجزائر
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6 border-0 shadow-md bg-white">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center">
                <Maximize className="w-7 h-7 text-green-600" />
              </div>
              <div>
                <h4 className="font-semibold mb-1">الحدود</h4>
                <p className="text-sm text-muted-foreground">
                  4 ولايات: معسكر، تيسمسيلت، الأغواط، الجلفة
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6 border-0 shadow-md bg-white">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-amber-100 rounded-xl flex items-center justify-center">
                <Calendar className="w-7 h-7 text-amber-600" />
              </div>
              <div>
                <h4 className="font-semibold mb-1">المناخ</h4>
                <p className="text-sm text-muted-foreground">
                  قاري معتدل، صيف حار وشتاء بارد
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
