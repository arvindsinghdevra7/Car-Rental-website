import * as React from "react";
import { DecoratorNode } from "lexical";

export class ImageNode extends DecoratorNode {
  static getType() {
    return "image";
  }

  static clone(node) {
    return new ImageNode(node.__src, node.__altText, node.__key);
  }

  static importJSON(serializedNode) {
    const { src, altText } = serializedNode;
    return new ImageNode(src, altText);
  }

  static importDOM() {
    return {
      img: () => ({
        conversion: (element) => {
          const src = element.getAttribute("src") || "";
          const alt = element.getAttribute("alt") || "";
          return { node: new ImageNode(src, alt) };
        },
        priority: 0,
      }),
    };
  }

  constructor(src, altText, key) {
    super(key);
    this.__src = src;
    this.__altText = altText;
  }

  createDOM() {
    const container = document.createElement("div");
    return container;
  }

  updateDOM() {
    return false;
  }

  decorate() {
    return (
      <img
        src={this.__src}
        alt={this.__altText}
        style={{
          maxWidth: "100%",
          height: "auto",
          borderRadius: "8px",
          margin: "12px 0",
        }}
      />
    );
  }

  exportJSON() {
    return {
      type: "image",
      version: 1,
      src: this.__src,
      altText: this.__altText,
    };
  }

  exportDOM() {
    const element = document.createElement("img");
    element.setAttribute("src", this.__src);
    element.setAttribute("alt", this.__altText);
    element.style.maxWidth = "100%";
    element.style.height = "auto";
    element.style.borderRadius = "8px";
    element.style.margin = "12px 0";
    return { element };
  }

  importDOM() {
    return null;
  }
}

export function $createImageNode(src, altText = "") {
  return new ImageNode(src, altText);
}

export function $isImageNode(node) {
  return node instanceof ImageNode;
}
