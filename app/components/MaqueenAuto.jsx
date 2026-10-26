'use client';

export default function DiagonalMarquee() {
   
    const items = [
        "DESIGN STUDIO",
        "VIDEO EDITING",
        "WEB AGENCY",
        "BRANDING",
        "PHOTOGRAPHY",
        "UI/UX DESIGN",
        "VIDEO EDITING",
        "BRANDING",
        "UI/UX DESIGN",
    ];
    
    return (
        <div className="overflow-hidden w-[100dvw] space-y-5 relative h-[270px] mix-blend-normal">
            <div
                className="marquee absolute whitespace-nowrap h-[100px] items-center flex gap-20 text-3xl font-bold text-black px-10 py-10 bg-orange-100"
                style={{
                    // transform: "rotate(-4deg)",
                    // top: "30%",
                    width: "200%",
                    right: 0,
                    willChange: "transform",
                    animation: "marquee 50s linear infinite"
                }}
            >
                {[...items, ...items,].map((text, i) => (
                    <span key={i} className="uppercase">
                        {text}
                    </span>
                ))}
            </div>

            <div
                className="marquee-sec absolute whitespace-nowrap h-[100px] items-center flex gap-20 text-3xl font-bold text-black px-10 py-10 bg-white"
                style={{
                    // transform: "rotate(3deg)",
                    top: "50%",
                    width: "200%",
                    left: 0,
                    willChange: "transform",
                    animation: "marquee-sec 50s linear infinite"
                }}
                
            >
                {[...items, ...items,].map((text, i) => (
                    <span key={i} className="uppercase">
                        {text}
                    </span>
                ))}
            </div>
        </div>
    );
}
