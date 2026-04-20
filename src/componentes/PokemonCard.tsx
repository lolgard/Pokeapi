import type{PokemonDetail } from "../types/pokemon"
import { useState, useEffect } from "react"
import "./PokemonCard.css"
type Props = {
    nombre: string;
    onSelect?: (name: string) => void;
    isSelected?: boolean;
}

function PokemonCard({ nombre, onSelect, isSelected }: Props){
    const [PokemonDetail, setPokemonDetail] = useState<PokemonDetail | null>(null);
    const fetchDetail= async()=>{
        try{
            const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`);
            const data = await response.json();
            setPokemonDetail(data);
        }catch(error){
            console.error("Error fetching Pokémon details:", error);
        }
    };

   useEffect(() => {
  if (!nombre) return;
  fetchDetail();
}, [nombre]);

return (
  <div
    className={`card ${isSelected ? "selected" : ""}`}
    onClick={() => onSelect && onSelect(nombre)}
  >
    <h3 className="pokemon-name">
      {nombre}
    </h3>

    {!PokemonDetail && (
      <p className="loading">Cargando...</p>
    )}

    {PokemonDetail?.sprites?.front_default && (
      <img
        className="pokemon-image"
        src={PokemonDetail.sprites.front_default}
        alt={nombre}
      />
    )}

    <div className="types">
      {PokemonDetail?.types?.map((t) => (
        <span key={t.type.name} className="type-badge">
          {t.type.name}
        </span>
      ))}
    </div>

    {/* 🔥 STATS SOLO SI ESTA SELECCIONADO */}
    {isSelected && PokemonDetail?.stats && (
      <div className="stats">
        {PokemonDetail.stats.map((s) => (
          <div key={s.stat.name} className="stat-row">
            <span className="stat-name">{s.stat.name}</span>
            <span className="stat-value">{s.base_stat}</span>
          </div>
        ))}
      </div>
    )}
  </div>
);
}
export default PokemonCard