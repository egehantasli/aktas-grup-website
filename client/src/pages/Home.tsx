import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import {
  ArrowRight,
  ShieldCheck,
  Activity,
  Gauge,
  ChevronRight,
  CheckCircle2,
  Zap,
  Cpu,
  Building2,
  Truck,
} from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

/**
 * HOME PAGE - Aktaş Grup (Redesigned)
 * Design: Premium Engineering Prestige (Dark Theme Focus)
 * Focus: 90% Test Services & MAN Partnership, 10% Other Services
 * Hero: MAN Partnership Authority & High-tech dashboard elements
 */

export default function Home() {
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
        title="Aktaş Grup | MAN & VW Stratejik Test Ortağı"
        description="Türkiye'nin tek MAN onaylı otomotiv test partneri. Ankara Akyurt'ta 1.4 km dayanıklılık pistinde saha validasyonu."
        path="/"
      />
      <Navigation />

      <main className="flex-1">
        {/* HERO SECTION - ENGINEERING AUTHORITY */}
        <section className="relative min-h-[90vh] flex items-center overflow-hidden border-b border-white/5">
          {/* Background Elements */}
          <div className="absolute inset-0 bg-[#060a12]"></div>

          {/* Tech Grid Pattern */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            transition={{ duration: 2 }}
            className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px]"
          ></motion.div>

          {/* Glow effects */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 3, ease: "easeOut" }}
            className="absolute top-1/4 -right-1/4 w-[800px] h-[800px] rounded-full bg-primary/20 blur-[120px] mix-blend-screen pointer-events-none"
          ></motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 3, ease: "easeOut", delay: 0.5 }}
            className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] rounded-full bg-blue-900/20 blur-[100px] mix-blend-screen pointer-events-none"
          ></motion.div>

          <div className="relative z-10 container mx-auto px-4 py-20 mt-10">
            <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
              {/* Prestige Badge */}
              <motion.div
                custom={0}
                initial="hidden"
                animate="visible"
                variants={fadeUpVariant}
                className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm font-medium text-primary-foreground/90 backdrop-blur-md shadow-[0_0_20px_rgba(0,91,159,0.2)]"
              >
                <ShieldCheck size={18} className="text-primary" />
                <span className="tracking-wide">
                  {t("home.heroBadge")}
                </span>
              </motion.div>

              <motion.h1
                custom={1}
                initial="hidden"
                animate="visible"
                variants={fadeUpVariant}
                className="text-[2.5rem] sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight leading-[1.1] text-white"
              >
                {t("home.heroTitle1")}{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-primary">
                  {t("home.heroTitle2")}
                </span>
                <br />
                {t("home.heroTitle3")}
              </motion.h1>

              <motion.p
                custom={2}
                initial="hidden"
                animate="visible"
                variants={fadeUpVariant}
                className="text-base sm:text-lg md:text-xl mb-10 text-slate-400 leading-relaxed max-w-2xl font-light"
              >
                {t("home.heroDesc")}
              </motion.p>

              <motion.div
                custom={3}
                initial="hidden"
                animate="visible"
                variants={fadeUpVariant}
                className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
              >
                <Link href="/test-services" className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-white font-semibold text-lg px-8 py-6 rounded-md shadow-[0_0_30px_rgba(0,91,159,0.4)] transition-all hover:scale-105"
                  >
                    {t("home.heroCta")}
                    <ArrowRight className="ml-2" size={20} />
                  </Button>
                </Link>
                <Link href="/contact" className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto border-slate-700 bg-slate-900/50 text-white hover:bg-slate-800 font-medium text-lg px-8 py-6 backdrop-blur-sm rounded-md transition-colors"
                  >
                    {t("home.heroCtaSecondary")}
                  </Button>
                </Link>
              </motion.div>
            </div>
          </div>
        </section>

        {/* TRUST INDICATORS - PARTNERS */}
        <section className="py-12 bg-[#03060c] border-b border-white/5 relative z-20">
          <div className="container mx-auto px-4">
            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeVariant}
              className="text-center text-sm font-medium tracking-[0.2em] text-slate-500 mb-8 uppercase"
            >
              {t("home.partners")}
            </motion.p>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeVariant}
              className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-70 hover:opacity-100 transition-opacity duration-500"
            >
              <div className="text-4xl md:text-5xl font-black tracking-tighter text-white">
                MAN
              </div>
              <div className="h-8 w-px bg-slate-800 hidden md:block"></div>
              <div className="text-2xl md:text-3xl font-bold tracking-tight text-white flex items-center gap-2">
                <div className="w-10 h-10 rounded-full border-2 border-white flex items-center justify-center">
                  <span className="text-xs">VW</span>
                </div>
                Volkswagen
              </div>
            </motion.div>
          </div>
        </section>

        {/* FIELD OPERATIONS VISUAL */}
        <section className="py-20 bg-[#060a12] border-b border-white/5 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(0,91,159,0.12),transparent_45%)]"></div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={fadeUpVariant}
                className="lg:col-span-4"
              >
                <div className="inline-flex items-center gap-2 text-primary font-medium tracking-widest text-sm uppercase mb-4">
                  <Truck size={16} /> Saha Operasyonları
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-5 text-white leading-tight">
                  Saha koşullarına uygun test operasyonları
                </h2>
                <p className="text-slate-400 text-lg leading-relaxed font-light">
                  Farklı araç tipleri ve operasyon senaryoları için kontrollü,
                  takip edilebilir ve ölçülebilir test süreçleri yürütüyoruz.
                </p>
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={fadeVariant}
                className="lg:col-span-8"
              >
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3 shadow-2xl shadow-black/30">
                  <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-xl shadow-black/25">
                    <img
                      src="/assets/images/man/test-field-stage.jpeg"
                      alt="Stage 7 test sahası operasyonu"
                      className="h-72 w-full object-cover md:h-80"
                    />
                  </div>
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div className="overflow-hidden rounded-xl border border-white/10 bg-slate-900 shadow-lg shadow-black/20">
                      <img
                        src="/assets/images/man/home-field-1.jpg"
                        alt="Yol koşullarında MAN test aracı"
                        className="h-36 w-full object-cover"
                      />
                    </div>
                    <div className="overflow-hidden rounded-xl border border-white/10 bg-slate-900 shadow-lg shadow-black/20">
                      <img
                        src="/assets/images/man/home-field-2.jpg"
                        alt="MAN yolcu taşıma aracı"
                        className="h-36 w-full object-cover"
                      />
                    </div>
                    <div className="overflow-hidden rounded-xl border border-white/10 bg-slate-900 shadow-lg shadow-black/20">
                      <img
                        src="/assets/images/man/home-field-3.jpg"
                        alt="Zorlu saha koşullarında MAN test aracı"
                        className="h-36 w-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ENGINEERING DASHBOARD - DATA METRICS */}
        <section className="py-24 bg-background relative overflow-hidden">
          <div className="container mx-auto px-4 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              {/* Text Side */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={{
                  hidden: { opacity: 0, x: -30 },
                  visible: {
                    opacity: 1,
                    x: 0,
                    transition: { duration: 0.8, ease: "easeOut" },
                  },
                }}
              >
                <div className="inline-flex items-center gap-2 text-primary font-medium tracking-widest text-sm uppercase mb-4">
                  <Activity size={16} /> {t("home.dashLabel")}
                </div>
                <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white leading-tight">
                  {t("home.dashTitle1")} <br />
                  {t("home.dashTitle2")}
                </h2>
                <p className="text-lg text-slate-400 leading-relaxed mb-8">
                  {t("home.dashDesc")}
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <CheckCircle2
                      className="text-primary mt-1 flex-shrink-0"
                      size={20}
                    />
                    <span className="text-slate-300">
                      {t("home.dashBullet1")}
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2
                      className="text-primary mt-1 flex-shrink-0"
                      size={20}
                    />
                    <span className="text-slate-300">
                      {t("home.dashBullet2")}
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2
                      className="text-primary mt-1 flex-shrink-0"
                      size={20}
                    />
                    <span className="text-slate-300">
                      {t("home.dashBullet3")}
                    </span>
                  </li>
                </ul>
              </motion.div>

              {/* Dashboard Side */}
              <motion.div
                className="relative"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={{
                  hidden: { opacity: 0, scale: 0.95, rotateY: 15 },
                  visible: {
                    opacity: 1,
                    scale: 1,
                    rotateY: 0,
                    transition: { duration: 1, ease: "easeOut", delay: 0.2 },
                  },
                }}
                style={{ perspective: 1000 }}
              >
                {/* Glow behind dashboard */}
                <div className="absolute inset-0 bg-primary/20 blur-[80px] rounded-full"></div>

                <div className="relative bg-[#0b1120] border border-slate-800 rounded-xl p-8 shadow-2xl backdrop-blur-xl">
                  {/* Dashboard Header */}
                  <div className="flex justify-between items-center mb-8 border-b border-slate-800 pb-4">
                    <div className="flex items-center gap-2">
                      <Gauge className="text-primary" size={20} />
                      <span className="text-sm font-medium text-slate-300 tracking-wider">
                        FATIGUE_COEFFICIENT_ANALYSIS
                      </span>
                    </div>
                    <div className="flex gap-1">
                      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                      <div className="text-xs text-green-500 font-mono">
                        LIVE
                      </div>
                    </div>
                  </div>

                  {/* Main Metric */}
                  <div className="text-center mb-10 relative">
                    <div className="text-xs text-slate-500 font-mono mb-2 tracking-widest">
                      {t("home.dashMetricLabel")}
                    </div>
                    <div className="flex items-baseline justify-center gap-2 font-mono">
                      <span className="text-6xl md:text-8xl font-light text-white tracking-tighter">
                        1
                      </span>
                      <span className="text-xl text-slate-400">
                        {t("home.dashMetricUnit")}
                      </span>
                      <span className="text-4xl md:text-5xl text-primary font-light mx-2">
                        =
                      </span>
                      <span className="text-6xl md:text-8xl font-bold text-white tracking-tighter">
                        33
                      </span>
                      <span className="text-xl text-primary font-bold">km</span>
                    </div>
                    <div className="mt-4 text-sm text-slate-400">
                      {t("home.dashMetricDesc")}
                    </div>
                  </div>

                  {/* Sub Metrics Grid */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-900/50 border border-slate-800 p-4 rounded-lg">
                      <div className="text-xs text-slate-500 font-mono mb-1">
                        {t("home.dashTrackLength")}
                      </div>
                      <div className="text-2xl font-mono text-white">
                        1.4 <span className="text-sm text-primary">km</span>
                      </div>
                    </div>
                    <div className="bg-slate-900/50 border border-slate-800 p-4 rounded-lg">
                      <div className="text-xs text-slate-500 font-mono mb-1">
                        {t("home.dashLocationCode")}
                      </div>
                      <div className="text-lg font-mono text-white">
                        AKYURT_ANK
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CORE SERVICES OVERVIEW */}
        <section className="py-24 bg-[#060a12] border-t border-white/5">
          <div className="container mx-auto px-4">
            <motion.div
              className="flex flex-col md:flex-row justify-between items-end mb-16"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUpVariant}
            >
              <div className="max-w-2xl">
                <span className="text-primary font-semibold tracking-widest text-sm uppercase mb-3 block">
                  {t("home.opsTitle")}
                </span>
                <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
                  {t("home.opsHeading1")}
                  <br />
                  {t("home.opsHeading2")}
                </h2>
              </div>
              <Link
                href="/test-services"
                className="hidden md:inline-flex items-center text-slate-300 hover:text-white group transition-colors mt-6 md:mt-0"
              >
                <span className="border-b border-transparent group-hover:border-white pb-1">
                  {t("home.opsViewAll")}
                </span>
                <ChevronRight
                  size={16}
                  className="ml-2 group-hover:translate-x-1 transition-transform"
                />
              </Link>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  id: "01",
                  title: t("home.opsCard1Title"),
                  icon: Activity,
                  desc: t("home.opsCard1Desc"),
                  linkText: t("home.opsCard1Link"),
                },
                {
                  id: "02",
                  title: t("home.opsCard2Title"),
                  icon: Zap,
                  desc: t("home.opsCard2Desc"),
                  linkText: t("home.opsCard2Link"),
                },
                {
                  id: "03",
                  title: t("home.opsCard3Title"),
                  icon: Cpu,
                  desc: t("home.opsCard3Desc"),
                  linkText: t("home.opsCard3Link"),
                },
              ].map((service, idx) => (
                <motion.div
                  key={service.id}
                  custom={idx}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-50px" }}
                  variants={fadeUpVariant}
                >
                  <Link
                    href="/test-services"
                    className="group block h-full no-underline"
                  >
                    <div className="bg-slate-900/30 border border-slate-800 hover:border-primary/50 p-8 rounded-xl h-full transition-all duration-300 hover:bg-slate-900/80 relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                        <span className="font-mono text-6xl font-black">
                          {service.id}
                        </span>
                      </div>
                      <div className="w-12 h-12 bg-primary/20 text-primary rounded-lg flex items-center justify-center mb-6 border border-primary/20">
                        <service.icon size={24} />
                      </div>
                      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-slate-400 leading-relaxed mb-6">
                        {service.desc}
                      </p>
                      <div className="flex items-center text-sm font-medium text-slate-300 group-hover:text-white transition-colors mt-auto pt-4 border-t border-slate-800">
                        {service.linkText}{" "}
                        <ArrowRight
                          size={14}
                          className="ml-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all"
                        />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 text-center md:hidden">
              <Link
                href="/test-services"
                className="inline-flex items-center text-primary font-medium"
              >
                {t("home.opsViewAll")}{" "}
                <ArrowRight size={16} className="ml-2" />
              </Link>
            </div>
          </div>
        </section>

        {/* OTHER CORE SERVICES - FULL INFORMATION */}
        <section className="py-24 bg-background border-t border-white/5 relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[500px] bg-primary/5 rounded-[100%] blur-[120px] pointer-events-none"></div>

          <div className="container mx-auto px-4 relative z-10">
            <motion.div
              className="max-w-3xl mx-auto text-center mb-16"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUpVariant}
            >
              <span className="text-sm font-semibold uppercase tracking-[0.16em] text-primary block mb-3">
                {t("home.otherLabel")}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
                {t("home.otherTitle")}
              </h2>
              <p className="text-slate-400 text-lg font-light leading-relaxed">
                {t("home.otherDesc")}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-6xl mx-auto">
              {/* Construction Services */}
              <motion.div
                custom={0}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={fadeUpVariant}
              >
                <div className="bg-[#0b1120] border border-slate-800 rounded-2xl p-8 md:p-10 flex flex-col gap-6 shadow-xl hover:border-primary/30 transition-colors group h-full">
                  <div className="w-16 h-16 bg-slate-900 border border-slate-700 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110">
                    <Building2 size={32} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-primary transition-colors">
                      {t("home.otherConstructionTitle")}
                    </h3>
                    <p className="text-slate-400 mb-8 leading-relaxed font-light text-lg">
                      {t("home.otherConstructionDesc")}
                    </p>
                    <Link
                      href="/construction"
                      className="inline-flex items-center text-primary font-semibold hover:gap-2 transition-all no-underline"
                    >
                      {t("home.moreInfo")}
                      <ArrowRight size={18} className="ml-2" />
                    </Link>
                  </div>
                </div>
              </motion.div>

              {/* Transportation Services */}
              <motion.div
                custom={1}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={fadeUpVariant}
              >
                <div className="bg-[#0b1120] border border-slate-800 rounded-2xl p-8 md:p-10 flex flex-col gap-6 shadow-xl hover:border-primary/30 transition-colors group h-full">
                  <div className="w-16 h-16 bg-slate-900 border border-slate-700 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110">
                    <Truck size={32} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-primary transition-colors">
                      {t("home.otherTransportTitle")}
                    </h3>
                    <p className="text-slate-400 mb-8 leading-relaxed font-light text-lg">
                      {t("home.otherTransportDesc")}
                    </p>
                    <Link
                      href="/transportation"
                      className="inline-flex items-center text-primary font-semibold hover:gap-2 transition-all no-underline"
                    >
                      {t("home.moreInfo")}
                      <ArrowRight size={18} className="ml-2" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="py-24 relative overflow-hidden bg-primary/5">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#03060c]"></div>
          <div className="container mx-auto px-4 text-center relative z-10">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariant}
              className="inline-block p-4 bg-primary/10 rounded-full mb-6 border border-primary/20"
            >
              <ShieldCheck size={32} className="text-primary" />
            </motion.div>
            <motion.h2
              custom={1}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariant}
              className="text-3xl md:text-5xl font-bold mb-6 text-white tracking-tight"
            >
              {t("home.ctaTitle")}
            </motion.h2>
            <motion.p
              custom={2}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariant}
              className="text-lg md:text-xl mb-10 text-slate-400 max-w-2xl mx-auto font-light"
            >
              {t("home.ctaDesc")}
            </motion.p>
            <motion.div
              custom={3}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariant}
              className="flex flex-col sm:flex-row justify-center gap-4"
            >
              <Link href="/contact">
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-white text-[#090e17] hover:bg-slate-200 font-bold text-lg px-8 py-6 rounded-md shadow-[0_0_40px_rgba(255,255,255,0.1)] transition-transform hover:scale-105"
                >
                  {t("home.ctaButton")}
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
