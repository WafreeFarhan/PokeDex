import { useState }     from 'react'
import { Link, Route, Routes } from "react-router";
import TeamPage from "./TeamPage.jsx";
import PokemonPage from "./PokemonPage.jsx";
import './index.css'
import Header           from './Header.jsx'
import Footer           from './Footer.jsx'
import PokemonCard      from './PokemonCard.jsx'
import Section          from './Section.jsx'
import PracticeCounter  from './PracticeCounter.jsx'
import { filterRoster } from './filterRoster.mjs'
import TrainerNote from './TrainerNote.jsx'
import useTeam from './useTeam.mjs'
import TeamSummary from './TeamSummary.jsx'
import { roster } from './pokemon.js'
import { sortRoster } from './sortRoster.mjs'

function App() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("All");
  const [openId, setOpenId] = useState(null);
  const [sort, setSort] = useState("Roster order");

  const {teamIds, captainId, pendingId, toggleMember, replaceMember,
    cancelReplace, makeCaptain, clearTeam} = useTeam(roster);
  const members = teamIds.map((id) => roster.find((pokemon) => pokemon.id === id));
  const pending = roster.find((pokemon) => pokemon.id === pendingId);
  const filtered = filterRoster(roster, query, type);
  const visible = sortRoster(filtered, sort);

  function clearFilters() {
    setQuery("");
    setType("All");
    setSort("Roster order");
  }

  const rosterPage = (
    <main id = "roster" className = "space-y-8">
        <label className='grid grid-cols-2 justify-center gap-2 mt-2 rounded-2xl bg-zinc-500 px-2 py-1 text-2xl'>
          Search Pokémon <input className='border-2' value= {query} onChange={e => setQuery(e.target.value)}/>
        </label>

        <label className='grid grid-cols-2 justify-center gap-2 mt-2 rounded-2xl bg-zinc-500 px-2 py-1 text-2xl'> Type
          <select className='border-2' value={type} onChange={e => setType(e.target.value)}>
            {["All", "Grass", "Fire", "Water", "Electric", "Rock", "Normal"].map(t => <option key={t}>{t}</option>)}
          </select>
        </label>

        <label className='grid grid-cols-2 justify-center gap-2 mt-2 rounded-2xl bg-zinc-500 px-2 py-1 text-2xl'> Sort by
          <select className='border-2' value={sort} onChange={e => setSort(e.target.value)}>
            {["Roster order", "Name A–Z", "Name Z–A"].map(s => <option key={s}>{s}</option>)}
          </select>
        </label>

        <button type="button" onClick={clearFilters} className="rounded-full bg-white px-3 py-1 text-zinc-600">Clear filters</button>

        <TeamSummary
          members={members}
          captainId={captainId}
          pending={pending}
          onRemove={toggleMember}
          onClear={clearTeam}
          onCaptain={makeCaptain}
          onReplace={replaceMember}
          onCancel={cancelReplace}
        />

        <p role="status">Showing {visible.length} of {roster.length} Pokémon</p>
        {visible.length === 0 && <p>No Pokémon match these filters.</p>}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 md:gap-6">
          {visible.map(pokemon => (<PokemonCard
            key={pokemon.id}
            pokemon={pokemon}
            selected = {teamIds.includes(pokemon.id)}
            onTeamToggle = {toggleMember}
            captain = {captainId === pokemon.id}
            teamLocked = {pendingId !== null}
            open = {openId === pokemon.id}
            onToggle = {() => setOpenId((current) => current === pokemon.id ? null : pokemon.id)}
            />))}
        </div>

        <TrainerNote roster={roster} />
    </main>
  );

  return (
    <div id = "top" className = "bg-gray-300">
      <div className = "container mx-auto space-y-8 text-center">
        <Header/>

        <nav className="flex justify-center gap-4">
          <Link to="/" className="rounded-full bg-white px-3 py-1 text-zinc-600">Roster</Link>
          <Link to="/team" className="rounded-full bg-white px-3 py-1 text-zinc-600">Team ({teamIds.length})</Link>
        </nav>

        <Routes>
          <Route path="/" element={rosterPage} />
          <Route path="/team" element={
            <TeamPage members={members} onRemove={toggleMember} locked={pendingId !== null} />
          } />
          <Route path="/pokemon/:id" element={<PokemonPage roster={roster} />} />
          <Route path="*" element={<h1>Page not found</h1>} />
        </Routes>

        <Footer/>
      </div>
    </div>
  );
}

export default App