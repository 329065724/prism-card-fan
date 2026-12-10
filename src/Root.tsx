import React from 'react';
import {Composition} from 'remotion';
import {CardFan} from './Fan';
import {FPS, FRAMES, H, W} from './theme';

export const RemotionRoot: React.FC = () => (
	<Composition
		id="CardFan"
		component={CardFan}
		durationInFrames={FRAMES}
		fps={FPS}
		width={W}
		height={H}
	/>
);
