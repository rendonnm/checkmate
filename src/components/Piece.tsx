import type { IndexPosition, PieceDataProps } from "@/types/chess";
import { PIECE_SVG } from "@/constants/pieces";

interface PieceSquareProps extends PieceDataProps {
  index: IndexPosition;
}

export const Piece = ({ type, color, index }: PieceSquareProps) => {
  const svgSrc = PIECE_SVG[color][type];
  return (
    <div className="size-full cursor-grab active:bg-blue-400 dragging:opacity-50">
      <img
        className="select-none"
        src={svgSrc}
        alt={`${color} ${type} icon`}
        onDragStart={(e) => {
          e.dataTransfer.effectAllowed = "move";
          e.dataTransfer.setData("piece", JSON.stringify({ type, color }));
          e.dataTransfer.setData("square", JSON.stringify(index));
        }}
      />
    </div>
  );
};
