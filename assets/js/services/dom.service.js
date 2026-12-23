/** Create an element: el('a', { href: '#', class: 'x' }, 'text', childNode) */
export function el(tag, attributes = {}, ...children) {
  const node = document.createElement(tag);

  for (const [name, value] of Object.entries(attributes)) {
    if (value !== undefined && value !== null) {
      node.setAttribute(name, value);
    }
  }

  node.append(...children.filter((child) => child !== undefined && child !== null));
  return node;
}

/** Responsive image from the files made for one picture */
export function picture({ folder, name, widths, width, height, alt, sizes, className }) {
  const path = (size) => `assets/img/${folder}/${name}-${size}.webp`;

  return el('img', {
    class: className,
    src: path(widths[widths.length - 1]),
    srcset: widths.map((size) => `${path(size)} ${size}w`).join(', '),
    sizes,
    width,
    height,
    alt,
    loading: 'lazy',
  });
}

/** Row of small labels, used for technologies */
export function tagList(items) {
  return el('ul', { class: 'tags' }, ...items.map((item) => el('li', {}, item)));
}
