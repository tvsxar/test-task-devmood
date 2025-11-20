import { createContext, useState } from "react";
import api from '../api/api';

const CharactersContext = createContext(null);

function CharactersProvider({children}) {
    const [characters, setCharacters] = useState([]);
    const [currentCharacter, setCurrentCharacter] = useState(null);
    const [spells, setSpells] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    async function getCharacters() {
        try {
            setError(null);
            setLoading(true);
            const { data } = await api.get('/characters');
            setCharacters(data);
        } catch (err) {
            setError(err);
            console.error("Failed to fetch characters:", err);
        } finally {
            setLoading(false);
        }
    }

    async function getCharacterById(id) {
        try {
            setError(null);
            setLoading(true);
            const { data } = await api.get('/character/' + id);
            setCurrentCharacter(data[0]);
        } catch (err) {
            setError(err);
            console.error("Failed to fetch current character:", err);
        } finally {
            setLoading(false);
        }
    }

    async function getSpells() {
        try {
            setError(null);
            setLoading(true);
            const { data } = await api.get('/spells');
            setSpells(data);
        } catch (err) {
            setError(err);
            console.error("Failed to fetch spells:", err);
        } finally {
            setLoading(false);
        }
    }

    return (
        <CharactersContext.Provider value={{
            characters, setCharacters,
            error, loading, getCharacterById,
            currentCharacter, spells, 
            getCharacters, getSpells
        }}>
            {children}
        </CharactersContext.Provider>
    )
}

export { CharactersContext };
export default CharactersProvider; 