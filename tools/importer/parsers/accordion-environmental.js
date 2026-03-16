/* eslint-disable */
/* global WebImporter */

/**
 * Parser for accordion-environmental.
 * Base: accordion. Source: https://matthey.com/sustainability/nature-and-circularity
 *
 * Source HTML structure (from captured DOM):
 * - .container.jmaccrdn > .accordion#accordion
 *   - 4x .jmaccrdn__section items
 *   - Each: .jmaccrdn__title-text (title), .jmaccrdn__answer-sec (body with <p> elements)
 *
 * Block library accordion structure (2 columns per row):
 * - Each row: Title cell | Content cell
 */
export default function parse(element, { document }) {
  // Find all accordion sections
  const sections = element.querySelectorAll('.jmaccrdn__section');

  const cells = [];

  sections.forEach((section) => {
    // Extract title - Found: span.jmaccrdn__title-text
    const titleEl = section.querySelector('.jmaccrdn__title-text');
    // Extract body content - Found: div.jmaccrdn__answer-sec containing <p> and <a> elements
    const bodyEl = section.querySelector('.jmaccrdn__answer-sec');

    if (!titleEl) return;

    // Title cell: plain text
    const titleText = titleEl.textContent.trim();

    // Content cell: preserve paragraphs and links from the answer section
    const contentElements = [];
    if (bodyEl) {
      const paragraphs = bodyEl.querySelectorAll('p');
      paragraphs.forEach((p) => {
        if (p.textContent.trim()) {
          const newP = document.createElement('p');
          // Preserve links within paragraphs
          const link = p.querySelector('a');
          if (link) {
            const a = document.createElement('a');
            a.href = link.href;
            a.textContent = link.textContent.trim();
            newP.append(a);
          } else {
            newP.textContent = p.textContent.trim();
          }
          contentElements.push(newP);
        }
      });
    }

    const contentCell = contentElements.length > 0 ? contentElements : [''];
    cells.push([titleText, contentCell]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'accordion-environmental', cells });
  element.replaceWith(block);
}
