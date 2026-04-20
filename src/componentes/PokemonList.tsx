import type{ PokemonListItem } from "../types/pokemon"
import PokemonCard from "./PokemonCard"
import "./PokemonList.css"
  type Props = {
  pokemons: PokemonListItem[];
  selected: string | null;
  onSelect: (name: string) => void;
};

function PokemonList ({pokemons, selected, onSelect}:Props){

    return(
        <>
        <div className="pokemon-grid">
      {pokemons.map((p) => (
        <PokemonCard
          key={p.name}
          nombre={p.name}
          onSelect={onSelect}
          isSelected={selected === p.name}
        />
      ))}
    </div>
        
        
        
        
        
        
        
        </>
    )
}
export default PokemonList