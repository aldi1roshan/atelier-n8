import { PROMO_CODES, SHIPPING_METHODS, zoneFor } from "@/data/commerce";
import { PRODUCTS } from "@/data/products";
import type { Message, Subscriber } from "@/lib/inbox";
import type { Order, OrderItem, OrderStatus, PaymentMethodId, ShippingMethodId } from "@/lib/types";

/*
 * The house's trading history. Nothing here is a real sale or a real person.
 *
 * Each calendar day is generated from its own date, so the same day always holds the same
 * orders, "the last 30 days" is never empty, and nothing has to be written to storage.
 */

export interface StatusEvent {
  status: OrderStatus;
  at: string;
  by: string;
}
export type HistoricOrder = Order & { history: StatusEvent[] };

const HOUR = 3_600_000;
const DAY = 24 * HOUR;
/** Enough for a 90-day view and the 90 days it is compared with. */
export const HISTORY_DAYS = 181;

type Person = [name: string, province: string, city: string, district: string, postal: string, street: string];

const PEOPLE: Person[] = [
  ["Alya Kusumadewi", "DKI Jakarta", "Jakarta Selatan", "Kebayoran Baru", "12190", "Jl. Senopati 41"],
  ["Dimas Ardianto", "DKI Jakarta", "Jakarta Pusat", "Menteng", "10310", "Jl. Cikini Raya 18"],
  ["Clarissa Wijaya", "Jawa Timur", "Kota Surabaya", "Gubeng", "60281", "Jl. Raya Gubeng 52"],
  ["Putu Maharani", "Bali", "Kabupaten Badung", "Kuta Utara", "80361", "Jl. Raya Canggu 77"],
  ["Reza Firmansyah", "Jawa Barat", "Kota Bandung", "Coblong", "40132", "Jl. Ir. H. Juanda 96"],
  ["Michelle Tanjung", "Sumatera Utara", "Kota Medan", "Medan Baru", "20154", "Jl. Setia Budi 23"],
  ["Kirana Anindya", "DKI Jakarta", "Jakarta Selatan", "Cilandak", "12430", "Jl. Cipete Raya 9"],
  ["Farhan Hidayat", "Banten", "Kota Tangerang Selatan", "Serpong", "15310", "Jl. Pahlawan Seribu 30"],
  ["Stella Gunawan", "DKI Jakarta", "Jakarta Utara", "Kelapa Gading", "14240", "Jl. Boulevard Raya 14"],
  ["Raden Wicaksono", "DI Yogyakarta", "Kota Yogyakarta", "Gondokusuman", "55223", "Jl. Cik Di Tiro 11"],
  ["Nabila Zahra", "Sulawesi Selatan", "Kota Makassar", "Panakkukang", "90231", "Jl. Boulevard 62"],
  ["Jonathan Halim", "DKI Jakarta", "Jakarta Barat", "Kebon Jeruk", "11530", "Jl. Panjang 105"],
  ["Ratih Kumala", "Jawa Tengah", "Kota Semarang", "Candisari", "50252", "Jl. Sultan Agung 37"],
  ["Gita Permatasari", "Jawa Barat", "Kota Bogor", "Bogor Tengah", "16122", "Jl. Pajajaran 48"],
  ["Arman Siregar", "Riau", "Kota Pekanbaru", "Sukajadi", "28121", "Jl. Jenderal Sudirman 210"],
  ["Vania Lesmana", "DKI Jakarta", "Jakarta Selatan", "Pesanggrahan", "12270", "Jl. Bintaro Permai 6"],
  ["Ida Ayu Saraswati", "Bali", "Kota Denpasar", "Denpasar Selatan", "80228", "Jl. Danau Tamblingan 19"],
  ["Yusuf Ramadhan", "Kalimantan Timur", "Kota Balikpapan", "Balikpapan Kota", "76112", "Jl. Ahmad Yani 84"],
  ["Felicia Hartono", "Jawa Timur", "Kota Malang", "Klojen", "65111", "Jl. Ijen 27"],
  ["Bagas Nugroho", "Jawa Barat", "Kota Depok", "Beji", "16421", "Jl. Margonda Raya 133"],
  ["Tiara Maheswari", "DKI Jakarta", "Jakarta Selatan", "Setiabudi", "12920", "Jl. Setiabudi Tengah 15"],
  ["Christian Lim", "Kepulauan Riau", "Kota Batam", "Lubuk Baja", "29432", "Jl. Imam Bonjol 8"],
  ["Salsabila Putri", "Sumatera Barat", "Kota Padang", "Padang Barat", "25117", "Jl. Diponegoro 12"],
  ["Andra Wirawan", "DKI Jakarta", "Jakarta Timur", "Rawamangun", "13220", "Jl. Pemuda 71"],
  ["Laras Ayuningtyas", "DI Yogyakarta", "Kabupaten Sleman", "Depok", "55281", "Jl. Kaliurang 55"],
  ["Kevin Susanto", "Banten", "Kota Tangerang", "Karawaci", "15115", "Jl. Imam Bonjol 40"],
  ["Meutia Rahman", "Aceh", "Kota Banda Aceh", "Baiturrahman", "23241", "Jl. Teuku Umar 17"],
  ["Shinta Paramita", "Jawa Tengah", "Kota Surakarta", "Laweyan", "57141", "Jl. Slamet Riyadi 260"],
  ["Daniel Manuputty", "Maluku", "Kota Ambon", "Sirimau", "97124", "Jl. Pattimura 3"],
  ["Intan Cahyani", "Sumatera Selatan", "Kota Palembang", "Ilir Timur", "30114", "Jl. Veteran 66"],
  ["Teguh Prasetyo", "Jawa Barat", "Kota Bekasi", "Bekasi Selatan", "17141", "Jl. Pekayon Raya 29"],
  ["Maya Soerjadi", "DKI Jakarta", "Jakarta Pusat", "Tanah Abang", "10220", "Jl. Pejompongan 44"],
];

const FIRST = ["Adinda", "Bayu", "Citra", "Dewi", "Eka", "Fitri", "Galih", "Hana", "Indra", "Jessica", "Karina", "Lukman", "Mega", "Nadya", "Okta", "Priska", "Rani", "Satria", "Tasya", "Vincent", "Wulan", "Yoga", "Zahra", "Amelia"];
const LAST = ["Pradana", "Lestari", "Setiawan", "Handoko", "Maulana", "Safitri", "Hakim", "Kurniawan", "Anggraini", "Salim", "Utami", "Nasution", "Wibowo"];

/** Clients who come by once or twice. They borrow a city from the regulars above. */
const VISITORS: Person[] = Array.from({ length: FIRST.length * LAST.length }, (_, i) => {
  const [, province, city, district, postal, street] = PEOPLE[(i * 7) % PEOPLE.length];
  const name = `${FIRST[i % FIRST.length]} ${LAST[i % LAST.length]}`;
  return [name, province, city, district, postal, street.replace(/\d+$/, String(1 + ((i * 13) % 180)))];
}).filter((person, i, all) => all.findIndex((p) => p[0] === person[0]) === i) as Person[];
const CLIENTS = [...PEOPLE, ...VISITORS];

const WAREHOUSE = "Rangga Putra";
const STORE = "Online store";
const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

/** mulberry32: a small, repeatable random sequence. */
function sequence(seed: number) {
  let a = Math.imul(seed, 2654435761) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function weighted<T>(random: () => number, entries: [T, number][]): T {
  let roll = random() * entries.reduce((sum, [, w]) => sum + w, 0);
  for (const [value, weight] of entries) {
    roll -= weight;
    if (roll < 0) return value;
  }
  return entries[0][0];
}

const PAYMENTS: [PaymentMethodId, number][] = [
  ["virtual-account", 41],
  ["qris", 33],
  ["e-wallet", 19],
  ["cod", 7],
];

/** Popular pieces sell more, and expensive ones sell less. */
const DEMAND = PRODUCTS.filter((p) => p.stock > 0 || p.popularity > 0).map(
  (p): [(typeof PRODUCTS)[number], number] => [
    p,
    Math.pow(p.popularity / 50, 3) * Math.sqrt(6_000_000 / p.price),
  ],
);

const emailOf = (name: string) =>
  `${name.toLowerCase().replace(/[^a-z ]/g, "").trim().replace(/\s+/g, ".")}@example.com`;

function ordersOn(midnight: Date): HistoricOrder[] {
  const dayNumber = Math.floor((midnight.getTime() - midnight.getTimezoneOffset() * 60_000) / DAY);
  const random = sequence(dayNumber);
  const weekday = midnight.getDay();
  const season = 1 + 0.28 * Math.sin((dayNumber / 365) * Math.PI * 2 + 0.6) + 0.14 * Math.sin(dayNumber / 9);
  const pace = (weekday === 0 || weekday === 6 ? 4.4 : 3) * season;
  const count = Math.max(1, Math.round(pace + (random() - 0.5) * 3));
  const stamp = [midnight.getFullYear() % 100, midnight.getMonth() + 1, midnight.getDate()]
    .map((n) => String(n).padStart(2, "0"))
    .join("");

  return Array.from({ length: count }, (): HistoricOrder => {
    const placed = midnight.getTime() + (8 + random() * 14.5) * HOUR;
    // About a third of the orders come from the regulars.
    const personIndex =
      random() < 0.36
        ? Math.floor(Math.pow(random(), 1.5) * PEOPLE.length)
        : PEOPLE.length + Math.floor(random() * VISITORS.length);
    const [fullName, province, city, district, postalCode, street] = CLIENTS[personIndex];
    const zone = zoneFor(province, city) ?? "outer";

    const items: OrderItem[] = [];
    const lines = weighted(random, [[1, 72], [2, 22], [3, 6]]);
    for (let i = 0; i < lines; i++) {
      const product = weighted(random, DEMAND);
      if (items.some((item) => item.productId === product.id)) continue;
      const color = product.colors[Math.floor(random() * product.colors.length)]?.name ?? "";
      const size = product.sizes?.[Math.floor(random() * product.sizes.length)] ?? null;
      items.push({
        key: [product.id, color, size ?? "one-size"].join("|"),
        productId: product.id,
        name: product.name,
        unitPrice: product.price,
        color,
        size,
        quantity: product.price < 4_500_000 && random() < 0.14 ? 2 : 1,
      });
    }

    const subtotal = items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);
    const promo =
      random() < 0.2
        ? PROMO_CODES.find((p, i) => subtotal >= p.minimum && random() < [0.5, 0.7, 1][i])
        : undefined;
    const discount =
      promo?.type === "percent"
        ? Math.round((subtotal * promo.value) / 100)
        : promo?.type === "amount"
          ? promo.value
          : 0;
    const shippingMethod: ShippingMethodId = weighted(random, [
      ["regular", 58],
      ["express", 32],
      ["same-day", zone === "jabodetabek" ? 22 : 0],
    ]);
    const shipping =
      promo?.type === "shipping"
        ? 0
        : (SHIPPING_METHODS.find((s) => s.id === shippingMethod)?.fee[zone] ?? 0);

    const fate = random();
    const at = (hours: number) => new Date(placed + hours * HOUR).toISOString();
    const steps: StatusEvent[] = [{ status: "Awaiting payment", at: at(0), by: STORE }];
    if (fate < 0.035) {
      steps.push({ status: "Cancelled", at: at(24), by: STORE });
    } else {
      const packed = 5 + random() * 17;
      const shipped = packed + 2 + random() * 5;
      const transit = { regular: 72, express: 32, "same-day": 5 }[shippingMethod];
      steps.push(
        { status: "Confirmed", at: at(0.05 + random() * 1.5), by: STORE },
        { status: "Packed", at: at(packed), by: WAREHOUSE },
        { status: "Shipped", at: at(shipped), by: WAREHOUSE },
        { status: "Delivered", at: at(shipped + transit + random() * 20), by: "Courier" },
      );
    }

    const suffix = Array.from({ length: 4 }, () => ALPHABET[Math.floor(random() * ALPHABET.length)]);
    return {
      number: `A8-${stamp}-${suffix.join("")}`,
      placedAt: at(0),
      status: "Awaiting payment",
      history: steps,
      items,
      promoCode: promo?.code ?? null,
      subtotal,
      discount,
      shipping,
      total: subtotal - discount + shipping,
      shippingMethod,
      paymentMethod: weighted(random, PAYMENTS),
      customer: {
        fullName,
        email: emailOf(fullName),
        phone: `+62 812 0000 ${String(1100 + personIndex * 23)}`,
        street,
        province,
        city,
        district,
        postalCode,
        notes: random() < 0.08 ? "Please leave prices off the packing slip, it is a gift." : "",
      },
    };
  });
}

/** Everything placed up to `now`, newest first, each at the status it has reached by then. */
export function historicOrders(now: Date): HistoricOrder[] {
  const limit = now.toISOString();
  return Array.from({ length: HISTORY_DAYS }, (_, i) =>
    ordersOn(new Date(now.getFullYear(), now.getMonth(), now.getDate() - i)),
  )
    .flat()
    .filter((order) => order.placedAt <= limit)
    .map((order) => {
      const history = order.history.filter((event) => event.at <= limit);
      return { ...order, history, status: history[history.length - 1].status };
    })
    .sort((a, b) => b.placedAt.localeCompare(a.placedAt));
}

/* -------------------------------------------------------------- Messages */

const LETTERS: [hoursAgo: number, person: number, topic: string, message: string, answered?: true][] = [
  [2, 6, "Sizing and fit", "I am between a 38 and a 39 in the Colonne pump. My foot is narrow. Which would you send me?"],
  [7, 3, "An order", "I will be in Ubud from Thursday. Could my parcel go to the hotel there and not to the house?"],
  [21, 12, "A product", "Will the Sable mule come back in taupe? I have been checking since October."],
  [46, 20, "Repairs and care", "The clasp on my Carnet crossbody has worked loose after two years. Can I bring it in, or should I post it?"],
  [71, 1, "A product", "Is the Cartable deep enough for a 14-inch laptop with its sleeve on?", true],
  [98, 18, "An order", "The coat arrived this morning. It is even better than the photographs. Please thank whoever wrapped it.", true],
  [143, 8, "Press", "We are preparing a feature on Indonesian ateliers for March and would love to borrow three pieces.", true],
  [190, 24, "Sizing and fit", "How long is the Montaigne trench on someone who is 158 cm?", true],
];

export const historicMessages = (now: Date): (Message & { answered: boolean })[] =>
  LETTERS.map(([hoursAgo, person, topic, message, answered], i) => ({
    id: `letter-${i + 1}`,
    at: new Date(now.getTime() - hoursAgo * HOUR).toISOString(),
    name: PEOPLE[person][0],
    email: emailOf(PEOPLE[person][0]),
    topic,
    message,
    answered: !!answered,
  }));

export const historicSubscribers = (now: Date): Subscriber[] =>
  PEOPLE.slice(0, 18).map(([name], i) => ({
    email: emailOf(name),
    at: new Date(now.getTime() - (i * 4.3 + 1) * DAY).toISOString(),
  }));
