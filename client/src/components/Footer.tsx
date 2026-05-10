import { Link } from "wouter";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-white mt-12 sm:mt-20">
      <div className="container mx-auto px-4 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-10 sm:mb-12">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-bold mb-4">Aktaş Grup</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Türkiye'nin ilk ve tek otomotiv test çözüm ortağı. MAN ve Volkswagen Global'in stratejik test ortağı.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Hızlı Bağlantılar</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/test-services" className="text-gray-300 hover:text-white transition-colors no-underline">
                  Test Hizmetleri
                </Link>
              </li>
              <li>
                <Link href="/construction" className="text-gray-300 hover:text-white transition-colors no-underline">
                  İnşaat Bölümü
                </Link>
              </li>
              <li>
                <Link href="/transportation" className="text-gray-300 hover:text-white transition-colors no-underline">
                  Taşımacılık Çözümleri
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-white transition-colors no-underline">
                  İletişim
                </Link>
              </li>
            </ul>
          </div>

          {/* Ankara Office */}
          <div>
            <h4 className="font-semibold mb-4">Ankara Ofisi</h4>
            <div className="space-y-3 text-sm">
              <div className="flex gap-2">
                <MapPin size={16} className="flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">Ankara, Akyurt/Çubuk</span>
              </div>
              <div className="flex gap-2">
                <Phone size={16} className="flex-shrink-0 mt-0.5" />
                <a href="tel:+905551234567" className="text-gray-300 hover:text-white transition-colors">
                  +90 (555) 123-4567
                </a>
              </div>
              <div className="flex gap-2">
                <Mail size={16} className="flex-shrink-0 mt-0.5" />
                <a href="mailto:ankara@aktas-grup.com" className="text-gray-300 hover:text-white transition-colors">
                  ankara@aktas-grup.com
                </a>
              </div>
            </div>
          </div>

          {/* Antalya Office */}
          <div>
            <h4 className="font-semibold mb-4">Antalya Ofisi</h4>
            <div className="space-y-3 text-sm">
              <div className="flex gap-2">
                <MapPin size={16} className="flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">Antalya</span>
              </div>
              <div className="flex gap-2">
                <Phone size={16} className="flex-shrink-0 mt-0.5" />
                <a href="tel:+905559876543" className="text-gray-300 hover:text-white transition-colors">
                  +90 (555) 987-6543
                </a>
              </div>
              <div className="flex gap-2">
                <Mail size={16} className="flex-shrink-0 mt-0.5" />
                <a href="mailto:antalya@aktas-grup.com" className="text-gray-300 hover:text-white transition-colors">
                  antalya@aktas-grup.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-sm text-gray-400">
            <p>&copy; 2026 Aktaş Grup. Tüm hakları saklıdır.</p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-6">
              <a href="#" className="hover:text-white transition-colors">
                Gizlilik Politikası
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Kullanım Şartları
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
