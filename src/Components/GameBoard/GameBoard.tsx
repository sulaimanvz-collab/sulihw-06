import "./GameBoard.css";
import type { CellType } from "../../types";
import Cell from "../Cell/Cell";

interface Props {
  cells: CellType[];
  onCellClick: (index: number) => void;
  gameOver: boolean;
}

const GameBoard = ({ cells, onCellClick, gameOver }: Props) => {
  return (
    <div className="GameBoard">
      {cells.map((cell, index) => (
        <Cell
          key={index}
          cell={cell}
          gameOver={gameOver}
          onClick={() => onCellClick(index)}
        />
      ))}
    </div>
  );
};

export default GameBoard;
