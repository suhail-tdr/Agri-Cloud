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

  /**
   * Render a clean, print-ready PDF report in a hidden iframe and open the browser print dialog.
   * @param {Object} options
   * @param {string} options.title
   * @param {string} [options.subtitle]
   * @param {string} [options.filename]
   * @param {Array<{label: string, value: string|number}>} [options.meta]
   * @param {Array<{label: string, value: string|number}>} [options.summary]
   * @param {string[]} options.columns
   * @param {Array<Array<string|number>>} options.rows
   * @param {string} [options.emptyMessage]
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
})();
