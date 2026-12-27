# Session 49 tests

Results are from code review (Predicted) or a simulated browser (Simulated), not a real browser.

For offline tests: DevTools > Network > check "Disable cache" > Offline. Reconnect before the next online check.

| # | Action | Expected | Actual |
|---|---|---|---|
| 1 | Save one note for Eevee and one for Squirtle. Edit Eevee's title and reload. | Both notes return with the edited title. Notebook filter and roster search work independently. | Predicted: both notes return with the edit; filter and search stay independent. |
| 2 | Submit an invalid edit for Eevee. Cancel. Delete Squirtle's note and reload. | Eevee keeps its saved text. Squirtle's note stays deleted. | Predicted: Eevee text unchanged; Squirtle note stays deleted. |
| 3 | Set `pokedex-notes-v1` to `{broken` and reload. Save a new note and reload. | Notebook opens empty without crashing. New note survives. | Predicted: notebook opens empty; new note survives reload. |
| 4 | Slow preset: open Bulbasaur, then quickly Squirtle. | Only Squirtle's facts show. | Predicted: only Squirtle's facts show. |
| 5 | Load a Pokémon, go offline, close and reopen it, press Refresh facts. | Saved copy and timestamp remain; error message shows. | Predicted: saved facts and timestamp remain; error shows. |
| 6 | Offline: open a never-loaded Pokémon. Reconnect and press Try again. | Error with Try again, then live facts. | Predicted: error and Try again, then live facts. |

# Session 50 tests

Run in order, starting with an empty team.

| # | Action | Expected | Actual |
|---|---|---|---|
| 1 | Add Bulbasaur, Charmander, Squirtle. | 3 of 3 in selection order. | Simulated: 3 of 3, Bulbasaur, Charmander, Squirtle. |
| 2 | Filter to Normal, add Eevee, Cancel. | All three offered; original team kept. | Simulated (without the filter): three choices; team unchanged after Cancel. |
| 3 | Make Charmander captain, then Bulbasaur. | Only Bulbasaur marked, on summary and card. | Simulated (summary only): only Bulbasaur marked. |
| 4 | Add Eevee again, replace Bulbasaur. | Eevee takes that slot; captain clears. | Simulated: Eevee, Charmander, Squirtle; captain cleared. |
| 5 | Make Squirtle captain, filter to Fire, reload. | Same order and captain. | Simulated (without the filter): same order; Squirtle captain. |
| 6 | Remove Squirtle, clear team, reload. | Captain clears; team stays empty. | Simulated: captain cleared; team empty after reload. |
| 7 | Set `pokedex-team-v1` to broken JSON, reload. | Empty team; adding works. | Simulated: empty team. Adding afterwards: predicted to work. |
| 8 | Save `{"ids":[1,1,999,4,7,25],"captainId":25}`, reload. | IDs 1, 4, 7; no captain. | Simulated: IDs 1, 4, 7; no captain. |

Team owner: the single `useTeam(roster)` call in `App.jsx`.
