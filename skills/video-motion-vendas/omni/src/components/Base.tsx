import React, {createContext, useContext} from 'react';
import type {CSSProperties} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {tween, EASE_IN_OUT} from '../lib/anim';
import type {Theme} from '../lib/theme';

export const ThemeCtx = createContext<Theme | null>(null);
export const useTheme = (): Theme => {
	const t = useContext(ThemeCtx);
	if (!t) throw new Error('ThemeCtx ausente');
	return t;
};

/* ---------- Fundos ---------- */

/** Fundo claro: cinza quase branco, vinheta nas bordas e grão de pontinhos. */
export const LightBg: React.FC = () => {
	const t = useTheme();
	return (
		<AbsoluteFill
			style={{
				background: `radial-gradient(ellipse 75% 60% at 50% 45%, ${t.bg} 0%, ${t.bg} 35%, ${t.bgEdge} 100%)`,
			}}
		>
			<AbsoluteFill
				style={{
					backgroundImage: 'radial-gradient(rgba(0,0,0,0.05) 1.4px, transparent 1.6px)',
					backgroundSize: '26px 26px',
					opacity: 0.6,
				}}
			/>
		</AbsoluteFill>
	);
};

/** Fundo azul-marinho com brilho central e grade leve. */
export const NavyBg: React.FC = () => {
	const t = useTheme();
	return (
		<AbsoluteFill
			style={{
				background: `radial-gradient(ellipse 70% 45% at 50% 42%, #0b5a1e 0%, ${t.navy} 45%, ${t.navyDeep} 100%)`,
			}}
		>
			<AbsoluteFill
				style={{
					backgroundImage:
						'linear-gradient(rgba(255,255,255,0.05) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,0.05) 2px, transparent 2px)',
					backgroundSize: '90px 90px',
					maskImage: 'radial-gradient(ellipse 60% 50% at 50% 45%, black, transparent)',
					WebkitMaskImage: 'radial-gradient(ellipse 60% 50% at 50% 45%, black, transparent)',
				}}
			/>
		</AbsoluteFill>
	);
};

/** Fundo preto com glow vermelho e gráfico de queda (cena de perda). */
export const LossBg: React.FC<{drawStart?: number}> = ({drawStart = 0}) => {
	const t = useTheme();
	const frame = useCurrentFrame();
	const draw = tween(frame, [drawStart, drawStart + 22], [1, 0], EASE_IN_OUT);
	const pts = '0,560 120,470 220,640 330,520 450,760 560,690 680,930 790,860 900,1120 1010,1060 1080,1250';
	return (
		<AbsoluteFill style={{background: '#050000'}}>
			<AbsoluteFill
				style={{
					background: `radial-gradient(circle at 12% 88%, ${t.red}cc 0%, transparent 45%), radial-gradient(circle at 95% 20%, ${t.red}55 0%, transparent 40%)`,
				}}
			/>
			<AbsoluteFill
				style={{
					backgroundImage: 'linear-gradient(rgba(255,40,40,0.07) 2px, transparent 2px)',
					backgroundSize: '100% 80px',
				}}
			/>
			<svg width={1080} height={1920} style={{position: 'absolute', filter: `drop-shadow(0 0 14px ${t.red})`}}>
				<polyline
					points={pts}
					fill="none"
					stroke={t.red}
					strokeWidth={7}
					strokeLinejoin="round"
					pathLength={1}
					strokeDasharray={1}
					strokeDashoffset={draw}
					opacity={0.85}
				/>
			</svg>
		</AbsoluteFill>
	);
};

/* ---------- Câmera ---------- */

/**
 * Câmera "viva": zoom lento contínuo (e tilt opcional) durante a cena inteira.
 * Toda cena deve estar dentro de uma Camera.
 */
export const Camera: React.FC<{
	children: React.ReactNode;
	from?: number;
	to?: number;
	rotFrom?: number;
	rotTo?: number;
	x?: number;
	y?: number;
	style?: CSSProperties;
}> = ({children, from = 1, to = 1.06, rotFrom = 0, rotTo = 0, x = 0, y = 0, style}) => {
	const frame = useCurrentFrame();
	const {durationInFrames} = useVideoConfig();
	const s = tween(frame, [0, durationInFrames], [from, to], (v) => v);
	const r = tween(frame, [0, durationInFrames], [rotFrom, rotTo], (v) => v);
	return (
		<AbsoluteFill style={{transform: `translate(${x}px, ${y}px) scale(${s}) rotate(${r}deg)`, ...style}}>
			{children}
		</AbsoluteFill>
	);
};

/** Bloco centralizado em (x, y). */
export const At: React.FC<{
	x?: number;
	y: number;
	children: React.ReactNode;
	style?: CSSProperties;
	align?: 'center' | 'left' | 'right';
}> = ({x = 540, y, children, style, align = 'center'}) => {
	const tx = align === 'center' ? '-50%' : align === 'left' ? '0' : '-100%';
	return (
		<div
			style={{
				position: 'absolute',
				left: x,
				top: y,
				transform: `translate(${tx}, -50%)`,
				display: 'flex',
				flexDirection: 'column',
				alignItems: align === 'center' ? 'center' : align === 'left' ? 'flex-start' : 'flex-end',
				...style,
			}}
		>
			{children}
		</div>
	);
};

/* ---------- Transições ---------- */

/** Flash colorido (2 a 4 quadros) por cima de tudo. */
export const Flash: React.FC<{at: number; color?: string; len?: number; peak?: number}> = ({
	at,
	color = '#ffffff',
	len = 6,
	peak = 0.9,
}) => {
	const frame = useCurrentFrame();
	const o = tween(frame, [at, at + len / 2], [0, peak]) - tween(frame, [at + len / 2, at + len], [0, peak]);
	if (o <= 0) return null;
	return <AbsoluteFill style={{background: color, opacity: o}} />;
};

/** Desfoca e some a cena inteira no fim (saída padrão entre cenas claras). */
export const ExitBlur: React.FC<{children: React.ReactNode; len?: number; scaleTo?: number}> = ({
	children,
	len = 6,
	scaleTo = 1.08,
}) => {
	const frame = useCurrentFrame();
	const {durationInFrames} = useVideoConfig();
	const st = durationInFrames - len;
	const blur = tween(frame, [st, durationInFrames], [0, 26]);
	const op = tween(frame, [st, durationInFrames], [1, 0]);
	const sc = tween(frame, [st, durationInFrames], [1, scaleTo]);
	return <AbsoluteFill style={{filter: `blur(${blur}px)`, opacity: op, transform: `scale(${sc})`}}>{children}</AbsoluteFill>;
};
