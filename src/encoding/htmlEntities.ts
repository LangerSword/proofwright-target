export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function unescapeHtml(input: string): string {
  return input
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&');
}

export function containsHtmlTag(input: string): boolean {
  return /<[a-z][\s\S]*>/i.test(input);
}

export function stripHtmlTags(input: string): string {
  let out = '';
  let i = 0;
  while (i < input.length) {
    const lt = input.indexOf('<', i);
    if (lt === -1) {
      out += input.slice(i);
      break;
    }
    const gt = input.indexOf('>', lt + 1);
    if (gt === -1) {
      out += input.slice(i);
      break;
    }
    out += input.slice(i, lt);
    if (gt === lt + 1) {
      out += '<>';
      i = gt + 1;
      continue;
    }
    i = gt + 1;
  }
  return out.replace(/\s+/g, ' ').trim();
}
