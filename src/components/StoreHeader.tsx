import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CartDrawer } from "@/components/CartDrawer";
import { Link } from "react-router-dom";

export const StoreHeader = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="announcement-bar">
        <div className="container flex items-center justify-center gap-2">
          <span className="animate-pulse inline-block">🔥</span>
          <span>FRETE GRÁTIS PARA TODO BRASIL — <strong>Oferta por tempo limitado</strong></span>
          <span className="animate-pulse inline-block">🔥</span>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 transition-all duration-300 border-b ${
          scrolled
            ? "bg-background/98 backdrop-blur-lg shadow-md border-border/50"
            : "bg-background border-transparent"
        }`}
      >
        <div className="container flex items-center justify-between h-14 sm:h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-heading font-bold text-sm">E</span>
            </div>
            <span className="font-heading text-lg sm:text-xl font-bold tracking-tight">E-trust</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Início
            </Link>
            <a href="#produtos" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Produtos
            </a>
            <a href="#garantia" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Garantia
            </a>
            <a href="#faq" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Dúvidas
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <CartDrawer />
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden h-9 w-9"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t bg-background">
            <nav className="container flex flex-col py-3">
              <Link to="/" className="text-sm font-medium py-3 border-b border-border/30" onClick={() => setMenuOpen(false)}>Início</Link>
              <a href="#produtos" className="text-sm font-medium py-3 border-b border-border/30" onClick={() => setMenuOpen(false)}>Produtos</a>
              <a href="#garantia" className="text-sm font-medium py-3 border-b border-border/30" onClick={() => setMenuOpen(false)}>Garantia</a>
              <a href="#faq" className="text-sm font-medium py-3" onClick={() => setMenuOpen(false)}>Dúvidas</a>
            </nav>
          </div>
        )}
      </header>
    </>
  );
};
