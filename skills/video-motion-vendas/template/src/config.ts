import type {VideoProps} from './Video';

// =====================================================================
//  ÚNICO ARQUIVO PARA EDITAR EM CADA VÍDEO NOVO.
//  Textos, cores, ordem e duração das cenas (dur em quadros: 30 = 1 s).
//  Este é o roteiro de referência (o vídeo original, 40,2 s = 1205 quadros).
// =====================================================================

export const config: VideoProps = {
	theme: {
		primary: '#1E6FD9',
		primaryLight: '#5BB8F5',
		navy: '#0A1F5C',
		navyDeep: '#020B2E',
		red: '#E01515',
		green: '#22C55E',
		ink: '#111111',
		bg: '#F4F4F4',
		bgEdge: '#D6D6D6',
	},
	music: null, // ex.: 'musica.mp3' dentro de /public
	musicVolume: 0.6,
	sfx: [], // ex.: [{file: 'whoosh.mp3', frame: 42}]
	scenes: [
		// 0,0–1,4 s  gancho
		{type: 'hook', dur: 42, line1: 'Você sabe', line2: 'o que acontece'},
		// 1,4–2,0 s
		{type: 'delay', dur: 18, line1: 'quando você', line2: 'demora'},
		// 2,0–4,8 s  relógio + contador + notificações
		{type: 'clockCounter', dur: 84, number: 10, unit: 'mins', caption: 'para responder', badgeFrom: 70, badgeTo: 196},
		// 4,8–6,6 s  perda
		{
			type: 'loss',
			dur: 54,
			line1: 'cliente foi com',
			line2: 'concorrente',
			losses: [
				[143, 686],
				[50, 290],
				[20, 177],
			],
			lossFormat: '-{n}$',
		},
		// 6,6–7,7 s
		{type: 'meanwhile', dur: 33, line1: 'Enquanto', emoji: '👊', line2a: 'você', line2b: 'tenta...'},
		// 7,7–9,4 s  card com foto (coloque a foto em /public e escreva o nome em photo)
		{type: 'photoCard', dur: 51, photo: '', line1: 'ser o', line2: '"faz tudo"'},
		// 9,4–12,2 s  barra de busca digitando
		{type: 'search', dur: 84, text: 'Responda por mim meu nobre'},
		// 12,2–14,2 s  chat
		{
			type: 'chat',
			dur: 60,
			dayLabel: 'HOJE',
			messages: [
				{side: 'left', text: 'Oi, alguém?'},
				{side: 'right', text: 'Olá!'},
				{side: 'right', text: 'Tudo bem?'},
				{side: 'left', text: 'Quero comprar agora!'},
				{side: 'right', text: 'CHECKS'},
			],
		},
		// 14,2–17,2 s  24 horas -> 7 dias
		{type: 'hours', dur: 90, hours: 24, hoursLabel: 'horas por dia', days: 7, daysLabel: 'dias por semana'},
		// 17,2–19,4 s  lâmpada + onda
		{type: 'idea', dur: 66, line1: 'Com uma', line2: 'operação inteligente', line3a: 'você', line3b: 'consegue...'},
		// 19,4–23,0 s  botões + dinheiro
		{type: 'buttons', dur: 108, items: ['Filtrar', 'Organizar', 'Conversar'], final: 'Fechar'},
		// 23,0–24,4 s
		{type: 'split', dur: 42, top: 'auto', bottom: 'maticamente!'},
		// 24,4–26,6 s
		{type: 'orbit', dur: 66, line1: 'Sem precisar:', line2: 'contratar equipe'},
		// 26,6–29,6 s
		{type: 'win', dur: 90, line1: 'sem perder', line2a: 'nenhuma', line2b: 'venda!'},
		// 29,6–30,6 s
		{
			type: 'statement',
			dur: 30,
			exit: true,
			lines: [{size: 64, weight: 600, segs: [{text: 'Pare de'}, {text: 'perder dinheiro', color: 'red'}]}],
		},
		// 30,6–32,4 s
		{
			type: 'statement',
			dur: 54,
			anim: 'drop',
			zoom: true,
			lines: [
				{size: 74, weight: 600, segs: [{text: 'por demora no'}]},
				{size: 104, weight: 900, segs: [{text: 'atendimento!', color: 'navy'}]},
			],
		},
		// 32,4–35,8 s  CTA
		{type: 'cta', dur: 102, label: 'Saiba mais'},
		// 35,8–37,4 s  assinatura
		{type: 'statement', dur: 48, exit: true, lines: [{size: 72, weight: 500, segs: [{text: 'natan.works'}]}]},
		// 37,4–40,2 s  final
		{
			type: 'statement',
			dur: 83,
			lines: [
				{size: 60, weight: 500, segs: [{text: 'Link na bio'}]},
				{size: 60, weight: 500, segs: [{text: 'para orçamentos.'}]},
				{size: 56, weight: 600, segs: [{text: 'Link in bio for quotes.', color: 'primary', italic: true}]},
			],
		},
	],
};
