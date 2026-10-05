import logoFull from "../assets/MANAHOUSE_Full-C.svg";
import hero from "../assets/mana-house-em-breve.webp";

export function ComingSoon() {
  return (
    <main className="relative h-[100svh] min-h-[32rem] w-full overflow-hidden bg-black text-white">
      <img
        src={hero}
        alt="Pele molhada após ritual de recuperação na Mana House"
        width={819}
        height={1024}
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover object-[55%_42%]"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/25 to-black/65"
        aria-hidden
      />

      <div className="relative z-10 flex h-full flex-col items-center justify-between px-6 py-10 text-center md:py-14">
        <img
          src={logoFull}
          alt="Mana House"
          width={3191}
          height={1440}
          className="-my-6 h-auto w-[15rem] brightness-0 invert md:-my-8 md:w-[20rem]"
        />

        <div className="flex flex-col items-center">
          <h1 className="type-mix-light text-[3.25rem] uppercase leading-none tracking-[0.08em] sm:text-7xl md:text-8xl">
            Em breve
          </h1>
          <p className="type-sans-medium mt-5 text-xs uppercase tracking-[0.32em] text-white/85 md:text-sm">
            Coming Soon
          </p>
        </div>

        <div className="flex flex-col items-center">
          <p className="type-sans-medium text-[11px] uppercase tracking-[0.22em] text-white md:text-xs">
            Recovery, ritual and belonging
          </p>
          <p className="type-sans-medium mt-2 text-[10px] uppercase tracking-[0.18em] text-white/75 md:text-[11px]">
            Ipanema · Rio de Janeiro
          </p>
        </div>
      </div>
    </main>
  );
}
