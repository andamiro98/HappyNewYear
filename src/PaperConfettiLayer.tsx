import { memo, useEffect, useRef } from "react";
import confetti from "canvas-confetti";

type Props = {
    enabled?: boolean;
    className?: string;
    intensity?: "soft" | "party" | "max";

    burstEnabled?: boolean;        // 팡팡 켤지
    burstIntervalMs?: number;      // 기본 5000
    burstImmediately?: boolean;    // 기본 true
};

const COLORS = [
    "#FFE7B3", // champagne gold
    "#FFD99A", // warm amber
    "#F8FAFF", // warm ivory
    "#A9D8FF", // ice blue
    "#7CB6FF", // deep ice blue
    "#D14B3A", // subtle crimson accent
];

function rand(min: number, max: number) {
    return Math.random() * (max - min) + min;
}

export default memo(function PaperConfettiLayer({
                                                    enabled = true,
                                                    burstImmediately = true,
                                                    className,
                                                    intensity = "party",
                                                    burstEnabled = true,
                                                    burstIntervalMs = 5000,
                                                 }: Props) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    useEffect(() => {
        if (!enabled) return;

        const canvas = canvasRef.current;
        if (!canvas) return;

        //  전체화면 캔버스(픽셀 크기까지 세팅)
        const resize = () => {
            const dpr = window.devicePixelRatio || 1;
            canvas.style.width = "100%";
            canvas.style.height = "100%";
            canvas.width = Math.floor(window.innerWidth * dpr);
            canvas.height = Math.floor(window.innerHeight * dpr);
        };
        resize();
        window.addEventListener("resize", resize);

        const shoot = confetti.create(canvas, { useWorker: false, resize: true });

        // 강도 프리셋
        const preset =
            intensity === "soft"
                ? {
                    cannonCount: 60,
                    cannonVel: [35, 55] as const,
                    cannonSpread: [45, 65] as const,
                    cannonScalar: [0.85, 1.05] as const,
                    rainCount: 10,
                    rainEveryMs: 220,
                    burstEveryMs: 1700,
                }
                : intensity === "max"
                    ? {
                        cannonCount: 140,
                        cannonVel: [55, 80] as const,
                        cannonSpread: [60, 90] as const,
                        cannonScalar: [0.9, 1.25] as const,
                        rainCount: 22,
                        rainEveryMs: 140,
                        burstEveryMs: 1200,
                    }
                    : {
                        cannonCount: 95,
                        cannonVel: [45, 68] as const,
                        cannonSpread: [55, 78] as const,
                        cannonScalar: [0.88, 1.18] as const,
                        rainCount: 16,
                        rainEveryMs: 180,
                        burstEveryMs: 1400,
                    };

        /**
         *  하단 캐논: 화면 아래에서 위로 쏘기
         * - origin.y를 1.05~1.15로 둬서 아래에서 "튀어나오는" 느낌
         * - angle: 왼쪽(60), 중앙(90), 오른쪽(120)
         */
        const cannon = (originX: number, baseAngle: number) => {
            shoot({
                particleCount: preset.cannonCount,
                angle: baseAngle + rand(-7, 7),
                spread: rand(preset.cannonSpread[0], preset.cannonSpread[1]),
                startVelocity: rand(preset.cannonVel[0], preset.cannonVel[1]),
                gravity: 1.05,
                ticks: 260,
                drift: rand(-0.25, 0.25),
                scalar: rand(preset.cannonScalar[0], preset.cannonScalar[1]),
                colors: COLORS,
                shapes: ["square"],
                origin: { x: originX, y: rand(1.05, 1.15) },
            });
        };

        /**
         * 비처럼 떨어지는 컨페티(상단에서 잔잔하게)
         * - startVelocity 0, gravity로 자연스럽게 낙하
         * - origin.x 랜덤으로 전체 너비에 분포
         */
        const rain = () => {
            shoot({
                particleCount: preset.rainCount,
                startVelocity: 0,
                spread: 85,
                gravity: 0.75,
                ticks: 320,
                scalar: rand(0.75, 1.05),
                drift: rand(-0.18, 0.18),
                colors: COLORS,
                shapes: ["square"],
                origin: { x: Math.random(), y: -0.06 },
            });
        };

        /**
         *  “3방향 동시” 폭죽 캐논
         */
        const tripleBurst = () => {
            // 왼쪽 / 중앙 / 오른쪽을 동시에 발사
            cannon(rand(0.10, 0.10), 60);
            cannon(rand(0.48, 0.48), 90);
            cannon(rand(0.82, 0.82), 120);

            if (Math.random() < 0.25) {
                cannon(rand(0.12, 0.88), rand(70, 110));
            }
        };

        // 타이머
        const rainTimer = window.setInterval(rain, preset.rainEveryMs);
        let burstTimer: number | undefined;

        if (burstEnabled) {
            if (burstImmediately) tripleBurst();
            burstTimer = window.setInterval(tripleBurst, burstIntervalMs);
        }

        return () => {
            window.clearInterval(rainTimer);
            if (burstTimer) window.clearInterval(burstTimer);
            window.removeEventListener("resize", resize);
            shoot.reset();
        };
    }, [enabled, intensity, burstEnabled, burstIntervalMs, burstImmediately]);

    return (
        <canvas
            ref={canvasRef}
            className={["fixed inset-0 pointer-events-none z-50", className ?? ""].join(" ")}
        />
    );
});
