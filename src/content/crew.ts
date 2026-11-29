export type Mood = "idle" | "happy" | "proud" | "worried" | "unimpressed";
export const moods: Mood[] = ["idle", "happy", "proud", "worried", "unimpressed"];

export type CrewMember = {
  id: "sunny" | "rio" | "coachJim" | "mira";
  name: string;
  tagline: string;
  style: string;
  /** App illustration shown next to their name (`public/icons/<icon>.svg`). */
  icon: string;
  /** Real lines from the character voice script. */
  phoneLine: string;
  winLine: string;
  accent: string;
  /** The app shop room shown behind them on the crew card (`public/rooms/bg_<room>.svg`). */
  room: string;
};

export const crew: CrewMember[] = [
  {
    id: "sunny",
    name: "Sunny",
    tagline: "The bubbly go-getter",
    style: "Bright and bouncy. Celebrates every small win.",
    icon: "weather_sun",
    phoneLine: "Wait! Study stuff or side quest?",
    winLine: "You did it! Little victory dance!",
    accent: "#F2994A",
    room: "room",
  },
  {
    id: "rio",
    name: "Rio",
    tagline: "The cool, chill guy",
    style: "Relaxed and dry. Low-key, never dismissive.",
    icon: "food_coffeeMug",
    phoneLine: "We studying on that, or chilling?",
    winLine: "Made it happen. Now kick back.",
    accent: "#5E6C8A",
    room: "coffeeShop",
  },
  {
    id: "coachJim",
    name: "Coach Jim",
    tagline: "The tough-love coach",
    style: "Crisp and decisive. Calls you recruit.",
    icon: "gear_whistle",
    phoneLine: "Enough scrolling. Give me one question!",
    winLine: "Promise kept. That's how you show up!",
    accent: "#D94C3D",
    room: "sportsField",
  },
  {
    id: "mira",
    name: "Mira",
    tagline: "The sweet-but-firm mom",
    style: "Warm and firm. Sets a boundary, then helps.",
    icon: "flipFlop",
    phoneLine: "Love. Your book is right there.",
    winLine: "You finished. I'm proud of you.",
    accent: "#3E9C8F",
    room: "kitchen",
  },
];

export const face = (id: string, mood: Mood) => `/crew/face_${id}_${mood}.png`;
/** Transparent head-and-shoulders render (720px) for the crew cards. */
export const bust = (id: string, mood: Mood) => `/crew/bust_${id}_${mood}.png`;
