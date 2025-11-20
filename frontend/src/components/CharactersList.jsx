import { Link } from "react-router-dom";

function CharactersList({characters, visibleCount, handleLoadMore}) {
  return (
    <div className="px-6 pt-10 pb-20 max-w-5xl mx-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold mb-8">Characters</h1>

        <Link to="/" 
        className="inline-flex items-center gap-2 mb-6 text-gray-600 
        hover:text-gray-800 transition-colors">
          <span className="text-xl">←</span>
          <span className="font-medium">Back to Home</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 
      md:grid-cols-3 lg:grid-cols-4 gap-6">
        {characters.slice(0, visibleCount).map(character => (
          <Link to={`/characters/${character.id}`}
            key={character.id}
            className="bg-white border border-gray-200 rounded-xl p-4 min-h-100
            shadow-sm hover:shadow-md hover:scale-[1.02] transition-transform">

            <div className="w-full h-72 bg-gray-200 rounded-md overflow-hidden flex items-center justify-center mb-4">
              {character.image ? (
                <img src={character.image}
                alt={character.name}
                className="w-full h-full object-cover" />
              ) : (
                <span className="text-4xl text-gray-500 font-bold">
                  {character.name ? character.name[0] : "?"}
                </span>
              )}
            </div>

            <h2 className="text-lg font-semibold">{character.name}</h2>

            <p className="text-gray-600 text-sm mt-1">
              House:{' '}
              <span className="font-medium">
                {character.house || "Unknown"}
              </span>
            </p>
          </Link>
        ))}
      </div>

      {visibleCount < characters.length && (
        <div className="flex justify-center mt-8">
          <button 
            onClick={handleLoadMore}
            className="px-6 py-3 bg-gray-200 rounded-lg hover:bg-gray-300 transition cursor-pointer">
            Load More
          </button>
        </div>
      )}
    </div>
  )
}

export default CharactersList
