/**
 * Resolve IDs in the order chosen for this view.
 * @template {{ id: string }} T
 * @param {T[]} entries
 * @param {string[]} ids
 * @param {string} label
 */
export function select(entries, ids, label) {
  return ids.map((id) => {
    const entry = entries.find((item) => item.id === id);
    if (!entry) throw new Error(`${label}: unknown id "${id}"`);
    return entry;
  });
}

/**
 * @param {{ id: string, highlights: { id: string, text: string }[] }} entry
 * @param {string[]} [ids]
 */
export function selectHighlights(entry, ids = []) {
  const seen = new Set();
  return ids.map((id) => {
    if (seen.has(id)) throw new Error(`highlights for ${entry.id}: duplicate highlight id "${id}"`);
    seen.add(id);
    const highlight = entry.highlights.find((item) => item.id === id);
    if (!highlight) throw new Error(`highlights for ${entry.id}: unknown highlight id "${id}"`);
    return highlight;
  });
}
