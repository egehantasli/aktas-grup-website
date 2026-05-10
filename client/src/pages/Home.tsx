import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Zap, Cpu, Building2, Truck, ShieldCheck } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

/**
 * HOME PAGE - Aktaş Grup
 * Design: Corporate Minimalism with Technical Authority
 * Focus: 70% Test Services, 30% Other Services
 * Hero: Professional test track imagery with strong CTA
 */

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative min-h-[620px] sm:min-h-[calc(100svh-73px)] flex items-center overflow-hidden">
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://d2xsxph8kpxj0f.cloudfront.net/310519663628615131/RyHaV649C2JEBdw64DSmJV/hero-test-track-NzoRMneo35WgMqf3i5cetB.webp')",
            }}
          >
            {/* Modern Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/70 to-slate-950/30"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent"></div>
          </div>

          {/* Hero Content */}
          <div className="relative z-10 container mx-auto px-4 py-12 sm:py-20 md:py-24 text-white">
            <div className="max-w-3xl">
              <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium text-blue-50 backdrop-blur-sm mb-4 sm:mb-6">
                <ShieldCheck size={16} />
                Otomotiv test ve mühendislik hizmetleri
              </div>
              <h1 className="text-[2rem] sm:text-4xl md:text-6xl font-bold mb-4 sm:mb-6 leading-[1.12]">
                Aktaş Grup ile ölçülebilir otomotiv test süreçleri
              </h1>
              <p className="text-base sm:text-lg md:text-xl mb-6 sm:mb-8 text-slate-100 leading-relaxed max-w-2xl">
                Dayanıklılık, performans ve saha validasyon süreçlerini mühendislik disipliniyle
                yürüten kurumsal çözüm ortağı.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <Link href="/test-services" className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto bg-white hover:bg-slate-100 text-primary font-semibold text-base md:text-lg px-6 sm:px-8 shadow-xl shadow-black/20"
                  >
                    Test Hizmetlerini İnceleyin
                    <ArrowRight className="ml-2" size={20} />
                  </Button>
                </Link>
                <Link href="/contact" className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto border-white/60 bg-white/10 text-white hover:bg-white/20 font-semibold text-base md:text-lg px-6 sm:px-8 backdrop-blur-sm"
                  >
                    İletişime Geçin
                  </Button>
                </Link>
              </div>
              <div className="mt-7 sm:mt-10 grid grid-cols-3 gap-2 sm:gap-4 max-w-2xl">
                <div className="rounded-lg border border-white/15 bg-white/10 p-3 sm:border-l sm:border-y-0 sm:border-r-0 sm:rounded-none sm:bg-transparent sm:pl-4 sm:p-0">
                  <div className="text-lg sm:text-2xl font-bold">1.4 km</div>
                  <div className="text-xs sm:text-sm text-slate-200">Test pisti</div>
                </div>
                <div className="rounded-lg border border-white/15 bg-white/10 p-3 sm:border-l sm:border-y-0 sm:border-r-0 sm:rounded-none sm:bg-transparent sm:pl-4 sm:p-0">
                  <div className="text-lg sm:text-2xl font-bold">33 km</div>
                  <div className="text-xs sm:text-sm text-slate-200">Yıpranma eşdeğeri</div>
                </div>
                <div className="rounded-lg border border-white/15 bg-white/10 p-3 sm:border-l sm:border-y-0 sm:border-r-0 sm:rounded-none sm:bg-transparent sm:pl-4 sm:p-0">
                  <div className="text-base sm:text-2xl font-bold">Akyurt</div>
                  <div className="text-xs sm:text-sm text-slate-200">Ankara lokasyonu</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Test Services Overview Section (70% Focus) */}
        <section className="py-16 sm:py-20 md:py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mb-10 sm:mb-14">
              <span className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
                Ana uzmanlık alanı
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-6 text-foreground">
                Otomotiv Test Hizmetleri
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                Ankara Akyurt/Çubuk'taki dayanıklılık pistinde araç, sistem ve yazılım bileşenlerini
                kontrollü saha koşullarında değerlendiriyoruz. Ölçülebilirlik, raporlama disiplini
                ve operasyonel süreklilik önceliğimizdir.
              </p>
            </div>

            {/* Test Service Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8">
              {/* Diesel & Gas Testing */}
              <Link href="/test-services" className="group block bg-white border border-border rounded-lg p-6 sm:p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 no-underline">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-5 group-hover:bg-primary/90 transition-colors">
                  <Zap size={24} className="text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">
                  Dizel & Gazlı Testler
                </h3>
                <p className="text-muted-foreground mb-4">
                  Geleneksel yakıt sistemlerinde dayanıklılık, kullanım senaryosu ve performans doğrulama
                  süreçleri için planlı test operasyonları.
                </p>
                <span className="inline-flex items-center text-primary font-semibold group-hover:gap-2 transition-all">
                  Detayları Gör
                  <ArrowRight size={16} className="ml-2" />
                </span>
              </Link>

              {/* Electric Vehicle Testing */}
              <Link href="/test-services" className="group block bg-white border border-border rounded-lg p-6 sm:p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 no-underline">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-5 group-hover:bg-primary/90 transition-colors">
                  <Zap size={24} className="text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">
                  Elektrikli Araç Testleri
                </h3>
                <p className="text-muted-foreground mb-4">
                  Elektrikli araç bileşenlerinde batarya, güç yönetimi ve sürüş karakteristiğine yönelik
                  saha gözlemleri ve test döngüleri.
                </p>
                <span className="inline-flex items-center text-primary font-semibold group-hover:gap-2 transition-all">
                  Detayları Gör
                  <ArrowRight size={16} className="ml-2" />
                </span>
              </Link>

              {/* ADAS & Software Testing */}
              <Link href="/test-services" className="group block bg-white border border-border rounded-lg p-6 sm:p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 no-underline">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-5 group-hover:bg-primary/90 transition-colors">
                  <Cpu size={24} className="text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">
                  ADAS & Yazılım Testleri
                </h3>
                <p className="text-muted-foreground mb-4">
                  Sürücü destek sistemleri ve yazılım parametreleri için tekrarlanabilir senaryolarla
                  validasyon ve saha geri bildirimi desteği.
                </p>
                <span className="inline-flex items-center text-primary font-semibold group-hover:gap-2 transition-all">
                  Detayları Gör
                  <ArrowRight size={16} className="ml-2" />
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* Other Services Section (30% Focus) */}
        <section className="py-16 sm:py-20 md:py-24 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-16">
              <span className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
                Tamamlayıcı faaliyet alanları
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-4 text-foreground">
                Diğer Hizmetlerimiz
              </h2>
              <p className="text-muted-foreground text-base sm:text-lg">
                Otomotiv test hizmetleri ana odağımızdır. İnşaat ve taşımacılık alanlarında ise
                operasyonel tecrübemizle kurumsal hizmet sunuyoruz.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8 md:gap-12">
              {/* Construction Services */}
              <div className="bg-white border border-border rounded-lg p-6 sm:p-8 flex flex-col sm:flex-row gap-5 sm:gap-6 shadow-sm">
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 bg-primary rounded-lg flex items-center justify-center">
                    <Building2 size={28} className="text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-3 text-foreground">
                    İnşaat Hizmetleri
                  </h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    Antalya merkezli yapı projelerinde planlama, saha takibi ve iş güvenliği yaklaşımıyla
                    kontrollü uygulama süreçleri yürütüyoruz.
                  </p>
                  <Link href="/construction" className="inline-flex items-center text-primary font-semibold hover:gap-2 transition-all no-underline">
                    Daha Fazla Bilgi
                    <ArrowRight size={16} className="ml-2" />
                  </Link>
                </div>
              </div>

              {/* Transportation Services */}
              <div className="bg-white border border-border rounded-lg p-6 sm:p-8 flex flex-col sm:flex-row gap-5 sm:gap-6 shadow-sm">
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 bg-primary rounded-lg flex items-center justify-center">
                    <Truck size={28} className="text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-3 text-foreground">
                    Taşımacılık Çözümleri
                  </h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    Ankara ve Antalya'da personel ve öğrenci taşımacılığı ihtiyaçları için düzenli,
                    takip edilebilir ve sorumluluk odaklı operasyonlar sağlıyoruz.
                  </p>
                  <Link href="/transportation" className="inline-flex items-center text-primary font-semibold hover:gap-2 transition-all no-underline">
                    Daha Fazla Bilgi
                    <ArrowRight size={16} className="ml-2" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 sm:py-20 md:py-24 bg-primary text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Mühendislik disipliniyle çalışan ekibimize katılın
            </h2>
            <p className="text-lg md:text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
              Otomotiv test süreçlerinde sorumluluk alacak, dikkatli çalışma kültürüne uyum sağlayacak
              profesyonellerle tanışmaya açığız.
            </p>
            <Link href="/contact">
              <Button
                size="lg"
                className="w-full sm:w-auto bg-white hover:bg-gray-100 text-primary font-semibold text-base md:text-lg px-8 shadow-lg shadow-blue-950/20"
              >
                İletişime Geçin
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
