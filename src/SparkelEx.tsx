import React, {memo, useEffect, useMemo, useState} from "react";
import { SparklesCore } from "./SparkleCore.tsx";
import "./sparkel-ex.css";

type SparkelExProps = {
    className?: string;
    celebrate?: boolean;
    message?: string;
    countdown?: number | null;
    rush?: boolean;
};

function pad2(n: number) {
    return String(n).padStart(2, "0");
}

const SparklesNormal = memo(function SparklesNormal() {
    return (
        <div className="absolute inset-0 pointer-events-none">
            <SparklesCore
                background="transparent"
                minSize={0.6}
                maxSize={1.2}
                particleDensity={70}
                speed={1.0}
                className="absolute inset-0"
                particleColor="#F8FAFF"
            />
            <SparklesCore
                background="transparent"
                minSize={0.6}
                maxSize={1.2}
                particleDensity={70}
                speed={0.9}
                className="absolute inset-0"
                particleColor="#FFE7B3"
            />
        </div>
    );
});


const SparklesRush = memo(function SparklesRush() {
    return (
        <div className="absolute inset-0 pointer-events-none">
            {/* 밀도/속도 업: 긴박한 느낌 */}
            <SparklesCore
                background="transparent"
                minSize={0.7}
                maxSize={1.35}
                particleDensity={130}
                speed={3.0}
                className="absolute inset-0"
                particleColor="#F8FAFF"
            />
            <SparklesCore
                background="transparent"
                minSize={0.7}
                maxSize={1.35}
                particleDensity={110}
                speed={2.6}
                className="absolute inset-0"
                particleColor="#FFE7B3"
            />
            {/* 카운트다운 때 살짝 맥동하는 라이트 */}
            <div className="absolute inset-0 animate-pulse [background:radial-gradient(700px_360px_at_center,rgba(255,231,179,0.10)_0%,transparent_60%)]" />
        </div>
    );
});


//  파티클 레이어: props 없이 고정 → 절대 리렌더되지 않음
const SparklesLayer = memo(function SparklesLayer() {
    return (
        <div className="absolute inset-0 pointer-events-none">

            <SparklesCore
                background="transparent"
                minSize={0.6}
                maxSize={1.2}
                particleDensity={70}
                speed={1.2}
                className="absolute inset-0"
                particleColor="#F8FAFF"
            />

            <SparklesCore
                background="transparent"
                minSize={0.6}
                maxSize={1.2}
                particleDensity={70}
                speed={0.9}
                className="absolute inset-0"
                particleColor="#FFE7B3"
            />

            <div className="absolute inset-0 [background:radial-gradient(900px_520px_at_center,rgba(0,0,0,0)_0%,rgba(0,0,0,0.20)_55%,rgba(0,0,0,0.55)_100%)]" />
        </div>
    );
});

const ClockOrMessageOverlay = memo(function ClockOrMessageOverlay({
                                                                      celebrate,
                                                                      message,
                                                                      countdown}: {
    celebrate?: boolean; message?: string; countdown?: number | null;})
{
    const [now, setNow] = useState(() => new Date());

    useEffect(() => {
        const t = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(t);
    }, []);


    const timeText = useMemo(() => {
        const h = pad2(now.getHours());
        const m = pad2(now.getMinutes());
        const s = pad2(now.getSeconds());
        return { h, m, s };
    }, [now]);

    const isCountdown = countdown !== null && countdown !== undefined && !celebrate;

    return (
        <div className="relative z-10 flex h-full w-full items-center justify-center px-6 text-center">
            <div className="w-[min(900px,94vw)]">
                <div className="mt-8 md:mt-10">
                    <div className="pointer-events-none mx-auto h-10 w-[min(520px,86vw)] blur-2xl opacity-80 [background:radial-gradient(closest-side,rgba(255,223,166,0.22),transparent)]" />

                    {celebrate ? (
                        <div
                            className={[
                                "font-semibold tracking-tight",
                                "text-5xl md:text-7xl lg:text-8xl",
                                "bg-gradient-to-b from-white via-[#FFF5DF] to-[#FFD99A]",
                                "bg-clip-text text-transparent",
                                "[text-shadow:0_0_34px_rgba(255,231,179,0.18)]",
                            ].join(" ")}
                        >
                            {message ?? "HAPPY NEW YEAR"}
                        </div>
                    ) : isCountdown ? (
                        <div className="ny-countdown-wrap">
                            {/* 흔들림(긴박감) */}
                            <div className="absolute inset-0 pointer-events-none ny-shake" />

                            {/* 링 파동: key로 매 초 다시 시작 */}
                            <div key={`ring-${countdown}`} className="ny-ring" />

                            {/* 숫자: key로 매 초 pop 애니메이션 재시작 */}
                            <div
                                key={`num-${countdown}`}
                                className="ny-num font-semibold tracking-tight bg-gradient-to-b from-white via-[#FFF5DF] to-[#FFD99A] bg-clip-text text-transparent"
                            >
                                {countdown}
                            </div>
                        </div>
                    ) : (
                        <div
                        className="font-semibold tracking-tight text-6xl md:text-8xl lg:text-9xl bg-gradient-to-b from-white via-[#FFF5DF] to-[#FFD99A] bg-clip-text text-transparent [text-shadow:0_0_34px_rgba(255,231,179,0.16)]"
                        style={{ fontVariantNumeric: "tabular-nums" }}>
                        {timeText.h}<span className="mx-2 md:mx-3 text-white/55">:</span>
                        {timeText.m}<span className="mx-2 md:mx-3 text-white/55">:</span>
                        {timeText.s}
                        </div>
                        )}

                    {celebrate ? (
                           ""
                        ): isCountdown ? (
                            ""
                        ):(
                        <div className="mt-6 text-white/72 text-sm md:text-base leading-relaxed">
                            "올해의 마지막 밤,"
                            <span className="text-white/88"> 2025년 우리의 28살, 25살에게 인사를 보내는 중...</span>
                        </div>
                    )}


                </div>
            </div>
        </div>
    );
});



export default function SparkelEx({ className, celebrate, message, countdown, rush }: SparkelExProps) {
    return (
        <div
            className={[
                "absolute inset-0 overflow-hidden",
                "bg-[radial-gradient(1200px_760px_at_18%_14%,rgba(255,231,179,0.40)_0%,rgba(0,0,0,0)_62%),radial-gradient(980px_640px_at_86%_18%,rgba(169,216,255,0.18)_0%,rgba(0,0,0,0)_64%),radial-gradient(1100px_760px_at_50%_92%,rgba(255,210,140,0.20)_0%,rgba(0,0,0,0)_66%),radial-gradient(900px_620px_at_50%_42%,rgba(255,255,255,0.10)_0%,rgba(0,0,0,0)_58%),linear-gradient(180deg,#222B3F_0%,#141A26_50%,#0B0F17_100%)]",
                className ?? "",
            ].join(" ")}
        >
            {/*<SparklesLayer/>*/}

            <div className={"absolute inset-0 transition-opacity duration-700 " + (rush ? "opacity-0" : "opacity-100")}>
                <SparklesNormal />
            </div>

            {/* ✅ 카운트다운 입자(빠름) */}
            <div className={"absolute inset-0 transition-opacity duration-700 " + (rush ? "opacity-100" : "opacity-0")}>
                <SparklesRush />
            </div>

            <ClockOrMessageOverlay celebrate={celebrate} message={message} countdown={countdown} />
        </div>
    );
}

