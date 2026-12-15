import React from 'react';
import {Composition} from 'remotion';
import {MotionVideo, totalFrames} from './Video';
import {config} from './config';
import {FPS, H, W} from './lib/theme';

export const RemotionRoot: React.FC = () => (
	<Composition
		id="MotionVendas"
		component={MotionVideo}
		durationInFrames={totalFrames(config.scenes)}
		fps={FPS}
		width={W}
		height={H}
		defaultProps={config}
	/>
);
