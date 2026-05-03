import "./Cell.css";
import type { CellType } from "../../types";

interface Props {
  cell: CellType;
  onClick: () => void;
  gameOver: boolean;
}
