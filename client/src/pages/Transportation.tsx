import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  CheckCircle2,
  Truck,
  Bus,
  ShieldCheck,
  MapPin,
  Briefcase,
} from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import { motion } from "framer-motion";

/**
 * TRANSPORTATION SERVICES PAGE
 * Design: Premium Engineering Prestige (Dark Theme)
 * Information about transportation and logistics solutions
 */

export default function Transportation() {
  const fadeUpVariant: any = {
    hidden: { opacity: 0, y: 30 },
    visible: (custom: number = 0) => ({
      opacity: 1,
      y: 0,
      transition: { delay: custom * 0.1, duration: 0.8, ease: "easeOut" },
    }),
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-primary/30">
      <SEOHead
        title="Taşımacılık Çözümleri | Aktaş Grup"
        description="GPS destekli filo yönetimi, personel ve öğrenci lojistiği. 7/24 telemetri izleme ve psikoteknik onaylı sürücü kadrosu."
        path="/transportation"
      />
      <Navigation />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative pt-32 pb-20 overflow-hidden border-b border-white/5">
          <div className="absolute inset-0 bg-[#060a12]"></div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 3, ease: "easeOut" }}
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(0,91,159,0.15),transparent_50%)]"
          ></motion.div>
          <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>

          <div className="container mx-auto px-4 relative z-10">
            <motion.div
              custom={0}
              initial="hidden"
              animate="visible"
              variants={fadeUpVariant}
              className="inline-flex items-center gap-2 text-primary font-mono text-sm tracking-widest uppercase mb-6 bg-primary/10 border border-primary/20 px-3 py-1.5 rounded"
            >
              <Truck size={16} /> FİLO_YÖNETİMİ_VE_LOJİSTİK
            </motion.div>
            <motion.h1
              custom={1}
              initial="hidden"
              animate="visible"
              variants={fadeUpVariant}
              className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 text-white tracking-tight"
            >
              Taşımacılık <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-300 to-slate-500">
                Çözümleri
              </span>
            </motion.h1>
            <motion.p
              custom={2}
              initial="hidden"
              animate="visible"
              variants={fadeUpVariant}
              className="text-lg sm:text-xl text-slate-400 max-w-2xl font-light leading-relaxed"
            >
              Ankara ve Antalya operasyon merkezlerimizde, GPS destekli anlık
              takip sistemleriyle entegre kurumsal personel ve öğrenci
              lojistiği.
            </motion.p>
          </div>
        </section>

        {/* SERVICES OVERVIEW */}
        <section className="py-24 bg-[#090e17] border-b border-white/5">
          <div className="container mx-auto px-4">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeUpVariant}
              className="max-w-3xl mx-auto text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
                Operasyonel Disiplin
              </h2>
              <p className="text-lg text-slate-400 leading-relaxed font-light">
                Gelişmiş filo takip altyapımız ve sürekli eğitime tabi tutulan
                sertifikalı sürücü kadromuz ile taşımacılığı sadece bir noktadan
                diğerine gitmek olmaktan çıkarıp, ölçülebilir bir operasyona
                dönüştürüyoruz.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Employee Transportation */}
              <motion.div
                custom={0}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={fadeUpVariant}
                className="bg-[#0b1120] border border-slate-800 rounded-2xl p-8 hover:border-primary/30 transition-colors group"
              >
                <div className="w-14 h-14 bg-slate-900 border border-slate-700 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Briefcase size={28} className="text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-primary transition-colors">
                  Personel Taşımacılığı
                </h3>
                <p className="text-slate-400 mb-6 leading-relaxed font-light">
                  Kurumsal şirketler ve fabrikalar için optimize edilmiş
                  rotasyon planlaması ve vardiya senkronizasyonu.
                </p>
                <ul className="space-y-3">
                  <li className="flex gap-3 items-start">
                    <CheckCircle2
                      size={18}
                      className="text-primary shrink-0 mt-0.5"
                    />
                    <span className="text-slate-300 text-sm">
                      Optimum rota ve zaman analizleri
                    </span>
                  </li>
                  <li className="flex gap-3 items-start">
                    <CheckCircle2
                      size={18}
                      className="text-primary shrink-0 mt-0.5"
                    />
                    <span className="text-slate-300 text-sm">
                      Vardiyalı üretim tesislerine tam entegrasyon
                    </span>
                  </li>
                  <li className="flex gap-3 items-start">
                    <CheckCircle2
                      size={18}
                      className="text-primary shrink-0 mt-0.5"
                    />
                    <span className="text-slate-300 text-sm">
                      Anlık araç ve yolcu takip raporlaması
                    </span>
                  </li>
                </ul>
              </motion.div>

              {/* Student Transportation */}
              <motion.div
                custom={1}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={fadeUpVariant}
                className="bg-[#0b1120] border border-slate-800 rounded-2xl p-8 hover:border-primary/30 transition-colors group"
              >
                <div className="w-14 h-14 bg-slate-900 border border-slate-700 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Bus size={28} className="text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-primary transition-colors">
                  Öğrenci Taşımacılığı
                </h3>
                <p className="text-slate-400 mb-6 leading-relaxed font-light">
                  Milli Eğitim Bakanlığı standartlarının üzerinde, katı güvenlik
                  protokolleri ve kamera izleme sistemleriyle donatılmış okul
                  servisleri.
                </p>
                <ul className="space-y-3">
                  <li className="flex gap-3 items-start">
                    <CheckCircle2
                      size={18}
                      className="text-primary shrink-0 mt-0.5"
                    />
                    <span className="text-slate-300 text-sm">
                      Sertifikalı rehber personel eşliği
                    </span>
                  </li>
                  <li className="flex gap-3 items-start">
                    <CheckCircle2
                      size={18}
                      className="text-primary shrink-0 mt-0.5"
                    />
                    <span className="text-slate-300 text-sm">
                      Ebeveynlere özel SMS bilgilendirme
                    </span>
                  </li>
                  <li className="flex gap-3 items-start">
                    <CheckCircle2
                      size={18}
                      className="text-primary shrink-0 mt-0.5"
                    />
                    <span className="text-slate-300 text-sm">
                      Araç içi 360° kamera kayıt sistemleri
                    </span>
                  </li>
                </ul>
              </motion.div>
            </div>
          </div>
        </section>

        {/* FLEET & SAFETY */}
        <section className="py-20 bg-background border-b border-white/5 relative overflow-hidden">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px]"></div>
          <div className="container mx-auto px-4 relative z-10">
            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariant}
              className="text-3xl md:text-5xl font-bold mb-12 text-white text-center"
            >
              Filo ve Güvenlik Altyapısı
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <motion.div
                custom={0}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUpVariant}
                className="bg-slate-900/50 backdrop-blur-md border border-slate-800 rounded-xl p-8"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center">
                    <Truck className="text-primary" size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-white">
                    Modern Araç Filosu
                  </h3>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed font-light mb-6">
                  Filomuzun yaş ortalaması daima düşük tutulur. Yetkili servis
                  bakımları kesinlikle aksatılmayan, yüksek kondisyonlu ticari
                  araçlardan oluşur.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-[#060a12] p-4 rounded border border-slate-800/50">
                    <div className="text-primary font-mono text-sm mb-1">
                      KAPASİTE
                    </div>
                    <div className="text-white font-bold">12 - 50 Yolcu</div>
                  </div>
                  <div className="bg-[#060a12] p-4 rounded border border-slate-800/50">
                    <div className="text-primary font-mono text-sm mb-1">
                      BAKIM PERİYODU
                    </div>
                    <div className="text-white font-bold">
                      Tam Yetkili Servis
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                custom={1}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUpVariant}
                className="bg-slate-900/50 backdrop-blur-md border border-slate-800 rounded-xl p-8"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center">
                    <ShieldCheck className="text-primary" size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-white">
                    Telemetri ve Denetim
                  </h3>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed font-light mb-6">
                  Tıpkı test hizmetlerimizde olduğu gibi, operasyonlarımızı da
                  anlık veriyle yönetiyoruz. Hız, rota ihlali ve duraklama
                  süreleri merkezden izlenir.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-[#060a12] p-4 rounded border border-slate-800/50">
                    <div className="text-primary font-mono text-sm mb-1">
                      İZLEME
                    </div>
                    <div className="text-white font-bold">
                      7/24 GPS Kontrolü
                    </div>
                  </div>
                  <div className="bg-[#060a12] p-4 rounded border border-slate-800/50">
                    <div className="text-primary font-mono text-sm mb-1">
                      SÜRÜCÜ PROFİLİ
                    </div>
                    <div className="text-white font-bold">
                      Psikoteknik Onaylı
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* LOCATIONS */}
        <section className="py-20 bg-[#090e17] border-b border-white/5">
          <div className="container mx-auto px-4">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeUpVariant}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold text-white">
                Operasyon Merkezleri
              </h2>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <motion.div
                custom={0}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUpVariant}
                className="bg-[#0b1120] border border-slate-800 rounded-xl p-6 flex items-start gap-4"
              >
                <MapPin className="text-primary shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="text-xl font-bold mb-2 text-white">
                    Ankara Merkez
                  </h3>
                  <p className="text-slate-400 text-sm mb-3">
                    İç Anadolu bölgesi personel ve öğrenci lojistiği yönetim
                    merkezi.
                  </p>
                  <p className="text-slate-300 font-mono text-sm">
                    Akyurt / Çubuk
                  </p>
                </div>
              </motion.div>
              <motion.div
                custom={1}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUpVariant}
                className="bg-[#0b1120] border border-slate-800 rounded-xl p-6 flex items-start gap-4"
              >
                <MapPin className="text-primary shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="text-xl font-bold mb-2 text-white">
                    Antalya Şube
                  </h3>
                  <p className="text-slate-400 text-sm mb-3">
                    Akdeniz bölgesi personel ve turizm taşımacılığı
                    operasyonları.
                  </p>
                  <p className="text-slate-300 font-mono text-sm">Antalya</p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-primary/10 border-t border-primary/20 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(0,91,159,0.15),transparent_70%)]"></div>
          <div className="container mx-auto px-4 text-center relative z-10">
            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariant}
              className="text-3xl md:text-5xl font-bold mb-6 text-white tracking-tight"
            >
              Lojistik İhtiyaçlarınızı Çözelim
            </motion.h2>
            <motion.p
              custom={1}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariant}
              className="text-xl mb-10 text-slate-300 max-w-2xl mx-auto font-light"
            >
              Kurumunuz için detaylı rota analizi ve operasyon planı
              oluşturmamız için bizimle iletişime geçin.
            </motion.p>
            <motion.div
              custom={2}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariant}
            >
              <Link href="/contact">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-10 py-6 rounded-md shadow-[0_0_40px_rgba(0,91,159,0.4)] transition-transform hover:scale-105"
                >
                  Toplantı Planla
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
