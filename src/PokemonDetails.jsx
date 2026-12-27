import { useEffect, useState } from "react";

const ENDPOINT = "https://pokeapi.co/api/v2/pokemon";
const BUTTON = "rounded-full bg-zinc-200 px-3 py-1 text-zinc-600 disabled:opacity-50";

function readFacts(key) {
    try {
        const s = JSON.parse(localStorage.getItem(key));
        const valid = s && typeof s.height === "number" && typeof s.weight === "number" &&
            typeof s.type === "string" && typeof s.fetchedAt === "string";
        return valid ? s : null;
    } catch {
        return null;
    }
}

export default function PokemonDetails({ id }) {
    const key = `pokedex-facts-${id}`;
    const [facts, setFacts] = useState(() => readFacts(key));
    const [source, setSource] = useState("Saved copy");
    const [request, setRequest] = useState(() => (readFacts(key) ? 0 : 1));
    const [loading, setLoading] = useState(() => !readFacts(key));
    const [error, setError] = useState("");

    useEffect(() => {
        if (request === 0) return;
        let ignore = false;

        async function loadDetails() {
            try {
                const response = await fetch(`${ENDPOINT}/${id}/`);
                if (!response.ok) throw new Error(`HTTP ${response.status}`);
                const result = await response.json();
                if (ignore) return;

                const next = {
                    height: result.height,
                    weight: result.weight,
                    type: result.types[0].type.name,
                    fetchedAt: new Date().toISOString(),
                };
                setFacts(next);
                setSource("Live");
                try {
                    localStorage.setItem(key, JSON.stringify(next));
                } catch {
                    // Caching failed: live facts still display
                }
            } catch {
                if (!ignore) setError("Could not load Pokémon details.");
            } finally {
                if (!ignore) setLoading(false);
            }
        }

        loadDetails();
        return () => { ignore = true; }; // guards against a late response
    }, [id, key, request]);

    function fetchAgain() {
        setError("");
        setLoading(true);
        setRequest((previous) => previous + 1);
    }

    return (
        <div className="space-y-2 rounded-2xl bg-white p-3 text-zinc-600">
            {loading && <p role="status">{facts ? "Refreshing..." : "Loading Pokémon details..."}</p>}
            {error && <p role="alert" className="text-red-700">{error}</p>}
            {facts && (
                <>
                    <dl className="facts">
                        <div><dt className="font-bold">Height</dt><dd>{facts.height / 10} m</dd></div>
                        <div><dt className="font-bold">Weight</dt><dd>{facts.weight / 10} kg</dd></div>
                        <div><dt className="font-bold">Primary type</dt><dd>{facts.type}</dd></div>
                    </dl>
                    <p>Source: {source}</p>
                    <p>Last fetched: {new Date(facts.fetchedAt).toLocaleString()}</p>
                </>
            )}
            {(facts || error) && (
                <button type="button" onClick={fetchAgain} disabled={loading} className={BUTTON}>
                    {facts ? "Refresh facts" : "Try again"}
                </button>
            )}
        </div>
    );
}