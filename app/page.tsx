import Image from "next/image";
import Link from "next/link";
import {
  Sparkle,
  Ticket,
  Gift,
  Play,
  Star,
  Heart,
  ArrowRight
} from "lucide-react";

const sparkles = Array.from({ length: 26 }, (_, index) => ({
  id: index,
  size: Math.floor(Math.random() * 32) + 8,
  top: Math.random() * 100,
  left: Math.random() * 100,
  delay: Math.random() * 3
}));

const experiences = [
  {
    icon: <Sparkle className="size-6 text-mickey-yellow" />,
    title: "Magia Imersiva",
    description:
      "Passeie por cenários interativos inspirados nas animações clássicas e modernas do Mickey."
  },
  {
    icon: <Play className="size-6 text-mickey-red" />,
    title: "Estórias Exclusivas",
    description:
      "Descubra histórias inéditas contadas pelo próprio Mickey, com animações feitas para a web."
  },
  {
    icon: <Ticket className="size-6 text-mickey-yellow" />,
    title: "Eventos VIP",
    description:
      "Acesso antecipado a eventos especiais, meet & greet digital e experiências colecionáveis."
  }
];

const collectibleItems = [
  {
    title: "Coleção Vintage 1928",
    description: "Pôsteres numerados com impressão fine art e certificado digital.",
    color: "from-mickey-red to-[#ff5f5f]"
  },
  {
    title: "Edição Futurista",
    description:
      "Figuras iluminadas por LED com NFC para desbloquear histórias secretas no app.",
    color: "from-[#3b82f6] to-[#a855f7]"
  },
  {
    title: "Momentos em Família",
    description: "Álbum colaborativo para guardar memórias com filtros temáticos do Mickey.",
    color: "from-mickey-yellow to-[#f59e0b]"
  }
];

export default function Page() {
  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden">
      <div className="starfield">
        {sparkles.map((sparkle) => (
          <span
            key={sparkle.id}
            className="absolute bg-white/80 rounded-full blur-[1px]"
            style={{
              width: `${sparkle.size}px`,
              height: `${sparkle.size}px`,
              top: `${sparkle.top}%`,
              left: `${sparkle.left}%`,
              animationDelay: `${sparkle.delay}s`
            }}
          />
        ))}
      </div>
      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-8">
        <Link
          href="#hero"
          className="group flex items-center gap-3 rounded-full border border-mickey-black/10 bg-white/60 px-4 py-2 shadow-sm backdrop-blur transition hover:border-mickey-red hover:shadow-glow"
        >
          <div className="relative flex size-10 items-center justify-center rounded-full bg-mickey-red text-white font-display text-2xl">
            M
          </div>
          <div className="flex flex-col">
            <span className="font-display text-lg text-mickey-black leading-none">
              Mickey Magic
            </span>
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-mickey-black/60">
              Experiência Oficial
            </span>
          </div>
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-semibold text-mickey-black/80 md:flex">
          <a className="hover:text-mickey-red transition" href="#experiencias">
            Experiências
          </a>
          <a className="hover:text-mickey-red transition" href="#colecionaveis">
            Colecionáveis
          </a>
          <a className="hover:text-mickey-red transition" href="#magia">
            Magia
          </a>
          <a className="hover:text-mickey-red transition" href="#newsletter">
            Clube
          </a>
        </nav>
        <Link
          href="#newsletter"
          className="group hidden items-center gap-2 rounded-full bg-mickey-black px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-mickey-red md:flex"
        >
          Entrar no Clube
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </header>

      <section
        id="hero"
        className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col gap-16 px-6 pb-24 pt-12 md:flex-row md:items-center md:gap-24 md:pb-32"
      >
        <div className="flex flex-1 flex-col gap-8">
          <div className="inline-flex items-center gap-2 self-start rounded-full bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-mickey-red shadow shadow-mickey-red/10 backdrop-blur">
            <Star className="size-4" />
            Magia 2024
          </div>
          <h1 className="max-w-2xl font-display text-5xl leading-[1.05] text-mickey-black md:text-6xl">
            Descubra um universo encantado com o{" "}
            <span className="text-mickey-red">Mickey</span> como seu guia.
          </h1>
          <p className="max-w-xl text-lg text-mickey-black/80">
            Uma plataforma imersiva com histórias interativas, colecionáveis exclusivos e
            eventos mágicos. Viva aventuras em família, desbloqueie conteúdos raros e celebre a
            alegria que atravessa gerações.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Link
              href="#magia"
              className="flex items-center justify-center gap-2 rounded-full bg-mickey-red px-6 py-3 text-base font-semibold text-white shadow-glow transition hover:-translate-y-0.5 hover:shadow-glow"
            >
              Explorar magia
              <Sparkle className="size-4" />
            </Link>
            <Link
              href="#experiencias"
              className="flex items-center justify-center gap-2 rounded-full border border-mickey-black/10 bg-white/70 px-6 py-3 text-base font-semibold text-mickey-black shadow-sm backdrop-blur transition hover:border-mickey-red hover:text-mickey-red"
            >
              Conhecer experiências
            </Link>
          </div>
          <div className="grid gap-6 rounded-2xl border border-white/60 bg-white/80 p-6 shadow-lg shadow-mickey-red/10 backdrop-blur-md sm:grid-cols-3">
            <div className="flex flex-col">
              <span className="font-display text-3xl text-mickey-black">+250k</span>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-mickey-black/60">
                Famílias encantadas
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-display text-3xl text-mickey-red">92%</span>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-mickey-black/60">
                Sorriso garantido
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-display text-3xl text-mickey-black">36</span>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-mickey-black/60">
                Experiências inéditas
              </span>
            </div>
          </div>
        </div>
        <div className="relative flex flex-1 items-center justify-center">
          <div className="absolute -inset-10 rounded-full bg-gradient-to-br from-mickey-red/10 via-mickey-yellow/30 to-white blur-3xl" />
          <div className="relative flex w-full max-w-lg flex-col items-center gap-6 rounded-3xl border border-white/70 bg-white/80 p-6 shadow-xl backdrop-blur">
            <div className="relative w-full overflow-hidden rounded-2xl bg-gradient-to-br from-mickey-red via-mickey-black to-mickey-yellow shadow-glow">
              <Image
                src="/mickey-silhouette.svg"
                alt="Sombra estilizada do Mickey"
                className="object-contain p-6"
                width={420}
                height={420}
                priority
              />
            </div>
            <div className="flex w-full flex-col gap-4 rounded-2xl border border-mickey-black/5 bg-mickey-cream/80 p-5 shadow-inner">
              <div className="flex items-center gap-3">
                <Heart className="size-8 text-mickey-red" />
                <div>
                  <p className="font-display text-2xl text-mickey-black">Momento Mágico</p>
                  <p className="text-xs uppercase tracking-[0.2em] text-mickey-black/50">
                    Compartilhe alegria
                  </p>
                </div>
              </div>
              <p className="text-sm text-mickey-black/80">
                “O Mickey nos lembra que a magia acontece quando sorrimos juntos.
                Prepare-se para criar memórias inesquecíveis.”
              </p>
              <div className="flex items-center gap-4 rounded-xl bg-white/80 p-3 text-xs font-semibold tracking-[0.2em] text-mickey-black/60">
                <span className="flex size-10 items-center justify-center rounded-full bg-mickey-yellow text-mickey-black">
                  01
                </span>
                Aperte o play na imaginação e descubra uma nova aventura a cada semana.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="experiencias"
        className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-24 md:pb-32"
      >
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-display text-4xl text-mickey-black md:text-5xl">
              Experiências pensadas para cada fã.
            </h2>
            <p className="mt-3 max-w-2xl text-base text-mickey-black/70">
              Do primeiro encontro com o Mickey às aventuras que despertam nostalgia nos fãs
              mais antigos, todo momento foi criado para espalhar magia.
            </p>
          </div>
          <Link
            href="#newsletter"
            className="inline-flex items-center gap-2 rounded-full border border-mickey-black/10 bg-white/70 px-5 py-3 text-sm font-semibold text-mickey-black shadow-sm backdrop-blur transition hover:border-mickey-red hover:text-mickey-red"
          >
            Receber agenda exclusiva
            <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {experiences.map((experience) => (
            <div
              key={experience.title}
              className="group relative flex h-full flex-col gap-6 overflow-hidden rounded-3xl border border-white/70 bg-white/80 p-6 shadow-lg shadow-mickey-red/5 backdrop-blur transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="absolute -right-10 -top-10 size-32 rounded-full bg-mickey-red/5 blur-3xl transition group-hover:bg-mickey-red/10" />
              <div className="flex size-12 items-center justify-center rounded-2xl bg-mickey-black/90 text-white">
                {experience.icon}
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="font-display text-2xl text-mickey-black">
                  {experience.title}
                </h3>
                <p className="text-sm text-mickey-black/75">{experience.description}</p>
              </div>
              <button className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-mickey-black/70 transition hover:text-mickey-red">
                Saber mais
                <ArrowRight className="size-4" />
              </button>
            </div>
          ))}
        </div>
      </section>

      <section
        id="magia"
        className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-24 md:pb-32"
      >
        <div className="relative overflow-hidden rounded-3xl border border-white/80 bg-gradient-to-br from-white via-[#fff5db] to-[#ffe2c0] p-10 shadow-2xl shadow-mickey-red/20">
          <div className="absolute -left-24 top-10 size-72 rounded-full bg-mickey-red/20 blur-3xl" />
          <div className="absolute -right-10 bottom-0 size-64 rounded-full bg-mickey-yellow/30 blur-3xl" />
          <div className="relative grid gap-10 md:grid-cols-[1.2fr,1fr] md:items-center">
            <div className="flex flex-col gap-6">
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-mickey-black px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-white shadow-lg">
                Clube da Magia
              </span>
              <h2 className="font-display text-4xl text-mickey-black md:text-5xl">
                Um passe anual para o mundo encantado do Mickey.
              </h2>
              <p className="text-base text-mickey-black/75">
                Assine para receber capítulos inéditos, experiências em realidade aumentada,
                colecionáveis digitais e convites para transmissões ao vivo com a turminha mais
                alegre do planeta.
              </p>
              <ul className="grid gap-4 text-sm text-mickey-black/80 sm:grid-cols-2">
                <li className="flex items-start gap-3 rounded-2xl bg-white/70 p-4 shadow-sm backdrop-blur">
                  <span className="mt-1 rounded-full bg-mickey-red/10 p-2 text-mickey-red">
                    <Sparkle className="size-4" />
                  </span>
                  Histórias em vídeo lançadas todas as quartas-feiras.
                </li>
                <li className="flex items-start gap-3 rounded-2xl bg-white/70 p-4 shadow-sm backdrop-blur">
                  <span className="mt-1 rounded-full bg-mickey-red/10 p-2 text-mickey-red">
                    <Gift className="size-4" />
                  </span>
                  Presentes digitais colecionáveis para toda a família.
                </li>
                <li className="flex items-start gap-3 rounded-2xl bg-white/70 p-4 shadow-sm backdrop-blur">
                  <span className="mt-1 rounded-full bg-mickey-red/10 p-2 text-mickey-red">
                    <Play className="size-4" />
                  </span>
                  Realidade aumentada para transformar qualquer espaço em palco mágico.
                </li>
                <li className="flex items-start gap-3 rounded-2xl bg-white/70 p-4 shadow-sm backdrop-blur">
                  <span className="mt-1 rounded-full bg-mickey-red/10 p-2 text-mickey-red">
                    <Ticket className="size-4" />
                  </span>
                  Prioridade em ingressos e meet & greet interativo ao vivo.
                </li>
              </ul>
            </div>
            <div className="relative flex flex-col gap-6 rounded-3xl border border-mickey-black/5 bg-white/80 p-8 shadow-xl backdrop-blur">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-mickey-black/50">
                    Vantagens
                  </p>
                  <p className="font-display text-3xl text-mickey-black">Plano Dream</p>
                </div>
                <span className="rounded-full bg-mickey-red px-4 py-2 text-sm font-semibold text-white shadow-lg">
                  Popular
                </span>
              </div>
              <div className="text-5xl font-semibold text-mickey-black">
                R$ 29<span className="text-base text-mickey-black/60">/mês</span>
              </div>
              <ul className="flex flex-col gap-3 text-sm text-mickey-black/75">
                <li>🎬 Episódios semanais com finais alternativos escolhidos por você</li>
                <li>📦 Kit de boas-vindas físico com surpresa secreta</li>
                <li>🌟 Acesso antecipado a experiências híbridas em parques parceiros</li>
                <li>🎁 Benefícios para até 5 perfis dentro da mesma família</li>
              </ul>
              <Link
                href="#newsletter"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-mickey-black px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-mickey-red"
              >
                Quero fazer parte
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        id="colecionaveis"
        className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-24 md:pb-32"
      >
        <div className="mb-10 flex flex-col gap-4 text-center">
          <h2 className="font-display text-4xl text-mickey-black md:text-5xl">
            Colecionáveis criados para brilhar.
          </h2>
          <p className="mx-auto max-w-3xl text-base text-mickey-black/70">
            Cada peça é acompanhada de ativação digital com NFC, realidade aumentada e easter
            eggs escondidos pelo Mickey para você descobrir com amigos.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {collectibleItems.map((item) => (
            <article
              key={item.title}
              className="group relative overflow-hidden rounded-3xl border border-white/60 bg-white/90 shadow-lg shadow-mickey-red/10 transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div
                className={`h-40 bg-gradient-to-br ${item.color} opacity-90 transition group-hover:scale-105`}
              />
              <div className="flex flex-col gap-3 p-6">
                <h3 className="font-display text-2xl text-mickey-black">{item.title}</h3>
                <p className="text-sm text-mickey-black/70">{item.description}</p>
                <button className="mt-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-mickey-red transition hover:text-mickey-black">
                  Quero reservar
                  <ArrowRight className="size-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        id="newsletter"
        className="relative z-10 mx-auto w-full max-w-4xl px-6 pb-32"
      >
        <div className="relative overflow-hidden rounded-3xl border border-white/80 bg-white/90 p-10 text-center shadow-2xl shadow-mickey-red/20 backdrop-blur">
          <div className="absolute -top-20 right-1/2 h-40 w-40 translate-x-1/2 rounded-full bg-mickey-yellow/40 blur-3xl" />
          <div className="absolute -bottom-24 left-16 h-48 w-48 rounded-full bg-mickey-red/20 blur-3xl" />
          <div className="relative flex flex-col items-center gap-6">
            <Star className="size-10 text-mickey-red" />
            <h2 className="font-display text-4xl text-mickey-black md:text-5xl">
              Receba magia direto na sua caixa de entrada.
            </h2>
            <p className="max-w-2xl text-base text-mickey-black/70">
              Cadastre-se para ter acesso antecipado às novas aventuras, conteúdos colecionáveis e
              convites exclusivos. O Mickey promete enviar apenas boas notícias!
            </p>
            <form className="flex w-full flex-col gap-4 sm:flex-row sm:gap-3">
              <input
                type="text"
                name="name"
                placeholder="Seu nome"
                className="w-full rounded-full border border-mickey-black/10 bg-white/70 px-6 py-3 text-sm text-mickey-black shadow-sm outline-none transition focus:border-mickey-red focus:ring-2 focus:ring-mickey-red/30"
              />
              <input
                type="email"
                name="email"
                placeholder="Seu melhor e-mail"
                className="w-full rounded-full border border-mickey-black/10 bg-white/70 px-6 py-3 text-sm text-mickey-black shadow-sm outline-none transition focus:border-mickey-red focus:ring-2 focus:ring-mickey-red/30"
              />
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-mickey-red px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-glow sm:w-auto"
              >
                Entrar no clube
                <ArrowRight className="size-4" />
              </button>
            </form>
            <p className="text-xs text-mickey-black/60">
              Ao enviar, você concorda em receber conteúdos exclusivos e pode se descadastrar a
              qualquer momento.
            </p>
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/50 bg-white/70 px-6 py-8 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 text-sm text-mickey-black/70 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-full bg-mickey-black text-white font-display text-2xl">
              M
            </div>
            <div>
              <p className="font-display text-lg text-mickey-black">Mickey Magic</p>
              <p className="text-xs uppercase tracking-[0.3em] text-mickey-black/50">
                Ilumine cada sorriso
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.3em]">
            <a href="#experiencias" className="hover:text-mickey-red transition">
              Experiências
            </a>
            <a href="#colecionaveis" className="hover:text-mickey-red transition">
              Colecionáveis
            </a>
            <a href="#magia" className="hover:text-mickey-red transition">
              Clube da Magia
            </a>
            <a href="#newsletter" className="hover:text-mickey-red transition">
              Contato
            </a>
          </div>
          <p className="text-xs text-mickey-black/60">
            © {new Date().getFullYear()} Mickey Magic. Um tributo à alegria de histórias que
            inspiram gerações.
          </p>
        </div>
      </footer>
    </main>
  );
}
