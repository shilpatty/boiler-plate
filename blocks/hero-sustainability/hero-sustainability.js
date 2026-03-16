export default function decorate(block) {
  const img = block.querySelector(':scope > div:first-child img');
  if (!img && !block.querySelector(':scope > div:first-child picture')) {
    block.classList.add('no-image');
  }
}
