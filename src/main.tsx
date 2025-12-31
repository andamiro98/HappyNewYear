import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import FireworksBackgroundDemo1 from "./FireworksBackgroundDemo1.tsx";
import FireworksCircleBackgroundDemo2 from "./FireworksBackgroundDemo2.tsx";
import SparkelEx from "./SparkelEx.tsx";
import PaperConfettiLayer from "./PaperConfettiLayer.tsx";

function App() {
    const [celebrate, setCelebrate] = useState(false);
    const [countdown, setCountdown] = useState<number | null>(null);

    useEffect(() => {
        //  로컬 기준 2025-12-31 19:00:00
        const targetMs = new Date( 2026, 0, 1, 0, 0, 0).getTime();
        // 2025, 11, 31, 19, 24, 30
        // 2026, 0, 1, 0, 0, 0

        const tick = () => {
            const nowMs = Date.now();
            const diff = targetMs - nowMs; // 남은 ms

            if (diff <= 0) {
                // 새해(테스트 시간) 도달
                setCountdown(null);
                setCelebrate(true);
                return;
            }

            // 10초 이내면 카운트다운 표시 (10..1)
            if (diff <= 10_000) {
                const sec = Math.ceil(diff / 1000); // 10,9,...,1
                setCountdown(sec);
            } else {
                setCountdown(null);
            }
        };

        tick();
        const t = window.setInterval(tick, 200); // 1초보다 촘촘히(더 안정적)
        return () => window.clearInterval(t);
    }, []);

    const isCountdown = countdown !== null && !celebrate;

    return (
        <div className="relative w-screen h-screen overflow-hidden">
            {/* 배경 + 시간/문구 */}
            <SparkelEx
                celebrate={celebrate}
                message="HAPPY NEW YEAR"
                countdown={countdown}
                rush={isCountdown}
            />

            {/* 폭죽: celebrate일 때만 */}
            <FireworksBackgroundDemo1 population={6} enabled={celebrate} />
            <FireworksCircleBackgroundDemo2
                population={4}
                fireworkSize={2}
                fireworkSpeed={5}
                particleSize={3}
                particleSpeed={4}
                enabled={celebrate}
            />


            <PaperConfettiLayer  enabled={celebrate}
                                 burstEnabled={celebrate}
                                 burstImmediately
                                 burstIntervalMs={5000} />


            {/*  테스트 버튼 */}
           {/* <button
                onClick={() => setCelebrate((v) => !v)}
                className="absolute bottom-6 right-6 z-[9999] rounded-full border border-white/15 bg-white/10 px-5 py-3 text-sm text-white/90 backdrop-blur-md hover:bg-white/15"
            >
                {celebrate ? "Back to Clock" : "Test: Happy New Year 🎆"}
            </button>*/}
        </div>
    );
}

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <App />
    </StrictMode>
);
