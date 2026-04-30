import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Loader2, ShoppingCart, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { fetchProducts, type ShopifyProduct } from "@/lib/shopify";
import { useCartStore } from "@/stores/cartStore";
import { getVariantCheckoutUrl, buildRedirectUrl } from "@/lib/variantRedirect";
import { UrgencyStrip } from "@/components/UrgencyBanner";
import { toast } from "sonner";

export const ProductGrid = () => {
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts(20)
      .then(setProducts)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-muted-foreground text-lg">Nenhum produto encontrado</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {products.map((product) => (
        <ProductCard key={product.node.id} product={product} />
      ))}
    </div>
  );
};

const ProductCard = ({ product }: { product: ShopifyProduct }) => {
  const addItem = useCartStore((s) => s.addItem);
  const isLoading = useCartStore((s) => s.isLoading);
  const variant = product.node.variants.edges[0]?.node;
  const image = product.node.images.edges[0]?.node;
  const price = parseFloat(product.node.priceRange.minVariantPrice.amount);
  const currency = product.node.priceRange.minVariantPrice.currencyCode;

  const formatPrice = (amount: number) =>
    new Intl.NumberFormat("pt-BR", { style: "currency", currency }).format(amount);

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!variant) return;

    // Check for variant redirect
    const redirectUrl = getVariantCheckoutUrl(variant.id);
    if (redirectUrl) {
      window.location.replace(buildRedirectUrl(redirectUrl));
      return;
    }

    await addItem({
      product,
      variantId: variant.id,
      variantTitle: variant.title,
      price: variant.price,
      quantity: 1,
      selectedOptions: variant.selectedOptions || [],
    });
    toast.success("Adicionado ao carrinho! 🛒", { position: "top-center" });
  };

  return (
    <Link
      to={`/product/${product.node.handle}`}
      className="group glass-card overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
    >
      <div className="aspect-[4/5] bg-secondary overflow-hidden relative">
        {image && (
          <img
            src={image.url}
            alt={image.altText || product.node.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        )}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          <span className="gold-badge text-[10px]">⭐ MAIS VENDIDO</span>
        </div>
        <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-background/60 to-transparent" />
      </div>
      <div className="p-4 space-y-3">
        <h3 className="font-heading font-bold text-base leading-tight">{product.node.title}</h3>
        <p className="text-xs text-muted-foreground line-clamp-2">{product.node.description}</p>

        <UrgencyStrip />

        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-bold font-heading">{formatPrice(price)}</span>
          <span className="text-xs text-muted-foreground">ou até 12x</span>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-success font-medium">
          <Truck className="h-3.5 w-3.5" />
          <span>Frete Grátis</span>
        </div>

        <Button
          onClick={handleAddToCart}
          disabled={isLoading || !variant?.availableForSale}
          className="w-full cta-button rounded-xl py-5"
        >
          {isLoading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <>
              <ShoppingCart className="w-4 h-4 mr-2" />
              {variant?.availableForSale ? "COMPRAR AGORA" : "ESGOTADO"}
              {variant?.availableForSale && <ChevronRight className="w-4 h-4 ml-1" />}
            </>
          )}
        </Button>
      </div>
    </Link>
  );
};

const Truck = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>
  </svg>
);
