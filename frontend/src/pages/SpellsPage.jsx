import { useContext, useEffect } from "react";
import { CharactersContext } from "../context/CharactersContext";
import SpellsTable from "../components/SpellsTable";

function SpellsPage() {
  const { spells, error, loading, getSpells } = useContext(CharactersContext);

  useEffect(() => {
    getSpells();
  }, [])

  if (loading || !spells) {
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
          Error loading current spells: {error.message}
        </div>
      </div>
    );
  }

  return (
    <SpellsTable 
    spells={spells} />
  )
}

export default SpellsPage
