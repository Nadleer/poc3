/**
 * Pads the given string on the left with the specified character until it reaches the given width.
 * If the string is already at or past the given width, returns the string.
 *
 * @param {string} str - The string to pad.
 * @param {number} width - The target width.
 * @param {string} [char=' '] - The character to pad with (defaults to space).
 * @returns {string} The padded string.
 */
function qux_padLeft(str, width, char) {
  // Coerce inputs to expected types safely
  const safeStr = typeof str === 'undefined' || str === null ? '' : String(str);
  const safeWidth = parseInt(width, 10);
  const safeChar = typeof char === 'string' && char.length > 0 ? char : ' ';

  if (isNaN(safeWidth) || safeStr.length >= safeWidth) {
    return safeStr;
  }

  const padLength = safeWidth - safeStr.length;
  try {
    return safeChar.repeat(padLength).slice(0, padLength) + safeStr;
  } catch (err) {
    // Fallback if repeat fails
    let padding = '';
    while (padding.length < padLength) {
      padding += safeChar;
    }
    return padding.slice(0, padLength) + safeStr;
  }
}

/**
 * Formats a title by padding it to a standard 40-character width using qux_padLeft.
 *
 * @param {string} title - The title to format.
 * @returns {string} The formatted and padded title.
 */
function qux_formatTitle(title) {
  const safeTitle = typeof title === 'undefined' || title === null ? '' : String(title);
  return qux_padLeft(safeTitle, 40, ' ');
}

// Exports with both new prefixed names and legacy names for backwards compatibility
module.exports = {
  qux_padLeft,
  qux_formatTitle,
  padLeft: qux_padLeft,
  formatTitle: qux_formatTitle
};
