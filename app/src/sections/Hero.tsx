import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, MapPin, Calendar, TrendingUp } from 'lucide-react';

const slides = [
  {
    id: 1,
    title: 'عاصمة الهضاب العليا',
    subtitle: 'ولاية تيارت',
    description:
      'مهد الحضارات القديمة وعاصمة الدولة الرستمية، تجمع بين الأصالة التاريخية والتطور الحديث',
    image:
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80',
    badge: 'تراث عريق',
  },
  {
    id: 2,
    title: 'جنة الخيل العربية الأصيلة',
    subtitle: 'حظيرة شاوشاوة',
    description:
      'أكبر حظيرة للخيل العربية الأصيلة في الجزائر، تضم نخبة من أفضل السلالات العالمية',
    image:
      'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?w=1920&q=80',
    badge: 'سياحة',
  },
  {
    id: 3,
    title: 'قلب الزراعة الجزائرية',
    subtitle: 'سهل السرسو',
    description:
      'من أهم المناطق الزراعية في الجزائر، تنتج القمح والحبوب وتربية المواشي',
    image:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1920&q=80',
    badge: 'تنمية',
  },
];

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div
            className="absolute inset-0 bg-cover bg-center transform scale-105"
            style={{
              backgroundImage: `url(${slide.image})`,
              animation: index === currentSlide ? 'slowZoom 20s ease-out forwards' : 'none',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-l from-black/80 via-black/50 to-transparent" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 pt-32 pb-20">
        <div className="max-w-2xl">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`transition-all duration-700 ${
                index === currentSlide
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8 absolute'
              }`}
            >
              {index === currentSlide && (
                <>
                  <Badge className="mb-4 bg-amber-600 hover:bg-amber-700 text-white px-4 py-1.5 text-sm">
                    {slide.badge}
                  </Badge>
                  <h2 className="text-amber-400 text-xl md:text-2xl font-medium mb-2">
                    {slide.subtitle}
                  </h2>
                  <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                    {slide.title}
                  </h1>
                  <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed max-w-xl">
                    {slide.description}
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <Button
                      size="lg"
                      className="bg-amber-600 hover:bg-amber-700 text-white gap-2"
                    >
                      اكتشف الولاية
                      <ArrowLeft className="w-5 h-5" />
                    </Button>
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-white text-white hover:bg-white/10 gap-2"
                    >
                      الخدمات الإلكترونية
                    </Button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

        {/* Quick Info Cards */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl">
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-amber-600 rounded-lg flex items-center justify-center">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-white/70 text-sm">الموقع</p>
                <p className="text-white font-medium">الشمال الغربي</p>
              </div>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-amber-600 rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-white/70 text-sm">التأسيس</p>
                <p className="text-white font-medium">761 ميلادي</p>
              </div>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-amber-600 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-white/70 text-sm">المساحة</p>
                <p className="text-white font-medium">20,673 كم²</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentSlide
                ? 'bg-amber-500 w-8'
                : 'bg-white/50 hover:bg-white/80'
            }`}
          />
        ))}
      </div>

      <style>{`
        @keyframes slowZoom {
          from { transform: scale(1.05); }
          to { transform: scale(1.15); }
        }
      `}</style>
    </section>
  );
}
