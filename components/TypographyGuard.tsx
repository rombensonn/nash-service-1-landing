"use client";

import { useEffect } from "react";

const shortRuWords = [
  "а",
  "в",
  "во",
  "и",
  "к",
  "ко",
  "о",
  "об",
  "от",
  "с",
  "со",
  "у",
  "до",
  "за",
  "из",
  "на",
  "над",
  "но",
  "по",
  "под",
  "при",
  "про",
  "без",
  "для",
  "или",
  "как",
  "что"
].join("|");

const noBreakAfterShortWord = new RegExp(
  `(^|[\\s([{«„"“'—-])(${shortRuWords})([ \\t\\r\\n]+)(?=[А-Яа-яЁё0-9])`,
  "giu"
);

function shouldSkip(node: Node) {
  const parent = node.parentElement;
  return Boolean(
    parent?.closest("script, style, textarea, input, select, option, code, pre, [data-keep-spaces]")
  );
}

function protectShortWords(node: Node) {
  if (node.nodeType !== Node.TEXT_NODE || shouldSkip(node)) {
    return;
  }

  const value = node.nodeValue;
  if (!value) {
    return;
  }

  const nextValue = value.replace(noBreakAfterShortWord, "$1$2\u00a0");
  if (nextValue !== value) {
    node.nodeValue = nextValue;
  }
}

function walkTextNodes(root: ParentNode) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node = walker.nextNode();

  while (node) {
    protectShortWords(node);
    node = walker.nextNode();
  }
}

export function TypographyGuard() {
  useEffect(() => {
    walkTextNodes(document.body);

    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        for (const node of mutation.addedNodes) {
          if (node.nodeType === Node.TEXT_NODE) {
            protectShortWords(node);
          } else if (node instanceof Element) {
            walkTextNodes(node);
          }
        }
      }
    });

    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  return null;
}
