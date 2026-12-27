# Release checks

Preview URL: 

## Commands
1. `npm test`
2. `npm run build`
3. `npm run preview`

## Test results
Before sort (stub):
    Test: 9
        Pass: 7
        Fail: 2
After sort:
    Test: 9
        Pass: 9
        Fail: 0
## Browser checks (production preview)
1. Search squ, choose Fire, then Water
    Expected: Fire: zero. Water: Squirtle only
    Actual: Performing as expected
2. Clear filters. A–Z, Z–A, Roster order
    Expected: Order changes; Roster order ends with Eevee, Magikarp
    Actual: Performing as expected
3. Choose Water; switch A–Z and Z–A
    Expected: Magikarp before Squirtle for A–Z, after for Z–A
    Actual:Performing as expected
4. Tab to Squirtle's link, press Enter
    Expected: Focus visible; /pokemon/7 opens
    Actual: Performing as expected
5. Refresh /pokemon/7, use Back to roster
    Expected: Squirtle remains; link works
    Actual:Performing as expected
6. Open /pokemon/999 and /login
    Expected: Pokémon not found / Page not found, with links
    Actual: Performing as expected
7. Sort, then open Eevee
    Expected: /pokemon/133 opens Eevee
    Actual: Performing as expected

## Reproduced failure
Action:
    Ran npm test with the stub sortRoster.
Expected:
    Name A–Z and Name Z–A tests pass.
Actual:
    Both failed because the stub returned the original order.
Fix:
    Added name sorting with localeCompare on a copy of the records.
