import type { ButtonHTMLAttributes, ReactNode } from "react";

// இங்க 'accent' னு புது வேரியண்ட் சேர்க்கிறோம்
type Variant = "primary" | "secondary" | "ghost" | "accent"; 

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  children: ReactNode;
  className?: string;
}

export default function Button({
  variant = "primary",
  children,
  className = "",
  ...props
}: ButtonProps) {
  const base =
    "h-btn px-4 rounded font-semibold inline-flex items-center justify-center transition";
  
  const styles: Record<Variant, string> = {
    primary:   "bg-primary-600 text-white hover:bg-primary-700",
    secondary: "border border-primary-600 text-primary-700 bg-white hover:bg-primary-50",
    ghost:     "text-primary-700 hover:bg-primary-50",
    
    // 👇 இந்த லைனை ஆட் பண்ணுங்க (Orange Color)
    accent:    "bg-accent-600 text-white hover:bg-orange-700", 
  };

  return (
    <button className={`${base} ${styles[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}