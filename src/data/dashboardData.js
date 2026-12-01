export const DASHBOARD_STORAGE_KEY = "project-web-dashboard:v1";

const makeHistory = (analysis, development, current) => [
  { date: "14 Nov", text: analysis, state: "done" },
  { date: "16 Nov", text: development, state: "done" },
  { date: "19 Nov", text: current, state: "current" },
];

export const DEFAULT_DASHBOARD_DATA = {
  version: 1,
  lastUpdated: "19 Nov 2026, 10.10 WIB",
  dateLabel: "19 November 2026",
  channels: {
    internal: {
      id: "internal",
      label: "Internal",
      summary: {
        active: 9,
        ready: 1,
        development: 8,
        overallProgress: 46,
        headline: "1 produk siap digunakan, 8 masih dalam pengembangan",
        alert: "Kebakaran memerlukan percepatan.",
      },
      products: [
        {
          id: "life-guard",
          name: "Life Guard",
          progress: 40,
          stage: "Testing",
          status: "On Track",
          blocker: "Tidak ada kendala kritis. Menunggu konfirmasi manfaat tambahan.",
          nextStep: "Review manfaat dan lanjut retest.",
          targetDate: "22 Nov",
          history: makeHistory(
            "Analisis kebutuhan selesai.",
            "Konfigurasi manfaat selesai.",
            "Testing internal dimulai.",
          ),
        },
        {
          id: "trip-guard",
          name: "Trip Guard",
          progress: 60,
          stage: "Development",
          status: "Perlu Perhatian",
          blocker: "Response API belum stabil pada skenario multi peserta.",
          nextStep: "Perbaikan response dan retest integrasi.",
          targetDate: "23 Nov",
          history: makeHistory(
            "Analisis alur pembelian selesai.",
            "Integrasi API partner dimulai.",
            "Stabilisasi response API.",
          ),
        },
        {
          id: "edu-protect",
          name: "Edu Protect",
          progress: 63,
          stage: "UAT",
          status: "On Track",
          blocker: "Validasi tanggal lahir masih perlu penyelarasan rule.",
          nextStep: "Finalisasi validasi dan lanjut UAT bisnis.",
          targetDate: "22 Nov",
          history: makeHistory(
            "Kebutuhan produk dikonfirmasi.",
            "Form dan kalkulasi premi selesai.",
            "UAT bisnis sedang berjalan.",
          ),
        },
        {
          id: "travel-safe",
          name: "Travel Safe",
          progress: 55,
          stage: "Testing",
          status: "On Track",
          blocker: "Tidak ada kendala kritis.",
          nextStep: "Selesaikan skenario testing perjalanan.",
          targetDate: "24 Nov",
          history: makeHistory(
            "Analisis coverage selesai.",
            "Development form pembelian selesai.",
            "Testing skenario perjalanan.",
          ),
        },
        {
          id: "kebakaran",
          name: "Kebakaran",
          progress: 35,
          stage: "Development",
          status: "Terlambat",
          blocker: "Mapping field objek pertanggungan belum final.",
          nextStep: "Finalisasi mapping bersama bisnis.",
          targetDate: "21 Nov",
          history: makeHistory(
            "Analisis field awal selesai.",
            "Mapping data dimulai.",
            "Menunggu keputusan mapping final.",
          ),
        },
        {
          id: "property-all-risks",
          name: "Property All Risks",
          progress: 78,
          stage: "Testing",
          status: "On Track",
          blocker: "Tidak ada kendala kritis.",
          nextStep: "Regression test dan persiapan UAT.",
          targetDate: "25 Nov",
          history: makeHistory(
            "Kebutuhan risiko disepakati.",
            "Development quotation selesai.",
            "Regression test berjalan.",
          ),
        },
        {
          id: "motor-tlo",
          name: "Motor TLO",
          progress: 58,
          stage: "Testing",
          status: "On Track",
          blocker: "Tidak ada kendala kritis.",
          nextStep: "Validasi premi dan retest dokumen.",
          targetDate: "25 Nov",
          history: makeHistory(
            "Analisis produk selesai.",
            "Kalkulasi premi terpasang.",
            "Testing dokumen polis.",
          ),
        },
        {
          id: "mobil-tlo",
          name: "Mobil TLO",
          progress: 68,
          stage: "Testing",
          status: "On Track",
          blocker: "Tidak ada kendala kritis.",
          nextStep: "Tutup temuan testing dan persiapan UAT.",
          targetDate: "26 Nov",
          history: makeHistory(
            "Analisis produk selesai.",
            "Development quotation selesai.",
            "Penutupan temuan testing.",
          ),
        },
        {
          id: "mobil-comprehensive",
          name: "Mobil Comprehensive",
          progress: 100,
          stage: "Live",
          status: "Siap Digunakan",
          blocker: "Tidak ada kendala.",
          nextStep: "Monitoring transaksi produksi.",
          targetDate: "Live",
          history: makeHistory(
            "Analisis dan konfigurasi selesai.",
            "UAT bisnis disetujui.",
            "Produk siap digunakan.",
          ),
        },
      ],
      blockers: [
        { id: "internal-b1", product: "Kebakaran", text: "mapping field objek belum final", tone: "critical" },
        { id: "internal-b2", product: "Trip Guard", text: "response API belum stabil", tone: "warning" },
        { id: "internal-b3", product: "Edu Protect", text: "validasi tanggal lahir", tone: "warning" },
      ],
      upcoming: [
        { id: "internal-u1", date: "21 Nov", text: "Finalisasi mapping" },
        { id: "internal-u2", date: "22 Nov", text: "Review manfaat" },
        { id: "internal-u3", date: "23 Nov", text: "Perbaikan & retest" },
        { id: "internal-u4", date: "24 Nov", text: "Selesaikan integrasi" },
      ],
      report: {
        period: "Minggu 16–22 November 2026",
        headline: "Progress meningkat 6% dibanding pembaruan sebelumnya.",
        note: "Fokus minggu ini adalah menutup mapping Kebakaran dan menstabilkan integrasi Trip Guard.",
      },
    },
    external: {
      id: "external",
      label: "Eksternal",
      summary: {
        active: 8,
        ready: 1,
        development: 7,
        overallProgress: 49,
        headline: "1 produk siap digunakan, 7 masih dalam pengembangan",
        alert: "Trip Guard membutuhkan stabilisasi integrasi.",
      },
      products: [
        { id: "ext-life-guard", name: "Life Guard", progress: 46, stage: "Testing", status: "On Track", blocker: "Tidak ada kendala kritis.", nextStep: "Regression test checkout.", targetDate: "24 Nov", history: makeHistory("Analisis journey selesai.", "Checkout selesai dikembangkan.", "Regression test dimulai.") },
        { id: "ext-trip-guard", name: "Trip Guard", progress: 54, stage: "Development", status: "Perlu Perhatian", blocker: "Timeout pada integrasi rate perjalanan.", nextStep: "Optimasi request dan retest.", targetDate: "23 Nov", history: makeHistory("Analisis API selesai.", "Integrasi rate dimulai.", "Perbaikan timeout API.") },
        { id: "ext-edu-protect", name: "Edu Protect", progress: 51, stage: "Testing", status: "On Track", blocker: "Tidak ada kendala kritis.", nextStep: "Validasi field peserta.", targetDate: "25 Nov", history: makeHistory("Kebutuhan form selesai.", "Form peserta selesai.", "Validasi field berjalan.") },
        { id: "ext-travel-safe", name: "Travel Safe", progress: 62, stage: "UAT", status: "On Track", blocker: "Menunggu jadwal user bisnis.", nextStep: "UAT journey pembelian.", targetDate: "26 Nov", history: makeHistory("Analisis journey selesai.", "Development selesai.", "Menunggu UAT bisnis.") },
        { id: "ext-kebakaran", name: "Kebakaran", progress: 30, stage: "Development", status: "Perlu Perhatian", blocker: "Copywriting manfaat belum final.", nextStep: "Finalisasi copy dan kalkulasi.", targetDate: "25 Nov", history: makeHistory("Analisis awal selesai.", "Kalkulasi premi dimulai.", "Finalisasi copy manfaat.") },
        { id: "ext-property", name: "Property All Risks", progress: 67, stage: "Testing", status: "On Track", blocker: "Tidak ada kendala kritis.", nextStep: "Test upload dokumen.", targetDate: "25 Nov", history: makeHistory("Analisis selesai.", "Upload dokumen selesai.", "Testing dokumen berjalan.") },
        { id: "ext-motor-tlo", name: "Motor TLO", progress: 43, stage: "Testing", status: "On Track", blocker: "Tidak ada kendala kritis.", nextStep: "Test variasi wilayah.", targetDate: "27 Nov", history: makeHistory("Rule premi disepakati.", "Kalkulator selesai.", "Testing wilayah berjalan.") },
        { id: "ext-mobil-tlo", name: "Mobil TLO", progress: 100, stage: "Live", status: "Siap Digunakan", blocker: "Tidak ada kendala.", nextStep: "Monitoring conversion.", targetDate: "Live", history: makeHistory("Analisis selesai.", "UAT disetujui.", "Produk siap digunakan.") },
      ],
      blockers: [
        { id: "external-b1", product: "Trip Guard", text: "timeout integrasi rate", tone: "critical" },
        { id: "external-b2", product: "Kebakaran", text: "copywriting manfaat belum final", tone: "warning" },
      ],
      upcoming: [
        { id: "external-u1", date: "23 Nov", text: "Retest integrasi rate" },
        { id: "external-u2", date: "25 Nov", text: "Validasi form peserta" },
        { id: "external-u3", date: "26 Nov", text: "UAT Travel Safe" },
      ],
      report: {
        period: "Minggu 16–22 November 2026",
        headline: "Progress meningkat 4% dengan satu produk sudah live.",
        note: "Risiko utama ada pada integrasi Trip Guard dan finalisasi copy produk Kebakaran.",
      },
    },
    partner: {
      id: "partner",
      label: "Rekanan",
      summary: {
        active: 1,
        ready: 0,
        development: 1,
        overallProgress: 60,
        headline: "1 produk aktif masih dalam pengembangan",
        alert: "Menunggu finalisasi skenario testing rekanan.",
      },
      products: [
        { id: "partner-trip-guard", name: "Trip Guard", progress: 60, stage: "Testing", status: "On Track", blocker: "Menunggu data uji dari rekanan.", nextStep: "Testing end-to-end bersama rekanan.", targetDate: "25 Nov", history: makeHistory("PKS dan kebutuhan dikonfirmasi.", "Integrasi endpoint selesai.", "Testing end-to-end disiapkan.") },
      ],
      blockers: [
        { id: "partner-b1", product: "Trip Guard", text: "menunggu data uji rekanan", tone: "warning" },
      ],
      upcoming: [
        { id: "partner-u1", date: "25 Nov", text: "Testing end-to-end" },
        { id: "partner-u2", date: "27 Nov", text: "Review hasil testing" },
      ],
      report: {
        period: "Minggu 16–22 November 2026",
        headline: "Integrasi teknis selesai dan masuk tahap testing bersama.",
        note: "Ketergantungan saat ini adalah ketersediaan data uji dari rekanan.",
      },
    },
  },
};

export function cloneDashboardData(data) {
  return JSON.parse(JSON.stringify(data));
}

export function synchronizeChannel(channel) {
  const products = channel.products.map((product) => {
    const status = product.stage === "Live"
      ? "Siap Digunakan"
      : product.status === "Siap Digunakan"
        ? "On Track"
        : product.status;
    return status === product.status ? product : { ...product, status };
  });
  const ready = products.filter((product) => product.stage === "Live").length;
  const development = products.length - ready;
  const summaryHeadline = /^\d+\s+produk siap digunakan,\s*\d+\s+masih dalam pengembangan$/i;
  const headline = summaryHeadline.test(channel.summary.headline)
    ? `${ready} produk siap digunakan, ${development} masih dalam pengembangan`
    : channel.summary.headline;

  return {
    ...channel,
    products,
    summary: { ...channel.summary, ready, development, headline },
  };
}

function synchronizeDashboardData(data) {
  const snapshot = cloneDashboardData(data);
  for (const id of Object.keys(snapshot.channels)) {
    snapshot.channels[id] = synchronizeChannel(snapshot.channels[id]);
  }
  return snapshot;
}

function isValidDashboardData(value) {
  return Boolean(
    value &&
      value.version === 1 &&
      value.channels?.internal?.products &&
      value.channels?.external?.products &&
      value.channels?.partner?.products,
  );
}

export function loadDashboardData(storage = globalThis.localStorage) {
  try {
    const raw = storage?.getItem(DASHBOARD_STORAGE_KEY);
    if (!raw) return synchronizeDashboardData(DEFAULT_DASHBOARD_DATA);
    const parsed = JSON.parse(raw);
    return isValidDashboardData(parsed)
      ? synchronizeDashboardData(parsed)
      : synchronizeDashboardData(DEFAULT_DASHBOARD_DATA);
  } catch {
    return synchronizeDashboardData(DEFAULT_DASHBOARD_DATA);
  }
}

export function saveDashboardData(storage = globalThis.localStorage, data) {
  const snapshot = synchronizeDashboardData(data);
  storage?.setItem(DASHBOARD_STORAGE_KEY, JSON.stringify(snapshot));
  return snapshot;
}

export function resetDashboardData(storage = globalThis.localStorage) {
  return saveDashboardData(storage, DEFAULT_DASHBOARD_DATA);
}
