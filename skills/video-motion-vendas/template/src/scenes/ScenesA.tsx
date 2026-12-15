import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {EASE_IN, EASE_IN_OUT, blurIn, counter, pop, tween, tweenMulti} from '../lib/anim';
import {TEXT_BASE, extrude, softShadow, textShadow} from '../lib/theme';
import {At, Camera, Flash, LightBg, LossBg, useTheme} from '../components/Base';
import {Reveal, Typewriter} from '../components/Text';
import {HandCursor} from '../components/Cursor';
import {AlarmClock, ChatAppIcon, ClockFace, QuestionMark} from '../components/Icons';
import type {SceneSpec} from './types';

type P<T extends SceneSpec['type']> = {spec: Extract<SceneSpec, {type: T}>};

/* 1. GANCHO: "Você sabe / o que acontece" + mãozinha escrevendo + "?" 3D */
export const Hook: React.FC<P<'hook'>> = ({spec}) => {
	const f = useCurrentFrame();
	const t = useTheme();
	const d = spec.dur;
	const blur = tween(f, [d - 8, d], [0, 30]);
	const qx = tween(f, [14, 28], [1240, 830]);
	const qy = tween(f, [14, 28], [1560, 1330]);
	const qr = tween(f, [14, 28], [-45, -8]);
	return (
		<AbsoluteFill>
			<LightBg />
			<Camera from={1} to={1.07}>
				<AbsoluteFill style={{filter: `blur(${blur}px)`}}>
					<At y={800}>
						<div style={blurIn(f, 3, 12, 1.8, 24)}>
							<div style={{...TEXT_BASE, fontSize: 86, fontWeight: 600, color: t.ink, textShadow}}>{spec.line1}</div>
						</div>
						<div style={{height: 18}} />
						<Reveal text={spec.line2} start={12} stagger={5} size={94} color={t.navy} weight={900} />
					</At>
					<div style={{position: 'absolute', left: qx, top: qy, transform: `translate(-50%,-50%) rotate(${qr}deg)`}}>
						<QuestionMark size={520} color={t.primary} dark="#174f9e" />
					</div>
					<HandCursor
						keys={[
							{f: 5, x: 320, y: 1300},
							{f: 12, x: 330, y: 905},
							{f: 19, x: 520, y: 910},
							{f: 26, x: 760, y: 910},
							{f: 34, x: 800, y: 950},
						]}
						clicks={[12]}
						size={78}
					/>
				</AbsoluteFill>
			</Camera>
			<Flash at={d - 8} color="#BFEFF6" len={10} peak={0.85} />
		</AbsoluteFill>
	);
};

/* 2. "quando você / demora..." + despertador tremendo + seta desenhada */
export const Delay: React.FC<P<'delay'>> = ({spec}) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = useTheme();
	const dots = [6, 8, 10].filter((at) => f >= at).length;
	const shake = Math.sin(f * 2.2) * 9;
	const arrow = tween(f, [3, 14], [1, 0], EASE_IN_OUT);
	return (
		<AbsoluteFill>
			<LightBg />
			<Camera from={1.04} to={1.1}>
				<At y={860}>
					<div style={{alignSelf: 'flex-end', marginRight: 40, ...blurIn(f, 0, 8)}}>
						<div style={{...TEXT_BASE, fontSize: 74, fontWeight: 600, color: t.ink, textShadow}}>{spec.line1}</div>
					</div>
					<div style={{display: 'flex', alignItems: 'baseline', ...blurIn(f, 2, 9, 1.5, 20)}}>
						<div style={{...TEXT_BASE, fontSize: 150, fontWeight: 900, color: t.red, textShadow: '0 14px 22px rgba(0,0,0,0.25)'}}>
							{spec.line2}
							<span>{'.'.repeat(dots)}</span>
							<span style={{opacity: 0}}>{'.'.repeat(3 - dots)}</span>
						</div>
					</div>
				</At>
				<div
					style={{
						position: 'absolute',
						left: 830,
						top: 520,
						transform: `scale(${pop(f, 2, fps)}) rotate(${shake}deg)`,
					}}
				>
					<AlarmClock size={190} />
				</div>
				<svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
					<path
						d="M880 960 C 940 1060, 860 1150, 760 1120 C 700 1100, 680 1060, 690 1030"
						fill="none"
						stroke={t.navy}
						strokeWidth={8}
						strokeLinecap="round"
						pathLength={1}
						strokeDasharray={1}
						strokeDashoffset={arrow}
					/>
					<path d="M672 1052 L690 1026 L712 1050" fill="none" stroke={t.navy} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" opacity={tween(f, [12, 15], [0, 1])} />
				</svg>
			</Camera>
			<Flash at={-3} color="#BFEFF6" len={8} peak={0.9} />
		</AbsoluteFill>
	);
};

/* 3. Relógio girando + contador "10 mins para responder" + notificações + zoom do ícone na câmera */
export const ClockCounter: React.FC<P<'clockCounter'>> = ({spec}) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = useTheme();
	const d = spec.dur;
	const exitAt = d - 12;
	const clockScale = tween(f, [0, 12], [3.4, 1]);
	const clockBlur = tween(f, [0, 10], [16, 0]);
	const iconPop = pop(f, 42, fps);
	const iconGrow = 1 + tween(f, [exitAt, d], [0, 14], EASE_IN);
	const iconX = tween(f, [exitAt, d - 4], [470, 540], EASE_IN);
	const iconY = tween(f, [exitAt, d - 4], [630, 960], EASE_IN);
	const shake = f > 44 && f < exitAt ? Math.sin(f * 1.6) * 7 : 0;
	const badge = counter(f, 44, exitAt, spec.badgeFrom, spec.badgeTo);
	const qBob = Math.sin(f / 5) * 10;
	return (
		<AbsoluteFill>
			<LightBg />
			<Camera from={1} to={1.12}>
				<div
					style={{
						position: 'absolute',
						left: 640 - 1100,
						top: 2250 - 1100,
						transform: `scale(${clockScale})`,
						transformOrigin: '30% 20%',
						filter: `blur(${clockBlur}px) drop-shadow(0 -10px 30px rgba(0,0,0,0.12))`,
					}}
				>
					<ClockFace r={1100} minuteDeg={210 + f * 16} hourDeg={250 + f * 1.4} arc={t.primary} />
				</div>
				<At y={640} x={500}>
					<div style={{display: 'flex', alignItems: 'flex-end', ...blurIn(f, 4, 10, 1.6, 20)}}>
						<div style={{...TEXT_BASE, fontSize: 330, fontWeight: 900, color: t.primary, textShadow: extrude('#174f9e')}}>
							{counter(f, 4, 20, 1, spec.number)}
						</div>
						<div style={{...TEXT_BASE, fontSize: 64, fontStyle: 'italic', fontWeight: 700, color: t.primary, marginBottom: 50, marginLeft: 8, ...blurIn(f, 12, 8)}}>
							{spec.unit}
						</div>
					</div>
				</At>
				<At y={860} x={560}>
					<Reveal text={spec.caption} start={16} stagger={7} size={78} color={t.ink} weight={700} />
				</At>
				<div style={{position: 'absolute', left: 770, top: 400, transform: `translateY(${qBob}px) scale(${pop(f, 38, fps)}) rotate(12deg)`}}>
					<QuestionMark size={150} color={t.primary} dark="#174f9e" />
				</div>
				<div
					style={{
						position: 'absolute',
						left: iconX,
						top: iconY,
						transform: `translate(-50%,-50%) scale(${iconPop * iconGrow}) rotate(${shake}deg)`,
						filter: `blur(${tween(f, [exitAt + 4, d], [0, 14])}px)`,
					}}
				>
					<ChatAppIcon size={230} badge={badge} />
				</div>
			</Camera>
			<AbsoluteFill style={{background: '#0d3b1f', opacity: tween(f, [d - 3, d], [0, 1])}} />
		</AbsoluteFill>
	);
};

/* 4. PERDA: fundo preto/vermelho, gráfico caindo, "concorrente" digitado, prejuízo subindo */
export const Loss: React.FC<P<'loss'>> = ({spec}) => {
	const f = useCurrentFrame();
	const t = useTheme();
	const d = spec.dur;
	const fmt = (n: number) => spec.lossFormat.replace('{n}', String(n));
	const spots = [
		{x: 1040, y: 230, size: 128, blur: 3, op: 0.55, align: 'right' as const},
		{x: 90, y: 1230, size: 92, blur: 1.5, op: 0.75, align: 'left' as const},
		{x: 1000, y: 1560, size: 80, blur: 4, op: 0.4, align: 'right' as const},
	];
	const bracket = tween(f, [16, 22], [0, 1]);
	const corner = (pos: React.CSSProperties): React.CSSProperties => ({
		position: 'absolute',
		width: 40,
		height: 40,
		borderColor: '#ffffff',
		borderStyle: 'solid',
		borderWidth: 0,
		...pos,
	});
	return (
		<AbsoluteFill>
			<LossBg />
			<Camera from={1.02} to={1.1}>
				{spec.losses.slice(0, 3).map(([a, b], i) => {
					const s = spots[i];
					return (
						<div
							key={i}
							style={{
								position: 'absolute',
								left: s.align === 'left' ? s.x : undefined,
								right: s.align === 'right' ? 1080 - s.x : undefined,
								top: s.y,
								...TEXT_BASE,
								fontSize: s.size,
								fontWeight: 900,
								color: t.red,
								opacity: s.op * tween(f, [0, 6], [0, 1]),
								filter: `blur(${s.blur}px)`,
							}}
						>
							{fmt(counter(f, 0, d, a, b))}
						</div>
					);
				})}
				<At y={900}>
					<div style={blurIn(f, 2, 8)}>
						<div style={{...TEXT_BASE, fontSize: 58, fontWeight: 600, color: '#fff'}}>{spec.line1}</div>
					</div>
					<div style={{height: 14}} />
					<div style={{position: 'relative', padding: '10px 26px'}}>
						<Typewriter
							text={spec.line2}
							start={4}
							perChar={1.2}
							caret={false}
							size={138}
							color={t.red}
							weight={900}
							style={{textShadow: `0 0 30px ${t.red}aa, 0 10px 20px rgba(0,0,0,0.5)`}}
						/>
						<div style={{position: 'absolute', inset: 0, opacity: bracket}}>
							<div style={corner({left: 0, top: 0, borderLeftWidth: 4, borderTopWidth: 4})} />
							<div style={corner({right: 0, top: 0, borderRightWidth: 4, borderTopWidth: 4})} />
							<div style={corner({left: 0, bottom: 0, borderLeftWidth: 4, borderBottomWidth: 4})} />
							<div style={corner({right: 0, bottom: 0, borderRightWidth: 4, borderBottomWidth: 4})} />
						</div>
					</div>
				</At>
			</Camera>
			<Flash at={d - 6} color="#ffffff" len={12} peak={1} />
		</AbsoluteFill>
	);
};

/* 5. "Enquanto 👊 / você tenta..." */
export const Meanwhile: React.FC<P<'meanwhile'>> = ({spec}) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = useTheme();
	return (
		<AbsoluteFill>
			<LightBg />
			<Camera from={1.1} to={0.9}>
				<At y={900}>
					<div style={{display: 'flex', alignItems: 'center', gap: 16}}>
						<Reveal text={spec.line1} start={4} size={72} color={t.ink} weight={700} />
						<div style={{fontSize: 70, transform: `scale(${pop(f, 6, fps)})`}}>{spec.emoji}</div>
					</div>
					<div style={{height: 14}} />
					<div style={{display: 'flex', alignItems: 'center'}}>
						<Reveal text={spec.line2a} start={7} size={112} color={t.navy} weight={900} fromScale={1.6} fromBlur={22} />
						<div style={{width: 26}} />
						<Typewriter text={spec.line2b} start={14} perChar={1.8} size={112} color={t.navy} weight={700} />
					</div>
				</At>
			</Camera>
		</AbsoluteFill>
	);
};

/* 6. CARD COM FOTO "ser o 'faz tudo'": borda tracejada, encolhe em degraus, mãozinha pega e arremessa */
export const PhotoCard: React.FC<P<'photoCard'>> = ({spec}) => {
	const f = useCurrentFrame();
	const t = useTheme();
	const d = spec.dur;
	const ex = d - 9;
	const scale =
		tweenMulti(f, [0, 8, 14, 20, 26, 32, 38], [1.45, 1, 1, 0.86, 0.86, 0.74, 0.74]) *
		tween(f, [ex, d], [1, 0.62], EASE_IN);
	const blur = tween(f, [0, 8], [18, 0]) + tween(f, [ex + 3, d], [0, 10]);
	const rotZ = tween(f, [ex, d], [0, -14], EASE_IN);
	const rotY = tween(f, [ex, d], [0, 28], EASE_IN);
	const mv = tween(f, [ex, d], [0, 1], EASE_IN);
	const top = 960 - 450 * 0.74;
	return (
		<AbsoluteFill>
			<LightBg />
			<AbsoluteFill style={{perspective: 1600}}>
				<div
					style={{
						position: 'absolute',
						left: 540 - 310,
						top: 960 - 450,
						width: 620,
						height: 900,
						transform: `translate(${mv * 140}px, ${-mv * 160}px) scale(${scale}) rotateZ(${rotZ}deg) rotateY(${rotY}deg)`,
						filter: `blur(${blur}px)`,
						opacity: tween(f, [0, 4], [0, 1]) * (1 - tween(f, [d - 3, d], [0, 1])),
					}}
				>
					<div
						style={{
							position: 'absolute',
							inset: -16,
							borderRadius: 52,
							border: `5px dashed ${t.red}cc`,
							opacity: tween(f, [5, 10], [0, 1]),
						}}
					/>
					<div style={{position: 'absolute', inset: 0, borderRadius: 40, overflow: 'hidden', boxShadow: softShadow, background: 'linear-gradient(160deg,#4a3626,#120c08)'}}>
						{spec.photo ? (
							<Img src={staticFile(spec.photo)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
						) : (
							<svg width={620} height={900} viewBox="0 0 620 900" style={{position: 'absolute', inset: 0, opacity: 0.55}}>
								<circle cx="330" cy="300" r="110" fill="#d8c3ad" />
								<path d="M120 900 C130 620 220 480 330 480 C440 480 530 620 540 900 Z" fill="#efe9e1" />
							</svg>
						)}
						<div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.15), rgba(0,0,0,0.45))'}} />
						<div style={{position: 'absolute', inset: 0, background: '#1E4FA8', opacity: tween(f, [ex, d], [0, 0.6])}} />
						<div style={{position: 'absolute', left: 0, right: 0, top: 380, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
							<Reveal text={spec.line1} start={3} size={104} color="#fff" weight={600} />
							<div style={{height: 10}} />
							<Reveal text={spec.line2} start={7} mode="char" stagger={1} size={110} color="#fff" weight={700} />
						</div>
					</div>
				</div>
			</AbsoluteFill>
			<HandCursor
				keys={[
					{f: 28, x: 720, y: -60},
					{f: 38, x: 650, y: top + 12},
					{f: ex, x: 650, y: top + 12},
					{f: d, x: 800, y: top - 150},
				]}
				clicks={[40]}
				size={80}
			/>
		</AbsoluteFill>
	);
};
