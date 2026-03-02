import { Calculator } from "lucide-react";

export default function Header() {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-white/80 backdrop-blur-md print:hidden">
            <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
                        <Calculator size={14} className="text-primary-foreground" />
                    </div>
                    <span className="font-semibold text-sm text-foreground">
                        CUET Score Calculator
                    </span>
                </div>

                <nav className="flex items-center gap-5">
                    <a
                        href="#faq"
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                        How to use
                    </a>
                    <a
                        href="https://cuet.nta.nic.in"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-primary font-medium hover:underline"
                    >
                        CUET Portal ↗
                    </a>
                </nav>
            </div>
        </header>
    );
}
