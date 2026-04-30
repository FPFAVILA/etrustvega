import { Shield, Truck, RotateCcw, CheckCircle2, Award, CreditCard, Lock, Package } from "lucide-react";

const trustItems = [
  { icon: Shield, title: "Compra 100% Segura", desc: "Dados criptografados" },
  { icon: Truck, title: "Frete Grátis", desc: "Para todo o Brasil" },
  { icon: RotateCcw, title: "Garantia 30 Dias", desc: "Ou seu dinheiro de volta" },
  { icon: Award, title: "Qualidade Premium", desc: "Material de alta qualidade" },
];

export const TrustBadges = () => (
  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
    {trustItems.map((item, i) => (
      <div key={i} className="glass-card flex flex-col items-center text-center p-4 hover:shadow-md transition-shadow">
        <div className="w-11 h-11 rounded-full bg-success/10 flex items-center justify-center mb-2.5">
          <item.icon className="h-5 w-5 text-success" />
        </div>
        <span className="text-xs font-bold leading-tight">{item.title}</span>
        <span className="text-[11px] text-muted-foreground mt-0.5">{item.desc}</span>
      </div>
    ))}
  </div>
);

export const TrustBadgesInline = () => (
  <div className="flex flex-wrap items-center justify-center gap-4 py-3">
    {[
      { icon: Lock, text: "Pagamento Seguro" },
      { icon: Truck, text: "Frete Grátis" },
      { icon: RotateCcw, text: "30 Dias Garantia" },
      { icon: CreditCard, text: "Até 12x sem juros" },
    ].map((item, i) => (
      <div key={i} className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <item.icon className="h-3.5 w-3.5 text-success" />
        <span className="font-medium">{item.text}</span>
      </div>
    ))}
  </div>
);

export const GuaranteeSection = () => (
  <section id="garantia" className="py-16 md:py-20">
    <div className="container max-w-4xl">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 bg-success/10 text-success px-4 py-2 rounded-full mb-4">
          <CheckCircle2 className="h-4 w-4" />
          <span className="font-bold text-xs uppercase tracking-wider">Satisfação Garantida</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold font-heading mb-3">
          Garantia Incondicional de 30 Dias
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Se não estiver 100% satisfeito, devolvemos seu dinheiro integralmente.
          Sem perguntas, sem burocracia.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {[
          { icon: Package, title: "Devolução Simplificada", desc: "Processo 100% online, sem complicações. Envie de volta em qualquer agência." },
          { icon: CreditCard, title: "Reembolso Integral", desc: "100% do valor devolvido em até 7 dias úteis diretamente na sua conta." },
          { icon: Truck, title: "Frete de Devolução Grátis", desc: "Nós cobrimos todos os custos de envio da devolução. Sem nenhum custo." },
        ].map((item, i) => (
          <div key={i} className="glass-card p-6 text-center hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center mx-auto mb-4">
              <item.icon className="h-6 w-6 text-success" />
            </div>
            <h3 className="font-bold font-heading mb-2 text-sm">{item.title}</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const FAQSection = () => (
  <section id="faq" className="py-16 md:py-20 bg-secondary/40">
    <div className="container max-w-2xl">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold font-heading mb-3">Perguntas Frequentes</h2>
        <p className="text-muted-foreground">Tire todas as suas dúvidas</p>
      </div>
      <div className="space-y-3">
        {[
          { q: "O que é o Visual Pro Max?", a: "É um acessório premium que transforma a aparência do seu iPhone, dando um visual sofisticado e moderno. Material de alta qualidade com acabamento perfeito." },
          { q: "Funciona em qual modelo de iPhone?", a: "Compatível com diversos modelos de iPhone. Verifique as opções disponíveis na página do produto para escolher o modelo do seu aparelho." },
          { q: "Quanto tempo demora pra chegar?", a: "O prazo de entrega varia de 7 a 15 dias úteis dependendo da sua região. Todas as encomendas possuem código de rastreamento." },
          { q: "E se eu não gostar?", a: "Sem problemas! Você tem 30 dias de garantia incondicional. Devolvemos 100% do seu dinheiro sem perguntas e cobrimos o frete de devolução." },
          { q: "O pagamento é seguro?", a: "Sim! Utilizamos criptografia de nível bancário para proteger seus dados. Aceitamos cartão de crédito, PIX e boleto." },
        ].map((item, i) => (
          <details key={i} className="glass-card group">
            <summary className="flex items-center justify-between p-4 cursor-pointer font-semibold text-sm hover:bg-secondary/50 rounded-2xl transition-colors">
              <span>{item.q}</span>
              <span className="text-muted-foreground group-open:rotate-45 transition-transform text-lg">+</span>
            </summary>
            <div className="px-4 pb-4 text-sm text-muted-foreground leading-relaxed">
              {item.a}
            </div>
          </details>
        ))}
      </div>
    </div>
  </section>
);
