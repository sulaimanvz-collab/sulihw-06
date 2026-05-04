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

const App = () => {
  const [cells, setCells] = useState<CellType[]>(createCells());
  const [attempts, setAttempts] = useState<number>(0);
  const [gameOver, setGameOver] = useState<boolean>(false);

  const handleCellClick = (index: number) => {
    if (cells[index].clicked || gameOver) {
      return;
    }

    const updatedCells = [...cells];
    updatedCells[index] = {
      ...updatedCells[index],
      clicked: true,
    };

    setCells(updatedCells);
    setAttempts((prev) => prev + 1);

    if (updatedCells[index].hasItem) {
      setGameOver(true);
    }
  };

  const resetGame = () => {
    setCells(createCells());
    setAttempts(0);
    setGameOver(false);
  };

  return (
    <div className="App">
      <h1>Найди денюжку</h1>
      <Counter attempts={attempts} />
      {gameOver ? <h2>Денюжка найдена!</h2> : null}
      <GameBoard
        cells={cells}
        onCellClick={handleCellClick}
        gameOver={gameOver}
      />
      <ResetForm onReset={resetGame} />
    </div>
  );
};

export default App;
