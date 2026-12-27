import type { PaymentMethodId, ShippingMethodId } from "@/lib/types";

/* Every figure in this file is invented for the demonstration. */

export type PromoCode = { code: string; label: string; minimum: number } & (
  | { type: "percent"; value: number }
  | { type: "amount"; value: number }
  | { type: "shipping" }
);

export const PROMO_CODES: PromoCode[] = [
  { code: "ATELIER10", label: "10% off your order", type: "percent", value: 10, minimum: 0 },
  {
    code: "NUMERO8",
    label: "Rp 800.000 off orders over Rp 8.000.000",
    type: "amount",
    value: 800_000,
    minimum: 8_000_000,
  },
  { code: "FREESHIP", label: "Complimentary delivery", type: "shipping", minimum: 0 },
];

export interface ShippingMethod {
  id: ShippingMethodId;
  name: string;
  description: string;
  estimate: Record<"jabodetabek" | "java" | "outer", string | null>;
  fee: Record<"jabodetabek" | "java" | "outer", number>;
}

export const SHIPPING_METHODS: ShippingMethod[] = [
  {
    id: "regular",
    name: "Regular Delivery",
    description: "Tracked and insured",
    estimate: { jabodetabek: "2 to 3 days", java: "3 to 4 days", outer: "4 to 7 days" },
    fee: { jabodetabek: 25_000, java: 38_000, outer: 72_000 },
  },
  {
    id: "express",
    name: "Express Delivery",
    description: "Priority handling, signature on arrival",
    estimate: { jabodetabek: "Next day", java: "1 to 2 days", outer: "2 to 3 days" },
    fee: { jabodetabek: 55_000, java: 85_000, outer: 145_000 },
  },
  {
    id: "same-day",
    name: "Same-Day Delivery",
    description: "By courier within Jabodetabek, ordered before 13.00 WIB",
    estimate: { jabodetabek: "Today, before 21.00", java: null, outer: null },
    fee: { jabodetabek: 95_000, java: 0, outer: 0 },
  },
];

export interface PaymentMethod {
  id: PaymentMethodId;
  name: string;
  description: string;
  steps: string[];
}

export const PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: "qris",
    name: "QRIS",
    description: "Scan with a banking or wallet app",
    steps: [
      "In a live store, a QRIS code would appear here.",
      "You would scan it with any Indonesian banking or wallet app and approve the amount.",
      "This demo shows an ornament instead. It holds no data and cannot be scanned.",
    ],
  },
  {
    id: "virtual-account",
    name: "Bank Transfer / Virtual Account",
    description: "Pay from ATM, mobile or internet banking",
    steps: [
      "In a live store, you would receive a virtual account number for your bank.",
      "You would transfer the exact amount, and the payment would be matched automatically.",
      "This demo issues no account number. Please do not transfer money to anyone.",
    ],
  },
  {
    id: "e-wallet",
    name: "E-Wallet",
    description: "Approve in your wallet app",
    steps: [
      "In a live store, a payment request would arrive in your wallet app.",
      "You would open the notification and approve it with your PIN.",
      "This demo contacts no wallet provider, and you will never be asked for a PIN.",
    ],
  },
  {
    id: "cod",
    name: "Cash on Delivery",
    description: "Pay the courier when your order arrives",
    steps: [
      "In a live store, you would pay the courier in cash at your door.",
      "Nothing would be due today.",
      "This demo sends no courier and ships no parcel.",
    ],
  },
];

const JABODETABEK_CITIES = [
  "Jakarta Pusat",
  "Jakarta Selatan",
  "Jakarta Barat",
  "Jakarta Timur",
  "Jakarta Utara",
  "Kota Bogor",
  "Kabupaten Bogor",
  "Kota Depok",
  "Kota Bekasi",
  "Kabupaten Bekasi",
  "Kota Tangerang",
  "Kota Tangerang Selatan",
  "Kabupaten Tangerang",
];

const JAVA = [
  "DKI Jakarta",
  "Jawa Barat",
  "Jawa Tengah",
  "DI Yogyakarta",
  "Jawa Timur",
  "Banten",
];

export type Zone = "jabodetabek" | "java" | "outer";

/** The delivery zone, or null until the address is specific enough to say. */
export function zoneFor(province: string, city: string): Zone | null {
  if (!province) return null;
  if (province === "DKI Jakarta") return "jabodetabek";
  const normalized = city.trim().toLowerCase();
  if (JABODETABEK_CITIES.some((c) => c.toLowerCase() === normalized)) return "jabodetabek";
  return JAVA.includes(province) ? "java" : "outer";
}

/** Indonesia's 38 provinces, each with its principal cities and regencies. */
export const PROVINCES: Record<string, string[]> = {
  Aceh: ["Kota Banda Aceh", "Kota Langsa", "Kota Lhokseumawe", "Kota Sabang", "Kabupaten Aceh Besar"],
  Bali: ["Kota Denpasar", "Kabupaten Badung", "Kabupaten Gianyar", "Kabupaten Tabanan", "Kabupaten Buleleng", "Kabupaten Karangasem"],
  Banten: ["Kota Tangerang", "Kota Tangerang Selatan", "Kabupaten Tangerang", "Kota Serang", "Kota Cilegon", "Kabupaten Lebak"],
  Bengkulu: ["Kota Bengkulu", "Kabupaten Rejang Lebong", "Kabupaten Mukomuko"],
  "DI Yogyakarta": ["Kota Yogyakarta", "Kabupaten Sleman", "Kabupaten Bantul", "Kabupaten Kulon Progo", "Kabupaten Gunungkidul"],
  "DKI Jakarta": ["Jakarta Pusat", "Jakarta Selatan", "Jakarta Barat", "Jakarta Timur", "Jakarta Utara", "Kabupaten Kepulauan Seribu"],
  Gorontalo: ["Kota Gorontalo", "Kabupaten Gorontalo", "Kabupaten Bone Bolango"],
  Jambi: ["Kota Jambi", "Kota Sungai Penuh", "Kabupaten Muaro Jambi"],
  "Jawa Barat": ["Kota Bandung", "Kabupaten Bandung", "Kota Bogor", "Kabupaten Bogor", "Kota Depok", "Kota Bekasi", "Kabupaten Bekasi", "Kota Cimahi", "Kota Cirebon", "Kota Sukabumi", "Kota Tasikmalaya", "Kabupaten Karawang", "Kabupaten Garut"],
  "Jawa Tengah": ["Kota Semarang", "Kota Surakarta", "Kota Magelang", "Kota Salatiga", "Kota Pekalongan", "Kota Tegal", "Kabupaten Banyumas", "Kabupaten Kudus", "Kabupaten Jepara"],
  "Jawa Timur": ["Kota Surabaya", "Kota Malang", "Kota Batu", "Kota Kediri", "Kota Madiun", "Kabupaten Sidoarjo", "Kabupaten Gresik", "Kabupaten Banyuwangi", "Kabupaten Jember"],
  "Kalimantan Barat": ["Kota Pontianak", "Kota Singkawang", "Kabupaten Kubu Raya"],
  "Kalimantan Selatan": ["Kota Banjarmasin", "Kota Banjarbaru", "Kabupaten Banjar"],
  "Kalimantan Tengah": ["Kota Palangka Raya", "Kabupaten Kotawaringin Barat", "Kabupaten Kotawaringin Timur"],
  "Kalimantan Timur": ["Kota Samarinda", "Kota Balikpapan", "Kota Bontang", "Kabupaten Kutai Kartanegara"],
  "Kalimantan Utara": ["Kota Tarakan", "Kabupaten Bulungan", "Kabupaten Nunukan"],
  "Kepulauan Bangka Belitung": ["Kota Pangkalpinang", "Kabupaten Bangka", "Kabupaten Belitung"],
  "Kepulauan Riau": ["Kota Batam", "Kota Tanjungpinang", "Kabupaten Bintan"],
  Lampung: ["Kota Bandar Lampung", "Kota Metro", "Kabupaten Lampung Selatan"],
  Maluku: ["Kota Ambon", "Kota Tual", "Kabupaten Maluku Tengah"],
  "Maluku Utara": ["Kota Ternate", "Kota Tidore Kepulauan", "Kabupaten Halmahera Utara"],
  "Nusa Tenggara Barat": ["Kota Mataram", "Kota Bima", "Kabupaten Lombok Barat", "Kabupaten Lombok Tengah", "Kabupaten Sumbawa"],
  "Nusa Tenggara Timur": ["Kota Kupang", "Kabupaten Manggarai Barat", "Kabupaten Ende", "Kabupaten Sumba Timur"],
  Papua: ["Kota Jayapura", "Kabupaten Jayapura", "Kabupaten Biak Numfor"],
  "Papua Barat": ["Kabupaten Manokwari", "Kabupaten Fakfak"],
  "Papua Barat Daya": ["Kota Sorong", "Kabupaten Sorong", "Kabupaten Raja Ampat"],
  "Papua Pegunungan": ["Kabupaten Jayawijaya", "Kabupaten Tolikara"],
  "Papua Selatan": ["Kabupaten Merauke", "Kabupaten Boven Digoel"],
  "Papua Tengah": ["Kabupaten Nabire", "Kabupaten Mimika"],
  Riau: ["Kota Pekanbaru", "Kota Dumai", "Kabupaten Kampar"],
  "Sulawesi Barat": ["Kabupaten Mamuju", "Kabupaten Majene", "Kabupaten Polewali Mandar"],
  "Sulawesi Selatan": ["Kota Makassar", "Kota Parepare", "Kota Palopo", "Kabupaten Gowa", "Kabupaten Tana Toraja"],
  "Sulawesi Tengah": ["Kota Palu", "Kabupaten Banggai", "Kabupaten Poso"],
  "Sulawesi Tenggara": ["Kota Kendari", "Kota Baubau", "Kabupaten Wakatobi"],
  "Sulawesi Utara": ["Kota Manado", "Kota Bitung", "Kota Tomohon", "Kabupaten Minahasa"],
  "Sumatera Barat": ["Kota Padang", "Kota Bukittinggi", "Kota Payakumbuh", "Kabupaten Agam"],
  "Sumatera Selatan": ["Kota Palembang", "Kota Prabumulih", "Kota Lubuklinggau"],
  "Sumatera Utara": ["Kota Medan", "Kota Binjai", "Kota Pematangsiantar", "Kabupaten Deli Serdang", "Kabupaten Toba"],
};
