import { BoardWrapper } from "@/components/BoardWrapper";
import { Movements } from "@/components/Movements";
import { useChess } from "@/hooks/useChess";

interface GameProps {
  showMoves: boolean;
}

export const Game = ({ showMoves }: GameProps) => {
  const { squares, moves, handleMove } = useChess();
  return (
    <section className="game-layout flex h-full w-full min-h-0 flex-wrap content-start justify-center">
      <BoardWrapper squares={squares} handleMove={handleMove} />
      {showMoves && (
        <div className="p-3">
          <Movements moves={moves} />
        </div>
      )}
    </section>
  );
};
