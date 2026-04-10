import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { MapPin, Camera, ArrowLeft, Mountain, Trees, Waves } from 'lucide-react';

const touristSites = [
  {
    id: 1,
    name: 'آثار تاقدمت',
    description:
      'بقايا المدينة الرستمية القديمة، من أهم المواقع الأثرية في الجزائر',
    image: 'https://images.unsplash.com/photo-1599939571322-792a326991f2?w=800&q=80',
    category: 'أثري',
    location: 'بلدية تاقدمت',
  },
  {
    id: 2,
    name: 'جبل غروبة',
    description: 'موقع طبيعي مميز لمحبي السياحة الجبلية والتسلق',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80',
    category: 'طبيعي',
    location: 'دائرة فرندة',
  },
  {
    id: 3,
    name: 'سد بوكردان',
    description: 'منطقة خلابة يقصدها الزوار للاستجمام والتنزه',
    image: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=800&q=80',
    category: 'طبيعي',
    location: 'دائرة دحموني',
  },
  {
    id: 4,
    name: 'غابة زعفرانة',
    description: 'وجهة مثالية للنزهة والتخييم في الطبيعة',
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&q=80',
    category: 'غابي',
    location: 'دائرة تيارت',
  },
  {
    id: 5,
    name: 'حظيرة شاوشاوة',
    description: 'أكبر حظيرة للخيل العربية الأصيلة في الجزائر',
    image: 'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?w=800&q=80',
    category: 'سياحي',
    location: 'بلدية تيارت',
  },
  {
    id: 6,
    name: 'الأجدار',
    description: 'أضرحة أثرية تشبه الأهرامات المصرية القديمة',
    image: 'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?w=800&q=80',
    category: 'أثري',
    location: 'دائرة فرندة',
  },
];

const tourismTypes = [
  {
    title: 'السياحة الجبلية',
    description: 'استكشاف الجبال والهضاب العليا',
    icon: Mountain,
    color: 'bg-emerald-500',
  },
  {
    title: 'السياحة الغابية',
    description: 'النزهة والتخييم في الغابات',
    icon: Trees,
    color: 'bg-green-600',
  },
  {
    title: 'السياحة الثقافية',
    description: 'زيارة المواقع الأثرية والتاريخية',
    icon: Camera,
    color: 'bg-amber-500',
  },
  {
    title: 'السياحة البيئية',
    description: 'السدود والوديان والمناظر الطبيعية',
    icon: Waves,
    color: 'bg-blue-500',
  },
];

export function TourismSection() {
  return (
    <section id="tourism" className="py-20 bg-gradient-to-b from-amber-50/30 to-white section-pattern">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-rose-100 text-rose-800 hover:bg-rose-100">
            السياحة
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            اكتشف جمال تيارت
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            ولاية تيارت تزخر بمقومات سياحية متنوعة، من المواقع الأثرية إلى
            المناظر الطبيعية الخلابة
          </p>
        </div>

        {/* Tourism Types */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {tourismTypes.map((type) => (
            <Card
              key={type.title}
              className="border-0 shadow-md hover:shadow-lg transition-shadow text-center p-6"
            >
              <div
                className={`w-14 h-14 ${type.color} rounded-xl flex items-center justify-center mx-auto mb-4`}
              >
                <type.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-bold mb-2">{type.title}</h3>
              <p className="text-sm text-muted-foreground">{type.description}</p>
            </Card>
          ))}
        </div>

        {/* Tourist Sites Carousel */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-bold">أهم المواقع السياحية</h3>
            <Button variant="outline" className="gap-2">
              عرض الكل
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </div>

          <Carousel
            opts={{
              align: 'start',
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {touristSites.map((site) => (
                <CarouselItem
                  key={site.id}
                  className="pl-4 md:basis-1/2 lg:basis-1/3"
                >
                  <Card className="group overflow-hidden border-0 shadow-lg">
                    <div className="relative h-64 overflow-hidden">
                      <img
                        src={site.image}
                        alt={site.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                      <div className="absolute top-4 right-4">
                        <Badge className="bg-white/90 text-foreground">
                          {site.category}
                        </Badge>
                      </div>
                      <div className="absolute bottom-0 right-0 left-0 p-5">
                        <h4 className="text-xl font-bold text-white mb-1">
                          {site.name}
                        </h4>
                        <div className="flex items-center gap-1 text-white/80 text-sm">
                          <MapPin className="w-4 h-4" />
                          {site.location}
                        </div>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {site.description}
                      </p>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex -left-4" />
            <CarouselNext className="hidden md:flex -right-4" />
          </Carousel>
        </div>

        {/* CTA Banner */}
        <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-2xl p-8 md:p-12 text-white text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            خطط لزيارتك إلى تيارت
          </h3>
          <p className="text-white/90 max-w-xl mx-auto mb-6">
            اكتشف روعة الطبيعة وعمق التاريخ في قلب الهضاب العليا
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              variant="secondary"
              className="bg-white text-emerald-700 hover:bg-white/90"
            >
              دليل السياح
            </Button>
            <Button
              variant="outline"
              className="border-white text-white hover:bg-white/10"
            >
              خريطة المواقع
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
