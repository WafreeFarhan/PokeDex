import { Link, useLocation, useParams } from "react-router";
import PokemonDetails from "./PokemonDetails.jsx";

export default function PokemonPage({ roster }) {
    const { id } = useParams();
    const { state } = useLocation();
    const index = roster.findIndex((item) => String(item.id) === id);
    const pokemon = roster[index];
    const previous = roster[index - 1];
    const next = roster[index + 1];

    return (
        <section className="rounded-xl border border-slate-200 bg-zinc-500 p-8 shadow-sm space-y-2">
            {pokemon ? (
                <>
                    <h1 className="text-2xl font-bold text-zinc-900">{pokemon.name}</h1>
                    <div className="mx-auto flex size-55 items-center justify-center rounded-2xl bg-white border-2">
                        <img className="size-45 object-contain" src={pokemon.image} alt={pokemon.name} />
                    </div>
                    <p className="text-zinc-900">ID: {pokemon.id}</p>
                    <PokemonDetails key={pokemon.id} id={pokemon.id} />

                    <div className="flex justify-center gap-4 text-zinc-900 underline">
                        {previous && <Link to={`/pokemon/${previous.id}`} state={state}>Previous Pokémon</Link>}
                        {next && <Link to={`/pokemon/${next.id}`} state={state}>Next Pokémon</Link>}
                    </div>
                </>
            ) : (
                <h1 className="text-2xl font-bold text-zinc-900">Pokémon not found</h1>
            )}

            <div className="flex justify-center gap-4 text-zinc-900 underline">
                <Link to="/">Back to roster</Link>
                {state?.fromTeam && <Link to="/team">Back to team</Link>}
            </div>
        </section>
    );
}