// Tipos de cena disponíveis. Cada roteiro é uma lista dessas cenas (config.ts).
// `dur` = duração em quadros (30 quadros = 1 segundo).

export type ColorKey = 'primary' | 'navy' | 'red' | 'green' | 'ink' | 'white';

export type StatementSeg = {text: string; color?: ColorKey | string; italic?: boolean; weight?: number; title?: boolean};
export type StatementLine = {segs: StatementSeg[]; size: number; weight?: number};

export type SceneSpec =
	| {type: 'hook'; dur: number; line1: string; line2: string}
	| {type: 'delay'; dur: number; line1: string; line2: string}
	| {
			type: 'clockCounter';
			dur: number;
			number: number;
			unit: string;
			caption: string;
			badgeFrom: number;
			badgeTo: number;
	  }
	| {
			type: 'loss';
			dur: number;
			line1: string;
			line2: string;
			/** contadores de prejuízo: [de, até] */
			losses: [number, number][];
			/** formato do contador, {n} vira o número. Ex.: "-{n}$" ou "-R${n}" */
			lossFormat: string;
	  }
	| {type: 'meanwhile'; dur: number; line1: string; emoji: string; line2a: string; line2b: string}
	| {
			type: 'photoCard';
			dur: number;
			/** nome do arquivo dentro de /public (ex.: "foto.jpg"). Vazio = placeholder. */
			photo?: string;
			line1: string;
			line2: string;
	  }
	| {type: 'search'; dur: number; text: string}
	| {
			type: 'chat';
			dur: number;
			/** text "CHECKS" vira o balão com ✅✅✅ */
			messages: {side: 'left' | 'right'; text: string}[];
			dayLabel: string;
	  }
	| {type: 'hours'; dur: number; hours: number; hoursLabel: string; days: number; daysLabel: string}
	| {type: 'idea'; dur: number; line1: string; line2: string; line3a: string; line3b: string}
	| {type: 'buttons'; dur: number; items: string[]; final: string}
	| {type: 'split'; dur: number; top: string; bottom: string}
	| {type: 'orbit'; dur: number; line1: string; line2: string}
	| {type: 'win'; dur: number; line1: string; line2a: string; line2b: string}
	| {
			type: 'statement';
			dur: number;
			lines: StatementLine[];
			/** "words": trechos entram um a um. "drop": tudo cai de cima com blur. */
			anim?: 'words' | 'drop';
			/** some com blur no fim da cena */
			exit?: boolean;
			zoom?: boolean;
	  }
	| {type: 'cta'; dur: number; label: string};
