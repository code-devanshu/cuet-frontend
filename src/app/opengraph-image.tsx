import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    background:
                        "linear-gradient(135deg, #f8fafc 0%, #eff6ff 55%, #eef2ff 100%)",
                    padding: "80px",
                    fontFamily: "sans-serif",
                }}
            >
                {/* Badge */}
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        background: "rgba(79, 70, 229, 0.12)",
                        border: "1.5px solid rgba(79, 70, 229, 0.25)",
                        borderRadius: "100px",
                        padding: "10px 28px",
                        marginBottom: "40px",
                        color: "#4f46e5",
                        fontSize: "22px",
                        fontWeight: 700,
                    }}
                >
                    CUET UG 2025 · Free Score Calculator
                </div>

                {/* Headline */}
                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: "4px",
                        marginBottom: "28px",
                    }}
                >
                    <span
                        style={{
                            fontSize: "70px",
                            fontWeight: 800,
                            color: "#0f172a",
                            lineHeight: 1.1,
                        }}
                    >
                        Calculate Your
                    </span>
                    <span
                        style={{
                            fontSize: "70px",
                            fontWeight: 800,
                            color: "#4f46e5",
                            lineHeight: 1.1,
                        }}
                    >
                        CUET Score
                    </span>
                    <span
                        style={{
                            fontSize: "70px",
                            fontWeight: 800,
                            color: "#0f172a",
                            lineHeight: 1.1,
                        }}
                    >
                        Instantly
                    </span>
                </div>

                {/* Subtitle */}
                <div
                    style={{
                        fontSize: "26px",
                        color: "#64748b",
                        textAlign: "center",
                        maxWidth: "800px",
                        lineHeight: 1.5,
                        display: "flex",
                    }}
                >
                    Upload OMR PDF + answer key HTML → get your subject-wise
                    score in seconds
                </div>

                {/* Feature pills */}
                <div
                    style={{
                        display: "flex",
                        gap: "16px",
                        marginTop: "48px",
                    }}
                >
                    {["⚡ Instant Results", "🔒 100% Private", "📊 Subject-wise"].map(
                        (label) => (
                            <div
                                key={label}
                                style={{
                                    display: "flex",
                                    background: "white",
                                    border: "1px solid #e2e8f0",
                                    borderRadius: "100px",
                                    padding: "10px 24px",
                                    fontSize: "20px",
                                    color: "#475569",
                                }}
                            >
                                {label}
                            </div>
                        )
                    )}
                </div>
            </div>
        ),
        { ...size }
    );
}
