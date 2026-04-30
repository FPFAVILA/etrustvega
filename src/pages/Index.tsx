import { StoreHeader } from "@/components/StoreHeader";
import { StoreFooter } from "@/components/StoreFooter";
import { ProductGrid } from "@/components/ProductGrid";
import { TrustBadges, GuaranteeSection, FAQSection, TrustBadgesInline } from "@/components/TrustElements";
import { Button } from "@/components/ui/button";
import { ArrowDown, Shield, Truck, RotateCcw, Star } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <StoreHeader />

      {/* Hero */}
      <section className="relative py-14 md:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/60 via-secondary/30 to-transparent" />
        <div className="container relative text-center max-w-3xl">
          <div className="flex items-center justify-center gap-2 mb-5">
            <span className="gold-badge">⭐ #1 EM ACESSÓRIOS PARA IPHONE</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-heading leading-[1.1] mb-4 tracking-tight">
            Transforme seu iPhone com o{" "}
            <span className="relative inline-block">
              <span className="relative z-10 text-accent">Visual Pro Max</span>
              <span className="absolute bottom-1 left-0 right-0 h-3 bg-accent/15 rounded-full -z-0" />
            </span>
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-lg mx-auto leading-relaxed">
            O acessório que dá ao seu iPhone uma aparência premium e sofisticada.
            Design exclusivo com material de altíssima qualidade.
          </p>

          <div className="flex flex-col items-center gap-4">
            <Button
              size="lg"
              className="cta-button rounded-xl px-8 py-6 text-base"
              onClick={() => document.getElementById("produtos")?.scrollIntoView({ behavior: "smooth" })}
            >
              VER PRODUTO
              <ArrowDown className="ml-2 h-5 w-5" />
            </Button>

            <TrustBadgesInline />
          </div>

          {/* Social proof strip */}
          <div className="mt-10 flex items-center justify-center gap-6 flex-wrap">
            <div className="flex items-center gap-2 text-sm">
              <div className="flex -space-x-2">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full bg-secondary border-2 border-background flex items-center justify-center text-[10px] font-bold text-muted-foreground">
                    {['M', 'A', 'J', 'R'][i-1]}
                  </div>
                ))}
              </div>
              <div className="text-left">
                <div className="flex items-center gap-0.5">
                  {[1,2,3,4,5].map(i => <Star key={i} className="h-3 w-3 fill-highlight text-highlight" />)}
                </div>
                <span className="text-[11px] text-muted-foreground font-medium">1.200+ clientes satisfeitos</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="container py-8">
        <TrustBadges />
      </section>

      {/* Products */}
      <section id="produtos" className="container py-12 md:py-16">
        <div className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-accent mb-2 block">Loja Oficial</span>
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-3">Nossos Produtos</h2>
          <p className="text-muted-foreground text-sm max-w-md mx-auto">
            Qualidade premium com garantia de satisfação ou seu dinheiro de volta
          </p>
        </div>
        <ProductGrid />
      </section>

      {/* Guarantee */}
      <GuaranteeSection />

      {/* FAQ */}
      <FAQSection />

      <StoreFooter />
    </div>
  );
};

export default Index;
