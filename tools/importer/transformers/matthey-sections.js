/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: matthey sections. Adds section breaks and section-metadata blocks.
 * Runs in beforeTransform to ensure section elements are intact before block parsers run.
 * Handles nested sections (e.g. .panels-hero-panels inside .panels-hero) by extracting
 * inner sections to be siblings before adding breaks.
 */
const TransformHook = { beforeTransform: 'beforeTransform', afterTransform: 'afterTransform' };

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.beforeTransform) {
    const { template } = payload;
    if (!template || !template.sections || template.sections.length < 2) return;

    const doc = element.ownerDocument || document;
    const sections = template.sections;

    // First pass: extract nested sections so each section is a sibling at the same DOM level.
    // Process from last to first to maintain correct ordering.
    for (let i = sections.length - 1; i >= 0; i--) {
      const section = sections[i];
      const selector = Array.isArray(section.selector) ? section.selector : [section.selector];

      let sectionEl = null;
      for (const sel of selector) {
        sectionEl = element.querySelector(sel);
        if (sectionEl) break;
      }
      if (!sectionEl) continue;

      // Check if this section is nested inside any earlier (outer) section
      for (let j = 0; j < i; j++) {
        const outerSection = sections[j];
        const outerSelector = Array.isArray(outerSection.selector) ? outerSection.selector : [outerSection.selector];
        let outerEl = null;
        for (const sel of outerSelector) {
          outerEl = element.querySelector(sel);
          if (outerEl) break;
        }
        if (outerEl && outerEl.contains(sectionEl)) {
          // Extract nested section: place it immediately after the outer section
          outerEl.after(sectionEl);
          break;
        }
      }
    }

    // Second pass: add section breaks and section-metadata (reverse order for stable DOM positions)
    for (let i = sections.length - 1; i >= 0; i--) {
      const section = sections[i];
      const selector = Array.isArray(section.selector) ? section.selector : [section.selector];

      let sectionEl = null;
      for (const sel of selector) {
        sectionEl = element.querySelector(sel);
        if (sectionEl) break;
      }
      if (!sectionEl) continue;

      // Add section-metadata block if section has a style
      if (section.style) {
        const metaBlock = WebImporter.Blocks.createBlock(doc, {
          name: 'Section Metadata',
          cells: { style: section.style },
        });
        sectionEl.after(metaBlock);
      }

      // Add section break (<hr>) before non-first sections
      if (i > 0) {
        const hr = doc.createElement('hr');
        sectionEl.before(hr);
      }
    }
  }
}
