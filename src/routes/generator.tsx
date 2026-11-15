import { createFileRoute } from "@tanstack/react-router";
import { LockKeyhole } from "lucide-react";
import { FormEvent, useEffect, useState } from "react";

const GENERATOR_PASSWORD = "Coldplunge27";
const GENERATOR_SESSION_KEY = "mana-generator-access";

export const Route = createFileRoute("/generator")({
  head: () => ({
    meta: [
      { title: "Gerador tipográfico · Mana House" },
      {
        name: "description",
        content: "Crie composições tipográficas Mana House com os efeitos Heat e Cold.",
      },
    ],
  }),
  component: GeneratorPage,
});

function GeneratorPage() {
  const [unlocked, setUnlocked] = useState(false);
  const [password, setPassword] = useState("");
  const [invalidPassword, setInvalidPassword] = useState(false);

  useEffect(() => {
    setUnlocked(sessionStorage.getItem(GENERATOR_SESSION_KEY) === "granted");
  }, []);

  function unlock(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (password !== GENERATOR_PASSWORD) {
      setInvalidPassword(true);
      return;
    }

    sessionStorage.setItem(GENERATOR_SESSION_KEY, "granted");
    setInvalidPassword(false);
    setUnlocked(true);
  }

  if (!unlocked) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f4f0e8] px-6 text-[#26251f]">
        <form
          onSubmit={unlock}
          className="w-full max-w-sm border border-[#dcd7cd] bg-[#faf7f0] p-8 shadow-sm"
        >
          <div className="mb-8 flex h-11 w-11 items-center justify-center border border-[#dcd7cd]">
            <LockKeyhole size={19} aria-hidden="true" />
          </div>
          <p className="mb-2 text-xs uppercase tracking-[0.2em] text-[#6d6a61]">
            Mana House · Type Studio
          </p>
          <h1 className="mb-7 font-serif text-3xl">Acesso restrito</h1>
          <label htmlFor="generator-password" className="mb-2 block text-sm">
            Digite a senha para continuar
          </label>
          <input
            id="generator-password"
            type="password"
            autoComplete="current-password"
            autoFocus
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
              setInvalidPassword(false);
            }}
            aria-invalid={invalidPassword}
            aria-describedby={invalidPassword ? "generator-password-error" : undefined}
            className="h-12 w-full border border-[#dcd7cd] bg-white px-3 text-base outline-none focus:border-[#ad4a27]"
          />
          {invalidPassword && (
            <p id="generator-password-error" role="alert" className="mt-2 text-sm text-[#ad4a27]">
              Senha incorreta. Tente novamente.
            </p>
          )}
          <button
            type="submit"
            className="mt-5 h-12 w-full bg-[#26251f] text-sm text-white transition-colors hover:bg-[#ad4a27] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ad4a27]"
          >
            Entrar
          </button>
        </form>
      </main>
    );
  }

  return (
    <main className="fixed inset-0 bg-[#f4f0e8]">
      <iframe
        title="Gerador tipográfico Mana House"
        src="/Mana-House-Type-Studio-/index.html"
        className="block h-full w-full border-0"
      />
    </main>
  );
}
