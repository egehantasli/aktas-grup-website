import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "./LanguageSwitcher";
import ThemeToggle from "./ThemeToggle";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useTranslation();

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 w-full z-50 bg-[#060a12]/80 backdrop-blur-md border-b border-white/5"
    >
      <nav className="container mx-auto px-4 py-3 sm:py-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 font-bold text-lg sm:text-xl text-white hover:opacity-80 transition-opacity no-underline group"
        >
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-primary rounded-lg flex items-center justify-center text-white font-black shadow-lg shadow-primary/20 group-hover:shadow-primary/40 transition-shadow">
            AG
          </div>
          <span className="hidden sm:inline tracking-tight">
            Aktaş <span className="font-light">Grup</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-1">
          <Link
            href="/"
            className="px-4 py-2 text-slate-300 hover:text-white transition-colors font-medium text-sm no-underline rounded-md hover:bg-white/5"
          >
            {t("nav.home")}
          </Link>

          {/* HIGH IMPORTANCE: MAN TEST SERVICES */}
          <Link
            href="/test-services"
            className="px-5 py-2 mx-2 bg-primary/10 text-primary hover:bg-primary/20 border border-primary/20 hover:border-primary/50 transition-all font-bold text-sm no-underline rounded-full flex items-center gap-2 shadow-[0_0_15px_rgba(0,91,159,0.15)] hover:shadow-[0_0_20px_rgba(0,91,159,0.3)]"
          >
            <ShieldCheck size={16} />
            {t("nav.testServices")}
          </Link>

          {/* LOWER IMPORTANCE: OTHER SERVICES */}
          <div className="flex items-center gap-1 pl-4 border-l border-white/10 ml-2">
            <Link
              href="/construction"
              className="px-3 py-2 text-slate-400 hover:text-white transition-colors font-medium text-sm no-underline rounded-md hover:bg-white/5"
            >
              {t("nav.construction")}
            </Link>
            <Link
              href="/transportation"
              className="px-3 py-2 text-slate-400 hover:text-white transition-colors font-medium text-sm no-underline rounded-md hover:bg-white/5"
            >
              {t("nav.transportation")}
            </Link>
          </div>

          <Link
            href="/contact"
            className="px-4 py-2 text-slate-300 hover:text-white transition-colors font-medium text-sm no-underline rounded-md hover:bg-white/5 ml-2"
          >
            {t("nav.contact")}
          </Link>
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-2">
          <LanguageSwitcher />
          <ThemeToggle />
          <Link href="/contact">
            <Button
              size="sm"
              className="bg-white text-slate-900 hover:bg-slate-200 font-bold px-6 shadow-[0_0_15px_rgba(255,255,255,0.1)] transition-transform hover:scale-105"
            >
              {t("nav.scheduleMeeting")}
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-2">
          <LanguageSwitcher />
          <ThemeToggle />
          <button
            className="p-2 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Menüyü aç veya kapat"
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            id="mobile-navigation"
            className="md:hidden border-t border-white/5 bg-[#0b1120] shadow-xl absolute w-full overflow-hidden"
          >
            <div className="container mx-auto px-4 py-6 space-y-3">
              <Link
                href="/"
                className="block py-3 px-4 text-slate-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors font-medium no-underline"
                onClick={() => setIsOpen(false)}
              >
                {t("nav.home")}
              </Link>

              {/* MOBILE HIGH IMPORTANCE */}
              <Link
                href="/test-services"
                className="block py-3 px-4 bg-primary/10 text-primary border border-primary/20 rounded-lg transition-colors font-bold no-underline flex items-center gap-3"
                onClick={() => setIsOpen(false)}
              >
                <ShieldCheck size={18} />
                {t("nav.testServices")}
              </Link>

              <div className="pt-2 pb-1 px-4">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest">
                  {t("nav.otherServices")}
                </span>
              </div>

              <Link
                href="/construction"
                className="block py-2 px-4 text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors font-medium no-underline"
                onClick={() => setIsOpen(false)}
              >
                {t("nav.construction")}
              </Link>
              <Link
                href="/transportation"
                className="block py-2 px-4 text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors font-medium no-underline"
                onClick={() => setIsOpen(false)}
              >
                {t("nav.transportation")}
              </Link>

              <div className="h-px bg-white/5 my-2"></div>

              <Link
                href="/contact"
                className="block py-3 px-4 text-slate-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors font-medium no-underline"
                onClick={() => setIsOpen(false)}
              >
                {t("nav.contact")}
              </Link>
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="block pt-2"
              >
                <Button className="w-full bg-white text-slate-900 hover:bg-slate-200 font-bold py-6 shadow-xl">
                  {t("nav.scheduleMeeting")}
                </Button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
