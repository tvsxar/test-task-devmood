import { Link } from "react-router-dom";

function CharacterInfoCard({ currentCharacter }) {
  return (
    <div className="px-6 py-10 max-w-5xl mx-auto">
      <div className="flex items-center justify-between">
        <h1 className='text-3xl font-bold mb-8'>Character Info</h1>

        <Link to="/characters" 
        className="inline-flex items-center gap-2 mb-6 
        text-gray-600 hover:text-gray-800 transition-colors">

          <span className="text-xl">←</span>
          <span className="font-medium">Back to Characters</span>

        </Link>
      </div>

      <div className=" bg-gray-100 shadow-2xl rounded-3xl overflow-hidden flex 
      flex-col md:flex-row gap-8 transition-transform transform hover:scale-101 cursor-pointer">
        
        <div className="md:w-1/3 flex items-center justify-center
         bg-gray-200 rounded-3xl overflow-hidden shadow-lg">
          {currentCharacter.image ? (
            <img src={currentCharacter.image}
            alt={currentCharacter.name}
            className="w-full h-full object-cover" />
          ) : (
          <div className="w-full h-64 flex items-center justify-center
           bg-gray-300 text-gray-500 text-6xl font-bold">
            {currentCharacter.name ? currentCharacter.name[0] : "?"}
          </div>
          )}
        </div>

        <div className="md:w-2/3 p-6 flex flex-col gap-4">
          <h1 className="text-4xl font-extrabold text-gray-800">{currentCharacter.name}</h1>

          <div className="space-y-2 mt-4">
            <p className="text-gray-700 text-lg">
              <span className="font-semibold">House:</span> {currentCharacter.house || "Unknown"}
            </p>

            <p className="text-gray-700 text-lg">
              <span className="font-semibold">Date of Birth:</span> {currentCharacter.dateOfBirth || "Unknown"}
            </p>

            <p className="text-gray-700 text-lg">
              <span className="font-semibold">Actor:</span> {currentCharacter.actor || "Unknown"}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CharacterInfoCard
