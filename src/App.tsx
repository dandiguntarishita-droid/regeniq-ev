
import FounderSection from "./components/FounderSection";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Cpu,
  Leaf,
  Menu,
  ShieldCheck,
  Sun,
  Waves,
  X,
  Zap,
  Mail,
  Send,
  Target,
  FlaskConical,
  Handshake,
  ChevronRight,
} from "lucide-react";
import "./App.css";

type Page =
  | "home"
  | "technology"
  | "intelligence"
  | "research"
  | "about"
  | "founder"
  | "sustainability"
  | "partners"
  | "contact";

const navItems: { id: Page; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "technology", label: "Technology" },
  { id: "intelligence", label: "AI Intelligence" },
  { id: "research", label: "R&D Roadmap" },
  { id: "about", label: "About Us" },
  { id: "founder", label: "Founder & CEO" },
  { id: "sustainability", label: "Sustainability" },
  { id: "partners", label: "Partners" },
  { id: "contact", label: "Contact" },
];

const energySources = [
  {
    number: "01",
    icon: Zap,
    image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=1200&q=88",
    name: "Regenerative braking",
    tag: "MOTION → ENERGY",
    description:
      "Explore how compatible regenerative drive systems can recover part of a vehicle's kinetic energy during deceleration.",
  },
  {
    number: "02",
    icon: Sun,
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=88",
    name: "Solar integration",
    tag: "SUNLIGHT → ELECTRICITY",
    description:
      "Investigate vehicle-integrated solar surfaces and measure their potential contribution under real-world conditions.",
  },
  {
    number: "03",
    icon: Waves,
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=88",
    name: "Vibration harvesting",
    tag: "VIBRATION → LOW-POWER ENERGY",
    description:
      "Study electromagnetic energy harvesting for suitable low-power sensing and monitoring applications.",
  },
];

const milestones = [
  [
    "01",
    "Concept definition",
    "Define the problem, use cases and measurable requirements.",
  ],
  [
    "02",
    "System architecture",
    "Map energy paths, sensing, storage and protection boundaries.",
  ],
  [
    "03",
    "Subsystem prototyping",
    "Develop testable components and instrumentation.",
  ],
  [
    "04",
    "Bench testing",
    "Measure input, output, losses and operating conditions.",
  ],
  [
    "05",
    "Safety evaluation",
    "Review electrical protection and battery-system compatibility.",
  ],
  [
    "06",
    "Integration feasibility",
    "Evaluate interfaces and vehicle-level constraints.",
  ],
  [
    "07",
    "Controlled pilot",
    "Plan structured trials with suitable research or industry partners.",
  ],
  [
    "08",
    "Readiness assessment",
    "Review reliability, manufacturability and commercial feasibility.",
  ],
];

function navigate(page: Page) {
  if (window.location.hash === `#${page}`) {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  window.location.hash = page;
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="eyebrow">
      <span className="eyebrow-dot" />
      {children}
    </span>
  );
}

function Heading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function Button({
  children,
  onClick,
  secondary = false,
}: {
  children: React.ReactNode;
  onClick: () => void;
  secondary?: boolean;
}) {
  return (
    <button
      type="button"
      className={secondary ? "button button-secondary" : "button button-primary"}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

function Navbar({ page }: { page: Page }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [page]);

  return (
    <header className="navbar">
      <button
        type="button"
        className="brand"
        onClick={() => navigate("home")}
        aria-label="REGENIQ-EV home"
      >
        <img className="brand-logo-image" src="/regeniq-logo-round.png" alt="REGENIQ-EV logo" />
        <span className="brand-name brand-wordmark">
          REGENIQ<span>-EV</span>
          <small>RECOVER. RECHARGE. REINVENT.</small>
        </span>
      </button>

      <nav
        className={menuOpen ? "nav-links nav-open" : "nav-links"}
        aria-label="Main navigation"
      >
        {navItems.map((item) => (
          <button
            type="button"
            key={item.id}
            className={page === item.id ? "nav-link nav-active" : "nav-link"}
            onClick={() => navigate(item.id)}
          >
            {item.label}
          </button>
        ))}

        <Button onClick={() => navigate("contact")}>
          Collaborate <ArrowRight size={15} />
        </Button>
      </nav>

      <button
        type="button"
        className="menu-toggle"
        onClick={() => setMenuOpen((open) => !open)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div>
          <button
            type="button"
            className="brand"
            onClick={() => navigate("home")}
          >
            <img className="brand-logo-image" src="/regeniq-logo-round.png" alt="REGENIQ-EV logo" />
            <span className="brand-name brand-wordmark">
              REGENIQ<span>-EV</span>
              <small>RECOVER. RECHARGE. REINVENT.</small>
            </span>
          </button>

          <p className="footer-tagline">Recover. Recharge. Reinvent.</p>
          <p className="muted">
            Developing a more energy-aware future for electric mobility.
          </p>
        </div>

        <div className="footer-nav">
          <b>Explore</b>
          {navItems.slice(1, 6).map((item) => (
            <button
              type="button"
              key={item.id}
              onClick={() => navigate(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="footer-nav">
          <b>Connect</b>
          <button type="button" onClick={() => navigate("partners")}>
            Partnerships
          </button>
          <button type="button" onClick={() => navigate("contact")}>
            Contact the team
          </button>
          <a href="mailto:regeniq.ev@gmail.com">regeniq.ev@gmail.com</a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} REGENIQ-EV</span>
        <span>
          Research and development concept. Capabilities remain subject to
          validation.
        </span>
      </div>
    </footer>
  );
}


type VisualCardData = { category: string; title: string; description: string; detail: string; image: string };
function VisualCarousel({ eyebrow, title, description, items }: { eyebrow: string; title: string; description: string; items: VisualCardData[] }) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (items.length < 2) return;
    const timer = window.setInterval(() => setActive((current) => (current + 1) % items.length), 4200);
    return () => window.clearInterval(timer);
  }, [items.length]);
  return (
    <section className="visual-carousel-section">
      <div className="visual-carousel-heading"><div><Eyebrow>{eyebrow}</Eyebrow><h2>{title}</h2><p>{description}</p></div>
        <div className="visual-carousel-controls"><button type="button" aria-label="Previous cards" onClick={() => setActive((v) => (v - 1 + items.length) % items.length)}>‹</button><button type="button" aria-label="Next cards" onClick={() => setActive((v) => (v + 1) % items.length)}>›</button></div>
      </div>
      <div className="visual-carousel-window"><div className="visual-carousel-track" style={{ transform: `translateX(calc(-${active} * (var(--card-width) + 18px)))` }}>
        {items.map((item, i) => <article className="visual-card" key={item.title}><div className="visual-card-image"><img src={item.image} alt={item.title} loading="lazy"/><span>{item.category}</span><b>{String(i+1).padStart(2,'0')}</b></div><div className="visual-card-copy"><h3>{item.title}</h3><p>{item.description}</p><small>{item.detail}</small></div></article>)}
      </div></div>
      <div className="visual-carousel-dots">{items.map((item,i)=><button type="button" key={item.title} className={active===i?'active':''} aria-label={`Show ${item.title}`} onClick={()=>setActive(i)}/>)}</div>
    </section>
  );
}
const intelligenceVisuals: VisualCardData[] = [
 {category:'AI / ROUTE CONTEXT',title:'Journey intelligence',description:'Explore how route profile, terrain, traffic and driving patterns may inform energy-aware recommendations.',detail:'CONTEXTUAL ANALYSIS',image:'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1200&q=88'},
 {category:'SOLAR / FORECASTING',title:'Solar forecasting',description:'Compare sunlight conditions with measured photovoltaic output across changing weather and parking conditions.',detail:'WEATHER + MEASUREMENTS',image:'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1200&q=88'},
 {category:'ENERGY / MONITORING',title:'Energy monitoring',description:'Study energy inputs, outputs, storage and conversion losses with clear measurement boundaries.',detail:'MEASURED SYSTEM SIGNALS',image:'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=88'},
 {category:'BATTERY / SAFETY',title:'Battery-aware planning',description:'Keep battery condition, electrical compatibility and validated operating limits central to future decision support.',detail:'SAFETY-LED LOGIC',image:'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=1200&q=88'}
];
const sustainabilityVisuals: VisualCardData[] = [
 {category:'ENERGY',title:'Understand energy flows',description:'Measure recovered energy and conversion losses before drawing conclusions about efficiency.',detail:'MEASURE BEFORE CLAIMING',image:'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1200&q=88'},
 {category:'MATERIALS',title:'Think across the lifecycle',description:'Consider materials, manufacturing, durability, repairability and end-of-life handling.',detail:'LIFECYCLE EVALUATION',image:'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=1200&q=88'},
 {category:'VALIDATION',title:'Evaluate with evidence',description:'Compare performance against a defined baseline using repeatable, transparent tests.',detail:'EVIDENCE-LED DEVELOPMENT',image:'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=88'},
 {category:'INTEGRATION',title:'Design for responsibility',description:'Prioritise electrical safety, compatibility, maintainability and real-world constraints.',detail:'SAFETY + COMPATIBILITY',image:'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=88'}
];
const partnerVisuals: VisualCardData[] = [
 {category:'VEHICLE SYSTEMS',title:'EV manufacturers',description:'Explore integration feasibility, vehicle interfaces and application requirements with automotive teams.',detail:'ENGINEERING COLLABORATION',image:'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=1200&q=88'},
 {category:'POWER ELECTRONICS',title:'Battery & power specialists',description:'Discuss conversion, storage compatibility, monitoring, electrical protection and safe system boundaries.',detail:'POWER SYSTEMS',image:'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=88'},
 {category:'RESEARCH',title:'Universities & laboratories',description:'Collaborate on modelling, instrumentation, controlled experiments and independent validation.',detail:'TESTING + VALIDATION',image:'https://images.unsplash.com/photo-1581093458791-9d42e3c7d1b4?auto=format&fit=crop&w=1200&q=88'},
 {category:'STRATEGIC SUPPORT',title:'Incubators & investors',description:'Connect around technology development planning, mentorship and commercial feasibility.',detail:'LONG-TERM PARTNERSHIPS',image:'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=88'}
];

function Home() {
  const energyVisuals: VisualCardData[] = energySources.map((item) => ({category:item.tag,title:item.name,description:item.description,detail:'RESEARCH & DEVELOPMENT CONCEPT',image:item.image}));
  return <>
    <section className="cinematic-hero">
      <div className="cinematic-hero-shade" />
      <div className="cinematic-hero-copy"><Eyebrow>INTELLIGENT ENERGY FOR ELECTRIC MOBILITY</Eyebrow>
        <h1>Recover energy.<br/><span>Rethink mobility.</span></h1>
        <p>Exploring a connected energy ecosystem that brings regenerative braking, solar integration, vibration harvesting and intelligent monitoring into one developing electric mobility concept.</p>
        <div className="cinematic-hero-actions"><Button onClick={()=>navigate('technology')}>Explore our technology <ArrowRight size={16}/></Button><button type="button" className="cinematic-secondary" onClick={()=>navigate('about')}>Discover REGENIQ-EV <ArrowRight size={16}/></button></div>
        <div className="cinematic-hero-footnote"><span/> RESEARCH-LED CONCEPT · ENGINEERING IN PROGRESS</div>
      </div>
      <div className="cinematic-hero-caption"><strong>REGENIQ-EV</strong><small>RECOVER · RECHARGE · REINVENT</small></div>
    </section>
    <div className="rq-home-note"><span/> Developing technology concept — performance and integration remain subject to engineering validation.</div>
    <section className="intro-strip"><span className="mini-label">OUR FOCUS</span><h2>Multiple energy pathways.<br/><span>One intelligent vision.</span></h2><p>Connecting energy recovery, measurement and AI-assisted insight in one developing mobility concept.</p></section>
    <VisualCarousel eyebrow="THE ENERGY ECOSYSTEM" title="Three pathways. One connected vision." description="Explore the technologies being investigated across the REGENIQ-EV concept." items={energyVisuals}/>
    <section className="section intelligence-band"><div className="intelligence-copy"><Eyebrow>THE INTELLIGENCE LAYER</Eyebrow><h2>From energy signals<br/>to informed decisions.</h2><p>Explore how measured energy, journey context, weather and battery limits could inform useful insights — while safety controls remain in charge.</p><Button onClick={()=>navigate('intelligence')}>Explore AI intelligence <ArrowRight size={17}/></Button></div><Architecture/></section>
    <section className="section roadmap-preview"><Heading eyebrow="THE PATH FORWARD" title={<>Built on evidence.<br/>Advanced through validation.</>} description="A responsible roadmap moves from concept to measurement, safety evaluation and feasibility."/><div className="roadmap-preview-grid">{milestones.slice(0,4).map(item=><article className="roadmap-card" key={item[0]}><span className="roadmap-number">{item[0]}</span><h3>{item[1]}</h3><p>{item[2]}</p></article>)}</div><Button secondary onClick={()=>navigate('research')}>View development roadmap <ArrowRight size={16}/></Button></section>
    <CallToAction/>
  </>;
}

function Architecture() {
  const stages = [
    "Energy sources",
    "Measurement & sensors",
    "AI energy intelligence",
    "Supervisory controller",
    "Permitted energy allocation",
  ];

  return (
    <div className="architecture">
      <div className="architecture-heading">
        <span>SYSTEM ARCHITECTURE</span>
        <span>CONCEPTUAL VIEW</span>
      </div>

      {stages.map((stage, index) => (
        <div className="architecture-item" key={stage}>
          <span className="architecture-index">0{index + 1}</span>
          <span>{stage}</span>
          {index < stages.length - 1 && <ChevronRight size={16} />}
        </div>
      ))}

      <div className="safety-banner">
        <ShieldCheck size={21} />
        <div>
          <b>Battery safety authority</b>
          <small>Independent battery limits must remain enforced.</small>
        </div>
      </div>
    </div>
  );
}

function PageHero({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro: string;
}) {
  return (
    <section className="page-hero">
      <div className="hero-grid" />
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1>{title}</h1>
      <p>{intro}</p>

      <div className="page-hero-foot">
        <span>REGENIQ-EV</span>
        <span>RECOVER. RECHARGE. REINVENT.</span>
      </div>
    </section>
  );
}

function PageLayout({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} intro={intro} />
      <section className="section page-content">{children}</section>
    </>
  );
}


function Technology() {
  return (
    <PageLayout
      eyebrow="OUR TECHNOLOGY"
      title={
        <>
          Three pathways.
          <br />
          <span>One connected vision.</span>
        </>
      }
      intro="We are exploring regenerative braking, solar generation and low-power vibration harvesting as complementary energy pathways."
    >
      <VisualCarousel eyebrow="ENERGY PATHWAYS" title="Explore the technologies" description="A closer look at the three complementary energy pathways under study." items={energySources.map((item) => ({category:item.tag,title:item.name,description:item.description,detail:"RESEARCH & DEVELOPMENT CONCEPT",image:item.image}))} />

      <div className="notice">
        <ShieldCheck size={24} />
        <p>
          <b>Engineering before claims</b>
          <br />
          Combining energy sources requires compatible electrical interfaces,
          measured power output, conversion electronics and validated
          protection. All real systems have limits and losses.
        </p>
      </div>

      <Heading
        eyebrow="SYSTEM VIEW"
        title="How the concept connects"
        description="This is a proposed architecture, not a claim that every component is integrated into a validated vehicle."
      />
      <Architecture />
    </PageLayout>
  );
}

function Intelligence() {
  return (
    <PageLayout
      eyebrow="AI & ENERGY INTELLIGENCE"
      title={
        <>
          Make energy
          <br />
          <span>more understandable.</span>
        </>
      }
      intro="Our AI vision is to transform measured signals and journey context into useful energy insights. Predictions are estimates, not guaranteed savings or range improvements."
    >
      <VisualCarousel eyebrow="INTELLIGENCE CAPABILITIES" title="Signals into useful insight" description="Explore the context and measurements that could support future energy-aware decision tools." items={intelligenceVisuals} />

      <div className="notice">
        <Cpu size={25} />
        <p>
          <b>AI recommends. Validated controls decide.</b>
          <br />
          Future implementation must separate predictive software from
          safety-critical control. Validated protection must prevent
          recommendations from overriding battery limits.
        </p>
      </div>
    </PageLayout>
  );
}

function Research() {
  return (
    <PageLayout
      eyebrow="RESEARCH & DEVELOPMENT"
      title={
        <>
          Progress through
          <br />
          <span>proof, not promises.</span>
        </>
      }
      intro="Our proposed roadmap focuses on feasibility, measurable results, safe integration and validation."
    >
      <VisualCarousel eyebrow="ENGINEERING IN MOTION" title="From concept to controlled validation" description="A visual guide to the proposed research journey, from architecture and prototyping to safe evaluation." items={[
        {category:"SYSTEM DESIGN",title:"Architecture & modelling",description:"Define energy paths, interfaces, sensing boundaries and measurable system requirements.",detail:"FOUNDATION STAGE",image:"https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1200&q=88"},
        {category:"PROTOTYPING",title:"Build testable subsystems",description:"Develop individual modules and instrumentation before considering vehicle integration.",detail:"CONTROLLED DEVELOPMENT",image:"https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=88"},
        {category:"MEASUREMENT",title:"Bench testing & analysis",description:"Record input, output, conversion losses and operating conditions with repeatable methods.",detail:"DATA BEFORE CLAIMS",image:"https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1200&q=88"},
        {category:"SAFETY",title:"Compatibility evaluation",description:"Review electrical protection, battery limits and integration constraints before any pilot.",detail:"SAFETY-LED REVIEW",image:"https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=88"}
      ]} />
      <div className="notice">
        <FlaskConical size={24} />
        <p>
          <b>Development transparency</b>
          <br />
          The following milestones are proposed stages, not confirmation that
          they have already been completed.
        </p>
      </div>

      <div className="roadmap-full">
        {milestones.map((item) => (
          <article className="roadmap-item" key={item[0]}>
            <span className="roadmap-number">{item[0]}</span>
            <div>
              <h3>{item[1]}</h3>
              <p>{item[2]}</p>
            </div>
            <span className="planned-label">PLANNED</span>
          </article>
        ))}
      </div>

      <div className="notice">
        <ShieldCheck size={24} />
        <p>
          <b>Evidence and validation</b>
          <br />
          Test methods, measured data, limitations and validation status should
          be published only when reliable results become available.
        </p>
      </div>
    </PageLayout>
  );
}

function About() {
  return (
    <PageLayout
      eyebrow="ABOUT REGENIQ-EV"
      title={
        <>
          Engineering a more
          <br />
          <span>energy-aware future.</span>
        </>
      }
      intro="REGENIQ-EV is a developing electric mobility technology initiative exploring intelligent energy recovery, monitoring and driver-focused insights."
    >
      <VisualCarousel eyebrow="THE REGENIQ APPROACH" title="Engineering, intelligence and responsibility" description="A connected initiative bringing together energy systems, software insight and practical validation." items={[
        {category:"ENERGY SYSTEMS",title:"Understand every pathway",description:"Study generation, recovery, storage and conversion as measurable parts of one system.",detail:"CONNECTED ENGINEERING",image:"https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=1200&q=88"},
        {category:"DIGITAL INTELLIGENCE",title:"Turn signals into insight",description:"Use data and context to make complex energy behaviour easier to understand.",detail:"SOFTWARE + MEASUREMENT",image:"https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=88"},
        {category:"VALIDATION",title:"Build with evidence",description:"Prioritise safe experiments, transparent methods and realistic feasibility reviews.",detail:"RESEARCH-LED PROGRESS",image:"https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=88"}
      ]} />
      <div className="mission-grid">
        <article className="mission-card">
          <Eyebrow>OUR MISSION</Eyebrow>
          <h2>Help electric vehicles use energy more intelligently.</h2>
          <p>
            Develop technologies that make energy flows easier to measure,
            understand and manage.
          </p>
        </article>

        <article className="mission-card">
          <Eyebrow>OUR VISION</Eyebrow>
          <h2>A smarter, more energy-aware mobility future.</h2>
          <p>
            Combine engineering evidence with thoughtful software and
            sustainable design.
          </p>
        </article>
      </div>

      <Heading eyebrow="OUR PRINCIPLES" title="Ambition, grounded in engineering." />

      <div className="feature-grid">
        <article className="feature-card">
          <ShieldCheck size={26} />
          <h3>Safety first</h3>
          <p>
            Battery limits, electrical protection and validated interfaces
            matter.
          </p>
        </article>

        <article className="feature-card">
          <Target size={26} />
          <h3>Measure honestly</h3>
          <p>
            Use transparent methods and real results instead of unsupported
            claims.
          </p>
        </article>

        <article className="feature-card">
          <Leaf size={26} />
          <h3>Design responsibly</h3>
          <p>
            Evaluate efficiency, material choices, lifecycle and practical
            feasibility.
          </p>
        </article>
      </div>
    </PageLayout>
  );
}

function Sustainability() {
  return (
    <PageLayout
      eyebrow="SUSTAINABILITY"
      title={
        <>
          Progress that respects
          <br />
          <span>real-world limits.</span>
        </>
      }
      intro="Sustainable mobility requires measurement, thoughtful design, responsible materials and clear system boundaries."
    >
      <VisualCarousel eyebrow="RESPONSIBLE DEVELOPMENT" title="Sustainability needs evidence" description="Environmental value depends on measured outcomes across the full system lifecycle." items={sustainabilityVisuals} />

      <div className="notice">
        <Leaf size={24} />
        <p>
          <b>Impact must be demonstrated</b>
          <br />
          Environmental benefits depend on measured energy yield,
          manufacturing, vehicle integration, lifetime and the energy source
          displaced.
        </p>
      </div>
    </PageLayout>
  );
}

function Partners() {
  return (
    <PageLayout
      eyebrow="PARTNERSHIPS & INVESTMENT"
      title={
        <>
          The future is built
          <br />
          <span>together.</span>
        </>
      }
      intro="We welcome conversations with organisations that can help evaluate, develop, test and advance intelligent energy solutions."
    >
      <VisualCarousel eyebrow="COLLABORATION AREAS" title="The right expertise moves ideas forward" description="We welcome practical conversations with organisations that can help evaluate and develop this concept." items={partnerVisuals} />

      <section className="embedded-cta">
        <Eyebrow>OPEN TO DISCUSSION</Eyebrow>
        <h2>
          Bring your expertise
          <br />
          to the conversation.
        </h2>
        <p>
          Tell us about your organisation, research interests or potential
          collaboration.
        </p>
        <Button onClick={() => navigate("contact")}>
          Contact the team <ArrowRight size={16} />
        </Button>
      </section>
    </PageLayout>
  );
}

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    organisation: "",
    topic: "Partnership",
    message: "",
  });

  const [consent, setConsent] = useState(false);
  const [feedback, setFeedback] = useState("");

  function update(
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setFeedback("");
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!consent) {
      setFeedback(
        "Please confirm that your information may be used to respond to your enquiry."
      );
      return;
    }

    const subject = encodeURIComponent(`REGENIQ-EV enquiry: ${form.topic}`);

    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nOrganisation: ${form.organisation}\nTopic: ${form.topic}\n\n${form.message}`
    );

    setFeedback(
      "Your email application should open. Review the message and send it to complete your enquiry."
    );

    window.location.href =
      `mailto:regeniq.ev@gmail.com?subject=${subject}&body=${body}`;
  }

  return (
    <PageLayout
      eyebrow="CONTACT"
      title={
        <>
          Let's start a
          <br />
          <span>meaningful conversation.</span>
        </>
      }
      intro="For research collaboration, industry partnerships, technical discussions or investment enquiries, tell us what you have in mind."
    >
      <div className="contact-layout">
        <div className="contact-info">
          <Eyebrow>GET IN TOUCH</Eyebrow>
          <h2>Good ideas grow through collaboration.</h2>
          <p>Share your enquiry and the area you'd like to discuss.</p>

          <div className="contact-detail">
            <Mail />
            <div>
              <small>BUSINESS ENQUIRIES</small>
              <a href="mailto:regeniq.ev@gmail.com">regeniq.ev@gmail.com</a>
            </div>
          </div>

          <div className="contact-detail">
            <Handshake />
            <div>
              <small>COLLABORATION</small>
              <b>Research · Engineering · Investment</b>
            </div>
          </div>

          <div className="contact-detail">
            <ShieldCheck />
            <div>
              <small>PRIVACY</small>
              <b>Details are used to prepare your enquiry email.</b>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={submit}>
          <div className="form-row">
            <label>
              Full name
              <input
                name="name"
                value={form.name}
                onChange={update}
                required
                maxLength={100}
                placeholder="Your name"
              />
            </label>

            <label>
              Business email
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={update}
                required
                maxLength={254}
                placeholder="you@company.com"
              />
            </label>
          </div>

          <label>
            Organisation (optional)
            <input
              name="organisation"
              value={form.organisation}
              onChange={update}
              maxLength={150}
              placeholder="Company or institution"
            />
          </label>

          <label>
            Enquiry type
            <select name="topic" value={form.topic} onChange={update}>
              <option>Partnership</option>
              <option>Investment</option>
              <option>Research collaboration</option>
              <option>Technical discussion</option>
              <option>Other</option>
            </select>
          </label>

          <label>
            How can we collaborate?
            <textarea
              name="message"
              value={form.message}
              onChange={update}
              required
              minLength={10}
              maxLength={4000}
              rows={5}
              placeholder="Tell us about your enquiry..."
            />
          </label>

          <label className="consent">
            <input
              type="checkbox"
              checked={consent}
              onChange={(event) => setConsent(event.target.checked)}
            />
            I agree that my details may be used to prepare a response to this
            enquiry.
          </label>

          <button
            className="button button-primary submit-button"
            type="submit"
          >
            Prepare enquiry <Send size={16} />
          </button>

          {feedback && (
            <p className="form-feedback" role="status">
              {feedback}
            </p>
          )}

          <p className="form-disclaimer">
            This form opens your email application. It does not submit
            information to a website server.
          </p>
        </form>
      </div>
    </PageLayout>
  );
}

function CallToAction() {
  return (
    <section className="cta-section">
      <Eyebrow>THE NEXT CHAPTER</Eyebrow>
      <h2>
        Let's rethink what
        <br />
        energy can do.
      </h2>
      <p>
        We welcome conversations with researchers, engineering teams, EV
        companies and potential collaborators.
      </p>
      <Button onClick={() => navigate("partners")}>
        Explore collaboration <ArrowRight size={17} />
      </Button>
    </section>
  );
}

export default function App() {
  const [page, setPage] = useState<Page>(() => {
    const hash = window.location.hash.slice(1) as Page;

    return navItems.some((item) => item.id === hash) ? hash : "home";
  });

  useEffect(() => {
    function syncPage() {
      const hash = window.location.hash.slice(1) as Page;

      const nextPage = navItems.some((item) => item.id === hash)
        ? hash
        : "home";

      setPage(nextPage);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    window.addEventListener("hashchange", syncPage);

    return () => {
      window.removeEventListener("hashchange", syncPage);
    };
  }, []);

  useEffect(() => {
    const current = navItems.find((item) => item.id === page);
    document.title = `${current?.label ?? "Home"} | REGENIQ-EV`;
  }, [page]);

  const content: Record<Page, React.ReactNode> = {
    home: <Home />,
    technology: <Technology />,
    intelligence: <Intelligence />,
    research: <Research />,
    about: <About />,
    founder: <FounderSection />,
    sustainability: <Sustainability />,
    partners: <Partners />,
    contact: <Contact />,
  };

  return (
    <div className="site-shell">
      <Navbar page={page} />
      <main key={page}>{content[page]}</main>
      <Footer />
    </div>
  );
}
