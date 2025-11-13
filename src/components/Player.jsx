import { useState } from "react";

export default function Player({
  initialName,
  symbol,
  isActive,
  onChangeName,
}) {
  // Estado para guardar el nombre actual del jugador.
  const [playerName, setPlayerName] = useState(initialName);

  const [isEditing, setIsEditing] = useState(false);

  function handleEditClick() {
    // Cambia el valor de isEditing:
    // Si estaba false pasa a true, y si estaba true pasa a false.
    // La función en el setState es para asegurarnos de usar el valor más reciente.
    setIsEditing(() => !isEditing);

    if (isEditing) {
      onChangeName(symbol, playerName);
    }
  }

  function handleChange(event) {
    // `event` es el evento del input.
    // `event.target` es el input en sí.
    // `event.target.value` es el texto que el usuario escribió.
    // Aquí actualizamos el estado `playerName` con lo que se escribió en el input.
    setPlayerName(event.target.value);
  }

  return (
    <li className={isActive ? "active" : undefined}>
      <span className="player">
        {isEditing ? (
          <input
            type="text"
            required
            value={playerName}
            onChange={handleChange}
          ></input>
        ) : (
          <span className="player-name">{playerName}</span>
        )}
        <span className="player-symbol">{symbol}</span>
      </span>
      <button onClick={handleEditClick}>{isEditing ? "Save" : "Edit"}</button>
    </li>
  );
}
