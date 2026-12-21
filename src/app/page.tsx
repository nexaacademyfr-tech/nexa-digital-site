
const services = [
  {
    number: "01",
    icon: "⌘",
    title: "Développement Web",
    description:
      "Création de sites web modernes, professionnels et adaptés à vos besoins.",
    tags: ["Sites web", "Applications", "Solutions digitales"],
  },
  {
    number: "02",
    icon: "✳",
    title: "Design Graphique",
    description:
      "Des créations visuelles uniques pour donner une identité forte à votre marque.",
    tags: ["Logo", "Flyers", "Identité visuelle"],
  },
  {
    number: "03",
    icon: "▤",
    title: "Formation Numérique",
    description:
      "Développez vos compétences et maîtrisez les outils du monde numérique.",
    tags: ["Informatique", "Compétences", "Formation"],
  },
  {
    number: "04",
    icon: "↗",
    title: "Marketing Digital",
    description:
      "Développez votre présence en ligne et touchez une audience plus large.",
    tags: ["Réseaux sociaux", "Stratégie", "Visibilité"],
  },
  {
    number: "05",
    icon: "◉",
    title: "Création de Contenu",
    description:
      "Des contenus créatifs et engageants pour valoriser votre activité.",
    tags: ["Vidéo", "Photographie", "Contenu digital"],
  },
  {
    number: "06",
    icon: "↗",
    title: "Trading Futures & Forex",
    description:
      "Un service d'accompagnement et de formation autour des marchés Futures et Forex, de l'analyse technique et des principes de gestion des risques.",
    tags: ["Futures", "Forex", "Analyse des marchés"],
  },
  {
    number: "07",
    icon: "▤",
    title: "Correspondance Administrative",
    description:
      "Rédaction professionnelle de lettres administratives, courriers, rapports et autres documents adaptés à vos besoins.",
    tags: ["Lettres administratives", "Courriers", "Rédaction professionnelle"],
  },
];

const advantages = [
  {
    number: "01",
    title: "Créativité",
    description: "Des idées originales pour valoriser votre image.",
  },
  {
    number: "02",
    title: "Innovation",
    description: "Des solutions modernes adaptées à vos ambitions.",
  },
  {
    number: "03",
    title: "Engagement",
    description: "Un accompagnement orienté vers vos objectifs.",
  },
];

const portfolioProjects = [
  {
    number: "01",
    category: "Développement Web",
    title: "Site web professionnel",
    description:
      "Un concept de site vitrine moderne pour présenter une entreprise, ses services et faciliter le contact avec ses clients.",
    icon: "⌘",
    tags: ["Web Design", "Responsive", "Interface"],
    gradient: "from-blue-600/40 via-indigo-500/20 to-cyan-400/10",
    label: "WEB DESIGN",
  },
  {
    number: "02",
    category: "Design Graphique",
    title: "Identité visuelle",
    description:
      "Un concept d'identité de marque avec une direction artistique cohérente, des couleurs modernes et une présentation professionnelle.",
    icon: "✳",
    tags: ["Branding", "Logo", "Identité"],
    gradient: "from-violet-600/40 via-blue-500/20 to-fuchsia-400/10",
    label: "BRANDING",
  },
  {
    number: "03",
    category: "Création de Contenu",
    title: "Campagne publicitaire",
    description:
      "Un concept de communication visuelle destiné à promouvoir un produit ou un service sur les plateformes numériques.",
    icon: "▧",
    tags: ["Flyer", "Publicité", "Visuel"],
    gradient: "from-cyan-600/40 via-sky-500/20 to-blue-400/10",
    label: "CREATIVE DESIGN",
  },
  {
    number: "04",
    category: "Marketing Digital",
    title: "Présence sur les réseaux sociaux",
    description:
      "Un concept de stratégie digitale pour renforcer la visibilité d'une marque et développer sa communauté en ligne.",
    icon: "↗",
    tags: ["Social Media", "Stratégie", "Communication"],
    gradient: "from-indigo-600/40 via-purple-500/20 to-blue-400/10",
    label: "DIGITAL MARKETING",
  },
];

const navigation = [
  { label: "Accueil", href: "#accueil" },
  { label: "À propos", href: "#apropos" },
  { label: "Services", href: "#services" },
  { label: "Réalisations", href: "#realisations" },
  { label: "Contact", href: "#contact" },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#071426] text-white">
      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#071426]/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-10">
          <a href="#accueil" className="shrink-0">
            <span className="text-2xl font-black tracking-tight text-white">
              NEXA <span className="text-[#29A9F2]">DIGITAL</span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium text-gray-300 md:flex">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition hover:text-[#25A9F5]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="hidden rounded-full bg-[#168FE0] px-5 py-3 text-sm font-bold transition hover:bg-[#27A9F5] md:inline-flex"
          >
            Parlons de votre projet
          </a>

          {/* MENU MOBILE */}
          <details className="relative md:hidden">
            <summary className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-xl border border-white/15 bg-white/5 text-2xl text-white hover:bg-white/10 [&::-webkit-details-marker]:hidden">
              ☰
            </summary>

            <nav className="absolute right-0 top-14 z-50 w-64 rounded-2xl border border-white/10 bg-[#10243D] p-4 shadow-2xl">
              <div className="flex flex-col gap-1">
                {navigation.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="rounded-xl px-4 py-3 text-sm font-medium text-gray-200 transition hover:bg-blue-500/10 hover:text-[#29A9F2]"
                  >
                    {item.label}
                  </a>
                ))}
              </div>

              <a
                href="#contact"
                className="mt-3 flex justify-center rounded-full bg-[#168FE0] px-4 py-3 text-center text-sm font-bold transition hover:bg-[#27A9F5]"
              >
                Parlons de votre projet
              </a>
            </nav>
          </details>
        </div>
      </header>

      {/* HERO */}
      <section
        id="accueil"
        className="relative flex min-h-[680px] items-center overflow-hidden px-5 py-24 lg:px-10"
      >
        <div className="absolute -right-40 top-10 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[130px]" />
        <div className="absolute -left-40 bottom-0 h-[350px] w-[350px] rounded-full bg-cyan-500/10 blur-[110px]" />

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div>
            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-[#29B6F6]" />
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-200">
                Bienvenue chez NEXA DIGITAL
              </span>
            </div>

            <h1 className="max-w-2xl text-5xl font-black leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
              Transformez vos idées en{" "}
              <span className="bg-gradient-to-r from-[#28B6F5] to-[#657CFF] bg-clip-text text-transparent">
                solutions numériques.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-gray-400">
              Nous accompagnons les particuliers, les entrepreneurs et les
              organisations dans leur transformation numérique grâce à la
              créativité, la technologie et l'innovation.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#services"
                className="rounded-full bg-[#168FE0] px-8 py-4 font-bold shadow-lg shadow-blue-500/20 transition hover:-translate-y-1 hover:bg-[#27A9F5]"
              >
                Découvrir nos services →
              </a>

              <a
                href="#contact"
                className="rounded-full border border-white/20 px-8 py-4 font-semibold transition hover:border-blue-400 hover:bg-white/5"
              >
                Nous contacter
              </a>
            </div>

            <div className="mt-14 flex flex-wrap gap-8 border-t border-white/10 pt-8">
              <div>
                <p className="text-sm font-bold text-white">Créativité</p>
                <p className="mt-1 text-xs text-gray-500">
                  Des idées qui inspirent
                </p>
              </div>
              <div>
                <p className="text-sm font-bold text-white">Technologie</p>
                <p className="mt-1 text-xs text-gray-500">
                  Des solutions modernes
                </p>
              </div>
              <div>
                <p className="text-sm font-bold text-white">Innovation</p>
                <p className="mt-1 text-xs text-gray-500">
                  Un avenir numérique
                </p>
              </div>
            </div>
          </div>

          {/* VISUAL HERO */}
          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute inset-0 rounded-full bg-blue-500/20 blur-[90px]" />

            <div className="relative rounded-[35px] border border-white/10 bg-gradient-to-br from-[#142C4B] to-[#09182B] p-6 shadow-2xl shadow-blue-950/50 sm:p-10">
              <div className="mb-10 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-300">
                  Digital Innovation
                </span>
                <span className="rounded-full border border-blue-400/30 px-3 py-1 text-xs text-blue-300">
                  NEXA
                </span>
              </div>

              <div className="relative flex aspect-square items-center justify-center">
                <div className="absolute h-[90%] w-[90%] rounded-full border border-blue-400/20" />
                <div className="absolute h-[70%] w-[70%] rounded-full border border-blue-400/30" />
                <div className="absolute h-[50%] w-[50%] rounded-full border border-blue-400/40" />

                <div className="relative flex h-44 w-44 items-center justify-center rounded-[35px] border border-blue-300/30 bg-gradient-to-br from-blue-500 to-indigo-700 shadow-2xl shadow-blue-500/40 sm:h-52 sm:w-52">
                  <div className="text-center">
                    <p className="text-5xl font-black tracking-tighter">
                      NEXA
                    </p>
                    <p className="mt-2 text-xs font-bold uppercase tracking-[0.3em] text-blue-100">
                      DIGITAL
                    </p>
                  </div>
                </div>

                <div className="absolute left-0 top-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-[#17375C] text-2xl text-blue-300 shadow-xl">
                  ◈
                </div>
                <div className="absolute right-0 top-20 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-[#17375C] text-2xl text-cyan-300 shadow-xl">
                  ⌘
                </div>
                <div className="absolute bottom-5 left-8 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-[#17375C] text-2xl text-indigo-300 shadow-xl">
                  ✳
                </div>
                <div className="absolute bottom-0 right-8 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-[#17375C] text-2xl text-sky-300 shadow-xl">
                  ↗
                </div>
              </div>

              <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-5 text-center">
                <p className="text-lg font-bold">
                  Connecter. Créer. Innover.
                </p>
                <p className="mt-2 text-sm text-gray-400">
                  Le numérique au service de vos ambitions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="apropos" className="bg-[#0B1B30] px-5 py-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-[#29A9F2]">
              Qui sommes-nous ?
            </p>

            <h2 className="text-4xl font-black leading-tight sm:text-5xl">
              Le numérique au service de{" "}
              <span className="text-[#29A9F2]">vos ambitions.</span>
            </h2>

            <p className="mt-7 leading-8 text-gray-400">
              NEXA DIGITAL est une entreprise de services numériques qui
              accompagne les particuliers, les entrepreneurs et les
              organisations dans leurs projets grâce à des solutions
              digitales, créatives et technologiques.
            </p>

            <p className="mt-5 leading-8 text-gray-400">
              De la conception de solutions web à la communication visuelle,
              en passant par le marketing digital, la création de contenu et
              la formation, nous mettons notre savoir-faire au service de vos
              objectifs. Notre ambition est de connecter les idées, créer des
              solutions et contribuer au développement de vos projets.
            </p>

            <a
              href="#contact"
              className="mt-9 inline-flex items-center gap-3 font-bold text-[#29A9F2] transition hover:gap-5"
            >
              En savoir plus <span>→</span>
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {advantages.map((item) => (
              <div
                key={item.number}
                className="rounded-3xl border border-white/10 bg-[#10243D] p-7 transition hover:-translate-y-1 hover:border-blue-400/40"
              >
                <span className="text-sm font-bold text-[#29A9F2]">
                  {item.number}
                </span>
                <h3 className="mt-8 text-xl font-bold">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-gray-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="px-5 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-[#29A9F2]">
              Ce que nous faisons
            </p>
            <h2 className="text-4xl font-black sm:text-5xl">
              Nos services <span className="text-[#29A9F2]">digitaux</span>
            </h2>
            <p className="mt-6 leading-8 text-gray-400">
              Des solutions numériques et des services professionnels pour
              développer votre activité, renforcer votre image et atteindre
              vos objectifs.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.number}
                className="group rounded-3xl border border-white/10 bg-[#0C1D32] p-8 transition duration-300 hover:-translate-y-2 hover:border-blue-400/50 hover:bg-[#102743]"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-3xl text-[#29A9F2] transition group-hover:bg-blue-500/20">
                    {service.icon}
                  </span>
                  <span className="text-sm font-bold text-gray-600">
                    {service.number}
                  </span>
                </div>

                <h3 className="mt-8 text-xl font-bold">{service.title}</h3>

                <p className="mt-4 min-h-[80px] text-sm leading-7 text-gray-400">
                  {service.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 px-3 py-2 text-xs text-gray-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* WHATSAPP - MESSAGE PERSONNALISÉ POUR CHAQUE SERVICE */}
                <a
                  href={`https://wa.me/50933419648?text=${encodeURIComponent(
                    `Bonjour NEXA DIGITAL, je souhaite obtenir des informations sur le service : ${service.title}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#29A9F2] transition group-hover:gap-4"
                >
                  Se renseigner sur WhatsApp <span>→</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 py-12 lg:px-10">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[35px] border border-blue-300/20 bg-gradient-to-r from-[#123B69] to-[#174E85] px-8 py-16 text-center sm:px-16">
          <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-blue-400/20 blur-[80px]" />
          <div className="relative">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-200">
              Votre prochain projet commence ici
            </p>
            <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-black sm:text-5xl">
              Donnons vie à vos idées ensemble.
            </h2>
            <p className="mx-auto mt-6 max-w-xl leading-8 text-blue-100/80">
              Vous avez un projet ou une idée ? Parlons-en et découvrons
              comment nous pouvons vous accompagner.
            </p>
            <a
              href="#contact"
              className="mt-9 inline-flex rounded-full bg-white px-8 py-4 font-bold text-[#0B2A4C] transition hover:-translate-y-1 hover:bg-blue-50"
            >
              Démarrer un projet →
            </a>
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section id="realisations" className="bg-[#0B1B30] px-5 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-[#29A9F2]">
              Notre portfolio
            </p>
            <h2 className="text-4xl font-black sm:text-5xl">
              Des idées qui prennent{" "}
              <span className="text-[#29A9F2]">forme.</span>
            </h2>
            <p className="mt-6 leading-8 text-gray-400">
              Découvrez quelques concepts créatifs illustrant notre approche
              du design, du développement web et de la communication digitale.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-2">
            {portfolioProjects.map((project) => (
              <article
                key={project.number}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-[#10243D] transition duration-300 hover:-translate-y-2 hover:border-blue-400/40"
              >
                {/* VISUEL DU PROJET */}
                <div
                  className={`relative flex aspect-[16/9] items-center justify-center overflow-hidden bg-gradient-to-br ${project.gradient}`}
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(41,169,242,0.16),transparent_65%)]" />
                  <div className="absolute left-6 top-6 rounded-full border border-white/20 bg-[#071426]/40 px-4 py-2 text-[10px] font-bold tracking-[0.2em] text-blue-100 backdrop-blur-md">
                    {project.label}
                  </div>

                  <div className="relative flex h-36 w-36 items-center justify-center rounded-[32px] border border-white/20 bg-[#071426]/50 text-7xl text-white shadow-2xl backdrop-blur-xl transition duration-500 group-hover:scale-110">
                    {project.icon}
                  </div>

                  <span className="absolute bottom-5 right-6 text-xs font-bold tracking-widest text-white/50">
                    NEXA DIGITAL
                  </span>
                </div>

                {/* INFORMATIONS DU PROJET */}
                <div className="p-7 sm:p-9">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-bold uppercase tracking-widest text-[#29A9F2]">
                      {project.category}
                    </span>
                    <span className="text-sm font-bold text-gray-600">
                      {project.number}
                    </span>
                  </div>

                  <h3 className="mt-5 text-2xl font-bold">
                    {project.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-gray-400">
                    {project.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-gray-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7 border-t border-white/10 pt-5">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-blue-300">
                      <span className="h-2 w-2 rounded-full bg-blue-400" />
                      Projet conceptuel — Démonstration
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 text-center">
            <p className="text-sm text-gray-400">
              Vous avez un projet similaire en tête ?
            </p>
            <a
              href="#contact"
              className="mt-5 inline-flex items-center gap-3 rounded-full bg-[#168FE0] px-8 py-4 font-bold transition hover:-translate-y-1 hover:bg-[#27A9F5]"
            >
              Créons votre projet ensemble →
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-[#0B1B30] px-5 py-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-[#29A9F2]">
              Contactez-nous
            </p>
            <h2 className="text-4xl font-black leading-tight sm:text-5xl">
              Parlons de votre{" "}
              <span className="text-[#29A9F2]">prochain projet.</span>
            </h2>
            <p className="mt-7 max-w-lg leading-8 text-gray-400">
              Une question, une idée ou un besoin spécifique ? Nous sommes
              disponibles pour échanger avec vous et étudier votre projet.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#10243D] p-8 sm:p-10">
            <h3 className="text-2xl font-bold">NEXA DIGITAL</h3>
            <p className="mt-3 text-sm leading-7 text-gray-400">
              Créativité • Technologie • Innovation
            </p>

            <div className="mt-8 space-y-5">
              {/* WHATSAPP */}
              <a
                href="https://wa.me/50933419648"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 border-b border-white/10 pb-5 transition hover:text-[#29A9F2]"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-500/10 text-xl text-green-400">
                  ◉
                </span>
                <div>
                  <p className="text-xs text-gray-500">WhatsApp</p>
                  <p className="mt-1 text-sm font-semibold">
                    +509 3341-9648
                  </p>
                  <p className="mt-1 text-xs text-gray-400">
                    Cliquez ici pour nous écrire
                  </p>
                </div>
              </a>

              {/* EMAIL */}
              <a
                href="mailto:nexacademyfr@gmail.com"
                className="flex items-center gap-4 border-b border-white/10 pb-5 transition hover:text-[#29A9F2]"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-xl text-[#29A9F2]">
                  ✉
                </span>
                <div>
                  <p className="text-xs text-gray-500">Email</p>
                  <p className="mt-1 text-sm font-semibold">
                    nexacademyfr@gmail.com
                  </p>
                  <p className="mt-1 text-xs text-gray-400">
                    Cliquez ici pour nous envoyer un email
                  </p>
                </div>
              </a>

              {/* FACEBOOK */}
              <a
                href="https://www.facebook.com/share/1A2cYxLiuP"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 border-b border-white/10 pb-5 transition hover:text-[#29A9F2]"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-xl font-bold text-[#29A9F2]">
                  f
                </span>
                <div>
                  <p className="text-xs text-gray-500">Facebook</p>
                  <p className="mt-1 text-sm font-semibold">NEXA DIGITAL</p>
                  <p className="mt-1 text-xs text-gray-400">
                    Visitez notre page Facebook
                  </p>
                </div>
              </a>
            </div>

            <a
              href="#accueil"
              className="mt-9 inline-flex w-full items-center justify-center rounded-full bg-[#168FE0] px-6 py-4 font-bold transition hover:bg-[#27A9F5]"
            >
              Retour à l'accueil ↑
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-5 py-9 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
          <div className="flex flex-col items-center sm:items-start">
            <p className="text-xl font-black tracking-tight text-white">
              NEXA <span className="text-[#29A9F2]">DIGITAL</span>
            </p>
            <p className="mt-2 text-xs text-gray-500">
              Connecter les idées, créer des solutions, bâtir l'avenir.
            </p>
            <a
              href="https://www.facebook.com/share/1A2cYxLiuP"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 text-sm font-semibold text-[#29A9F2] transition hover:text-white"
            >
              Suivez-nous sur Facebook →
            </a>
          </div>

          <p className="text-xs text-gray-500">
            © 2026 NEXA DIGITAL. Tous droits réservés.
          </p>
        </div>
      </footer>
    </main>
  );
}
