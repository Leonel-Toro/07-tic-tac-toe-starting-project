import Player from "./components/Player";
import GameBoard from "./components/GameBoard";
import Log from "./components/Log";
import { WINNING_COMBINATIONS } from "./components/WINNING_COMBINATIONS";
import GameOver from "./components/GameOver";
import { useState } from "react";

const initialGameBoard = [
  [null, null, null],
  [null, null, null],
  [null, null, null]
];

function getCurrentPlayer(gameTurns){
  if(gameTurns.length > 0 && gameTurns[0].player === 'X'){
    return 'O';
  }
  return 'X';
}

function App() {  
  const [player, setPlayer] = useState({
    X: 'Player 1',
    O: 'Player 2'    
  });
  const [gameTurns, setGameTurns] = useState([]);
  const currentPlayer = getCurrentPlayer(gameTurns);
  //hacemos una copia profunda para no modificar la variable original es decir initialgameboard
  let gameBoard = [...initialGameBoard.map(array=>[...array])];
  for(const turno of gameTurns){
      const { square, player } = turno;
      const { row, col } = square;
      gameBoard[row][col] = player;
  }

  let winner;

  for(const combination of WINNING_COMBINATIONS){
    const firstSquareSymbol = gameBoard[combination[0].row][combination[0].column];
    const secondSquareSymbol = gameBoard[combination[1].row][combination[1].column];
    const thirdSquareSymbol = gameBoard[combination[2].row][combination[2].column];
    if(firstSquareSymbol && firstSquareSymbol === secondSquareSymbol && firstSquareSymbol === thirdSquareSymbol){
      winner = player[firstSquareSymbol];
    }
  }

  const draw = gameTurns.length === 9 && !winner;

  function reiniciarJuego(){
    setGameTurns([]);
  }

  function readyToPlay(rowIndex, colIndex){
    setGameTurns((prevTurns) => {
      const playerActive = getCurrentPlayer(prevTurns);
      const updatedTurns = [{
        square: { row: rowIndex, col: colIndex}, player: playerActive},
         ...prevTurns
        ];
      return updatedTurns;
    });
  }

  function definirPlayerName(symbol,playerName){
    setPlayer((prevPlayer)=>{
      return{
        ...prevPlayer,[symbol]: playerName
      };
    })
  }
   return (
    <main>
      <div id="game-container">
        <ol id="players" className="highlight-player"> 
          <Player name="Player 1" symbol="X" isPlaying={currentPlayer === 'X'} changeName={definirPlayerName}/>
          <Player name="Player 2" symbol="O" isPlaying={currentPlayer === 'O'} changeName={definirPlayerName}/>
        </ol>
        {(winner || draw) && <GameOver winner={winner} reiniciarJuego={reiniciarJuego} />}
        <GameBoard readyToPlayClick={readyToPlay} board={gameBoard}/>
      </div>
      <Log turno={gameTurns} player={player}/>
    </main>
  )
}

export default App
