/**
 * Preserve published section links when a heading is renamed or translated.
 * An optional trailing MDX comment carries the original heading ID.
 */
module.exports = function remarkHeadingIds() {
  return (tree) => {
    function visit(node) {
      if (node.type === "heading") {
        const marker = node.children.at(-1);
        const id =
          marker?.type === "mdxTextExpression" &&
          /^\/\*\s*id:\s*([\p{L}\p{N}_-]+)\s*\*\/$/u.exec(marker.value)?.[1];
        if (id) {
          node.children.pop();
          const text = node.children.at(-1);
          if (text?.type === "text") text.value = text.value.trimEnd();
          node.data ??= {};
          node.data.hProperties = { ...node.data.hProperties, id };
        }
      }
      node.children?.forEach(visit);
    }
    visit(tree);
  };
};
