export default function GameOver({winner,reiniciarJuego}){
    return <div id="game-over">
        <h2>Game over!</h2>
        {winner && <p>{winner} won!</p>}
        {!winner && <p>it is a draw!</p>}
        <p>
            <button onClick={reiniciarJuego}>Rematch!</button>
        </p>
    </div>
}