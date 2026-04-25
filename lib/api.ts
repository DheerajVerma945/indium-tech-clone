export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export async function submitForm(data: ContactFormData): Promise<void> {
  const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    body: JSON.stringify(data),
    headers: { 'Content-Type': 'application/json' },
  });
  if (!response.ok) {
    throw new Error('Failed to submit form');
  }
}
