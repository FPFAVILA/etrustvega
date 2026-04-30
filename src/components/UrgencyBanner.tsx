import { useState, useEffect } from "react";
import { Flame, Clock, Eye, TrendingUp, Zap, Users } from "lucide-react";

export const UrgencyBanner = () => {
  const [timeLeft, setTimeLeft] = useState({ hours: 2, minutes: 47, seconds: 33 });
  const [viewers, setViewers] = useState(0);
  const [sold, setSold] = useState(127);

  useEffect(() => {
    setViewers(Math.floor(Math.random() * 30) + 45);
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev;
        seconds--;
        if (seconds < 0) { seconds = 59; minutes--; }
        if (minutes < 0) { minutes = 59; hours--; }
        if (hours < 0) return { hours: 0, minutes: 0, seconds: 0 };
        return { hours, minutes, seconds };
      });
    }, 1000);

    const viewerTimer = setInterval(() => {
      setViewers((prev) => Math.max(20, prev + Math.floor(Math.random() * 7) - 3));
    }, 4000);

    const soldTimer = setInterval(() => {
      setSold((prev) => prev + (Math.random() > 0.6 ? 1 : 0));
    }, 15000);

    return () => { clearInterval(timer); clearInterval(viewerTimer); clearInterval(soldTimer); };
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="rounded-2xl border border-urgency/20 bg-urgency/5 p-4 space-y-3">
      {/* Timer row */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="urgency-badge">
          <Zap className="h-3.5 w-3.5" />
          PROMOÇÃO RELÂMPAGO
        </div>
        <div className="flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5 text-urgency" />
          <span className="text-xs font-semibold text-urgency">Termina em:</span>
          <div className="flex items-center gap-0.5">
            {[pad(timeLeft.hours), pad(timeLeft.minutes), pad(timeLeft.seconds)].map((val, i) => (
              <span key={i} className="flex items-center">
                <span className="bg-urgency text-urgency-foreground font-bold text-xs px-1.5 py-0.5 rounded font-heading animate-count-pulse min-w-[28px] text-center">
                  {val}
                </span>
                {i < 2 && <span className="text-urgency font-bold mx-0.5">:</span>}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-success"></span>
          </span>
          <Eye className="h-3.5 w-3.5" />
          <span className="font-semibold">{viewers} pessoas vendo agora</span>
        </div>
        <div className="sold-counter">
          <TrendingUp className="h-3.5 w-3.5" />
          <span>{sold}+ vendidos hoje</span>
        </div>
      </div>

      {/* Stock warning */}
      <div className="flex items-center gap-2 bg-highlight/10 rounded-lg px-3 py-2">
        <Flame className="h-4 w-4 text-highlight-foreground" />
        <span className="text-xs font-bold text-highlight-foreground">⚠️ Últimas unidades em estoque — Garanta o seu!</span>
      </div>
    </div>
  );
};

export const UrgencyStrip = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(Math.floor(Math.random() * 15) + 8);
    const timer = setInterval(() => {
      setCount(prev => Math.max(3, prev + (Math.random() > 0.5 ? -1 : 0)));
    }, 20000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex items-center gap-2 text-xs font-medium text-urgency">
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-urgency opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-urgency"></span>
      </span>
      <span>Restam apenas <strong>{count} unidades</strong></span>
    </div>
  );
};
