// Pure helpers for the "new note" row in the "@@" popup.

// Offer to create only when something was typed and no note has that exact
// title (case-insensitive).
export function canCreate(query: string, notes: { title: string }[]): boolean {
	const title = query.trim().toLowerCase();
	return title !== '' && !notes.some(n => String(n.title || '').trim().toLowerCase() === title);
}
