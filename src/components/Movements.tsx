import type { Move } from "chess.js";

interface MovementsProps {
  moves: Move[][];
}

export const Movements = ({ moves }: MovementsProps) => {
  return (
    <aside className="game-movements flex h-full w-full shrink-0 flex-col overflow-hidden rounded-xl bg-blue-950 text-white">
      <header className="flex items-center justify-between border-b border-white/10 p-4">
        <h2 className="text-lg font-semibold">Moves</h2>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto">
        <table className="w-full table-fixed text-sm">
          <thead className="sticky top-0 bg-blue-950 text-xs text-white/50">
            <tr>
              <th scope="col" className="w-12 py-3">
                #
              </th>
              <th scope="col" className="text-left">
                White
              </th>
              <th scope="col" className="text-left">
                Black
              </th>
            </tr>
          </thead>

          <tbody>
            {moves.map(([move1, move2], index) => (
              <tr
                key={index}
                className="transition-colors odd:bg-white/5 hover:bg-white/10"
              >
                <td className="py-2 text-center text-white/40 tabular-nums">
                  {index + 1}.
                </td>

                {move1 && (
                  <td>
                    <MoveCell move={move1} />
                  </td>
                )}
                {move2 && (
                  <td>
                    <MoveCell move={move2} />
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </aside>
  );
};

const MoveCell = ({ move }: { move: Move }) => {
  return (
    <div className="flex items-center gap-2 py-1">
      <span aria-hidden="true" className="text-xl leading-none">
        {move.piece}
      </span>

      <span className="font-medium">{move.san}</span>
    </div>
  );
};
