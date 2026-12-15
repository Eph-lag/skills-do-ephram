import React from 'react';
import type {CSSProperties} from 'react';
import {FONT, extrude} from '../lib/theme';

/* Ícones em SVG/CSS no estilo "objeto 3D com sombra macia".
   Para ficar ainda mais fiel ao original, troque por PNGs 3D com fundo
   transparente em /public e use <Img src={staticFile('...')} />. */

const drop = 'drop-shadow(0 22px 26px rgba(0,0,0,0.28))';

export const QuestionMark: React.FC<{size: number; color: string; dark: string; style?: CSSProperties}> = ({
	size,
	color,
	dark,
	style,
}) => (
	<div
		style={{
			fontFamily: FONT,
			fontWeight: 900,
			fontSize: size,
			lineHeight: 1,
			color,
			textShadow: extrude(dark),
			background: `linear-gradient(160deg, #9cc8f5 0%, ${color} 55%)`,
			WebkitBackgroundClip: 'text',
			...style,
		}}
	>
		?
	</div>
);

export const AlarmClock: React.FC<{size: number; style?: CSSProperties}> = ({size, style}) => (
	<svg width={size} height={size} viewBox="0 0 100 100" style={{filter: drop, overflow: 'visible', ...style}}>
		<defs>
			<radialGradient id="acBody" cx="35%" cy="30%" r="80%">
				<stop offset="0%" stopColor="#6b6b6b" />
				<stop offset="100%" stopColor="#1c1c1c" />
			</radialGradient>
		</defs>
		<circle cx="24" cy="20" r="13" fill="url(#acBody)" />
		<circle cx="76" cy="20" r="13" fill="url(#acBody)" />
		<rect x="47" y="6" width="6" height="10" rx="2" fill="#333" />
		<line x1="28" y1="88" x2="20" y2="98" stroke="#222" strokeWidth="6" strokeLinecap="round" />
		<line x1="72" y1="88" x2="80" y2="98" stroke="#222" strokeWidth="6" strokeLinecap="round" />
		<circle cx="50" cy="56" r="38" fill="url(#acBody)" />
		<circle cx="50" cy="56" r="30" fill="#f4f4f4" />
		{Array.from({length: 12}).map((_, i) => {
			const a = (i * Math.PI) / 6;
			return (
				<line
					key={i}
					x1={50 + Math.sin(a) * 25}
					y1={56 - Math.cos(a) * 25}
					x2={50 + Math.sin(a) * 28}
					y2={56 - Math.cos(a) * 28}
					stroke="#333"
					strokeWidth={i % 3 === 0 ? 2.4 : 1.2}
				/>
			);
		})}
		<line x1="50" y1="56" x2="50" y2="36" stroke="#222" strokeWidth="3" strokeLinecap="round" />
		<line x1="50" y1="56" x2="64" y2="62" stroke="#222" strokeWidth="3" strokeLinecap="round" />
		<circle cx="50" cy="56" r="3" fill="#c00" />
	</svg>
);

/** Mostrador de relógio gigante (aparece cortado, só o arco). */
export const ClockFace: React.FC<{r: number; minuteDeg: number; hourDeg: number; arc: string}> = ({
	r,
	minuteDeg,
	hourDeg,
	arc,
}) => (
	<svg width={r * 2} height={r * 2} viewBox="-100 -100 200 200" style={{overflow: 'visible'}}>
		<circle r="96" fill="#f7f8fa" />
		<circle r="96" fill="none" stroke={arc} strokeWidth="2.6" />
		{Array.from({length: 60}).map((_, i) => {
			const a = (i * Math.PI) / 30;
			const big = i % 5 === 0;
			return (
				<line
					key={i}
					x1={Math.sin(a) * (big ? 80 : 86)}
					y1={-Math.cos(a) * (big ? 80 : 86)}
					x2={Math.sin(a) * 90}
					y2={-Math.cos(a) * 90}
					stroke="#222"
					strokeWidth={big ? 1.4 : 0.6}
				/>
			);
		})}
		{Array.from({length: 12}).map((_, i) => {
			const a = (i * Math.PI) / 6;
			return <circle key={i} cx={Math.sin(a) * 96} cy={-Math.cos(a) * 96} r="3" fill="#fff" stroke={arc} strokeWidth="1" />;
		})}
		<g transform={`rotate(${hourDeg})`}>
			<path d="M0 6 L-4 0 L0 -48 L4 0 Z" fill="#111" />
		</g>
		<g transform={`rotate(${minuteDeg})`}>
			<path d="M0 8 L-3 0 L0 -78 L3 0 Z" fill="#111" />
		</g>
		<circle r="7" fill={arc} stroke="#111" strokeWidth="2" />
	</svg>
);

/** Ícone de app de mensagens (verde, genérico) com badge de notificações. */
export const ChatAppIcon: React.FC<{size: number; badge?: number; green?: string; style?: CSSProperties}> = ({
	size,
	badge,
	green = '#25C063',
	style,
}) => (
	<div style={{position: 'relative', width: size, height: size, ...style}}>
		<div
			style={{
				width: size,
				height: size,
				borderRadius: size * 0.24,
				background: `linear-gradient(160deg, #5fe08f 0%, ${green} 45%, #0f8a3c 100%)`,
				boxShadow: `inset 0 -${size * 0.05}px ${size * 0.08}px rgba(0,0,0,0.25), 0 ${size * 0.12}px ${size * 0.2}px rgba(0,0,0,0.3)`,
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
			}}
		>
			<svg width={size * 0.62} height={size * 0.62} viewBox="0 0 100 100">
				<path
					d="M50 10 C27 10 10 26 10 47 C10 56 13 63 18 69 L13 88 L33 82 C38 84 44 85 50 85 C73 85 90 68 90 47 C90 26 73 10 50 10 Z"
					fill="none"
					stroke="#fff"
					strokeWidth="7"
					strokeLinejoin="round"
				/>
				<circle cx="34" cy="47" r="6" fill="#fff" />
				<circle cx="50" cy="47" r="6" fill="#fff" />
				<circle cx="66" cy="47" r="6" fill="#fff" />
			</svg>
		</div>
		{badge !== undefined && (
			<div
				style={{
					position: 'absolute',
					top: -size * 0.12,
					right: -size * 0.12,
					minWidth: size * 0.34,
					height: size * 0.26,
					padding: `0 ${size * 0.06}px`,
					borderRadius: size * 0.13,
					background: '#E5202A',
					color: '#fff',
					fontFamily: FONT,
					fontWeight: 800,
					fontSize: size * 0.15,
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'center',
					boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
				}}
			>
				{badge}
			</div>
		)}
	</div>
);

/** Lâmpada com "cérebro" dentro. */
export const IdeaBulb: React.FC<{size: number; style?: CSSProperties}> = ({size, style}) => (
	<svg width={size} height={size * 1.35} viewBox="0 0 100 135" style={{filter: drop, overflow: 'visible', ...style}}>
		<defs>
			<radialGradient id="glass" cx="40%" cy="35%" r="70%">
				<stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
				<stop offset="100%" stopColor="#dfe6ee" stopOpacity="0.9" />
			</radialGradient>
			<radialGradient id="brain" cx="40%" cy="35%" r="70%">
				<stop offset="0%" stopColor="#ffc2c8" />
				<stop offset="100%" stopColor="#d9707d" />
			</radialGradient>
		</defs>
		<path d="M50 4 C25 4 8 22 8 45 C8 60 16 70 26 78 C31 82 33 88 33 94 H67 C67 88 69 82 74 78 C84 70 92 60 92 45 C92 22 75 4 50 4 Z" fill="url(#glass)" stroke="#c7d0da" strokeWidth="1.5" />
		<g transform="translate(50 46)">
			<ellipse rx="30" ry="24" fill="url(#brain)" />
			<path d="M-24 -6 C-16 -16 -6 -4 0 -14 C6 -4 16 -16 24 -6 M-26 6 C-16 0 -8 12 0 4 C8 12 16 0 26 6 M-14 16 C-6 10 6 20 14 14 M0 -22 V22" fill="none" stroke="#b9505e" strokeWidth="2.2" strokeLinecap="round" />
		</g>
		<rect x="32" y="94" width="36" height="9" rx="3" fill="#8c96a3" />
		<rect x="33" y="104" width="34" height="9" rx="3" fill="#6f7884" />
		<rect x="35" y="114" width="30" height="9" rx="3" fill="#59616b" />
		<path d="M40 124 H60 L55 132 H45 Z" fill="#2a2e33" />
	</svg>
);

/** Calendário 3D (sem número: o número entra por cima, animado). */
export const CalendarIcon: React.FC<{size: number; tint?: string; style?: CSSProperties}> = ({
	size,
	tint = '#c9d4e3',
	style,
}) => (
	<svg width={size} height={size} viewBox="0 0 100 100" style={{filter: drop, overflow: 'visible', ...style}}>
		<rect x="6" y="14" width="88" height="80" rx="12" fill={tint} />
		<rect x="6" y="14" width="88" height="22" rx="12" fill="#aebbd0" />
		<rect x="6" y="28" width="88" height="8" fill="#aebbd0" />
		<rect x="26" y="6" width="8" height="18" rx="4" fill="#8f9db4" />
		<rect x="66" y="6" width="8" height="18" rx="4" fill="#8f9db4" />
		{[0, 1, 2].map((r) =>
			[0, 1, 2].map((c) => (
				<rect key={`${r}${c}`} x={18 + c * 24} y={44 + r * 16} width="16" height="10" rx="2.5" fill="#e8edf4" />
			)),
		)}
	</svg>
);

/** Nota de dinheiro (verde), vista de cima. */
export const Bill: React.FC<{w: number; style?: CSSProperties}> = ({w, style}) => (
	<svg width={w} height={w * 0.43} viewBox="0 0 230 100" style={{overflow: 'visible', ...style}}>
		<rect width="230" height="100" rx="5" fill="#cfd9c4" />
		<rect x="6" y="6" width="218" height="88" rx="3" fill="none" stroke="#5c7a52" strokeWidth="2" />
		<rect x="14" y="14" width="202" height="72" rx="2" fill="#dfe8d4" stroke="#8aa37e" strokeWidth="1" />
		<ellipse cx="115" cy="50" rx="28" ry="32" fill="#a9bf9c" stroke="#5c7a52" strokeWidth="2" />
		<text x="115" y="62" textAnchor="middle" fontFamily="Georgia, serif" fontWeight="700" fontSize="34" fill="#3d5a35">
			$
		</text>
		<circle cx="40" cy="50" r="14" fill="none" stroke="#5c7a52" strokeWidth="2" />
		<circle cx="190" cy="50" r="14" fill="none" stroke="#5c7a52" strokeWidth="2" />
		<text x="22" y="30" fontFamily="Georgia, serif" fontWeight="700" fontSize="16" fill="#3d5a35">100</text>
		<text x="184" y="88" fontFamily="Georgia, serif" fontWeight="700" fontSize="16" fill="#3d5a35">100</text>
	</svg>
);

/** Maço de notas (3 notas levemente deslocadas) com sombra. */
export const BillStack: React.FC<{w: number; style?: CSSProperties}> = ({w, style}) => (
	<div style={{position: 'relative', width: w * 1.08, height: w * 0.55, filter: drop, ...style}}>
		<Bill w={w} style={{position: 'absolute', left: w * 0.08, top: w * 0.1, transform: 'rotate(-6deg)'}} />
		<Bill w={w} style={{position: 'absolute', left: w * 0.04, top: w * 0.05, transform: 'rotate(-2deg)'}} />
		<Bill w={w} style={{position: 'absolute', left: 0, top: 0, transform: 'rotate(3deg)'}} />
	</div>
);

/** Bolinha com ícone de pessoa (usada na órbita e no avatar do chat). */
export const PersonDot: React.FC<{size: number; color: string; style?: CSSProperties}> = ({size, color, style}) => (
	<div
		style={{
			width: size,
			height: size,
			borderRadius: '50%',
			background: color,
			border: `${size * 0.07}px solid #fff`,
			boxShadow: '0 6px 14px rgba(0,0,0,0.3)',
			display: 'flex',
			alignItems: 'center',
			justifyContent: 'center',
			...style,
		}}
	>
		<svg width={size * 0.55} height={size * 0.55} viewBox="0 0 24 24">
			<circle cx="12" cy="8" r="5" fill="#fff" />
			<path d="M2.5 23 C3.5 16.5 7.5 14 12 14 C16.5 14 20.5 16.5 21.5 23 Z" fill="#fff" />
		</svg>
	</div>
);

/** Três quadradinhos verdes com check (último balão do chat). */
export const Checks: React.FC<{size: number}> = ({size}) => (
	<div style={{display: 'flex', gap: size * 0.3}}>
		{[0, 1, 2].map((i) => (
			<svg key={i} width={size} height={size} viewBox="0 0 24 24">
				<rect width="24" height="24" rx="5" fill="#22C55E" />
				<path d="M6 12.5 L10.2 16.5 L18 8" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
			</svg>
		))}
	</div>
);

/** Cantoneiras de "seleção" ao redor de uma palavra. */
export const Brackets: React.FC<{w: number; h: number; color?: string; opacity?: number}> = ({
	w,
	h,
	color = '#fff',
	opacity = 1,
}) => {
	const L = 34;
	const s = {stroke: color, strokeWidth: 4, fill: 'none'};
	return (
		<svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, opacity, overflow: 'visible'}}>
			<path d={`M0 ${L} V0 H${L}`} {...s} />
			<path d={`M${w - L} 0 H${w} V${L}`} {...s} />
			<path d={`M0 ${h - L} V${h} H${L}`} {...s} />
			<path d={`M${w - L} ${h} H${w} V${h - L}`} {...s} />
		</svg>
	);
};
