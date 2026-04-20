import { useState, useEffect } from 'react'
import type { PokemonListItem, PokemonListResponse } from './types/pokemon'
import './App.css'
import PokemonList from './componentes/PokemonList'
import PokemonCard from './componentes/PokemonCard'



function App() {

  const [pokemon,setPokemon] = useState<PokemonListItem[]>([])
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedPokemon, setSelectedPokemon] = useState<string | null>(null);
  
const handleSelect = (name: string) => {
    setSelectedPokemon(name);
};
  
  const fetchPokemon = async ( )=>{

  try{
    setLoading(true);
    const response =await fetch('https://pokeapi.co/api/v2/pokemon?limit=20')
      const data = await response.json();
      console.log(data);
      setPokemon(data.results);
   
  
  }
     catch{
      setError('Error fetching Pokémon:');
     }
     finally{ 
      setLoading(false);
     }

     
  }
useEffect(()=>{
  console.log("FETCH");
  
  fetchPokemon();
},[])

  if (loading) return <h2>Cargando...</h2>;
  if (error) return <h2>{error}</h2>;


  return (
  <> 
    <h1>Pokémon List</h1>
  <PokemonList
  pokemons={pokemon}
  selected={selectedPokemon}
  onSelect={handleSelect}
/>
  </>
  );
}
export default App
