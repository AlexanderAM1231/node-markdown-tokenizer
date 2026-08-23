function parseMarkdown(md) {
  let html = md;
  html = html.replace(/^# (.+)$/gm, '<h1>$1</h1>');
  html = html.replace(/^## (.+)$/gm, '<h2>$1</h2>');
  return html;
}
console.log(parseMarkdown("# Head 1\n## Head 2"));
