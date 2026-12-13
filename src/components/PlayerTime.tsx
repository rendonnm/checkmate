import { CHESS_TEAM_COLORS, type ChessTemColor } from "@/constants/board";
import { timeFormatter } from "@/utils/timeFormatter";

interface PlayerTimeProps {
  time: number;
  color: ChessTemColor;
}

export function PlayerTime({ time, color }: PlayerTimeProps) {
  const colorClass =
    color === CHESS_TEAM_COLORS.white
      ? "bg-white text-black"
      : "bg-black text-white";

  return (
    <section
      className={`flex h-10 items-center justify-center gap-3 rounded-sm px-3 text-xl font-medium ${colorClass}`}
    >
      <p>{timeFormatter.format(time)}</p>
    </section>
  );
}
