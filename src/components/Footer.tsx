export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="border-t border-border/40 bg-white/50 backdrop-blur-sm print:hidden">
            <div className="max-w-5xl mx-auto px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
                <p>
                    © {year} CUET Score Calculator &mdash; Not affiliated with
                    NTA or CUET.
                </p>

                <div className="flex items-center gap-4">
                    <a
                        href="https://www.devanshuverma.in/#contact"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-foreground transition-colors"
                    >
                        Facing issues? Contact ↗
                    </a>
                    <span className="text-border">·</span>
                    <a
                        href="https://cuet.nta.nic.in"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-foreground transition-colors"
                    >
                        Official CUET Portal →
                    </a>
                </div>
            </div>
        </footer>
    );
}
