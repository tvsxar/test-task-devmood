import { useEffect, useContext } from 'react'
import { CharactersContext } from '../context/CharactersContext';
import { useParams } from 'react-router-dom';
import CharacterInfoCard from '../components/CharacterInfoCard';

function CharacterDetailPage() {
  const { currentCharacter, error, loading, getCharacterById } = useContext(CharactersContext);

  const { id } = useParams();


  useEffect(() => {
    getCharacterById(id);
  }, [id])

  if (loading || !currentCharacter) {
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
          Error loading current character: {error.message}
        </div>
      </div>
    );
  }

  return (
    <CharacterInfoCard 
    currentCharacter={currentCharacter} />
  )
}

export default CharacterDetailPage
