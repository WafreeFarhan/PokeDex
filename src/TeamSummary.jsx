const BUTTON = "rounded-full bg-white px-3 py-1 text-zinc-600 disabled:opacity-50";

export default function TeamSummary({members, captainId, pending, onRemove, onClear, onCaptain, onReplace, onCancel}) {
    const locked = Boolean(pending);

    return (
        <section className="rounded-xl border border-slate-200 bg-zinc-500 p-8 shadow-sm space-y-2" aria-label="Your team">
            <h2 className="text-2xl font-bold text-zinc-900">Your team</h2>
            <p role="status" className="text-zinc-900">Team count: {members.length} of 3</p>
            {members.length === 0 && <p className="text-zinc-900">Your team is empty.</p>}

            <ul className="space-y-2">
                {members.map((pokemon) => (
                    <li key={pokemon.id} className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-zinc-200 px-4 py-1 text-zinc-600">
                        <span>{pokemon.name}{captainId === pokemon.id && <strong> (Captain)</strong>}</span>
                        <span className="flex flex-wrap gap-2">
                            <button type="button" className={BUTTON} disabled={locked || captainId === pokemon.id} onClick={() => onCaptain(pokemon.id)}>Make captain</button>
                            <button type="button" className={BUTTON} disabled={locked} onClick={() => onRemove(pokemon.id)}>Remove {pokemon.name}</button>
                        </span>
                    </li>
                ))}
            </ul>

            {pending && (
                <div className="space-y-2 rounded-2xl bg-zinc-200 p-3 text-zinc-600">
                    <p role="alert">Team is full. {pending.name} is waiting to join.</p>
                    <div className="flex flex-wrap justify-center gap-2">
                        {members.map((pokemon) => (
                            <button key={pokemon.id} type="button" className={BUTTON} onClick={() => onReplace(pokemon.id)}>Replace {pokemon.name}</button>
                        ))}
                        <button type="button" className={BUTTON} onClick={onCancel}>Cancel</button>
                    </div>
                </div>
            )}

            <button type="button" className={BUTTON} disabled={locked || members.length === 0} onClick={onClear}>Clear team</button>
        </section>
    );
}
