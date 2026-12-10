import React from 'react';
import {Avatar, Kind, Palette} from './art';
import {BRAND, BRAND_ICON, SANS} from './theme';

export type CardDef = {
	num: string;
	tag: string;
	hot: boolean;
	name: string;
	trait: string;
	palette: Palette;
	kind: Kind;
};

export const CARD_W = 156;
export const CARD_H = 350;
const ART_H = 190;

const Logo: React.FC = () => (
	<div
		style={{
			display: 'flex',
			alignItems: 'center',
			gap: 3.5,
			background: BRAND,
			borderRadius: 3.5,
			padding: '3px 6px 3px 4.5px',
		}}
	>
		<svg width="8" height="8" viewBox="0 0 10 10">
			<path d="M5 0 L10 5 L5 10 L0 5 Z" fill={BRAND_ICON} />
		</svg>
		<span
			style={{
				fontFamily: SANS,
				fontSize: 7,
				fontWeight: 700,
				letterSpacing: 0.55,
				color: '#FFFFFF',
				lineHeight: 1,
			}}
		>
			PRISM
		</span>
	</div>
);

export const CardFace: React.FC<{def: CardDef}> = ({def}) => {
	const p = def.palette;
	return (
		<div
			style={{
				position: 'absolute',
				inset: 0,
				borderRadius: 12,
				background: '#F2F5F6',
				border: '1.5px solid rgba(255,255,255,0.95)',
				overflow: 'hidden',
				boxShadow: 'inset 0 0 0 1px rgba(178,198,208,0.35)',
			}}
		>
			<div
				style={{
					position: 'absolute',
					left: 6,
					top: 6,
					width: CARD_W - 12,
					height: ART_H,
					borderRadius: 6,
					overflow: 'hidden',
				}}
			>
				<Avatar kind={def.kind} p={p} />
				<div
					style={{
						position: 'absolute',
						left: 0,
						top: 0,
						width: 96,
						height: 38,
						background: 'linear-gradient(160deg, rgba(255,255,255,0.30), rgba(255,255,255,0))',
					}}
				/>
			</div>

			<div style={{position: 'absolute', left: 12, top: 12}}>
				<Logo />
			</div>
			<div
				style={{
					position: 'absolute',
					right: 11,
					top: 11,
					background: '#101214',
					borderRadius: 3,
					padding: '3px 4.5px',
					fontFamily: SANS,
					fontSize: 7,
					fontWeight: 700,
					color: '#FFFFFF',
					lineHeight: 1,
					letterSpacing: 0.3,
				}}
			>
				{def.num}
			</div>

			<div style={{position: 'absolute', left: 11, right: 11, top: 209}}>
				<div
					style={{
						display: 'flex',
						justifyContent: 'space-between',
						fontFamily: SANS,
						fontSize: 5.2,
						fontWeight: 600,
						letterSpacing: 0.45,
						color: '#8B9298',
					}}
				>
					<span>PRISM</span>
					<span>CARD SERIES</span>
				</div>
				<div
					style={{
						marginTop: 5,
						display: 'inline-block',
						borderRadius: 2.5,
						padding: '2.5px 5px',
						fontFamily: SANS,
						fontSize: 5.4,
						fontWeight: 700,
						letterSpacing: 0.55,
						lineHeight: 1,
						background: def.hot ? BRAND : 'transparent',
						color: def.hot ? '#FFFFFF' : '#7E868D',
						border: def.hot ? '1px solid ' + BRAND : '1px solid #C6CDD2',
					}}
				>
					{def.tag}
				</div>
				<div
					style={{
						marginTop: 7,
						fontFamily: SANS,
						fontSize: 17.5,
						fontWeight: 800,
						letterSpacing: -0.3,
						lineHeight: 0.92,
						color: '#111517',
						textTransform: 'uppercase',
						whiteSpace: 'pre-line',
					}}
				>
					{def.name}
				</div>
				<div
					style={{
						marginTop: 8,
						fontFamily: SANS,
						fontSize: 5.6,
						fontWeight: 500,
						letterSpacing: 0.55,
						color: '#7B838A',
					}}
				>
					{def.trait}
				</div>
			</div>

			<div
				style={{
					position: 'absolute',
					left: 0,
					right: 0,
					bottom: 0,
					height: 11,
					background: '#DCE2E6',
					borderTop: '1px solid #CBD3D8',
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'space-between',
					padding: '0 9px',
					fontFamily: SANS,
					fontSize: 4.2,
					fontWeight: 600,
					letterSpacing: 0.7,
					color: '#8B9298',
				}}
			>
				<span>PRISM</span>
				<span>COLLECTIBLE SERIES</span>
			</div>
		</div>
	);
};

export const Card: React.FC<{
	def: CardDef;
	style: React.CSSProperties;
	layers?: number;
}> = ({def, style, layers = 7}) => (
	<div
		style={{
			position: 'absolute',
			width: CARD_W,
			height: CARD_H,
			transformStyle: 'preserve-3d',
			...style,
		}}
	>
		{Array.from({length: layers}).map((_, k) => {
			const deepest = k === layers - 1;
			return (
				<div
					key={k}
					style={{
						position: 'absolute',
						inset: 0,
						borderRadius: 12,
						background: deepest ? '#DDF3F4' : '#EDF1F3',
						border: `1px solid ${deepest ? 'rgba(110,220,225,0.7)' : 'rgba(196,210,216,0.55)'}`,
						transform: `translateY(${(k + 1) * 2.4}px) translateZ(${-(k + 1) * 2.6}px)`,
					}}
				/>
			);
		})}
		<CardFace def={def} />
	</div>
);
