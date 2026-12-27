import { useEffect, useState } from "react";

const STORAGE_KEY = "pokedex-team-v1";
const MAX_MEMBERS = 3;

// Keeps only known, distinct IDs (first three) and a captain who is on the team
function loadTeam(roster) {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        const known = saved.ids.filter((id) => roster.some((pokemon) => pokemon.id === id));
        const ids = [...new Set(known)].slice(0, MAX_MEMBERS);
        const captainId = ids.includes(saved.captainId) ? saved.captainId : null;
        return {ids, captainId};
    } catch {
        return {ids: [], captainId: null};
    }
}

export default function useTeam(roster) {
    const [team, setTeam] = useState(() => loadTeam(roster));
    const [pendingId, setPendingId] = useState(null); // never saved

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(team));
        } catch {
            // Storage unavailable: team remains in memory
        }
    }, [team]);

    function toggleMember(id) {
        if (pendingId !== null) return;

        if (team.ids.includes(id)) {
            setTeam({
                ids: team.ids.filter((memberId) => memberId !== id),
                captainId: team.captainId === id ? null : team.captainId,
            });
        } else if (team.ids.length < MAX_MEMBERS) {
            setTeam({...team, ids: [...team.ids, id]});
        } else {
            setPendingId(id);
        }
    }

    function replaceMember(oldId) {
        if (pendingId === null) return;
        setTeam({
            ids: team.ids.map((id) => (id === oldId ? pendingId : id)),
            captainId: team.captainId === oldId ? null : team.captainId,
        });
        setPendingId(null);
    }

    function cancelReplace() {
        setPendingId(null);
    }

    function makeCaptain(id) {
        if (pendingId !== null || !team.ids.includes(id)) return;
        setTeam({...team, captainId: id});
    }

    function clearTeam() {
        if (pendingId !== null) return;
        setTeam({ids: [], captainId: null});
    }

    return {teamIds: team.ids, captainId: team.captainId, pendingId,
        toggleMember, replaceMember, cancelReplace, makeCaptain, clearTeam};
}
