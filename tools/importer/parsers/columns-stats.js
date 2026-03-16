/* eslint-disable */
/* global WebImporter */

/**
 * Parser for columns-stats.
 * Base: columns. Source: https://matthey.com/sustainability/nature-and-circularity
 *
 * Source HTML structure (from captured DOM):
 * - .panels-hero-panels container
 *   - .container > .row containing 3x .hero-panels-panel columns
 *   - Each panel: .text-panel-title ("2030 target"), .title-style-a (stat), <p> (description)
 *
 * Block library columns structure:
 * - Row 1: N cells side-by-side (one per column)
 * - Each cell contains: text, images, or other inline elements
 */
export default function parse(element, { document }) {
  // Find the 3 stat panels inside .panels-hero-panels > .container > .row
  const panels = element.querySelectorAll('.hero-panels-panel');

  const cells = [];
  const row = [];

  panels.forEach((panel) => {
    // Extract panel title - Found: .text-panel-title containing "2030 target"
    const titleEl = panel.querySelector('.text-panel-title');
    // Extract stat highlight - Found: .title-style-a containing "75% recycled PGM content" etc.
    const statEl = panel.querySelector('.title-style-a');
    // Extract description - Found: <p> after the stat (not containing .title-style-a)
    const descParagraphs = panel.querySelectorAll('.text-panel-body p');

    // Build cell content for this column
    const cellContent = [];

    if (titleEl) {
      const h3 = document.createElement('h3');
      h3.textContent = titleEl.textContent.trim();
      cellContent.push(h3);
    }

    if (statEl) {
      const strong = document.createElement('p');
      const boldText = document.createElement('strong');
      boldText.textContent = statEl.textContent.trim();
      strong.append(boldText);
      cellContent.push(strong);
    }

    // Add description paragraphs (skip those that only contain the stat)
    descParagraphs.forEach((p) => {
      const hasStatChild = p.querySelector('.title-style-a');
      if (!hasStatChild && p.textContent.trim()) {
        const desc = document.createElement('p');
        desc.textContent = p.textContent.trim();
        cellContent.push(desc);
      }
    });

    if (cellContent.length > 0) {
      row.push(cellContent);
    }
  });

  if (row.length > 0) {
    cells.push(row);
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-stats', cells });
  element.replaceWith(block);
}
