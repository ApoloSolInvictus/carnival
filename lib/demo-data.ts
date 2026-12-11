export type MaskTheme = "sage" | "violet" | "sand" | "blue" | "rose" | "ink";

export type Person = {
  id: string;
  name: string;
  nickname: string;
  age: number;
  pronouns: string;
  city: string;
  country: string;
  language: string;
  match: number;
  theme: MaskTheme;
  interests: string[];
  values: string[];
  note: string;
  online?: boolean;
};

export const people: Person[] = [
  {
    id: "maia",
    name: "Maia",
    nickname: "maia.escucha",
    age: 29,
    pronouns: "ella · she",
    city: "San José",
    country: "Costa Rica",
    language: "ES · EN",
    match: 96,
    theme: "sage",
    interests: ["Filosofía", "Cine", "Naturaleza"],
    values: ["Curiosidad", "Ternura"],
    note: "Creo que escuchar también es una forma de viajar.",
    online: true,
  },
  {
    id: "leo",
    name: "Leo",
    nickname: "leo.entrelineas",
    age: 31,
    pronouns: "él · he",
    city: "Lisboa",
    country: "Portugal",
    language: "PT · EN · ES",
    match: 92,
    theme: "violet",
    interests: ["Música", "Ética", "Café"],
    values: ["Honestidad", "Humor"],
    note: "¿Qué canción te ha acompañado en más de una vida?",
  },
  {
    id: "sam",
    name: "Sam",
    nickname: "sam.pregunta",
    age: 27,
    pronouns: "elle · they",
    city: "Ciudad de México",
    country: "México",
    language: "ES · EN",
    match: 89,
    theme: "sand",
    interests: ["Arte", "Futuros", "Poesía"],
    values: ["Libertad", "Cuidado"],
    note: "Colecciono preguntas que no necesitan una respuesta rápida.",
    online: true,
  },
  {
    id: "ines",
    name: "Inés",
    nickname: "ines.sobremesa",
    age: 34,
    pronouns: "ella · she",
    city: "Montevideo",
    country: "Uruguay",
    language: "ES · IT",
    match: 87,
    theme: "rose",
    interests: ["Literatura", "Mar", "Historia"],
    values: ["Empatía", "Justicia"],
    note: "La sobremesa es mi formato favorito de conversación.",
  },
  {
    id: "noor",
    name: "Noor",
    nickname: "noor.barrios",
    age: 30,
    pronouns: "elle · they",
    city: "Ámsterdam",
    country: "Países Bajos",
    language: "EN · AR · NL",
    match: 85,
    theme: "blue",
    interests: ["Arquitectura", "Ciudad", "Jazz"],
    values: ["Apertura", "Paciencia"],
    note: "Intento encontrar un poema en cada barrio nuevo.",
    online: true,
  },
  {
    id: "ari",
    name: "Ari",
    nickname: "ari.cotidiano",
    age: 28,
    pronouns: "él · they",
    city: "Seúl",
    country: "Corea del Sur",
    language: "KO · EN",
    match: 83,
    theme: "ink",
    interests: ["Ciencia", "Cocina", "Filosofía"],
    values: ["Asombro", "Lealtad"],
    note: "Me interesan las ideas que cambian lo cotidiano.",
  },
];

export const initialConversations = [
  {
    id: "maia",
    name: "Maia",
    nickname: "maia.escucha",
    theme: "sage" as const,
    preview: "Me quedé pensando en lo que dijiste…",
    time: "10:42",
    unread: 2,
    online: true,
    messages: [
      { from: "them" as const, text: "Hola, qué gusto coincidir por aquí." },
      { from: "me" as const, text: "También me alegra. ¿Qué te hizo quedarte con esa pregunta?" },
      { from: "them" as const, text: "Me quedé pensando en lo que dijiste sobre escuchar." },
    ],
  },
  {
    id: "leo",
    name: "Leo",
    nickname: "leo.entrelineas",
    theme: "violet" as const,
    preview: "Esa canción sí se siente como volver a casa.",
    time: "Ayer",
    unread: 0,
    online: false,
    messages: [
      { from: "me" as const, text: "¿Qué canción te ha acompañado en más de una vida?" },
      { from: "them" as const, text: "Una que cambia cada vez que yo cambio." },
      { from: "them" as const, text: "Esa canción sí se siente como volver a casa." },
    ],
  },
  {
    id: "sam",
    name: "Sam",
    nickname: "sam.pregunta",
    theme: "sand" as const,
    preview: "Te comparto el ensayo que te mencioné.",
    time: "Mar",
    unread: 0,
    online: true,
    messages: [
      { from: "them" as const, text: "Te comparto el ensayo que te mencioné." },
      { from: "me" as const, text: "Gracias, lo leo con calma hoy." },
    ],
  },
];

export const agoraPosts = [
  {
    id: "post-1",
    author: "Inés",
    nickname: "@ines.sobremesa",
    theme: "rose" as const,
    location: "Montevideo · hace 18 min",
    topic: "PREGUNTA ABIERTA",
    text: "¿Qué idea cambió tu forma de tratar a alguien que no conocías?",
    replies: 24,
  },
  {
    id: "post-2",
    author: "Noor",
    nickname: "@noor.barrios",
    theme: "blue" as const,
    location: "Ámsterdam · hace 1 h",
    topic: "FILOSOFÍA COTIDIANA",
    text: "A veces cuidar una ciudad empieza con aprender el nombre de quien la habita.",
    replies: 16,
  },
  {
    id: "post-3",
    author: "Ari",
    nickname: "@ari.cotidiano",
    theme: "ink" as const,
    location: "Seúl · hace 3 h",
    topic: "LO QUE ESTAMOS LEYENDO",
    text: "Busco libros que hagan mejores preguntas, aunque no intenten resolverlas.",
    replies: 9,
  },
];
