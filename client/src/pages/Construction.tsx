import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  CheckCircle2,
  Building2,
  HardHat,
  ShieldCheck,
  Hammer,
} from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import { motion } from "framer-motion";

/**
 * CONSTRUCTION SERVICES PAGE
 * Design: Premium Engineering Prestige (Dark Theme)
 * Information about construction and building solutions
 */

export default function Construction() {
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
        title="İnşaat ve Taahhüt Çözümleri | Aktaş Grup"
        description="Antalya merkezli endüstriyel ve ticari yapı projeleri. ISO 9001 kalite yönetimi ve sıfır iş kazası hedefiyle çalışan mühendislik ekibi."
        path="/construction"
      />
      <Navigation />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative pt-32 pb-20 overflow-hidden border-b border-white/5">
          <div className="absolute inset-0 bg-[#060a12]"></div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2 }}
            className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:48px_48px]"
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
              <Building2 size={16} /> ENDÜSTRİYEL_VE_TİCARİ_YAPILAR
            </motion.div>
            <motion.h1
              custom={1}
              initial="hidden"
              animate="visible"
              variants={fadeUpVariant}
              className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 text-white tracking-tight"
            >
              İnşaat ve Taahhüt <br />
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
              Antalya merkezli, yüksek mühendislik standartlarına ve katı İSG
              kurallarına tabi kontrollü yapı projeleri.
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
                Mühendislik Temelli Yapı Çözümleri
              </h2>
              <p className="text-lg text-slate-400 leading-relaxed font-light">
                İnşaat bölümümüz, uzun yıllara dayanan saha tecrübesini modern
                mühendislik disipliniyle birleştirir. Sıfır hata ve maksimum iş
                güvenliği prensibiyle projeleri zamanında ve bütçesinde teslim
                ediyoruz.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Commercial Buildings */}
              <motion.div
                custom={0}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={fadeUpVariant}
                className="bg-[#0b1120] border border-slate-800 rounded-2xl p-8 hover:border-primary/30 transition-colors group"
              >
                <div className="w-14 h-14 bg-slate-900 border border-slate-700 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Building2 size={28} className="text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-primary transition-colors">
                  Ticari Yapılar
                </h3>
                <p className="text-slate-400 mb-6 leading-relaxed font-light">
                  Modern ofis binaları, ticari merkezler ve endüstriyel
                  tesislerin yüksek teknoloji standartlarında inşası.
                </p>
                <ul className="space-y-3">
                  <li className="flex gap-3 items-start">
                    <CheckCircle2
                      size={18}
                      className="text-primary shrink-0 mt-0.5"
                    />
                    <span className="text-slate-300 text-sm">
                      Proje yönetimi ve teknik danışmanlık
                    </span>
                  </li>
                  <li className="flex gap-3 items-start">
                    <CheckCircle2
                      size={18}
                      className="text-primary shrink-0 mt-0.5"
                    />
                    <span className="text-slate-300 text-sm">
                      Yapısal tasarım ve statik analiz
                    </span>
                  </li>
                  <li className="flex gap-3 items-start">
                    <CheckCircle2
                      size={18}
                      className="text-primary shrink-0 mt-0.5"
                    />
                    <span className="text-slate-300 text-sm">
                      Akıllı bina (BMS) entegrasyonu
                    </span>
                  </li>
                </ul>
              </motion.div>

              {/* Residential Projects */}
              <motion.div
                custom={1}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={fadeUpVariant}
                className="bg-[#0b1120] border border-slate-800 rounded-2xl p-8 hover:border-primary/30 transition-colors group"
              >
                <div className="w-14 h-14 bg-slate-900 border border-slate-700 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <HardHat size={28} className="text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-primary transition-colors">
                  Konut Projeleri
                </h3>
                <p className="text-slate-400 mb-6 leading-relaxed font-light">
                  Yaşam kalitesini optimize eden, deprem yönetmeliklerine %100
                  uyumlu, enerji verimliliği yüksek yaşam alanları.
                </p>
                <ul className="space-y-3">
                  <li className="flex gap-3 items-start">
                    <CheckCircle2
                      size={18}
                      className="text-primary shrink-0 mt-0.5"
                    />
                    <span className="text-slate-300 text-sm">
                      Premium apartman ve villa inşaatı
                    </span>
                  </li>
                  <li className="flex gap-3 items-start">
                    <CheckCircle2
                      size={18}
                      className="text-primary shrink-0 mt-0.5"
                    />
                    <span className="text-slate-300 text-sm">
                      Zemin etüdü ve güçlendirme
                    </span>
                  </li>
                  <li className="flex gap-3 items-start">
                    <CheckCircle2
                      size={18}
                      className="text-primary shrink-0 mt-0.5"
                    />
                    <span className="text-slate-300 text-sm">
                      Katı kalite kontrol protokolleri
                    </span>
                  </li>
                </ul>
              </motion.div>

              {/* Infrastructure */}
              <motion.div
                custom={0}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={fadeUpVariant}
                className="bg-[#0b1120] border border-slate-800 rounded-2xl p-8 hover:border-primary/30 transition-colors group"
              >
                <div className="w-14 h-14 bg-slate-900 border border-slate-700 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <ShieldCheck size={28} className="text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-primary transition-colors">
                  Altyapı Projeleri
                </h3>
                <p className="text-slate-400 mb-6 leading-relaxed font-light">
                  Dayanıklı ve sürdürülebilir şehir şebekeleri, harita
                  mühendisliği ve endüstriyel altyapı kurulumları.
                </p>
                <ul className="space-y-3">
                  <li className="flex gap-3 items-start">
                    <CheckCircle2
                      size={18}
                      className="text-primary shrink-0 mt-0.5"
                    />
                    <span className="text-slate-300 text-sm">
                      Su, gaz ve kanalizasyon hatları
                    </span>
                  </li>
                  <li className="flex gap-3 items-start">
                    <CheckCircle2
                      size={18}
                      className="text-primary shrink-0 mt-0.5"
                    />
                    <span className="text-slate-300 text-sm">
                      Elektrik ve fiber optik telekomünikasyon
                    </span>
                  </li>
                  <li className="flex gap-3 items-start">
                    <CheckCircle2
                      size={18}
                      className="text-primary shrink-0 mt-0.5"
                    />
                    <span className="text-slate-300 text-sm">
                      Yol, asfalt ve saha betonlaması
                    </span>
                  </li>
                </ul>
              </motion.div>

              {/* Renovation */}
              <motion.div
                custom={1}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={fadeUpVariant}
                className="bg-[#0b1120] border border-slate-800 rounded-2xl p-8 hover:border-primary/30 transition-colors group"
              >
                <div className="w-14 h-14 bg-slate-900 border border-slate-700 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Hammer size={28} className="text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-primary transition-colors">
                  Renovasyon & Restorasyon
                </h3>
                <p className="text-slate-400 mb-6 leading-relaxed font-light">
                  Mevcut yapıların sismik güçlendirmesi, modernizasyonu ve
                  tarihi dokuyu koruyan restorasyon işlemleri.
                </p>
                <ul className="space-y-3">
                  <li className="flex gap-3 items-start">
                    <CheckCircle2
                      size={18}
                      className="text-primary shrink-0 mt-0.5"
                    />
                    <span className="text-slate-300 text-sm">
                      Yapısal durum analizi ve raporlama
                    </span>
                  </li>
                  <li className="flex gap-3 items-start">
                    <CheckCircle2
                      size={18}
                      className="text-primary shrink-0 mt-0.5"
                    />
                    <span className="text-slate-300 text-sm">
                      Karbon fiber vb. sismik güçlendirme
                    </span>
                  </li>
                  <li className="flex gap-3 items-start">
                    <CheckCircle2
                      size={18}
                      className="text-primary shrink-0 mt-0.5"
                    />
                    <span className="text-slate-300 text-sm">
                      Enerji verimliliği (Yalıtım) iyileştirmeleri
                    </span>
                  </li>
                </ul>
              </motion.div>
            </div>
          </div>
        </section>

        {/* METRICS & DISCIPLINE */}
        <section className="py-20 bg-background border-b border-white/5 relative overflow-hidden">
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px]"></div>
          <div className="container mx-auto px-4 relative z-10">
            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariant}
              className="text-3xl md:text-5xl font-bold mb-12 text-white text-center"
            >
              İSG ve Kalite Standartları
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <motion.div
                custom={0}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUpVariant}
                className="bg-slate-900/50 backdrop-blur-md border border-slate-800 rounded-xl p-8"
              >
                <div className="text-4xl font-light text-white mb-2">
                  0<span className="text-primary font-bold ml-1">%</span>
                </div>
                <h3 className="text-lg font-bold mb-3 text-white">
                  İş Kazası Toleransı
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed font-light">
                  Tüm şantiyelerimizde sıfır kaza hedefiyle çalışır, personel
                  eğitimlerini periyodik olarak yineler ve sıkı saha denetimleri
                  yaparız.
                </p>
              </motion.div>
              <motion.div
                custom={1}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUpVariant}
                className="bg-slate-900/50 backdrop-blur-md border border-slate-800 rounded-xl p-8 border-t-2 border-t-primary"
              >
                <div className="text-4xl font-light text-white mb-2">
                  ISO
                  <span className="text-primary font-bold ml-2 text-2xl">
                    9001
                  </span>
                </div>
                <h3 className="text-lg font-bold mb-3 text-white">
                  Kalite Yönetimi
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed font-light">
                  Uluslararası kalite yönetim sistemlerine entegre süreç
                  yönetimi. Her dökülen beton, her bağlanan demir standartlara
                  tabidir.
                </p>
              </motion.div>
              <motion.div
                custom={2}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUpVariant}
                className="bg-slate-900/50 backdrop-blur-md border border-slate-800 rounded-xl p-8"
              >
                <div className="text-4xl font-light text-white mb-2">
                  100<span className="text-primary font-bold ml-1">%</span>
                </div>
                <h3 className="text-lg font-bold mb-3 text-white">
                  Zamanında Teslim
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed font-light">
                  Mühendislik tabanlı proje takvimlendirmesi sayesinde sapmaları
                  öngörür ve taahhüt ettiğimiz tarihte anahtar teslim yaparız.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-primary/10 border-t border-primary/20 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(0,91,159,0.15),transparent_70%)]"></div>
          <div className="container mx-auto px-4 text-center relative z-10">
            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariant}
              className="text-3xl md:text-5xl font-bold mb-6 text-white tracking-tight"
            >
              Projenizi Birlikte İnşa Edelim
            </motion.h2>
            <motion.p
              custom={1}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariant}
              className="text-xl mb-10 text-slate-300 max-w-2xl mx-auto font-light"
            >
              Endüstriyel tesisiniz, ticari kompleksiniz veya konut projeniz
              için teknik ekibimizle görüşün.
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
                  Keşif ve Teklif İste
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
