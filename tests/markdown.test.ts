import { describe, expect, it } from 'vitest';
import { renderMarkdown } from '../src/lib/markdown';

describe('renderMarkdown', () => {
  it('renders tables with a header row', () => {
    const html = renderMarkdown('| a | b |\n|---|---|\n| **x** | y |');
    expect(html).toContain('<thead><tr><th>a</th><th>b</th></tr></thead>');
    expect(html).toContain('<td><strong>x</strong></td>');
  });

  it('renders lists, headings and inline styles', () => {
    const html = renderMarkdown('### Title\n- **ami**: I\n- *you*\n\nPara one\ncontinues.');
    expect(html).toContain('<h3>Title</h3>');
    expect(html).toContain('<li><strong>ami</strong>: I</li>');
    expect(html).toContain('<li><em>you</em></li>');
    expect(html).toContain('<p>Para one continues.</p>');
  });

  it('escapes HTML', () => {
    expect(renderMarkdown('<script>x</script>')).toBe('<p>&lt;script&gt;x&lt;/script&gt;</p>');
  });

  it('does not italicise stray asterisks like 0.5×', () => {
    expect(renderMarkdown('Slow it to **0.5×** now')).toContain('<strong>0.5×</strong>');
  });
});
