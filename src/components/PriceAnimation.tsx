import { useEffect, useState } from "react";

interface PriceAnimationProps {
  originalPrice: number;
  finalPrice: number;
  currency?: string;
}

export const PriceAnimation = ({ originalPrice, finalPrice, currency = "BRL" }: PriceAnimationProps) => {
  const [currentPrice, setCurrentPrice] = useState(originalPrice);
  const [animating, setAnimating] = useState(true);
  const [showDiscount, setShowDiscount] = useState(false);

  const formatPrice = (amount: number) =>
    new Intl.NumberFormat("pt-BR", { style: "currency", currency }).format(amount);

  useEffect(() => {
    const steps = 30;
    const diff = originalPrice - finalPrice;
    let step = 0;

    // Wait 2 seconds after page load so user sees original price first
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        step++;
        const eased = 1 - Math.pow(1 - step / steps, 3);
        setCurrentPrice(originalPrice - diff * eased);
        if (step >= steps) {
          clearInterval(interval);
          setCurrentPrice(finalPrice);
          setAnimating(false);
          setTimeout(() => setShowDiscount(true), 300);
        }
      }, 40);
      return () => clearInterval(interval);
    }, 1200);

    return () => clearTimeout(timer);
  }, [originalPrice, finalPrice]);

  const discountPct = Math.round(((originalPrice - finalPrice) / originalPrice) * 100);

  return (
    <div className="space-y-2">
      <div className="flex items-baseline gap-3 flex-wrap">
        <span className={`text-3xl sm:text-4xl font-bold font-heading transition-all duration-200 ${animating ? 'text-foreground' : 'text-success'}`}>
          {formatPrice(currentPrice)}
        </span>
        {!animating && (
          <span className="text-lg text-muted-foreground line-through animate-fade-in">
            {formatPrice(originalPrice)}
          </span>
        )}
      </div>
      {showDiscount && (
        <div className="flex items-center gap-2 animate-fade-in">
          <span className="bg-success/15 text-success text-xs font-bold px-2.5 py-1 rounded-lg">
            -{discountPct}% OFF
          </span>
          <span className="text-xs text-success font-medium">Oferta por tempo limitado!</span>
        </div>
      )}
    </div>
  );
};
