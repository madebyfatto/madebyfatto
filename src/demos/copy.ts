import type { Locale } from "../content"

type Rule = { name: string; before: string; after: string }
export type DemoCopy = {
  builder: { label: string; pieces: [string, string, string]; piece: string; color: string; colors: [string, string, string, string]; corners: string; theme: string; themes: [string, string]; save: string }
  note: string; restart: string; less: string; more: string; currency: string
  goal: { name: string; expense: string; options: [string, string]; month: string; months: string }
  ledger: { hint: string; left: string; income: number; entries: [string, number][] }
  missions: { types: [string, string, string]; list: [string, string][] }
  circle: { invite: string; result: (people: number, pairs: number) => string }
  tasks: { goal: string; done: string; reward: number; list: [string, string, string, string] }
  web: { stages: [string, string, string]; label: string; width: string }
  tools: { label: string; rules: [Rule, Rule, Rule]; middle: string; words: (count: number) => string }
  motion: { play: string; pause: string; label: string; curves: [string, string, string]; timeline: string }
  labs: { label: string; names: [string, string, string]; questions: [string, string, string]; hints: [string, string, string] }
}

export const demos: Record<Locale, DemoCopy> = {
  "pt-BR": {
    builder: { label: "Monte uma peça", pieces: ["Gráfico", "Lista", "Progresso"], piece: "Componente", color: "Cor", colors: ["Rosa", "Violeta", "Laranja", "Azul"], corners: "Cantos", theme: "Tema", themes: ["Claro", "Escuro"], save: "Continuar" },
    less: "Diminuir",
    more: "Aumentar",
    note: "Demonstração ilustrativa, com dados fictícios.",
    restart: "Recomeçar",
    currency: "BRL",
    goal: { name: "Viagem", expense: "Despesa inesperada", options: ["Manter o valor", "Manter o prazo"], month: "por mês", months: "meses" },
    ledger: { hint: "Toque para incluir ou retirar.", left: "Sobra no mês", income: 4000, entries: [["Aluguel", 1800], ["Mercado", 700], ["Transporte", 300], ["Lazer", 400]] },
    missions: {
      types: ["Desafio", "Descoberta", "Colaboração"],
      list: [
        ["Faça o grupo inteiro rir sem dizer uma palavra.", "Conte uma história com três objetos da mesa."],
        ["Encontre quem já mudou de cidade mais vezes que você.", "Descubra um talento que ninguém aqui conhecia."],
        ["Montem a trilha da noite, uma música por pessoa.", "Criem um brinde novo, uma palavra de cada um."],
      ],
    },
    circle: { invite: "Convidar alguém", result: (people, pairs) => `${people} pessoas, ${pairs} ${pairs === 1 ? "encontro possível" : "encontros possíveis"}` },
    tasks: { goal: "Meta de mesada", done: "Meta alcançada.", reward: 5, list: ["Arrumar a cama", "Regar as plantas", "Guardar os brinquedos", "Ajudar com a louça"] },
    web: { stages: ["Estrutura", "Conteúdo", "Design"], label: "Etapas de um site", width: "Largura da tela" },
    tools: {
      label: "Uma skill em ação",
      rules: [
        { name: "Cortar clichês", before: "No mundo dinâmico de hoje, ", after: "" },
        { name: "Dizer o que é", before: "é fundamental contar com uma solução inovadora que organiza ", after: "este aplicativo organiza " },
        { name: "Ser específico", before: "de forma simples, prática e eficiente.", after: "em uma única lista por dia." },
      ],
      middle: "as suas tarefas ",
      words: (count) => `${count} palavras`,
    },
    motion: { play: "Reproduzir", pause: "Pausar", label: "Curva de movimento", curves: ["Constante", "Suave", "Com impulso"], timeline: "Linha do tempo" },
    labs: {
      label: "Experimentos",
      names: ["Peso", "Direção", "Onda"],
      questions: ["E se as letras reagissem a você?", "E se tudo olhasse para o mesmo ponto?", "E se um toque se espalhasse?"],
      hints: ["Passe o cursor ou o dedo pelas letras.", "Passe o cursor ou o dedo pela área.", "Clique ou toque em qualquer lugar."],
    },
  },
  "en-US": {
    builder: { label: "Build a piece", pieces: ["Chart", "List", "Progress"], piece: "Component", color: "Color", colors: ["Pink", "Violet", "Orange", "Blue"], corners: "Corners", theme: "Theme", themes: ["Light", "Dark"], save: "Continue" },
    less: "Decrease",
    more: "Increase",
    note: "Illustrative demo with fictional data.",
    restart: "Start over",
    currency: "USD",
    goal: { name: "Trip", expense: "Unexpected expense", options: ["Keep the amount", "Keep the date"], month: "per month", months: "months" },
    ledger: { hint: "Tap to include or remove.", left: "Left this month", income: 4000, entries: [["Rent", 1800], ["Groceries", 700], ["Transport", 300], ["Leisure", 400]] },
    missions: {
      types: ["Challenge", "Discovery", "Teamwork"],
      list: [
        ["Make the whole group laugh without saying a word.", "Tell a story using three objects on the table."],
        ["Find someone who has moved cities more often than you.", "Uncover a talent nobody here knew about."],
        ["Build tonight’s playlist, one song per person.", "Invent a new toast, one word from each of you."],
      ],
    },
    circle: { invite: "Invite someone", result: (people, pairs) => `${people} people, ${pairs} possible ${pairs === 1 ? "encounter" : "encounters"}` },
    tasks: { goal: "Allowance goal", done: "Goal reached.", reward: 5, list: ["Make the bed", "Water the plants", "Put the toys away", "Help with the dishes"] },
    web: { stages: ["Structure", "Content", "Design"], label: "Stages of a website", width: "Screen width" },
    tools: {
      label: "A skill at work",
      rules: [
        { name: "Cut clichés", before: "In today’s fast-paced world, ", after: "" },
        { name: "Say what it is", before: "it’s essential to have an innovative solution that organizes ", after: "this app organizes " },
        { name: "Be specific", before: "in a simple, practical and efficient way.", after: "into one list per day." },
      ],
      middle: "your tasks ",
      words: (count) => `${count} words`,
    },
    motion: { play: "Play", pause: "Pause", label: "Motion curve", curves: ["Constant", "Smooth", "With spring"], timeline: "Timeline" },
    labs: {
      label: "Experiments",
      names: ["Weight", "Direction", "Wave"],
      questions: ["What if letters reacted to you?", "What if everything looked at one point?", "What if a touch could spread?"],
      hints: ["Move your cursor or finger over the letters.", "Move your cursor or finger over the area.", "Click or tap anywhere."],
    },
  },
  "es-ES": {
    builder: { label: "Crea una pieza", pieces: ["Gráfico", "Lista", "Progreso"], piece: "Componente", color: "Color", colors: ["Rosa", "Violeta", "Naranja", "Azul"], corners: "Esquinas", theme: "Tema", themes: ["Claro", "Oscuro"], save: "Continuar" },
    less: "Reducir",
    more: "Aumentar",
    note: "Demostración ilustrativa con datos ficticios.",
    restart: "Empezar de nuevo",
    currency: "EUR",
    goal: { name: "Viaje", expense: "Gasto inesperado", options: ["Mantener el importe", "Mantener el plazo"], month: "al mes", months: "meses" },
    ledger: { hint: "Toca para incluir o quitar.", left: "Queda este mes", income: 4000, entries: [["Alquiler", 1800], ["Compra", 700], ["Transporte", 300], ["Ocio", 400]] },
    missions: {
      types: ["Desafío", "Descubrimiento", "Colaboración"],
      list: [
        ["Haz reír a todo el grupo sin decir una palabra.", "Cuenta una historia con tres objetos de la mesa."],
        ["Encuentra a alguien que se haya mudado de ciudad más veces que tú.", "Descubre un talento que nadie aquí conocía."],
        ["Cread la música de la noche, una canción por persona.", "Inventad un brindis nuevo, una palabra de cada uno."],
      ],
    },
    circle: { invite: "Invitar a alguien", result: (people, pairs) => `${people} personas, ${pairs} ${pairs === 1 ? "encuentro posible" : "encuentros posibles"}` },
    tasks: { goal: "Meta de la paga", done: "Meta alcanzada.", reward: 5, list: ["Hacer la cama", "Regar las plantas", "Guardar los juguetes", "Ayudar con los platos"] },
    web: { stages: ["Estructura", "Contenido", "Diseño"], label: "Etapas de un sitio", width: "Ancho de pantalla" },
    tools: {
      label: "Una skill en acción",
      rules: [
        { name: "Quitar clichés", before: "En el dinámico mundo actual, ", after: "" },
        { name: "Decir qué es", before: "es fundamental contar con una solución innovadora que organiza ", after: "esta aplicación organiza " },
        { name: "Ser específico", before: "de forma simple, práctica y eficiente.", after: "en una sola lista por día." },
      ],
      middle: "tus tareas ",
      words: (count) => `${count} palabras`,
    },
    motion: { play: "Reproducir", pause: "Pausar", label: "Curva de movimiento", curves: ["Constante", "Suave", "Con impulso"], timeline: "Línea de tiempo" },
    labs: {
      label: "Experimentos",
      names: ["Peso", "Dirección", "Onda"],
      questions: ["¿Y si las letras reaccionaran a ti?", "¿Y si todo mirara al mismo punto?", "¿Y si un toque se propagara?"],
      hints: ["Pasa el cursor o el dedo por las letras.", "Pasa el cursor o el dedo por el área.", "Haz clic o toca en cualquier lugar."],
    },
  },
  "fr-FR": {
    builder: { label: "Composez une pièce", pieces: ["Graphique", "Liste", "Progression"], piece: "Composant", color: "Couleur", colors: ["Rose", "Violet", "Orange", "Bleu"], corners: "Angles", theme: "Thème", themes: ["Clair", "Sombre"], save: "Continuer" },
    less: "Diminuer",
    more: "Augmenter",
    note: "Démonstration illustrative, avec des données fictives.",
    restart: "Recommencer",
    currency: "EUR",
    goal: { name: "Voyage", expense: "Dépense imprévue", options: ["Garder le montant", "Garder l’échéance"], month: "par mois", months: "mois" },
    ledger: { hint: "Touchez pour ajouter ou retirer.", left: "Reste ce mois-ci", income: 4000, entries: [["Loyer", 1800], ["Courses", 700], ["Transport", 300], ["Loisirs", 400]] },
    missions: {
      types: ["Défi", "Découverte", "Collaboration"],
      list: [
        ["Faites rire tout le groupe sans dire un mot.", "Racontez une histoire avec trois objets de la table."],
        ["Trouvez quelqu’un qui a changé de ville plus souvent que vous.", "Découvrez un talent que personne ici ne connaissait."],
        ["Composez la playlist du soir, une chanson par personne.", "Inventez un nouveau toast, un mot chacun."],
      ],
    },
    circle: { invite: "Inviter quelqu’un", result: (people, pairs) => `${people} personnes, ${pairs} ${pairs === 1 ? "rencontre possible" : "rencontres possibles"}` },
    tasks: { goal: "Objectif d’argent de poche", done: "Objectif atteint.", reward: 5, list: ["Faire son lit", "Arroser les plantes", "Ranger les jouets", "Aider à la vaisselle"] },
    web: { stages: ["Structure", "Contenu", "Design"], label: "Étapes d’un site", width: "Largeur d’écran" },
    tools: {
      label: "Une skill en action",
      rules: [
        { name: "Couper les clichés", before: "Dans un monde en constante évolution, ", after: "" },
        { name: "Dire ce que c’est", before: "il est essentiel de disposer d’une solution innovante qui organise ", after: "cette application organise " },
        { name: "Être précis", before: "de manière simple, pratique et efficace.", after: "en une seule liste par jour." },
      ],
      middle: "vos tâches ",
      words: (count) => `${count} mots`,
    },
    motion: { play: "Lire", pause: "Pause", label: "Courbe de mouvement", curves: ["Constante", "Douce", "Avec élan"], timeline: "Ligne de temps" },
    labs: {
      label: "Expériences",
      names: ["Poids", "Direction", "Onde"],
      questions: ["Et si les lettres réagissaient à vous ?", "Et si tout regardait le même point ?", "Et si un geste se propageait ?"],
      hints: ["Passez le curseur ou le doigt sur les lettres.", "Passez le curseur ou le doigt sur la zone.", "Cliquez ou touchez n’importe où."],
    },
  },
  "it-IT": {
    builder: { label: "Crea un pezzo", pieces: ["Grafico", "Lista", "Progresso"], piece: "Componente", color: "Colore", colors: ["Rosa", "Viola", "Arancione", "Blu"], corners: "Angoli", theme: "Tema", themes: ["Chiaro", "Scuro"], save: "Continua" },
    less: "Riduci",
    more: "Aumenta",
    note: "Dimostrazione illustrativa con dati fittizi.",
    restart: "Ricomincia",
    currency: "EUR",
    goal: { name: "Viaggio", expense: "Spesa imprevista", options: ["Mantieni l’importo", "Mantieni la scadenza"], month: "al mese", months: "mesi" },
    ledger: { hint: "Tocca per includere o togliere.", left: "Resta questo mese", income: 4000, entries: [["Affitto", 1800], ["Spesa", 700], ["Trasporti", 300], ["Svago", 400]] },
    missions: {
      types: ["Sfida", "Scoperta", "Collaborazione"],
      list: [
        ["Fai ridere tutto il gruppo senza dire una parola.", "Racconta una storia con tre oggetti sul tavolo."],
        ["Trova chi ha cambiato città più volte di te.", "Scopri un talento che nessuno qui conosceva."],
        ["Create la playlist della serata, una canzone a testa.", "Inventate un brindisi nuovo, una parola ciascuno."],
      ],
    },
    circle: { invite: "Invita qualcuno", result: (people, pairs) => `${people} persone, ${pairs} ${pairs === 1 ? "incontro possibile" : "incontri possibili"}` },
    tasks: { goal: "Obiettivo della paghetta", done: "Obiettivo raggiunto.", reward: 5, list: ["Rifare il letto", "Annaffiare le piante", "Riordinare i giochi", "Aiutare con i piatti"] },
    web: { stages: ["Struttura", "Contenuto", "Design"], label: "Fasi di un sito", width: "Larghezza dello schermo" },
    tools: {
      label: "Una skill in azione",
      rules: [
        { name: "Togli i cliché", before: "Nel dinamico mondo di oggi, ", after: "" },
        { name: "Di’ che cos’è", before: "è fondamentale avere una soluzione innovativa che organizza ", after: "questa app organizza " },
        { name: "Sii specifico", before: "in modo semplice, pratico ed efficiente.", after: "in un’unica lista al giorno." },
      ],
      middle: "le tue attività ",
      words: (count) => `${count} parole`,
    },
    motion: { play: "Riproduci", pause: "Pausa", label: "Curva di movimento", curves: ["Costante", "Morbida", "Con slancio"], timeline: "Linea del tempo" },
    labs: {
      label: "Esperimenti",
      names: ["Peso", "Direzione", "Onda"],
      questions: ["E se le lettere reagissero a te?", "E se tutto guardasse lo stesso punto?", "E se un tocco si diffondesse?"],
      hints: ["Passa il cursore o il dito sulle lettere.", "Passa il cursore o il dito sull’area.", "Fai clic o tocca ovunque."],
    },
  },
}
