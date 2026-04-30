import { Star, CheckCircle2, ThumbsUp } from "lucide-react";
import review1 from "@/assets/reviews/review1.jpg";
import review2 from "@/assets/reviews/review2.jpg";
import review3 from "@/assets/reviews/review3.jpg";
import review4 from "@/assets/reviews/review4.jpg";
import review5 from "@/assets/reviews/review5.jpg";
import review6 from "@/assets/reviews/review6.jpg";
import review7 from "@/assets/reviews/review7.jpg";
import review8 from "@/assets/reviews/review8.jpg";

const reviews = [
  {
    name: "Mariana S.",
    location: "São Paulo, SP",
    date: "há 3 dias",
    rating: 5,
    title: "Amei demais! Meu celular ficou lindo",
    text: "Chegou super rápido e a qualidade é incrível. Todo mundo pergunta se troquei de celular kkkk. Recomendo muito!",
    image: review4,
    verified: true,
    likes: 47,
    color: "Branco",
  },
  {
    name: "Lucas M.",
    location: "Rio de Janeiro, RJ",
    date: "há 5 dias",
    rating: 5,
    title: "Produto de qualidade surpreendente",
    text: "Comprei com receio mas superou todas as expectativas. O acabamento é perfeito, parece que saiu da Apple. Já encomendei outro pro meu irmão.",
    image: review3,
    verified: true,
    likes: 32,
    color: "Vermelho",
  },
  {
    name: "Ana Clara R.",
    location: "Belo Horizonte, MG",
    date: "há 1 semana",
    rating: 5,
    title: "Vale cada centavo!",
    text: "Já é o segundo que compro. O primeiro foi branco e agora peguei o rosa. Encaixa certinho no iPhone e a proteção é ótima. Minhas amigas todas querem!",
    image: review7,
    verified: true,
    likes: 58,
    color: "Rosa",
  },
  {
    name: "Rafael T.",
    location: "Curitiba, PR",
    date: "há 1 semana",
    rating: 5,
    title: "Entrega rápida e produto top",
    text: "Chegou antes do prazo, embalagem toda certinha com plástico bolha. O produto é exatamente como nas fotos. Meu XR ficou com cara de Pro Max mesmo!",
    image: review2,
    verified: true,
    likes: 41,
    color: "Branco",
  },
  {
    name: "Juliana P.",
    location: "Fortaleza, CE",
    date: "há 2 semanas",
    rating: 5,
    title: "Melhor compra que fiz esse ano",
    text: "Gente, que produto maravilhoso! Fiquei com medo de não servir mas ficou PERFEITO. O material é premium de verdade, não é aquele plástico barato não.",
    image: review1,
    verified: true,
    likes: 63,
    color: "Branco",
  },
  {
    name: "Carlos H.",
    location: "Recife, PE",
    date: "há 2 semanas",
    rating: 5,
    title: "Transformou meu celular",
    text: "Comprei o azul e ficou sensacional. A câmera falsa encaixa perfeitamente. Ninguém acredita que é um XR. Proteção e estilo ao mesmo tempo.",
    image: review8,
    verified: true,
    likes: 29,
    color: "Azul",
  },
  {
    name: "Fernanda L.",
    location: "Brasília, DF",
    date: "há 3 semanas",
    rating: 4,
    title: "Muito bom, recomendo",
    text: "Produto chegou bem embalado e é bem bonito. Só demorou um pouquinho mais que o esperado pra chegar, mas valeu a pena esperar. Qualidade nota 10!",
    image: review5,
    verified: true,
    likes: 22,
    color: "Branco",
  },
  {
    name: "Thiago A.",
    location: "Salvador, BA",
    date: "há 3 semanas",
    rating: 5,
    title: "Surreal a qualidade",
    text: "Peguei o branco e ficou idêntico ao Pro Max. O encaixe das câmeras é perfeito. Material resistente e bonito. Comprem sem medo!",
    image: review6,
    verified: true,
    likes: 51,
    color: "Branco",
  },
];

export const ProductReviews = () => {
  const avgRating = (reviews.reduce((a, r) => a + r.rating, 0) / reviews.length).toFixed(1);

  return (
    <section className="py-8 sm:py-12">
      {/* Summary */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold font-heading mb-1">Avaliações de Clientes</h2>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-0.5">
              {[1,2,3,4,5].map(i => (
                <Star key={i} className="h-4 w-4 fill-highlight text-highlight" />
              ))}
            </div>
            <span className="font-bold text-sm">{avgRating}</span>
            <span className="text-muted-foreground text-sm">({reviews.length} avaliações)</span>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <CheckCircle2 className="h-4 w-4 text-success" />
          <span>100% compradores verificados</span>
        </div>
      </div>

      {/* Rating bars */}
      <div className="glass-card p-4 mb-6">
        {[5,4,3,2,1].map(star => {
          const count = reviews.filter(r => r.rating === star).length;
          const pct = (count / reviews.length) * 100;
          return (
            <div key={star} className="flex items-center gap-2 mb-1 last:mb-0">
              <span className="text-xs w-3 text-right font-medium">{star}</span>
              <Star className="h-3 w-3 fill-highlight text-highlight" />
              <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                <div className="h-full bg-highlight rounded-full transition-all" style={{ width: `${pct}%` }} />
              </div>
              <span className="text-xs text-muted-foreground w-6">{count}</span>
            </div>
          );
        })}
      </div>

      {/* Review cards */}
      <div className="space-y-4">
        {reviews.map((review, i) => (
          <div key={i} className="glass-card p-4 space-y-3">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="font-bold text-sm">{review.name}</span>
                  {review.verified && (
                    <span className="success-badge text-[9px] flex items-center gap-0.5">
                      <CheckCircle2 className="h-2.5 w-2.5" /> Compra Verificada
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
                  <span>{review.location}</span>
                  <span>•</span>
                  <span>{review.date}</span>
                  <span>•</span>
                  <span>Cor: {review.color}</span>
                </div>
              </div>
              <div className="flex items-center gap-0.5">
                {[1,2,3,4,5].map(s => (
                  <Star key={s} className={`h-3 w-3 ${s <= review.rating ? 'fill-highlight text-highlight' : 'text-muted-foreground/30'}`} />
                ))}
              </div>
            </div>

            <div>
              <p className="font-semibold text-sm mb-1">{review.title}</p>
              <p className="text-sm text-muted-foreground leading-relaxed">{review.text}</p>
            </div>

            {review.image && (
              <div className="w-20 h-20 rounded-xl overflow-hidden border border-border/30">
                <img src={review.image} alt={`Avaliação de ${review.name}`} className="w-full h-full object-cover" />
              </div>
            )}

            <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
              <ThumbsUp className="h-3 w-3" />
              <span>{review.likes} pessoas acharam útil</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
