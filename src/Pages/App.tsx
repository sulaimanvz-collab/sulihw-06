import { useState } from "react";
import "./App.css";
import type { CellType } from "../types";
import GameBoard from "../Components/GameBoard/GameBoard";
import Counter from "../Components/Counter/Counter";
import ResetForm from "../Components/ResetForm/ResetForm";

const createCells = (): CellType[] => {
  const cells: CellType[] = [];

  for (let i = 0; i < 36; i++) {
    cells.push({
      hasItem: false,
      clicked: false,
    });
  }

  const randomIndex = Math.floor(Math.random() * 36);
  cells[randomIndex].hasItem = true;

  return cells;
};



export default App;
