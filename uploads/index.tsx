import { createFileRoute } from "@tanstack/react-router";
import heroImg from "@/assets/sd1.jpg";
import sd2 from "@/assets/sd2.jpg";
import sd3 from "@/assets/sd3.jpg";
import sd4 from "@/assets/sd4.jpg";
import saudeImg from "@/assets/banner-saude-digital.png";
import labImg from "@/assets/banner-laboratorio-dados.jpg";
import culturaImg from "@/assets/banner-cultura-inovacao.jpg";
import dash1 from "@/assets/dash1.png";
import dash2 from "@/assets/dash2.png";
import logoImip from "@/assets/logo-imip.png.asset.json";

export const Route = createFileRoute("/")({
  component: Landing,
});

/* ---------- Inline SVG icons ---------- */
const Icon = ({ d, className = "" }: { d: string; className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`h-6 w-6 ${className}`}
    aria-hidden="true"
  >
    <path d={d} />
  </svg>
);
const icons = {
  heart: "M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z",
  device: "M4 5h16v11H4zM2 20h20M9 16v4M15 16v4",
  chip: "M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3M6 6h12v12H6z",
  spark: "M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8",
  shield: "M12 3l8 3v6c0 5-3.5 8.5-8 9-4.5-.5-8-4-8-9V6z",
  scale: "M12 3v18M5 7h14M5 7l-2 7a4 4 0 0 0 8 0L9 7M19 7l-2 7a4 4 0 0 0 8 0L21 7",
  doc: "M14 3H6v18h12V7zM14 3v4h4M9 13h6M9 17h4",
  arrow: "M5 12h14M13 6l6 6-6 6",
  users: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.87M16 3.13A4 4 0 0 1 16 11",
  graph: "M3 3v18h18M7 15l4-4 3 3 5-6",
  beaker: "M9 3h6M10 3v6L4 19a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-6-10V3M6 15h12",
  book: "M4 4h7a3 3 0 0 1 3 3v14a2 2 0 0 0-2-2H4zM20 4h-7a3 3 0 0 0-3 3v14a2 2 0 0 1 2-2h8z",
  globe: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18",
  flask: "M10 2v6L4 20a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-6-12V2M10 2h4",
};

/* ---------- Reusable bits ---------- */
function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
    >
      {children}
    </a>
  );
}

function Btn({
  href,
  variant = "primary",
  children,
}: {
  href: string;
  variant?: "primary" | "secondary" | "ghost" | "white";
  children: React.ReactNode;
}) {
  const base =
    "inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 will-change-transform";
  const styles = {
    primary:
      "bg-primary text-primary-foreground shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-elevated)] hover:-translate-y-0.5",
    secondary:
      "bg-secondary text-secondary-foreground shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-elevated)] hover:-translate-y-0.5",
    ghost:
      "bg-white/80 backdrop-blur text-foreground border border-border hover:border-primary/40 hover:text-primary",
    white:
      "bg-white text-primary shadow-[var(--shadow-elevated)] hover:-translate-y-0.5",
  } as const;
  return (
    <a href={href} className={`${base} ${styles[variant]}`}>
      {children}
      <Icon d={icons.arrow} className="h-4 w-4" />
    </a>
  );
}

function Eyebrow({
  children,
  variant = "blue",
  light,
}: {
  children: React.ReactNode;
  variant?: "blue" | "green";
  light?: boolean;
}) {
  return (
    <span
      className={`eyebrow ${variant === "green" ? "eyebrow-green" : ""} ${
        light ? "!border-white/30 !bg-white/10 !text-white" : ""
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {children}
    </span>
  );
}

/* ---------- Page ---------- */
function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* NAV */}
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
        <div className="container-imip flex h-16 items-center justify-between">
          <a href="#top" className="flex items-center gap-3">
            <img src={logoImip.url} alt="IMIP" className="h-10 w-auto" />
            <div className="hidden h-8 w-px bg-border sm:block" />
            <div className="hidden leading-tight sm:block">
              <div className="font-display text-base font-bold tracking-tight">Inovação IMIP</div>
            </div>
          </a>
          <nav className="hidden items-center gap-8 lg:flex">
            <NavLink href="#inovacao">Inovação</NavLink>
            <NavLink href="#saude-digital">Saúde Digital</NavLink>
            <NavLink href="#lab-ia">Lab IA</NavLink>
            <NavLink href="#cultura">Cultura</NavLink>
            <NavLink href="#nit">NIT</NavLink>
            <NavLink href="#projetos">Projetos</NavLink>
          </nav>
          <Btn href="#nit" variant="ghost">Acesse o NIT</Btn>
        </div>
      </header>

      {/* ============== HERO — full-bleed com imagem grande à direita ============== */}
      <section id="top" className="relative overflow-hidden">
        <div className="organic-blob -left-32 top-0 h-[600px] w-[600px] bg-secondary/30" />
        <div className="organic-blob -right-32 top-40 h-[700px] w-[700px] bg-primary/25" />

        <div className="container-imip relative grid gap-10 py-16 lg:grid-cols-12 lg:gap-10 lg:py-24">
          <div className="lg:col-span-6 lg:pt-8">
            <Eyebrow>Núcleo de Inovação Tecnológica · IMIP</Eyebrow>
            <h1 className="mt-6 text-5xl font-bold leading-[1.02] tracking-tight md:text-6xl xl:text-7xl">
              Inovação em saúde
              <span className="block bg-[var(--gradient-hero)] bg-clip-text text-transparent">
                com impacto no SUS
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              No IMIP, a inovação é eixo estratégico que une ensino, pesquisa,
              assistência e gestão para transformar o cuidado e fortalecer o
              Sistema Único de Saúde — com método, ética e impacto.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Btn href="#inovacao">Conheça a Inovação IMIP</Btn>
              <Btn href="#nit" variant="secondary">Acesse o NIT IMIP</Btn>
              <Btn href="#editais" variant="ghost">Editais e oportunidades</Btn>
            </div>
            <div className="mt-12 grid grid-cols-3 gap-4 border-t border-border pt-8 sm:gap-6">
              {[
                ["+50", "projetos ativos"],
                ["12", "linhas de pesquisa"],
                ["100%", "voltado ao SUS"],
              ].map(([n, l]) => (
                <div key={l}>
                  <div className="font-display text-3xl font-bold text-primary md:text-4xl">{n}</div>
                  <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Mosaico de imagens */}
          <div className="relative lg:col-span-6">
            <div className="absolute -inset-8 rounded-[3rem] bg-[var(--gradient-hero)] opacity-20 blur-3xl" />
            <div className="relative grid grid-cols-6 grid-rows-6 gap-3 lg:h-[600px]">
              <div className="col-span-4 row-span-4 overflow-hidden rounded-[2rem] border border-white/40 shadow-[var(--shadow-elevated)]">
                <img src={heroImg} alt="Equipe IMIP em discussão clínica com tecnologia" className="h-full w-full object-cover" />
              </div>
              <div className="col-span-2 row-span-2 overflow-hidden rounded-[1.5rem] border border-white/40 shadow-[var(--shadow-soft)]">
                <img src={sd2} alt="Atendimento" className="h-full w-full object-cover" loading="lazy" />
              </div>
              <div className="col-span-2 row-span-2 overflow-hidden rounded-[1.5rem] border border-white/40 shadow-[var(--shadow-soft)]">
                <img src={sd3} alt="Pesquisa clínica" className="h-full w-full object-cover" loading="lazy" />
              </div>
              <div className="col-span-3 row-span-2 overflow-hidden rounded-[1.5rem] border border-white/40 shadow-[var(--shadow-soft)]">
                <img src={sd4} alt="Cuidado humanizado" className="h-full w-full object-cover" loading="lazy" />
              </div>
              <div className="col-span-3 row-span-2 rounded-[1.5rem] bg-card p-5 shadow-[var(--shadow-elevated)]">
                <div className="flex h-full flex-col justify-between">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-secondary" />
                    <span className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">PD&I em Saúde</span>
                  </div>
                  <div>
                    <div className="font-display text-xl font-bold leading-tight">Tecnologia humanizada</div>
                    <div className="mt-1 text-xs text-muted-foreground">Ensino · Pesquisa · Assistência · Gestão</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* faixa de logos / vínculos */}
        <div className="border-y border-border bg-surface/60">
          <div className="container-imip flex flex-wrap items-center justify-between gap-6 py-5 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            <span>Vinculação institucional</span>
            <span className="text-foreground">SEPI</span>
            <span className="text-foreground">Superintendência IMIP</span>
            <span className="text-foreground">CGNIT</span>
            <span className="text-foreground">Ministério da Saúde</span>
            <span className="text-foreground">SUS</span>
          </div>
        </div>
      </section>

      {/* ============== O QUE É — pilares com card de imagem grande ============== */}
      <section id="inovacao" className="relative bg-[var(--gradient-soft)] py-24">
        <div className="container-imip">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow>O que é a Inovação IMIP</Eyebrow>
              <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
                Um eixo estratégico que <span className="text-primary">conecta</span> toda a instituição.
              </h2>
              <p className="mt-5 text-lg text-muted-foreground">
                Movimento institucional que integra ensino, pesquisa,
                assistência e gestão para gerar soluções reais para o SUS — com
                método, ética e impacto mensurável.
              </p>
              <div className="mt-8 overflow-hidden rounded-[2rem] border border-border shadow-[var(--shadow-elevated)]">
                <img src={culturaImg} alt="Equipe IMIP em colaboração" className="aspect-[4/3] w-full object-cover" loading="lazy" />
              </div>
            </div>

            <div className="grid auto-rows-fr gap-5 sm:grid-cols-2 lg:col-span-7">
              {[
                { i: "book" as const, t: "Ensino", d: "Formação de profissionais com mentalidade inovadora e visão científica.", c: "from-primary/10" },
                { i: "beaker" as const, t: "Pesquisa", d: "Estudos clínicos, translacionais e tecnológicos com aplicação no cuidado.", c: "from-secondary/10" },
                { i: "heart" as const, t: "Assistência", d: "Soluções que melhoram a experiência e os desfechos dos pacientes.", c: "from-secondary/10" },
                { i: "graph" as const, t: "Gestão", d: "Decisões orientadas por dados, processos e governança institucional.", c: "from-primary/10" },
              ].map((c) => (
                <div
                  key={c.t}
                  className={`group relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br ${c.c} to-card p-7 shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-elevated)]`}
                >
                  <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-primary/5 transition-transform duration-500 group-hover:scale-150" />
                  <div className="relative">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white text-primary shadow-[var(--shadow-soft)]">
                      <Icon d={icons[c.i]} />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-bold">{c.t}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.d}</p>
                  </div>
                </div>
              ))}
              {/* card destacado */}
              <div className="sm:col-span-2 rounded-2xl border border-primary/20 bg-[var(--gradient-card)] p-7 shadow-[var(--shadow-soft)]">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <Eyebrow variant="green">Impacto no SUS</Eyebrow>
                    <h3 className="mt-3 font-display text-2xl font-bold">Ciência aplicada que vira cuidado.</h3>
                    <p className="mt-1 text-sm text-muted-foreground">Da bancada à beira do leito — do projeto à política pública.</p>
                  </div>
                  <Btn href="#projetos" variant="primary">Ver projetos</Btn>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============== SAÚDE DIGITAL ============== */}
      <section id="saude-digital" className="py-24">
        <div className="container-imip">
          <div className="grid items-center gap-14 lg:grid-cols-12">
            <div className="relative lg:col-span-7">
              <div className="absolute -inset-6 rounded-[2.5rem] bg-secondary/20 blur-3xl" />
              <div className="relative grid grid-cols-5 gap-3">
                <div className="col-span-3 overflow-hidden rounded-[2rem] shadow-[var(--shadow-elevated)]">
                  <img src={saudeImg} alt="Profissional usando prontuário eletrônico" className="aspect-[4/5] w-full object-cover" loading="lazy" />
                </div>
                <div className="col-span-2 flex flex-col gap-3">
                  <div className="overflow-hidden rounded-[1.5rem] shadow-[var(--shadow-soft)]">
                    <img src={dash1} alt="Painel de indicadores clínicos" className="aspect-[4/3] w-full object-cover" loading="lazy" />
                  </div>
                  <div className="overflow-hidden rounded-[1.5rem] shadow-[var(--shadow-soft)]">
                    <img src={dash2} alt="Visualização de dados em saúde" className="aspect-[4/3] w-full object-cover" loading="lazy" />
                  </div>
                  <div className="rounded-[1.5rem] bg-secondary p-5 text-secondary-foreground shadow-[var(--shadow-soft)]">
                    <div className="font-display text-3xl font-bold">24/7</div>
                    <div className="mt-1 text-xs uppercase tracking-widest opacity-90">Telemedicina ativa</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <Eyebrow variant="green">Saúde Digital</Eyebrow>
              <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
                Transformação digital a serviço do <span className="text-secondary">cuidado</span>.
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Integramos prontuário eletrônico, telemedicina, sistemas
                clínicos e plataformas digitais para qualificar a assistência e
                ampliar o acesso.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  ["Prontuário eletrônico", "Informação clínica integrada e segura."],
                  ["Telemedicina", "Cuidado remoto qualificado e acessível."],
                  ["Sistemas clínicos", "Apoio a fluxos assistenciais críticos."],
                  ["Plataformas digitais", "Experiência centrada no paciente."],
                ].map(([t, d]) => (
                  <div
                    key={t}
                    className="flex gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-secondary/50"
                  >
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-secondary/15 text-secondary">
                      <Icon d={icons.device} className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold">{t}</div>
                      <div className="mt-0.5 text-xs text-muted-foreground">{d}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-2">
                {["Projetos", "Resultados e impacto", "Integração assistencial", "Parcerias"].map((c) => (
                  <span
                    key={c}
                    className="rounded-full border border-border bg-muted/60 px-3 py-1 text-xs font-medium text-muted-foreground"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============== LAB DE DADOS E IA — full bleed escuro ============== */}
      <section id="lab-ia" className="relative overflow-hidden py-28">
        <div className="absolute inset-0" style={{ background: 'var(--gradient-hero)' }} />
        <div className="organic-blob -right-20 top-10 h-[500px] w-[500px] bg-white/10" />
        <div className="organic-blob -left-20 bottom-0 h-[500px] w-[500px] bg-secondary/30" />

        <div className="container-imip relative text-white">
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Eyebrow light>Laboratório · Dados & IA</Eyebrow>
              <h2 className="mt-5 text-4xl font-bold leading-[1.05] text-white md:text-6xl">
                Dados que viram <span className="italic">decisão clínica</span>.
              </h2>
              <p className="mt-5 max-w-2xl text-lg text-white/85">
                O IMIP como produtor e usuário estratégico de dados — gerando
                evidências, modelos preditivos e ferramentas de apoio à decisão
                no fluxo do cuidado.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Btn href="#projetos" variant="white">Projetos do laboratório</Btn>
                <a href="#nit" className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-white/20">
                  Governança de dados (LGPD)
                </a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[2rem] border border-white/20 shadow-[var(--shadow-glow)]">
                <img src={labImg} alt="Visualização de IA em saúde" className="aspect-[4/3] w-full object-cover" loading="lazy" />
              </div>
            </div>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              { i: "chip" as const, t: "IA em saúde", d: "Modelos para diagnóstico, triagem e operações." },
              { i: "graph" as const, t: "Análise clínica", d: "Coortes, desfechos e indicadores de qualidade." },
              { i: "spark" as const, t: "Modelagem preditiva", d: "Antecipação de risco e otimização de recursos." },
              { i: "shield" as const, t: "Apoio à decisão", d: "Ferramentas integradas ao fluxo assistencial." },
            ].map((c) => (
              <div
                key={c.t}
                className="rounded-2xl border border-white/15 bg-white/[0.08] p-6 backdrop-blur-md transition-all hover:-translate-y-1 hover:bg-white/[0.13]"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-white">
                  <Icon d={icons[c.i]} />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-white">{c.t}</h3>
                <p className="mt-1.5 text-sm text-white/75">{c.d}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-2 text-xs text-white/80">
            {["Infraestrutura de dados", "Coortes clínicas", "MLOps em saúde", "Integração com pesquisa", "Ética e LGPD"].map((t) => (
              <span key={t} className="rounded-full border border-white/25 bg-white/10 px-3 py-1.5">
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ============== CULTURA DE INOVAÇÃO ============== */}
      <section id="cultura" className="bg-[var(--gradient-soft)] py-24">
        <div className="container-imip">
          <div className="grid items-center gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow variant="green">Cultura de Inovação</Eyebrow>
              <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
                Pessoas no centro da <span className="text-secondary">transformação</span>.
              </h2>
              <p className="mt-5 text-lg text-muted-foreground">
                Capacitações, trilhas formativas, chamadas internas e programas
                de incentivo que fortalecem o engajamento e o empreendedorismo
                em saúde.
              </p>
              <ul className="mt-8 space-y-3">
                {[
                  "Trilhas formativas em inovação em saúde",
                  "Chamadas internas e programas de incentivo",
                  "Empreendedorismo em saúde",
                  "Integração com Ensino e Recursos Humanos",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-3 rounded-xl bg-card p-3.5 shadow-[var(--shadow-soft)]">
                    <span className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-secondary text-white">
                      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 13l4 4L19 7" /></svg>
                    </span>
                    <span className="text-sm font-medium text-foreground">{t}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-6 gap-4">
                <div className="col-span-4 overflow-hidden rounded-[2rem] shadow-[var(--shadow-elevated)]">
                  <img src={culturaImg} alt="Workshop de inovação no IMIP" className="aspect-[4/3] w-full object-cover" loading="lazy" />
                </div>
                <div className="col-span-2 flex flex-col gap-4">
                  <div className="rounded-[1.5rem] bg-primary p-5 text-primary-foreground shadow-[var(--shadow-soft)]">
                    <div className="font-display text-3xl font-bold">+800</div>
                    <div className="mt-1 text-xs uppercase tracking-widest opacity-90">Profissionais formados</div>
                  </div>
                  <div className="overflow-hidden rounded-[1.5rem] shadow-[var(--shadow-soft)]">
                    <img src={sd4} alt="Engajamento das equipes" className="aspect-square w-full object-cover" loading="lazy" />
                  </div>
                </div>
                <div className="col-span-3 overflow-hidden rounded-[1.5rem] shadow-[var(--shadow-soft)]">
                  <img src={sd2} alt="Cuidado humanizado" className="aspect-[16/10] w-full object-cover" loading="lazy" />
                </div>
                <div className="col-span-3 rounded-[1.5rem] bg-card p-5 shadow-[var(--shadow-soft)]">
                  <Eyebrow variant="green">Empreender em saúde</Eyebrow>
                  <p className="mt-3 text-sm text-muted-foreground">
                    Conectamos pesquisadores e profissionais a parceiros, mentorias
                    e oportunidades para tirar ideias do papel.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============== NIT IMIP ============== */}
      <section id="nit" className="relative overflow-hidden py-24">
        <div className="organic-blob left-1/2 top-20 h-[500px] w-[500px] -translate-x-1/2 bg-primary/15" />
        <div className="organic-blob -right-32 bottom-20 h-[500px] w-[500px] bg-secondary/20" />
        <div className="container-imip relative">
          <div className="mx-auto max-w-3xl text-center">
            <Eyebrow>Núcleo de Inovação Tecnológica</Eyebrow>
            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
              NIT IMIP
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              O NIT estrutura a governança da inovação no IMIP — vinculado à
              SEPI, à Superintendência e à CGNIT — apoiando pesquisadores,
              parceiros e a sociedade na proteção, gestão e transferência de
              tecnologias em saúde.
            </p>
          </div>

          {/* ========== 6.1 SOBRE O NIT ========== */}
          <div className="mt-16">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px flex-1 bg-border" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Sobre o NIT</span>
              <span className="h-px flex-1 bg-border" />
            </div>

            <div className="grid gap-5 lg:grid-cols-12">
              <div className="lg:col-span-7 grid gap-5 sm:grid-cols-2">
                <div className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon d={icons.shield} />
                  </div>
                  <h4 className="mt-4 font-display text-lg font-bold">O que é o NIT</h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Estrutura institucional responsável por gerir a política de
                    inovação do IMIP, articulando pesquisa, propriedade
                    intelectual e transferência de tecnologia.
                  </p>
                </div>
                <div className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-secondary/15 text-secondary">
                    <Icon d={icons.heart} />
                  </div>
                  <h4 className="mt-4 font-display text-lg font-bold">Papel institucional</h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Promove a cultura de inovação, protege os ativos intangíveis
                    do IMIP e cria pontes entre o ambiente acadêmico, clínico e
                    o setor produtivo.
                  </p>
                </div>
                <div className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon d={icons.users} />
                  </div>
                  <h4 className="mt-4 font-display text-lg font-bold">Vinculação</h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Vinculado à <strong>SEPI</strong>, à <strong>CGNIT</strong> e à{" "}
                    <strong>Superintendência</strong> do IMIP, com diálogo
                    direto com instâncias estratégicas.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {["SEPI", "CGNIT", "Superintendência"].map((t) => (
                      <span key={t} className="rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-semibold text-primary">{t}</span>
                    ))}
                  </div>
                </div>
                <div className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-secondary/15 text-secondary">
                    <Icon d={icons.spark} />
                  </div>
                  <h4 className="mt-4 font-display text-lg font-bold">Competências</h4>
                  <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                    <li>• Gestão da propriedade intelectual</li>
                    <li>• Transferência de tecnologia</li>
                    <li>• Apoio a parcerias em PD&I</li>
                    <li>• Orientação ética e regulatória</li>
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative h-full overflow-hidden rounded-2xl border border-primary/20 bg-[var(--gradient-card)] p-7 shadow-[var(--shadow-soft)]">
                  <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary/10" />
                  <div className="relative">
                    <Eyebrow>Missão do NIT</Eyebrow>
                    <p className="mt-5 font-display text-2xl font-bold leading-tight text-ink">
                      Conectar ciência, tecnologia e cuidado para gerar
                      <span className="text-primary"> impacto real no SUS</span>.
                    </p>
                    <div className="mt-6 grid grid-cols-3 gap-4 border-t border-border pt-6">
                      {[["+30", "patentes"], ["+15", "softwares"], ["+40", "parcerias"]].map(([n, l]) => (
                        <div key={l}>
                          <div className="font-display text-2xl font-bold text-primary">{n}</div>
                          <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{l}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ========== 6.2 GOVERNANÇA ========== */}
          <div className="mt-20">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px flex-1 bg-border" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Governança da Inovação</span>
              <span className="h-px flex-1 bg-border" />
            </div>

            <div className="grid gap-5 lg:grid-cols-2">
              <div className="rounded-2xl border border-border bg-card p-7 shadow-[var(--shadow-soft)]">
                <div className="flex items-center gap-3">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon d={icons.scale} />
                  </div>
                  <h4 className="font-display text-xl font-bold">Estrutura de Governança</h4>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  Modelo institucional que articula instâncias estratégicas,
                  técnicas e operacionais para garantir transparência,
                  segurança jurídica e alinhamento com a missão do IMIP.
                </p>
                <div className="mt-5 space-y-2">
                  {[
                    ["Superintendência IMIP", "Instância estratégica"],
                    ["SEPI", "Secretaria de Pesquisa e Inovação"],
                    ["NIT", "Execução e gestão técnica"],
                  ].map(([t, d]) => (
                    <div key={t} className="flex items-center justify-between rounded-lg bg-muted/50 px-4 py-2.5">
                      <span className="text-sm font-semibold">{t}</span>
                      <span className="text-xs text-muted-foreground">{d}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-secondary/30 bg-secondary-soft/30 p-7 shadow-[var(--shadow-soft)]">
                <div className="flex items-center gap-3">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
                    <Icon d={icons.users} />
                  </div>
                  <h4 className="font-display text-xl font-bold">CGNIT</h4>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  Comitê Gestor do Núcleo de Inovação Tecnológica — instância
                  colegiada de deliberação que avalia projetos, define
                  prioridades de PD&I e aprova diretrizes da política de
                  inovação institucional.
                </p>
                <ul className="mt-5 space-y-2 text-sm">
                  {[
                    "Avaliação técnica de projetos de inovação",
                    "Deliberação sobre proteção de PI",
                    "Aprovação de parcerias estratégicas",
                    "Acompanhamento da política de inovação",
                  ].map((t) => (
                    <li key={t} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" />
                      <span className="text-foreground">{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* ========== 6.3 PROPRIEDADE INTELECTUAL ========== */}
          <div className="mt-20">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px flex-1 bg-border" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Propriedade Intelectual</span>
              <span className="h-px flex-1 bg-border" />
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {[
                {
                  i: "flask" as const,
                  t: "Patentes",
                  d: "Proteção de invenções, processos e produtos resultantes da pesquisa do IMIP, com apoio em todas as etapas do depósito junto ao INPI.",
                  tags: ["INPI", "Depósito", "Anterioridade"],
                  c: "primary",
                },
                {
                  i: "chip" as const,
                  t: "Software",
                  d: "Registro de programas de computador desenvolvidos no IMIP, garantindo titularidade institucional e segurança para distribuição.",
                  tags: ["Registro", "Código", "Licenciamento"],
                  c: "secondary",
                },
                {
                  i: "book" as const,
                  t: "Direitos Autorais",
                  d: "Proteção de obras intelectuais, materiais educativos, manuais e produções científicas elaboradas no âmbito institucional.",
                  tags: ["Obras", "Cessão", "Coautoria"],
                  c: "primary",
                },
              ].map((p) => (
                <div
                  key={p.t}
                  className="group relative overflow-hidden rounded-2xl border border-border bg-card p-7 shadow-[var(--shadow-soft)] transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-elevated)]"
                >
                  <div className={`absolute -right-12 -top-12 h-36 w-36 rounded-full ${p.c === "primary" ? "bg-primary/8" : "bg-secondary/10"} transition-transform duration-500 group-hover:scale-150`} />
                  <div className="relative">
                    <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${p.c === "primary" ? "bg-primary/10 text-primary" : "bg-secondary/15 text-secondary"}`}>
                      <Icon d={icons[p.i]} />
                    </div>
                    <h4 className="mt-5 font-display text-xl font-bold">{p.t}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.d}</p>
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {p.tags.map((t) => (
                        <span key={t} className="rounded-full border border-border bg-muted/60 px-2.5 py-1 text-[11px] font-medium text-muted-foreground">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ========== 6.4 DOCUMENTOS ========== */}
          <div className="mt-20">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px flex-1 bg-border" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Documentos do NIT</span>
              <span className="h-px flex-1 bg-border" />
            </div>

            <div className="rounded-3xl border border-border bg-[var(--gradient-soft)] p-8 shadow-[var(--shadow-soft)] md:p-10">
              <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                {[
                  { t: "Política Institucional de Inovação", d: "Diretrizes oficiais do IMIP", tag: "Política" },
                  { t: "Regimento Interno do NIT", d: "Estrutura e funcionamento", tag: "Regimento" },
                  { t: "Manual de Registro de Software", d: "Passo a passo do registro", tag: "Manual" },
                  { t: "Manual de Depósito de Patentes", d: "Guia para depósito no INPI", tag: "Manual" },
                  { t: "Modelos de NDA", d: "Termos de confidencialidade", tag: "Modelo" },
                  { t: "Acordos de Propriedade Intelectual", d: "Modelos institucionais", tag: "Modelo" },
                ].map((d) => (
                  <a
                    key={d.t}
                    href="#"
                    className="group flex items-start gap-3 rounded-xl border border-border bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[var(--shadow-soft)]"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon d={icons.doc} className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-secondary">{d.tag}</span>
                      </div>
                      <div className="mt-0.5 text-sm font-semibold leading-snug">{d.t}</div>
                      <div className="mt-0.5 text-xs text-muted-foreground">{d.d}</div>
                    </div>
                    <Icon d={icons.arrow} className="mt-2 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Serviços do NIT */}
          <div className="mt-16 rounded-3xl border border-border bg-[var(--gradient-card)] p-8 shadow-[var(--shadow-soft)] md:p-12">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <Eyebrow>Serviços institucionais</Eyebrow>
                <h3 className="mt-3 text-3xl font-bold md:text-4xl">Como o NIT apoia você</h3>
              </div>
              <a href="#editais" className="text-sm font-semibold text-primary hover:underline">
                Ver editais e oportunidades →
              </a>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {[
                "Gestão da propriedade intelectual",
                "Apoio a editais e captação de recursos",
                "Avaliação técnica de projetos",
                "Estruturação de parcerias em PD&I",
                "Orientação regulatória e ética",
                "Transferência de tecnologia",
              ].map((s, i) => (
                <div
                  key={s}
                  className="group flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-all hover:border-primary/40 hover:shadow-[var(--shadow-soft)]"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 font-display text-sm font-bold text-primary">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <span className="text-sm font-medium">{s}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============== AÇÕES INSTITUCIONAIS / PROJETOS ============== */}
      <section id="projetos" className="bg-surface py-24">
        <div className="container-imip">
          <div className="mx-auto max-w-3xl text-center">
            <Eyebrow variant="green">Ações institucionais</Eyebrow>
            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
              Projetos de inovação em destaque
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Projetos por área temática, com resultados mensuráveis e impacto
              direto no cuidado às pessoas atendidas pelo SUS.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              { img: saudeImg, tag: "Saúde Digital", t: "Prontuário Integrado", d: "Unificação dos registros clínicos entre serviços assistenciais." },
              { img: labImg, tag: "Dados & IA", t: "Predição de Risco Materno", d: "Modelos preditivos para apoio à decisão obstétrica." },
              { img: culturaImg, tag: "Cultura", t: "Trilha PD&I", d: "Capacitação contínua de profissionais e pesquisadores." },
              { img: sd2, tag: "Assistência", t: "Telemedicina Pediátrica", d: "Ampliação do acesso especializado em rede." },
              { img: sd3, tag: "Pesquisa", t: "Ensaios Clínicos", d: "Estrutura para condução de ensaios multicêntricos." },
              { img: sd4, tag: "Gestão", t: "Indicadores Vivos", d: "Painéis em tempo real para apoio à gestão hospitalar." },
            ].map((p) => (
              <article
                key={p.t}
                className="group overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-soft)] transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-elevated)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img src={p.img} alt={p.t} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-primary">
                    {p.tag}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-lg font-bold">{p.t}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">{p.d}</p>
                  <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                    Saber mais <Icon d={icons.arrow} className="h-4 w-4" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============== CTA FINAL ============== */}
      <section id="editais" className="py-24">
        <div className="container-imip">
          <div className="relative overflow-hidden rounded-[2.5rem] p-10 shadow-[var(--shadow-elevated)] md:p-16" style={{ background: 'var(--gradient-hero)' }}>
            <div className="organic-blob -right-10 -top-10 h-[400px] w-[400px] bg-white/15" />
            <div className="organic-blob -bottom-20 -left-10 h-[400px] w-[400px] bg-secondary/30" />
            <div className="relative grid items-center gap-10 lg:grid-cols-2">
              <div className="text-white">
                <Eyebrow light>Editais e oportunidades</Eyebrow>
                <h2 className="mt-5 text-4xl font-bold leading-tight text-white md:text-6xl">
                  Vamos inovar juntos pelo SUS?
                </h2>
                <p className="mt-4 max-w-lg text-lg text-white/85">
                  Conheça projetos em destaque, áreas temáticas e os resultados
                  que estamos construindo com pesquisadores, parceiros e a
                  sociedade.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Btn href="#nit" variant="white">Falar com o NIT</Btn>
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-white/20"
                  >
                    Ver editais abertos
                  </a>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  ["Projetos em destaque", icons.spark],
                  ["Áreas temáticas", icons.beaker],
                  ["Resultados e impacto", icons.graph],
                  ["Parcerias em PD&I", icons.users],
                ].map(([t, d]) => (
                  <div
                    key={t}
                    className="rounded-2xl border border-white/20 bg-white/10 p-5 text-white backdrop-blur-md transition-transform hover:-translate-y-1"
                  >
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
                      <Icon d={d} className="h-5 w-5" />
                    </div>
                    <div className="mt-3 text-sm font-semibold">{t}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============== FOOTER ============== */}
      <footer className="border-t border-border bg-surface">
        <div className="container-imip py-14">
          <div className="grid gap-10 md:grid-cols-4">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3">
                <img src={logoImip.url} alt="IMIP" className="h-12 w-auto" />
                <div className="h-8 w-px bg-border" />
                <div className="font-display text-base font-bold">Inovação IMIP</div>
              </div>
              <p className="mt-4 max-w-md text-sm text-muted-foreground">
                Núcleo de Inovação Tecnológica do Instituto de Medicina Integral
                Prof. Fernando Figueira — humanização, ciência e tecnologia a
                serviço do SUS.
              </p>
            </div>
            <div>
              <div className="font-display text-sm font-semibold">Inovação</div>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li><a href="#inovacao" className="hover:text-primary">O que é</a></li>
                <li><a href="#saude-digital" className="hover:text-primary">Saúde Digital</a></li>
                <li><a href="#lab-ia" className="hover:text-primary">Lab Dados & IA</a></li>
                <li><a href="#cultura" className="hover:text-primary">Cultura</a></li>
              </ul>
            </div>
            <div>
              <div className="font-display text-sm font-semibold">NIT</div>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li><a href="#nit" className="hover:text-primary">Sobre o NIT</a></li>
                <li><a href="#nit" className="hover:text-primary">Governança</a></li>
                <li><a href="#nit" className="hover:text-primary">Documentos</a></li>
                <li><a href="#editais" className="hover:text-primary">Editais</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground">
            <span>© {new Date().getFullYear()} IMIP — Todos os direitos reservados.</span>
            <span>SEPI · Superintendência · CGNIT</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
