'use client';

import { useTheme } from 'next-themes';
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-expect-error
import { FireworksBackground } from '@/components/animate-ui/components/backgrounds/fireworks';

type FireworksBackgroundDemoProps = {
    population: number;
    enabled?: boolean;
};

const FIREWORK_COLORS_DARK = [
    "#FFE7B3", // champagne gold
    "#fdc876", // warm amber
    "#F8FAFF", // warm-ivory white
    "#1D4ED8", // soft silver-blue
    "#A9D8FF", // ice blue
    "#0F766E", // deep ice blue
    "#dba02e", // subtle crimson accent (christmas/new year vibe)
];

export default function FireworksBackgroundDemo1({
                                                    population,
                                                     enabled = true
                                                }: FireworksBackgroundDemoProps) {
    const { resolvedTheme: theme } = useTheme();

    if (!enabled) return null; // 처음엔 안 보이게

    return (
        <FireworksBackground
            className="absolute inset-0 flex items-center justify-center rounded-xl"
            color={theme === 'light' ? FIREWORK_COLORS_DARK  : FIREWORK_COLORS_DARK}
            population={population}
            fireworkSize={1}
            fireworkSpeed={5}
            fireworkCount={10}
        />
    );
}