const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Escapes a text from src/data and turns its **bold** markers into <strong>. */
export const richText = (value = '') => escapeHtml(value).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

/** Removes the **bold** markers of a text from src/data. */
export const plainText = (value = '') => value.replace(/\*\*(.+?)\*\*/g, '$1');
