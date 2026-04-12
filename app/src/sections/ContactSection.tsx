import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { toast } from 'sonner';
import {
  MessageSquare,
  Send,
  User,
  Mail,
  Phone,
  FileText,
  CheckCircle,
  Clock,
  AlertCircle,
  ArrowLeft,
} from 'lucide-react';

const complaintTypes = [
  { value: 'general', label: 'شكوى عامة' },
  { value: 'services', label: 'خدمات البلدية' },
  { value: 'infrastructure', label: 'البنية التحتية' },
  { value: 'health', label: 'الصحة' },
  { value: 'education', label: 'التعليم' },
  { value: 'transport', label: 'النقل' },
  { value: 'environment', label: 'البيئة' },
  { value: 'other', label: 'أخرى' },
];

const urgencyLevels = [
  { value: 'normal', label: 'عادي', color: 'bg-blue-500' },
  { value: 'urgent', label: 'مستعجل', color: 'bg-orange-500' },
  { value: 'critical', label: 'حرج', color: 'bg-red-500' },
];

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    type: 'general',
    urgency: 'normal',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setSubmitted(true);
    toast.success('تم إرسال شكواك بنجاح! سنرد عليك في أقرب وقت.');

    // Reset after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        type: 'general',
        urgency: 'normal',
        message: '',
      });
    }, 3000);
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-indigo-100 text-indigo-800 hover:bg-indigo-100">
            تواصل معنا
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            شكاوى وعرائض
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            قدم شكواك أو استفسارك وسنعمل على معالجته في أسرع وقت ممكن
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="border-0 shadow-xl overflow-hidden">
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-amber-700" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">تقديم شكوى أو عريضة</h3>
                  <p className="text-sm text-muted-foreground">
                    املأ النموذج أدناه وسنتواصل معك
                  </p>
                </div>
              </div>

              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-10 h-10 text-green-600" />
                  </div>
                  <h4 className="text-xl font-bold text-foreground mb-2">
                    تم الإرسال بنجاح!
                  </h4>
                  <p className="text-muted-foreground">
                    شكرًا لتواصلك معنا. رقم طلبك هو #2026-{Math.floor(Math.random() * 10000)}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">الاسم الكامل *</Label>
                      <div className="relative">
                        <User className="absolute right-3 top-3 w-5 h-5 text-muted-foreground" />
                        <Input
                          id="name"
                          placeholder="أدخل اسمك الكامل"
                          className="pr-10"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">البريد الإلكتروني *</Label>
                      <div className="relative">
                        <Mail className="absolute right-3 top-3 w-5 h-5 text-muted-foreground" />
                        <Input
                          id="email"
                          type="email"
                          placeholder="example@email.com"
                          className="pr-10"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">رقم الهاتف</Label>
                      <div className="relative">
                        <Phone className="absolute right-3 top-3 w-5 h-5 text-muted-foreground" />
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="0XXXXXXXXX"
                          className="pr-10"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="type">نوع الشكوى *</Label>
                      <select
                        id="type"
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                        value={formData.type}
                        onChange={(e) =>
                          setFormData({ ...formData, type: e.target.value })
                        }
                        required
                      >
                        {complaintTypes.map((type) => (
                          <option key={type.value} value={type.value}>
                            {type.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="urgency">درجة الاستعجال</Label>
                    <div className="flex gap-3">
                      {urgencyLevels.map((level) => (
                        <button
                          key={level.value}
                          type="button"
                          onClick={() =>
                            setFormData({ ...formData, urgency: level.value })
                          }
                          className={`flex-1 py-2 px-4 rounded-lg border-2 transition-all ${
                            formData.urgency === level.value
                              ? `${level.color} text-white border-${level.color}`
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          {level.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject">الموضوع *</Label>
                    <div className="relative">
                      <FileText className="absolute right-3 top-3 w-5 h-5 text-muted-foreground" />
                      <Input
                        id="subject"
                        placeholder="عنوان الشكوى"
                        className="pr-10"
                        value={formData.subject}
                        onChange={(e) =>
                          setFormData({ ...formData, subject: e.target.value })
                        }
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">الرسالة *</Label>
                    <Textarea
                      id="message"
                      placeholder="اشرح تفاصيل شكواك هنا..."
                      className="min-h-[150px]"
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-amber-600 hover:bg-amber-700 gap-2"
                    size="lg"
                  >
                    {isSubmitting ? (
                      <>
                        <Clock className="w-5 h-5 animate-spin" />
                        جاري الإرسال...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        إرسال الشكوى
                      </>
                    )}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>

          {/* Contact Info */}
          <div className="space-y-6">
            <Card className="border-0 shadow-lg bg-gradient-to-br from-amber-600 to-amber-700 text-white">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6">معلومات الاتصال</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">الهاتف</h4>
                      <p className="text-white/80">+213 46 XX XX XX</p>
                      <p className="text-white/80 text-sm">متاح من الأحد إلى الخميس، 8:00 - 16:30</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">البريد الإلكتروني</h4>
                      <p className="text-white/80">contact@tiaret.gov.dz</p>
                      <p className="text-white/80 text-sm">نرد خلال 48 ساعة عمل</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <MessageSquare className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">العنوان</h4>
                      <p className="text-white/80">
                        مقر الولاية، وسط المدينة
                        <br />
                        تيارت 14000، الجزائر
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-4">أوقات العمل</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">الأحد - الخميس</span>
                    <span className="font-medium">8:00 - 16:30</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">الجمعة</span>
                    <span className="font-medium">مغلق</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">السبت</span>
                    <span className="font-medium">مغلق</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-slate-900 text-white">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <AlertCircle className="w-6 h-6 text-amber-500" />
                  <h3 className="font-bold">حالات الطوارئ</h3>
                </div>
                <p className="text-sm text-white/80 mb-4">
                  للحالات المستعجلة فقط (تسرب غاز، انقطاع كهرباء، فيضانات...)
                </p>
                <Button className="w-full bg-red-600 hover:bg-red-700 gap-2">
                  <Phone className="w-4 h-4" />
                  14 (الحماية المدنية)
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
