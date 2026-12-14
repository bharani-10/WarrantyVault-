const fs = require('fs');
const path = require('path');
const {
  Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType,
  Table, TableRow, TableCell, WidthType, BorderStyle, ShadingType,
} = require('./server/node_modules/docx');

const baseDir = path.join(__dirname, 'evidence', '08-code0-activity');
const files = [
  'task-1-invoice-extraction.md',
  'task-2-warranty-claims.md',
  'task-3-warranty-alerts.md',
  'task-4-maintenance.md',
  'task-5-analytics.md',
];

// ---- Markdown parsing helpers ----
function inlineRuns(text) {
  // Handles **bold** and `code` segments
  const parts = [];
  const re = /(\*\*[^*]+\*\*|`[^`]+`)/g;
  let last = 0; let m;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) parts.push(new TextRun({ text: text.slice(last, m.index) }));
    const tok = m[0];
    if (tok.startsWith('**')) parts.push(new TextRun({ text: tok.slice(2, -2), bold: true }));
    else parts.push(new TextRun({ text: tok.slice(1, -1), font: 'Consolas', size: 20 }));
    last = m.index + tok.length;
  }
  if (last < text.length) parts.push(new TextRun({ text: text.slice(last) }));
  if (parts.length === 0) parts.push(new TextRun({ text: '' }));
  return parts;
}

const bullet = (text, level = 0) => new Paragraph({
  children: inlineRuns(text),
  bullet: { level },
  spacing: { after: 60 },
});
const body = (text) => new Paragraph({ children: inlineRuns(text), spacing: { after: 120 } });
const para = (children, opts = {}) => new Paragraph({ children, ...opts });

function parseMd(md) {
  const lines = md.split(/\r?\n/);
  const blocks = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    if (line.startsWith('# ')) {
      blocks.push(new Paragraph({
        children: inlineRuns(line.slice(2).trim()), heading: HeadingLevel.TITLE,
        spacing: { before: 360, after: 200 },
      }));
      i++; continue;
    }
    if (line.startsWith('## ')) {
      blocks.push(new Paragraph({
        children: inlineRuns(line.slice(3).trim()), heading: HeadingLevel.HEADING_1,
        spacing: { before: 300, after: 120 },
        keepWithNext: true,
      }));
      i++; continue;
    }
    if (line.startsWith('### ')) {
      blocks.push(new Paragraph({
        children: inlineRuns(line.slice(4).trim()), heading: HeadingLevel.HEADING_2,
        spacing: { before: 200, after: 80 },
      }));
      i++; continue;
    }
    // table block
    if (/^\s*\|.*\|\s*$/.test(line) && i + 1 < lines.length && /^\s*\|[\s:|-]+\|\s*$/.test(lines[i + 1])) {
      const header = line.trim().slice(1, -1).split('|').map((c) => c.trim());
      const rows = [header]; i += 2;
      while (i < lines.length && /^\s*\|.*\|\s*$/.test(lines[i])) {
        rows.push(lines[i].trim().slice(1, -1).split('|').map((c) => c.trim())); i++;
      }
      const border = { style: BorderStyle.SINGLE, size: 4, color: 'B0B0B0' };
      const mkCell = (txt, head) => new TableCell({
        children: [new Paragraph({ children: head
          ? [new TextRun({ text: txt, bold: true, color: 'FFFFFF' })]
          : inlineRuns(txt) })],
        shading: head ? { type: ShadingType.CLEAR, fill: '2F5496' } : undefined,
        borders: { top: border, bottom: border, left: border, right: border },
      });
      blocks.push(new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: rows.map((r, ri) => new TableRow({
          children: r.map((c) => mkCell(c, ri === 0)),
          tableHeader: ri === 0,
        })),
      }));
      blocks.push(new Paragraph({ spacing: { after: 120 } }));
      continue;
    }
    const nested = line.match(/^(\s*)-\s+(.*)$/);
    if (nested) {
      const level = Math.min(2, Math.floor(nested[1].replace(/\t/g, '  ').length / 2));
      blocks.push(bullet(nested[2], level)); i++; continue;
    }
    const num = line.match(/^\s*\d+\.\s+(.*)$/);
    if (num) { blocks.push(bullet(num[1])); i++; continue; }
    // paragraph: join until blank/next block
    let text = line.trim(); i++;
    while (i < lines.length && lines[i].trim() && !lines[i].startsWith('#')
      && !/^\s*-\s+/.test(lines[i]) && !/^\s*\|/.test(lines[i])) {
      text += ' ' + lines[i].trim(); i++;
    }
    blocks.push(body(text));
  }
  return blocks;
}

// ---- Document assembly ----
const children = [];
children.push(new Paragraph({
  children: [new TextRun({ text: 'WarrantyVault — Code0 Development Activity Reports', bold: true, size: 40 })],
  alignment: AlignmentType.CENTER, spacing: { after: 160 },
}));
children.push(new Paragraph({
  children: [new TextRun({ text: 'Five development activities using the Code0 VS Code extension (Frigga Cloud Labs assessment) · Generated 2026-12-14', italic: true, size: 22, color: '595959' })],
  alignment: AlignmentType.CENTER, spacing: { after: 240 },
}));
children.push(para([
  new TextRun({ text: 'Scope note: ', bold: true }),
  new TextRun({ text: 'These reports document what actually happened through Code0 during Phase 7 evidence work — codebase inspection and verification of the existing WarrantyVault implementation. Features that were found missing or partial are reported honestly as such; nothing is fabricated. Source files live in evidence/08-code0-activity/ in the repository (github.com/bharani-10/WarrantyVault-).' }),
], { spacing: { after: 120 } }));

const summaryRows = [
  ['Task', 'Title', 'Implementation Found', 'Status'],
  ['1', 'AI-Assisted Invoice Data Extraction', 'File upload (Multer PDF/JPG/PNG, 5 MB) exists; no AI/OCR extraction', 'Partial'],
  ['2', 'Warranty Claim Management', 'No claim routes, controllers, model or pages exist', 'Not Implemented'],
  ['3', 'Smart Warranty Expiry Alerts', 'expiring_30 / expiring_7 / expired on-demand; no expiring_15, no scheduler', 'Partial'],
  ['4', 'Product Maintenance & Service Reminders', 'ServiceHistory CRUD exists; no forward scheduling/reminders', 'Implemented (core) / Partial (reminders)'],
  ['5', 'Advanced Warranty Analytics Dashboard', 'DB-derived counts + category distribution; no expenditure/monthly metrics', 'Partial'],
];
const border = { style: BorderStyle.SINGLE, size: 4, color: 'B0B0B0' };
children.push(new Table({
  width: { size: 100, type: WidthType.PERCENTAGE },
  rows: summaryRows.map((r, ri) => new TableRow({
    tableHeader: ri === 0,
    children: r.map((c) => new TableCell({
      children: [new Paragraph({ children: ri === 0
        ? [new TextRun({ text: c, bold: true, color: 'FFFFFF' })]
        : [new TextRun({ text: c })] })],
      shading: ri === 0 ? { type: ShadingType.CLEAR, fill: '2F5496' } : undefined,
      borders: { top: border, bottom: border, left: border, right: border },
    })),
  })),
}));
children.push(new Paragraph({
  children: [new TextRun({ text: 'Each report below follows the required structure: Task Information → Code0 Assistance → Independent Verification → Final Outcome.' })],
  spacing: { before: 200, after: 120 },
}));

for (const f of files) {
  const md = fs.readFileSync(path.join(baseDir, f), 'utf8');
  children.push(...parseMd(md));
  children.push(new Paragraph({ children: [new TextRun({ text: '— End of report —', italic: true, color: '808080' })], alignment: AlignmentType.CENTER, spacing: { before: 120, after: 240 } }));
}

const doc = new Document({
  styles: {
    default: {
      document: { run: { font: 'Calibri', size: 22 } },
      heading1: { run: { font: 'Calibri', size: 30, bold: true, color: '2F5496' } },
      heading2: { run: { font: 'Calibri', size: 26, bold: true } },
      title: { run: { font: 'Calibri', size: 36, bold: true, color: '2F5496' } },
    },
  },
  sections: [{
    properties: { page: { margin: { top: 1000, bottom: 1000, left: 1100, right: 1100 } } },
    children,
  }],
});

Packer.toBuffer(doc).then((buf) => {
  const out = path.join(__dirname, 'evidence', '08-code0-activity', 'Code0-Development-Activity-Reports.docx');
  fs.writeFileSync(out, buf);
  console.log('Wrote', out, '(' + buf.length + ' bytes)');
});
