import React from 'react';
import {AbsoluteFill, random, useCurrentFrame, useVideoConfig} from 'remotion';
import {EASE_IN, EASE_IN_OUT, blurIn, counter, pop, tween, tweenMulti} from '../lib/anim';
import {TEXT_BASE, extrude, softShadow} from '../lib/theme';
import {At, Camera, ExitBlur, LightBg, NavyBg, useTheme} from '../components/Base';
import {Reveal, Typewriter} from '../components/Text';
import {HandCursor} from '../components/Cursor';
import {Bill, CalendarIcon, Checks, IdeaBulb, PersonDot} from '../components/Icons';
import type {SceneSpec} from './types';

type P<T extends SceneSpec['type']> = {spec: Extract<SceneSpec, {type: T}>};

/* 7. BARRA DE BUSCA: nasce pequena, mãozinha clica, cresce e o texto é digitado (rola quando passa da largura) */
export const Search: React.FC<P<'search'>> = ({spec}) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = useTheme();
	const d = spec.dur;
	const size = 66;
	const perChar = 1.5;
	const typeStart = 12;
	const chars = Array.from(spec.text);
	const n = Math.max(0, Math.min(chars.length, Math.floor((f - typeStart) / perChar) + 1));
	const typed = f >= typeStart ? chars.slice(0, n).join('') : '';
	const boxW = 790;
	const approxW = typed.length * size * 0.5;
	const shift = Math.min(0, boxW - 30 - approxW);
	const caretOn = Math.floor(f / 6) % 2 === 0 && f < d - 14;
	const s =
		pop(f, 0, fps, 220) * tweenMulti(f, [0, 10, 20], [0.55, 0.55, 1]) * tween(f, [d - 18, d - 8], [1, 0.52], EASE_IN_OUT);
	const pulse = 1 + Math.sin(f / 6) * 0.04;
	return (
		<AbsoluteFill>
			<LightBg />
			<Camera from={1} to={1.04}>
				<div
					style={{
						position: 'absolute',
						left: 540 - 340,
						top: 960 - 340,
						width: 680,
						height: 680,
						borderRadius: '50%',
						background: `${t.primary}1f`,
						transform: `scale(${pulse * tween(f, [0, 12], [0.4, 1])})`,
					}}
				/>
				<div
					style={{
						position: 'absolute',
						left: 40,
						top: 960 - 68,
						width: 1000,
						height: 136,
						borderRadius: 68,
						background: `linear-gradient(180deg, #3BE65A 0%, ${t.primary} 55%, #0A7A22 100%)`,
						boxShadow: `${softShadow}, inset 0 3px 0 rgba(255,255,255,0.35)`,
						transform: `scale(${s})`,
						opacity: 1 - tween(f, [d - 6, d], [0, 1]),
						display: 'flex',
						alignItems: 'center',
						overflow: 'hidden',
					}}
				>
					<svg width={64} height={64} viewBox="0 0 24 24" style={{marginLeft: 44, flexShrink: 0}}>
						<circle cx="10" cy="10" r="6.5" fill="none" stroke="#0D0D0D" strokeWidth="3" />
						<path d="M15 15 L21 21" stroke="#0D0D0D" strokeWidth="3.4" strokeLinecap="round" />
					</svg>
					<div style={{position: 'relative', width: boxW, height: 136, marginLeft: 26, overflow: 'hidden'}}>
						<div
							style={{
								position: 'absolute',
								left: shift,
								top: 0,
								height: 136,
								display: 'flex',
								alignItems: 'center',
								...TEXT_BASE,
								fontSize: size,
								fontStyle: 'italic',
								fontWeight: 700,
								color: '#fff',
							}}
						>
							{typed}
							<span style={{display: 'inline-block', width: 5, height: 70, marginLeft: 6, background: '#fff', opacity: caretOn ? 1 : 0}} />
						</div>
					</div>
				</div>
				<HandCursor
					keys={[
						{f: 1, x: 920, y: 1500},
						{f: 9, x: 640, y: 985},
						{f: 15, x: 700, y: 1080},
						{f: 22, x: 1000, y: 1420},
					]}
					clicks={[10]}
					size={78}
				/>
			</Camera>
		</AbsoluteFill>
	);
};

/* 8. TELA DE CHAT: card surge, balões entram com pop um por um */
export const Chat: React.FC<P<'chat'>> = ({spec}) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = useTheme();
	const cardPop = 0.7 + 0.3 * pop(f, 0, fps, 200);
	const header = tween(f, [4, 9], [0, 1]);
	return (
		<AbsoluteFill>
			<LightBg />
			<ExitBlur len={6}>
				<Camera from={1.08} to={0.96} rotFrom={-3} rotTo={0}>
					<div
						style={{
							position: 'absolute',
							left: 540 - 390,
							top: 960 - 390,
							width: 780,
							height: 780,
							borderRadius: 60,
							background: 'linear-gradient(170deg, #e6e9ed 0%, #cdd2d9 100%)',
							boxShadow: `${softShadow}, inset 0 2px 0 rgba(255,255,255,0.8)`,
							transform: `scale(${cardPop})`,
							filter: `blur(${tween(f, [0, 6], [10, 0])}px)`,
						}}
					>
						<div style={{position: 'absolute', left: 0, right: 0, top: 36, height: 120, opacity: header}}>
							<svg width={50} height={50} viewBox="0 0 24 24" style={{position: 'absolute', left: 60, top: 35}}>
								<path d="M20 12 H5 M11 5 L4 12 L11 19" fill="none" stroke={t.navy} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
							</svg>
							<PersonDot size={116} color={t.navy} style={{position: 'absolute', left: 390 - 58, top: 0}} />
							<svg width={52} height={52} viewBox="0 0 24 24" style={{position: 'absolute', right: 60, top: 34}}>
								<path d="M6 3 L9 3 L11 8 L8.5 9.5 C9.5 11.8 12.2 14.5 14.5 15.5 L16 13 L21 15 V18 C21 19.5 19.5 21 18 21 C9.7 20.5 3.5 14.3 3 6 C3 4.5 4.5 3 6 3 Z" fill={t.navy} />
							</svg>
						</div>
						<div
							style={{
								position: 'absolute',
								left: 390 - 50,
								top: 182,
								width: 100,
								height: 34,
								borderRadius: 8,
								background: '#b3bfd0',
								color: t.navy,
								fontFamily: TEXT_BASE.fontFamily,
								fontWeight: 700,
								fontSize: 22,
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center',
								opacity: tween(f, [6, 10], [0, 1]),
							}}
						>
							{spec.dayLabel}
						</div>
						{spec.messages.map((m, i) => {
							const at = 8 + i * 6;
							const p = pop(f, at, fps, 230);
							const left = m.side === 'left';
							return (
								<div
									key={i}
									style={{
										position: 'absolute',
										top: 250 + i * 98,
										left: left ? 56 : undefined,
										right: left ? undefined : 56,
										transform: `scale(${p})`,
										transformOrigin: left ? 'left center' : 'right center',
										opacity: Math.min(1, p * 2),
									}}
								>
									<div
										style={{
											padding: m.text === 'CHECKS' ? '16px 34px' : '16px 32px',
											borderRadius: 40,
											borderBottomLeftRadius: left ? 8 : 40,
											borderBottomRightRadius: left ? 40 : 8,
											background: left ? `linear-gradient(180deg,#3BE65A,${t.primary})` : `linear-gradient(180deg,#1F1F1F,#0D0D0D)`,
											boxShadow: '0 8px 16px rgba(0,0,0,0.2)',
											...TEXT_BASE,
											fontSize: 44,
											fontStyle: 'italic',
											fontWeight: 600,
											color: '#fff',
										}}
									>
										{m.text === 'CHECKS' ? <Checks size={42} /> : m.text}
									</div>
								</div>
							);
						})}
					</div>
				</Camera>
			</ExitBlur>
		</AbsoluteFill>
	);
};

/* 9. "24 horas por dia" -> linha tracejada -> pan até o calendário "7 dias por semana" */
export const Hours: React.FC<P<'hours'>> = ({spec}) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = useTheme();
	const PAN = 760;
	const pan = tween(f, [28, 50], [0, -PAN], EASE_IN_OUT);
	const draw = tween(f, [22, 46], [1, 0], EASE_IN_OUT);
	const intro = tween(f, [0, 10], [1.6, 1]);
	return (
		<AbsoluteFill>
			<LightBg />
			<ExitBlur len={6}>
				<Camera from={1} to={1.06}>
					<AbsoluteFill style={{transform: `translateX(${pan}px)`}}>
						<div style={{position: 'absolute', left: 540 - 320, top: 900 - 320, transform: `scale(${intro})`, filter: `blur(${tween(f, [0, 10], [12, 2.5])}px)`}}>
							<svg width={640} height={640} viewBox="-100 -100 200 200">
								<circle r="96" fill="none" stroke="#c8d0db" strokeWidth="1.6" />
								<g transform={`rotate(${f * 30})`}>
									<path d="M0 0 L0 -80" stroke="#9aa6b5" strokeWidth="3" />
								</g>
								<g transform={`rotate(${f * 4})`}>
									<path d="M0 0 L0 -50" stroke="#9aa6b5" strokeWidth="4" />
								</g>
							</svg>
						</div>
						<At y={880}>
							<div style={blurIn(f, 0, 10, 1.8, 20)}>
								<div style={{...TEXT_BASE, fontSize: 340, fontWeight: 900, color: t.primary, textShadow: extrude('#0A6B1F')}}>
									{counter(f, 0, 22, 1, spec.hours)}
								</div>
							</div>
						</At>
						<At y={1060}>
							<Reveal text={spec.hoursLabel} start={8} stagger={6} size={76} color={t.ink} weight={700} />
						</At>
						<svg width={2200} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
							<defs>
								<mask id="dashReveal">
									<path d="M800 1060 C 960 1300, 1150 1250, 1160 1060" fill="none" stroke="#fff" strokeWidth="14" pathLength={1} strokeDasharray={1} strokeDashoffset={draw} />
								</mask>
							</defs>
							<path d="M800 1060 C 960 1300, 1150 1250, 1160 1060" fill="none" stroke={t.primary} strokeWidth="5" strokeDasharray="16 12" mask="url(#dashReveal)" />
						</svg>
						<div style={{position: 'absolute', left: 540 + PAN - 260, top: 900 - 260, transform: `scale(${pop(f, 32, fps)})`}}>
							<CalendarIcon size={520} />
						</div>
						<At x={540 + PAN + 10} y={920}>
							<div style={{...blurIn(f, 38, 10, 1.6, 18)}}>
								<div style={{...TEXT_BASE, fontSize: 400, fontWeight: 900, color: t.primary, textShadow: extrude('#0A6B1F')}}>
									{counter(f, 38, 50, Math.max(0, spec.days - 1), spec.days)}
								</div>
							</div>
						</At>
						<At x={540 + PAN} y={1190}>
							<div
								style={{
									transform: `scale(${pop(f, 48, fps)})`,
									padding: '16px 44px',
									borderRadius: 40,
									background: `linear-gradient(180deg,#2FD64F,${t.primary})`,
									boxShadow: softShadow,
									...TEXT_BASE,
									fontSize: 50,
									fontWeight: 700,
									color: '#fff',
								}}
							>
								{spec.daysLabel}
							</div>
						</At>
					</AbsoluteFill>
				</Camera>
			</ExitBlur>
		</AbsoluteFill>
	);
};

/* 10. Lâmpada com cérebro + "Com uma / operação inteligente / você consegue..." + onda azul sobe */
export const Idea: React.FC<P<'idea'>> = ({spec}) => {
	const f = useCurrentFrame();
	const t = useTheme();
	const d = spec.dur;
	const bulbY = tween(f, [0, 12], [-520, 0]);
	const swing = 18 * Math.exp(-f / 9) * Math.sin(f / 2.6);
	const waveTop = tweenMulti(f, [16, 34, d - 10, d], [2000, 1790, 1790, -160]);
	const ph = f * 0.22;
	let wave = `M0 ${waveTop} `;
	for (let x = 0; x <= 1080; x += 30) {
		wave += `L${x} ${waveTop + Math.sin(x / 140 + ph) * 26 + Math.sin(x / 61 - ph * 1.4) * 10} `;
	}
	wave += 'L1080 2100 L0 2100 Z';
	return (
		<AbsoluteFill>
			<LightBg />
			<Camera from={1} to={1.06}>
				<div style={{position: 'absolute', left: 700, top: 360 + bulbY, transform: `rotate(${swing}deg)`, transformOrigin: '50% 0%'}}>
					<IdeaBulb size={270} />
				</div>
				<At y={950}>
					<div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-start'}}>
						<Reveal text={spec.line1} start={2} size={58} color={t.ink} weight={600} />
						<div style={{height: 10}} />
						<Typewriter text={spec.line2} start={6} perChar={1} size={88} color={t.primary} weight={900} caretColor={t.navy} />
						<div style={{height: 10}} />
						<div style={{alignSelf: 'flex-end', display: 'flex'}}>
							<Reveal text={spec.line3a} start={20} size={54} color={t.ink} weight={600} />
							<div style={{width: 14}} />
							<Typewriter text={spec.line3b} start={28} perChar={1.4} caret={false} size={54} color={t.ink} weight={600} />
						</div>
					</div>
				</At>
			</Camera>
			<svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
				<path d={wave} fill={t.navyDeep} />
			</svg>
		</AbsoluteFill>
	);
};

/* 11. BOTÕES empilhando + chuva de dinheiro + clique no "Fechar" + nota cobrindo a câmera */
export const Buttons: React.FC<P<'buttons'>> = ({spec}) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = useTheme();
	const d = spec.dur;
	const startY = 560;
	const gap = 140;
	const finalAt = 66;
	const clickAt = finalAt + 16;
	const finalY = startY + spec.items.length * gap;
	const btn = (green: boolean): React.CSSProperties => ({
		width: 600,
		height: 112,
		borderRadius: 56,
		background: green ? 'linear-gradient(180deg,#6cf59a 0%,#22c55e 55%,#15903f 100%)' : 'linear-gradient(180deg,#9CFFA8 0%,#2FD64F 55%,#0A7A22 100%)',
		border: `3px solid ${green ? 'rgba(200,255,215,0.9)' : 'rgba(210,255,215,0.9)'}`,
		boxShadow: green ? '0 0 50px rgba(60,230,120,0.65), 0 12px 24px rgba(0,0,0,0.35)' : '0 0 34px rgba(0,255,0,0.35), 0 12px 24px rgba(0,0,0,0.35)',
		display: 'flex',
		alignItems: 'center',
		justifyContent: 'center',
		...TEXT_BASE,
		fontSize: 64,
		fontStyle: 'italic',
		fontWeight: 800,
		color: '#fff',
		textShadow: '0 3px 6px rgba(0,0,0,0.3)',
	});
	const bills = Array.from({length: 13}).map((_, i) => {
		const r = (k: string) => random(`bill-${i}-${k}`);
		const start = 12 + i * 6;
		const len = 30 + r('len') * 14;
		const p = tween(f, [start, start + len], [0, 1], (v) => v);
		const w = 240 + r('w') * 300;
		return {
			show: f >= start && f <= start + len,
			x: r('x') * 1080 - w / 2 + (r('dx') - 0.5) * 300 * p,
			y: -400 + p * 2600,
			w,
			rz: r('rz') * 360 + (r('vr') - 0.5) * 420 * p,
			rx: 50 * Math.sin(p * 6 + r('ph') * 6),
			blur: w > 440 ? 5 : 2,
		};
	});
	const wipe = tween(f, [d - 12, d], [0, 1], EASE_IN);
	return (
		<AbsoluteFill>
			<NavyBg />
			<Camera from={1} to={1.05}>
				{spec.items.map((label, i) => {
					const at = 6 + i * 16;
					const p = pop(f, at, fps, 200);
					return (
						<At key={i} y={startY + i * gap}>
							<div style={{...btn(false), transform: `translateY(${(1 - p) * 90}px) scale(${0.3 + 0.7 * p})`, opacity: Math.min(1, p * 1.5)}}>{label}</div>
						</At>
					);
				})}
				<At y={finalY}>
					<div
						style={{
							...btn(true),
							transform: `translateX(${tween(f, [finalAt, finalAt + 10], [760, 0])}px) scale(${tweenMulti(f, [clickAt - 3, clickAt, clickAt + 5], [1, 0.9, 1.06]) - tween(f, [clickAt + 5, clickAt + 10], [0, 0.06])})`,
							opacity: f >= finalAt ? 1 : 0,
						}}
					>
						{spec.final}
					</div>
				</At>
				{[0, 1, 2].map((i) => {
					const at = clickAt + i * 3;
					const pos = [
						{x: 860, y: finalY - 90},
						{x: 230, y: finalY + 30},
						{x: 800, y: finalY + 70},
					][i];
					const up = tween(f, [at, at + 20], [0, -110]);
					const o = tween(f, [at, at + 4], [0, 1]) * (1 - tween(f, [at + 14, at + 22], [0, 1]));
					return (
						<div
							key={i}
							style={{
								position: 'absolute',
								left: pos.x,
								top: pos.y + up,
								...TEXT_BASE,
								fontSize: 96 - i * 14,
								fontWeight: 900,
								fontStyle: 'italic',
								color: t.green,
								opacity: o,
								transform: `scale(${pop(f, at, fps)})`,
								textShadow: `0 0 24px ${t.green}`,
							}}
						>
							$
						</div>
					);
				})}
				<HandCursor
					keys={[
						{f: finalAt + 4, x: 960, y: 1500},
						{f: clickAt - 2, x: 640, y: finalY + 30},
						{f: clickAt + 8, x: 700, y: finalY + 100},
						{f: clickAt + 16, x: 920, y: 1450},
					]}
					clicks={[clickAt]}
					size={80}
				/>
			</Camera>
			<AbsoluteFill style={{perspective: 1400}}>
				{bills.map(
					(b, i) =>
						b.show && (
							<div
								key={i}
								style={{
									position: 'absolute',
									left: b.x,
									top: b.y,
									transform: `rotateX(${b.rx}deg) rotateZ(${b.rz}deg)`,
									filter: `blur(${b.blur}px) drop-shadow(0 20px 20px rgba(0,0,0,0.4))`,
								}}
							>
								<Bill w={b.w} />
							</div>
						),
				)}
				{wipe > 0 && (
					<div
						style={{
							position: 'absolute',
							left: 540 - 350,
							top: 960 - 150,
							transform: `translate(${(1 - wipe) * -700}px, ${(1 - wipe) * 700}px) scale(${1 + wipe * 9}) rotateZ(${-25 + wipe * 15}deg)`,
							filter: `blur(${2 + wipe * 6}px)`,
						}}
					>
						<Bill w={700} />
					</div>
				)}
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
