export function sortRoster(records, order) {
  const sorted = [...records];

  if (order === "Name A–Z") {
    sorted.sort((a, b) => a.name.localeCompare(b.name));
  } else if (order === "Name Z–A") {
    sorted.sort((a, b) => b.name.localeCompare(a.name));
  }

  return sorted;
}
