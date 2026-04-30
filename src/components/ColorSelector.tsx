interface ColorOption {
  name: string;
  value: string;
  hex: string;
}

const COLORS: ColorOption[] = [
  { name: "Branco", value: "branco", hex: "#f5f5f5" },
  { name: "Preto", value: "preto", hex: "#1a1a1a" },
  { name: "Vermelho", value: "vermelho", hex: "#dc2626" },
];

interface ColorSelectorProps {
  selected: string;
  onChange: (color: string) => void;
}

export const ColorSelector = ({ selected, onChange }: ColorSelectorProps) => {
  return (
    <div>
      <label className="text-sm font-bold mb-2 block">
        Cor: <span className="text-accent">{COLORS.find(c => c.value === selected)?.name}</span>
      </label>
      <div className="flex gap-3">
        {COLORS.map((color) => (
          <button
            key={color.value}
            onClick={() => onChange(color.value)}
            className={`relative w-12 h-12 rounded-xl border-2 transition-all ${
              selected === color.value
                ? "border-accent shadow-md scale-110"
                : "border-border/50 hover:border-accent/40"
            }`}
            title={color.name}
          >
            <div
              className="w-full h-full rounded-[10px] flex items-center justify-center"
              style={{ backgroundColor: color.hex }}
            >
              {selected === color.value && (
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke={color.value === "branco" ? "#000" : "#fff"} strokeWidth="3">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
