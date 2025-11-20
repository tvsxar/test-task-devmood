import { useContext, useEffect, useState } from "react";
import { CharactersContext } from "../context/CharactersContext";
import CharactersList from "../components/CharactersList";

function CharactersPage() {
  const { characters, error, loading, getCharacters } = useContext(CharactersContext);
  const [visibleCount, setVisibleCount] = useState(16);

  function handleLoadMore() {
    setVisibleCount(prevCount => prevCount + 16);
  }

  useEffect(() => {
    getCharacters();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-xl font-semibold text-gray-600">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-xl font-semibold text-red-600">
          Error loading characters: {error.message}
        </div>
      </div>
    );
  }

  return (
    <CharactersList
    visibleCount={visibleCount}
    handleLoadMore={handleLoadMore}
    characters={characters} />
  )
}

export default CharactersPage
