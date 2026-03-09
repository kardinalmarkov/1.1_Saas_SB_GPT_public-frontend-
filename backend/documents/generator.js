const fs = require('fs');
const path = require('path');
const PDFDocument = require('pdfkit');
const { Document, Packer, Paragraph, HeadingLevel } = require('docx');

function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function textBlock({ client, analysis, eligibility }) {
  const creditors = (analysis.creditors || [])
    .map((c, i) => `${i + 1}. ${c.name} — ${c.debtAmount} ₸, просрочка ${c.overdueMonths} мес.`)
    .join('\n');

  return `SAMO — пакет документов\n\nКлиент: ${client.fullName}\nИИН: ${client.iin}\nEmail: ${client.email}\nТелефон: ${client.phone}\n\nСписок кредиторов:\n${creditors}\n\nИтоговый долг: ${analysis.totalDebt} ₸\nНаличие имущества: ${analysis.hasProperty ? 'Да' : 'Нет'}\nМаксимальная просрочка: ${analysis.maxOverdueMonths} мес.\n\nРезультат проверки: ${eligibility.eligible ? 'Подходит' : 'Не подходит'}\nКомментарий: ${eligibility.reason}`;
}

async function generateDocx(filePath, payload) {
  const doc = new Document({
    sections: [
      {
        properties: {},
        children: [
          new Paragraph({ text: 'Заявление о банкротстве', heading: HeadingLevel.HEADING_1 }),
          ...textBlock(payload).split('\n').map((line) => new Paragraph(line))
        ]
      }
    ]
  });

  const buffer = await Packer.toBuffer(doc);
  fs.writeFileSync(filePath, buffer);
}

function generatePdf(filePath, payload) {
  const doc = new PDFDocument({ margin: 40 });
  doc.pipe(fs.createWriteStream(filePath));
  doc.fontSize(18).text('SAMO — Пакет банкротства', { underline: true });
  doc.moveDown();
  doc.fontSize(11).text(textBlock(payload));
  doc.end();
}

async function generateDocuments(clientId, payload) {
  const outDir = path.join(__dirname, '..', 'uploads', clientId, 'generated');
  ensureDir(outDir);

  const pdfPath = path.join(outDir, 'bankruptcy_package.pdf');
  const docxPath = path.join(outDir, 'bankruptcy_application.docx');

  generatePdf(pdfPath, payload);
  await generateDocx(docxPath, payload);

  return [
    { type: 'pdf', path: `/uploads/${clientId}/generated/bankruptcy_package.pdf` },
    { type: 'docx', path: `/uploads/${clientId}/generated/bankruptcy_application.docx` }
  ];
}

module.exports = { generateDocuments };
