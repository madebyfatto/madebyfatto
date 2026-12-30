import alviLogo from "./assets/alvi-logo-negative.png"
import "./studio.css"

export type Locale = "pt-BR" | "en-US" | "es-ES" | "fr-FR" | "it-IT"
export type Route = "home" | "apps" | "about"
type Item = [string, string]
type Page = { title: string; intro: string; items: Item[]; note: string }
type Product = { name: string; tagline: string; description: string; status: string; example: string; accent: string }
type StudioCopy = {
  home: string; about: string; studio: string; explore: string; portfolio: string; how: string; back: string;
  pages: Record<Exclude<Route, "home">, Page>;
  products: Product[];
}
const pt: StudioCopy = {
  home:"Home", about:"Sobre", studio:"Estúdio independente de produtos digitais", explore:"Explore o estúdio",  portfolio:"Conheça nossos produtos",  how:"Ver como funciona", back:"Voltar ao início",
  pages:{
    apps:{title:"Produtos para a vida real.",intro:"Criamos aplicativos para organizar, aprender e viver experiências que aproximam as pessoas.",items:[],note:"Os produtos estão em diferentes fases de desenvolvimento. Preços e disponibilidade serão anunciados individualmente."},
    about:{title:"Construir é a nossa forma de transformar.",intro:"A Fatto é um estúdio independente que cria produtos digitais próprios e compartilha os aprendizados dessa jornada.",items:[["Intenção.","Nada é construído por acaso. Cada decisão tem um propósito."],["Cuidado.","Da ideia ao último detalhe, qualidade é parte do processo."],["Experimentação.","Testamos, aprendemos e evoluímos continuamente."],["Impacto real.","Simplificamos o cotidiano para abrir espaço para o que importa."]],note:"Tecnologia para o que vem depois."}
  },
  products:[
    {name:"Alvi",tagline:"Planeje. Ajuste. Continue.",description:"Finanças pessoais que acompanham a vida real. Organize seus lançamentos, compare cenários e acompanhe suas metas.",status:"Em desenvolvimento",example:"A proposta é comparar formas de ajustar uma meta quando surge uma despesa fora do plano.",accent:"alvi"},
    {name:"Zazlo",tagline:"Encontros que viram histórias.",description:"Um jogo social que transforma encontros presenciais em experiências de desafios, descobertas e colaboração.",status:"Conceito testado",example:"Organize uma partida, convide os amigos e participe de missões ao longo do encontro.",accent:"zazlo"},
    {name:"Alvinho",tagline:"Aprender sobre dinheiro começa cedo.",description:"Uma experiência de educação financeira em família, com tarefas, metas e escolhas acompanhadas pelos responsáveis.",status:"Em concepção",example:"Um responsável atribui uma tarefa; a criança acompanha o progresso rumo a uma meta de mesada.",accent:"alvinho"}
  ]
}
const en: StudioCopy = {
  home:"Home",about:"About",studio:"Independent digital product studio",explore:"Explore the studio",portfolio:"Discover our products",how:"How it works",back:"Back to home",
  pages:{
    apps:{title:"Products for real life.",intro:"We build apps for organising, learning and bringing people together.",items:[],note:"Products are at different stages. Pricing and availability will be announced individually."},
    about:{title:"Building is how we make change.",intro:"Fatto is an independent studio building its own digital products and sharing what we learn along the way.",items:[["Intention.","Nothing is built by chance. Every decision has a purpose."],["Care.","From the idea to the last detail, quality is part of the process."],["Experimentation.","We test, learn and evolve continuously."],["Real impact.","We simplify everyday life to make room for what matters."]],note:"Technology for what comes next."}
  },
  products:[{name:"Alvi",tagline:"Plan. Adjust. Keep going.",description:"Personal finances that keep up with real life. Organise transactions, compare scenarios and track goals.",status:"In development",example:"Compare different ways of adjusting a goal when an unexpected expense arises.",accent:"alvi"},{name:"Zazlo",tagline:"Meetups that become stories.",description:"A social game that turns in-person gatherings into shared challenges and discoveries.",status:"Concept tested",example:"Start a game, invite friends and complete missions throughout the gathering.",accent:"zazlo"},{name:"Alvinho",tagline:"Learning about money starts early.",description:"Family financial education through tasks, goals and choices guided by caregivers.",status:"Concept stage",example:"A caregiver assigns a task; the child tracks progress towards an allowance goal.",accent:"alvinho"}]
}
const es: StudioCopy = {
  home:"Inicio",about:"Nosotros",studio:"Estudio independiente de productos digitales",explore:"Explora el estudio",portfolio:"Descubre nuestros productos",how:"Cómo funciona",back:"Volver al inicio",
  pages:{
    apps:{title:"Productos para la vida real.",intro:"Creamos aplicaciones para organizar, aprender y conectar a las personas.",items:[],note:"Los productos están en distintas fases. Los precios y la disponibilidad se anunciarán individualmente."},
    about:{title:"Construir es nuestra forma de transformar.",intro:"Fatto es un estudio independiente que crea sus propios productos digitales y comparte sus aprendizajes.",items:[["Intención.","Nada se construye por casualidad. Cada decisión tiene un propósito."],["Cuidado.","Desde la idea hasta el último detalle, la calidad forma parte del proceso."],["Experimentación.","Probamos, aprendemos y evolucionamos continuamente."],["Impacto real.","Simplificamos el día a día para dar espacio a lo que importa."]],note:"Tecnología para lo que viene después."}
  },
  products:[{name:"Alvi",tagline:"Planifica. Ajusta. Continúa.",description:"Finanzas personales para la vida real. Organiza movimientos, compara escenarios y sigue tus metas.",status:"En desarrollo",example:"Compara formas de ajustar una meta cuando aparece un gasto imprevisto.",accent:"alvi"},{name:"Zazlo",tagline:"Encuentros que se convierten en historias.",description:"Un juego social de retos y descubrimientos para reuniones presenciales.",status:"Concepto probado",example:"Organiza una partida, invita a tus amigos y completa misiones.",accent:"zazlo"},{name:"Alvinho",tagline:"Aprender sobre dinero empieza pronto.",description:"Educación financiera familiar con tareas, metas y decisiones guiadas.",status:"En concepción",example:"Un responsable asigna una tarea; el niño sigue el progreso hacia una meta.",accent:"alvinho"}]
}
const fr: StudioCopy = {
  home:"Accueil",about:"À propos",studio:"Studio indépendant de produits numériques",explore:"Explorer le studio",portfolio:"Découvrir nos produits",how:"Comment ça marche",back:"Retour à l’accueil",
  pages:{
    apps:{title:"Des produits pour la vie réelle.",intro:"Nous créons des applications pour organiser, apprendre et rapprocher les personnes.",items:[],note:"Les produits sont à différents stades. Les prix et la disponibilité seront annoncés séparément."},
    about:{title:"Construire, c’est notre façon de transformer.",intro:"Fatto est un studio indépendant qui crée ses propres produits numériques et partage ses apprentissages.",items:[["Intention.","Rien n’est construit par hasard. Chaque décision a un but."],["Soin.","De l’idée au dernier détail, la qualité fait partie du processus."],["Expérimentation.","Nous testons, apprenons et évoluons continuellement."],["Impact réel.","Nous simplifions le quotidien pour faire place à ce qui compte."]],note:"La technologie pour la suite."}
  },
  products:[{name:"Alvi",tagline:"Planifiez. Ajustez. Continuez.",description:"Des finances personnelles adaptées à la vie réelle : transactions, scénarios et objectifs.",status:"En développement",example:"Comparer les façons d’ajuster un objectif face à une dépense imprévue.",accent:"alvi"},{name:"Zazlo",tagline:"Des rencontres qui deviennent des histoires.",description:"Un jeu social de défis et de découvertes pour des rencontres en personne.",status:"Concept testé",example:"Organisez une partie, invitez vos amis et accomplissez des missions.",accent:"zazlo"},{name:"Alvinho",tagline:"Apprendre l’argent commence tôt.",description:"Une éducation financière familiale autour de tâches, objectifs et choix accompagnés.",status:"En conception",example:"Un adulte attribue une tâche; l’enfant suit sa progression vers un objectif.",accent:"alvinho"}]
}
const it: StudioCopy = {
  home:"Home",about:"Chi siamo",studio:"Studio indipendente di prodotti digitali",explore:"Esplora lo studio",portfolio:"Scopri i nostri prodotti",how:"Come funziona",back:"Torna alla home",
  pages:{
    apps:{title:"Prodotti per la vita reale.",intro:"Creiamo app per organizzare, imparare e avvicinare le persone.",items:[],note:"I prodotti sono in fasi diverse. Prezzi e disponibilità saranno annunciati individualmente."},
    about:{title:"Costruire è il nostro modo di trasformare.",intro:"Fatto è uno studio indipendente che crea prodotti digitali propri e condivide ciò che impara.",items:[["Intenzione.","Nulla è costruito per caso. Ogni decisione ha uno scopo."],["Cura.","Dall’idea all’ultimo dettaglio, la qualità fa parte del processo."],["Sperimentazione.","Testiamo, impariamo ed evolviamo continuamente."],["Impatto reale.","Semplifichiamo il quotidiano per fare spazio a ciò che conta."]],note:"Tecnologia per ciò che viene dopo."}
  },
  products:[{name:"Alvi",tagline:"Pianifica. Adatta. Continua.",description:"Finanza personale per la vita reale: movimenti, scenari e obiettivi.",status:"In sviluppo",example:"Confronta modi diversi di adattare un obiettivo a una spesa imprevista.",accent:"alvi"},{name:"Zazlo",tagline:"Incontri che diventano storie.",description:"Un gioco sociale di sfide e scoperte per incontri dal vivo.",status:"Concetto testato",example:"Organizza una partita, invita gli amici e completa missioni.",accent:"zazlo"},{name:"Alvinho",tagline:"Imparare il denaro inizia presto.",description:"Educazione finanziaria in famiglia con compiti, obiettivi e scelte guidate.",status:"In concezione",example:"Un adulto assegna un compito; il bambino segue i progressi verso un obiettivo.",accent:"alvinho"}]
}
const localizations: Record<Locale, StudioCopy> = {"pt-BR":pt,"en-US":en,"es-ES":es,"fr-FR":fr,"it-IT":it}
export const routes: Route[] = ["home","apps","about"]
const hashes: Record<Route,string> = {home:"#inicio",apps:"#apps",about:"#sobre"}
export function getRoute(): Route {
  if(typeof window === "undefined") return "home"
  const hash = window.location.hash.toLowerCase()
  if(hash === "#produtos" || hash === "#alvi") return "apps"
  if(hash === "#visao") return "about"
  return routes.find(route => hashes[route] === hash) ?? "home"
}
export function routeHref(route: Route) { return hashes[route] }
export function routeLabel(route: Route, locale: Locale) {
  if(route === "home") return localizations[locale].home
  return route === "about" ? localizations[locale].about : "Apps"
}
function Arrow(){ return <span className="studio-arrow" aria-hidden="true">↗</span> }
function ProductCard({product,how,onAlvi}:{product:Product;how:string;onAlvi:()=>void}) {
  return <article className={`studio-product studio-product-${product.accent}`} id={product.accent}>
    <div className="studio-product-brand">{product.accent === "alvi" ? <img src={alviLogo} alt="Alvi"/> : <strong>{product.name}<span>.</span></strong>}<span className="studio-product-status">{product.status}</span></div>
    <div className="studio-product-content"><h2>{product.tagline}</h2><p>{product.description}</p></div>
    <div className="studio-product-caption">
      <details onToggle={event=>{if(product.accent==="alvi"&&event.currentTarget.open)onAlvi()}}><summary>{how}<span aria-hidden="true">+</span></summary><p>{product.example}</p></details>
    </div>
  </article>
}
export function HeroStudio({locale}:{locale:Locale}){
  return <a className="studio-pill" href={routeHref("apps")}>{localizations[locale].portfolio}<Arrow/></a>
}
export function studioLabel(locale:Locale){ return localizations[locale].studio }
export function ZazloFeature({locale}:{locale:Locale}){
  const copy=localizations[locale], zazlo=copy.products.find(product=>product.accent==="zazlo")!
  return <article className="studio-product studio-product-zazlo studio-feature" data-reveal>
    <div className="studio-product-brand"><strong>{zazlo.name}<span>.</span></strong><span className="studio-product-status">{zazlo.status}</span></div>
    <div className="studio-product-content"><h3>{zazlo.tagline}</h3><p>{zazlo.description}</p></div>
  </article>
}
export function HomeAbout({locale}:{locale:Locale}){
  const copy=localizations[locale]
  return <section className="studio-home" aria-labelledby="studio-about-title" data-reveal>
    <div className="studio-home-top"><div><p className="studio-kicker">{copy.about}</p><h2 id="studio-about-title">{copy.pages.about.title}</h2><p className="studio-page-summary">{copy.pages.about.intro}</p></div><a className="studio-pill" href={routeHref("about")}>{copy.about}<Arrow/></a></div>
  </section>
}
export function StudioPage({route,locale,onAlvi}:{route:Exclude<Route,"home">;locale:Locale;onAlvi:()=>void}){
  const copy=localizations[locale], page=copy.pages[route]
  return <section className={`studio-page studio-page-${route}`} aria-labelledby="studio-page-title">
    <header className="studio-page-intro">
      <a className="studio-back" href={routeHref("home")}><span aria-hidden="true">←</span> {copy.back}</a>
      <p className="studio-kicker">{route==="about"?"Made by Fatto":`Fatto ${routeLabel(route,locale)}`}</p>
      <h1 id="studio-page-title" tabIndex={-1}>{page.title}</h1>
      <p className="studio-page-summary">{page.intro}</p>
    </header>
    {route==="apps" ? <div className="studio-products">{copy.products.map(product=><ProductCard key={product.name} product={product} how={copy.how} onAlvi={onAlvi}/>)}</div> :
    <div className="studio-page-content"><div className="studio-capability-list">{page.items.map(([label,description])=><article key={label}><h2>{label}</h2><p>{description}</p></article>)}</div><div className="studio-page-aside"><span aria-hidden="true" className={`studio-motif studio-motif-${route}`}><i/><i/><i/><i/></span><p>{page.note}</p></div></div>}
    {route==="apps"&&<p className="studio-note">{page.note}</p>}
    <nav className="studio-next" aria-label={copy.explore}>{routes.filter(item=>item!==route&&item!=="home").map(item=><a href={routeHref(item)} key={item}>{routeLabel(item,locale)}<Arrow/></a>)}</nav>
  </section>
}
