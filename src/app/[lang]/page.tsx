import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HomeMotion } from "@/components/home/motion";
import { MapThumb, KidsThumb, DashboardThumb } from "@/components/home/thumbnails";
import { Icon } from "@/components/ui/icons";
import { localePath } from "@/i18n/config";
import { t } from "@/i18n/format";
import { getI18n } from "@/i18n/server";
import { weekLabel } from "@/lib/format";
import { PRIVACY_RULES } from "@/lib/privacy";
import { getDataRange } from "@/lib/queries";

export async function generateMetadata(): Promise<Metadata> {
  const { dict } = await getI18n();
  return { title: dict.landing.metaTitle };
}

const TOOLS = [
  { key: "map", path: "/community", Thumb: MapThumb },
  { key: "kids", path: "/kids", Thumb: KidsThumb },
  { key: "dashboard", path: "/dashboard", Thumb: DashboardThumb },
] as const;

export default async function HomePage() {
  const { locale, dict } = await getI18n();
  const { landing: l, home } = dict;
  const range = await getDataRange();

  return (
    <HomeMotion>
      <section className="bg-brand-sky/50">
        <div className="mx-auto max-w-[90rem] px-4 py-14 sm:px-6 sm:py-20">
          <Image data-hero src="/brand/sickkids-logo.png" alt={l.logoAlt} width={600} height={180} priority className="h-12 w-auto sm:h-14" />
          <p data-hero className="mt-10 text-xs font-semibold uppercase tracking-wider text-brand-royal">
            {l.eyebrow}
          </p>
          <h1 data-hero className="mt-2 max-w-3xl text-balance text-4xl font-bold tracking-tight text-brand-blueberry sm:text-5xl">
            {l.title}
          </h1>
          <p data-hero className="mt-4 max-w-2xl text-lg text-text-muted">
            {l.lead}
          </p>
          {range && (
            <p data-hero className="mt-5 inline-flex items-center gap-2 rounded-full bg-surface px-3.5 py-1.5 text-sm font-medium text-text-muted ring-1 ring-border">
              <Icon name="activity" className="size-4 text-brand-royal" />
              {t(l.latest, { week: weekLabel(range.latest, locale, dict.common.weekLabel) })}
            </p>
          )}
        </div>
      </section>

      <div className="mx-auto max-w-[90rem] space-y-20 px-4 py-14 sm:px-6">
        <section aria-labelledby="tools-heading">
          <h2 id="tools-heading" className="text-2xl font-bold tracking-tight">
            {l.toolsTitle}
          </h2>
          <p className="mt-1 text-text-muted">{l.toolsLead}</p>
          <ul className="mt-6 grid gap-5 md:grid-cols-3">
            {TOOLS.map(({ key, path, Thumb }) => {
              const tool = l.tools[key];
              return (
                <li key={key} data-card className="flex">
                  <Link
                    href={localePath(locale, path)}
                    className="group flex w-full flex-col rounded-[var(--radius-card)] bg-surface p-4 shadow-card ring-1 ring-border/70 transition duration-200 hover:-translate-y-1 hover:shadow-raised hover:ring-brand-royal/40 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                  >
                    <Thumb />
                    <span className="mt-5 px-3 text-xs font-semibold uppercase tracking-wider text-brand-royal">{tool.audience}</span>
                    <span className="mt-1 px-3 text-2xl font-bold tracking-tight text-text">{tool.title}</span>
                    <span className="mt-2 flex-1 px-3 text-text-muted">{tool.body}</span>
                    <span className="mt-6 inline-flex items-center gap-2 px-3 pb-2 font-semibold text-brand-royal">
                      {tool.cta}
                      <Icon name="arrowRight" className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        <section id="how" aria-labelledby="how-heading" data-reveal className="scroll-mt-24">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-royal">{home.how.eyebrow}</p>
          <h2 id="how-heading" className="mt-1 text-2xl font-bold tracking-tight">
            {home.how.title}
          </h2>
          <ol className="mt-6 grid gap-4 md:grid-cols-3">
            {home.how.steps.map((s, i) => (
              <li key={s.title} className="rounded-[var(--radius-card)] bg-surface p-6 shadow-card ring-1 ring-border/70">
                <span className="grid size-8 place-items-center rounded-full bg-brand-sky text-sm font-bold text-brand-blueberry">{i + 1}</span>
                <h3 className="mt-4 font-semibold">{s.title}</h3>
                <p className="mt-1 text-sm text-text-muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="calc-heading" data-reveal className="rounded-[var(--radius-card)] bg-brand-blueberry p-8 text-white sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-white/70">{l.calc.eyebrow}</p>
          <h2 id="calc-heading" className="mt-1 text-2xl font-bold tracking-tight">
            {l.calc.title}
          </h2>
          <dl className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {l.calc.items.map((item) => (
              <div key={item.title}>
                <dt className="font-semibold">{item.title}</dt>
                <dd className="mt-1 text-sm text-white/85">{t(item.body, { minTests: PRIVACY_RULES.public.minTests })}</dd>
              </div>
            ))}
          </dl>
          <Link href={localePath(locale, "/about")} className="mt-8 inline-flex items-center gap-2 font-semibold underline underline-offset-4">
            {l.calc.link}
            <Icon name="arrowRight" className="size-4" />
          </Link>
        </section>
      </div>
    </HomeMotion>
  );
}
