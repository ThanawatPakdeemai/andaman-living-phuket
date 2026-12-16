"use server";

export async function submitContact(data: FormData) {
  const field = (name: string) => String(data.get(name) ?? "").trim();
  const request_id = field("requestId");
  const email = field("email");
  const subject = [field("topic"), field("title")].filter(Boolean).join(" • ");
  const body = field("description");
  if (!/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(request_id) ||
      !/^\S+@\S+\.\S+$/.test(email) || email.length > 254 ||
      !field("title") || subject.length > 180 || !body || body.length > 1500) {
    return { ok: false as const, error: "กรุณาตรวจสอบอีเมล หัวข้อ และรายละเอียด" };
  }
  const key = process.env.PHUKET_WEB_CONTACT_KEY;
  if (key) {
    const response = await fetch("https://puxoynvcuuzqcuuhbolq.supabase.co/functions/v1/web-contact", {
      method: "POST", cache: "no-store", redirect: "error", signal: AbortSignal.timeout(10000),
      headers: { "Content-Type": "application/json", "x-contact-key": key },
      body: JSON.stringify({ request_id, email, subject, body }),
    }).catch(() => null);
    if (response?.ok && (await response.json()).id === request_id) return { ok: true as const, id: request_id };
    if (response?.status === 429) return { ok: false as const, error: "ส่งคำขอหลายครั้งแล้ว กรุณาติดต่อทาง LINE หรือลองอีกครั้งภายหลัง" };
  }
  return { ok: false as const, error: "ยังยืนยันการรับคำขอไม่ได้ กรุณาลองอีกครั้งหรือติดต่อทาง LINE" };
}
