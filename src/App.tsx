import { Aside } from "@/components/Aside";
import { Game } from "@/components/Game";

export function App() {
  return (
    <div className="flex h-screen w-screen bg-[#0D1117] overflow-hidden">
      <Aside />
      <main className="w-full h-full flex py-4 pr-3 overflow-auto">
        <Game showMoves />
      </main>
    </div>
  );
}
