import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {EASE_IN_OUT, blurIn, tween, tweenMulti} from '../lib/anim';
import {TEXT_BASE, softShadow, textShadow} from '../lib/theme';
import type {Theme} from '../lib/theme';
import {At, Camera, ExitBlur, LightBg, useTheme} from '../components/Base';
import {Reveal, SegLine} from '../components/Text';
import {DotCursor, Ripple} from '../components/Cursor';
import {BillStack, PersonDot} from '../components/Icons';
import type {ColorKey, SceneSpec} from './types';

type P<T extends SceneSpec['type']> = {spec: Extract<SceneSpec, {type: T}>};

export const resolveColor = (c: ColorKey | string | undefined, t: Theme): string => {
	if (!c) return t.ink;
	const map: Record<ColorKey, string> = {
		primary: t.primary,
		navy: t.navy,
		red: t.red,
		green: t.green,
		ink: t.ink,
		white: '#ffffff',
	};
	return (map as Record<string, string>)[c] ?? c;
};

/* 12. TELA DIVIDIDA "auto / maticamente!": a divisória sobe e leva o azul embora */
export const Split: React.FC<P<'split'>> = ({spec}) => {
	const f = useCurrentFrame();
	const t = useTheme();
	const d = spec.dur;
	const div = tweenMulti(f, [0, 12, d - 12, d], [1420, 1010, 960, -30]);
	const fadeBottom = 1 - tween(f, [d - 8, d], [0, 1]);
	return (
		<AbsoluteFill>
			<LightBg />
			<div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: Math.max(0, div), background: `linear-gradient(180deg, ${t.navyDeep}, ${t.navy})`}} />
			<div style={{position: 'absolute', left: 190, top: div - 150, ...blurIn(f, 0, 8, 1.4, 16)}}>
				<div style={{...TEXT_BASE, fontSize: 108, fontWeight: 800, color: '#fff'}}>{spec.top}</div>
			</div>
			<div style={{position: 'absolute', left: 190, top: div + 34, opacity: fadeBottom}}>
				<div style={blurIn(f, 2, 9, 1.4, 16)}>
					<div style={{...TEXT_BASE, fontSize: 108, fontWeight: 900, color: t.navy, textShadow}}>{spec.bottom}</div>
				</div>
			</div>
		</AbsoluteFill>
	);
};

/* 13. "Sem precisar: / contratar equipe" com círculo e pessoas orbitando */
export const Orbit: React.FC<P<'orbit'>> = ({spec}) => {
	const f = useCurrentFrame();
	const t = useTheme();
	const d = spec.dur;
	const R = tween(f, [10, 30], [660, 370], EASE_IN_OUT);
	const draw = tween(f, [10, 26], [1, 0]);
	const slide = tween(f, [10, 20], [-240, 0]);
	const fade = 1 - tween(f, [d - 12, d], [0, 1]);
	const cx = 540;
	const cy = 940;
	return (
		<AbsoluteFill>
			<LightBg />
			<Camera from={1} to={1.04}>
				<AbsoluteFill style={{opacity: fade}}>
					<svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
						<circle cx={cx} cy={cy} r={R} fill="none" stroke={t.navy} strokeWidth={4} pathLength={1} strokeDasharray={1} strokeDashoffset={draw} />
					</svg>
					{[0, 1, 2, 3].map((i) => {
						const a = ((i * 90 + 40 + f * 2.4) * Math.PI) / 180;
						return (
							<PersonDot
								key={i}
								size={76}
								color={t.navy}
								style={{position: 'absolute', left: cx + Math.cos(a) * R - 38, top: cy + Math.sin(a) * R - 38, opacity: tween(f, [12, 18], [0, 1])}}
							/>
						);
					})}
					<At y={cy}>
						<Reveal text={spec.line1} start={2} stagger={4} size={80} color={t.ink} weight={600} />
						<div style={{height: 10}} />
						<div style={{transform: `translateX(${slide}px)`}}>
							<Reveal text={spec.line2} start={10} stagger={2} size={96} color={t.primary} weight={900} />
						</div>
					</At>
				</AbsoluteFill>
			</Camera>
		</AbsoluteFill>
	);
};

/* 14. "sem perder / nenhuma venda!" em verde com maços de dinheiro nos cantos */
export const Win: React.FC<P<'win'>> = ({spec}) => {
	const f = useCurrentFrame();
	const t = useTheme();
	const d = spec.dur;
	const inn = tween(f, [0, 12], [0, 1]);
	const out = tween(f, [d - 10, d], [0, 1], EASE_IN_OUT);
	const bob = Math.sin(f / 9) * 12;
	const greenText: React.CSSProperties = {
		WebkitTextStroke: '5px #0b6b2a',
		paintOrder: 'stroke fill',
		textShadow: `0 0 26px ${t.green}88, 0 12px 20px rgba(0,0,0,0.18)`,
	};
	const scribble = tween(f, [18, 30], [1, 0]);
	return (
		<AbsoluteFill>
			<LightBg />
			<Camera from={1} to={1.1}>
				<div style={{position: 'absolute', left: 1180 - inn * 420 + out * 460, top: 230 + bob, transform: 'rotate(-14deg)'}}>
					<BillStack w={380} />
				</div>
				<div style={{position: 'absolute', left: -520 + inn * 470 - out * 520, top: 1360 - bob, transform: 'rotate(10deg)'}}>
					<BillStack w={400} />
				</div>
				<At y={900}>
					<Reveal text={spec.line1} start={4} size={72} color={t.ink} weight={600} />
					<div style={{height: 10}} />
					<Reveal text={spec.line2a} start={8} size={132} color={t.green} weight={900} style={greenText} />
					<div style={{position: 'relative'}}>
						<Reveal text={spec.line2b} start={14} size={132} color={t.green} weight={900} style={greenText} />
						<svg width={360} height={50} style={{position: 'absolute', left: '50%', bottom: -40, transform: 'translateX(-50%)', overflow: 'visible'}}>
							<path
								d="M10 20 C 80 8, 160 30, 240 14 S 330 22, 350 16 M40 38 C 120 28, 220 44, 320 32"
								fill="none"
								stroke="#0b6b2a"
								strokeWidth={6}
								strokeLinecap="round"
								pathLength={1}
								strokeDasharray={1}
								strokeDashoffset={scribble}
							/>
						</svg>
					</div>
				</At>
			</Camera>
		</AbsoluteFill>
	);
};

/* 15. FRASE (genérica): linhas com trechos coloridos. Usada em "Pare de perder dinheiro",
   "por demora no atendimento!", assinatura e "Link na bio". */
export const Statement: React.FC<P<'statement'>> = ({spec}) => {
	const t = useTheme();
	let idx = 0;
	const drop = spec.anim === 'drop';
	const content = (
		<Camera from={1} to={spec.zoom ? 1.08 : 1.02}>
			<At y={930}>
				{spec.lines.map((line, li) => (
					<div key={li} style={{marginTop: li === 0 ? 0 : line.size * 0.12}}>
						<SegLine
							size={line.size}
							color={t.ink}
							weight={line.weight ?? 700}
							fromY={drop ? -70 : 0}
							segs={line.segs.map((s) => ({
								text: s.text,
								color: resolveColor(s.color, t),
								italic: s.italic,
								title: s.title,
								weight: s.weight,
								at: drop ? 0 : 2 + 4 * idx++,
							}))}
						/>
					</div>
				))}
			</At>
		</Camera>
	);
	return (
		<AbsoluteFill>
			<LightBg />
			{spec.exit ? <ExitBlur len={6}>{content}</ExitBlur> : content}
		</AbsoluteFill>
	);
};

/* 16. CTA "Saiba mais": ponto verde chega, botão cresce no hover, clique solta ripple */
export const Cta: React.FC<P<'cta'>> = ({spec}) => {
	const f = useCurrentFrame();
	const t = useTheme();
	const clickAt = 18;
	const s = tweenMulti(f, [8, 15, clickAt, clickAt + 3, 32], [1, 1.25, 1.25, 1.1, 1]);
	return (
		<AbsoluteFill>
			<LightBg />
			<Ripple at={clickAt} x={600} y={1000} r={240} />
			<At y={960}>
				<div style={{position: 'relative', transform: `scale(${s})`, ...blurIn(f, 0, 8, 1.3, 14)}}>
					<div style={{position: 'absolute', inset: -14, borderRadius: 100, border: `3px dashed ${t.primary}88`}} />
					<div
						style={{
							padding: '30px 74px',
							borderRadius: 80,
							background: `linear-gradient(180deg,#3BE65A 0%,${t.primary} 60%,#0A7A22 100%)`,
							boxShadow: `${softShadow}, inset 0 3px 0 rgba(255,255,255,0.35)`,
							...TEXT_BASE,
							fontSize: 78,
							fontWeight: 700,
							color: '#fff',
						}}
					>
						{spec.label}
					</div>
				</div>
			</At>
			<DotCursor
				keys={[
					{f: 0, x: 560, y: 1320},
					{f: 14, x: 600, y: 1005},
					{f: 30, x: 600, y: 1005},
					{f: 38, x: 600, y: 1005},
				]}
				clicks={[clickAt]}
				color={t.green}
			/>
		</AbsoluteFill>
	);
};
