import { PlayerInfo } from "@/components/PlayerInfo";
import { PlayerTime } from "@/components/PlayerTime";
import type { ChessTemColor } from "@/constants/board";

interface PlayerRowProps {
  name: string;
  time: number;
  color: ChessTemColor;
  elo?: number;
  className?: string;
}

export const PlayerRow = ({
  name,
  className,
  time,
  color,
  elo,
}: PlayerRowProps) => {
  return (
    <article
      className={`flex gap-3 text-white h-10 justify-between ${className ? className : ""}`}
    >
      <PlayerInfo name={name} elo={elo} />
      <PlayerTime time={time} color={color} />
    </article>
  );
};
