import { bust, crew, type CrewMember, type Mood } from "@/content/crew";

/** A round crew portrait: the character's head and shoulders in front of their app room. */
export function CrewAvatar({ id, mood, className = "" }: { id: CrewMember["id"]; mood: Mood; className?: string }) {
  const room = crew.find((c) => c.id === id)?.room ?? "room";
  return (
    <span className={`relative block aspect-square overflow-hidden rounded-full bg-mint ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/rooms/bg_${room}.svg`} alt="" className="absolute inset-0 h-full w-full scale-110 object-cover object-[50%_58%] blur-[1px]" draggable={false} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={bust(id, mood)}
        alt=""
        className="relative h-full w-full origin-[50%_30%] translate-y-[12%] scale-[1.2] object-cover"
        draggable={false}
      />
    </span>
  );
}
