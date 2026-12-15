import type {CSSProperties} from 'react';
import {Easing, interpolate, spring} from 'remotion';

// Curvas de easing usadas no vídeo inteiro.
// EASE_OUT: entrada rápida que "assenta" devagar (a assinatura do estilo).
export const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1);
export const EASE_IN_OUT = Easing.bezier(0.65, 0, 0.35, 1);
export const EASE_IN = Easing.bezier(0.55, 0, 1, 0.45);

const CLAMP = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/** interpolate com clamp e easing (padrão EASE_OUT). */
export const tween = (
	frame: number,
	range: [number, number],
	out: [number, number],
	easing: (t: number) => number = EASE_OUT,
): number => interpolate(frame, range, out, {...CLAMP, easing});

/** interpolate com vários pontos, clamp e easing por trecho. */
export const tweenMulti = (
	frame: number,
	input: number[],
	output: number[],
	easing: (t: number) => number = EASE_IN_OUT,
): number => interpolate(frame, input, output, {...CLAMP, easing});

/**
 * Entrada padrão do estilo: nasce maior, desfocada e transparente,
 * e assenta em `dur` quadros.
 */
export const blurIn = (
	frame: number,
	start: number,
	dur = 10,
	fromScale = 1.35,
	fromBlur = 18,
	fromY = 0,
): CSSProperties => {
	const t = tween(frame, [start, start + dur], [0, 1]);
	const s = fromScale + (1 - fromScale) * t;
	return {
		opacity: tween(frame, [start, start + dur * 0.5], [0, 1]),
		transform: `translateY(${fromY * (1 - t)}px) scale(${s})`,
		filter: `blur(${fromBlur * (1 - t)}px)`,
	};
};

/** Saída: encolhe, desfoca e some. Retorna valores para combinar. */
export const blurOutValues = (
	frame: number,
	start: number,
	dur = 6,
	toScale = 0.9,
	toBlur = 16,
) => {
	const t = tween(frame, [start, start + dur], [0, 1], EASE_IN);
	return {opacity: 1 - t, scale: 1 + (toScale - 1) * t, blur: toBlur * t};
};

/** Pop com leve overshoot (0 -> 1.1 -> 1). Use para balões, botões e ícones. */
export const pop = (frame: number, start: number, fps: number, stiff = 190): number =>
	spring({
		frame: frame - start,
		fps,
		config: {damping: 11, stiffness: stiff, mass: 0.6},
	});

/** Contador numérico que sobe rápido e desacelera no fim. */
export const counter = (
	frame: number,
	start: number,
	end: number,
	from: number,
	to: number,
): number => Math.round(tween(frame, [start, end], [from, to], Easing.out(Easing.cubic)));

/** Clique: escala 1 -> 0.85 -> 1 em ~7 quadros. */
export const pressScale = (frame: number, clickAt: number): number =>
	interpolate(frame, [clickAt - 3, clickAt, clickAt + 4], [1, 0.85, 1], CLAMP);
