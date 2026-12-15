import React from 'react';
import {useCurrentFrame} from 'remotion';
import {EASE_OUT, pressScale, tween, tweenMulti} from '../lib/anim';

export type CursorKey = {f: number; x: number; y: number};

const usePath = (keys: CursorKey[]) => {
	const frame = useCurrentFrame();
	const fs = keys.map((k) => k.f);
	const x = tweenMulti(frame, fs, keys.map((k) => k.x));
	const y = tweenMulti(frame, fs, keys.map((k) => k.y));
	const first = keys[0].f;
	const last = keys[keys.length - 1].f;
	const opacity = Math.min(tween(frame, [first, first + 4], [0, 1]), 1 - tween(frame, [last - 4, last], [0, 1]));
	return {frame, x, y, opacity, visible: frame >= first && frame <= last};
};

/**
 * Mãozinha de link (estilo macOS): branca com contorno preto.
 * A ponta do dedo fica exatamente em (x, y).
 * `clicks`: quadros em que ela "aperta" (escala 1 -> 0.85 -> 1).
 */
export const HandCursor: React.FC<{keys: CursorKey[]; clicks?: number[]; size?: number}> = ({
	keys,
	clicks = [],
	size = 64,
}) => {
	const {frame, x, y, opacity, visible} = usePath(keys);
	if (!visible) return null;
	const press = clicks.reduce((acc, c) => acc * pressScale(frame, c), 1);
	// ponta do dedo no SVG 32x32 fica em (12.5, 2)
	const k = size / 32;
	return (
		<svg
			width={size}
			height={size}
			viewBox="0 0 32 32"
			style={{
				position: 'absolute',
				left: x - 12.5 * k,
				top: y - 2 * k,
				opacity,
				transform: `scale(${press})`,
				transformOrigin: `${12.5 * k}px ${2 * k}px`,
				filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.35))',
				overflow: 'visible',
			}}
		>
			<path
				d="M12.5 2 C14 2 15 3.1 15 4.5 V12.2 C15.4 11.6 16.1 11.3 16.9 11.3 C18.1 11.3 19 12.1 19.1 13.2 C19.5 12.7 20.2 12.4 20.9 12.4 C22.1 12.4 23 13.2 23.1 14.3 C23.5 13.9 24.1 13.7 24.8 13.7 C26.1 13.7 27 14.7 27 16 V21.5 C27 26.2 23.6 30 19 30 H17.2 C14.6 30 12.6 29 11 27 L5.6 20.2 C4.8 19.2 5 17.8 6 17.1 C7 16.4 8.3 16.6 9.1 17.5 L10 18.6 V4.5 C10 3.1 11 2 12.5 2 Z"
				fill="#ffffff"
				stroke="#111111"
				strokeWidth={1.4}
				strokeLinejoin="round"
			/>
			<path d="M15 12.2 V18 M19.1 13.2 V18 M23.1 14.3 V18" stroke="#111" strokeWidth={1.1} strokeLinecap="round" />
		</svg>
	);
};

/** Cursor "de toque": ponto verde com glow (usado no CTA final). */
export const DotCursor: React.FC<{keys: CursorKey[]; clicks?: number[]; color?: string; size?: number}> = ({
	keys,
	clicks = [],
	color = '#22C55E',
	size = 46,
}) => {
	const {frame, x, y, opacity, visible} = usePath(keys);
	if (!visible) return null;
	const press = clicks.reduce((acc, c) => acc * pressScale(frame, c), 1);
	return (
		<div
			style={{
				position: 'absolute',
				left: x - size / 2,
				top: y - size / 2,
				width: size,
				height: size,
				borderRadius: '50%',
				background: color,
				opacity,
				transform: `scale(${press})`,
				boxShadow: `0 0 30px 12px ${color}88, 0 0 80px 30px ${color}33`,
			}}
		/>
	);
};

/** Onda circular de clique que expande e some. */
export const Ripple: React.FC<{at: number; x: number; y: number; r?: number; color?: string; len?: number}> = ({
	at,
	x,
	y,
	r = 220,
	color = 'rgba(190,205,225,0.55)',
	len = 22,
}) => {
	const frame = useCurrentFrame();
	if (frame < at || frame > at + len) return null;
	const rad = tween(frame, [at, at + len], [10, r], EASE_OUT);
	const o = tween(frame, [at, at + len], [1, 0]);
	return (
		<div
			style={{
				position: 'absolute',
				left: x - rad,
				top: y - rad,
				width: rad * 2,
				height: rad * 2,
				borderRadius: '50%',
				background: color,
				opacity: o,
			}}
		/>
	);
};
