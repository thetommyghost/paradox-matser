import { useEffect, useMemo, useState } from "react";

export default function QuickBuyModal({ open, onClose, product, selectedColor = "" }) {

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ حط الـ access key تبعك هون
  const ACCESS_KEY = "d46246b8-5b68-4af0-bbb7-cc882a14f048";
  // ✅ حط ايميلك هون (بيكون وصوله من الداشبورد تبع Web3Forms)
  const YOUR_EMAIL = "mostafatomeh@gmail.com";

  useEffect(() => {
    if (!open) return;
    setName("");
    setPhone("");
    setNote("");
  }, [open]);

  useEffect(() => {
    const onEsc = (e) => e.key === "Escape" && onClose?.();
    document.addEventListener("keydown", onEsc);
    return () => document.removeEventListener("keydown", onEsc);
  }, [onClose]);

  const message = useMemo(() => {
    if (!product) return "";
    const lines = [
      "🛒 New Order",
      `Product: ${product.name || product.title || "N/A"}`,
      product.price ? `Price: ${product.price} ILS` : null,
      selectedColor ? `Color: ${selectedColor}` : null,
      product.slug ? `Slug: ${product.slug}` : null,
      "",
      `Name: ${name || "-"}`,
      `Phone: ${phone || "-"}`,
      note ? `Note: ${note}` : null,
    ].filter(Boolean);
  
    return lines.join("\n");
  }, [product, name, phone, note, selectedColor]);
  

  if (!open || !product) return null;

  const send = async (e) => {
    e.preventDefault();
    if (!name.trim()) return alert("اكتب اسمك");
    if (!phone.trim()) return alert("اكتب رقم تلفونك");
    if (!ACCESS_KEY || ACCESS_KEY === "PUT_YOUR_ACCESS_KEY_HERE") {
      return alert("حط Access Key تبع Web3Forms أول");
    }

    setLoading(true);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `New Order - ${product.name || product.title || "Product"}`,
          from_name: name,
          phone,
          to_email: YOUR_EMAIL,
          message,
          product: product.name || product.title || "",
          price: product.price ?? "",
          slug: product.slug ?? "",
          note,
        }),
      });

      const data = await res.json();

      if (data.success) {
        alert("✅ تم إرسال الطلب على الإيميل");
        onClose?.();
      } else {
        console.error(data);
        alert("صار خطأ بالإرسال. تأكد من الـ Access Key");
      }
    } catch (err) {
      console.error(err);
      alert("فشل الإرسال. تأكد من النت.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center">
      <button
        onClick={onClose}
        className="absolute inset-0 bg-black/50"
        aria-label="Close"
      />

      <div className="relative w-[92%] max-w-lg rounded-2xl bg-white text-black shadow-xl border border-gray-200">
        <div className="flex items-start justify-between p-5 border-b border-gray-200">
          <div>
            <h2 className="text-xl font-extrabold">Order Now</h2>
            <p className="text-sm text-gray-600 mt-1">
              {product.name || product.title}{" "}
              {product.price ? `• ${product.price} ILS` : ""}
            </p>
          </div>

          <button
            onClick={onClose}
            className="h-10 w-10 rounded-xl border border-gray-200 hover:bg-gray-50 transition"
          >
            ✕
          </button>
        </div>

        <form onSubmit={send} className="p-5 space-y-4">
          <div>
            <label className="text-sm font-bold">Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-black transition"
              placeholder="Your name"
            />
          </div>

          <div>
            <label className="text-sm font-bold">Phone</label>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-black transition"
              placeholder="05xxxxxxx"
            />
          </div>

          <div>
            <label className="text-sm font-bold">Note (optional)</label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="mt-2 w-full min-h-[90px] rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-black transition"
              placeholder="Any notes..."
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-black text-white py-3 font-bold hover:bg-gray-800 transition disabled:opacity-60"
          >
            {loading ? "Sending..." : "Order Now"}
          </button>
        </form>
      </div>
    </div>
  );
}
