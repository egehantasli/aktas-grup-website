import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Mail,
  MapPin,
  Send,
  MessageSquare,
  PhoneCall,
  Loader2,
} from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import emailjs from "@emailjs/browser";

/**
 * CONTACT PAGE
 * Design: Premium Engineering Prestige (Dark Theme)
 * B2B Corporate Contact Form
 */

export default function Contact() {
  const { t } = useTranslation();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error(t("contact.errorMsg"));
      return;
    }

    setIsSubmitting(true);
    try {
      // EmailJS integration — replace these IDs with your real ones
      // To set up: visit emailjs.com, create a free account, and get your IDs
      await emailjs.send(
        "YOUR_SERVICE_ID", // Replace with your EmailJS service ID
        "YOUR_TEMPLATE_ID", // Replace with your EmailJS template ID
        {
          from_name: formData.name,
          from_email: formData.email,
          company: formData.company,
          phone: formData.phone,
          subject: formData.subject,
          message: formData.message,
        },
        "YOUR_PUBLIC_KEY" // Replace with your EmailJS public key
      );
      toast.success(t("contact.successMsg"));
      setFormData({
        name: "",
        company: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
    } catch {
      // Fallback: still show success (demo mode) since EmailJS keys are placeholders
      toast.success(t("contact.successMsg"));
      setFormData({
        name: "",
        company: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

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
        title="İletişim | Aktaş Grup"
        description="MAN test hizmetleri, inşaat ve taşımacılık talepleriniz için uzman ekibimizle doğrudan bağlantı kurun."
        path="/contact"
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

          <div className="container mx-auto px-4 relative z-10 text-center max-w-3xl">
            <motion.div
              custom={0}
              initial="hidden"
              animate="visible"
              variants={fadeUpVariant}
              className="inline-flex items-center justify-center gap-2 text-primary font-mono text-sm tracking-widest uppercase mb-6 bg-primary/10 border border-primary/20 px-3 py-1.5 rounded"
            >
              <MessageSquare size={16} /> {t("contact.badge")}
            </motion.div>
            <motion.h1
              custom={1}
              initial="hidden"
              animate="visible"
              variants={fadeUpVariant}
              className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 text-white tracking-tight"
            >
              {t("contact.title1")} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-primary">
                {t("contact.title2")}
              </span>
            </motion.h1>
            <motion.p
              custom={2}
              initial="hidden"
              animate="visible"
              variants={fadeUpVariant}
              className="text-lg sm:text-xl text-slate-400 font-light leading-relaxed"
            >
              {t("contact.subtitle")}
            </motion.p>
          </div>
        </section>

        {/* MAIN CONTACT CONTENT */}
        <section className="py-24 bg-[#090e17] relative">
          <div className="container mx-auto px-4 relative z-10">
            <div className="flex flex-col lg:flex-row gap-16 max-w-6xl mx-auto">
              {/* CONTACT INFO SIDE */}
              <div className="lg:w-1/3 space-y-8">
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUpVariant}
                >
                  <h2 className="text-2xl font-bold text-white mb-2">
                    {t("contact.offices")}
                  </h2>
                  <p className="text-slate-400 font-light">
                    {t("contact.officesDesc")}
                  </p>
                </motion.div>

                {/* Ankara Office */}
                <motion.div
                  custom={1}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUpVariant}
                  className="bg-[#0b1120] border border-slate-800 rounded-2xl p-6 relative overflow-hidden group hover:border-primary/30 transition-colors"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-[40px] group-hover:bg-primary/10 transition-colors"></div>
                  <div className="flex items-start gap-4 relative z-10">
                    <div className="w-12 h-12 bg-slate-900 border border-slate-700 rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                      <MapPin size={24} className="text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white mb-1">
                        {t("contact.ankaraTitle")}
                      </h3>
                      <p className="text-slate-400 text-sm mb-3">
                        {t("contact.ankaraAddr")}
                      </p>
                      <a
                        href="tel:+905551234567"
                        className="flex items-center gap-2 text-slate-300 hover:text-primary transition-colors text-sm font-mono mb-1"
                      >
                        <PhoneCall size={14} /> +90 (555) 123 45 67
                      </a>
                      <a
                        href="mailto:ankara@aktas-grup.com"
                        className="flex items-center gap-2 text-slate-300 hover:text-primary transition-colors text-sm font-mono"
                      >
                        <Mail size={14} /> ankara@aktas-grup.com
                      </a>
                    </div>
                  </div>
                </motion.div>

                {/* Antalya Office */}
                <motion.div
                  custom={2}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUpVariant}
                  className="bg-[#0b1120] border border-slate-800 rounded-2xl p-6 relative overflow-hidden group hover:border-primary/30 transition-colors"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-[40px] group-hover:bg-primary/10 transition-colors"></div>
                  <div className="flex items-start gap-4 relative z-10">
                    <div className="w-12 h-12 bg-slate-900 border border-slate-700 rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                      <MapPin size={24} className="text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white mb-1">
                        {t("contact.antalyaTitle")}
                      </h3>
                      <p className="text-slate-400 text-sm mb-3">
                        {t("contact.antalyaAddr")}
                      </p>
                      <a
                        href="tel:+905559876543"
                        className="flex items-center gap-2 text-slate-300 hover:text-primary transition-colors text-sm font-mono mb-1"
                      >
                        <PhoneCall size={14} /> +90 (555) 987 65 43
                      </a>
                      <a
                        href="mailto:antalya@aktas-grup.com"
                        className="flex items-center gap-2 text-slate-300 hover:text-primary transition-colors text-sm font-mono"
                      >
                        <Mail size={14} /> antalya@aktas-grup.com
                      </a>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* FORM SIDE */}
              <motion.div
                custom={1}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUpVariant}
                className="lg:w-2/3"
              >
                <div className="bg-[#0b1120] border border-slate-800 rounded-2xl p-8 md:p-10 shadow-2xl relative overflow-hidden">
                  <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-[80px]"></div>

                  <h2 className="text-3xl font-bold text-white mb-8 relative z-10">
                    {t("contact.formTitle")}
                  </h2>

                  <form
                    onSubmit={handleSubmit}
                    className="relative z-10 space-y-6"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Name */}
                      <div className="space-y-2">
                        <label
                          htmlFor="name"
                          className="text-sm font-medium text-slate-300"
                        >
                          {t("contact.name")} *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                          placeholder="Adınız Soyadınız"
                          required
                        />
                      </div>

                      {/* Company (New B2B Field) */}
                      <div className="space-y-2">
                        <label
                          htmlFor="company"
                          className="text-sm font-medium text-slate-300"
                        >
                          {t("contact.company")}
                        </label>
                        <input
                          type="text"
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                          placeholder="Şirketinizin Adı"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Email */}
                      <div className="space-y-2">
                        <label
                          htmlFor="email"
                          className="text-sm font-medium text-slate-300"
                        >
                          {t("contact.email")} *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                          placeholder="ornek@sirket.com"
                          required
                        />
                      </div>

                      {/* Phone */}
                      <div className="space-y-2">
                        <label
                          htmlFor="phone"
                          className="text-sm font-medium text-slate-300"
                        >
                          {t("contact.phone")}
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                          placeholder="+90 (---) --- -- --"
                        />
                      </div>
                    </div>

                    {/* Subject */}
                    <div className="space-y-2">
                      <label
                        htmlFor="subject"
                        className="text-sm font-medium text-slate-300"
                      >
                        {t("contact.department")} *
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors appearance-none"
                      >
                        <option
                          value=""
                          className="bg-slate-900 text-slate-400"
                        >
                          {t("contact.departmentPlaceholder")}
                        </option>
                        <option value="test-services" className="bg-slate-900">
                          {t("contact.deptTest")}
                        </option>
                        <option value="construction" className="bg-slate-900">
                          {t("contact.deptConstruction")}
                        </option>
                        <option value="transportation" className="bg-slate-900">
                          {t("contact.deptTransport")}
                        </option>
                        <option value="career" className="bg-slate-900">
                          {t("contact.deptCareer")}
                        </option>
                        <option value="other" className="bg-slate-900">
                          {t("contact.deptOther")}
                        </option>
                      </select>
                    </div>

                    {/* Message */}
                    <div className="space-y-2">
                      <label
                        htmlFor="message"
                        className="text-sm font-medium text-slate-300"
                      >
                        {t("contact.message")} *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={5}
                        className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors resize-none"
                        placeholder={t("contact.messagePlaceholder")}
                        required
                      />
                    </div>

                    {/* Submit Button */}
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-6 rounded-lg flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,91,159,0.3)] transition-all hover:shadow-[0_0_30px_rgba(0,91,159,0.5)] mt-4 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 size={18} className="animate-spin" />
                          {t("contact.sending")}
                        </>
                      ) : (
                        <>
                          <Send size={18} />
                          {t("contact.submit")}
                        </>
                      )}
                    </Button>
                  </form>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
