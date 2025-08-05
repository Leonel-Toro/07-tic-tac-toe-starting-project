import { useState } from "react";

export default function Player({name, symbol, isPlaying, changeName}){
    const [isEditing, setIsEditing] = useState(false);
    const [playerName, setPlayerName] = useState(name);
    function editarPlayer(){
        setIsEditing(editing => !editing);
        if(isEditing){
            changeName(symbol,playerName);
        }
    }

    function handleChange(event){
        setPlayerName(event.target.value);
    }

    return(<li className={isPlaying ? "active" : ''}>
        <span className="player">
            {!isEditing ? <span className="player-name" >{playerName != name ? playerName : name}</span> : <input type="text" required value={playerName} onChange={handleChange} />}
            <span className="player-symbol">{symbol}</span>
        </span>
        <button onClick={editarPlayer} id="edit">{isEditing ? "Save" : "Edit"}</button>
      </li>);
}