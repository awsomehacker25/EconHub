export async function askQuestion(question: string): Promise<string> {
  const resp = await fetch('https://econhub.onrender.com/econchat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ question }),
  });

  if (!resp.ok) {
    const txt = await resp.text();
    throw new Error(txt || resp.statusText);
  }

  const data = await resp.json();
  return data.answer;
}
