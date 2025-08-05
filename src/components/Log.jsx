export default function Log({turno,player}){
    return(
        <ol id="log">
            {turno.map(turn => (
                <li key={`${turn.square.row}${turn.square.col}`}>
                    {player[turn.player]} seleccionó posición {turn.square.row + 1}, {turn.square.col + 1}
                </li>
            ))}
        </ol>
    )
}