const fs = require('fs');
const OpenAI = require('openai');
const axios = require('axios');

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY || 'no-key' });

function fallbackAnalysis(payload) {
  return {
    fullName: payload.fullName,
    iin: payload.iin,
    creditors: [
      { name: 'Kaspi Bank', debtAmount: 420000, overdueMonths: 14 },
      { name: 'Halyk Bank', debtAmount: 180000, overdueMonths: 12 }
    ],
    totalDebt: 600000,
    hasProperty: false,
    maxOverdueMonths: 14,
    notes: 'Fallback analysis used because AI API key is missing or request failed.'
  };
}

async function analyzeWithOpenAI(prompt) {
  const model = process.env.OPENAI_MODEL || 'gpt-4o-mini';
  const response = await openai.chat.completions.create({
    model,
    temperature: 0,
    response_format: { type: 'json_object' },
    messages: [
      {
        role: 'system',
        content:
          'Ты анализируешь документы по банкротству. Возвращай только JSON с полями: fullName, iin, creditors (массив объектов name, debtAmount, overdueMonths), totalDebt, hasProperty, maxOverdueMonths.'
      },
      { role: 'user', content: prompt }
    ]
  });

  return JSON.parse(response.choices[0].message.content);
}

async function analyzeWithDeepSeek(prompt) {
  const apiKey = process.env.DEEPSEEK_API_KEY;
  const baseUrl = process.env.DEEPSEEK_BASE_URL || 'https://api.deepseek.com';
  const response = await axios.post(
    `${baseUrl}/chat/completions`,
    {
      model: 'deepseek-chat',
      temperature: 0,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: 'Return JSON only for bankruptcy analysis.' },
        { role: 'user', content: prompt }
      ]
    },
    {
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      }
    }
  );

  return JSON.parse(response.data.choices[0].message.content);
}

async function analyzeDocuments(payload, files) {
  const provider = (process.env.AI_PROVIDER || 'openai').toLowerCase();
  const rawDoc = files.map((file) => `${file.originalname}: ${fs.statSync(file.path).size} bytes`).join('\n');
  const prompt = `Клиент: ${payload.fullName}, ИИН: ${payload.iin}.\nДокументы:\n${rawDoc}\nВерни структуру долгов и просрочки.`;

  try {
    if (provider === 'deepseek' && process.env.DEEPSEEK_API_KEY) {
      return await analyzeWithDeepSeek(prompt);
    }
    if (process.env.OPENAI_API_KEY) {
      return await analyzeWithOpenAI(prompt);
    }
  } catch (error) {
    return {
      ...fallbackAnalysis(payload),
      notes: `AI error: ${error.message}`
    };
  }

  return fallbackAnalysis(payload);
}

module.exports = { analyzeDocuments };
