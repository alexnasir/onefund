const ReportsDataSource = require('../../data/datasource/ReportsDataSource');
const PDFDocument = require('pdfkit');
const XLSX = require('xlsx');
const { ValidationError } = require('../../../../core/exceptions/AppError');

class ExportReportUseCase {
  /**
   * @param {'pdf'|'excel'} format
   * @param {{ startDate, endDate }} filters
   * @param {import('http').ServerResponse} res  - Express response (streaming)
   */
  async execute(format, filters, res) {
    const rows = await ReportsDataSource.getSalesReport(filters);

    if (format === 'pdf') {
      return this._exportPdf(rows, res, filters);
    } else if (format === 'excel') {
      return this._exportExcel(rows, res, filters);
    } else {
      throw new ValidationError('Format must be pdf or excel');
    }
  }

  _exportPdf(rows, res, filters) {
    const doc = new PDFDocument({ margin: 40 });
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="sales-report-${Date.now()}.pdf"`);
    doc.pipe(res);

    // Header
    doc.fontSize(18).font('Helvetica-Bold').text('OneFund — Sales Report', { align: 'center' });
    doc.moveDown(0.5);
    doc.fontSize(10).font('Helvetica').fillColor('#666666')
      .text(`Generated: ${new Date().toLocaleString()}`, { align: 'center' });
    if (filters.startDate || filters.endDate) {
      doc.text(`Period: ${filters.startDate || 'All time'} → ${filters.endDate || 'Now'}`, { align: 'center' });
    }
    doc.moveDown(1);

    // Table header
    const cols = [40, 120, 250, 360, 440, 500];
    doc.font('Helvetica-Bold').fontSize(9).fillColor('#000000');
    doc.text('#',            cols[0], doc.y, { width: 30 });
    doc.text('Order #',      cols[1], doc.y - doc.currentLineHeight(), { width: 120 });
    doc.text('Customer',     cols[2], doc.y - doc.currentLineHeight(), { width: 100 });
    doc.text('Status',       cols[3], doc.y - doc.currentLineHeight(), { width: 80 });
    doc.text('Total (KES)',  cols[4], doc.y - doc.currentLineHeight(), { width: 80 });
    doc.moveDown(0.3);
    doc.moveTo(40, doc.y).lineTo(560, doc.y).stroke();
    doc.moveDown(0.3);

    // Rows
    doc.font('Helvetica').fontSize(8).fillColor('#333333');
    rows.forEach((r, i) => {
      const y = doc.y;
      doc.text(String(i + 1),              cols[0], y, { width: 30 });
      doc.text(r.order_number || '',        cols[1], y, { width: 120 });
      doc.text(r.customer_name || 'N/A',   cols[2], y, { width: 100 });
      doc.text(r.status,                   cols[3], y, { width: 80 });
      doc.text(parseFloat(r.total).toLocaleString(), cols[4], y, { width: 80 });
      doc.moveDown(0.5);
      if (doc.y > 720) doc.addPage();
    });

    doc.end();
  }

  _exportExcel(rows, res) {
    const data = rows.map((r, i) => ({
      '#': i + 1,
      'Order Number': r.order_number,
      'Customer': r.customer_name || 'N/A',
      'Status': r.status,
      'Total (KES)': parseFloat(r.total),
      'Date': new Date(r.created_at).toLocaleDateString(),
    }));

    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Sales Report');

    const buffer = XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' });
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', `attachment; filename="sales-report-${Date.now()}.xlsx"`);
    res.send(buffer);
  }
}

module.exports = new ExportReportUseCase();
