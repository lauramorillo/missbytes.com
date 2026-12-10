function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function transformNode(node) {
  if (!node || !Array.isArray(node.children)) return;

  for (let i = 0; i < node.children.length; i++) {
    const child = node.children[i];
    if (
      child &&
      child.type === 'code' &&
      typeof child.lang === 'string' &&
      child.lang.trim().toLowerCase() === 'mermaid'
    ) {
      const escaped = escapeHtml(child.value ?? '');
      node.children[i] = {
        type: 'html',
        value: `<figure class="mermaid-figure" data-mermaid><div class="mermaid-viewport" data-mermaid-viewport><pre class="mermaid-source"><code class="language-mermaid">${escaped}</code></pre></div></figure>`,
      };
    } else {
      transformNode(child);
    }
  }
}

export function remarkMermaid() {
  return (tree) => {
    transformNode(tree);
  };
}
