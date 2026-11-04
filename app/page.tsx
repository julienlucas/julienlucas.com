import { CalendarDays, Linkedin, Mail, Phone } from "lucide-react";
import ContactForm from "./components/ui/contact-form";
import ShootingproShowcase from "./components/ui/shootingpro-showcase";
import SectionWatermark from "./components/ui/section-watermark";
import YoutubeFeed from "./components/ui/youtube-feed";

function CvLogo({ src, alt, tile }: { src: string; alt: string; tile?: boolean }) {
  return (
    <span className={tile ? "cv-logo cv-logo-tile" : "cv-logo"} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} loading="lazy" />
    </span>
  );
}

const coverClients = [
  { src: "/iziwork.jpg", name: "iziwork" },
  { src: "/reezocar.png", name: "Reezocar", tile: true },
  { src: "/sewan.png", name: "Sewan Groupe", tile: true },
  { src: "/corum.svg", name: "CORUM l'Épargne", tile: true },
  { src: "/smartch.jpeg", name: "Smartch" },
];

/* Bandeau defilant : la liste est doublee pour que la boucle se referme
   sans saut, la seconde copie est invisible aux lecteurs d'ecran. */
function CoverTrust() {
  return (
    <div className="cover-trust">
      <p className="cover-trust-label">
        Développeur 5 ans en startups/scaleups, ils m&apos;avaient fait confiance
      </p>
      <div className="cover-trust-strip">
        <div className="cover-trust-track">
          {[...coverClients, ...coverClients].map((client, index) => {
            const copy = index >= coverClients.length;
            return (
              <span
                className="cover-trust-item"
                key={`${client.src}-${index}`}
                aria-hidden={copy ? true : undefined}
              >
                <span
                  className={
                    client.tile
                      ? "cover-trust-logo cover-trust-logo-tile"
                      : "cover-trust-logo"
                  }
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={client.src} alt="" />
                </span>
                {client.name}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* ─────────────────────  COVER  ───────────────────── */}
      <section className="profile-cover" id="cover">
        <div className="profile-cover-head">
          <span>Fullstack / AI Engineer / Forward Deployed Engineer</span>
          <span>Avignon, France</span>
        </div>

        <div className="profile-cover-stage">
          <div className="profile-cover-title">
            <div className="profile-cover-title-main">
              <h1 className="profile-h1">
                <span>Julien</span>
                <span style={{ color: "var(--accent)" }}>Lucas.</span>
              </h1>
              <ul className="profile-cover-pills">
                <li className="profile-cover-pill">Ingénierie IA appliquée</li>
                <li className="profile-cover-pill">Fullstack</li>
                <li className="profile-cover-pill">Produits IA</li>
              </ul>
              <p className="profile-tagline">
                Cinq ans d&apos;ingénierie front/fullstack en startups/scaleups. Aujourd&apos;hui je
                construis des{" "}
                <strong>
                  systèmes IA, de la R&amp;D jusqu&apos;à la prod et à
                  l&apos;échelle
                </strong>
                . Quatre produits IA en production déjà.
              </p>
              <a href="#contact" className="cover-cta">
                <span>Discuter d&apos;un projet</span>
                <span className="cover-cta-arrow" aria-hidden="true">
                  →
                </span>
              </a>
            </div>
            <CoverTrust />
          </div>
          <figure className="profile-portrait">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/julienlucas-c.jpg" alt="Julien Lucas, Avignon, 2026" />
            <figcaption>
              <span>Julien Lucas</span>
              <span>salut maman</span>
            </figcaption>
          </figure>
        </div>

        <div className="profile-cover-foot">
          <span className="cover-avail">
            <span className="cover-avail-dot" aria-hidden="true" />
            Disponible · Freelance ou CDI
          </span>
          <span>
            Basé à Avignon · Sur site 2-3 j/semaine : Aix, Marseille,
            Montpellier, Lyon, Paris
          </span>
          <span>Faites défiler ↓</span>
        </div>
      </section>

      {/* ─────────────────  I. PRESENT TENSE  ───────────────── */}
      <section
        className="profile-movement profile-tone-soft intro"
        id="aujourdhui"
      >
        <SectionWatermark>01</SectionWatermark>
        <div className="profile-inner intro-inner">
          <div className="profile-meta">
            <span>Partie I</span>
            <span>/</span>
            <span>Aujourd'hui</span>
          </div>

          <div className="intro-head">
            <div>
              <h2 className="intro-h2">
                Ce que j'ai
                <br />
                construis<span className="accent">.</span>
              </h2>
            </div>
            <div>
              <p className="intro-lede">
                Quatre produits IA en production construits de bout en bout
                seul. À côté,
                j'accompagne en freelance des équipes qui veulent construire un
                système IA en prod : agents, RAG, fine-tuning.
              </p>
            </div>
          </div>

          <div className="chapter-index">
            <div className="chapter-group-label">Mes produits en prod</div>
            <div className="project-row">
              {[
                {
                  href: "#produit-prospable",
                  logo: "/logos/prospable.png",
                  name: "Prospable.com",
                  state: "live",
                  sub: "SaaS · Fondateurs et petites équipes B2B",
                  desc: "Cold email IA sur signaux d'achat",
                },
                {
                  href: "#produit-agentic-search",
                  logo: "/logos/agentic-search.png",
                  name: "Agentic-search.cc",
                  state: "live",
                  sub: "SaaS · MCP et API REST",
                  desc: "RAG agentique sur vos documents",
                },
                {
                  href: "#produit-shootingpro",
                  monogram: "Sp",
                  name: "Shootingpro.co",
                  state: "live",
                  sub: "SaaS · Fine-tuning LoRA Flux 1",
                  desc: "Portraits IA",
                },
                {
                  href: "#produit-closechat",
                  monogram: "Cc",
                  name: "Closechat.co",
                  state: "paused",
                  sub: "SaaS · En pause",
                  desc: "Agent de qualification commerciale WhatsApp",
                },
              ].map((p) => (
                <a key={p.href} href={p.href} className="project-card">
                  <span className="project-card-top">
                    {p.logo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={p.logo}
                        alt=""
                        className="project-logo"
                        width={48}
                        height={48}
                      />
                    ) : (
                      <span className="project-logo project-logo-mono" aria-hidden="true">
                        {p.monogram}
                      </span>
                    )}
                    <span className="chapter-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </span>
                  <span className="project-name">{p.name}</span>
                  <span className="chapter-sub" data-state={p.state}>
                    {p.sub}
                  </span>
                  <span className="project-desc">{p.desc}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────  II. PRODUITS (aperçu)  ───────────────── */}
      <div className="products" id="mes-produits">
        <SectionWatermark>02</SectionWatermark>
        <div className="profile-inner-wide">
          <div className="cluster-header">
            <div className="profile-meta">
              <span>Partie II</span>
              <span>/</span>
              <span>Mes produits</span>
            </div>
            <h2 className="cluster-h2">
              Quatre produits IA développés
              <span className="accent">.</span>
            </h2>
            <p className="cluster-lede">
              Chacun est parti d'un problème que j'avais sous les yeux — modèle,
              back, front, paiement, monitoring. Construits seul, de bout en
              bout.
            </p>
          </div>

          <section className="product-section" id="produit-prospable">
            <span className="product-watermark" aria-hidden="true">
              01
            </span>
            <div className="product-grid">
              <div className="product-meta">
                <span className="product-eyebrow">
                  <span className="count">01</span>
                  <span className="tag">Prospection IA et automatisée</span>
                </span>
                <span className="brand-logo brand-logo-prospable">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/logos/prospable-mark.png" alt="" aria-hidden="true" />
                  Prospable
                </span>
                <h3 className="product-name">
                  Cold email et LinkedIn en autopilote
                </h3>
                <p className="product-tagline">
                  La prospection automatisée sur signaux d'intention et ICP
                  détectés sur LinkedIn, prospects enrichis, cold emails et MP
                  LinkedIn écrits selon le signal. Chauffe des boîtes en
                  continu. Achat de boîtes Google à 4,5€, domaines. Tout est là.
                </p>
                <dl className="product-audience">
                  <dt>Pour qui</dt>
                  <dd>Les fondateurs, équipes B2B et indépendants</dd>
                </dl>
                <div className="product-stats">
                  <div>
                    <div className="product-stat-value">300 / jour</div>
                    <div className="product-stat-label">
                      Emails ciblés envoyés en autopilote
                    </div>
                  </div>
                  <div>
                    <div className="product-stat-value">
                      Signaux d&apos;achat
                    </div>
                    <div className="product-stat-label">
                      Offres d&apos;emploi, nouveaux recrutements et autres
                      signaux
                    </div>
                  </div>
                </div>
                <div className="product-btns">
                  <a
                    href="https://prospable.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="product-btn"
                  >
                    Réserver une démo <span aria-hidden="true">→</span>
                  </a>
                  <span className="product-btn product-btn-ghost product-btn-label">
                    prospable.com
                  </span>
                </div>
              </div>
              <div className="product-visual product-live">
                <div className="product-frame">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/prospable-c.jpg"
                    alt="Tableau de bord Prospable"
                    className="product-shot"
                    width={2013}
                    height={1158}
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </section>

          <section className="product-section" id="produit-agentic-search">
            <span className="product-watermark" aria-hidden="true">
              02
            </span>
            <div className="product-grid product-grid-reversed">
              <div className="product-meta">
                <span className="product-eyebrow">
                  <span className="count">02</span>
                  <span className="tag">RAG agentique</span>
                </span>
                <span className="brand-logo brand-logo-agentic">
                  <span className="brand-logo-mark" aria-hidden="true">
                    <span>As</span>
                  </span>
                  <span>
                    Agentic <span className="brand-logo-serif">Search</span>
                  </span>
                </span>
                <h3 className="product-name">
                  La recherche agentique sur vos données
                </h3>
                <p className="product-tagline">
                  Un agent qui répond sur vos documents (PDF, rapports, contrats,
                  Drive, Notion, Slack) en citant la page exacte. Plutôt que de
                  lui servir des extraits découpés à l&apos;avance,{" "}
                  <strong>
                    j&apos;ai développé des outils de navigation que l&apos;agent
                    utilise lui-même
                  </strong>{" "}
                  : relancer la recherche, ouvrir un document, lire la page
                  entière, regarder le contexte autour. Serveur MCP et API REST.
                </p>
                <dl className="product-audience">
                  <dt>Pour qui</dt>
                  <dd>
                    Les équipes qui cherchent des réponses fiables dans leurs
                    documents
                  </dd>
                </dl>
                <div className="product-stats">
                  <div>
                    <div className="product-stat-value">88,1 %</div>
                    <div className="product-stat-label">
                      De bonnes réponses sur FinanceBench, contre 46 % pour un
                      RAG classique
                    </div>
                  </div>
                  <div>
                    <div className="product-stat-value">12 000 pages</div>
                    <div className="product-stat-label">
                      84 rapports SEC indexés ensemble, 135 questions
                      d&apos;analystes
                    </div>
                  </div>
                </div>
                <div className="product-btns">
                  <a
                    href="https://agentic-search.cc"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="product-btn"
                  >
                    Essayer gratuitement <span aria-hidden="true">→</span>
                  </a>
                  <span className="product-btn product-btn-ghost product-btn-label">
                    agentic-search.cc
                  </span>
                </div>
              </div>
              <div className="product-visual product-live">
                <div className="product-frame">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/agentic-search.png"
                    alt="Chat Agentic Search avec réponse sourcée"
                    className="product-shot"
                    width={2039}
                    height={1238}
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </section>

          <section className="product-section" id="produit-shootingpro">
            <span className="product-watermark" aria-hidden="true">
              03
            </span>
            <div className="product-grid">
              <div className="product-meta">
                <span className="product-eyebrow">
                  <span className="count">03</span>
                  <span className="tag">Portraits IA</span>
                </span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/logos/shootingpro.png"
                  alt="Shootingpro"
                  className="brand-logo brand-logo-shootingpro"
                  width={1282}
                  height={184}
                />
                <h3 className="product-name">
                  Génération de portraits pro avec modèles Flux
                </h3>
                <p className="product-tagline">
                  Quelques selfies en entrée, une série de portraits
                  professionnels en sortie — LinkedIn, CV, presse. Modèles Flux
                  fine-tunés en LoRA, sur un pipeline d'inférence GPU.
                </p>
                <dl className="product-audience">
                  <dt>Pour qui</dt>
                  <dd>
                    Les personnes à la recherche d&apos;un shooting
                    professionnel
                  </dd>
                </dl>
                <div className="product-stats">
                  <div>
                    <div className="product-stat-value">Flux 1</div>
                    <div className="product-stat-label">
                      Fine-tuné en LoRA, un modèle par client
                    </div>
                  </div>
                  <div>
                    <div className="product-stat-value">2025</div>
                    <div className="product-stat-label">
                      Mon premier produit IA
                    </div>
                  </div>
                </div>
                <div className="product-btns">
                  <a
                    href="https://shootingpro.co"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="product-btn"
                  >
                    Visiter le site <span aria-hidden="true">→</span>
                  </a>
                  <span className="product-btn product-btn-ghost product-btn-label">
                    shootingpro.co
                  </span>
                </div>
              </div>
              <div className="product-visual product-live">
                <ShootingproShowcase />
              </div>
            </div>
          </section>

          <section className="product-section" id="produit-closechat">
            <span className="product-watermark" aria-hidden="true">
              04
            </span>
            <div className="product-grid product-grid-reversed">
              <div className="product-meta">
                <span className="product-eyebrow">
                  <span className="count">04</span>
                  <span className="tag">Agent LangGraph</span>
                </span>
                <h3 className="product-name">
                  Agent de qualification commercial WhatsApp
                </h3>
                <p className="product-tagline">
                  Un agent LangGraph/LangChain branché sur l'API Meta WhatsApp
                  qui qualifie des leads dormants, encaisse les objections et
                  pose le RDV directement dans le calendrier du commercial.
                  Uniquement quand l'intérêt est réellement établi.
                </p>
                <dl className="product-audience">
                  <dt>Pour qui</dt>
                  <dd>Les entrepreneurs ayant une audience</dd>
                </dl>
                <div className="product-stats">
                  <div>
                    <div className="product-stat-value">BANT</div>
                    <div className="product-stat-label">
                      Scoring et gates avant toute prise de RDV
                    </div>
                  </div>
                </div>
                <div className="product-btns">
                  <a
                    href="https://closechat.co"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="product-btn"
                  >
                    Visiter le site <span aria-hidden="true">→</span>
                  </a>
                  <span className="product-btn product-btn-ghost product-btn-label">
                    closechat.co
                  </span>
                </div>
              </div>
              <div className="product-visual pv-1">
                <div className="pv-num">Produit 04 · 2026</div>
                <div className="pv-name">Closechat.co</div>
                <div className="pv-foot">
                  <span>En prod</span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* ─────────────────  II. THE FIRST LINE  ───────────────── */}
      <section className="profile-bleed profile-bleed-dark" id="parcours">
        <SectionWatermark>03</SectionWatermark>
        <div className="profile-bleed-grid">
          <div className="profile-bleed-img">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/jaimebien/IMG_7128.jpg" alt="Julien, hiver" />
            <div className="profile-bleed-cap">
              2025 · entre deux séssions de Claude
            </div>
          </div>
          <div className="profile-bleed-txt">
            <div className="profile-eb">Partie III / Mon parcours</div>
            <h3 className="profile-h3">
              <span>Cinq startups et scaleups.</span>{" "}
              <span className="profile-em">
                Intérim disruptée, telecom, épargne, e-learning
              </span>
            </h3>
            <p>
              Avant de passer à l&apos;IA j&apos;ai été développeur
              front/fullstack dont cinq ans en startups et scaleups.
            </p>
            <div className="bleed-cv" id="scale-ups">
              <dl className="profile-tick cv-logos cv-table-lead">
                <dt>
                  <CvLogo src="/iziwork.jpg" alt="iziwork" />
                  iziwork
                </dt>
                <dd>2020 — 2021</dd>
                <dt>
                  <CvLogo src="/reezocar.png" alt="Reezocar" tile />
                  Reezocar
                </dt>
                <dd>2021</dd>
                <dt>
                  <CvLogo src="/sewan.png" alt="Sewan Groupe" tile />
                  Sewan Groupe
                </dt>
                <dd>2021</dd>
                <dt>
                  <CvLogo src="/corum.svg" alt="Corum l'Épargne" tile />
                  Corum l&apos;Épargne
                </dt>
                <dd>2022</dd>
                <dt>
                  <CvLogo src="/smartch.jpeg" alt="Smartch" />
                  Smartch (Lead front-end)
                </dt>
                <dd>2022 — 2023</dd>
                <dt className="cv-total">Total</dt>
                <dd className="profile-accent-word">5 ans</dd>
              </dl>

              {/* Second tableau : la formation n'est pas une mission en
                  entreprise, elle a donc sa propre timeline plutot qu'une
                  ligne au milieu des scale-ups. */}
              <div className="bleed-cv-aside-table">
                <dl className="profile-tick cv-logos">
                  <dt>
                    <a
                      href="https://formation-cleanarchitecture.com"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Formateur architecture logicielle
                      <span className="cv-ext" aria-hidden="true">
                        ↗
                      </span>
                    </a>
                    <span className="cv-desc">
                      40 développeurs formés à l&apos;architecture hexagonale :
                      formation-cleanarchitecture.com. Formation à l&apos;event
                      driven architecture et à la stratégie de test en diamant.
                    </span>
                  </dt>
                  <dd>2023 — 2025</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────  FUNFACT: HOW I LEARNED IT  ───────────────── */}
      <section
        className="profile-funfact profile-funfact-split profile-tone-mid"
        id="certifications"
      >
        <SectionWatermark>04</SectionWatermark>
        <div className="profile-funfact-split-inner">
          <figure className="profile-funfact-figure">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/jaimebien/IMG_7181.jpg"
              alt="Vue dégagée, fin de journée"
            />
            <figcaption>1 an de fondamentaux IA · 2 certifications</figcaption>
          </figure>
          <div className="profile-funfact-content">
            <div className="profile-funfact-label">
              Partie IV / Mes certifications
            </div>
            <h3 className="profile-funfact-title">Certifications IA</h3>
            <p className="profile-funfact-body">
              J'ai eu envie d'aller plus loin que l'ingénierie logicielle. Parce
              qu'on ne construit pas en confiance en IA ce qu'on ne comprend pas.
            </p>
            <div className="cert-list">
              <article className="cert-item">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/deeplearning.png"
                  alt="DeepLearning.AI"
                  className="cert-logo cert-logo-dl"
                />
                <div className="cert-item-head">
                  <span className="cert-item-org">
                    Coursera × DeepLearning.AI
                  </span>
                  <span className="cert-item-date">nov. 2025 — janv. 2026</span>
                </div>
                <h4 className="cert-item-title">
                  <a
                    href="https://www.coursera.org/account/accomplishments/professional-cert/KMOYDJ75NIVJ"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Spécialisation PyTorch pour le Deep Learning
                    <span className="cert-item-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                </h4>
                <p className="cert-item-body">
                  Vision par ordinateur et architectures CNN, NLP, fine-tuning,
                  optimisation de modèles, PyTorch Lightning et Optuna,
                  déploiements ONNX et MLflow.
                </p>
              </article>
              <article className="cert-item">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/ibm.svg"
                  alt="IBM"
                  className="cert-logo cert-logo-ibm"
                />
                <div className="cert-item-head">
                  <span className="cert-item-org">Coursera × IBM</span>
                  <span className="cert-item-date">juin 2025 — sept. 2025</span>
                </div>
                <h4 className="cert-item-title">
                  <a
                    href="https://www.coursera.org/account/accomplishments/specialization/YHXXPPZ0KKZM"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    AI Engineering Professional Certificate — RAG et IA
                    agentique
                    <span className="cert-item-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                </h4>
                <p className="cert-item-body">
                  Agents IA, RAG, MM-RAG, RAG agentique, et fine-tuning de
                  modèles en DPO, PPO, LoRA, QLoRA, instruction-tuning et PEFT
                  avec Hugging Face.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────  VI. POCS / CASE STUDIES  ───────────────── */}
      <section
        className="profile-movement profile-tone-soft profile-no-dropcap"
        id="pocs"
      >
        <SectionWatermark>05</SectionWatermark>
        <div className="profile-inner-wide">
          <div className="profile-meta">
            <span>Partie V</span>
            <span>/</span>
            <span>POC</span>
          </div>
          <h2 className="profile-h2 profile-h2-sm">
            Proof of Concept
          </h2>

          <div className="poc-layout">
            <div className="poc-layout-main">
              <div className="poc-list">
                <div className="poc-list-row">
                  <a
                    href="https://mm-rag-styleanalyzer.up.railway.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="poc-list-item"
                  >
                    <span className="poc-list-num">N° 01 · RAG Multimodal</span>
                    <div className="poc-list-body">
                      <h3 className="poc-list-title">
                        Recommandation de tenues par image
                      </h3>
                      <span className="poc-list-stack">MM-RAG + ConvNext</span>
                    </div>
                  </a>
                  <a
                    href="https://github.com/julienlucas/mm-rag-fashionstyle-analyzer"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="poc-list-git"
                    aria-label="Voir sur GitHub — Recommandation de tenues par image"
                  >
                    Voir sur GitHub
                  </a>
                  <span className="poc-list-arrow" aria-hidden="true">
                    →
                  </span>
                </div>
                <div className="poc-list-row">
                  <a
                    href="https://pneumodiag.up.railway.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="poc-list-item"
                  >
                    <span className="poc-list-num">N° 02 · DeepLearning</span>
                    <div className="poc-list-body">
                      <h3 className="poc-list-title">
                        Diagnostic de pneumonies depuis une radio
                      </h3>
                      <span className="poc-list-stack">
                        Fine-tuning PyTorch
                      </span>
                    </div>
                  </a>
                  <a
                    href="https://github.com/julienlucas/pneumonia-diagnostic-assistant"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="poc-list-git"
                    aria-label="Voir sur GitHub — Diagnostic de pneumonies depuis une radio"
                  >
                    Voir sur GitHub
                  </a>
                  <span className="poc-list-arrow" aria-hidden="true">
                    →
                  </span>
                </div>
                <div className="poc-list-row">
                  <a
                    href="https://fakefinder-nanobananapro.up.railway.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="poc-list-item"
                  >
                    <span className="poc-list-num">N° 03 · DeepLearning</span>
                    <div className="poc-list-body">
                      <h3 className="poc-list-title">
                        Différenciateur images réelles vs IA (NanoBananaPro,
                        Flux, Midjourney, SD)
                      </h3>
                      <span className="poc-list-stack">
                        Fine-tuning PyTorch
                      </span>
                    </div>
                  </a>
                  <a
                    href="https://github.com/julienlucas/fake-detector-nanobananapro"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="poc-list-git"
                    aria-label="Voir sur GitHub — Différenciateur images réelles vs IA"
                  >
                    Voir sur GitHub
                  </a>
                  <span className="poc-list-arrow" aria-hidden="true">
                    →
                  </span>
                </div>
              </div>
            </div>
            <figure className="poc-layout-media">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/jaimebien/IMG_7160.jpg"
                alt="Coucher de soleil dans le Vaucluse"
              />
              <figcaption>Vaucluse · fin 2024</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ─────────────────  VII. YOUTUBE  ───────────────── */}
      <section
        className="profile-movement profile-tone-paper profile-no-dropcap"
        id="youtube"
      >
        <SectionWatermark>06</SectionWatermark>
        <div className="profile-inner-wide">
          <div className="profile-meta">
            <span>Partie VI</span>
            <span>/</span>
            <span>Sur YouTube</span>
          </div>
          <h2 className="profile-h2">
            J'ai vulgarisé sur Youtube,
            <span className="profile-em">12 000 abonnés</span>
          </h2>
          <YoutubeFeed />
          <div style={{ marginTop: 32 }}>
            <a
              href="https://www.youtube.com/@JulienLucas"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: "var(--mono)",
                fontSize: 12,
                letterSpacing: ".2em",
                textTransform: "uppercase",
                fontWeight: 700,
              }}
            >
              S'abonner à la chaîne →
            </a>
          </div>
        </div>
      </section>

      {/* ─────────────────  VIII. CONTACT  ───────────────── */}
      <section
        className="profile-movement profile-tone-deep profile-cta-section profile-no-dropcap"
        id="contact"
      >
        <SectionWatermark>07</SectionWatermark>
        <div className="profile-inner-wide">
          <div className="profile-meta">
            <span>Partie VII</span>
            <span>/</span>
            <span>Me contacter</span>
          </div>
          <h2 className="profile-h2">
            Un problème à résoudre&nbsp;?{" "}
            <span className="profile-em">Parlons-en.</span>
          </h2>

          {/* Sur le modele de gaetanwittebolle.com : le texte et les canaux
              de contact a gauche, le formulaire a droite. */}
          <div className="ct-layout">
            <div className="li-bill-right">
              <span className="li-bill-eyebrow">
                Ingénieur IA · Freelance ou CDI · Disponible
              </span>
              <p className="li-bill-body">
                Donnez-moi votre contexte ou votre prototype à industrialiser,
                je gère toute la chaîne (R&amp;D et cadrage, prototypage,
                industrialisation, évaluation et mesure des coûts de l&apos;IA,
                et scaling).
              </p>

              <ul className="ct-list">
                <li>
                  <a
                    href="https://www.linkedin.com/in/julien-lucas-jl/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ct-item ct-item-primary"
                  >
                    <span className="ct-ico">
                      <Linkedin size={17} strokeWidth={1.9} />
                    </span>
                    <span className="ct-body">
                      <span className="ct-chan">LinkedIn</span>
                      <span className="ct-val">in/julien-lucas-jl</span>
                      <span className="ct-note">
                        13K+ abonnés. Le plus simple pour engager la
                        conversation.
                      </span>
                    </span>
                    <span className="ct-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                </li>
                <li>
                  <a href="mailto:contact@julienlucas.com" className="ct-item">
                    <span className="ct-ico">
                      <Mail size={17} strokeWidth={1.9} />
                    </span>
                    <span className="ct-body">
                      <span className="ct-chan">Email</span>
                      <span className="ct-val">contact@julienlucas.com</span>
                      <span className="ct-note">
                        Pour un contexte détaillé, un cahier des charges.
                      </span>
                    </span>
                    <span className="ct-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                </li>
                <li>
                  <a href="tel:+33676095805" className="ct-item">
                    <span className="ct-ico">
                      <Phone size={17} strokeWidth={1.9} />
                    </span>
                    <span className="ct-body">
                      <span className="ct-chan">Téléphone pro</span>
                      <span className="ct-val">06 76 09 58 05</span>
                    </span>
                    <span className="ct-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://app.lemcal.com/@julienlucas"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ct-item"
                  >
                    <span className="ct-ico">
                      <CalendarDays size={17} strokeWidth={1.9} />
                    </span>
                    <span className="ct-body">
                      <span className="ct-chan">Réserver un créneau</span>
                      <span className="ct-val">
                        app.lemcal.com/@julienlucas
                      </span>
                      <span className="ct-note">
                        30 minutes pour cadrer votre besoin.
                      </span>
                    </span>
                    <span className="ct-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                </li>
              </ul>
            </div>
            <div className="ct-form-wrap">
              <span className="ct-form-title">Ou écrivez-moi ici</span>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
