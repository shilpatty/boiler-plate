var CustomImportScript = (() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // tools/importer/import-sustainability-page.js
  var import_sustainability_page_exports = {};
  __export(import_sustainability_page_exports, {
    default: () => import_sustainability_page_default
  });

  // tools/importer/parsers/hero-sustainability.js
  function parse(element, { document: document2 }) {
    const bgImage = element.querySelector(":scope > img, :scope > picture, .panels-hero img:first-of-type, img");
    const heading = element.querySelector(".panels-hero-header h1, h1");
    const subtitle = element.querySelector(".panels-hero-para");
    const cells = [];
    if (bgImage) {
      cells.push([bgImage]);
    }
    const contentElements = [];
    if (heading) contentElements.push(heading);
    if (subtitle) {
      const p = document2.createElement("p");
      p.textContent = subtitle.textContent.trim();
      contentElements.push(p);
    }
    if (contentElements.length > 0) {
      cells.push([contentElements]);
    }
    const block = WebImporter.Blocks.createBlock(document2, { name: "hero-sustainability", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-stats.js
  function parse2(element, { document: document2 }) {
    const panels = element.querySelectorAll(".hero-panels-panel");
    const cells = [];
    const row = [];
    panels.forEach((panel) => {
      const titleEl = panel.querySelector(".text-panel-title");
      const statEl = panel.querySelector(".title-style-a");
      const descParagraphs = panel.querySelectorAll(".text-panel-body p");
      const cellContent = [];
      if (titleEl) {
        const h3 = document2.createElement("h3");
        h3.textContent = titleEl.textContent.trim();
        cellContent.push(h3);
      }
      if (statEl) {
        const strong = document2.createElement("p");
        const boldText = document2.createElement("strong");
        boldText.textContent = statEl.textContent.trim();
        strong.append(boldText);
        cellContent.push(strong);
      }
      descParagraphs.forEach((p) => {
        const hasStatChild = p.querySelector(".title-style-a");
        if (!hasStatChild && p.textContent.trim()) {
          const desc = document2.createElement("p");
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
    const block = WebImporter.Blocks.createBlock(document2, { name: "columns-stats", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/accordion-environmental.js
  function parse3(element, { document: document2 }) {
    const sections = element.querySelectorAll(".jmaccrdn__section");
    const cells = [];
    sections.forEach((section) => {
      const titleEl = section.querySelector(".jmaccrdn__title-text");
      const bodyEl = section.querySelector(".jmaccrdn__answer-sec");
      if (!titleEl) return;
      const titleText = titleEl.textContent.trim();
      const contentElements = [];
      if (bodyEl) {
        const paragraphs = bodyEl.querySelectorAll("p");
        paragraphs.forEach((p) => {
          if (p.textContent.trim()) {
            const newP = document2.createElement("p");
            const link = p.querySelector("a");
            if (link) {
              const a = document2.createElement("a");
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
      const contentCell = contentElements.length > 0 ? contentElements : [""];
      cells.push([titleText, contentCell]);
    });
    const block = WebImporter.Blocks.createBlock(document2, { name: "accordion-environmental", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-content.js
  function parse4(element, { document: document2 }) {
    const image = element.querySelector("img[src], picture img");
    const h4 = element.querySelector("h4");
    let headingText = "";
    if (h4) {
      const clone = h4.cloneNode(true);
      const imgs = clone.querySelectorAll("img, picture, br");
      imgs.forEach((el) => el.remove());
      headingText = clone.textContent.trim();
    }
    const paragraphs = element.querySelectorAll("p");
    const descElements = [];
    paragraphs.forEach((p) => {
      const text = p.textContent.trim();
      if (text && text !== "\xA0" && text !== "&nbsp;") {
        const newP = document2.createElement("p");
        const link = p.querySelector("a.jm_cta_button, a");
        if (link) {
          const textBefore = p.firstChild && p.firstChild.nodeType === 3 ? p.firstChild.textContent.trim() : "";
          if (textBefore) {
            newP.append(textBefore + " ");
          }
          const a = document2.createElement("a");
          a.href = link.href;
          a.textContent = link.textContent.trim();
          newP.append(a);
        } else {
          newP.textContent = text;
        }
        descElements.push(newP);
      }
    });
    const imageCell = [];
    if (image) {
      imageCell.push(image);
    }
    const textCell = [];
    if (headingText) {
      const heading = document2.createElement("h4");
      heading.textContent = headingText;
      textCell.push(heading);
    }
    textCell.push(...descElements);
    const cells = [];
    if (imageCell.length > 0 && textCell.length > 0) {
      cells.push([imageCell, textCell]);
    } else if (textCell.length > 0) {
      cells.push([textCell]);
    }
    const block = WebImporter.Blocks.createBlock(document2, { name: "columns-content", cells });
    element.replaceWith(block);
  }

  // tools/importer/transformers/matthey-cleanup.js
  var TransformHook = { beforeTransform: "beforeTransform", afterTransform: "afterTransform" };
  function transform(hookName, element, payload) {
    if (hookName === TransformHook.beforeTransform) {
      const nestedSpans = element.querySelectorAll("span > span:only-child");
      nestedSpans.forEach((span) => {
        if (span.children.length === 0 && span.textContent.trim()) {
          span.parentElement.replaceWith(span.parentElement.textContent);
        }
      });
      element.querySelectorAll("span:empty, p.jmrich--text:empty").forEach((el) => el.remove());
    }
    if (hookName === TransformHook.afterTransform) {
      WebImporter.DOMUtils.remove(element, [
        "header#banner",
        "nav#lamp_quickAccessNav",
        ".jmheader--fixed",
        ".quick-access-nav"
      ]);
      WebImporter.DOMUtils.remove(element, [
        ".container-fluid.bg--theme"
      ]);
      WebImporter.DOMUtils.remove(element, [
        "form#hrefFm"
      ]);
      WebImporter.DOMUtils.remove(element, [
        "#onetrust-consent-sdk"
      ]);
      WebImporter.DOMUtils.remove(element, [
        "noscript",
        "iframe",
        "link",
        "source"
      ]);
      element.querySelectorAll("*").forEach((el) => {
        el.removeAttribute("onclick");
        el.removeAttribute("data-track");
        el.removeAttribute("data-analytics");
      });
    }
  }

  // tools/importer/transformers/matthey-sections.js
  var TransformHook2 = { beforeTransform: "beforeTransform", afterTransform: "afterTransform" };
  function transform2(hookName, element, payload) {
    if (hookName === TransformHook2.beforeTransform) {
      const { template } = payload;
      if (!template || !template.sections || template.sections.length < 2) return;
      const doc = element.ownerDocument || document;
      const sections = template.sections;
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        const selector = Array.isArray(section.selector) ? section.selector : [section.selector];
        let sectionEl = null;
        for (const sel of selector) {
          sectionEl = element.querySelector(sel);
          if (sectionEl) break;
        }
        if (!sectionEl) continue;
        for (let j = 0; j < i; j++) {
          const outerSection = sections[j];
          const outerSelector = Array.isArray(outerSection.selector) ? outerSection.selector : [outerSection.selector];
          let outerEl = null;
          for (const sel of outerSelector) {
            outerEl = element.querySelector(sel);
            if (outerEl) break;
          }
          if (outerEl && outerEl.contains(sectionEl)) {
            outerEl.after(sectionEl);
            break;
          }
        }
      }
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        const selector = Array.isArray(section.selector) ? section.selector : [section.selector];
        let sectionEl = null;
        for (const sel of selector) {
          sectionEl = element.querySelector(sel);
          if (sectionEl) break;
        }
        if (!sectionEl) continue;
        if (section.style) {
          const metaBlock = WebImporter.Blocks.createBlock(doc, {
            name: "Section Metadata",
            cells: { style: section.style }
          });
          sectionEl.after(metaBlock);
        }
        if (i > 0) {
          const hr = doc.createElement("hr");
          sectionEl.before(hr);
        }
      }
    }
  }

  // tools/importer/import-sustainability-page.js
  var PAGE_TEMPLATE = {
    name: "sustainability-page",
    description: "Sustainability topic page covering nature and circularity initiatives",
    urls: [
      "https://matthey.com/sustainability/nature-and-circularity"
    ],
    blocks: [
      {
        name: "hero-sustainability",
        instances: [".panels-hero"]
      },
      {
        name: "columns-stats",
        instances: [".panels-hero-panels"]
      },
      {
        name: "accordion-environmental",
        instances: ["#accordion"]
      },
      {
        name: "columns-content",
        instances: [".lfr-layout-structure-item-47cd0a34-f18e-fac2-5db9-702ee6bba76a .rich--text-details"]
      }
    ],
    sections: [
      {
        id: "section-1-hero",
        name: "Hero Banner",
        selector: ".panels-hero",
        style: null,
        blocks: ["hero-sustainability"],
        defaultContent: []
      },
      {
        id: "section-2-stats",
        name: "2030 Targets Stats",
        selector: ".panels-hero-panels",
        style: "dark",
        blocks: ["columns-stats"],
        defaultContent: []
      },
      {
        id: "section-3-content",
        name: "Content - Conserving Resources and Environmental Impact",
        selector: ".lfr-layout-structure-item-1482145b-ac54-bf95-b6d1-f5becbebaf9c",
        style: null,
        blocks: [],
        defaultContent: [".rich--text-details sup", ".rich--text-details h4", ".rich--text-details p", ".rich--text-details a.jm_cta_button"]
      },
      {
        id: "section-4-accordion",
        name: "Environmental Topics Accordion",
        selector: ".container.jmaccrdn",
        style: null,
        blocks: ["accordion-environmental"],
        defaultContent: []
      },
      {
        id: "section-5-product-lca",
        name: "Product Life Cycle Assessment",
        selector: ".lfr-layout-structure-item-47cd0a34-f18e-fac2-5db9-702ee6bba76a",
        style: null,
        blocks: ["columns-content"],
        defaultContent: []
      },
      {
        id: "section-6-go-back",
        name: "Go Back CTA",
        selector: ".jmlistblock",
        style: "dark",
        blocks: [],
        defaultContent: [".jmlistblock__title", ".jmlistblock__summary", ".panel__btn"]
      }
    ]
  };
  var parsers = {
    "hero-sustainability": parse,
    "columns-stats": parse2,
    "accordion-environmental": parse3,
    "columns-content": parse4
  };
  var transformers = [
    transform,
    ...PAGE_TEMPLATE.sections && PAGE_TEMPLATE.sections.length > 1 ? [transform2] : []
  ];
  function executeTransformers(hookName, element, payload) {
    const enhancedPayload = __spreadProps(__spreadValues({}, payload), {
      template: PAGE_TEMPLATE
    });
    transformers.forEach((transformerFn) => {
      try {
        transformerFn.call(null, hookName, element, enhancedPayload);
      } catch (e) {
        console.error(`Transformer failed at ${hookName}:`, e);
      }
    });
  }
  function findBlocksOnPage(document2, template) {
    const pageBlocks = [];
    template.blocks.forEach((blockDef) => {
      blockDef.instances.forEach((selector) => {
        const elements = document2.querySelectorAll(selector);
        if (elements.length === 0) {
          console.warn(`Block "${blockDef.name}" selector not found: ${selector}`);
        }
        elements.forEach((element) => {
          pageBlocks.push({
            name: blockDef.name,
            selector,
            element
          });
        });
      });
    });
    console.log(`Found ${pageBlocks.length} block instances on page`);
    return pageBlocks;
  }
  var import_sustainability_page_default = {
    transform: (payload) => {
      const { document: document2, url, params } = payload;
      const main = document2.body;
      executeTransformers("beforeTransform", main, payload);
      const pageBlocks = findBlocksOnPage(document2, PAGE_TEMPLATE);
      pageBlocks.forEach((block) => {
        const parser = parsers[block.name];
        if (parser) {
          try {
            parser(block.element, { document: document2, url, params });
          } catch (e) {
            console.error(`Failed to parse ${block.name} (${block.selector}):`, e);
          }
        } else {
          console.warn(`No parser found for block: ${block.name}`);
        }
      });
      executeTransformers("afterTransform", main, payload);
      const hr = document2.createElement("hr");
      main.appendChild(hr);
      WebImporter.rules.createMetadata(main, document2);
      WebImporter.rules.transformBackgroundImages(main, document2);
      WebImporter.rules.adjustImageUrls(main, url, params.originalURL);
      const path = WebImporter.FileUtils.sanitizePath(
        new URL(params.originalURL).pathname.replace(/\/$/, "").replace(/\.html$/, "")
      );
      return [{
        element: main,
        path,
        report: {
          title: document2.title,
          template: PAGE_TEMPLATE.name,
          blocks: pageBlocks.map((b) => b.name)
        }
      }];
    }
  };
  return __toCommonJS(import_sustainability_page_exports);
})();
