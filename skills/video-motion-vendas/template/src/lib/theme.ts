import {staticFile} from 'remotion';

// Fonte do estilo: Inter Tight (sans grotesca pesada, tracking apertado).
// Os arquivos ficam em /public/fonts, então funciona sem internet.
// fontsReady resolve quando as fontes carregam (ou depois de 8 s, por segurança).
// O <MotionVideo> segura o render (delayRender) até fontsReady resolver.
const FAMILY = 'Inter Tight';
const WEIGHTS = ['500', '600', '700', '800', '900'];
const STYLES = ['normal', 'italic'];

const loadFaces = (): Promise<void> => {
	if (typeof document === 'undefined') return Promise.resolve();
	if (!document.getElementById('inter-tight-faces')) {
		const style = document.createElement('style');
		style.id = 'inter-tight-faces';
		style.textContent = WEIGHTS.flatMap((weight) =>
			STYLES.map(
				(st) =>
					`@font-face{font-family:"${FAMILY}";font-style:${st};font-weight:${weight};font-display:block;src:url("${staticFile(`fonts/inter-tight-latin-${weight}-${st}.woff2`)}") format("woff2");}`,
			),
		).join('\n');
		document.head.appendChild(style);
	}
	const all = Promise.all(
		WEIGHTS.flatMap((weight) => STYLES.map((st) => document.fonts.load(`${st} ${weight} 40px "${FAMILY}"`))),
	).then(() => undefined);
	const cap = new Promise<void>((resolve) => setTimeout(resolve, 8000));
	return Promise.race([all, cap]).catch(() => undefined);
};

export const fontsReady: Promise<void> = loadFaces();

export const FONT = `"${FAMILY}", "Inter", "Helvetica Neue", Arial, sans-serif`;

export type Theme = {
	primary: string; // azul principal (números, destaques, botões)
	primaryLight: string; // azul claro (botões da cena escura)
	navy: string; // azul-marinho (fundo escuro e texto forte)
	navyDeep: string;
	red: string; // alerta / perda
	green: string; // dinheiro / sucesso
	ink: string; // texto de apoio
	bg: string; // fundo claro (centro)
	bgEdge: string; // fundo claro (bordas / vinheta)
};

export const W = 1080;
export const H = 1920;
export const FPS = 30;

// Tracking apertado e sombra macia: aplicar em todo texto.
export const TEXT_BASE = {
	fontFamily: FONT,
	letterSpacing: '-0.035em',
	lineHeight: 1,
	whiteSpace: 'nowrap' as const,
};

export const softShadow = '0 18px 40px rgba(0,0,0,0.18), 0 4px 10px rgba(0,0,0,0.10)';
export const textShadow = '0 10px 24px rgba(0,0,0,0.16)';
/** Sombra "3D" em camadas para números gigantes. */
export const extrude = (color: string) =>
	`1px 1px 0 ${color}, 2px 2px 0 ${color}, 3px 3px 0 ${color}, 4px 4px 0 ${color}, 5px 5px 0 ${color}, 6px 6px 0 ${color}, 0 26px 40px rgba(0,0,0,0.28)`;
