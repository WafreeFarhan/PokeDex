import { useEffect, useState } from "react";

const typeStyles = [
{type : "Grass", text : "text-green-300"},
{type : "Fire", text : "text-red-300"},
{type : "Water", text : "text-blue-300"},
{type : "Electric", text : "text-purple-300"},
{type : "Rock", text : "text-yellow-300"},
{type : "Normal", text : "text-orange-300"}
]

const STORAGE_KEY = "pokedex-notes-v1";

function loadNotes() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        const valid = Array.isArray(saved) && saved.every((n) =>
            n && typeof n.id === "string" && typeof n.pokemonId === "number" &&
            typeof n.title === "string" && typeof n.text === "string");
        return valid ? saved : [];
    } catch {
        return [];
    }
}

export default function TrainerNote({roster}) {
    const [pokemonId, setPokemonId] = useState("");
    const [title, setTitle] = useState("");
    const [text, setText] = useState("");
    const [notes, setNotes] = useState(loadNotes);
    const [errors, setErrors] = useState({});
    const [editingId, setEditingId] = useState(null);
    const [filterId, setFilterId] = useState("All");
    const [deleteId, setDeleteId] = useState(null);

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
        } catch {
            // Storage unavailable: notes remain in memory
        }
    }, [notes]);

    const chosen = roster.find((pokemon) => pokemon.id === Number(pokemonId));

    
    const visibleNotes = filterId === "All" ? notes : notes.filter((note) => note.pokemonId === Number(filterId));

    
    function resetForm() {
        setPokemonId("");
        setTitle("");
        setText("");
        setErrors({});
        setEditingId(null);
    }

    
    function startEdit(note) {
        setPokemonId(String(note.pokemonId));
        setTitle(note.title);
        setText(note.text);
        setErrors({});
        setEditingId(note.id);
        setDeleteId(null);
    }

    
    function deleteNote(id) {
        setNotes((previous) => previous.filter((note) => note.id !== id));
        setDeleteId(null);
        if (id === editingId) resetForm();
    }

    function handleSubmit(event) {
        event.preventDefault();
        const cleanTitle = title.trim();
        const cleanText = text.trim();
        const found = {};

        if (pokemonId === "") found.pokemon = "Choose a Pokémon.";

        if (cleanTitle.length < 3 || cleanTitle.length > 30) {
            found.title = "Title must be 3 to 30 characters.";
        } else if (notes.some((note) => note.id !== editingId && note.pokemonId === Number(pokemonId) && note.title.toLowerCase() === cleanTitle.toLowerCase())) {
            found.title = "This Pokémon already has a note with that title.";
        }

        if (cleanText.length < 5 || cleanText.length > 80) found.text = "Note must be 5 to 80 characters.";

        setErrors(found);
        if (Object.keys(found).length > 0) return;

        const fields = {pokemonId : Number(pokemonId), title : cleanTitle, text : cleanText};

        
        if (editingId !== null) {
            setNotes((previous) => previous.map((note) => note.id === editingId ? {...note, ...fields} : note));
        } else {
            setNotes((previous) => [{id : crypto.randomUUID(), ...fields}, ...previous]);
        }
        resetForm();
    }

    return (
        <section className = "space-y-6">
            <form onSubmit = {handleSubmit} className = "rounded-xl border border-slate-200 bg-zinc-500 p-8 shadow-sm space-y-2">
                <h2 className = "text-2xl font-bold text-zinc-900">Field Notebook</h2>

                <div className = "mx-auto flex size-55 items-center justify-center rounded-2xl bg-white border-2">
                    {chosen ? <img className = "size-45 object-contain" src = {chosen.image} alt = {chosen.name}/> : <p className = "text-5xl text-zinc-600">?</p>}
                </div>

                <label className = "block text-2xl text-zinc-900"> Pokémon
                    <select className = "w-full rounded-2xl bg-zinc-200 text-zinc-600" value = {pokemonId} onChange = {e => setPokemonId(e.target.value)}>
                        <option value = "">Choose a Pokémon</option>
                        {roster.map((pokemon) => <option key = {pokemon.id} value = {pokemon.id}>{pokemon.name}</option>)}
                    </select>
                </label>
                {errors.pokemon && <p role = "alert" className = "rounded-2xl bg-red-100 text-red-700">{errors.pokemon}</p>}

                <label className = "block text-2xl text-zinc-900"> Title
                    <input className = "w-full rounded-2xl bg-zinc-200 text-zinc-600" value = {title} onChange = {e => setTitle(e.target.value)}/>
                </label>
                {errors.title && <p role = "alert" className = "rounded-2xl bg-red-100 text-red-700">{errors.title}</p>}

                <label className = "block text-2xl text-zinc-900"> Note
                    <textarea className = "w-full rounded-2xl bg-zinc-200 text-zinc-600" value = {text} onChange = {e => setText(e.target.value)}/>
                </label>
                <p className = "text-zinc-900">{text.trim().length} / 80 characters</p>
                {errors.text && <p role = "alert" className = "rounded-2xl bg-red-100 text-red-700">{errors.text}</p>}

                <button type = "submit" className = "mt-2 inline-block rounded-full bg-zinc-200 px-2 py-1 text-zinc-600">{editingId !== null ? "Save changes" : "Add note"}</button>
                {editingId !== null && <button type = "button" onClick = {resetForm} className = "mt-2 ml-2 inline-block rounded-full bg-zinc-200 px-2 py-1 text-zinc-600">Cancel</button>}
            </form>

            {/* Part 4 */}
            <div className = "rounded-xl border border-slate-200 bg-zinc-500 p-8 shadow-sm space-y-2">
                <label className = "block text-2xl text-zinc-900"> Show notes for
                    <select className = "w-full rounded-2xl bg-zinc-200 text-zinc-600" value = {filterId} onChange = {e => setFilterId(e.target.value)}>
                        <option value = "All">All Pokémon</option>
                        {roster.map((pokemon) => <option key = {pokemon.id} value = {pokemon.id}>{pokemon.name}</option>)}
                    </select>
                </label>
                <p role = "status" className = "text-zinc-900">Showing {visibleNotes.length} of {notes.length} notes</p>
                {visibleNotes.length === 0 && (
                    <>
                        <p className = "text-zinc-900">{filterId === "All" ? "No notes yet." : "No notes for this Pokémon."}</p>
                        {filterId !== "All" && <button type = "button" onClick = {() => setFilterId("All")} className = "rounded-full bg-zinc-200 px-2 py-1 text-zinc-600">Show all notes</button>}
                    </>
                )}
            </div>

            <div className = "grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 md:gap-6">
                {visibleNotes.map((note) => {
                    const pokemon = roster.find((item) => item.id === note.pokemonId);
                    const matchedStyle = typeStyles.find((style) => style.type === pokemon?.type);

                    return (
                        <article key = {note.id} className = "rounded-xl border border-slate-200 bg-zinc-500 p-8 shadow-sm space-y-2 wrap-break-words">
                            <div className = "mx-auto flex size-55 items-center justify-center rounded-2xl bg-white border-2">
                                <img className = "size-45 object-contain" src = {pokemon?.image} alt = {pokemon?.name}/>
                            </div>
                            <p className = {`text-2xl font-bold ${matchedStyle?.text ?? ""}`}>{pokemon?.name}</p>
                            <p className = "rounded-full bg-zinc-200 px-4 py-1 text-zinc-600">{note.title}</p>
                            <p className = "text-2xl rounded-2xl bg-zinc-200 text-zinc-600">{note.text}</p>

                            {/* Part 3 */}
                            {deleteId === note.id ? (
                                <div className = "space-y-2">
                                    <p className = "text-zinc-900">Delete this note?</p>
                                    <div className = "grid grid-cols-2 gap-2">
                                        <button type = "button" onClick = {() => setDeleteId(null)} className = "rounded-full bg-zinc-200 px-2 py-1 text-zinc-600">Keep note</button>
                                        <button type = "button" onClick = {() => deleteNote(note.id)} className = "rounded-full bg-red-100 px-2 py-1 text-red-700">Delete note</button>
                                    </div>
                                </div>
                            ) : (
                                <div className = "grid grid-cols-2 gap-2">
                                    <button type = "button" onClick = {() => startEdit(note)} className = "rounded-full bg-zinc-200 px-2 py-1 text-zinc-600">Edit</button>
                                    <button type = "button" onClick = {() => setDeleteId(note.id)} className = "rounded-full bg-zinc-200 px-2 py-1 text-zinc-600">Delete</button>
                                </div>
                            )}
                        </article>
                    );
                })}
            </div>
        </section>
    );
}