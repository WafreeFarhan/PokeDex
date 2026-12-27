import { Link } from "react-router";
import PracticeCounter from "./PracticeCounter";
import PokemonDetails from "./PokemonDetails";

const typeStyles = [
{type : "Grass", text : "text-green-300", badge : "bg-green-100 text-green-300"},
{type : "Fire", text : "text-red-300", badge : "bg-red-100 text-red-300"},
{type : "Water", text : "text-blue-300", badge : "bg-blue-100 text-blue-300"},
{type : "Electric", text : "text-purple-300", badge : "bg-purple-100 text-purple-300"},
{type : "Rock", text : "text-yellow-300", badge : "bg-yellow-100 text-yellow-300"},
{type : "Normal", text : "text-orange-300", badge : "bg-orange-100 text-orange-300"}
]

export default function PokemonCard({pokemon, className = "", onToggle, onTeamToggle, open, selected, captain, teamLocked}) {

    const matchedStyle = typeStyles.find((style) => style.type === pokemon.type)

    return (
        <article className = {`rounded-xl border border-slate-200 bg-zinc-500 p-8 shadow-sm space-y-2 ${className}`}>
            <p className="text-2xl text-zinc-900 tabular-nums">#{String(pokemon.id).padStart(3, "0")}</p>
            <div className="mx-auto flex size-55 shrink-0 items-center justify-center rounded-2xl bg-white border-2">
                <img className="size-45 mx-auto object-contain" src={pokemon.image} alt= {pokemon.name}/>
            </div>

            <p className={`text-2xl font-bold ${matchedStyle?.text ?? ""}`}>{pokemon.name}</p>
            {captain && <p className="rounded-full bg-zinc-200 px-4 py-1 font-bold text-zinc-900">Captain</p>}
            
            <span className="mt-2 inline-block rounded-full bg-zinc-200 px-4 py-1 text-zinc-600">{pokemon.type}</span>
            
            <p className = "text-2xl rounded-2xl bg-zinc-200 text-zinc-600">{pokemon.description}</p>
            
            <div className='grid grid-cols-2 justify-center gap-2'>
                <button type="button" aria-pressed={selected} disabled={teamLocked} onClick={() => onTeamToggle(pokemon.id)} className="mt-2 inline-block rounded-full bg-zinc-200 px-2 py-1 text-zinc-600 disabled:opacity-50">{selected ? "Remove from Team" : "Add to Team"}
                </button>

                <button type="button" aria-expanded={open} onClick={() => onToggle(pokemon.id)} className="mt-2 inline-block rounded-full bg-zinc-200 px-2 py-1 text-zinc-600"> {open ? "Hide details" : "Show details"} </button>

                <Link to={`/pokemon/${pokemon.id}`} className="col-span-2 underline text-zinc-900">View page</Link>

                {open && (
                    <div className="col-span-2">
                        <PokemonDetails key={pokemon.id} id={pokemon.id}/>
                        <PracticeCounter/>
                    </div>
                )}
            </div>
        </article>
    );
}