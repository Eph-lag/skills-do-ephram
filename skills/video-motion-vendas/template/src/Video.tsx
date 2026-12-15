import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, Sequence, continueRender, delayRender, staticFile} from 'remotion';
import {ThemeCtx} from './components/Base';
import {fontsReady} from './lib/theme';
import type {Theme} from './lib/theme';
import type {SceneSpec} from './scenes/types';
import {ClockCounter, Delay, Hook, Loss, Meanwhile, PhotoCard} from './scenes/ScenesA';
import {Buttons, Chat, Hours, Idea, Search} from './scenes/ScenesB';
import {Cta, Orbit, Split, Statement, Win} from './scenes/ScenesC';

export type VideoProps = {
	theme: Theme;
	scenes: SceneSpec[];
	/** arquivo em /public (ex.: "musica.mp3") ou null */
	music: string | null;
	musicVolume: number;
	/** efeitos sonoros: arquivo em /public + quadro em que toca */
	sfx: {file: string; frame: number; volume?: number}[];
};

export const totalFrames = (scenes: SceneSpec[]) => scenes.reduce((a, s) => a + s.dur, 0);

const renderScene = (s: SceneSpec) => {
	switch (s.type) {
		case 'hook':
			return <Hook spec={s} />;
		case 'delay':
			return <Delay spec={s} />;
		case 'clockCounter':
			return <ClockCounter spec={s} />;
		case 'loss':
			return <Loss spec={s} />;
		case 'meanwhile':
			return <Meanwhile spec={s} />;
		case 'photoCard':
			return <PhotoCard spec={s} />;
		case 'search':
			return <Search spec={s} />;
		case 'chat':
			return <Chat spec={s} />;
		case 'hours':
			return <Hours spec={s} />;
		case 'idea':
			return <Idea spec={s} />;
		case 'buttons':
			return <Buttons spec={s} />;
		case 'split':
			return <Split spec={s} />;
		case 'orbit':
			return <Orbit spec={s} />;
		case 'win':
			return <Win spec={s} />;
		case 'statement':
			return <Statement spec={s} />;
		case 'cta':
			return <Cta spec={s} />;
	}
};

export const MotionVideo: React.FC<VideoProps> = ({theme, scenes, music, musicVolume, sfx}) => {
	// segura o render até a fonte carregar (senão os primeiros quadros saem com fonte errada)
	const [handle] = useState(() => delayRender('Carregando a fonte Inter Tight'));
	useEffect(() => {
		fontsReady.then(() => continueRender(handle));
	}, [handle]);
	let from = 0;
	return (
		<ThemeCtx.Provider value={theme}>
			<AbsoluteFill style={{background: theme.bg}}>
				{scenes.map((s, i) => {
					const el = (
						<Sequence key={i} from={from} durationInFrames={s.dur} name={`${i + 1}. ${s.type}`}>
							{renderScene(s)}
						</Sequence>
					);
					from += s.dur;
					return el;
				})}
				{music && <Audio src={staticFile(music)} volume={musicVolume} />}
				{sfx.map((x, i) => (
					<Sequence key={`sfx${i}`} from={x.frame}>
						<Audio src={staticFile(x.file)} volume={x.volume ?? 0.8} />
					</Sequence>
				))}
			</AbsoluteFill>
		</ThemeCtx.Provider>
	);
};
