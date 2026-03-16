/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: matthey cleanup. Selectors from captured DOM of matthey.com.
 * Removes non-authorable content: header, footer, navigation, hidden forms, quick access nav.
 */
const TransformHook = { beforeTransform: 'beforeTransform', afterTransform: 'afterTransform' };

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.beforeTransform) {
    // Remove deeply nested spans that wrap single text nodes (Liferay markup artifact)
    const nestedSpans = element.querySelectorAll('span > span:only-child');
    nestedSpans.forEach((span) => {
      if (span.children.length === 0 && span.textContent.trim()) {
        span.parentElement.replaceWith(span.parentElement.textContent);
      }
    });

    // Remove empty spans and empty paragraphs containing only whitespace
    element.querySelectorAll('span:empty, p.jmrich--text:empty').forEach((el) => el.remove());
  }

  if (hookName === TransformHook.afterTransform) {
    // Remove header/navigation - Found: <header id="banner" class="jmheader--fixed">
    // and <nav class="bg-dark cadmin quick-access-nav" id="lamp_quickAccessNav">
    WebImporter.DOMUtils.remove(element, [
      'header#banner',
      'nav#lamp_quickAccessNav',
      '.jmheader--fixed',
      '.quick-access-nav',
    ]);

    // Remove footer - Found: <div class="container-fluid bg--theme"> containing jmfooter__
    WebImporter.DOMUtils.remove(element, [
      '.container-fluid.bg--theme',
    ]);

    // Remove hidden form - Found: <form class="hide" id="hrefFm">
    WebImporter.DOMUtils.remove(element, [
      'form#hrefFm',
    ]);

    // Remove cookie consent banner - Found: <div id="onetrust-consent-sdk">
    WebImporter.DOMUtils.remove(element, [
      '#onetrust-consent-sdk',
    ]);

    // Remove non-content elements
    WebImporter.DOMUtils.remove(element, [
      'noscript',
      'iframe',
      'link',
      'source',
    ]);

    // Clean tracking/interaction attributes
    element.querySelectorAll('*').forEach((el) => {
      el.removeAttribute('onclick');
      el.removeAttribute('data-track');
      el.removeAttribute('data-analytics');
    });
  }
}
