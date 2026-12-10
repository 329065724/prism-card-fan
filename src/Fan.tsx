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
	{t: 0, S: 0.95, L: 12, phi: 25, cx: 295, cy: 140, rz: 25, rx: 46, fan: 0.4, sag: 0.4, k: 0.12},
	{t: 8, S: 1.2, L: 18, phi: 26, cx: 330, cy: 168, rz: 12, rx: 55, fan: 0.35, sag: 0.6, k: 0.15},
	{t: 16, S: 0.92, L: 40, phi: 25, cx: 460, cy: 165, rz: -14, rx: 58, fan: 0.28, sag: 1.3, k: 0.18},
	{t: 24, S: 1.5, L: 92, phi: 24, cx: 640, cy: 310, rz: -10, rx: 50, fan: 0.12, sag: 1.8, k: 0.15},
	{t: 31, S: 1.57, L: 109, phi: 25, cx: 661, cy: 313, rz: -9, rx: 52, fan: 0.1, sag: 2.35, k: 0.12},
	{t: 46, S: 1.57, L: 113, phi: 25.3, cx: 668, cy: 309, rz: -8.5, rx: 55, fan: 0.1, sag: 2.48, k: 0.11},
	{t: 61, S: 1.57, L: 113, phi: 25.2, cx: 675, cy: 309, rz: -8, rx: 57, fan: 0.1, sag: 2.52, k: 0.1},
	{t: 91, S: 1.57, L: 113, phi: 24.7, cx: 654, cy: 299, rz: -8, rx: 58, fan: 0.1, sag: 2.51, k: 0.09},
	{t: 106, S: 1.55, L: 113, phi: 25.3, cx: 648, cy: 294, rz: -8, rx: 59, fan: 0.1, sag: 2.53, k: 0.09},
	{t: 121, S: 1.4, L: 84, phi: -1.2, cx: 594, cy: 278, rz: -9, rx: 60, fan: 0.1, sag: 1.24, k: 0.09},
	{t: 136, S: 1.25, L: 81, phi: -44.8, cx: 541, cy: 289, rz: -11, rx: 61, fan: 0.1, sag: 0.12, k: 0.08},
	{t: 151, S: 1.17, L: 86.5, phi: -47.5, cx: 492, cy: 335, rz: -12, rx: 61, fan: 0.1, sag: 0.05, k: 0.08},
	{t: 166, S: 1.18, L: 87, phi: -47.9, cx: 480, cy: 339, rz: -12, rx: 61, fan: 0.1, sag: 0.02, k: 0.08},
	{t: 196, S: 1.2, L: 86.5, phi: -46.8, cx: 462, cy: 355, rz: -12, rx: 62, fan: 0.1, sag: 0.03, k: 0.075},
	{t: 226, S: 1.2, L: 86.5, phi: -46.6, cx: 452, cy: 366, rz: -12, rx: 62, fan: 0.1, sag: 0.02, k: 0.07},
	{t: 231, S: 1.2, L: 86.5, phi: -46.6, cx: 452, cy: 366, rz: -12, rx: 62, fan: 0.1, sag: 0.02, k: 0.07},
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
						perspective: '3200px',
						perspectiveOrigin: '50% 42%',
					}}
				>
					<div style={{position: 'absolute', inset: 0}}>
						{CARDS.map((def, i) => {
							const o = i - (N - 1) / 2;
							const x = p.cx + o * p.L * Math.cos(phi);
							const y = p.cy + o * p.L * Math.sin(phi) + p.sag * o * o;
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
