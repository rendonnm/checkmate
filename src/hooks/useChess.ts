import { useState } from "react";
import { xAxisTicks, yAxisTicks } from "@/constants/board";
import type { HandleMoveProps } from "@/types/chess";
import { Chess } from "chess.js";

function chunk<T>(array: T[], size: number): T[][] {
  const chunks: T[][] = [];

  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size));
  }

  return chunks;
}

function getGameState(chess: Chess) {
  return {
    squares: chess.board(),
    moves: chunk(chess.history({ verbose: true }), 2),
    turn: chess.turn(),
  };
}

export function useChess() {
  const [chessGame] = useState(() => new Chess());
  const [gameState, setGameState] = useState(() => getGameState(chessGame));

  function handleMove({ from, to }: HandleMoveProps) {
    if (from.row === to.row && from.column === to.column) return;

    const formattedFrom = `${xAxisTicks[from.column]}${yAxisTicks[yAxisTicks.length - 1 - from.row]}`;
    const formattedTo = `${xAxisTicks[to.column]}${yAxisTicks[yAxisTicks.length - 1 - to.row]}`;

    try {
      chessGame.move({
        from: formattedFrom,
        to: formattedTo,
        promotion: "q",
      });
    } catch {
      return;
    }

    setGameState(getGameState(chessGame));
  }

  return { ...gameState, handleMove };
}
