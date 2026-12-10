import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {CARDS} from './data';
import {Card, CARD_H, CARD_W} from './card';
import {FontGate} from './fonts';
import {easeInOut, FPS, lerp} from './theme';

type Params = {
	t: number;
	S: number;
	L: number;
	phi: number;
	cx: number;
	cy: number;
	rz: number;
	rx: number;
	fan: number;
	sag: number;
	k: number;
};

const KEY: Params[] = [
	{t: 0, S: 1.16, L: 12, phi: 20, cx: 250, cy: 240, rz: 30, rx: 5, fan: 0.8, sag: 0.3, k: 0.1},
	{t: 8, S: 1.1, L: 22, phi: 21, cx: 280, cy: 255, rz: 27, rx: 6, fan: 0.3, sag: 0.5, k: 0.12},
	{t: 15, S: 1.2, L: 92, phi: 21, cx: 395, cy: 255, rz: -8, rx: 10, fan: -0.8, sag: 4.5, k: 0.25},
	{t: 24, S: 1.24, L: 108, phi: 20.5, cx: 590, cy: 330, rz: -8, rx: 12, fan: -0.7, sag: 4.0, k: 0.16},
	{t: 36, S: 1.26, L: 110, phi: 20.7, cx: 613, cy: 347, rz: -8, rx: 12, fan: -0.6, sag: 3.2, k: 0.12},
	{t: 60, S: 1.28, L: 108, phi: 18.5, cx: 598, cy: 344, rz: -7, rx: 15, fan: -0.5, sag: 4.0, k: 0.1},
	{t: 90, S: 1.3, L: 108, phi: 17.5, cx: 579, cy: 333, rz: -6, rx: 18, fan: -0.4, sag: 3.8, k: 0.09},
	{t: 105, S: 1.32, L: 102, phi: 8, cx: 590, cy: 340, rz: -4, rx: 21, fan: -0.2, sag: 2.8, k: 0.08},
	{t: 120, S: 1.34, L: 88, phi: 4, cx: 572, cy: 366, rz: 0, rx: 24, fan: 0, sag: 1.4, k: 0.08},
	{t: 135, S: 1.33, L: 86, phi: -18, cx: 545, cy: 380, rz: -3, rx: 32, fan: 0, sag: 2.4, k: 0.09},
	{t: 165, S: 1.35, L: 84, phi: -28, cx: 495, cy: 430, rz: -6, rx: 42, fan: 0, sag: 2.6, k: 0.09},
	{t: 200, S: 1.38, L: 86, phi: -33, cx: 480, cy: 480, rz: -8, rx: 50, fan: 0, sag: 2.6, k: 0.08},
	{t: 231, S: 1.4, L: 88, phi: -36, cx: 472, cy: 505, rz: -9, rx: 54, fan: 0, sag: 2.6, k: 0.07},
];

const interp = (f: number): Params => {
	if (f <= KEY[0].t) return KEY[0];
	const last = KEY[KEY.length - 1];
	if (f >= last.t) return last;
	let a = KEY[0];
	let b = KEY[1];
	for (let i = 0; i < KEY.length - 1; i++) {
		if (f >= KEY[i].t && f <= KEY[i + 1].t) {
			a = KEY[i];
			b = KEY[i + 1];
			break;
		}
	}
	const t = easeInOut((f - a.t) / (b.t - a.t));
	const mix = (k: keyof Params) => lerp(a[k], b[k], t);
	return {
		t: f,
		S: mix('S'),
		L: mix('L'),
		phi: mix('phi'),
		cx: mix('cx'),
		cy: mix('cy'),
		rz: mix('rz'),
		rx: mix('rx'),
		fan: mix('fan'),
		sag: mix('sag'),
		k: mix('k'),
	};
};

const N = CARDS.length;

export const CardFan: React.FC = () => {
	const f = useCurrentFrame();
	void FPS;
	const p = interp(f);
	const phi = (p.phi * Math.PI) / 180;

	return (
		<AbsoluteFill style={{background: '#050505'}}>
			<FontGate>
				<div
					style={{
						position: 'absolute',
						inset: 0,
						perspective: '1100px',
						perspectiveOrigin: '50% 42%',
					}}
				>
					<div style={{position: 'absolute', inset: 0}}>
						{CARDS.map((def, i) => {
							const o = i - (N - 1) / 2;
							const x = p.cx + o * p.L * Math.cos(phi);
							const y = p.cy + o * p.L * Math.sin(phi) + p.sag * Math.pow(Math.abs(o), 1.75);
							const s = p.S * (1 + (p.k * o) / 6.5);
							const rz = p.rz + o * p.fan;
							return (
								<Card
									key={i}
									def={def}
									style={{
										left: x,
										top: y,
										zIndex: i,
										transform: `translate(-50%, -50%) rotateZ(${rz}deg) rotateX(${p.rx}deg) scale(${s})`,
										transformOrigin: '50% 50%',
									}}
								/>
							);
						})}
					</div>
				</div>
				<div
					style={{
						position: 'absolute',
						inset: 0,
						pointerEvents: 'none',
						background:
							'radial-gradient(90% 90% at 50% 46%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)',
					}}
				/>
				<div
					style={{
						position: 'absolute',
						left: '50%',
						top: '52%',
						width: 1400,
						height: 900,
						transform: 'translate(-50%,-50%)',
						pointerEvents: 'none',
						background: 'radial-gradient(50% 50% at 50% 50%, rgba(120,215,225,0.06) 0%, rgba(0,0,0,0) 62%)',
					}}
				/>
			</FontGate>
		</AbsoluteFill>
	);
};
