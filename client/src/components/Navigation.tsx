import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
      <nav className="container mx-auto px-4 py-3 sm:py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-lg sm:text-xl text-primary hover:opacity-80 transition-opacity no-underline">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold">
            AG
          </div>
          <span className="hidden sm:inline">Aktaş Grup</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-foreground hover:text-primary transition-colors font-medium no-underline">
            Ana Sayfa
          </Link>
          <Link href="/test-services" className="text-foreground hover:text-primary transition-colors font-medium no-underline">
            Test Hizmetleri
          </Link>
          <Link href="/construction" className="text-foreground hover:text-primary transition-colors font-medium no-underline">
            İnşaat
          </Link>
          <Link href="/transportation" className="text-foreground hover:text-primary transition-colors font-medium no-underline">
            Taşımacılık
          </Link>
          <Link href="/contact" className="text-foreground hover:text-primary transition-colors font-medium no-underline">
            İletişim
          </Link>
        </div>

        {/* Desktop CTA Button */}
        <div className="hidden md:block">
          <Link href="/contact">
            <Button className="bg-primary hover:bg-primary/90 text-white font-semibold">
              Ekibimize Katılın
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 hover:bg-secondary rounded-lg transition-colors"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Menüyü aç veya kapat"
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div id="mobile-navigation" className="md:hidden border-t border-border bg-white shadow-sm">
          <div className="container mx-auto px-4 py-4 space-y-2">
            <Link href="/" className="block py-2 text-foreground hover:text-primary transition-colors font-medium no-underline" onClick={() => setIsOpen(false)}>
              Ana Sayfa
            </Link>
            <Link href="/test-services" className="block py-2 text-foreground hover:text-primary transition-colors font-medium no-underline" onClick={() => setIsOpen(false)}>
              Test Hizmetleri
            </Link>
            <Link href="/construction" className="block py-2 text-foreground hover:text-primary transition-colors font-medium no-underline" onClick={() => setIsOpen(false)}>
              İnşaat
            </Link>
            <Link href="/transportation" className="block py-2 text-foreground hover:text-primary transition-colors font-medium no-underline" onClick={() => setIsOpen(false)}>
              Taşımacılık
            </Link>
            <Link href="/contact" className="block py-2 text-foreground hover:text-primary transition-colors font-medium no-underline" onClick={() => setIsOpen(false)}>
              İletişim
            </Link>
            <Link href="/contact" onClick={() => setIsOpen(false)}>
              <Button className="w-full bg-primary hover:bg-primary/90 text-white font-semibold">
                Ekibimize Katılın
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
