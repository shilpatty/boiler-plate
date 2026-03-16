/* eslint-disable */
/* global WebImporter */

/**
 * Parser for hero-sustainability.
 * Base: hero. Source: https://matthey.com/sustainability/nature-and-circularity
 *
 * Source HTML structure (from captured DOM):
 * - .panels-hero container with background img as direct child
 * - h1 inside .panels-hero-header
 * - .panels-hero-para with subtitle text
 *
 * Block library hero structure (1 column):
 * - Row 1: Background image (single cell)
 * - Row 2: h1 title + subtitle paragraph (single cell)
 */
export default function parse(element, { document }) {
  // Extract background image - Found: <img src="./images/..."> direct child of .panels-hero
  const bgImage = element.querySelector(':scope > img, :scope > picture, .panels-hero img:first-of-type, img');

  // Extract title - Found: <h1> inside .panels-hero-header
  const heading = element.querySelector('.panels-hero-header h1, h1');

  // Extract subtitle - Found: div.panels-hero-para with text content
  const subtitle = element.querySelector('.panels-hero-para');

  const cells = [];

  // Row 1: Background image (single cell, per block library)
  if (bgImage) {
    cells.push([bgImage]);
  }

  // Row 2: Title + subtitle in a SINGLE cell (per hero block library - 1 column layout)
  const contentElements = [];
  if (heading) contentElements.push(heading);
  if (subtitle) {
    const p = document.createElement('p');
    p.textContent = subtitle.textContent.trim();
    contentElements.push(p);
  }
  if (contentElements.length > 0) {
    // Wrap in array to create single cell containing multiple elements
    cells.push([contentElements]);
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-sustainability', cells });
  element.replaceWith(block);
}
