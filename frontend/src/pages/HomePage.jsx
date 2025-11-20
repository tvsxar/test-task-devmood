import { Link } from "react-router-dom";

function HomePage() {
  return (
    <div className="flex flex-col md:flex-row min-h-screen">

      <div className="hidden md:flex w-64 bg-gray-100 border-r border-gray-300 p-6 flex-col gap-4">
        <h2 className="text-2xl font-bold mb-4">Menu</h2>

        <Link to="/characters" 
          className="px-4 py-3 rounded-lg bg-white shadow hover:bg-gray-200 transition">
          Characters
        </Link>

        <Link to="/spells" 
          className="px-4 py-3 rounded-lg bg-white shadow hover:bg-gray-200 transition">
          Spells
        </Link>
      </div>

      <main className="flex-1 flex flex-col items-center justify-center text-center px-6 py-10">
        <h1 className="text-4xl font-bold mb-3">
          Harry Potter Explorer
        </h1>

        <p className="text-lg text-gray-600 max-w-xl mb-6">
          Explore characters and spells from the Harry Potter universe.
        </p>

        <div className="flex gap-4 md:hidden">
          <Link to="/characters" 
            className="px-6 py-3 rounded-lg bg-gray-100 shadow hover:bg-gray-200 transition">
            Characters
          </Link>

          <Link to="/spells" 
            className="px-6 py-3 rounded-lg bg-gray-100 shadow hover:bg-gray-200 transition">
            Spells
          </Link>
        </div>
      </main>

    </div>
  );
}

export default HomePage;