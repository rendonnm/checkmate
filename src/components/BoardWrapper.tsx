import { Board } from "@/components/Board";
import { PlayerRow } from "@/components/PlayerRow";
import { CHESS_TEAM_COLORS } from "@/constants/board";
import type { PieceDataProps, HandleMoveProps } from "@/types/chess";

interface BoardProps {
  squares: (PieceDataProps | null)[][];
  handleMove: ({ pieceData, from, to }: HandleMoveProps) => void;
}

export const BoardWrapper = ({ squares, handleMove }: BoardProps) => {
  return (
    <section className="flex min-w-0 min-h-0 flex-[0_1_auto] flex-col pl-8 py-4 pr-3">
      <PlayerRow
        name="Magnus Carlsen"
        className="mb-3"
        time={60_000}
        color={CHESS_TEAM_COLORS.black}
        elo={2849}
      />
      <div className="flex h-fit w-fit min-h-0 min-w-0 max-w-full">
        <Board squares={squares} handleMove={handleMove} />
      </div>
      <PlayerRow
        name="Hikaru Nakamura"
        className="mt-8"
        time={60_000}
        color={CHESS_TEAM_COLORS.white}
        elo={2740}
      />
    </section>
  );
};
