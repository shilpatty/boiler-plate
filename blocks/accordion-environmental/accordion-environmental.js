/*
 * Accordion Environmental Block
 * Recreate an accordion for environmental topics
 * https://www.hlx.live/developer/block-collection/accordion
 */

export default function decorate(block) {
  [...block.children].forEach((row) => {
    // decorate accordion item label
    const label = row.children[0];
    const summary = document.createElement('summary');
    summary.className = 'accordion-environmental-item-label';
    summary.append(...label.childNodes);
    // decorate accordion item body
    const body = row.children[1];
    body.className = 'accordion-environmental-item-body';
    // decorate accordion item
    const details = document.createElement('details');
    details.className = 'accordion-environmental-item';
    details.append(summary, body);
    row.replaceWith(details);
  });
}
