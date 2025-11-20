import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

import HomePage from '../pages/HomePage.jsx'
import CharactersPage from '../pages/CharactersPage.jsx'
import CharacterInfoPage from '../pages/CharacterInfoPage.jsx'
import SpellsPage from '../pages/SpellsPage.jsx'

function AppRouter() {
  return (
    <Router>
        <Routes>
            <Route path='/' element={<HomePage />} />

            <Route path='/characters' element={<CharactersPage />} />

            <Route path='/characters/:id' element={<CharacterInfoPage />} />
            
            <Route path='/spells' element={<SpellsPage />} />
        </Routes>
    </Router>
  )
}

export default AppRouter
