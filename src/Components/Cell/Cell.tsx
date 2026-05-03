import "./Cell.css";
import type { CellType } from "../../types";

interface Props {
  cell: CellType;
  onClick: () => void;
  gameOver: boolean;
}

const Cell = ({ cell, onClick, gameOver }: Props) => {
  let cellClass = ["Cell"];

  if (cell.clicked) {
    cellClass.push("Cell-opened");
  }

  return (
    <div
      className={cellClass.join(" ")}
      onClick={!gameOver ? onClick : undefined}
    >
      {cell.clicked && cell.hasItem ? "💰" : null}
    </div>
  );
};

export default Cell;
