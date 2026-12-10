import React from 'react';

export type Palette = {
	bg: string;
	skin: string;
	light: string;
	dark: string;
	accent: string;
};

export type Kind =
	| 'human'
	| 'robotY'
	| 'robotB'
	| 'bear'
	| 'penguin'
	| 'knight'
	| 'cat'
	| 'frog'
	| 'skull'
	| 'cyclops'
	| 'bunny'
	| 'astro'
	| 'fox'
	| 'dog';

const Shoulders: React.FC<{p: Palette}> = ({p}) => (
	<path d="M14 128 C20 104 46 94 80 94 C114 94 140 104 146 128 Z" fill={p.dark} />
);

const Shards: React.FC<{p: Palette}> = ({p}) => (
	<>
		<circle cx="80" cy="70" r="48" fill={p.light} opacity="0.22" />
		<polygon points="0,0 38,0 12,46 0,64" fill={p.light} opacity="0.28" />
		<polygon points="160,0 160,40 122,18 96,0" fill={p.light} opacity="0.2" />
		<polygon points="160,128 128,128 160,90" fill={p.dark} opacity="0.22" />
		<polygon points="20,128 0,128 0,96" fill={p.dark} opacity="0.18" />
	</>
);

const Eyes: React.FC<{p: Palette; x1: number; x2: number; y: number; r?: number}> = ({
	p,
	x1,
	x2,
	y,
	r = 3.4,
}) => (
	<>
		<circle cx={x1} cy={y} r={r} fill={p.dark} />
		<circle cx={x2} cy={y} r={r} fill={p.dark} />
	</>
);

const Human: React.FC<{p: Palette}> = ({p}) => (
	<>
		<Shoulders p={p} />
		<rect x="52" y="34" width="56" height="50" rx="14" fill={p.skin} />
		<rect x="52" y="62" width="6" height="13" rx="3" fill={p.skin} />
		<rect x="102" y="62" width="6" height="13" rx="3" fill={p.skin} />
		<rect x="58" y="52" width="44" height="11" rx="2" fill="#1C1E22" />
		<rect x="61" y="54" width="11" height="3" rx="1.5" fill="#75838D" opacity="0.55" />
		<rect x="84" y="54" width="11" height="3" rx="1.5" fill="#75838D" opacity="0.55" />
		<rect x="71" y="76" width="18" height="5" rx="2.5" fill={p.light} />
		<rect x="48" y="34" width="64" height="10" rx="5" fill={p.accent} />
		<path d="M50 36 C52 14 70 6 80 6 C92 6 108 14 110 36 Z" fill={p.accent} />
		<path d="M50 36 L110 36 L108 28 L52 28 Z" fill="#FFFFFF" opacity="0.12" />
	</>
);

const RobotY: React.FC<{p: Palette}> = ({p}) => (
	<>
		<Shoulders p={p} />
		<rect x="68" y="78" width="24" height="18" rx="4" fill={p.dark} />
		<rect x="50" y="24" width="60" height="58" rx="10" fill={p.skin} />
		<rect x="44" y="46" width="8" height="16" rx="3" fill={p.dark} />
		<rect x="108" y="46" width="8" height="16" rx="3" fill={p.dark} />
		<rect x="57" y="42" width="46" height="17" rx="3.5" fill="#1B1D22" />
		<circle cx="68" cy="50" r="3.2" fill={p.light} />
		<circle cx="92" cy="50" r="3.2" fill={p.light} />
		<rect x="64" y="66" width="32" height="8" rx="2" fill={p.dark} />
		<rect x="68" y="68" width="3" height="4" fill={p.light} opacity="0.65" />
		<rect x="76" y="68" width="3" height="4" fill={p.light} opacity="0.65" />
		<rect x="84" y="68" width="3" height="4" fill={p.light} opacity="0.65" />
		<rect x="92" y="68" width="3" height="4" fill={p.light} opacity="0.65" />
		<rect x="79" y="12" width="2" height="14" fill={p.dark} />
		<circle cx="80" cy="10" r="4" fill={p.accent} />
	</>
);

const RobotB: React.FC<{p: Palette}> = ({p}) => (
	<>
		<Shoulders p={p} />
		<rect x="70" y="80" width="20" height="16" rx="3" fill={p.dark} />
		<rect x="48" y="26" width="64" height="56" rx="12" fill={p.skin} />
		<rect x="42" y="42" width="8" height="20" rx="4" fill={p.light} />
		<rect x="110" y="42" width="8" height="20" rx="4" fill={p.light} />
		<path d="M56 40 H104 V58 H56 Z" fill="#1A2233" />
		<rect x="62" y="45" width="36" height="8" rx="4" fill={p.accent} opacity="0.9" />
		<circle cx="80" cy="49" r="2.6" fill="#FFFFFF" opacity="0.85" />
		<rect x="72" y="66" width="16" height="4" rx="2" fill={p.dark} opacity="0.7" />
	</>
);

const Bear: React.FC<{p: Palette}> = ({p}) => (
	<>
		<Shoulders p={p} />
		<circle cx="48" cy="34" r="12" fill={p.skin} />
		<circle cx="48" cy="34" r="6" fill={p.accent} opacity="0.7" />
		<circle cx="112" cy="34" r="12" fill={p.skin} />
		<circle cx="112" cy="34" r="6" fill={p.accent} opacity="0.7" />
		<circle cx="80" cy="58" r="32" fill={p.skin} />
		<ellipse cx="80" cy="70" rx="17" ry="13" fill={p.light} />
		<ellipse cx="80" cy="63" rx="5" ry="3.5" fill={p.dark} />
		<circle cx="68" cy="50" r="3.6" fill={p.dark} />
		<circle cx="92" cy="50" r="3.6" fill={p.dark} />
		<path d="M72 77 Q80 82 88 77" stroke={p.dark} strokeWidth="1.6" fill="none" strokeLinecap="round" />
	</>
);

const Penguin: React.FC<{p: Palette}> = ({p}) => (
	<>
		<Shoulders p={p} />
		<ellipse cx="80" cy="86" rx="36" ry="42" fill={p.skin} />
		<ellipse cx="80" cy="92" rx="24" ry="30" fill={p.light} />
		<ellipse cx="80" cy="56" rx="24" ry="27" fill={p.light} />
		<circle cx="71" cy="52" r="3" fill={p.dark} />
		<circle cx="89" cy="52" r="3" fill={p.dark} />
		<polygon points="74,62 86,62 80,72" fill={p.accent} />
		<path d="M56 88 C48 96 44 108 46 118" stroke={p.light} strokeWidth="2" fill="none" opacity="0.5" />
	</>
);

const Knight: React.FC<{p: Palette}> = ({p}) => (
	<>
		<Shoulders p={p} />
		<path d="M54 118 L60 84 L100 84 L106 118 Z" fill={p.dark} />
		<path d="M56 84 L64 70 L96 70 L104 84 Z" fill={p.skin} />
		<path d="M52 46 C52 22 108 22 108 46 L108 64 C108 78 52 78 52 64 Z" fill={p.skin} />
		<rect x="58" y="48" width="44" height="8" rx="2" fill={p.dark} />
		<rect x="58" y="60" width="44" height="5" rx="2" fill={p.dark} opacity="0.65" />
		<path d="M62 24 L80 8 L98 24 L90 28 L80 18 L70 28 Z" fill={p.accent} />
		<path d="M54 44 L108 44" stroke={p.light} strokeWidth="2" opacity="0.6" />
	</>
);

const Cat: React.FC<{p: Palette}> = ({p}) => (
	<>
		<Shoulders p={p} />
		<polygon points="52,34 58,8 74,26" fill={p.skin} />
		<polygon points="57,30 60,16 68,26" fill={p.accent} opacity="0.75" />
		<polygon points="108,34 102,8 86,26" fill={p.skin} />
		<polygon points="103,30 100,16 92,26" fill={p.accent} opacity="0.75" />
		<circle cx="80" cy="52" r="30" fill={p.skin} />
		<circle cx="69" cy="48" r="4.4" fill={p.light} />
		<circle cx="69" cy="48" r="2" fill={p.dark} />
		<circle cx="91" cy="48" r="4.4" fill={p.light} />
		<circle cx="91" cy="48" r="2" fill={p.dark} />
		<path d="M76 62 L80 58 L84 62 L80 65 Z" fill={p.accent} />
		<path d="M80 65 Q80 72 76 72" stroke={p.dark} strokeWidth="1.2" fill="none" />
		<path d="M80 65 Q80 72 84 72" stroke={p.dark} strokeWidth="1.2" fill="none" />
		<path d="M52 58 L64 60 M52 64 L64 64" stroke={p.light} strokeWidth="1" opacity="0.7" />
		<path d="M108 58 L96 60 M108 64 L96 64" stroke={p.light} strokeWidth="1" opacity="0.7" />
	</>
);

const Frog: React.FC<{p: Palette}> = ({p}) => (
	<>
		<Shoulders p={p} />
		<circle cx="58" cy="36" r="15" fill={p.skin} />
		<circle cx="102" cy="36" r="15" fill={p.skin} />
		<circle cx="58" cy="34" r="9" fill={p.light} />
		<circle cx="102" cy="34" r="9" fill={p.light} />
		<circle cx="58" cy="35" r="4.4" fill={p.dark} />
		<circle cx="102" cy="35" r="4.4" fill={p.dark} />
		<path d="M44 66 C44 40 116 40 116 66 C116 92 44 92 44 66 Z" fill={p.skin} />
		<path d="M60 74 Q80 84 100 74" stroke={p.dark} strokeWidth="2" fill="none" strokeLinecap="round" />
		<circle cx="66" cy="64" r="1.6" fill={p.dark} opacity="0.6" />
		<circle cx="94" cy="64" r="1.6" fill={p.dark} opacity="0.6" />
		<circle cx="72" cy="56" r="4" fill={p.light} opacity="0.35" />
	</>
);

const Skull: React.FC<{p: Palette}> = ({p}) => (
	<>
		<Shoulders p={p} />
		<path d="M50 58 C50 28 110 28 110 58 C110 76 104 82 98 86 L98 100 L62 100 L62 86 C56 82 50 76 50 58 Z" fill={p.skin} />
		<circle cx="68" cy="54" r="8" fill={p.dark} />
		<circle cx="92" cy="54" r="8" fill={p.dark} />
		<polygon points="80,60 76,70 84,70" fill={p.dark} />
		<rect x="66" y="84" width="28" height="12" rx="2" fill={p.light} />
		<path d="M72 84 V96 M80 84 V96 M88 84 V96" stroke={p.dark} strokeWidth="1.2" opacity="0.55" />
		<path d="M100 40 L106 46" stroke={p.dark} strokeWidth="1.4" opacity="0.5" />
	</>
);

const Cyclops: React.FC<{p: Palette}> = ({p}) => (
	<>
		<Shoulders p={p} />
		<circle cx="80" cy="56" r="34" fill={p.skin} />
		<ellipse cx="80" cy="52" rx="18" ry="14" fill={p.light} />
		<circle cx="80" cy="52" r="7" fill={p.dark} />
		<circle cx="77" cy="49" r="2" fill="#FFFFFF" opacity="0.8" />
		<rect x="60" y="34" width="40" height="5" rx="2.5" fill={p.dark} />
		<path d="M68 78 Q80 84 92 78" stroke={p.dark} strokeWidth="2" fill="none" strokeLinecap="round" />
	</>
);

const Bunny: React.FC<{p: Palette}> = ({p}) => (
	<>
		<Shoulders p={p} />
		<ellipse cx="64" cy="26" rx="9" ry="22" fill={p.skin} transform="rotate(-12 64 26)" />
		<ellipse cx="64" cy="26" rx="4" ry="14" fill={p.accent} opacity="0.55" transform="rotate(-12 64 26)" />
		<ellipse cx="96" cy="26" rx="9" ry="22" fill={p.skin} transform="rotate(12 96 26)" />
		<ellipse cx="96" cy="26" rx="4" ry="14" fill={p.accent} opacity="0.55" transform="rotate(12 96 26)" />
		<circle cx="80" cy="62" r="28" fill={p.skin} />
		<ellipse cx="80" cy="70" rx="14" ry="10" fill={p.light} />
		<circle cx="70" cy="56" r="3.4" fill={p.dark} />
		<circle cx="90" cy="56" r="3.4" fill={p.dark} />
		<path d="M76 66 L80 62 L84 66 L80 69 Z" fill={p.accent} />
		<rect x="74" y="76" width="5" height="7" rx="1" fill={p.light} />
		<rect x="81" y="76" width="5" height="7" rx="1" fill={p.light} />
	</>
);

const Astro: React.FC<{p: Palette}> = ({p}) => (
	<>
		<Shoulders p={p} />
		<circle cx="30" cy="26" r="1.6" fill={p.light} opacity="0.8" />
		<circle cx="128" cy="40" r="1.2" fill={p.light} opacity="0.7" />
		<circle cx="118" cy="16" r="1.8" fill={p.light} opacity="0.6" />
		<circle cx="80" cy="56" r="33" fill={p.skin} />
		<ellipse cx="80" cy="54" rx="23" ry="19" fill={p.dark} />
		<ellipse cx="73" cy="48" rx="7" ry="5" fill="#FFFFFF" opacity="0.22" transform="rotate(-20 73 48)" />
		<rect x="68" y="86" width="24" height="6" rx="3" fill={p.dark} opacity="0.5" />
		<circle cx="80" cy="22" r="3" fill={p.accent} />
	</>
);

const Fox: React.FC<{p: Palette}> = ({p}) => (
	<>
		<Shoulders p={p} />
		<polygon points="44,48 50,10 72,32" fill={p.skin} />
		<polygon points="48,40 52,18 64,32" fill={p.dark} opacity="0.55" />
		<polygon points="116,48 110,10 88,32" fill={p.skin} />
		<polygon points="112,40 108,18 96,32" fill={p.dark} opacity="0.55" />
		<path d="M48 54 C48 34 112 34 112 54 C112 74 96 82 80 82 C64 82 48 74 48 54 Z" fill={p.skin} />
		<path d="M62 66 C68 78 92 78 98 66 C92 80 68 80 62 66 Z" fill={p.light} />
		<circle cx="68" cy="54" r="3.2" fill={p.light} />
		<circle cx="92" cy="54" r="3.2" fill={p.light} />
		<circle cx="68" cy="54" r="1.6" fill={p.dark} />
		<circle cx="92" cy="54" r="1.6" fill={p.dark} />
		<path d="M76 70 L80 66 L84 70 L80 73 Z" fill={p.dark} />
	</>
);

const Dog: React.FC<{p: Palette}> = ({p}) => (
	<>
		<Shoulders p={p} />
		<ellipse cx="50" cy="52" rx="12" ry="22" fill={p.dark} transform="rotate(14 50 52)" />
		<ellipse cx="110" cy="52" rx="12" ry="22" fill={p.dark} transform="rotate(-14 110 52)" />
		<circle cx="80" cy="58" r="30" fill={p.skin} />
		<ellipse cx="80" cy="72" rx="16" ry="12" fill={p.light} />
		<ellipse cx="80" cy="65" rx="5" ry="3.6" fill={p.dark} />
		<circle cx="69" cy="52" r="3.4" fill={p.dark} />
		<circle cx="91" cy="52" r="3.4" fill={p.dark} />
		<path d="M74 80 Q80 88 86 80" stroke={p.dark} strokeWidth="1.6" fill="none" strokeLinecap="round" />
		<path d="M78 82 Q80 90 82 82" fill={p.accent} opacity="0.9" />
	</>
);

const PARTS: Record<Kind, React.FC<{p: Palette}>> = {
	human: Human,
	robotY: RobotY,
	robotB: RobotB,
	bear: Bear,
	penguin: Penguin,
	knight: Knight,
	cat: Cat,
	frog: Frog,
	skull: Skull,
	cyclops: Cyclops,
	bunny: Bunny,
	astro: Astro,
	fox: Fox,
	dog: Dog,
};

export const Avatar: React.FC<{kind: Kind; p: Palette}> = ({kind, p}) => {
	const Part = PARTS[kind];
	return (
		<svg width="100%" height="100%" viewBox="0 0 160 190" preserveAspectRatio="xMidYMid slice">
			<rect width="160" height="190" fill={p.bg} />
			<g transform="translate(80,150) scale(1.28) translate(-80,-150)">
				<circle cx="82" cy="96" r="64" fill={p.light} opacity="0.16" />
				<g transform="translate(0,54)">
					<Shards p={p} />
					<Part p={p} />
				</g>
			</g>
		</svg>
	);
};
