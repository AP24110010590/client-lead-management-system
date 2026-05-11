const ExcelJS = require('exceljs');
const PDFDocument = require('pdfkit');
const Lead = require('../models/Lead');

exports.exportExcel = async (req, res) => {
  try {
    const leads = await Lead.find().sort({ createdAt: -1 });

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Leads');

    worksheet.columns = [
      { header: 'Tracking ID', key: 'trackingId', width: 15 },
      { header: 'Name', key: 'name', width: 25 },
      { header: 'Email', key: 'email', width: 30 },
      { header: 'Phone', key: 'phone', width: 15 },
      { header: 'Company', key: 'company', width: 25 },
      { header: 'Source', key: 'source', width: 15 },
      { header: 'Status', key: 'status', width: 15 },
      { header: 'Created At', key: 'createdAt', width: 20 },
    ];

    leads.forEach(lead => {
      worksheet.addRow({
        trackingId: lead.trackingId,
        name: lead.name,
        email: lead.email,
        phone: lead.phone || '',
        company: lead.company || '',
        source: lead.source,
        status: lead.status,
        createdAt: new Date(lead.createdAt).toLocaleDateString()
      });
    });

    res.setHeader(
      'Content-Type',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    );
    res.setHeader(
      'Content-Disposition',
      'attachment; filename=' + 'leads_export.xlsx'
    );

    await workbook.xlsx.write(res);
    res.end();
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.exportPDF = async (req, res) => {
  try {
    const leads = await Lead.find().sort({ createdAt: -1 });

    const doc = new PDFDocument({ margin: 30, size: 'A4' });

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename=leads_export.pdf');

    doc.pipe(res);

    doc.fontSize(20).text('Leads Export', { align: 'center' });
    doc.moveDown();

    leads.forEach((lead, i) => {
      doc.fontSize(12).text(`${i + 1}. ${lead.name} (${lead.trackingId})`);
      doc.fontSize(10).text(`Email: ${lead.email} | Status: ${lead.status}`);
      doc.moveDown(0.5);
    });

    doc.end();
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
