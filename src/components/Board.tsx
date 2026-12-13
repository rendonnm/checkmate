import { yAxisTicks, xAxisTicks } from "@/constants/board";
import type { PieceDataProps, HandleMoveProps } from "@/types/chess";
import { BoardXAxisTicks, BoardYAxisTicks } from "@/components/BoardTicks";
import { Square } from "@/components/Square";

interface BoardProps {
  squares: (PieceDataProps | null)[][];
  handleMove: ({ pieceData, from, to }: HandleMoveProps) => void;
}

export const Board = ({ squares, handleMove }: BoardProps) => {
  return (
    <article className="relative grid w-[calc(100vh-160px)] max-w-full aspect-square grid-cols-8 grid-rows-8 shadow-md/10 rounded-sm bg-[url(https://images.chesscomfiles.com/chess-themes/boards/icy_sea/200.png)] bg-contain">
      <BoardYAxisTicks />
      {squares.map((row, r) => {
        return row.map((cell, c) => {
          const index = {
            row: r,
            column: c,
          };

          const position = `${xAxisTicks[c]}${yAxisTicks.toReversed()[r]}`;

          return (
            <Square
              key={position}
              ariaLabel={position}
              index={index}
              piece={cell}
              handleMove={handleMove}
            />
          );
        });
      })}
      <BoardXAxisTicks />
    </article>
  );
};
