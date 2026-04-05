export const API_BASE = "http://localhost:8000";

export async function submitLead(data: {
  name: string;
  email: string;
  company: string;
  phone: string;
  message: string;
  source: string;
}) {
  const res = await fetch(`${API_BASE}/submit-lead`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to submit");
  return res.json();
}

export async function sendChatMessage(question: string) {
  const res = await fetch(`${API_BASE}/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question }),
  });
  if (!res.ok) throw new Error("Failed to send message");
  return res.json();
}
