/* eslint-disable */
/* global WebImporter */

/**
 * Parser for columns-content.
 * Base: columns. Source: https://matthey.com/sustainability/nature-and-circularity
 *
 * Source HTML structure (from captured DOM):
 * - .rich--text-details containing:
 *   - <h4> with <picture>/<img> + heading text "Product life cycle assessment"
 *   - <p> paragraphs with description text
 *   - <a class="jm_cta_button"> CTA link
 *
 * Block library columns structure (2 columns):
 * - Row 1: Image cell | Text content cell (heading + paragraphs + CTA)
 */
export default function parse(element, { document }) {
  // Extract image - Found inside <h4> as <img> or <picture>
  const image = element.querySelector('img[src], picture img');

  // Extract heading text - Found in <h4> after the image
  const h4 = element.querySelector('h4');
  let headingText = '';
  if (h4) {
    // Get text content of h4, excluding the image alt text
    const clone = h4.cloneNode(true);
    const imgs = clone.querySelectorAll('img, picture, br');
    imgs.forEach((el) => el.remove());
    headingText = clone.textContent.trim();
  }

  // Extract description paragraphs - Found: <p> elements with actual text content
  const paragraphs = element.querySelectorAll('p');
  const descElements = [];
  paragraphs.forEach((p) => {
    const text = p.textContent.trim();
    // Skip empty paragraphs and nbsp-only paragraphs
    if (text && text !== '\u00a0' && text !== '&nbsp;') {
      const newP = document.createElement('p');
      // Preserve CTA links within paragraphs
      const link = p.querySelector('a.jm_cta_button, a');
      if (link) {
        // Check if paragraph has text before/after the link
        const textBefore = p.firstChild && p.firstChild.nodeType === 3 ? p.firstChild.textContent.trim() : '';
        if (textBefore) {
          newP.append(textBefore + ' ');
        }
        const a = document.createElement('a');
        a.href = link.href;
        a.textContent = link.textContent.trim();
        newP.append(a);
      } else {
        newP.textContent = text;
      }
      descElements.push(newP);
    }
  });

  // Build 2-column layout: Image | Text content
  const imageCell = [];
  if (image) {
    imageCell.push(image);
  }

  const textCell = [];
  if (headingText) {
    const heading = document.createElement('h4');
    heading.textContent = headingText;
    textCell.push(heading);
  }
  textCell.push(...descElements);

  const cells = [];
  if (imageCell.length > 0 && textCell.length > 0) {
    cells.push([imageCell, textCell]);
  } else if (textCell.length > 0) {
    // Fallback: single column if no image
    cells.push([textCell]);
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-content', cells });
  element.replaceWith(block);
}
