const API_BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:4000';

export async function submitClientApplication(formData) {
  const response = await fetch(`${API_BASE}/api/clients/submit`, {
    method: 'POST',
    body: formData
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || 'Ошибка отправки анкеты');
  }

  return response.json();
}

export async function getClients() {
  const response = await fetch(`${API_BASE}/api/clients`);

  if (!response.ok) {
    throw new Error('Ошибка загрузки клиентов');
  }

  return response.json();
}

export function fileUrl(path) {
  return `${API_BASE}${path}`;
}
