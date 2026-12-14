// Pure helpers for the "new note" row in the "@@" popup.

// Offer to create only when something was typed and no note has that exact
// title (case-insensitive).
export function canCreate(query: string, notes: { title: string }[]): boolean {
	const title = query.trim().toLowerCase();
	return title !== '' && !notes.some(n => String(n.title || '').trim().toLowerCase() === title);
}

// Notebook id for a notebook name (case-insensitive). An empty name means the
// fallback (current notebook); an unknown name gives '' so the caller can report it.
// ponytail: duplicate names resolve to the first one; match "Parent/Child" paths if that bites.
export function notebookId(titles: { [id: string]: string }, name: string, fallback: string): string {
	const wanted = name.trim().toLowerCase();
	if (wanted === '') return fallback;
	return Object.keys(titles).find(id => titles[id].trim().toLowerCase() === wanted) || '';
}
