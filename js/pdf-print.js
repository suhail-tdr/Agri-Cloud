(() => {
  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, ch => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  function toPdfAscii(value) {
    return String(value ?? '')
      .replace(/[—–]/g, '-')
      .replace(/•/g, '*')
      .replace(/·/g, '|')
      .replace(/×/g, 'x')
      .replace(/✓/g, '[OK]')
      .replace(/⚠/g, '[!]')
      .replace(/⛔/g, '[BLOCKED]')
      .replace(/[^\x20-\x7E]/g, '');
  }

  function escapePdfText(value) {
    return toPdfAscii(value)
      .replace(/\\/g, '\\\\')
      .replace(/\(/g, '\\(')
      .replace(/\)/g, '\\)');
  }

  function fitText(text, maxChars) {
    const clean = toPdfAscii(text).trim();
    if (clean.length <= maxChars) return clean;
    return maxChars > 3 ? clean.slice(0, maxChars - 3) + '...' : clean.slice(0, maxChars);
  }

  /**
   * Render a clean, print-ready PDF report in a hidden iframe and open the browser print dialog.
   */
  window.printPdfReport = function printPdfReport(options) {
    const {
      title = 'Agri Cloud Report',
      subtitle = '',
      filename = 'agricloud-report',
      meta = [],
      summary = [],
      columns = [],
      rows = [],
      emptyMessage = 'No records available.'
    } = options || {};

    const generatedAt = new Date().toLocaleString('en-GB', { hour12: true }).replace(/\b(am|pm)\b/i, m => m.toUpperCase());

    const metaHtml = [
      { label: 'Generated', value: generatedAt },
      ...meta
    ].map(item => `
      <div class="meta-item">
        <span class="meta-label">${escapeHtml(item.label)}</span>
        <span class="meta-value">${escapeHtml(item.value)}</span>
      </div>
    `).join('');

    const summaryHtml = summary.length ? `
      <div class="summary-grid">
        ${summary.map(card => `
          <div class="summary-card">
            <div class="summary-label">${escapeHtml(card.label)}</div>
            <div class="summary-val">${escapeHtml(card.value)}</div>
          </div>
        `).join('')}
      </div>
    ` : '';

    const headerHtml = columns.map(col => `<th>${escapeHtml(col)}</th>`).join('');
    const bodyHtml = rows.length
      ? rows.map(row => `<tr>${row.map(cell => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`).join('')
      : `<tr><td colspan="${Math.max(columns.length, 1)}" class="empty-cell">${escapeHtml(emptyMessage)}</td></tr>`;

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>${escapeHtml(filename)}</title>
<style>
  @page { size: A4 landscape; margin: 14mm; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
    color: #111827;
    background: #ffffff;
    font-size: 11px;
    line-height: 1.45;
  }
  .report-head {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    border-bottom: 2px solid #0f5132;
    padding-bottom: 10px;
    margin-bottom: 12px;
    gap: 16px;
  }
  .brand {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 1.8px;
    text-transform: uppercase;
    color: #0f5132;
    margin-bottom: 4px;
  }
  h1 {
    font-size: 20px;
    font-weight: 700;
    color: #0b1f16;
    margin-bottom: 2px;
  }
  .subtitle {
    font-size: 11px;
    color: #4b5563;
  }
  .meta-strip {
    display: flex;
    flex-wrap: wrap;
    gap: 12px 20px;
    background: #f3f7f4;
    border: 1px solid #d7e5dc;
    border-radius: 4px;
    padding: 8px 12px;
    margin-bottom: 12px;
  }
  .meta-item {
    display: flex;
    gap: 6px;
    align-items: baseline;
  }
  .meta-label {
    font-size: 9px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.8px;
    color: #4b5563;
  }
  .meta-value {
    font-size: 10.5px;
    font-weight: 600;
    color: #111827;
  }
  .summary-grid {
    display: grid;
    grid-template-columns: repeat(${Math.min(Math.max(summary.length, 1), 4)}, 1fr);
    gap: 8px;
    margin-bottom: 14px;
  }
  .summary-card {
    border: 1px solid #d7e5dc;
    border-top: 3px solid #198754;
    border-radius: 4px;
    padding: 8px 10px;
    background: #fbfdfb;
  }
  .summary-label {
    font-size: 9px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.8px;
    color: #4b5563;
    margin-bottom: 2px;
  }
  .summary-val {
    font-size: 16px;
    font-weight: 700;
    color: #0b1f16;
  }
  table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 4px;
  }
  thead { display: table-header-group; }
  tr { page-break-inside: avoid; }
  th {
    background: #0f5132;
    color: #ffffff;
    font-size: 9.5px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.7px;
    text-align: left;
    padding: 7px 8px;
    border: 1px solid #0f5132;
  }
  td {
    padding: 6px 8px;
    border: 1px solid #e5e7eb;
    font-size: 10px;
    color: #1f2937;
    vertical-align: top;
    word-break: break-word;
  }
  tbody tr:nth-child(even) td {
    background: #f9fafb;
  }
  .empty-cell {
    text-align: center;
    padding: 20px;
    color: #6b7280;
    font-style: italic;
  }
  .report-foot {
    margin-top: 12px;
    padding-top: 8px;
    border-top: 1px solid #e5e7eb;
    display: flex;
    justify-content: space-between;
    font-size: 9px;
    color: #6b7280;
  }
</style>
</head>
<body>
  <div class="report-head">
    <div>
      <div class="brand">Agri Cloud Infrastructure</div>
      <h1>${escapeHtml(title)}</h1>
      ${subtitle ? `<div class="subtitle">${escapeHtml(subtitle)}</div>` : ''}
    </div>
  </div>
  <div class="meta-strip">${metaHtml}</div>
  ${summaryHtml}
  <table>
    <thead><tr>${headerHtml}</tr></thead>
    <tbody>${bodyHtml}</tbody>
  </table>
  <div class="report-foot">
    <span>Agri Cloud — Exported Report</span>
    <span>Total Records: ${rows.length}</span>
  </div>
</body>
</html>`;

    const existing = document.getElementById('agri-pdf-print-frame');
    if (existing) existing.remove();

    const iframe = document.createElement('iframe');
    iframe.id = 'agri-pdf-print-frame';
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    iframe.style.visibility = 'hidden';
    document.body.appendChild(iframe);

    const frameWin = iframe.contentWindow;
    const frameDoc = iframe.contentDocument || frameWin.document;
    frameDoc.open();
    frameDoc.write(html);
    frameDoc.close();

    const prevTitle = document.title;
    document.title = filename;

    let cleaned = false;
    const cleanup = () => {
      if (cleaned) return;
      cleaned = true;
      document.title = prevTitle;
      setTimeout(() => iframe.remove(), 300);
    };

    if (frameWin) {
      frameWin.onafterprint = cleanup;
    }
    setTimeout(() => {
      try {
        frameWin.focus();
        frameWin.print();
      } catch (err) {
        cleanup();
        window.print();
      }
      setTimeout(cleanup, 60000);
    }, 100);
  };

  /**
   * Generate and immediately download a standalone multi-page A4 landscape PDF file
   * without external dependencies or opening a print dialog.
   */
  window.downloadPdfReport = function downloadPdfReport(options) {
    const {
      title = 'Agri Cloud Report',
      subtitle = '',
      filename = 'agricloud-report',
      meta = [],
      summary = [],
      columns = [],
      rows = [],
      emptyMessage = 'No records available.'
    } = options || {};

    const PAGE_W = 842;
    const PAGE_H = 595;
    const MARGIN = 36;
    const CONTENT_W = PAGE_W - MARGIN * 2;
    const generatedAt = new Date().toLocaleString('en-GB', { hour12: true }).replace(/\b(am|pm)\b/i, m => m.toUpperCase());

    const colCount = Math.max(columns.length, 1);
    const colW = CONTENT_W / colCount;
    const maxCharsPerCell = Math.max(8, Math.floor((colW - 10) / 4.7));
    const rowHeight = 18;

    const pagesStreams = [];
    let currentOps = [];
    let y = PAGE_H - MARGIN;

    function addText(font, size, x, py, text, rgb = '0.07 0.1 0.15') {
      currentOps.push(`BT /${font} ${size} Tf ${rgb} rg 1 0 0 1 ${x.toFixed(1)} ${py.toFixed(1)} Tm (${escapePdfText(text)}) Tj ET`);
    }

    function addRect(x, py, w, h, fillRgb, strokeRgb) {
      let op = '';
      if (fillRgb) op += `${fillRgb} rg `;
      if (strokeRgb) op += `${strokeRgb} RG `;
      op += `${x.toFixed(1)} ${py.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)} re `;
      op += fillRgb && strokeRgb ? 'B' : (fillRgb ? 'f' : 'S');
      currentOps.push(op);
    }

    function drawHeader(isFirstPage) {
      y = PAGE_H - MARGIN;
      addText('F2', 8.5, MARGIN, y, 'AGRI CLOUD INFRASTRUCTURE', '0.06 0.32 0.2');
      y -= 18;
      addText('F2', 16, MARGIN, y, fitText(title, 95), '0.04 0.12 0.09');
      if (subtitle) {
        y -= 14;
        addText('F1', 9.5, MARGIN, y, fitText(subtitle, 120), '0.3 0.35 0.4');
      }
      y -= 8;
      currentOps.push(`0.06 0.32 0.2 RG 1.4 w ${MARGIN} ${y.toFixed(1)} m ${(PAGE_W - MARGIN).toFixed(1)} ${y.toFixed(1)} l S`);
      y -= 14;

      if (isFirstPage) {
        const metaItems = [{ label: 'Generated', value: generatedAt }, ...meta];
        const metaLine = metaItems.map(m => `${m.label}: ${m.value}`).join('   |   ');
        addRect(MARGIN, y - 6, CONTENT_W, 18, '0.95 0.97 0.96', '0.84 0.9 0.86');
        addText('F1', 8.5, MARGIN + 8, y, fitText(metaLine, 145), '0.18 0.22 0.26');
        y -= 22;

        if (summary.length) {
          const boxGap = 8;
          const boxCount = Math.min(summary.length, 4);
          const boxW = (CONTENT_W - boxGap * (boxCount - 1)) / boxCount;
          summary.slice(0, 4).forEach((card, idx) => {
            const bx = MARGIN + idx * (boxW + boxGap);
            addRect(bx, y - 24, boxW, 30, '0.98 0.99 0.98', '0.84 0.9 0.86');
            addRect(bx, y + 4, boxW, 2.5, '0.1 0.53 0.33', null);
            addText('F2', 7.5, bx + 8, y - 5, fitText(String(card.label).toUpperCase(), 24), '0.32 0.38 0.42');
            addText('F2', 12, bx + 8, y - 19, fitText(card.value, 20), '0.04 0.12 0.09');
          });
          y -= 36;
        }
      }

      // Table column headers
      if (columns.length) {
        addRect(MARGIN, y - 14, CONTENT_W, 18, '0.06 0.32 0.2', '0.06 0.32 0.2');
        columns.forEach((col, i) => {
          addText('F2', 8, MARGIN + i * colW + 5, y - 8, fitText(String(col).toUpperCase(), maxCharsPerCell), '1 1 1');
        });
        y -= 16;
      }
    }

    drawHeader(true);

    const dataRows = rows.length ? rows : [[emptyMessage]];
    dataRows.forEach((row, rIdx) => {
      if (y - rowHeight < MARGIN + 18) {
        pagesStreams.push(currentOps);
        currentOps = [];
        drawHeader(false);
      }

      const bg = rIdx % 2 === 1 ? '0.97 0.98 0.98' : '1 1 1';
      addRect(MARGIN, y - rowHeight, CONTENT_W, rowHeight, bg, '0.9 0.92 0.94');
      if (rows.length === 0) {
        addText('F1', 8.5, MARGIN + 8, y - 12, fitText(emptyMessage, 120), '0.4 0.45 0.5');
      } else {
        columns.forEach((_, cIdx) => {
          addText('F1', 8, MARGIN + cIdx * colW + 5, y - 12, fitText(row[cIdx] ?? '', maxCharsPerCell), '0.12 0.16 0.22');
        });
      }
      y -= rowHeight;
    });

    pagesStreams.push(currentOps);

    // Add footers with page numbers
    const totalPages = pagesStreams.length;
    pagesStreams.forEach((ops, idx) => {
      ops.push(`0.85 0.87 0.9 RG 0.6 w ${MARGIN} ${(MARGIN + 10).toFixed(1)} m ${(PAGE_W - MARGIN).toFixed(1)} ${(MARGIN + 10).toFixed(1)} l S`);
      ops.push(`BT /F1 8 Tf 0.42 0.46 0.5 rg 1 0 0 1 ${MARGIN} ${MARGIN - 2} Tm (${escapePdfText(`Agri Cloud Export | Records: ${rows.length}`)}) Tj ET`);
      ops.push(`BT /F1 8 Tf 0.42 0.46 0.5 rg 1 0 0 1 ${(PAGE_W - MARGIN - 65).toFixed(1)} ${MARGIN - 2} Tm (${escapePdfText(`Page ${idx + 1} of ${totalPages}`)}) Tj ET`);
    });

    // Assemble PDF objects
    const objects = [];
    const addObj = body => {
      objects.push(body);
      return objects.length;
    };

    const catalogId = addObj(''); // placeholder 1
    const pagesId = addObj('');   // placeholder 2
    const fontRegularId = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');
    const fontBoldId = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>');

    const pageIds = [];
    pagesStreams.forEach(ops => {
      const stream = ops.join('\n');
      const contentId = addObj(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
      const pageId = addObj(
        `<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] ` +
        `/Resources << /Font << /F1 ${fontRegularId} 0 R /F2 ${fontBoldId} 0 R >> >> /Contents ${contentId} 0 R >>`
      );
      pageIds.push(pageId);
    });

    objects[catalogId - 1] = `<< /Type /Catalog /Pages ${pagesId} 0 R >>`;
    objects[pagesId - 1] = `<< /Type /Pages /Kids [${pageIds.map(id => `${id} 0 R`).join(' ')}] /Count ${pageIds.length} >>`;

    let pdf = '%PDF-1.4\n';
    const offsets = [0];
    objects.forEach((body, idx) => {
      offsets.push(pdf.length);
      pdf += `${idx + 1} 0 obj\n${body}\nendobj\n`;
    });

    const xrefStart = pdf.length;
    pdf += `xref\n0 ${objects.length + 1}\n`;
    pdf += '0000000000 65535 f \n';
    for (let i = 1; i <= objects.length; i++) {
      pdf += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
    }
    pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

    const bytes = new Uint8Array(pdf.length);
    for (let i = 0; i < pdf.length; i++) bytes[i] = pdf.charCodeAt(i) & 0xff;

    const blob = new Blob([bytes], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${filename}.pdf`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };
})();
