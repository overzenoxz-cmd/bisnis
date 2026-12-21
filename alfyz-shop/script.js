// ALFYZ — konfigurasi sederhana
// Isi nomor WhatsApp admin dengan format internasional tanpa tanda +, contoh: 6281234567890.
const ADMIN_WHATSAPP = "628XXXXXXXXXX";

const products = {
  skin:   { name: "Skin Minecraft", price: 15000, hourly: false },
  server: { name: "Setup Server Minecraft", price: 35000, hourly: false },
  thumbnail: { name: "Thumbnail Unstable SMP", price: 25000, hourly: false },
  afk:    { name: "Joki AFK Roblox — All Map", price: 7000, hourly: true }
};

const modal = document.getElementById("orderModal");
const form = document.getElementById("orderForm");
const hoursField = document.getElementById("hoursField");
const hoursInput = document.getElementById("hours");
const totalEl = document.getElementById("orderTotal");
const paymentPanel = document.getElementById("paymentPanel");
let selectedProduct = "skin";
let currentOrderText = "";

const rupiah = value => new Intl.NumberFormat("id-ID", {
  style: "currency", currency: "IDR", maximumFractionDigits: 0
}).format(value);

function getTotal() {
  const product = products[selectedProduct];
  const hours = product.hourly ? Math.max(1, Number(hoursInput.value) || 1) : 1;
  return product.price * hours;
}

function updateTotal() {
  totalEl.textContent = rupiah(getTotal());
}

function openOrder(key) {
  selectedProduct = key;
  const product = products[key];
  document.getElementById("modalTitle").textContent = product.name;
  hoursField.style.display = product.hourly ? "block" : "none";
  hoursInput.value = "1";
  form.hidden = false;
  paymentPanel.hidden = true;
  updateTotal();
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.getElementById("customerName").focus();
}

document.querySelectorAll(".order-button").forEach(button => {
  button.addEventListener("click", () => openOrder(button.dataset.product));
});

document.getElementById("closeModal").addEventListener("click", closeModal);
modal.addEventListener("click", event => {
  if (event.target === modal) closeModal();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeModal();
});
function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}
hoursInput.addEventListener("input", updateTotal);

form.addEventListener("submit", event => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const product = products[selectedProduct];
  const name = document.getElementById("customerName").value.trim();
  const contact = document.getElementById("contact").value.trim();
  const detail = document.getElementById("productDetail").value.trim();
  const hours = product.hourly ? Math.max(1, Number(hoursInput.value) || 1) : null;
  const total = getTotal();

  currentOrderText = [
    "ORDER ALFYZ",
    `Nama: ${name}`,
    `Kontak: ${contact}`,
    `Produk: ${product.name}`,
    hours ? `Durasi: ${hours} jam` : null,
    `Detail: ${detail}`,
    `Total: ${rupiah(total)}`,
    "",
    "Saya sudah melakukan pembayaran. Berikut bukti pembayarannya:"
  ].filter(Boolean).join("\n");

  document.getElementById("paymentAmount").textContent = rupiah(total);
  form.hidden = true;
  paymentPanel.hidden = false;
  document.getElementById("copyStatus").textContent = "";
});

document.getElementById("copyOrder").addEventListener("click", async () => {
  const status = document.getElementById("copyStatus");
  try {
    await navigator.clipboard.writeText(currentOrderText);
    status.textContent = "Detail pesanan berhasil disalin.";
  } catch {
    status.textContent = "Clipboard tidak tersedia. Silakan salin detail secara manual.";
    window.prompt("Salin detail pesanan:", currentOrderText);
  }

  if (ADMIN_WHATSAPP && !ADMIN_WHATSAPP.includes("X")) {
    const waUrl = `https://wa.me/${ADMIN_WHATSAPP}?text=${encodeURIComponent(currentOrderText)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  }
});

document.getElementById("editOrder").addEventListener("click", () => {
  paymentPanel.hidden = true;
  form.hidden = false;
});

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));
