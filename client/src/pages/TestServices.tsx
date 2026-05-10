import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle, Zap, Cpu, Wrench } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

/**
 * TEST SERVICES PAGE
 * Design: Corporate Minimalism with Technical Authority
 * Detailed information about automotive testing services
 */

export default function TestServices() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-14 sm:py-20 bg-secondary">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl sm:text-5xl font-bold mb-5 sm:mb-6 text-foreground">
              Otomotiv Test Hizmetleri
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl">
              Ankara Akyurt/Çubuk'taki 1.4 km uzunluğundaki özel tasarım dayanıklılık pistimizde,
              araçları en zorlu zemin koşullarında test ediyoruz.
            </p>
          </div>
        </section>

        {/* Test Facility Overview */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold mb-6 text-foreground">
                  Kontrollü Test Tesisi
                </h2>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  Aktaş Grup'un Ankara Akyurt/Çubuk'ta bulunan test tesisi, stratejik iş ortakları için
                  kontrollü saha testleri yürütür. Tesisimiz, farklı zemin koşullarında araç dayanıklılığını
                  değerlendirmek için tasarlanmıştır.
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex gap-3 items-start">
                    <CheckCircle size={20} className="text-primary flex-shrink-0 mt-1" />
                    <span className="text-foreground">1.4 km uzunluğunda özel tasarım dayanıklılık pisti</span>
                  </li>
                  <li className="flex gap-3 items-start">
                    <CheckCircle size={20} className="text-primary flex-shrink-0 mt-1" />
                    <span className="text-foreground">50.000 m² çok yüzeyli test alanı</span>
                  </li>
                  <li className="flex gap-3 items-start">
                    <CheckCircle size={20} className="text-primary flex-shrink-0 mt-1" />
                    <span className="text-foreground">Asfalt, beton, doğal taş ve çelik plakalar</span>
                  </li>
                  <li className="flex gap-3 items-start">
                    <CheckCircle size={20} className="text-primary flex-shrink-0 mt-1" />
                    <span className="text-foreground">Avrupa standartlarında test disiplini</span>
                  </li>
                </ul>
                <Link href="/contact">
                  <Button className="bg-primary hover:bg-primary/90 text-white font-semibold">
                    Tesisinizi Ziyaret Edin
                    <ArrowRight className="ml-2" size={18} />
                  </Button>
                </Link>
              </div>
              <div>
                <img
                  src="https://d2xsxph8kpxj0f.cloudfront.net/310519663628615131/RyHaV649C2JEBdw64DSmJV/hero-test-track-NzoRMneo35WgMqf3i5cetB.webp"
                  alt="Test Pisti"
                  className="rounded-lg shadow-lg w-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Key Metric: Fatigue Coefficient */}
        <section className="py-20 bg-primary text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-6">
              Kritik Veri: Yorgunluk Katsayısı
            </h2>
            <div className="max-w-3xl mx-auto mb-12">
              <div className="text-6xl font-bold mb-4">1 Tur = 33 km</div>
              <p className="text-xl text-blue-100">
                Pistimizde atılan 1 tur, normal yol koşullarında 33 km'lik bir yıpranmaya/yorgunluğa eşdeğerdir.
              </p>
            </div>
            <div className="bg-blue-900/50 rounded-lg p-8 max-w-3xl mx-auto">
              <p className="text-lg leading-relaxed">
                Bu veri, uzun dönem kullanım etkilerini daha kısa test döngülerinde gözlemlemeye yardımcı olur.
                Böylece müşterilerimiz araç performansı ve dayanıklılığı hakkında daha erken geri bildirim alabilir.
              </p>
            </div>
          </div>
        </section>

        {/* Test Services Details */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold mb-16 text-foreground text-center">
              Test Hizmetleri
            </h2>

            {/* Diesel & Gas */}
            <div className="mb-16 pb-16 border-b border-border">
              <div className="flex gap-4 mb-6">
                <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                  <Zap size={32} className="text-white" />
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-foreground">Dizel & Gazlı Araç Testleri</h3>
                  <p className="text-muted-foreground mt-2">Geleneksel yakıt sistemleri için kapsamlı testler</p>
                </div>
              </div>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Dizel ve gazlı araçların motor, şanzıman, süspansiyon ve diğer kritik sistemlerinin dayanıklılığını
                test ediyoruz. Avrupa standartlarında gerçekleştirilen bu testler, araçların uzun vadeli güvenilirliğini
                doğrular.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-secondary rounded-lg p-6">
                  <h4 className="font-bold text-foreground mb-3">Test Parametreleri</h4>
                  <ul className="space-y-2 text-muted-foreground text-sm">
                    <li>• Motor performans ve dayanıklılık</li>
                    <li>• Şanzıman ve güç aktarımı</li>
                    <li>• Fren sistemi testleri</li>
                    <li>• Süspansiyon ve şasi testleri</li>
                    <li>• Yakıt tüketimi analizi</li>
                  </ul>
                </div>
                <div className="bg-secondary rounded-lg p-6">
                  <h4 className="font-bold text-foreground mb-3">Standartlar</h4>
                  <ul className="space-y-2 text-muted-foreground text-sm">
                    <li>• ISO 6954 - Dayanıklılık testleri</li>
                    <li>• MAN test standartları</li>
                    <li>• Volkswagen Group standartları</li>
                    <li>• Avrupa Birliği düzenlemeleri</li>
                    <li>• Türk Standartları (TS)</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Electric Vehicles */}
            <div className="mb-16 pb-16 border-b border-border">
              <div className="flex gap-4 mb-6">
                <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                  <Zap size={32} className="text-white" />
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-foreground">Elektrikli Araç Testleri</h3>
                  <p className="text-muted-foreground mt-2">Batarya ve güç yönetim sistemleri için ileri teknoloji testleri</p>
                </div>
              </div>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Elektrikli araçların batarya, motor, güç elektronikleri ve termal yönetim sistemlerinin performansını
                test ediyoruz. Gelecek nesil otomotiv teknolojisinin güvenilirliğini doğruluyoruz.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-secondary rounded-lg p-6">
                  <h4 className="font-bold text-foreground mb-3">Test Parametreleri</h4>
                  <ul className="space-y-2 text-muted-foreground text-sm">
                    <li>• Batarya performans ve ömrü</li>
                    <li>• Elektrik motoru testleri</li>
                    <li>• Güç elektronikleri</li>
                    <li>• Termal yönetim sistemi</li>
                    <li>• Şarj sistemi testleri</li>
                  </ul>
                </div>
                <div className="bg-secondary rounded-lg p-6">
                  <h4 className="font-bold text-foreground mb-3">Standartlar</h4>
                  <ul className="space-y-2 text-muted-foreground text-sm">
                    <li>• ISO 12405 - Batarya testleri</li>
                    <li>• IEC 61851 - Şarj standartları</li>
                    <li>• MAN EV standartları</li>
                    <li>• VW Group EV protokolleri</li>
                    <li>• UNECE RegNo 100 - EV güvenliği</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* ADAS & Software */}
            <div>
              <div className="flex gap-4 mb-6">
                <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                  <Cpu size={32} className="text-white" />
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-foreground">ADAS & Yazılım Testleri</h3>
                  <p className="text-muted-foreground mt-2">Gelişmiş sürücü destek sistemleri ve parametreleme</p>
                </div>
              </div>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Gelişmiş sürücü destek sistemlerinin (ADAS) ve yazılım parametrelerinin validasyonunu gerçekleştiriyoruz.
                Otonom sürüş teknolojilerinin güvenlik ve performansını test ediyoruz.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-secondary rounded-lg p-6">
                  <h4 className="font-bold text-foreground mb-3">Test Parametreleri</h4>
                  <ul className="space-y-2 text-muted-foreground text-sm">
                    <li>• Adaptif hız kontrolü (ACC)</li>
                    <li>• Şerit takip sistemi (LKA)</li>
                    <li>• Otonom fren sistemi (AEB)</li>
                    <li>• Park asistanı testleri</li>
                    <li>• Yazılım parametreleme</li>
                  </ul>
                </div>
                <div className="bg-secondary rounded-lg p-6">
                  <h4 className="font-bold text-foreground mb-3">Standartlar</h4>
                  <ul className="space-y-2 text-muted-foreground text-sm">
                    <li>• ISO 26262 - Fonksiyonel güvenlik</li>
                    <li>• SOTIF (ISO 26262-10)</li>
                    <li>• MAN ADAS standartları</li>
                    <li>• VW Group yazılım protokolleri</li>
                    <li>• UNECE RegNo 157 - ADAS</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Test Discipline */}
        <section className="py-20 bg-secondary">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold mb-12 text-foreground text-center">
              Test Disiplini ve Standartlar
            </h2>
            <div className="max-w-3xl mx-auto bg-white rounded-lg p-8 shadow-sm border border-border">
              <h3 className="text-2xl font-bold mb-6 text-foreground">
                Avrupa Standartlarında Sürüş Disiplini
              </h3>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Test pilotlarımız, Avrupa standartlarında yüksek konsantrasyon ve sıfır hata prensibiyle çalışmaktadır.
              </p>
              <div className="bg-primary/10 border-l-4 border-primary p-6 rounded">
                <p className="text-lg font-semibold text-foreground mb-3">
                  Her 4.5 saatlik sürüşte 45 dakika mutlak dinlenme
                </p>
                <p className="text-muted-foreground">
                  Bu disiplin, test pilotlarının maksimum konsantrasyonunu ve güvenliğini sağlar. Testlerin
                  güvenilirliği ve tekrarlanabilirliği bu standartlara bağlıdır.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-6">
              Test Hizmetlerimizden Yararlanın
            </h2>
            <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
              MAN ve Volkswagen Global'in güvendiği test ortağı olarak, araçlarınızın güvenilirliğini doğrulayın.
            </p>
            <Link href="/contact">
              <Button
                size="lg"
                className="bg-white hover:bg-gray-100 text-primary font-semibold text-lg px-8"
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
