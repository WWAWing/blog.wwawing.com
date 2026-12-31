// Gatsby uses hProperties.id for both the heading and the table of contents.
// Number the sections so repeated headings get distinct links.
module.exports = ({ markdownAST }) => {
  let section = 0
  for (const node of markdownAST.children) {
    if (node.type !== "heading") continue
    node.data = node.data || {}
    node.data.hProperties = node.data.hProperties || {}
    if (!node.data.hProperties.id) {
      node.data.hProperties.id = `section-${++section}`
    }
  }
}
