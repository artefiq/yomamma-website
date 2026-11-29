export type Mood = "idle" | "happy" | "proud" | "worried" | "unimpressed";
export const moods: Mood[] = ["idle", "happy", "proud", "worried", "unimpressed"];

export type CrewMember = {
  id: "sunny" | "rio" | "coachJim" | "mira";
  name: string;
  tagline: string;
  style: string;
  emoji: string;
  /** Real lines from the character voice script. */
  phoneLine: string;
  winLine: string;
  /** Finishing lines for the talking styles: kind (Gentle) and cheeky (Tough love). */
  kind: string;
  cheeky: string;
  accent: string;
};

export const crew: CrewMember[] = [
  {
    id: "sunny",
    name: "Sunny",
    tagline: "The bubbly go-getter",
    style: "Bright and bouncy. Celebrates every small win.",
    emoji: "☀️",
    phoneLine: "Wait! Study stuff or side quest?",
    winLine: "You did it! Little victory dance!",
    kind: "Yes! That's my brilliant study buddy!",
    cheeky: "What, like finishing was hard?",
    accent: "#F2994A",
  },
  {
    id: "rio",
    name: "Rio",
    tagline: "The cool, chill guy",
    style: "Relaxed and dry. Low-key, never dismissive.",
    emoji: "☕",
    phoneLine: "We studying on that, or chilling?",
    winLine: "Made it happen. Now kick back.",
    kind: "You handled that. Respect.",
    cheeky: "All that buildup. Still handled it.",
    accent: "#5E6C8A",
  },
  {
    id: "coachJim",
    name: "Coach Jim",
    tagline: "The tough-love coach",
    style: "Crisp and decisive. Calls you recruit.",
    emoji: "📋",
    phoneLine: "Enough scrolling. Give me one question!",
    winLine: "Promise kept. That's how you show up!",
    kind: "Now THAT'S what I'm talking about!",
    cheeky: "All that drama. Task still got handled!",
    accent: "#D94C3D",
  },
  {
    id: "mira",
    name: "Mira",
    tagline: "The sweet-but-firm mom",
    style: "Warm and firm. Sets a boundary, then helps.",
    emoji: "🩴",
    phoneLine: "Love. Your book is right there.",
    winLine: "You finished. I'm proud of you.",
    kind: "There. You did it, sweetheart.",
    cheeky: "Oh. So the book does open.",
    accent: "#3E9C8F",
  },
];

export const face = (id: string, mood: Mood) => `/crew/face_${id}_${mood}.png`;
