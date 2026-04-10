import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar, Clock, ArrowLeft, Eye } from 'lucide-react';

const newsItems = [
  {
    id: 1,
    title: 'زيارة ميدانية لمعاينة مشاريع التهيئة والتنمية ببلدية تيارت',
    excerpt:
      'قام والي الولاية بزيارة ميدانية لمعاينة سير أشغال عدة مشاريع تنموية ببلدية تيارت، حيث تفقد مشاريع الطرقات والشبكات',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80',
    date: '2026-04-08',
    category: 'أخبار',
    views: 245,
    featured: true,
  },
  {
    id: 2,
    title: 'تنصيب مدير جديد لمديرية التربية',
    excerpt:
      'تم اليوم تنصيب السيد محمد العربي مديراً جديداً لمديرية التربية لولاية تيارت',
    image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80',
    date: '2026-04-07',
    category: 'تعيينات',
    views: 189,
    featured: false,
  },
  {
    id: 3,
    title: 'إطلاق برنامج دعم المقاولات الناشئة',
    excerpt:
      'أعلنت الوكالة الولائية لدعم وتنمية المقاولاتية عن إطلاق برنامج جديد لدعم الشباب المقاول',
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&q=80',
    date: '2026-04-06',
    category: 'استثمار',
    views: 312,
    featured: false,
  },
  {
    id: 4,
    title: 'افتتاح المهرجان الدولي للخيل العربية',
    excerpt:
      'انطلاق فعاليات المهرجان الدولي للخيل العربية الأصيلة بحظيرة شاوشاوة',
    image: 'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?w=800&q=80',
    date: '2026-04-05',
    category: 'ثقافة',
    views: 567,
    featured: true,
  },
];

const announcements = [
  {
    id: 1,
    title: 'إعلان عن مسابقة توظيف في قطاع التربية',
    date: '2026-04-10',
    type: 'توظيف',
  },
  {
    id: 2,
    title: 'إعلان عن صفقة عمومية لإنجاز طريق',
    date: '2026-04-09',
    type: 'صفقات',
  },
  {
    id: 3,
    title: 'إعلان عن قطع التيار الكهربائي',
    date: '2026-04-08',
    type: 'تنويه',
  },
  {
    id: 4,
    title: 'إعلان عن فتح التسجيل في السكن الاجتماعي',
    date: '2026-04-07',
    type: 'سكن',
  },
];

const tenders = [
  {
    id: 1,
    title: 'صفقة إنجاز مركز صحي جواري',
    deadline: '2026-05-15',
    status: 'جارية',
  },
  {
    id: 2,
    title: 'صفقة تهيئة طريق بلدي',
    deadline: '2026-05-10',
    status: 'جارية',
  },
  {
    id: 3,
    title: 'صفقة تزويد بالمعدات المكتبية',
    deadline: '2026-04-30',
    status: 'قريباً',
  },
];

export function NewsSection() {
  const [activeTab, setActiveTab] = useState('news');

  return (
    <section id="news" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-2">
              آخر الأخبار
            </h2>
            <p className="text-muted-foreground">
              تابع آخر المستجدات والأخبار من الولاية
            </p>
          </div>
          <Button variant="outline" className="gap-2 w-fit">
            عرض جميع الأخبار
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 max-w-md mb-8">
            <TabsTrigger value="news">الأخبار</TabsTrigger>
            <TabsTrigger value="announcements">الإعلانات</TabsTrigger>
            <TabsTrigger value="tenders">الصفقات</TabsTrigger>
          </TabsList>

          <TabsContent value="news" className="mt-0">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Featured News */}
              {newsItems
                .filter((n) => n.featured)
                .map((news) => (
                  <Card
                    key={news.id}
                    className="group overflow-hidden border-0 shadow-lg lg:row-span-2"
                  >
                    <div className="relative h-64 lg:h-80 overflow-hidden">
                      <img
                        src={news.image}
                        alt={news.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                      <div className="absolute bottom-0 right-0 left-0 p-6">
                        <Badge className="mb-3 bg-amber-600">
                          {news.category}
                        </Badge>
                        <h3 className="text-xl font-bold text-white mb-2">
                          {news.title}
                        </h3>
                        <div className="flex items-center gap-4 text-white/80 text-sm">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {news.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <Eye className="w-4 h-4" />
                            {news.views}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}

              {/* Other News */}
              <div className="space-y-4">
                {newsItems
                  .filter((n) => !n.featured)
                  .map((news) => (
                    <Card
                      key={news.id}
                      className="group overflow-hidden border-0 shadow-md hover:shadow-lg transition-shadow"
                    >
                      <div className="flex gap-4 p-4">
                        <div className="w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden">
                          <img
                            src={news.image}
                            alt={news.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                          />
                        </div>
                        <div className="flex-1">
                          <Badge
                            variant="secondary"
                            className="mb-2 text-xs"
                          >
                            {news.category}
                          </Badge>
                          <h4 className="font-semibold text-sm mb-2 line-clamp-2 group-hover:text-amber-700 transition-colors">
                            {news.title}
                          </h4>
                          <div className="flex items-center gap-3 text-muted-foreground text-xs">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {news.date}
                            </span>
                            <span className="flex items-center gap-1">
                              <Eye className="w-3 h-3" />
                              {news.views}
                            </span>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="announcements" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {announcements.map((item) => (
                <Card
                  key={item.id}
                  className="border-0 shadow-md hover:shadow-lg transition-shadow"
                >
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between">
                      <div>
                        <Badge className="mb-2" variant="outline">
                          {item.type}
                        </Badge>
                        <h4 className="font-semibold">{item.title}</h4>
                      </div>
                      <span className="flex items-center gap-1 text-muted-foreground text-sm">
                        <Clock className="w-4 h-4" />
                        {item.date}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="tenders" className="mt-0">
            <div className="space-y-4">
              {tenders.map((tender) => (
                <Card
                  key={tender.id}
                  className="border-0 shadow-md hover:shadow-lg transition-shadow"
                >
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold mb-1">{tender.title}</h4>
                        <p className="text-sm text-muted-foreground">
                          آخر أجل: {tender.deadline}
                        </p>
                      </div>
                      <Badge
                        className={
                          tender.status === 'جارية'
                            ? 'bg-green-600'
                            : 'bg-amber-600'
                        }
                      >
                        {tender.status}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
