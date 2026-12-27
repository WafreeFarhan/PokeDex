import React from 'react';

export default function Header(){
    function showTeamHelp() {
        alert("Select the Pokémon you want on your team.");
    }
    function showRosterHelp() {
        alert("The roster contains three starter pokemon");
    }

    return (
        <>
        <header className = "text-center text-zinc-600">
            <p className="text-5xl font-bold p-8 border-2"> My Pokédex </p>
            <div className='flex justify-center gap-4'>
                <button type="button" className="mt-6 rounded-lg bg-gray-500 p-4 hover:bg-gray-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black text-white"> Explore Pokémon </button>
                <button type="button" onClick={showTeamHelp} className="mt-6 rounded-lg bg-gray-500 p-4 hover:bg-gray-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black text-white"> Team help </button>
                <button type="button" onClick={showRosterHelp} className="mt-6 rounded-lg bg-gray-500 p-4 hover:bg-gray-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black text-white"> Roster help </button>
            </div>
        </header>
        </>
    );
}