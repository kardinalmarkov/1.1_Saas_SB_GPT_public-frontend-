const axios = require('axios');

async function sendPackageEmail({ to, fullName, documents }) {
  const url = process.env.MAILBRIDGE_URL || 'https://mailbridge.finuprav.kz/send-html';
  const key = process.env.MAILBRIDGE_API_KEY || 'bubble_key_000777';

  const links = documents
    .map((d) => `<li><a href="${process.env.BACKEND_PUBLIC_URL || 'http://localhost:4000'}${d.path}">${d.type.toUpperCase()}</a></li>`)
    .join('');

  const body = `
    <html>
      <h2>SAMO — пакет документов готов</h2>
      <p>Здравствуйте, ${fullName}!</p>
      <p>Ваш пакет документов по банкротству сформирован.</p>
      <ul>${links}</ul>
    </html>
  `;

  await axios.post(
    url,
    {
      to,
      subject: 'Ваш пакет документов',
      body
    },
    {
      headers: {
        'Content-Type': 'application/json',
        'X-API-Key': key
      },
      timeout: 10000
    }
  );
}

module.exports = { sendPackageEmail };
