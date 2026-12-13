import { BoardWrapper } from "@/components/BoardWrapper";
import { Movements } from "@/components/Movements";
import { useChess } from "@/hooks/useChess";

export const Game = () => {
  const { squares, handleMove } = useChess();
  return (
    <section className="flex h-full w-full min-h-0 gap-5 flex-wrap justify-center">
      <BoardWrapper squares={squares} handleMove={handleMove} />
      <Movements />
    </section>
  );
};
