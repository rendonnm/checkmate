import { BoardWrapper } from "@/components/BoardWrapper";
import { Movements } from "@/components/Movements";
import { useChess } from "@/hooks/useChess";

interface GameProps {
  showMoves: boolean;
}

export const Game = ({ showMoves }: GameProps) => {
  const { squares, handleMove } = useChess();
  return (
    <section className="flex h-full w-full min-h-0 gap-5 flex-wrap justify-center">
      <BoardWrapper squares={squares} handleMove={handleMove} />
      {showMoves && <Movements />}
    </section>
  );
};
