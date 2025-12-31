'use client';

import { useMemo } from 'react';
import { useTheme } from 'next-themes';
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-expect-error
import { FireworksBackground } from '@/components/animate-ui/components/backgrounds/fireworks';

type FireworksCircleBackgroundDemoProps = {
    population: number;
    fireworkSize: number;
    fireworkSpeed: number;
    particleSize: number;
    particleSpeed: number;
    colors?: string[];
    enabled?: boolean;
};

function clamp(n: number, min: number, max: number) {
    return Math.max(min, Math.min(max, n));
}

export default function FireworksCircleBackgroundDemo2({
                                                          population,
                                                          fireworkSize,
                                                          fireworkSpeed,
                                                          particleSize,
                                                          particleSpeed,
                                                           colors,
                                                           enabled = true
                                                      }: FireworksCircleBackgroundDemoProps) {
    const { resolvedTheme} = useTheme();

    const palette = useMemo(() => {
        if (colors?.length) return colors;

        const DARK = [
            "#FFE7B3",
            "#FFD99A",
            "#F8FAFF",
            "#1D4ED8",
            "#A9D8FF",
            "#0F766E",
            "#fc3a22",
        ];

        return resolvedTheme === "dark" ? DARK : DARK;
    }, [resolvedTheme, colors]);

    if (!enabled) return null; // 처음엔 안 보이게
    return (
            <FireworksBackground
                className={[
                    'absolute inset-0 pointer-events-none flex items-center justify-center',
                    '[mask-image:radial-gradient(circle_at_center,black_0%,black_55%,transparent_72%)]',
                    '[mask-repeat:no-repeat]',
                    '[mask-size:100%_100%]',
                ].join(' ')}
               /* className={ 'absolute inset-0 pointer-events-none flex items-center justify-center'}*/
                color={palette}
                population={population}
                fireworkSize={clamp(fireworkSize, 1, 10)}
                fireworkSpeed={clamp(fireworkSpeed, 1, 10)}
                particleSize={clamp(particleSize, 1, 10)}
                particleSpeed={clamp(particleSpeed, 1, 10)}
            />

    );
}