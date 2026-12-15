import React from 'react';
import type {CSSProperties} from 'react';
import {useCurrentFrame} from 'remotion';
import {blurIn} from '../lib/anim';
import {TEXT_BASE, TITLE_FONT, textShadow} from '../lib/theme';

export type TextStyle = {
	size: number;
	color: string;
	weight?: number;
	italic?: boolean;
	style?: CSSProperties;
};

const base = (s: TextStyle): CSSProperties => ({
	...TEXT_BASE,
	fontSize: s.size,
	color: s.color,
	fontWeight: s.weight ?? 800,
	fontStyle: s.italic ? 'italic' : 'normal',
	textShadow,
	...s.style,
});

/**
 * Revela palavra por palavra (mode "word") ou letra por letra (mode "char"),
 * cada pedaço com a entrada padrão (blur + escala).
 */
export const Reveal: React.FC<
	TextStyle & {
		text: string;
		start: number;
		stagger?: number;
		mode?: 'word' | 'char';
		dur?: number;
		fromScale?: number;
		fromBlur?: number;
		fromY?: number;
	}
> = ({text, start, stagger = 4, mode = 'word', dur = 9, fromScale = 1.35, fromBlur = 16, fromY = 0, ...s}) => {
	const frame = useCurrentFrame();
	const pieces = mode === 'word' ? text.split(' ') : Array.from(text);
	return (
		<div style={{...base(s), display: 'flex', flexWrap: 'nowrap'}}>
			{pieces.map((p, i) => (
				<span
					key={i}
					style={{
						display: 'inline-block',
						whiteSpace: 'pre',
						marginRight: mode === 'word' && i < pieces.length - 1 ? '0.24em' : 0,
						...blurIn(frame, start + i * stagger, dur, fromScale, fromBlur, fromY),
					}}
				>
					{p}
				</span>
			))}
		</div>
	);
};

/**
 * Máquina de escrever: digita `text` a partir de `start`, um caractere a cada
 * `perChar` quadros, com cursor de texto piscando.
 */
export const Typewriter: React.FC<
	TextStyle & {
		text: string;
		start: number;
		perChar?: number;
		caret?: boolean;
		caretColor?: string;
		caretHold?: number;
	}
> = ({text, start, perChar = 1.5, caret = true, caretColor, caretHold = 12, ...s}) => {
	const frame = useCurrentFrame();
	const chars = Array.from(text);
	const n = Math.max(0, Math.min(chars.length, Math.floor((frame - start) / perChar) + 1));
	const endTyping = start + chars.length * perChar;
	const showCaret = caret && frame >= start && frame < endTyping + caretHold && Math.floor(frame / 6) % 2 === 0;
	if (frame < start) return <div style={{...base(s), opacity: 0}}>{text}</div>;
	return (
		<div style={{...base(s), position: 'relative', display: 'inline-flex', alignItems: 'center'}}>
			{/* reserva a largura final para o texto não "andar" durante a digitação */}
			<span style={{visibility: 'hidden'}}>{text}</span>
			<span style={{position: 'absolute', left: 0, top: 0, display: 'flex', alignItems: 'center', height: '100%'}}>
				{chars.slice(0, n).join('')}
				<span
					style={{
						display: 'inline-block',
						width: Math.max(3, s.size * 0.06),
						height: s.size * 0.95,
						marginLeft: s.size * 0.05,
						background: caretColor ?? s.color,
						opacity: showCaret ? 1 : 0,
					}}
				/>
			</span>
		</div>
	);
};

/** Linha com trechos de cores diferentes, cada trecho entrando em seu quadro. */
export type Seg = {text: string; color?: string; weight?: number; italic?: boolean; title?: boolean; at: number};
export const SegLine: React.FC<{segs: Seg[]; size: number; color: string; weight?: number; fromY?: number}> = ({
	segs,
	size,
	color,
	weight = 700,
	fromY = 0,
}) => {
	const frame = useCurrentFrame();
	return (
		<div style={{display: 'flex', ...TEXT_BASE, fontSize: size, textShadow}}>
			{segs.map((g, i) => (
				<span
					key={i}
					style={{
						display: 'inline-block',
						whiteSpace: 'pre',
						color: g.color ?? color,
						fontWeight: g.weight ?? weight,
						...(g.title ? {fontFamily: TITLE_FONT, fontWeight: 400, letterSpacing: '0.02em'} : {}),
						fontStyle: g.italic ? 'italic' : 'normal',
						marginRight: i < segs.length - 1 ? '0.24em' : 0,
						...blurIn(frame, g.at, 9, 1.3, 14, fromY),
					}}
				>
					{g.text}
				</span>
			))}
		</div>
	);
};
