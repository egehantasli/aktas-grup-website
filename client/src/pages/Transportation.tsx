import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle, Truck } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

/**
 * TRANSPORTATION SERVICES PAGE
 * Design: Corporate Minimalism with Technical Authority
 * Information about transportation and logistics solutions
 */

export default function Transportation() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-14 sm:py-20 bg-secondary">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl sm:text-5xl font-bold mb-5 sm:mb-6 text-foreground">
              Taşımacılık Çözümleri
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl">
              Ankara ve Antalya'da, uzun yıllara dayanan tecrübemizle personel ve öğrenci taşımacılığında
              güven inşa ediyoruz.
            </p>
          </div>
        </section>

        {/* Services Overview */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto mb-16">
              <h2 className="text-4xl font-bold mb-6 text-foreground">
                Profesyonel Taşımacılık Hizmetleri
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Aktaş Grup'un taşımacılık bölümü, Ankara ve Antalya'da personel ve öğrenci taşımacılığı
                için planlı ve takip edilebilir hizmetler sunar. Araç bakım ve sürücü eğitim süreçlerimiz,
                güvenli operasyon hedefini destekler.
              </p>
            </div>

            {/* Service Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Employee Transportation */}
              <div className="bg-secondary rounded-lg p-8 hover:shadow-lg transition-shadow duration-300">
                <h3 className="text-2xl font-bold mb-4 text-foreground">
                  Personel Taşımacılığı
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Şirketlerin çalışanlarının güvenli, konforlu ve zamanında taşınmasını sağlayan
                  profesyonel hizmetlerimiz, işletme maliyetlerini azaltmakta ve verimlilik artırmaktadır.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex gap-2 items-start">
                    <CheckCircle size={18} className="text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Sabit rota taşımacılığı</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <CheckCircle size={18} className="text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Esnek zaman planlaması</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <CheckCircle size={18} className="text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Konforlu ve modern araçlar</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <CheckCircle size={18} className="text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Profesyonel sürücüler</span>
                  </li>
                </ul>
              </div>

              {/* Student Transportation */}
              <div className="bg-secondary rounded-lg p-8 hover:shadow-lg transition-shadow duration-300">
                <h3 className="text-2xl font-bold mb-4 text-foreground">
                  Öğrenci Taşımacılığı
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Öğrencilerin güvenli ve zamanında okula/evlerine taşınmasını sağlayan, ebeveynlerin
                  güvenini kazanan profesyonel taşımacılık hizmetlerimiz, eğitim kurumlarının tercih ettiği
                  çözümdür.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex gap-2 items-start">
                    <CheckCircle size={18} className="text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Okul ve üniversite taşımacılığı</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <CheckCircle size={18} className="text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">GPS takip sistemi</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <CheckCircle size={18} className="text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Güvenlik görevlileri</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <CheckCircle size={18} className="text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Düzenli bakım ve kontrol</span>
                  </li>
                </ul>
              </div>

              {/* Event Transportation */}
              <div className="bg-secondary rounded-lg p-8 hover:shadow-lg transition-shadow duration-300">
                <h3 className="text-2xl font-bold mb-4 text-foreground">
                  Etkinlik Taşımacılığı
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Konferanslar, seminerler, turizm ve diğer etkinlikler için grup taşımacılığı hizmetleri
                  sunmaktayız. Esnek planlamalar ile etkinliklerinizi başarılı kılmaktayız.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex gap-2 items-start">
                    <CheckCircle size={18} className="text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Grup taşımacılığı</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <CheckCircle size={18} className="text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Turizm paketleri</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <CheckCircle size={18} className="text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Konferans ve seminer taşımacılığı</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <CheckCircle size={18} className="text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Kişiselleştirilmiş rotalar</span>
                  </li>
                </ul>
              </div>

              {/* Charter Services */}
              <div className="bg-secondary rounded-lg p-8 hover:shadow-lg transition-shadow duration-300">
                <h3 className="text-2xl font-bold mb-4 text-foreground">
                  Charter Hizmetleri
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Özel ihtiyaçlar için charter taşımacılık hizmetleri sunmaktayız. Araç seçiminden
                  rotaya kadar tüm detaylar müşteri isteklerine göre düzenlenmektedir.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex gap-2 items-start">
                    <CheckCircle size={18} className="text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Uzun mesafe taşımacılığı</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <CheckCircle size={18} className="text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">VIP ve özel hizmetler</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <CheckCircle size={18} className="text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Çeşitli araç seçenekleri</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <CheckCircle size={18} className="text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Tur rehberi hizmetleri</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Fleet & Safety */}
        <section className="py-20 bg-secondary">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold mb-12 text-foreground text-center">
              Araç Filosu ve Güvenlik
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white rounded-lg p-8 border border-border">
                <h3 className="text-2xl font-bold mb-4 text-foreground">
                  Modern Araç Filosu
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Aktaş Grup'un taşımacılık bölümü, modern ve konforlu araçlardan oluşan geniş bir
                  filosu ile hizmet vermektedir.
                </p>
                <ul className="space-y-2">
                  <li className="flex gap-2 items-start">
                    <CheckCircle size={18} className="text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Minibüs (12-20 kişi)</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <CheckCircle size={18} className="text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Otobüs (30-50 kişi)</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <CheckCircle size={18} className="text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Klimalı ve konforlu iç mekan</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <CheckCircle size={18} className="text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Düzenli bakım ve güvenlik kontrolü</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-lg p-8 border border-border">
                <h3 className="text-2xl font-bold mb-4 text-foreground">
                  Güvenlik Standartları
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Yolcu güvenliği bizim en yüksek önceliğimizdir. Tüm araçlar ve sürücüler
                  en yüksek standartları karşılamaktadır.
                </p>
                <ul className="space-y-2">
                  <li className="flex gap-2 items-start">
                    <CheckCircle size={18} className="text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Eğitimli ve sertifikalı sürücüler</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <CheckCircle size={18} className="text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">GPS ve güvenlik kamera sistemi</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <CheckCircle size={18} className="text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Kapsamlı sigorta kapsamı</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <CheckCircle size={18} className="text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Acil durum protokolleri</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Locations */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold mb-12 text-foreground text-center">
              Hizmet Bölgeleri
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-secondary rounded-lg p-8">
                <h3 className="text-2xl font-bold mb-4 text-foreground">
                  Ankara Ofisi
                </h3>
                <p className="text-muted-foreground mb-4">
                  Ankara ve çevresinde personel ve öğrenci taşımacılığı hizmetleri sunmaktayız.
                </p>
                <div className="space-y-2 text-muted-foreground">
                  <p><strong>Telefon:</strong> +90 (555) 123-4567</p>
                  <p><strong>E-posta:</strong> ankara@aktas-grup.com</p>
                  <p><strong>Adres:</strong> Ankara, Akyurt/Çubuk</p>
                </div>
              </div>
              <div className="bg-secondary rounded-lg p-8">
                <h3 className="text-2xl font-bold mb-4 text-foreground">
                  Antalya Ofisi
                </h3>
                <p className="text-muted-foreground mb-4">
                  Antalya ve çevresinde turizm ve etkinlik taşımacılığı hizmetleri sunmaktayız.
                </p>
                <div className="space-y-2 text-muted-foreground">
                  <p><strong>Telefon:</strong> +90 (555) 987-6543</p>
                  <p><strong>E-posta:</strong> antalya@aktas-grup.com</p>
                  <p><strong>Adres:</strong> Antalya</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-6">
              Taşımacılık İhtiyaçlarınız İçin Bize Ulaşın
            </h2>
            <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
              Ankara ve Antalya'da güvenilir, profesyonel ve konforlu taşımacılık hizmetleri için
              iletişime geçin.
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
