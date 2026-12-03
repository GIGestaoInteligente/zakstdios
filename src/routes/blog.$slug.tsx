import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { posts, t } from "../data/content";
import { useLocale } from "../hooks/use-locale";

export const Route = createFileRoute("/blog/$slug")({
  component: ArticlePage,
});

function ArticlePage() {
  const { slug } = Route.useParams();
  const locale = useLocale();
  const local = posts.find((post) => post.slug === slug);
  const [remote, setRemote] = useState<{ title: string; excerpt: string; content: string } | null>(null);
  const [checked, setChecked] = useState(Boolean(local));

  useEffect(() => {
    if (local) return;
    let active = true;
    supabase
      .from("blog_posts")
      .select("title,excerpt,content")
      .eq("slug", slug)
      .eq("published", true)
      .maybeSingle()
      .then(({ data }) => {
        if (!active) return;
        if (data) {
          setRemote({
            title: data.title,
            excerpt: data.excerpt ?? "",
            content: data.content ?? "",
          });
        }
        setChecked(true);
      });
    return () => {
      active = false;
    };
  }, [local, slug]);

  useEffect(() => {
    const title = local ? t(local.title, locale) : remote?.title;
    if (title) document.title = `${title} · Mana House`;
  }, [local, locale, remote]);

  if (!local && !checked) {
    return <p className="px-6 py-24 text-muted-foreground">{locale === "pt" ? "Carregando..." : "Loading..."}</p>;
  }

  if (!local && !remote) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-24">
        <h1 className="text-4xl">{locale === "pt" ? "Artigo não encontrado" : "Article not found"}</h1>
        <Link to="/blog" className="mt-6 inline-block underline underline-offset-2">
          {locale === "pt" ? "Voltar aos artigos" : "Back to articles"}
        </Link>
      </div>
    );
  }

  const title = local ? t(local.title, locale) : remote?.title ?? "";
  const excerpt = local ? t(local.excerpt, locale) : remote?.excerpt ?? "";
  const content = local ? "" : remote?.content ?? "";

  return (
    <article className="mx-auto max-w-3xl px-6 py-16 md:py-24">
      <Link to="/blog" className="text-sm uppercase tracking-[0.18em] text-primary">
        {locale === "pt" ? "Conteúdo" : "Journal"}
      </Link>
      <h1 className="mt-4 text-4xl md:text-5xl">{title}</h1>
      {local ? (
        <p className="mt-3 text-sm text-muted-foreground">
          {local.date} · {local.read} {locale === "pt" ? "de leitura" : "read"}
        </p>
      ) : null}
      <p className="mt-8 text-lg leading-relaxed">{excerpt}</p>
      {content ? <div className="mt-6 whitespace-pre-wrap text-base leading-relaxed">{content}</div> : null}
    </article>
  );
}
