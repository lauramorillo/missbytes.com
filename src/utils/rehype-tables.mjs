function addColScopeToThead(node) {
  if (!node || typeof node !== 'object') return;
  if (node.type === 'element' && node.tagName === 'th') {
    node.properties = node.properties || {};
    if (!node.properties.scope) {
      node.properties.scope = 'col';
    }
  }
  if (Array.isArray(node.children)) {
    for (const child of node.children) {
      addColScopeToThead(child);
    }
  }
}

function transformHast(node) {
  if (!node || !Array.isArray(node.children)) return;

  for (let i = 0; i < node.children.length; i++) {
    const child = node.children[i];
    if (child && child.type === 'element' && child.tagName === 'table') {
      if (Array.isArray(child.children)) {
        for (const section of child.children) {
          if (section && section.type === 'element' && section.tagName === 'thead') {
            addColScopeToThead(section);
          }
        }
      }
      node.children[i] = {
        type: 'element',
        tagName: 'div',
        properties: { className: ['table-wrapper'], 'data-table-wrapper': '' },
        children: [child],
      };
    } else {
      transformHast(child);
    }
  }
}

export function rehypeTables() {
  return (tree) => {
    transformHast(tree);
  };
}
