import { Link } from "wouter";
import { Mail, Phone, MapPin, ShieldCheck, FileCheck2 } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-[#03060c] border-t border-white/5 text-slate-300 mt-0 relative overflow-hidden">
      {/* Background Subtle Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent"></div>
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-4 py-16 sm:py-20 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          {/* Company Info */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center gap-3 font-bold text-xl text-white mb-6 hover:opacity-80 transition-opacity no-underline group"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-primary rounded-lg flex items-center justify-center text-white font-black shadow-lg shadow-primary/20 group-hover:shadow-primary/40 transition-shadow">
                AG
              </div>
              <span className="tracking-tight">
                Aktaş <span className="font-light">Grup</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6 font-light">
              {t("footer.description")}
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-primary/80 bg-primary/10 border border-primary/20 w-fit px-3 py-1.5 rounded">
              <ShieldCheck size={14} /> MAN Works Standard (M 3010-1)
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h4 className="text-white font-semibold mb-6 text-sm tracking-widest uppercase">
              {t("footer.platform")}
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/test-services"
                  className="text-slate-400 hover:text-white hover:pl-2 transition-all duration-300 no-underline inline-flex items-center gap-2"
                >
                  <span className="w-1 h-1 rounded-full bg-primary/50"></span>{" "}
                  {t("footer.testServices")}
                </Link>
              </li>
              <li>
                <Link
                  href="/construction"
                  className="text-slate-400 hover:text-white hover:pl-2 transition-all duration-300 no-underline inline-flex items-center gap-2"
                >
                  <span className="w-1 h-1 rounded-full bg-primary/50"></span>{" "}
                  {t("footer.constructionDiv")}
                </Link>
              </li>
              <li>
                <Link
                  href="/transportation"
                  className="text-slate-400 hover:text-white hover:pl-2 transition-all duration-300 no-underline inline-flex items-center gap-2"
                >
                  <span className="w-1 h-1 rounded-full bg-primary/50"></span>{" "}
                  {t("footer.transportOps")}
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-slate-400 hover:text-white hover:pl-2 transition-all duration-300 no-underline inline-flex items-center gap-2"
                >
                  <span className="w-1 h-1 rounded-full bg-primary/50"></span>{" "}
                  {t("footer.contactForm")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Ankara Office */}
          <div className="lg:col-span-3">
            <h4 className="text-white font-semibold mb-6 text-sm tracking-widest uppercase">
              {t("footer.testCenter")}
            </h4>
            <div className="space-y-4 text-sm">
              <div className="flex gap-3 items-start group">
                <div className="p-2 bg-slate-900 rounded border border-slate-800 group-hover:border-primary/50 transition-colors mt-0.5">
                  <MapPin size={16} className="text-primary" />
                </div>
                <div className="flex flex-col">
                  <span className="text-white font-medium mb-1">
                    {t("footer.ankaraOps")}
                  </span>
                  <span className="text-slate-400 leading-relaxed">
                    {t("footer.ankaraAddress")}
                    <br />
                    06750 Ankara, Türkiye
                  </span>
                </div>
              </div>
              <div className="flex gap-3 items-center group">
                <div className="p-2 bg-slate-900 rounded border border-slate-800 group-hover:border-primary/50 transition-colors">
                  <Phone size={16} className="text-primary" />
                </div>
                <a
                  href="tel:+905551234567"
                  className="text-slate-400 hover:text-white transition-colors font-mono"
                >
                  +90 (555) 123-4567
                </a>
              </div>
              <div className="flex gap-3 items-center group">
                <div className="p-2 bg-slate-900 rounded border border-slate-800 group-hover:border-primary/50 transition-colors">
                  <Mail size={16} className="text-primary" />
                </div>
                <a
                  href="mailto:test.lab@aktas-grup.com"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  test.lab@aktas-grup.com
                </a>
              </div>
            </div>
          </div>

          {/* Antalya Office */}
          <div className="lg:col-span-3">
            <h4 className="text-white font-semibold mb-6 text-sm tracking-widest uppercase">
              {t("footer.constructionCoord")}
            </h4>
            <div className="space-y-4 text-sm">
              <div className="flex gap-3 items-start group">
                <div className="p-2 bg-slate-900 rounded border border-slate-800 group-hover:border-primary/50 transition-colors mt-0.5">
                  <MapPin size={16} className="text-primary" />
                </div>
                <div className="flex flex-col">
                  <span className="text-white font-medium mb-1">
                    {t("footer.antalyaBranch")}
                  </span>
                  <span className="text-slate-400 leading-relaxed">
                    {t("footer.antalyaAddress")}
                    <br />
                    07000 Antalya, Türkiye
                  </span>
                </div>
              </div>
              <div className="flex gap-3 items-center group">
                <div className="p-2 bg-slate-900 rounded border border-slate-800 group-hover:border-primary/50 transition-colors">
                  <Phone size={16} className="text-primary" />
                </div>
                <a
                  href="tel:+905559876543"
                  className="text-slate-400 hover:text-white transition-colors font-mono"
                >
                  +90 (555) 987-6543
                </a>
              </div>
              <div className="flex gap-3 items-center group">
                <div className="p-2 bg-slate-900 rounded border border-slate-800 group-hover:border-primary/50 transition-colors">
                  <Mail size={16} className="text-primary" />
                </div>
                <a
                  href="mailto:insaat@aktas-grup.com"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  insaat@aktas-grup.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Quality Banner */}
        <div className="bg-slate-900/40 border border-slate-800 rounded-lg p-6 mb-12 flex flex-col sm:flex-row items-center justify-between gap-6 backdrop-blur-sm">
          <div className="flex items-center gap-4 text-slate-300">
            <FileCheck2 size={24} className="text-primary" />
            <div>
              <div className="text-white font-medium mb-1">
                {t("footer.emcCompliant")}
              </div>
              <div className="text-sm text-slate-400 font-light">
                {t("footer.archiveNote")}
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500 font-light">
          <p>
            &copy; {new Date().getFullYear()} {t("footer.copyright")}
          </p>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-8">
            <Link href="#" className="hover:text-white transition-colors">
              {t("footer.privacy")}
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              {t("footer.terms")}
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              {t("footer.archive")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
