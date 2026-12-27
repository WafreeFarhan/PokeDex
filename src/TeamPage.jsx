import { Link } from "react-router";

const BUTTON = "rounded-full bg-white px-3 py-1 text-zinc-600 disabled:opacity-50";

export default function TeamPage({ members, onRemove, locked }) {
    return (
        <section className="rounded-xl border border-slate-200 bg-zinc-500 p-8 shadow-sm space-y-2" aria-label="Your team">
            <h1 className="text-2xl font-bold text-zinc-900">Your team</h1>
            <p role="status" className="text-zinc-900">Team count: {members.length} of 3</p>

            {members.length === 0 && (
                <p className="text-zinc-900">
                    Your team is empty. <Link to="/" className="underline">Go to roster</Link>
                </p>
            )}

            <ul className="space-y-2">
                {members.map((pokemon) => (
                    <li key={pokemon.id} className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-zinc-200 px-4 py-1 text-zinc-600">
                        <Link to={`/pokemon/${pokemon.id}`} state={{ fromTeam: true }} className="underline">{pokemon.name}</Link>
                        <button type="button" className={BUTTON} disabled={locked} onClick={() => onRemove(pokemon.id)}>
                            Remove {pokemon.name}
                        </button>
                    </li>
                ))}
            </ul>
        </section>
    );
}
