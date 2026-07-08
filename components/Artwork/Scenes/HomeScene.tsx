import Image from "next/image";

export default function HomeScene() {
    return (
        <div
            style={{
                position: "relative",

                width: "100%",

                minHeight: "calc(100vh - var(--nav-height))",

                display: "flex",
                justifyContent: "center",
                alignItems: "center",

                overflow: "hidden",
            }}
        >
            <div
                style={{
                    position: "relative",

                    width: "92%",

                    maxWidth: "1100px",

                    aspectRatio: "16 / 10",

                    transform: "translateX(4%)",

                    filter: "drop-shadow(0 35px 70px rgba(0,0,0,.65))",
                }}
            >
                <Image
                    src="/assets/workbench.webp"
                    alt="DITOH Workbench"
                    fill
                    priority
                    sizes="60vw"
                    style={{
                        objectFit: "cover",

                        objectPosition: "center",

                        userSelect: "none",

                        pointerEvents: "none",
                    }}
                />

                <div
                    style={{
                        position: "absolute",
                        inset: 0,

                        pointerEvents: "none",

                        background: `
                            radial-gradient(circle at center,
                                transparent 55%,
                                rgba(14,14,14,.15) 78%,
                                rgba(14,14,14,.55) 100%)
                        `,
                    }}
                />
            </div>
        </div>
    );
}