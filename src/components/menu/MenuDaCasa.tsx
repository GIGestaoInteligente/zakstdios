import { Link } from "@tanstack/react-router";
import symbol from "../../assets/MANAHOUSE_Logo-A.svg";
import aloha from "../../assets/menu/casa-aloha.jpg";
import kat from "../../assets/menu/kat.jpg";
import comoSauna from "../../assets/menu/como-sauna.jpg";
import comoRecepcao from "../../assets/menu/como-recepcao.jpg";
import comoGelo from "../../assets/menu/como-gelo.jpg";
import protoPos from "../../assets/menu/proto-pos.jpg";
import protoContraste from "../../assets/menu/proto-contraste.jpg";
import protoLong from "../../assets/menu/proto-long.jpg";
import protoStress from "../../assets/menu/proto-stress.jpg";
import techSauna from "../../assets/menu/tech-sauna.jpg";
import techGelo from "../../assets/menu/tech-gelo.jpg";
import yogaPhoto from "../../assets/menu/yoga.jpg";
import massagemPhoto from "../../assets/menu/massagem.jpg";
import fachada from "../../assets/menu/events-fachada.jpg";
import lounge from "../../assets/menu/events-lounge.jpg";
import salao from "../../assets/menu/events-salao.jpg";
import fmtYoga from "../../assets/menu/fmt-yoga.jpg";
import fmtSauna from "../../assets/menu/fmt-sauna.jpg";
import fmtShower from "../../assets/menu/fmt-shower.jpg";
import { sessionMessage, whatsappHref } from "../ContactLine";
import { membershipTiers } from "../../data/content";
import { formatBrl } from "../../data/money";
import { useLocale, type SiteLocale } from "../../hooks/use-locale";

type L = Record<SiteLocale, string>;

const tx = (locale: SiteLocale, pt: string, en: string) => (locale === "pt" ? pt : en);

function Wave({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 168 16" className={className} fill="none" aria-hidden>
      <path
        d="M1 9c8-7 16-7 24 0s16 7 24 0 16-7 24 0 16 7 24 0 16-7 24 0 16 7 24 0 16-7 22 0"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Eyebrow({ children, className = "" }: { children: string; className?: string }) {
  return (
    <p className={`text-[11px] uppercase tracking-[0.22em] ${className}`}>{children}</p>
  );
}


const protocols: {
  n: string;
  title: L;
  body: L;
  who: L;
  helps: L;
  steps: { label: L; pemf?: boolean }[];
  note?: L;
  image: string;
  alt: L;
}[] = [
  {
    n: "01",
    title: { pt: "Pós-treino", en: "Post-training" },
    body: {
      pt: "Compressão, calor, gelo e pulso, nessa ordem. Tira o peso das pernas e prepara o corpo para o próximo treino.",
      en: "Compression, heat, cold and pulse, in that order. It takes the weight out of the legs and readies the body for the next session.",
    },
    who: {
      pt: "Quem corre, treina, surfa, joga ou passou o dia em pé.",
      en: "Anyone who runs, trains, surfs, plays or spent the day on their feet.",
    },
    helps: {
      pt: "Pernas pesadas, dor muscular, recuperação entre treinos.",
      en: "Heavy legs, muscle soreness, recovery between sessions.",
    },
    steps: [
      { label: { pt: "Botas pneumáticas 20 min", en: "Pneumatic boots 20 min" } },
      { label: { pt: "Sauna 15 min + gelo 2 min", en: "Sauna 15 min + ice 2 min" } },
      { label: { pt: "PEMF THETA · 7,8 Hz · nível 2 · 20 min", en: "PEMF THETA · 7.8 Hz · level 2 · 20 min" }, pemf: true },
    ],
    image: protoPos,
    alt: { pt: "Chuveiro com luz vermelha na Mana House", en: "Red-light shower at Mana House" },
  },
  {
    n: "02",
    title: { pt: "Contraste", en: "Contrast" },
    body: {
      pt: "O clássico: calor, gelo, repete. O calor abre os vasos, o gelo fecha, e o corpo inteiro acorda.",
      en: "The classic: heat, ice, repeat. Heat opens the vessels, ice closes them, and the whole body wakes up.",
    },
    who: {
      pt: "Para a primeira visita, e para quem quer sair com energia.",
      en: "For a first visit, and for anyone who wants to leave with energy.",
    },
    helps: {
      pt: "Circulação, disposição, humor e resiliência ao estresse.",
      en: "Circulation, drive, mood and stress resilience.",
    },
    steps: [
      { label: { pt: "Sauna 15 min", en: "Sauna 15 min" } },
      { label: { pt: "Chuveiro infravermelho 5 min", en: "Infrared shower 5 min" } },
      { label: { pt: "Gelo 2 min", en: "Ice 2 min" } },
      { label: { pt: "Chuveiro infravermelho 10 min", en: "Infrared shower 10 min" } },
    ],
    note: { pt: "× 2", en: "× 2" },
    image: protoContraste,
    alt: { pt: "Pés depois da imersão no gelo", en: "Feet after a cold plunge" },
  },
  {
    n: "03",
    title: { pt: "Longevidade", en: "Longevity" },
    body: {
      pt: "Calor suave, frio leve e a manta PEMF. Um ritual semanal para cuidar do corpo a longo prazo.",
      en: "Gentle heat, a light cold and the PEMF blanket. A weekly ritual for taking care of the body over the long run.",
    },
    who: {
      pt: "Quem quer um hábito de recuperação para a vida toda, em qualquer idade.",
      en: "Anyone who wants a recovery habit for life, at any age.",
    },
    helps: {
      pt: "Circulação, sono e equilíbrio entre semanas cheias.",
      en: "Circulation, sleep and balance through full weeks.",
    },
    steps: [
      { label: { pt: "Sauna suave 15 min + frio leve", en: "Gentle sauna 15 min + light cold" } },
      { label: { pt: "PEMF THETA · 7,8 Hz · nível 2 · 20 min", en: "PEMF THETA · 7.8 Hz · level 2 · 20 min" }, pemf: true },
      { label: { pt: "Chuveiro infravermelho e descanso 20 min", en: "Infrared shower and rest 20 min" } },
    ],
    image: protoLong,
    alt: { pt: "Silhueta ao pôr do sol na água", en: "Silhouette in the water at sunset" },
  },
  {
    n: "04",
    title: { pt: "Alívio do estresse", en: "Stress relief" },
    body: {
      pt: "Estimulação do nervo vago e a manta PEMF. O sistema nervoso sai do modo alerta e encontra o modo descanso.",
      en: "Vagus nerve stimulation and the PEMF blanket. The nervous system leaves alert mode and finds rest.",
    },
    who: {
      pt: "Mente acelerada, semanas longas de trabalho, sono leve.",
      en: "A racing mind, long work weeks, light sleep.",
    },
    helps: {
      pt: "Calma, foco e um sono mais profundo.",
      en: "Calm, focus and deeper sleep.",
    },
    steps: [
      { label: { pt: "PEMF ALPHA · 10 Hz · nível 3 · 20 min", en: "PEMF ALPHA · 10 Hz · level 3 · 20 min" }, pemf: true },
      { label: { pt: "Nervo vago 60 min, com triagem e supervisão", en: "Vagus nerve 60 min, with screening and supervision" } },
      { label: { pt: "Descanso guiado na espreguiçadeira", en: "Guided rest on the lounger" } },
    ],
    image: protoStress,
    alt: { pt: "Rosto em meio ao vapor", en: "A face in the steam" },
  },
];

const techRows: { name: L; em: L; time: L; price: number; desc: L }[] = [
  {
    name: { pt: "Sauna", en: "Dry sauna" },
    em: { pt: "seca", en: "" },
    time: { pt: "até 15 min", en: "up to 15 min" },
    price: 75,
    desc: {
      pt: "Calor seco e intenso. O músculo relaxa em profundidade e a respiração desacelera.",
      en: "Dry, intense heat. Muscle relaxes in depth and the breath slows down.",
    },
  },
  {
    name: { pt: "Imersão", en: "Immersion" },
    em: { pt: "no gelo", en: "in ice" },
    time: { pt: "até 5 min", en: "up to 5 min" },
    price: 75,
    desc: {
      pt: "Água gelada. O sangue corre para o centro e o sistema nervoso acorda. Comece com 30 a 60 segundos.",
      en: "Cold water. Blood rushes to the core and the nervous system wakes up. Start with 30 to 60 seconds.",
    },
  },
  {
    name: { pt: "Botas", en: "Pneumatic compression boots" },
    em: { pt: "pneumáticas", en: "" },
    time: { pt: "15 min", en: "15 min" },
    price: 65,
    desc: {
      pt: "Compressão em ondas, dos pés para o coração. As pernas saem leves.",
      en: "Wave compression, from the feet toward the heart. The legs leave light.",
    },
  },
  {
    name: { pt: "Terapia de compressão para os quadris", en: "Hip compression therapy" },
    em: { pt: "", en: "" },
    time: { pt: "15 min", en: "15 min" },
    price: 75,
    desc: { pt: "Glúteos, quadris e lombar.", en: "Glutes, hips and lower back." },
  },
  {
    name: { pt: "Braços", en: "Pneumatic compression arms" },
    em: { pt: "pneumáticos", en: "" },
    time: { pt: "15 min", en: "15 min" },
    price: 65,
    desc: {
      pt: "Para quem nada, surfa, escala ou digita.",
      en: "For anyone who swims, surfs, climbs or types.",
    },
  },
  {
    name: { pt: "Ombro", en: "Pneumatic shoulder therapy" },
    em: { pt: "pneumático", en: "" },
    time: { pt: "15 min", en: "15 min" },
    price: 85,
    desc: {
      pt: "Calor, frio e compressão em volta da articulação.",
      en: "Heat, cold and compression around the joint.",
    },
  },
  {
    name: { pt: "Manta", en: "PEMF blanket" },
    em: { pt: "PEMF", en: "" },
    time: { pt: "20 min", en: "20 min" },
    price: 110,
    desc: {
      pt: "Pulsos eletromagnéticos com calor infravermelho longo. Quatro níveis, do sono profundo ao foco.",
      en: "Electromagnetic pulses with long-wave infrared heat. Four levels, from deep sleep to focus.",
    },
  },
  {
    name: { pt: "Estimulação do", en: "Stimulation of the" },
    em: { pt: "nervo vago", en: "vagus nerve" },
    time: { pt: "60 min", en: "60 min" },
    price: 230,
    desc: {
      pt: "Um clipe suave na orelha. O corpo sai do modo alerta e entra no modo descanso.",
      en: "A gentle clip on the ear. The body leaves alert mode and enters rest.",
    },
  },
];

const pemf = [
  { hz: "3 Hz", name: { pt: "Sono profundo", en: "Deep Sleep" }, icon: "moon" },
  { hz: "7,8 Hz", name: { pt: "Recuperação e aterramento", en: "Recovery & Grounding" }, icon: "ground" },
  { hz: "10 Hz", name: { pt: "Alívio do estresse", en: "Stress Relief" }, icon: "sun" },
  { hz: "23 Hz", name: { pt: "Energia e foco", en: "Energy & Focus" }, icon: "dots" },
];

const yogaStyles: L[] = [
  { pt: "Oss Yoga", en: "Oss Yoga" },
  { pt: "Oss Yoga em inglês", en: "Oss Yoga in English" },
  { pt: "Hatha Intuition", en: "Hatha Intuition" },
  { pt: "Yang at Mana", en: "Yang at Mana" },
  { pt: "Yin at Mana", en: "Yin at Mana" },
  { pt: "Aroma Vinyasa", en: "Aroma Vinyasa" },
];

const yogaPrices = [
  { label: { pt: "Aula avulsa", en: "Single class" }, price: 120 },
  { label: { pt: "5 aulas", en: "5 classes" }, price: 450 },
  { label: { pt: "8 aulas", en: "8 classes" }, price: 680 },
  { label: { pt: "10 aulas", en: "10 classes" }, price: 800 },
];

const massages: { name: L; price: number; desc: L }[] = [
  {
    name: { pt: "Drenagem linfática", en: "Lymphatic drainage" },
    price: 450,
    desc: {
      pt: "Movimentos leves e ritmados que seguem a linfa. O líquido circula, o inchaço cede, o corpo sai mais leve do que entrou.",
      en: "Light, rhythmic movements that follow the lymph. Fluid circulates, swelling eases, and the body leaves lighter than it arrived.",
    },
  },
  {
    name: { pt: "Massagem relaxante", en: "Relaxing massage" },
    price: 500,
    desc: {
      pt: "Pressão confortável, tempo sem pressa. O maxilar solta, os ombros descem. Uma hora longe das demandas do dia.",
      en: "Comfortable pressure, unhurried time. The jaw lets go, the shoulders drop. An hour away from the demands of the day.",
    },
  },
  {
    name: { pt: "Massagem thai", en: "Thai massage" },
    price: 600,
    desc: {
      pt: "No tatame, sem óleo. Acupressão, movimento e alongamentos guiados. O corpo ganha amplitude.",
      en: "On the mat, without oil. Acupressure, movement and guided stretches. The body gains range.",
    },
  },
];

const eventTiers = [
  {
    name: { pt: "Social · só o espaço", en: "Social · the space only" },
    desc: {
      pt: "Áreas sociais da Casa. Sem spa ou equipamentos de recovery.",
      en: "The House social areas. No spa or recovery equipment.",
    },
    price: 10000,
  },
  {
    name: { pt: "Social + Spa", en: "Social + Spa" },
    desc: {
      pt: "Área social + sauna, imersão no gelo e dois chuveiros infravermelhos.",
      en: "Social area + sauna, cold plunge and two infrared showers.",
    },
    price: 13500,
  },
  {
    name: { pt: "Social + Recovery Tech", en: "Social + Recovery Tech" },
    desc: {
      pt: "Área social + estimulação do nervo vago, manta PEMF, compressão pneumática e terapia de ombro.",
      en: "Social area + vagus nerve stimulation, PEMF blanket, pneumatic compression and shoulder therapy.",
    },
    price: 12500,
  },
  {
    name: { pt: "Full Wellness Experience", en: "Full Wellness Experience" },
    desc: {
      pt: "Área social + spa + recovery tech, em turnos supervisionados.",
      en: "Social area + spa + recovery tech, in supervised rotations.",
    },
    price: 15000,
  },
];

const formats: { title: L; desc: L }[] = [
  {
    title: { pt: "Dias de bem-estar de marca", en: "Brand wellness days" },
    desc: {
      pt: "Ativações de marca, dias de imprensa e experiências VIP.",
      en: "Brand activations, press days and VIP experiences.",
    },
  },
  {
    title: { pt: "Movimento", en: "Movement" },
    desc: {
      pt: "Yoga, mat Pilates, funcional, breathwork e aulas em turnos.",
      en: "Yoga, mat Pilates, functional training, breathwork and classes in rotations.",
    },
  },
  {
    title: { pt: "Bem-estar corporativo", en: "Corporate wellness" },
    desc: {
      pt: "Encontros de equipes, lideranças e comunidades.",
      en: "Gatherings for teams, leadership and communities.",
    },
  },
  {
    title: { pt: "Criadores e comunidade", en: "Creators & community" },
    desc: {
      pt: "Lançamentos, conteúdo, workshops e eventos de conexão.",
      en: "Launches, content, workshops and gatherings built around connection.",
    },
  },
];

const caps = [
  { n: "6", label: { pt: "na sauna, por sessão", en: "in the sauna, per session" } },
  { n: "2", label: { pt: "na imersão, ao mesmo tempo", en: "in the plunge, at the same time" } },
  { n: "2", label: { pt: "nos chuveiros infravermelhos", en: "in the infrared showers" } },
  { n: "1", label: { pt: "por equipamento de tecnologia", en: "per piece of technology" } },
];

const gifts: { tone: string; ink: string; mark: string; title: L; label: L }[] = [
  {
    tone: "bg-[#9d341f]",
    ink: "text-[#f6eadc]",
    mark: "brightness(0) invert(1)",
    title: { pt: "Recuperar é melhor a dois.", en: "Recovery is better together." },
    label: { pt: "Recovery Hour", en: "Recovery Hour" },
  },
  {
    tone: "bg-[#e7d3b4]",
    ink: "text-[#3a2a1c]",
    mark: "brightness(0)",
    title: { pt: "Aula de Yoga", en: "Yoga class" },
    label: { pt: "Aula de Yoga", en: "Yoga class" },
  },
  {
    tone: "bg-[#163042]",
    ink: "text-[#f3eadf]",
    mark: "brightness(0) invert(1)",
    title: { pt: "Massagem", en: "Massage" },
    label: { pt: "Massagem", en: "Massage" },
  },
  {
    tone: "bg-[#141414]",
    ink: "text-[#f3eadf]",
    mark: "brightness(0) invert(1)",
    title: { pt: "1 mês de associação", en: "1 month of membership" },
    label: { pt: "1 mês de associação", en: "1 month of membership" },
  },
];

function BookLink({
  locale,
  service,
  className = "",
}: {
  locale: SiteLocale;
  service: string;
  className?: string;
}) {
  const label = tx(locale, "Agendar pelo WhatsApp", "Book on WhatsApp");
  return (
    <a
      href={whatsappHref(sessionMessage(locale, service))}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-block text-[12px] underline underline-offset-2 ${className}`}
    >
      {label}
    </a>
  );
}

function PlanCard({
  plan,
  locale,
}: {
  plan: (typeof membershipTiers)[number];
  locale: SiteLocale;
}) {
  const surface =
    plan.tone === "light"
      ? "bg-[#f4eee6] text-[#1c1c1c]"
      : plan.tone === "terra"
        ? "bg-[#b7763e] text-[#f7f0e6]"
        : "bg-[#141414] text-[#f6efe6]";
  const mute = plan.tone === "light" ? "text-[#8a7358]" : "text-white/75";
  const wave = plan.tone === "light" ? "text-[#c4a27a]" : "text-white/55";
  const dot = plan.tone === "ink" ? "bg-[#e7c39a]" : plan.tone === "terra" ? "bg-white/80" : "bg-[#b7763e]";
  const link = plan.tone === "light" ? "text-[#1c1c1c]" : "text-[#f6efe6]";

  return (
    <article className={`relative flex h-full flex-col rounded-[1.35rem] px-6 py-7 ${surface}`}>
      {"badge" in plan && plan.badge ? (
        <span className="absolute right-5 top-6 text-[9px] uppercase tracking-[0.18em] text-[#e7c39a]">
          {plan.badge[locale]}
        </span>
      ) : null}
      <p className={`text-[10px] uppercase tracking-[0.2em] ${mute}`}>
        {plan.index} · {plan.kicker[locale]}
      </p>
      <h3 className="type-mix-light mt-3 text-[2.6rem] leading-none">{plan.name[locale]}</h3>
      <p className={`mt-2 text-[15px] italic ${mute}`}>{plan.headline[locale]}</p>
      <Wave className={`my-5 h-4 w-28 ${wave}`} />
      <p className="type-mix-light text-[2.35rem] leading-none">
        {formatBrl(plan.amount, locale)}
        <span className={`ml-1 text-base italic ${mute}`}>/{locale === "pt" ? "mês" : "month"}</span>
      </p>
      <ul className="mt-5 space-y-2.5 text-[13.5px] leading-snug">
        {plan.items.map((item) => (
          <li key={item.pt} className="flex gap-2.5">
            <span className={`mt-[7px] size-1.5 shrink-0 rounded-full ${dot}`} />
            <span>{item[locale]}</span>
          </li>
        ))}
      </ul>
      <BookLink locale={locale} service={plan.name[locale]} className={`mt-5 ${link}`} />
    </article>
  );
}

function Step({ children, pemf }: { children: string; pemf?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/25 px-3 py-1.5 text-[12.5px] leading-none text-[#f6efe6]">
      {pemf ? (
        <span className="grid size-4 place-items-center rounded-full border border-[#e7b089] text-[9px] text-[#e7b089]">
          +
        </span>
      ) : null}
      {children}
    </span>
  );
}

function Protocol({
  item,
  locale,
}: {
  item: (typeof protocols)[number];
  locale: SiteLocale;
}) {
  return (
    <article className="grid items-center gap-6 border-t border-white/15 py-9 md:grid-cols-[minmax(0,210px)_1fr] md:gap-10">
      <img
        src={item.image}
        alt={item.alt[locale]}
        width={420}
        height={640}
        loading="lazy"
        className="aspect-[3/4] w-full rounded-[1.2rem] object-cover"
      />
      <div>
        <p className="text-[11px] uppercase tracking-[0.18em] text-white/55">
          {tx(locale, "Protocolo", "Protocol")} {item.n}
        </p>
        <h3 className="type-mix-light mt-1 text-4xl text-[#f7f1e8] md:text-5xl">{item.title[locale]}</h3>
        <p className="mt-2 text-[15px] italic text-[#e7b089]">
          60 min · {tx(locale, "uma Recovery Hour", "one Recovery Hour")}
        </p>
        <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#f6efe6]/90">{item.body[locale]}</p>
        <dl className="mt-4 space-y-2 text-[13.5px]">
          <div className="grid grid-cols-[6.5rem_1fr] gap-3">
            <dt className="text-[10px] uppercase tracking-[0.16em] text-white/45">
              {tx(locale, "Para quem", "For whom")}
            </dt>
            <dd className="text-[#f6efe6]/90">{item.who[locale]}</dd>
          </div>
          <div className="grid grid-cols-[6.5rem_1fr] gap-3">
            <dt className="text-[10px] uppercase tracking-[0.16em] text-white/45">
              {tx(locale, "Ajuda com", "Helps with")}
            </dt>
            <dd className="text-[#f6efe6]/90">{item.helps[locale]}</dd>
          </div>
        </dl>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {item.steps.map((step) => (
            <Step key={step.label.pt} pemf={step.pemf}>
              {step.label[locale]}
            </Step>
          ))}
          {item.note ? <span className="text-sm text-[#e7b089]">{item.note[locale]}</span> : null}
        </div>
      </div>
    </article>
  );
}

function PemfIcon({ name }: { name: string }) {
  if (name === "moon") {
    return (
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M8 4.5c3.8 1.2 6.2 4.6 6.2 8.2S11.6 19.6 8 20.5c4.6-.2 8.2-3.8 8.2-8.2S12.6 4.3 8 4.5Z" />
        <path d="M6.5 14.5c.8.4 1.6.4 2.4 0" />
      </svg>
    );
  }
  if (name === "ground") {
    return (
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.2">
        <circle cx="12" cy="8" r="2.2" />
        <path d="M12 10.2v3.2M9.2 16.2c.8 1.6 1.8 2.4 2.8 2.4s2-.8 2.8-2.4M8 13.2h8" />
      </svg>
    );
  }
  if (name === "sun") {
    return (
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.2">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 5.5v1.8M12 16.7v1.8M5.5 12h1.8M16.7 12h1.8M7.4 7.4l1.2 1.2M15.4 15.4l1.2 1.2M16.6 7.4l-1.2 1.2M8.6 15.4l-1.2 1.2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="currentColor">
      <circle cx="8" cy="12" r="1.15" />
      <circle cx="12" cy="12" r="1.15" />
      <circle cx="16" cy="12" r="1.15" />
    </svg>
  );
}

export function MenuDaCasa() {
  const locale = useLocale();

  return (
    <div className="bg-[#d7bf9b] text-[#1c1c1c]">
      <section className="relative flex min-h-[100svh] flex-col items-center overflow-hidden bg-[radial-gradient(120%_80%_at_78%_8%,#c45a28_0%,transparent_52%),radial-gradient(80%_60%_at_15%_100%,#7a140e_0%,transparent_55%),linear-gradient(165deg,#4a0c0a_0%,#8a2414_48%,#c4622d_100%)] px-6 pb-0 pt-36 text-[#f6eadc] md:pt-40">
        <p className="rounded-full bg-[#141414] px-4 py-1.5 text-[12px] tracking-wide text-white">@manahouserio</p>
        <h1 className="type-mix-light mt-10 text-center text-6xl uppercase leading-[0.88] tracking-[0.04em] md:text-8xl">
          {locale === "pt" ? (
            <>
              Menu
              <br />
              da Casa
            </>
          ) : (
            <>
              Our
              <br />
              Services
            </>
          )}
        </h1>
        <p className="mt-6 text-center text-[11px] uppercase tracking-[0.34em] text-[#f6eadc]/80">
          {tx(locale, "Um guia das experiências Mana House", "A guide to the Mana House experiences")}
        </p>
        <img
          src={symbol}
          alt=""
          className="mt-auto w-[min(86%,440px)] translate-y-[18%] opacity-80 [filter:brightness(0)_invert(1)_sepia(0.35)_saturate(1.4)]"
        />
      </section>

      <section className="px-5 py-14 md:px-8 md:py-20">
        <div className="mx-auto max-w-3xl">
          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-[#3a3128]">
            <span>{tx(locale, "A · Casa", "The · House")}</span>
            <span className="rounded-full bg-[#141414] px-3.5 py-1.5 text-[12px] normal-case tracking-normal text-white">
              @manahouserio
            </span>
            <span className="text-right">{tx(locale, "Te · espera.", "Is · waiting.")}</span>
          </div>
          <img
            src={aloha}
            alt={tx(locale, "Na sauna da Mana House, com a palavra Aloha", "In the Mana House sauna, with the word Aloha")}
            width={1200}
            height={900}
            className="mx-auto mt-8 w-full max-w-[640px]"
          />
          <div className="mx-auto mt-10 max-w-xl text-center">
            <h2 className="type-mix-regular text-4xl uppercase tracking-[0.08em] md:text-5xl">
              {tx(locale, "Nossa Casa", "Our House")}
            </h2>
            <p className="mt-5 text-[15.5px] leading-relaxed">
              {tx(
                locale,
                "A Mana House é uma comunidade viva, que respira, e você faz parte do seu primeiro capítulo.",
                "Mana House is a living community that breathes, and you are part of its first chapter.",
              )}
            </p>
            <p className="mt-4 text-[15.5px] leading-relaxed">
              {tx(
                locale,
                "Nosso desejo é simples: que, toda vez que você atravessar estas portas, encontre o que veio buscar e algo que não esperava. Cuidado. Energia. Conexão. E, pouco a pouco, um pouco mais de você.",
                "Our wish is simple: that every time you walk through these doors, you find what you came for, and something you did not expect. Care. Energy. Connection. And, little by little, a little more of yourself.",
              )}
            </p>
            <p className="mt-5 text-[15px] italic leading-relaxed text-[#3f3428]">
              {tx(
                locale,
                "Este menu reúne tudo o que a Casa oferece, em poucas escolhas: associação, protocolos, tecnologia, yoga, massagem e eventos.",
                "This menu gathers everything the House offers, in a few choices: membership, protocols, technology, yoga, massage and events.",
              )}
            </p>
            <p className="mx-auto mt-5 w-fit border-b border-[#1c1c1c] pb-0.5 text-[15px] italic">
              {tx(locale, "Comece por onde o corpo pedir.", "Start wherever the body asks.")}
            </p>
            <img src={kat} alt="Kat" width={160} height={70} className="mx-auto mt-6 h-12 w-auto" />
          </div>
          <p className="mt-14 text-[11px] uppercase tracking-[0.22em] text-[#3a3128]">Ipanema // RJ</p>
        </div>
      </section>

      <section className="bg-[#141414] px-5 py-14 text-[#f4eee6] md:px-8 md:py-20">
        <div className="relative mx-auto aspect-[5/4.2] w-full max-w-3xl">
          <img src={comoSauna} alt={tx(locale, "Dupla na sauna de madeira", "Two people in the wood sauna")} className="absolute left-0 top-0 h-[58%] w-[46%] rounded-sm object-cover shadow-lg" />
          <img src={comoRecepcao} alt={tx(locale, "Recepção da Mana House", "Mana House reception")} className="absolute right-0 top-0 h-[72%] w-[48%] rounded-sm object-cover object-top shadow-lg" />
          <img src={comoGelo} alt={tx(locale, "Prática no chão da casa", "Practice on the house floor")} className="absolute bottom-0 left-[12%] h-[46%] w-[38%] rounded-sm object-cover shadow-xl" />
        </div>
        <div className="mx-auto mt-12 grid max-w-5xl items-end gap-8 md:grid-cols-2">
          <h2 className="type-mix-light text-5xl leading-[0.95] text-[#f3e6d4] md:text-6xl">
            {tx(locale, "Como funciona?", "How does it work?")}
          </h2>
          <div className="max-w-md space-y-4 text-[15px] leading-relaxed text-[#f4eee6]/90">
            <p>{tx(locale, "Cada Recovery Hour dura 60 minutos.", "Each Recovery Hour lasts 60 minutes.")}</p>
            <p>
              {tx(
                locale,
                "Membros têm uma hora por dia, todos os dias em que a Casa abre.",
                "Members have one hour a day, every day the House is open.",
              )}
            </p>
            <p>
              {tx(
                locale,
                "Em cada hora, um caminho: um dos quatro protocolos, ou a sua própria sequência de sauna, gelo e tecnologia.",
                "In each hour, one path: one of the four protocols, or your own sequence of sauna, ice and technology.",
              )}
            </p>
            <p>
              {tx(locale, "Sem plano? Reserve uma Recovery Hour: ", "No plan? Book a Recovery Hour: ")}
              {formatBrl(299, locale)}
              {tx(
                locale,
                " por uma hora. Toda visita é reservada com antecedência.",
                " for one hour. Every visit is reserved in advance.",
              )}
            </p>
          </div>
        </div>
        <div className="mx-auto mt-12 h-1.5 max-w-5xl bg-gradient-to-r from-[#c4622d] to-[#e7b089]" />
      </section>

      <section id="associacao" className="px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <Eyebrow className="text-[#b7763e]">{tx(locale, "Associação · Pertence", "Membership · Belong")}</Eyebrow>
            <p className="max-w-xs text-right text-[14px] leading-snug text-[#3a3128] md:text-[15px]">
              {tx(
                locale,
                "Ohana é o nome que damos para as pessoas. A Casa pulsa porque é feita de gente.",
                "Ohana is the name we give the people. The House beats because it is made of them.",
              )}
            </p>
          </div>
          <h2 className="type-mix-light mt-4 max-w-xl text-4xl leading-[1.02] md:text-6xl">
            {tx(locale, "Encontre a sua praia.", "Find your shore.")}
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {membershipTiers.map((tier) => (
              <PlanCard key={tier.id} plan={tier} locale={locale} />
            ))}
          </div>

          <div className="mt-4 grid items-center gap-6 rounded-[1.35rem] bg-[#141414] px-6 py-7 text-[#f6efe6] md:grid-cols-[1fr_auto] md:px-8">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/55">
                {tx(locale, "Sem plano · uma hora", "No plan · one hour")}
              </p>
              <h3 className="type-mix-light mt-2 text-4xl md:text-5xl">Recovery Hour</h3>
              <p className="mt-3 max-w-xl text-[14.5px] leading-relaxed text-white/80">
                {tx(
                  locale,
                  "Uma hora na Casa: um dos quatro protocolos, ou a sua própria sequência de sauna, gelo e tecnologia. Sempre com reserva.",
                  "One hour in the House: one of the four protocols, or your own sequence of sauna, ice and technology. Always by reservation.",
                )}
              </p>
            </div>
            <div className="md:text-right">
              <p className="type-mix-light text-5xl leading-none md:text-6xl">{formatBrl(299, locale)}</p>
              <BookLink
                locale={locale}
                service="Recovery Hour"
                className="mt-3 text-[#f6efe6]"
              />
              <p className="mt-1 text-[14px] italic text-[#e7b089]">
                {tx(locale, "incluída para membros", "included for members")}
              </p>
            </div>
          </div>

          <div className="mt-6 max-w-3xl space-y-2 text-[12.5px] leading-relaxed text-[#3a3128]">
            <p>
              <span className="font-medium text-[#1c1c1c]">{tx(locale, "Toda visita é reservada.", "Every visit is reserved.")}</span>{" "}
              {tx(
                locale,
                "Uma hora por dia de funcionamento. Créditos de Yoga são pessoais e não acumulam. Dias úteis, 07:00–21:00. Sábados, 09:00–18:00. Domingos, fechado.",
                "One hour per open day. Yoga credits are personal and do not roll over. Weekdays, 07:00–21:00. Saturdays, 09:00–18:00. Sundays, closed.",
              )}
            </p>
            <p>
              <span className="font-medium text-[#1c1c1c]">{tx(locale, "Passes de convidado:", "Guest passes:")}</span>{" "}
              {tx(
                locale,
                "cada passe vale uma Recovery Hour de 1 hora. Não valem para aulas de Yoga nem massagens.",
                "each pass is one 1-hour Recovery Hour. They do not cover Yoga classes or massages.",
              )}
            </p>
            <Link to="/contato" className="mt-3 inline-block border-b border-[#1c1c1c] pb-0.5 text-[13px] italic">
              {tx(locale, "Falar com a Casa", "Talk to the House")}
            </Link>
          </div>
        </div>
      </section>

      <section id="protocolos" className="bg-[linear-gradient(180deg,#7a1612_0%,#5a0e0c_42%,#3d0a09_100%)] px-5 py-14 text-[#f6efe6] md:px-8 md:py-16">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
            <Eyebrow className="text-[#e7b089]">{tx(locale, "Protocolos · Recupera", "Protocols · Recover")}</Eyebrow>
            <p className="max-w-xs text-[14.5px] leading-snug md:text-right">
              {tx(
                locale,
                "Quatro caminhos para a sua hora. Escolha pelo que o corpo pede; a equipe conduz o resto.",
                "Four paths for your hour. Choose by what the body asks; the team leads the rest.",
              )}
            </p>
          </div>
          <p className="mt-4 text-[13.5px]">
            {tx(locale, "Cada protocolo é uma Recovery Hour: ", "Each protocol is a Recovery Hour: ")}
            {formatBrl(299, locale)}
            {tx(locale, ", incluída para membros.", ", included for members.")}{" "}
            <span className="text-white/70">{tx(locale, "Sempre com reserva.", "Always by reservation.")}</span>
          </p>
          {protocols.slice(0, 2).map((item) => (
            <Protocol key={item.n} item={item} locale={locale} />
          ))}
        </div>
      </section>

      <section className="bg-[linear-gradient(180deg,#122838_0%,#0c1c28_55%,#09141c_100%)] px-5 py-14 text-[#f6efe6] md:px-8 md:py-16">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
            <Eyebrow className="text-[#e7b089]">{tx(locale, "Protocolos · Recupera", "Protocols · Recover")}</Eyebrow>
            <p className="max-w-xs text-[14.5px] leading-snug md:text-right">
              {tx(
                locale,
                "Uma hora, um caminho. Na dúvida, comece pelo Contraste.",
                "One hour, one path. When in doubt, start with Contrast.",
              )}
            </p>
          </div>
          {protocols.slice(2).map((item) => (
            <Protocol key={item.n} item={item} locale={locale} />
          ))}
          <p className="mt-4 max-w-3xl text-[12px] leading-relaxed text-white/55">
            {tx(
              locale,
              "Experiências de bem-estar, não tratamento médico. Triagem de contraindicações antes da primeira sessão. A equipe ajusta a manta PEMF no nível de cada protocolo.",
              "Wellness experiences, not medical treatment. Contraindication screening before the first session. The team sets the PEMF blanket to the level of each protocol.",
            )}
          </p>
        </div>
      </section>

      <section id="tecnologia" className="bg-[#0f0f0f] px-5 py-14 text-[#f6efe6] md:px-8 md:py-16">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
            <Eyebrow className="text-[#e7b089]">{tx(locale, "Tecnologia · Restaura", "Technology · Restore")}</Eyebrow>
            <p className="max-w-sm text-[14.5px] leading-snug md:text-right">
              {tx(
                locale,
                "Calor, gelo, ar e pulso. Use uma estação avulsa, ou monte a sua sequência dentro da sua hora.",
                "Heat, ice, air and pulse. Use a single station, or build your own sequence inside your hour.",
              )}
            </p>
          </div>
          <div className="mt-8 hidden grid-cols-[1fr_8rem_6rem] gap-4 border-b border-white/15 pb-2 text-[10px] uppercase tracking-[0.18em] text-white/45 md:grid">
            <span>{tx(locale, "Avulso", "Single")}</span>
            <span>{tx(locale, "Tempo", "Time")}</span>
            <span className="text-right">{tx(locale, "Valor", "Price")}</span>
          </div>
          <ul>
            {techRows.map((row) => (
              <li key={row.name.pt} className="border-b border-white/12 py-4">
                <div className="grid items-baseline gap-1 md:grid-cols-[1fr_8rem_6rem] md:gap-4">
                  <p className="text-2xl text-[#f7f1e8] md:text-[1.7rem]">
                    {row.name[locale]}
                    {row.em[locale] ? <span className="italic text-[#e0a06a]"> {row.em[locale]}</span> : null}
                  </p>
                  <p className="text-[13px] text-white/55 md:text-[14px]">{row.time[locale]}</p>
                  <p className="type-mix-light text-2xl italic md:text-right md:text-[1.7rem]">{formatBrl(row.price, locale)}</p>
                </div>
                <div className="mt-1 flex flex-wrap items-end justify-between gap-3">
                  <p className="max-w-xl text-[13.5px] leading-relaxed text-white/65">{row.desc[locale]}</p>
                  <BookLink locale={locale} service={row.name[locale]} className="text-[#e0a06a]" />
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[12.5px] text-white/55">
            {tx(
              locale,
              "Tudo incluído dentro de uma Recovery Hour e para membros, conforme disponibilidade.",
              "All included inside a Recovery Hour and for members, subject to availability.",
            )}
          </p>

          <p className="mt-10 text-[11px] uppercase tracking-[0.2em] text-[#e7b089]">
            {tx(locale, "Manta PEMF · os quatro níveis", "PEMF blanket · the four levels")}
          </p>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pemf.map((level, i) => (
              <li key={level.name.en} className="flex items-center gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-[#e0a06a] text-[#e0a06a]">
                  <PemfIcon name={level.icon} />
                </span>
                <span>
                  <span className="block text-[10px] uppercase tracking-[0.16em] text-white/50">
                    {tx(locale, "Nível", "Level")} {i + 1} · {level.hz}
                  </span>
                  <span className="type-mix-light text-lg leading-tight">{level.name[locale]}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-2 md:gap-3">
          <img src={techSauna} alt={tx(locale, "Sauna com calor infravermelho", "Sauna with infrared heat")} className="h-36 w-full object-cover md:h-44" />
          <img src={techGelo} alt={tx(locale, "Textura de gelo", "Ice texture")} className="h-36 w-full object-cover md:h-44" />
        </div>
      </section>

      <section id="yoga" className="relative bg-[#0f0f0f] text-[#f6efe6]">
        <div className="relative">
          <img
            src={yogaPhoto}
            alt={tx(locale, "Yoga no piso da Mana House", "Yoga on the Mana House floor")}
            className="h-[58vw] max-h-[640px] min-h-[320px] w-full object-cover object-[center_30%]"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0f0f0f] via-[#0f0f0f]/75 to-transparent px-5 pb-6 pt-24 md:px-8">
            <div className="mx-auto flex max-w-5xl flex-wrap items-end gap-x-4 gap-y-1">
              <h2 className="type-mix-light text-5xl text-[#f3e6d4] md:text-7xl">Yoga</h2>
              <span className="mb-2 text-2xl text-[#e0a06a]">|</span>
              <p className="mb-2 text-lg italic text-[#e0a06a] md:text-2xl">
                50 min · {tx(locale, "até 15 pessoas", "up to 15 people")}
              </p>
            </div>
          </div>
        </div>
        <div className="mx-auto max-w-5xl px-5 pb-16 md:px-8">
          <p className="max-w-3xl text-[15px] leading-relaxed text-white/80">
            {tx(
              locale,
              "Movimento, força e respiração, com hora marcada. A expiração longa desacelera o coração; a mente vai junto.",
              "Movement, strength and breath, at a set time. A long exhale slows the heart; the mind follows.",
            )}
          </p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {yogaStyles.map((style) => (
              <li key={style.pt} className="rounded-full border border-white/30 px-3.5 py-1.5 text-[13.5px] italic text-[#f6efe6]">
                {style[locale]}
              </li>
            ))}
          </ul>
          <ul className="mt-8 max-w-xl">
            {yogaPrices.map((row) => (
              <li key={row.label.pt} className="flex items-baseline justify-between gap-6 border-b border-white/10 py-2.5">
                <span className="text-lg italic text-[#e0a06a]">{row.label[locale]}</span>
                <span className="text-right">
                  <span className="type-mix-light block text-2xl">{formatBrl(row.price, locale)}</span>
                  <BookLink locale={locale} service={row.label[locale]} className="text-[#e0a06a]" />
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-xl border-l border-[#e0a06a] pl-4 text-[13px] leading-relaxed text-white/65">
            {tx(
              locale,
              "Pacotes mensais: use as aulas em qualquer dia do mês; o que não for usado expira. A programação está nesta seção de",
              "Monthly packs: use the classes on any day of the month; what is not used expires. The weekly schedule is in this",
            )}{" "}
            <a href="#yoga" className="underline underline-offset-2">
              {tx(locale, "yoga", "yoga section")}
            </a>
            .
          </p>
        </div>
      </section>

      <section id="massagens" className="bg-[#0c0c0c] text-[#f6efe6]">
        <div className="relative">
          <img
            src={massagemPhoto}
            alt={tx(locale, "Massagem sob luz vermelha", "Massage under red light")}
            className="h-[52vw] max-h-[560px] min-h-[280px] w-full object-cover object-[center_40%]"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0c0c0c] via-[#0c0c0c]/80 to-transparent px-5 pb-6 pt-24 md:px-8">
            <div className="mx-auto flex max-w-5xl flex-wrap items-end gap-x-4">
              <h2 className="type-mix-light text-5xl text-[#f3e6d4] md:text-7xl">
                {tx(locale, "Massagens", "Massages")}
              </h2>
              <span className="mb-2 text-2xl text-[#e0a06a]">|</span>
              <p className="mb-2 text-lg italic text-[#e0a06a] md:text-2xl">50 min</p>
            </div>
          </div>
        </div>
        <div className="mx-auto max-w-5xl px-5 pb-16 md:px-8">
          <p className="text-[16px] italic text-[#e0a06a]">
            {tx(locale, "Biografia escrita no toque.", "A biography written in touch.")}
          </p>
          <ul className="mt-6">
            {massages.map((item) => (
              <li key={item.name.pt} className="grid gap-3 border-t border-white/12 py-5 md:grid-cols-[minmax(0,16rem)_1fr] md:gap-10">
                <div>
                  <p className="text-xl italic text-[#e0a06a] md:text-2xl">
                    {item.name[locale]} <span className="text-[#f6efe6]/80">· {formatBrl(item.price, locale)}</span>
                  </p>
                  <BookLink locale={locale} service={item.name[locale]} className="mt-1 text-[#e0a06a]" />
                </div>
                <p className="max-w-md text-[14.5px] leading-relaxed text-white/75">{item.desc[locale]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="eventos" className="bg-[#d7bf9b]">
        <div className="grid grid-cols-3 items-end">
          <img src={fachada} alt={tx(locale, "Fachada da Mana House à noite", "Mana House facade at night")} className="h-36 w-full object-cover md:h-56" />
          <img src={lounge} alt={tx(locale, "Lounge com vista para o verde", "Lounge looking onto the trees")} className="h-44 w-full object-cover md:h-72" />
          <img src={salao} alt={tx(locale, "Sala com mesas e janelas em arco", "Room with tables and arched windows")} className="h-36 w-full object-cover md:h-56" />
        </div>
        <div className="mx-auto max-w-5xl px-5 py-12 md:px-8 md:py-16">
          <Eyebrow className="text-[#b7763e]">
            {tx(locale, "Mana House Events · fim de semana", "Mana House Events · weekend")}
          </Eyebrow>
          <h2 className="type-mix-light mt-3 max-w-3xl text-4xl leading-[1.02] md:text-6xl">
            {tx(locale, "O espaço é seu. A experiência é outra.", "The space is yours. The experience is something else.")}
          </h2>
          <div className="mt-6 flex flex-col gap-4 rounded-[1.2rem] bg-[#141414] px-6 py-6 text-[#f6efe6] md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-[#e7b089]">
                {tx(locale, "Locação social", "Social rental")}
              </p>
              <p className="mt-2 max-w-md text-[14.5px] leading-relaxed text-white/85">
                {tx(
                  locale,
                  "Até 8 horas · sábados e domingos · até 80 convidados ao mesmo tempo na área social",
                  "Up to 8 hours · Saturdays and Sundays · up to 80 guests at once in the social area",
                )}
              </p>
            </div>
            <div className="md:text-right">
              <p className="text-[12px] italic text-[#e7b089]">{tx(locale, "a partir de", "from")}</p>
              <p className="type-mix-light text-4xl md:text-5xl">{formatBrl(10000, locale)}</p>
              <BookLink locale={locale} service={tx(locale, "evento de fim de semana", "weekend event")} className="mt-2 text-[#f6efe6]" />
            </div>
          </div>
          <p className="mt-8 text-[11px] uppercase tracking-[0.18em] text-[#b7763e]">
            {tx(locale, "Quatro formas de viver a Casa", "Four ways to live the House")}
          </p>
          <ul className="mt-3">
            {eventTiers.map((tier) => (
              <li key={tier.name.pt} className="grid items-baseline gap-2 border-b border-[#1c1c1c]/15 py-4 md:grid-cols-[1fr_auto]">
                <div>
                  <p className="text-lg">{tier.name[locale]}</p>
                  <p className="mt-1 text-[13.5px] text-[#3a3128]">{tier.desc[locale]}</p>
                </div>
                <div className="md:text-right">
                  <p className="type-mix-light text-2xl">{formatBrl(tier.price, locale)}</p>
                  <BookLink locale={locale} service={tier.name[locale]} className="text-[#1c1c1c]" />
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-6 max-w-3xl space-y-2 text-[12.5px] leading-relaxed text-[#3a3128]">
            <p>
              <span className="text-[#1c1c1c]">{tx(locale, "Incluído em todos:", "Included in all:")}</span>{" "}
              {tx(
                locale,
                "uso das áreas sociais; 1 gerente, 1 recepcionista e 2 profissionais de limpeza da Mana House; limpeza de banheiros e áreas comuns, com produtos da Casa.",
                "use of the social areas; 1 manager, 1 receptionist and 2 Mana House cleaning staff; cleaning of bathrooms and common areas, with the House products.",
              )}
            </p>
            <p>
              {tx(
                locale,
                "Os pacotes para eventos de fim de semana começam em R$ 10.000, para até oito horas de duração.",
                "Weekend event packages start at R$10,000 for up to eight hours.",
              )}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#121212] px-5 py-14 text-[#f6efe6] md:px-8 md:py-16">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <Eyebrow className="text-[#e7b089]">
              {tx(locale, "Uma casa, muitos formatos", "One house, many formats")}
            </Eyebrow>
            <p className="text-[15px]">{tx(locale, "Sua ideia ganha espaço.", "Your idea gets room.")}</p>
          </div>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {formats.map((item) => (
              <li key={item.title.pt} className="rounded-2xl border border-white/20 px-5 py-5">
                <p className="text-lg">{item.title[locale]}</p>
                <p className="mt-1 text-[13.5px] leading-relaxed text-white/65">{item.desc[locale]}</p>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-[11px] uppercase tracking-[0.18em] text-[#e7b089]">
            {tx(locale, "Spa e recovery tech, quando contratados", "Spa and recovery tech, when booked")}
          </p>
          <ul className="mt-4 grid grid-cols-2 gap-6 md:grid-cols-4">
            {caps.map((cap) => (
              <li key={cap.n + cap.label.pt}>
                <p className="type-mix-light text-5xl text-[#f3e6d4]">{cap.n}</p>
                <p className="mt-1 text-[13px] leading-snug text-white/70">{cap.label[locale]}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-3xl text-[13.5px] leading-relaxed text-white/70">
            {tx(
              locale,
              "Em turnos supervisionados, operados só pela gerente da Mana House, conforme os protocolos da Casa. Aulas no mat com até 20 pessoas por turma.",
              "In supervised rotations, run only by the Mana House manager, following the House protocols. Mat classes with up to 20 people per group.",
            )}
          </p>
          <p className="mt-3 max-w-3xl text-[13.5px] leading-relaxed text-white/70">
            <span className="text-[#f6efe6]">{tx(locale, "Fora do pacote:", "Outside the package:")}</span>{" "}
            {tx(
              locale,
              "catering, bebidas, decoração, mobiliário, som, iluminação, audiovisual, instrutores e produção. Indicamos contatos para cotação direta.",
              "catering, drinks, decoration, furniture, sound, lighting, audiovisual, instructors and production. We can point you to contacts for a direct quote.",
            )}
          </p>
          <p className="mt-6 text-[15px]">
            {tx(locale, "Vamos criar algo juntos?", "Shall we make something together?")}{" "}
            <a href="mailto:info@manahouserio.com" className="underline underline-offset-2">
              info@manahouserio.com
            </a>
            <span className="text-white/40"> · </span>
            <a href="tel:+5521995232255" className="underline underline-offset-2">
              +55 21 99523-2255
            </a>
          </p>
          <div className="mt-8 grid grid-cols-3 gap-2 md:gap-3">
            <img src={fmtYoga} alt={tx(locale, "Aula de yoga na casa", "Yoga class in the house")} className="h-28 w-full rounded-md object-cover object-bottom md:h-40" />
            <img src={fmtSauna} alt={tx(locale, "Conversa na sauna", "Conversation in the sauna")} className="h-28 w-full rounded-md object-cover object-[center_30%] md:h-40" />
            <img src={fmtShower} alt={tx(locale, "Chuveiro de luz vermelha", "Red-light shower")} className="h-28 w-full rounded-md object-cover md:h-40" />
          </div>
        </div>
      </section>

      <section className="bg-[#d7bf9b] px-5 py-14 md:px-8 md:py-16">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <h2 className="type-mix-light text-4xl md:text-5xl">{tx(locale, "Vale-presente", "Gift card")}</h2>
            <p className="text-lg italic text-[#b7763e]">
              {tx(locale, "Recuperar é melhor a dois.", "Recovery is better together.")}
            </p>
          </div>
          <p className="mt-3 max-w-2xl text-[14.5px] leading-relaxed">
            {tx(
              locale,
              "Uma Recovery Hour, uma aula de Yoga, uma massagem ou um mês de associação, para dar a alguém. Válido por 3 meses. Na recepção.",
              "A Recovery Hour, a Yoga class, a massage or a month of membership, to give someone. Valid for 3 months. At reception.",
            )}
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {gifts.map((card) => (
              <li key={card.label.pt}>
                <div className={`relative aspect-[1.7/1] overflow-hidden rounded-xl px-4 py-4 ${card.tone} ${card.ink}`}>
                  <img
                    src={symbol}
                    alt=""
                    className="pointer-events-none absolute -bottom-6 -right-4 w-28 opacity-30"
                    style={{ filter: card.mark }}
                  />
                  <p className="text-[8px] uppercase tracking-[0.16em] opacity-80">Mana House</p>
                  <p className="mt-1 text-[8px] uppercase tracking-[0.12em] opacity-60">
                    {tx(locale, "Vale-presente", "Gift card")}
                  </p>
                  <p className="type-mix-light relative mt-4 max-w-[11rem] text-lg leading-tight">{card.title[locale]}</p>
                </div>
                <p className="mt-2 text-center text-[12.5px] text-[#3a3128]">{card.label[locale]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="relative flex min-h-[88svh] flex-col items-center justify-center overflow-hidden bg-[radial-gradient(90%_70%_at_80%_20%,#c45a28_0%,transparent_50%),radial-gradient(70%_60%_at_10%_90%,#7a140e_0%,transparent_46%),linear-gradient(165deg,#4a0c0a,#9a3018_55%,#c4622d)] px-6 py-24 text-center text-[#f6eadc]">
        <p className="rounded-full bg-[#141414] px-4 py-1.5 text-[12px] tracking-wide text-white">@manahouserio</p>
        <h2 className="type-mix-light mt-16 text-5xl md:text-7xl">
          {tx(locale, "A Casa te espera.", "The House is waiting.")}
        </h2>
        <img src={symbol} alt="" className="mt-20 w-16 opacity-90 [filter:brightness(0)_invert(1)]" />
        <p className="mt-4 text-[11px] uppercase tracking-[0.22em]">
          {tx(locale, "Rua Barão da Torre, 334A · Ipanema", "Rua Barão da Torre, 334A · Ipanema")}
        </p>
      </section>

      <a
        href={whatsappHref(sessionMessage(locale))}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={sessionMessage(locale)}
        className="group fixed bottom-6 right-6 z-40 grid size-[4.5rem] place-items-center rounded-full bg-[#141414] text-[#f6eadc] shadow-lg transition hover:bg-[#2a2420]"
      >
        <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-full bg-[#f4eee6] px-4 py-2 text-sm text-[#1c1c1c] opacity-0 shadow-md transition duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
          {sessionMessage(locale)}
        </span>
        <svg viewBox="0 0 24 24" className="size-8" fill="currentColor" aria-hidden>
          <path d="M20.5 3.5A11 11 0 0 0 2.1 16.8L1 22.5l5.9-1.1A11 11 0 0 0 20.5 3.5Zm-8.5 17a9.1 9.1 0 0 1-4.6-1.3l-.3-.2-3.5.7.7-3.4-.2-.3A9.1 9.1 0 1 1 12 20.5Zm5-6.8c-.3-.1-1.6-.8-1.8-.9s-.4-.1-.6.1-.7.9-.8 1-.3.2-.6.1a7.4 7.4 0 0 1-2.2-1.4 8.2 8.2 0 0 1-1.5-1.9c-.2-.3 0-.4.1-.6l.4-.5.2-.3a.5.5 0 0 0 0-.5c0-.1-.6-1.4-.8-1.9s-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 12 12 0 0 0 4.5 4 15 15 0 0 0 1.5.6 3.6 3.6 0 0 0 1.7.1 2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.6-.3Z" />
        </svg>
      </a>
    </div>
  );
}
