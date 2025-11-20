import { Link } from "react-router-dom";

function SpellsTable({spells}) {
  return (
    <div className="px-6 py-10 max-w-5xl mx-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold mb-6">Spells</h1>

        <Link to="/" 
        className="inline-flex items-center gap-2 mb-6 
      text-gray-600 hover:text-gray-800 transition-colors">
          <span className="text-xl">←</span>
          <span className="font-medium">Back to Home</span>
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white shadow-md divide-y divide-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Name</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Description</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200">
            {spells.map((spell) => (
              <tr key={spell.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 text-gray-800 font-medium">{spell.name}</td>
                <td className="px-6 py-4 text-gray-600">{spell.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default SpellsTable
