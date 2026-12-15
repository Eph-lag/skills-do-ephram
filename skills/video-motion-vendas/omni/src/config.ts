import type {VideoProps} from './Video';

// =====================================================================
//  ÚNICO ARQUIVO PARA EDITAR EM CADA VÍDEO NOVO.
//  Textos, cores, ordem e duração das cenas (dur em quadros: 30 = 1 s).
//  Este é o roteiro de referência (o vídeo original, 40,2 s = 1205 quadros).
// =====================================================================

export const config: VideoProps = {
	theme: {
		primary: '#00B828', // verde Omni legível no fundo claro (neon #00FF00 some no branco)
		primaryLight: '#3BFF5C',
		navy: '#0D0D0D', // preto Omni: cenas escuras e destaques fortes
		navyDeep: '#000000',
		red: '#E01515',
		green: '#00D62E',
		ink: '#111111',
		bg: '#F4F4F4',
		bgEdge: '#D6D6D6',
	},
	music: null, // ex.: 'musica.mp3' dentro de /public
	musicVolume: 0.6,
	sfx: [], // ex.: [{file: 'whoosh.mp3', frame: 42}]
	scenes: [
		{type: 'hook', dur: 42, line1: 'Você sabe', line2: 'o que acontece'},
		{type: 'delay', dur: 18, line1: 'quando seu site', line2: 'demora'},
		{type: 'clockCounter', dur: 84, number: 8, unit: 'seg', caption: 'para carregar', badgeFrom: 70, badgeTo: 196},
		{
			type: 'loss',
			dur: 54,
			line1: 'cliente foi pro',
			line2: 'concorrente',
			losses: [
				[150, 720],
				[60, 310],
				[25, 190],
			],
			lossFormat: '-R${n}',
		},
		{type: 'meanwhile', dur: 33, line1: 'Enquanto', emoji: '👊', line2a: 'você', line2b: 'tenta...'},
		{type: 'photoCard', dur: 51, photo: 'site-antigo.png', line1: 'fazer o site', line2: '"sozinho"'},
		{type: 'search', dur: 84, text: 'Quero um site que vende sozinho'},
		{
			type: 'chat',
			dur: 60,
			dayLabel: 'HOJE',
			messages: [
				{side: 'left', text: 'Vi seu site, amei!'},
				{side: 'right', text: 'Olá! Que bom!'},
				{side: 'right', text: 'Posso ajudar?'},
				{side: 'left', text: 'Quero fechar hoje!'},
				{side: 'right', text: 'CHECKS'},
			],
		},
		{type: 'hours', dur: 90, hours: 24, hoursLabel: 'horas por dia', days: 7, daysLabel: 'dias por semana'},
		{type: 'idea', dur: 66, line1: 'Com a', line2: 'Omni Marketing', line3a: 'você', line3b: 'consegue...'},
		{type: 'buttons', dur: 108, items: ['Atrair', 'Encantar', 'Converter'], final: 'Fechar'},
		{type: 'split', dur: 42, top: 'tudo no', bottom: 'automático!'},
		{type: 'orbit', dur: 66, line1: 'Sem precisar:', line2: 'virar designer'},
		{type: 'win', dur: 90, line1: 'sem perder', line2a: 'nenhum', line2b: 'cliente!'},
		{
			type: 'statement',
			dur: 30,
			exit: true,
			lines: [{size: 64, weight: 600, segs: [{text: 'Pare de'}, {text: 'perder cliente', color: 'red'}]}],
		},
		{
			type: 'statement',
			dur: 54,
			anim: 'drop',
			zoom: true,
			lines: [
				{size: 74, weight: 600, segs: [{text: 'por causa de um'}]},
				{size: 104, weight: 900, segs: [{text: 'site amador!', color: 'navy'}]},
			],
		},
		{type: 'cta', dur: 102, label: 'Quero meu site'},
		{type: 'statement', dur: 48, exit: true, lines: [{size: 64, weight: 400, segs: [{text: 'OMNI MARKETING', title: true}]}]},
		{
			type: 'statement',
			dur: 83,
			lines: [
				{size: 60, weight: 500, segs: [{text: 'Chama no direct'}]},
				{size: 60, weight: 500, segs: [{text: 'ou link na bio.'}]},
				{size: 56, weight: 600, segs: [{text: '@the.omni.mkt', color: 'primary', italic: true}]},
			],
		},
	],
};
