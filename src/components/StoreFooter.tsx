import { Link } from "react-router-dom";
import { Shield, Lock, CreditCard } from "lucide-react";

export const StoreFooter = () => (
  <footer className="bg-primary text-primary-foreground">
    {/* Payment/security strip */}
    <div className="border-b border-primary-foreground/10">
      <div className="container py-5 flex flex-wrap items-center justify-center gap-6 text-xs">
        {[
          { icon: Shield, text: "Site 100% Seguro" },
          { icon: Lock, text: "Dados Criptografados" },
          { icon: CreditCard, text: "Pagamento Seguro" },
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-1.5 text-primary-foreground/60">
            <item.icon className="h-3.5 w-3.5" />
            <span className="font-medium">{item.text}</span>
          </div>
        ))}
      </div>
    </div>

    <div className="container py-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-7 h-7 rounded-md bg-primary-foreground/10 flex items-center justify-center">
              <span className="font-heading font-bold text-xs">E</span>
            </div>
            <span className="font-heading font-bold text-base">E-trust</span>
          </div>
          <p className="text-primary-foreground/50 text-xs leading-relaxed">
            Acessórios premium para iPhone. Transforme o visual do seu celular com qualidade, estilo e garantia de satisfação.
          </p>
        </div>
        <div>
          <h4 className="font-heading font-semibold text-sm mb-3">Navegação</h4>
          <nav className="flex flex-col gap-2">
            <Link to="/" className="text-xs text-primary-foreground/50 hover:text-primary-foreground transition-colors">Início</Link>
            <a href="#produtos" className="text-xs text-primary-foreground/50 hover:text-primary-foreground transition-colors">Produtos</a>
            <a href="#garantia" className="text-xs text-primary-foreground/50 hover:text-primary-foreground transition-colors">Garantia</a>
            <a href="#faq" className="text-xs text-primary-foreground/50 hover:text-primary-foreground transition-colors">Dúvidas</a>
          </nav>
        </div>
        <div>
          <h4 className="font-heading font-semibold text-sm mb-3">Atendimento</h4>
          <p className="text-xs text-primary-foreground/50 leading-relaxed">
            Atendimento rápido e humanizado.<br />
            Resposta em até 24 horas.<br />
            Seg-Sex, 9h às 18h.
          </p>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10 mt-8 pt-5 text-center">
        <p className="text-[11px] text-primary-foreground/30">
          © {new Date().getFullYear()} E-trust. Todos os direitos reservados. CNPJ sob sigilo fiscal.
        </p>
      </div>
    </div>
  </footer>
);
