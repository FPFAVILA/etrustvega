import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Loader2, ShoppingCart, Minus, Plus, CheckCircle2, Shield, Truck, RotateCcw, Lock, CreditCard, ChevronRight, Zap, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { fetchProductByHandle } from "@/lib/shopify";
import { useCartStore } from "@/stores/cartStore";
import { attemptVariantRedirect } from "@/lib/variantRedirect";
import { UrgencyBanner } from "@/components/UrgencyBanner";
import { TrustBadges, TrustBadgesInline } from "@/components/TrustElements";
import { StoreHeader } from "@/components/StoreHeader";
import { StoreFooter } from "@/components/StoreFooter";
import { ProductReviews } from "@/components/ProductReviews";
import { PriceAnimation } from "@/components/PriceAnimation";
import { ColorSelector } from "@/components/ColorSelector";
import { toast } from "sonner";
import variantBlack from "@/assets/variants/variant-black.jpg";
import variantRed from "@/assets/variants/variant-red.jpg";

interface ProductNode {
  id: string;
  title: string;
  description: string;
  handle: string;
  priceRange: { minVariantPrice: { amount: string; currencyCode: string } };
  images: { edges: Array<{ node: { url: string; altText: string | null } }> };
  variants: { edges: Array<{ node: { id: string; title: string; price: { amount: string; currencyCode: string }; availableForSale: boolean; selectedOptions: Array<{ name: string; value: string }> } }> };
  options: Array<{ name: string; values: string[] }>;
}

const ProductDetail = () => {
  const { handle } = useParams<{ handle: string }>();
  const [product, setProduct] = useState<ProductNode | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState("branco");
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((s) => s.addItem);
  const isLoading = useCartStore((s) => s.isLoading);

  // Local images per color variant
  const COLOR_LOCAL_IMAGES: Record<string, string | null> = {
    branco: null, // uses Shopify default images
    preto: variantBlack,
    vermelho: variantRed,
  };

  // When color changes, update state
  const handleColorChange = (color: string) => {
    setSelectedColor(color);
    if (color === "branco") setSelectedImage(0);
  };

  useEffect(() => {
    if (!handle) return;
    setLoading(true);
    fetchProductByHandle(handle)
      .then(setProduct)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [handle]);

  if (loading) {
    return (
      <>
        <StoreHeader />
        <div className="flex items-center justify-center min-h-[60vh]">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </>
    );
  }

  if (!product) {
    return (
      <>
        <StoreHeader />
        <div className="container py-20 text-center">
          <p className="text-muted-foreground text-lg">Produto não encontrado</p>
          <Link to="/" className="mt-4 inline-block text-accent font-semibold">Voltar à loja</Link>
        </div>
      </>
    );
  }

  const variant = product.variants.edges[selectedVariantIdx]?.node;
  const images = product.images.edges;
  const currency = variant?.price.currencyCode || "BRL";

  const handleAddToCart = async () => {
    if (!variant) return;

    if (attemptVariantRedirect(variant.id)) return;

    await addItem({
      product: { node: product },
      variantId: variant.id,
      variantTitle: variant.title,
      price: variant.price,
      quantity,
      selectedOptions: variant.selectedOptions || [],
    });
    toast.success("Adicionado ao carrinho! 🛒", { position: "top-center" });
  };

  return (
    <>
      <StoreHeader />
      <main className="container py-4 sm:py-8 max-w-5xl">
        <Link to="/" className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground mb-4 transition-colors">
          <ArrowLeft className="h-3.5 w-3.5" /> Voltar à loja
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-10">
          {/* Images */}
          <div className="space-y-3">
            <div className="aspect-square bg-secondary rounded-2xl overflow-hidden relative">
              {COLOR_LOCAL_IMAGES[selectedColor] ? (
                <img
                  src={COLOR_LOCAL_IMAGES[selectedColor]!}
                  alt={`${product.title} - ${selectedColor}`}
                  className="w-full h-full object-cover"
                />
              ) : images[selectedImage] ? (
                <img
                  src={images[selectedImage].node.url}
                  alt={images[selectedImage].node.altText || product.title}
                  className="w-full h-full object-cover"
                />
              ) : null}
              <div className="absolute top-3 left-3 flex gap-1.5">
                <span className="gold-badge text-[10px]">⭐ MAIS VENDIDO</span>
                <span className="bg-success/90 text-white text-[10px] font-bold px-2 py-1 rounded-full">-67% OFF</span>
              </div>
            </div>
            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`w-16 h-16 rounded-xl overflow-hidden border-2 flex-shrink-0 transition-all ${
                      i === selectedImage ? "border-accent shadow-md" : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img src={img.node.url} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="space-y-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="gold-badge text-[10px]">⭐ MAIS VENDIDO</span>
                <span className="success-badge text-[10px]">✅ EM ESTOQUE</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold font-heading leading-tight">{product.title}</h1>
              <p className="text-sm text-muted-foreground mt-1">Kit completo para transformar o visual do seu iPhone</p>
            </div>

            {/* Price block with animation */}
            <div className="glass-card p-4 space-y-2">
              <PriceAnimation originalPrice={29.90} finalPrice={9.90} currency={currency} />
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="text-success font-semibold flex items-center gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Em estoque
                </span>
                <span className="text-muted-foreground">•</span>
                <span className="text-muted-foreground flex items-center gap-1">
                  <Package className="h-3.5 w-3.5" /> Envio imediato
                </span>
                <span className="text-muted-foreground">•</span>
                <span className="text-success font-semibold flex items-center gap-1">
                  <Truck className="h-3.5 w-3.5" /> Envio Full — chega em até 2 dias
                </span>
              </div>
            </div>

            <UrgencyBanner />

            {/* Color selector */}
            <ColorSelector selected={selectedColor} onChange={handleColorChange} />

            {/* Shopify Variants (if any beyond color) */}
            {product.options.length > 0 && product.options[0].name !== "Title" && (
              <div className="space-y-4">
                {product.options.map((option, optIdx) => (
                  <div key={optIdx}>
                    <label className="text-sm font-bold mb-2 block">{option.name}:</label>
                    <div className="flex flex-wrap gap-2">
                      {option.values.map((value, valIdx) => {
                        const isSelected = product.variants.edges[selectedVariantIdx]?.node.selectedOptions?.find(
                          (o) => o.name === option.name && o.value === value
                        );
                        return (
                          <button
                            key={valIdx}
                            className={`px-4 py-2.5 rounded-xl border-2 text-sm font-semibold transition-all ${
                              isSelected
                                ? "border-accent bg-accent/10 text-accent shadow-sm"
                                : "border-border hover:border-accent/40 bg-background"
                            }`}
                            onClick={() => {
                              const idx = product.variants.edges.findIndex((v) =>
                                v.node.selectedOptions.some((o) => o.name === option.name && o.value === value)
                              );
                              if (idx >= 0) setSelectedVariantIdx(idx);
                            }}
                          >
                            {value}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Quantity */}
            <div>
              <label className="text-sm font-bold mb-2 block">Quantidade:</label>
              <div className="flex items-center gap-3">
                <Button variant="outline" size="icon" className="h-10 w-10 rounded-xl" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="text-lg font-bold w-10 text-center font-heading">{quantity}</span>
                <Button variant="outline" size="icon" className="h-10 w-10 rounded-xl" onClick={() => setQuantity(quantity + 1)}>
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* CTA */}
            <div className="space-y-3">
              <Button
                size="lg"
                onClick={handleAddToCart}
                disabled={isLoading || !variant?.availableForSale}
                className="w-full cta-button rounded-xl py-7 text-base"
              >
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    <ShoppingCart className="w-5 h-5 mr-2" />
                    {variant?.availableForSale ? "COMPRAR AGORA" : "PRODUTO ESGOTADO"}
                    {variant?.availableForSale && <ChevronRight className="w-5 h-5 ml-1" />}
                  </>
                )}
              </Button>
              <TrustBadgesInline />
            </div>

            {/* Trust mini badges */}
            <div className="grid grid-cols-3 gap-2">
              {[
                { icon: Shield, text: "Compra Segura" },
                { icon: Truck, text: "Frete Grátis" },
                { icon: RotateCcw, text: "Garantia 30 Dias" },
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center text-center p-3 rounded-xl bg-secondary/60 border border-border/30">
                  <item.icon className="h-5 w-5 text-success mb-1.5" />
                  <span className="text-[11px] font-semibold leading-tight">{item.text}</span>
                </div>
              ))}
            </div>

            {/* Description */}
            {product.description && (
              <div className="pt-4 border-t">
                <h3 className="font-heading font-bold text-sm mb-2">Descrição do Produto</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{product.description}</p>
              </div>
            )}
          </div>
        </div>

        {/* Reviews Section */}
        <ProductReviews />

        <div className="mt-8">
          <TrustBadges />
        </div>
      </main>
      
      <StoreFooter />
    </>
  );
};

export default ProductDetail;
