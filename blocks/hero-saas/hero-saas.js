export default function decorate(block) {
  const rows = [...block.children];

  // Extract picture from first row
  let picture = null;
  if (rows[0]) {
    picture = rows[0].querySelector('picture');
  }

  // Build text column from second row content
  const textCol = document.createElement('div');
  textCol.className = 'hero-saas-text';

  if (rows[1]) {
    const contentDiv = rows[1].querySelector(':scope > div');
    if (contentDiv) {
      while (contentDiv.firstChild) {
        textCol.append(contentDiv.firstChild);
      }
    }
  }

  // Mark eyebrow (first p before any heading, not a button-container)
  const firstP = textCol.querySelector(':scope > p:not(.button-wrapper)');
  const firstH = textCol.querySelector(':scope > h1, :scope > h2, :scope > h3');
  if (firstP && firstH && textCol.children[0] === firstP) {
    firstP.classList.add('hero-saas-eyebrow');
  }

  // Group button containers
  const buttons = textCol.querySelectorAll(':scope > .button-wrapper');
  if (buttons.length > 1) {
    const btnGroup = document.createElement('div');
    btnGroup.className = 'hero-saas-buttons';
    buttons.forEach((btn) => btnGroup.append(btn));
    textCol.append(btnGroup);
  }

  // Build image column
  const imageCol = document.createElement('div');
  imageCol.className = 'hero-saas-image';
  if (picture) {
    imageCol.append(picture);
  }

  // Assemble layout
  const container = document.createElement('div');
  container.className = 'hero-saas-content';
  container.append(textCol, imageCol);

  // Replace block content
  block.textContent = '';
  block.append(container);
}
