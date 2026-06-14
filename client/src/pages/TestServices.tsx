import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  CheckCircle2,
  Zap,
  Cpu,
  ShieldCheck,
  Activity,
  Gauge,
  MapPin,
  Clock,
  BatteryCharging,
} from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import InteractiveTrackMap from "@/components/InteractiveTrackMap";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

/**
 * TEST SERVICES PAGE (Redesigned)
 * Design: Premium Engineering Prestige (Dark Theme)
 * Detailed information about automotive testing services with infographic feel
 */

export default function TestServices() {
  const { t } = useTranslation();

  const fadeUpVariant: any = {
    hidden: { opacity: 0, y: 30 },
    visible: (custom: number = 0) => ({
      opacity: 1,
      y: 0,
      transition: { delay: custom * 0.1, duration: 0.8, ease: "easeOut" },
    }),
  };

  const fadeVariant = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 1.2 } },
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-primary/30 overflow-hidden">
      <SEOHead
        title="MAN Test Hizmetleri | Aktaş Grup"
        description="Türkiye'nin tek MAN onaylı saha validasyon tesisi. 1.4 km dayanıklılık pisti, ADAS ve elektrikli araç testleri."
        path="/test-services"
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
            className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,91,159,0.15),transparent_50%)]"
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
              <ShieldCheck size={16} /> LABORATUVAR_KAPASİTESİ
            </motion.div>
            <motion.h1
              custom={1}
              initial="hidden"
              animate="visible"
              variants={fadeUpVariant}
              className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 text-white tracking-tight"
            >
              Otomotiv Test <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-primary">
                Hizmetleri
              </span>
            </motion.h1>
            <motion.p
              custom={2}
              initial="hidden"
              animate="visible"
              variants={fadeUpVariant}
              className="text-lg sm:text-xl text-slate-400 max-w-2xl font-light leading-relaxed"
            >
              Ankara Akyurt'taki 1.4 km uzunluğundaki özel tasarım dayanıklılık
              pistimizde, MAN ve Volkswagen standartlarında ölçülebilir saha
              validasyonu.
            </motion.p>
          </div>
        </section>

        {/* FACILITY METRICS - INFOGRAPHIC STYLE */}
        <section className="py-12 bg-[#090e17] border-b border-white/5 relative z-20 -mt-8">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                {
                  icon: MapPin,
                  val: "50.000",
                  unit: "m²",
                  label: "Test Alanı",
                },
                {
                  icon: Activity,
                  val: "1.4",
                  unit: "km",
                  label: "Pist Uzunluğu",
                },
                {
                  icon: Gauge,
                  val: "33",
                  unit: "km",
                  label: "1 Tur Yıpranma Eşdeğeri",
                },
                {
                  icon: Clock,
                  val: "7/24",
                  unit: "",
                  label: "Operasyon Kapasitesi",
                },
              ].map((metric, idx) => (
                <motion.div
                  key={idx}
                  custom={idx}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUpVariant}
                  className="bg-slate-900/50 backdrop-blur-md border border-slate-800 p-6 rounded-xl hover:border-primary/40 transition-colors"
                >
                  <metric.icon className="text-primary mb-4" size={24} />
                  <div className="text-3xl font-light text-white mb-1">
                    {metric.val}
                    {metric.unit && (
                      <span className="text-base text-primary font-bold ml-1">
                        {metric.unit}
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-slate-500 uppercase tracking-wider font-mono">
                    {metric.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* INTERACTIVE TEST TRACK MAP */}
        <section className="py-20 bg-[#070c15] border-b border-white/5">
          <div className="container mx-auto px-4">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeUpVariant}
            >
              <InteractiveTrackMap />
            </motion.div>
          </div>
        </section>

        {/* WHY AKTAS GRUP - DISCIPLINE */}
        <section className="py-24 bg-background overflow-hidden relative">
          {/* Subtle grid */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.4 }}
            transition={{ duration: 2 }}
            viewport={{ once: true }}
            className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:48px_48px]"
          ></motion.div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={{
                  hidden: { opacity: 0, x: -30 },
                  visible: {
                    opacity: 1,
                    x: 0,
                    transition: { duration: 0.8, ease: "easeOut" },
                  },
                }}
              >
                <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white leading-tight">
                  Alman Mühendislik <br /> Disiplini
                </h2>
                <p className="text-lg text-slate-400 leading-relaxed mb-8 font-light">
                  Test süreçlerimiz sadece bir sürüşten ibaret değildir.
                  Pilotlarımız, Avrupa standartlarında yüksek konsantrasyon ve
                  sıfır hata prensibiyle, katı prosedürlere bağlı olarak
                  çalışır.
                </p>

                <div className="bg-slate-900/40 border-l-2 border-primary p-6 rounded-r-xl mb-8 transition-all hover:bg-slate-900/60">
                  <div className="flex items-center gap-3 mb-3">
                    <Clock size={20} className="text-primary" />
                    <h3 className="text-xl font-bold text-white">
                      4.5 Saat Sürüş / 45 Dk Dinlenme
                    </h3>
                  </div>
                  <p className="text-slate-400">
                    Testlerin güvenilirliği ve tekrarlanabilirliği için
                    pilotlarımızın maksimum konsantrasyonunu sağlıyoruz. Bu katı
                    kural, yorgunluk kaynaklı veri sapmalarını tamamen ortadan
                    kaldırır.
                  </p>
                </div>

                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <CheckCircle2
                      size={20}
                      className="text-primary mt-1 shrink-0"
                    />
                    <span className="text-slate-300">
                      Asfalt, beton, doğal taş ve çelik plakalardan oluşan çoklu
                      zemin yapısı
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2
                      size={20}
                      className="text-primary mt-1 shrink-0"
                    />
                    <span className="text-slate-300">
                      Anlık veri akışı ve günlük raporlama disiplini
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2
                      size={20}
                      className="text-primary mt-1 shrink-0"
                    />
                    <span className="text-slate-300">
                      Gizlilik ve prototip güvenliği prosedürleri
                    </span>
                  </li>
                </ul>
              </motion.div>

              {/* Image/Graphic Side */}
              <motion.div
                className="relative"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={{
                  hidden: { opacity: 0, scale: 0.95 },
                  visible: {
                    opacity: 1,
                    scale: 1,
                    transition: { duration: 1, ease: "easeOut", delay: 0.2 },
                  },
                }}
              >
                <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full"></div>
                <div className="relative rounded-2xl overflow-hidden border border-slate-800 shadow-2xl">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060a12] via-transparent to-transparent z-10"></div>
                  <img
                    src="https://d2xsxph8kpxj0f.cloudfront.net/310519663628615131/RyHaV649C2JEBdw64DSmJV/hero-test-track-NzoRMneo35WgMqf3i5cetB.webp"
                    alt="Test Pisti"
                    className="w-full h-auto object-cover grayscale opacity-80 mix-blend-luminosity hover:grayscale-0 hover:mix-blend-normal transition-all duration-700"
                  />
                  <div className="absolute bottom-6 left-6 z-20">
                    <div className="bg-black/50 backdrop-blur-md border border-white/10 px-4 py-2 rounded-lg inline-flex items-center gap-2">
                      <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                      <span className="text-white text-sm font-mono">
                        GİZLİLİK_BÖLGESİ_AKTİF
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* TEST VEHICLES */}
        <section className="py-24 bg-[#060a12] border-t border-white/5">
          <div className="container mx-auto px-4">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeUpVariant}
              className="max-w-3xl mb-12"
            >
              <div className="inline-flex items-center gap-2 text-primary font-mono text-sm tracking-widest uppercase mb-4 bg-primary/10 border border-primary/20 px-3 py-1.5 rounded">
                <Gauge size={16} /> MAN_FİLOSU
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-5 tracking-tight">
                Test Araçlarımız
              </h2>
              <p className="text-lg text-slate-400 leading-relaxed">
                MAN TGM, MAN TGS ve MAN TGX araçlarıyla saha koşullarına uygun,
                kontrollü ve ölçülebilir test süreçleri yürütüyoruz.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  name: "MAN TGM",
                  image: "/assets/images/man/man-tgm.jpeg",
                  description:
                    "Dağıtım, şehir içi operasyon ve orta segment test süreçleri için dengeli platform.",
                },
                {
                  name: "MAN TGS",
                  image: "/assets/images/man/man-tgs.jpeg",
                  description:
                    "Ağır hizmet, dayanıklılık ve zorlu saha koşullarına yönelik test çalışmaları için güçlü çözüm.",
                },
                {
                  name: "MAN TGX",
                  image: "/assets/images/man/man-tgx.jpg",
                  description:
                    "Uzun yol, performans ve yüksek verimlilik odaklı test senaryoları için ideal araç.",
                },
              ].map((vehicle, idx) => (
                <motion.article
                  key={vehicle.name}
                  custom={idx}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-50px" }}
                  variants={fadeUpVariant}
                  className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] shadow-xl shadow-black/20 transition-all hover:border-primary/30 hover:bg-white/[0.06]"
                >
                  <div className="aspect-video overflow-hidden bg-slate-900">
                    <img
                      src={vehicle.image}
                      alt={vehicle.name}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="mb-3 text-2xl font-bold tracking-tight text-white">
                      {vehicle.name}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-400">
                      {vehicle.description}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* DETAILED SERVICES - TECH CARDS */}
        <section className="py-24 bg-[#060a12] border-t border-white/5">
          <div className="container mx-auto px-4">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeUpVariant}
              className="text-center max-w-3xl mx-auto mb-20"
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">
                Test Modülleri
              </h2>
              <p className="text-slate-400 text-lg font-light">
                Global üreticilerin ihtiyaçlarına göre özelleştirilebilen,
                uluslararası normlara (ISO, IEC, UNECE) uygun validasyon
                modüllerimiz.
              </p>
            </motion.div>

            <div className="space-y-12">
              {/* Module 1: Diesel & Gas */}
              <motion.div
                custom={0}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={fadeUpVariant}
                className="bg-[#0b1120] border border-slate-800 rounded-2xl p-8 md:p-12 shadow-xl relative overflow-hidden group hover:border-primary/30 transition-colors"
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px] group-hover:bg-primary/10 transition-colors"></div>
                <div className="flex flex-col md:flex-row gap-8 md:gap-16 relative z-10">
                  <div className="md:w-1/3">
                    <div className="w-16 h-16 bg-slate-900 border border-slate-700 rounded-xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110">
                      <Activity size={32} className="text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4">
                      Dizel & Gazlı Testler
                    </h3>
                    <p className="text-slate-400 leading-relaxed font-light mb-6">
                      Geleneksel içten yanmalı motor sistemleri için uzun dönem
                      dayanıklılık, termal yönetim ve mekanik yorgunluk
                      testleri.
                    </p>
                  </div>
                  <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-xl">
                      <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">
                        Analiz Parametreleri
                      </h4>
                      <ul className="space-y-3 text-slate-400 text-sm">
                        <li className="flex gap-2">
                          <span className="text-primary">›</span> Motor
                          performans ve dayanıklılık
                        </li>
                        <li className="flex gap-2">
                          <span className="text-primary">›</span> Şanzıman ve
                          güç aktarımı
                        </li>
                        <li className="flex gap-2">
                          <span className="text-primary">›</span> Süspansiyon ve
                          şasi yorgunluğu
                        </li>
                        <li className="flex gap-2">
                          <span className="text-primary">›</span> Gerçek yol
                          yakıt tüketimi profilini çıkarma
                        </li>
                      </ul>
                    </div>
                    <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-xl">
                      <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">
                        Referans Normlar
                      </h4>
                      <ul className="space-y-3 text-slate-400 text-sm font-mono">
                        <li className="flex gap-2">
                          <span className="text-slate-600">▪</span> ISO 6954
                        </li>
                        <li className="flex gap-2">
                          <span className="text-primary">▪</span> MAN Test
                          Protokolleri
                        </li>
                        <li className="flex gap-2">
                          <span className="text-slate-600">▪</span> VW Group
                          Standartları
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Module 2: EV */}
              <motion.div
                custom={1}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={fadeUpVariant}
                className="bg-[#0b1120] border border-slate-800 rounded-2xl p-8 md:p-12 shadow-xl relative overflow-hidden group hover:border-primary/30 transition-colors"
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px] group-hover:bg-primary/10 transition-colors"></div>
                <div className="flex flex-col md:flex-row gap-8 md:gap-16 relative z-10">
                  <div className="md:w-1/3">
                    <div className="w-16 h-16 bg-slate-900 border border-slate-700 rounded-xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110">
                      <BatteryCharging size={32} className="text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4">
                      Elektrikli Araç (EV)
                    </h3>
                    <p className="text-slate-400 leading-relaxed font-light mb-6">
                      Yeni nesil EV mimarileri için batarya deşarj profilleri,
                      termal runaway risk analizleri ve invertör stres testleri.
                    </p>
                  </div>
                  <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-xl">
                      <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">
                        Analiz Parametreleri
                      </h4>
                      <ul className="space-y-3 text-slate-400 text-sm">
                        <li className="flex gap-2">
                          <span className="text-primary">›</span> Gerçek yol
                          batarya deşarj döngüsü
                        </li>
                        <li className="flex gap-2">
                          <span className="text-primary">›</span> Güç
                          elektroniği termal yönetimi
                        </li>
                        <li className="flex gap-2">
                          <span className="text-primary">›</span> Rejeneratif
                          frenleme verimliliği
                        </li>
                        <li className="flex gap-2">
                          <span className="text-primary">›</span> Soğuk/Sıcak
                          iklim simülasyon etkileri
                        </li>
                      </ul>
                    </div>
                    <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-xl">
                      <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">
                        Referans Normlar
                      </h4>
                      <ul className="space-y-3 text-slate-400 text-sm font-mono">
                        <li className="flex gap-2">
                          <span className="text-slate-600">▪</span> ISO 12405
                          (Batarya)
                        </li>
                        <li className="flex gap-2">
                          <span className="text-slate-600">▪</span> IEC 61851
                        </li>
                        <li className="flex gap-2">
                          <span className="text-primary">▪</span> UNECE RegNo
                          100
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Module 3: ADAS */}
              <motion.div
                custom={2}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={fadeUpVariant}
                className="bg-[#0b1120] border border-slate-800 rounded-2xl p-8 md:p-12 shadow-xl relative overflow-hidden group hover:border-primary/30 transition-colors"
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px] group-hover:bg-primary/10 transition-colors"></div>
                <div className="flex flex-col md:flex-row gap-8 md:gap-16 relative z-10">
                  <div className="md:w-1/3">
                    <div className="w-16 h-16 bg-slate-900 border border-slate-700 rounded-xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110">
                      <Cpu size={32} className="text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4">
                      ADAS & Otonom Sistemler
                    </h3>
                    <p className="text-slate-400 leading-relaxed font-light mb-6">
                      Sensör füzyonu, radar/lidar kalibrasyonu ve gelişmiş
                      sürücü destek yazılımlarının fiziksel ortam validasyonu.
                    </p>
                  </div>
                  <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-xl">
                      <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">
                        Analiz Parametreleri
                      </h4>
                      <ul className="space-y-3 text-slate-400 text-sm">
                        <li className="flex gap-2">
                          <span className="text-primary">›</span> Adaptif Hız
                          Kontrolü (ACC) tepkisi
                        </li>
                        <li className="flex gap-2">
                          <span className="text-primary">›</span> Şerit Takip
                          Asistanı (LKA) kararlılığı
                        </li>
                        <li className="flex gap-2">
                          <span className="text-primary">›</span> Otonom Acil
                          Fren (AEB) senaryoları
                        </li>
                        <li className="flex gap-2">
                          <span className="text-primary">›</span> Yanlış pozitif
                          (False-positive) tespiti
                        </li>
                      </ul>
                    </div>
                    <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-xl">
                      <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">
                        Referans Normlar
                      </h4>
                      <ul className="space-y-3 text-slate-400 text-sm font-mono">
                        <li className="flex gap-2">
                          <span className="text-slate-600">▪</span> ISO 26262
                        </li>
                        <li className="flex gap-2">
                          <span className="text-slate-600">▪</span> SOTIF (ISO
                          26262-10)
                        </li>
                        <li className="flex gap-2">
                          <span className="text-primary">▪</span> UNECE RegNo
                          157
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-primary/10 border-t border-primary/20 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(0,91,159,0.2),transparent_70%)]"></div>
          <div className="container mx-auto px-4 text-center relative z-10">
            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariant}
              className="text-3xl md:text-5xl font-bold mb-6 text-white tracking-tight"
            >
              Prototipinizi Test Edelim
            </motion.h2>
            <motion.p
              custom={1}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariant}
              className="text-xl mb-10 text-slate-300 max-w-2xl mx-auto font-light"
            >
              Geleceğin otomotiv teknolojilerini, bugünün en zorlu koşullarında,
              mutlak gizlilik prensibiyle test ediyoruz.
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
                  className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-10 py-6 rounded-md shadow-[0_0_40px_rgba(0,91,159,0.5)] transition-transform hover:scale-105"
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
