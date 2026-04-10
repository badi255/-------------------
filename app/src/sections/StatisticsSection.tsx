import { useEffect, useState, useRef } from 'react';
import { Card } from '@/components/ui/card';
import {
  Users,
  Building,
  GraduationCap,
  HeartPulse,
  Sprout,
  Briefcase,
  TrendingUp,
  MapPin,
} from 'lucide-react';

const statistics = [
  {
    label: 'عدد السكان',
    value: 900000,
    suffix: '+',
    icon: Users,
    color: 'from-blue-500 to-blue-600',
  },
  {
    label: 'المؤسسات التربوية',
    value: 1250,
    suffix: '',
    icon: GraduationCap,
    color: 'from-violet-500 to-violet-600',
  },
  {
    label: 'المنشآت الصحية',
    value: 156,
    suffix: '',
    icon: HeartPulse,
    color: 'from-rose-500 to-rose-600',
  },
  {
    label: 'المقاولات',
    value: 8500,
    suffix: '+',
    icon: Briefcase,
    color: 'from-amber-500 to-amber-600',
  },
  {
    label: 'المساحة الفلاحية',
    value: 850000,
    suffix: ' هكتار',
    icon: Sprout,
    color: 'from-green-500 to-green-600',
  },
  {
    label: 'البلديات',
    value: 42,
    suffix: '',
    icon: Building,
    color: 'from-cyan-500 to-cyan-600',
  },
  {
    label: 'الدوائر',
    value: 14,
    suffix: '',
    icon: MapPin,
    color: 'from-emerald-500 to-emerald-600',
  },
  {
    label: 'معدل النمو',
    value: 4.5,
    suffix: '%',
    icon: TrendingUp,
    color: 'from-indigo-500 to-indigo-600',
    isDecimal: true,
  },
];

function AnimatedCounter({
  value,
  suffix,
  isDecimal,
  isVisible,
}: {
  value: number;
  suffix: string;
  isDecimal?: boolean;
  isVisible: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(current);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value, isVisible]);

  const displayValue = isDecimal
    ? count.toFixed(1)
    : Math.floor(count).toLocaleString('ar-DZ');

  return (
    <span>
      {displayValue}
      {suffix}
    </span>
  );
}

export function StatisticsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-20 bg-gradient-to-br from-amber-900 via-amber-800 to-amber-900 relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            إحصائيات الولاية
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto">
            أرقام وإحصائيات تبرز التطور والنمو في مختلف القطاعات
          </p>
        </div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {statistics.map((stat, index) => (
            <Card
              key={stat.label}
              className="bg-white/10 backdrop-blur-md border-0 text-white p-6 hover:bg-white/15 transition-colors"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              <div
                className={`w-14 h-14 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4`}
              >
                <stat.icon className="w-7 h-7 text-white" />
              </div>
              <div className="text-3xl md:text-4xl font-bold mb-2">
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  isDecimal={stat.isDecimal}
                  isVisible={isVisible}
                />
              </div>
              <div className="text-white/70 text-sm">{stat.label}</div>
            </Card>
          ))}
        </div>

        {/* Bottom Note */}
        <div className="mt-12 text-center">
          <p className="text-white/50 text-sm">
            * الإحصائيات حسب آخر تحديث للمصالح المختصة
          </p>
        </div>
      </div>
    </section>
  );
}
