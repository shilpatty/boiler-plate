export default function decorate(block) {
  const rows = [...block.children];

  // Extract picture from first row
  let picture = null;
  if (rows[0]) {
    picture = rows[0].querySelector('picture');
  }

  // Build text column from second row content
  const textCol = document.createElement('div');
  textCol.className = 'hero-mastermind-text';

  if (rows[1]) {
    const contentDiv = rows[1].querySelector(':scope > div');
    if (contentDiv) {
      while (contentDiv.firstChild) {
        textCol.append(contentDiv.firstChild);
      }
    }
  }

  // Identify rating paragraph (last p that isn't a heading or button-wrapper)
  // Must capture before buttons are moved, since it sits after them in the authored content
  const allParas = [...textCol.querySelectorAll(':scope > p:not(.button-wrapper)')];
  const ratingP = allParas.length > 1 ? allParas[allParas.length - 1] : null;

  // Group button wrappers
  const buttons = textCol.querySelectorAll(':scope > .button-wrapper');
  if (buttons.length > 0) {
    const btnGroup = document.createElement('div');
    btnGroup.className = 'hero-mastermind-buttons';
    buttons.forEach((btn) => btnGroup.append(btn));
    textCol.append(btnGroup);

    // Move rating below the button group
    if (ratingP) {
      ratingP.classList.add('hero-mastermind-rating');
      textCol.append(ratingP);
    }
  }

  // Build image column
  const imageCol = document.createElement('div');
  imageCol.className = 'hero-mastermind-image';
  if (picture) {
    imageCol.append(picture);
  }

  // Assemble layout
  const container = document.createElement('div');
  container.className = 'hero-mastermind-content';
  container.append(textCol, imageCol);

  // Replace block content
  block.textContent = '';
  block.append(container);
}
