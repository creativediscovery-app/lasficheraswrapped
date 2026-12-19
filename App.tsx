import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Cake,
  ChefHat,
  CreditCard,
  Eye,
  Flame,
  Heart,
  Laugh,
  Megaphone,
  MessageCircle,
  MoonStar,
  Quote,
  RotateCcw,
  Sun,
  Trophy,
  Users,
  UtensilsCrossed,
} from 'lucide-react';

type Screen = {
  kicker: string;
  title: string;
  text: string;
  bg: string;
  fg: string;
  accent: string;
  chipBg: string;
  chipFg: string;
};

const screens: Screen[] = [
  {
    kicker: 'Las Ficheras Wrapped 2026',
    title: 'O teu ano em tacos, noites e grupos.',
    text: 'Os melhores momentos dos reels deste ano, um a um. Carrega em seguinte e revive tudo.',
    bg: 'var(--red)',
    fg: 'var(--cream)',
    accent: 'var(--yellow)',
    chipBg: 'var(--cream)',
    chipFg: 'var(--red-deep)',
  },
  {
    kicker: 'Maio · Last Night',
    title: 'A noite mais louca',
    text: 'Festa, dança, ponchos e sombreros. A noite em que ninguém queria ir para casa.',
    bg: 'var(--green-deep)',
    fg: 'var(--cream)',
    accent: 'var(--yellow)',
    chipBg: 'var(--yellow)',
    chipFg: 'var(--ink)',
  },
  {
    kicker: 'Agosto',
    title: 'O momento mais engraçado',
    text: 'A funcionária que não queria entregar o prato ao cliente. Ainda estamos a rir.',
    bg: 'var(--yellow)',
    fg: 'var(--ink)',
    accent: 'var(--red)',
    chipBg: 'var(--ink)',
    chipFg: 'var(--yellow)',
  },
  {
    kicker: 'Julho',
    title: 'O prato estrela',
    text: 'Tacos, chama na cozinha e aquele cheese pull que parou o feed.',
    bg: 'var(--orange)',
    fg: 'var(--ink)',
    accent: 'var(--red-deep)',
    chipBg: 'var(--red-deep)',
    chipFg: 'var(--cream)',
  },
  {
    kicker: 'Abril',
    title: 'A pergunta do ano',
    text: 'Quem paga a conta? Quando todos querem pagar ao mesmo tempo, ninguém ganha.',
    bg: 'var(--cream)',
    fg: 'var(--ink)',
    accent: 'var(--green)',
    chipBg: 'var(--green)',
    chipFg: 'var(--cream)',
  },
  {
    kicker: 'Abril',
    title: 'Melhor em grupo',
    text: 'Aniversário com bolo e palmas na sala inteira. É assim que se celebra à mesa.',
    bg: 'var(--green)',
    fg: 'var(--cream)',
    accent: 'var(--orange)',
    chipBg: 'var(--orange)',
    chipFg: 'var(--ink)',
  },
  {
    kicker: 'Agosto',
    title: 'Making vs. Made',
    text: 'A cozinha e o bar a preparar, os clientes a provar. Dos bastidores ao primeiro garfo.',
    bg: 'var(--red-deep)',
    fg: 'var(--cream)',
    accent: 'var(--orange)',
    chipBg: 'var(--cream)',
    chipFg: 'var(--red-deep)',
  },
  {
    kicker: 'Julho',
    title: 'A terapia do ano',
    text: 'Há terapias e há comer tacos ao sol. Nós sabemos qual escolhemos.',
    bg: 'var(--yellow)',
    fg: 'var(--ink)',
    accent: 'var(--green)',
    chipBg: 'var(--green)',
    chipFg: 'var(--cream)',
  },
  {
    kicker: 'Julho',
    title: 'A frase do ano',
    text: '“Sabores que juntam todos à mesa.” Com a mesa cheia, como deve ser.',
    bg: 'var(--green-deep)',
    fg: 'var(--cream)',
    accent: 'var(--orange)',
    chipBg: 'var(--orange)',
    chipFg: 'var(--ink)',
  },
  {
    kicker: 'Recorde do ano',
    title: 'Este foi o post com mais comentários',
    text: 'Procurámos criadores de conteúdo que amam tacos, mezcal e noite — e a chamada para comentar resultou.',
    bg: 'var(--ink)',
    fg: 'var(--cream)',
    accent: 'var(--yellow)',
    chipBg: 'var(--yellow)',
    chipFg: 'var(--ink)',
  },
  {
    kicker: 'Obrigado, @lisbonbites',
    title: 'Criador de conteúdo com mais comentários e views',
    text: 'A provar vários pratos e cocktails no Las Ficheras. Obrigado por ajudares a espalhar o sabor, a energia e as noites do Las Ficheras. A tua mesa está sempre posta.',
    bg: 'var(--yellow)',
    fg: 'var(--ink)',
    accent: 'var(--red)',
    chipBg: 'var(--ink)',
    chipFg: 'var(--yellow)',
  },
  {
    kicker: 'Bebidas quentes de inverno',
    title: 'Este foi o post com mais views',
    text: 'As bebidas quentes de inverno, com o Hot Rum Punch flamejado, aqueceram o feed.',
    bg: 'var(--orange)',
    fg: 'var(--ink)',
    accent: 'var(--red-deep)',
    chipBg: 'var(--red-deep)',
    chipFg: 'var(--cream)',
  },
  {
    kicker: 'Las Ficheras Wrapped 2026',
    title: '2027 começa à mesa.',
    text: 'Marca o teu grupo e reserva o próximo jantar.',
    bg: 'var(--red)',
    fg: 'var(--cream)',
    accent: 'var(--yellow)',
    chipBg: 'var(--cream)',
    chipFg: 'var(--red-deep)',
  },
];

const icons = [
  UtensilsCrossed,
  MoonStar,
  Laugh,
  Flame,
  CreditCard,
  Cake,
  ChefHat,
  Sun,
  Quote,
  Megaphone,
  Trophy,
  Eye,
  Users,
];

const papelColors = ['#ffc21c', '#0c6b3a', '#ff7a1a', '#fff3d6', '#d92323'];

export default function App() {
  const [step, setStep] = useState(0);
  const screen = screens[step];
  const Icon = icons[step];
  const isFirst = step === 0;
  const isLast = step === screens.length - 1;

  const go = (next: number) =>
    setStep(Math.min(screens.length - 1, Math.max(0, next)));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(step + 1);
      if (e.key === 'ArrowLeft') go(step - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <div
      data-safe-area-inset-root
      className="min-h-[100dvh] overflow-x-clip transition-colors duration-500"
      style={{
        boxSizing: 'border-box',
        paddingTop: 'var(--safe-area-inset-top)',
        background: screen.bg,
        color: screen.fg,
      }}
    >
      <div className="mx-auto flex min-h-[calc(100dvh-var(--safe-area-inset-top))] w-full max-w-[520px] flex-col px-5 pb-6 sm:px-7">
        {/* Progresso */}
        <div className="flex gap-1.5 pt-4" role="navigation" aria-label="Ecrãs do Wrapped">
          {screens.map((s, i) => (
            <button
              key={s.title}
              type="button"
              onClick={() => go(i)}
              aria-label={`Ir para: ${s.title}`}
              aria-current={i === step ? 'step' : undefined}
              className="h-6 flex-1 cursor-pointer bg-transparent p-0"
            >
              <span
                className="block h-[5px] w-full rounded-full transition-all duration-300"
                style={{
                  background: screen.fg,
                  opacity: i <= step ? 1 : 0.28,
                }}
              />
            </button>
          ))}
        </div>

        {/* Papel picado */}
        <div className="mt-1 flex justify-between" aria-hidden="true">
          {Array.from({ length: 14 }).map((_, i) => (
            <span
              key={i}
              className="block h-3.5 w-5 shrink-0"
              style={{
                background: papelColors[i % papelColors.length],
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                opacity: 0.9,
              }}
            />
          ))}
        </div>

        {/* Cabeçalho do ecrã */}
        <div key={`head-${step}`} className="pop-in mt-4 text-center">
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-black uppercase tracking-[0.14em]"
            style={{ background: screen.chipBg, color: screen.chipFg }}
          >
            <Icon size={14} strokeWidth={2.6} aria-hidden="true" />
            {screen.kicker}
          </span>
          <h1 className={`font-display mx-auto mt-3 uppercase leading-[1.04] [overflow-wrap:anywhere] ${step === 9 || step === 10 || step === 11 ? 'max-w-[20ch] text-[clamp(1.55rem,7vw,2.4rem)]' : 'max-w-[16ch] text-[clamp(1.9rem,8.5vw,3.1rem)]'}`}>
            {screen.title}
          </h1>
          <p className="mx-auto mt-2.5 max-w-[38ch] text-[15px] font-semibold leading-snug opacity-90">
            {screen.text}
          </p>
        </div>

        {/* Abertura */}
        <div className={isFirst ? 'pop-in mt-6 flex flex-1 flex-col items-center justify-center' : 'hidden'}>
          <div className="relative text-center" aria-hidden="true">
            <Sun
              className="spin-slow absolute -right-14 -top-8 opacity-90 sm:-right-20"
              size={64}
              strokeWidth={1.6}
              style={{ color: 'var(--yellow)' }}
            />
            <p className="font-display text-[clamp(3rem,17vw,5.2rem)] uppercase leading-[0.95]" style={{ color: 'var(--yellow)' }}>
              Tacos
            </p>
            <p className="font-display text-[clamp(3rem,17vw,5.2rem)] uppercase leading-[0.95]">
              Noites
            </p>
            <p
              className="font-display text-[clamp(3rem,17vw,5.2rem)] uppercase leading-[0.95]"
              style={{ WebkitTextStroke: '2.5px var(--cream)', color: 'transparent' }}
            >
              Grupos
            </p>
          </div>
          <div className="mt-8 w-full border-y-[3px] py-2.5 text-center" style={{ borderColor: 'var(--cream)' }} aria-hidden="true">
            <span className="font-display text-[13px] uppercase leading-relaxed tracking-wider">
              Tacos · Noites · Grupos · Festa · Mesa cheia
            </span>
          </div>
          <p className="mt-5 text-center text-xs font-bold tracking-[0.08em] opacity-85">
            developed by{' '}
            <span className="font-black" style={{ color: 'var(--yellow)' }}>
              creativediscovery.eu
            </span>
          </p>
        </div>

        {/* Recorde de comentários — post de imagem, só design Wrapped */}
        <div className={step === 9 ? 'pop-in mt-5 flex flex-1 flex-col items-center justify-center' : 'hidden'}>
          <div
            className="w-[min(84vw,330px)] -rotate-1 rounded-[26px] p-6 text-center shadow-[0_18px_40px_rgba(0,0,0,0.45)] ring-4"
            style={{ background: 'var(--cream)', color: 'var(--ink)', ['--tw-ring-color' as string]: 'var(--yellow)' }}
          >
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-black uppercase tracking-[0.14em]"
              style={{ background: 'var(--red)', color: 'var(--cream)' }}
            >
              <Megaphone size={14} strokeWidth={2.6} aria-hidden="true" />
              Tacos · Mezcal · Noite
            </span>
            <p
              className="font-display mt-3 text-[clamp(5rem,26vw,7.5rem)] leading-none"
              style={{ color: 'var(--red)' }}
            >
              39
            </p>
            <p className="font-display mt-1 inline-flex items-center gap-2 text-xl uppercase">
              <MessageCircle size={22} strokeWidth={2.6} aria-hidden="true" />
              comentários
            </p>
            <div className="mt-5 border-t-[3px] border-dashed pt-4" style={{ borderColor: 'var(--orange)' }}>
              <span
                className="font-display inline-flex items-center gap-2 rounded-full px-4 py-2 text-base uppercase"
                style={{ background: 'var(--yellow)', color: 'var(--ink)' }}
              >
                <Heart size={18} strokeWidth={2.6} aria-hidden="true" />
                115 gostos
              </span>
            </div>
          </div>
          <p className="mt-3 text-center text-xs font-bold opacity-80">@lasficheras · Instagram</p>
        </div>

        {/* Reels — sempre montados, só muda a visibilidade */}
        <div className={isFirst || isLast || step === 9 ? 'hidden' : 'mt-5 flex flex-1 items-start justify-center'}>
          <div className={step === 1 ? 'reel-wrap' : 'hidden'}>
            <div className="overflow-hidden rounded-[22px] shadow-[0_18px_40px_rgba(0,0,0,0.35)] ring-4" style={{ ['--tw-ring-color' as string]: screen.accent }}>
              <div className="block w-full aspect-[9/16]" data-clippy-inline-media-slot="media-1" aria-label="Managed media">Loading media</div>
            </div>
            <p className="mt-2 text-center text-xs font-bold opacity-80">@lasficheras · Instagram</p>
          </div>
          <div className={step === 2 ? 'reel-wrap' : 'hidden'}>
            <div className="overflow-hidden rounded-[22px] shadow-[0_18px_40px_rgba(0,0,0,0.35)] ring-4" style={{ ['--tw-ring-color' as string]: screen.accent }}>
              <div className="block w-full aspect-[9/16]" data-clippy-inline-media-slot="media-2" aria-label="Managed media">Loading media</div>
            </div>
            <p className="mt-2 text-center text-xs font-bold opacity-80">@lasficheras · Instagram</p>
          </div>
          <div className={step === 3 ? 'reel-wrap' : 'hidden'}>
            <div className="overflow-hidden rounded-[22px] shadow-[0_18px_40px_rgba(0,0,0,0.35)] ring-4" style={{ ['--tw-ring-color' as string]: screen.accent }}>
              <div className="block w-full aspect-[9/16]" data-clippy-inline-media-slot="media-3" aria-label="Managed media">Loading media</div>
            </div>
            <p className="mt-2 text-center text-xs font-bold opacity-80">@lasficheras · Instagram</p>
          </div>
          <div className={step === 4 ? 'reel-wrap' : 'hidden'}>
            <div className="overflow-hidden rounded-[22px] shadow-[0_18px_40px_rgba(0,0,0,0.35)] ring-4" style={{ ['--tw-ring-color' as string]: screen.accent }}>
              <div className="block w-full aspect-[9/16]" data-clippy-inline-media-slot="media-4" aria-label="Managed media">Loading media</div>
            </div>
            <p className="mt-2 text-center text-xs font-bold opacity-80">@lasficheras · Instagram</p>
          </div>
          <div className={step === 5 ? 'reel-wrap' : 'hidden'}>
            <div className="overflow-hidden rounded-[22px] shadow-[0_18px_40px_rgba(0,0,0,0.35)] ring-4" style={{ ['--tw-ring-color' as string]: screen.accent }}>
              <div className="block w-full aspect-[9/16]" data-clippy-inline-media-slot="media-5" aria-label="Managed media">Loading media</div>
            </div>
            <p className="mt-2 text-center text-xs font-bold opacity-80">@lasficheras · Instagram</p>
          </div>
          <div className={step === 6 ? 'reel-wrap' : 'hidden'}>
            <div className="overflow-hidden rounded-[22px] shadow-[0_18px_40px_rgba(0,0,0,0.35)] ring-4" style={{ ['--tw-ring-color' as string]: screen.accent }}>
              <div className="block w-full aspect-[9/16]" data-clippy-inline-media-slot="media-6" aria-label="Managed media">Loading media</div>
            </div>
            <p className="mt-2 text-center text-xs font-bold opacity-80">@lasficheras · Instagram</p>
          </div>
          <div className={step === 7 ? 'reel-wrap' : 'hidden'}>
            <div className="overflow-hidden rounded-[22px] shadow-[0_18px_40px_rgba(0,0,0,0.35)] ring-4" style={{ ['--tw-ring-color' as string]: screen.accent }}>
              <div className="block w-full aspect-[9/16]" data-clippy-inline-media-slot="media-7" aria-label="Managed media">Loading media</div>
            </div>
            <p className="mt-2 text-center text-xs font-bold opacity-80">@lasficheras · Instagram</p>
          </div>
          <div className={step === 8 ? 'reel-wrap' : 'hidden'}>
            <div className="overflow-hidden rounded-[22px] shadow-[0_18px_40px_rgba(0,0,0,0.35)] ring-4" style={{ ['--tw-ring-color' as string]: screen.accent }}>
              <div className="block w-full aspect-[9/16]" data-clippy-inline-media-slot="media-8" aria-label="Managed media">Loading media</div>
            </div>
            <p className="mt-2 text-center text-xs font-bold opacity-80">@lasficheras · Instagram</p>
          </div>
          <div className={step === 10 ? 'reel-wrap relative' : 'hidden'}>
            <span
              className="absolute -left-2 top-4 z-10 block -rotate-3 rounded-[20px] px-4 py-2.5 uppercase shadow-[0_10px_24px_rgba(0,0,0,0.35)]"
              style={{ background: 'var(--ink)', color: 'var(--yellow)' }}
            >
              <span className="font-display flex items-center gap-1.5 text-xl leading-none">
                <Eye size={20} strokeWidth={2.6} aria-hidden="true" />
                169 mil views
              </span>
              <span className="mt-1.5 flex items-center gap-1.5 text-xs font-black tracking-wide">
                <Heart size={14} strokeWidth={2.6} aria-hidden="true" />
                625 gostos
                <MessageCircle size={14} strokeWidth={2.6} aria-hidden="true" className="ml-1" />
                26 comentários
              </span>
            </span>
            <div className="overflow-hidden rounded-[22px] shadow-[0_18px_40px_rgba(0,0,0,0.35)] ring-4" style={{ ['--tw-ring-color' as string]: screen.accent }}>
              <div className="block w-full aspect-[9/16]" data-clippy-inline-media-slot="media-9" aria-label="Managed media">Loading media</div>
            </div>
            <p className="mt-2 text-center text-xs font-bold opacity-80">@lisbonbites · Instagram</p>
          </div>
          <div className={step === 11 ? 'reel-wrap relative' : 'hidden'}>
            <span
              className="absolute -left-2 top-4 z-10 block -rotate-3 rounded-[20px] px-4 py-2.5 uppercase shadow-[0_10px_24px_rgba(0,0,0,0.35)]"
              style={{ background: 'var(--red-deep)', color: 'var(--cream)' }}
            >
              <span className="font-display flex items-center gap-1.5 text-xl leading-none">
                <Eye size={20} strokeWidth={2.6} aria-hidden="true" />
                316 mil views
              </span>
              <span className="mt-1.5 flex items-center gap-1.5 text-xs font-black tracking-wide">
                <Heart size={14} strokeWidth={2.6} aria-hidden="true" />
                1380 gostos
                <MessageCircle size={14} strokeWidth={2.6} aria-hidden="true" className="ml-1" />
                20 comentários
              </span>
            </span>
            <div className="overflow-hidden rounded-[22px] shadow-[0_18px_40px_rgba(0,0,0,0.35)] ring-4" style={{ ['--tw-ring-color' as string]: screen.accent }}>
              <div className="block w-full aspect-[9/16]" data-clippy-inline-media-slot="media-10" aria-label="Managed media">Loading media</div>
            </div>
            <p className="mt-2 text-center text-xs font-bold opacity-80">@lasficheras · Instagram</p>
          </div>
        </div>

        {/* Ecrã final */}
        <div className={isLast ? 'pop-in mt-6 flex flex-1 flex-col items-center' : 'hidden'}>
          <div className="flex flex-wrap justify-center gap-2" aria-hidden="true">
            {['A noite mais louca', 'O prato estrela', 'Melhor em grupo', 'A terapia do ano'].map((label, i) => (
              <span
                key={label}
                className="font-display rounded-full px-3.5 py-2 text-[11px] uppercase"
                style={{
                  background: papelColors[i % papelColors.length],
                  color: i === 1 ? 'var(--cream)' : 'var(--ink)',
                  transform: `rotate(${i % 2 === 0 ? -2 : 2}deg)`,
                }}
              >
                {label}
              </span>
            ))}
          </div>

          <div
            className="mt-7 w-full rounded-[22px] p-5 text-left"
            style={{ background: 'var(--cream)', color: 'var(--ink)' }}
          >
            <p className="text-[11px] font-black uppercase tracking-[0.14em]" style={{ color: 'var(--red-deep)' }}>
              Sugestão de copy para o reel final
            </p>
            <p className="mt-2 text-[15px] font-semibold leading-relaxed">
              O nosso 2026 soube a tacos, noites e mesas cheias. 🌮 Este é o
              Las Ficheras Wrapped: os momentos que fizeram o ano. Marca o teu
              grupo — 2027 começa à mesa. #LasFicheras #Wrapped2026
            </p>
          </div>

          <button
            type="button"
            onClick={() => go(0)}
            className="font-display mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm uppercase transition-transform active:scale-95"
            style={{ background: 'var(--yellow)', color: 'var(--ink)' }}
          >
            <RotateCcw size={18} strokeWidth={2.6} aria-hidden="true" />
            Rever o Wrapped
          </button>

          <p className="mt-5 text-center text-xs font-bold tracking-[0.08em] opacity-85">
            developed by{' '}
            <span className="font-black" style={{ color: 'var(--yellow)' }}>
              creativediscovery.eu
            </span>
          </p>
        </div>

        {/* Navegação */}
        <div className="mt-6 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => go(step - 1)}
            disabled={isFirst}
            className="inline-flex items-center gap-1.5 rounded-full border-[2.5px] px-4 py-2.5 text-sm font-black uppercase tracking-wide transition-opacity disabled:opacity-30"
            style={{ borderColor: screen.fg, color: screen.fg }}
          >
            <ArrowLeft size={17} strokeWidth={2.8} aria-hidden="true" />
            Anterior
          </button>
          <span className="text-xs font-black uppercase tracking-[0.14em] opacity-80">
            {step + 1} / {screens.length}
          </span>
          <button
            type="button"
            onClick={() => go(step + 1)}
            disabled={isLast}
            className="font-display inline-flex items-center gap-1.5 rounded-full px-5 py-3 text-sm uppercase transition-transform active:scale-95 disabled:opacity-30"
            style={{ background: screen.accent, color: [2, 3, 4, 10, 11].includes(step) ? 'var(--cream)' : 'var(--ink)' }}
          >
            {isFirst ? 'Começar' : 'Seguinte'}
            <ArrowRight size={17} strokeWidth={2.8} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
