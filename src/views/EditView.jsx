import {
  ArrowCounterClockwise,
  CaretLeft,
  FloppyDisk,
  Gauge,
  NotePencil,
  Package,
  X,
} from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { cloneDashboardData, synchronizeChannel } from "../data/dashboardData.js";

const SECTIONS = [
  { id: "summary", label: "Ringkasan", Icon: Gauge },
  { id: "products", label: "Produk", Icon: Package },
  { id: "notes", label: "Catatan", Icon: NotePencil },
];

function clampNumber(value, max = 100) {
  const number = Number(value);
  if (!Number.isFinite(number)) return 0;
  return Math.min(max, Math.max(0, Math.round(number)));
}

function Field({ label, children, hint }) {
  return (
    <label className="form-field">
      <span>{label}</span>
      {children}
      {hint && <small>{hint}</small>}
    </label>
  );
}

export function EditView({ data, activeChannel, onSave, onCancel, onReset }) {
  const [draft, setDraft] = useState(() => cloneDashboardData(data));
  const [section, setSection] = useState("summary");
  const channel = draft.channels[activeChannel];
  const [selectedProductId, setSelectedProductId] = useState(channel.products[0]?.id || "");

  useEffect(() => {
    setSelectedProductId(draft.channels[activeChannel].products[0]?.id || "");
  }, [activeChannel]);

  const selectedProduct = channel.products.find((item) => item.id === selectedProductId) || channel.products[0];

  function updateChannel(update) {
    setDraft((current) => ({
      ...current,
      channels: {
        ...current.channels,
        [activeChannel]: synchronizeChannel(update(current.channels[activeChannel])),
      },
    }));
  }

  function updateSummary(field, value) {
    updateChannel((current) => ({
      ...current,
      summary: { ...current.summary, [field]: value },
    }));
  }

  function updateProduct(field, value) {
    updateChannel((current) => ({
      ...current,
      products: current.products.map((product) =>
        product.id === selectedProduct.id ? { ...product, [field]: value } : product,
      ),
    }));
  }

  function updateBlocker(index, field, value) {
    updateChannel((current) => ({
      ...current,
      blockers: current.blockers.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: value } : item,
      ),
    }));
  }

  function updateUpcoming(index, field, value) {
    updateChannel((current) => ({
      ...current,
      upcoming: current.upcoming.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: value } : item,
      ),
    }));
  }

  function updateReport(field, value) {
    updateChannel((current) => ({
      ...current,
      report: { ...current.report, [field]: value },
    }));
  }

  function handleReset() {
    if (window.confirm("Reset seluruh dashboard ke data awal?")) onReset();
  }

  return (
    <section className="edit-view">
      <div className="edit-heading">
        <div>
          <button className="back-link" type="button" onClick={onCancel}>
            <CaretLeft size={16} weight="bold" aria-hidden="true" /> Kembali ke Board
          </button>
          <span className="eyebrow">Pembaruan manual</span>
          <h2>Edit Dashboard {channel.label}</h2>
          <p>Ubah data yang tampil pada Board, Detail Produk, dan Report.</p>
        </div>
        <div className="edit-actions edit-actions-top">
          <button className="button button-ghost" type="button" onClick={handleReset}>
            <ArrowCounterClockwise size={18} aria-hidden="true" /> Reset ke Default
          </button>
          <button className="button button-secondary" type="button" onClick={onCancel}>
            <X size={18} aria-hidden="true" /> Batal
          </button>
          <button className="button button-primary" type="button" onClick={() => onSave(draft)}>
            <FloppyDisk size={18} weight="duotone" aria-hidden="true" /> Simpan Perubahan
          </button>
        </div>
      </div>

      <div className="edit-layout">
        <nav className="edit-section-nav" aria-label="Bagian edit dashboard">
          {SECTIONS.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              className={section === id ? "is-active" : ""}
              aria-pressed={section === id}
              onClick={() => setSection(id)}
            >
              <Icon size={20} weight="duotone" aria-hidden="true" />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <article className="surface edit-form-surface">
          {section === "summary" && (
            <div className="form-section">
              <div className="form-section-heading">
                <div><span className="eyebrow">KPI dan pesan utama</span><h3>Ringkasan Jalur {channel.label}</h3></div>
                <span className="section-chip chip-blue">Board</span>
              </div>
              <div className="form-grid form-grid-four">
                <Field label="Produk aktif">
                  <input type="number" min="0" max="999" value={channel.summary.active} onChange={(event) => updateSummary("active", clampNumber(event.target.value, 999))} />
                </Field>
                <Field label="Siap digunakan" hint="Dihitung otomatis dari produk tahap Live.">
                  <input type="number" value={channel.summary.ready} readOnly />
                </Field>
                <Field label="Dalam pengembangan" hint="Jumlah produk yang belum mencapai tahap Live.">
                  <input type="number" value={channel.summary.development} readOnly />
                </Field>
                <Field label="Progress keseluruhan" hint="Nilai 0–100%">
                  <div className="number-suffix"><input aria-label="Progress keseluruhan" type="number" min="0" max="100" value={channel.summary.overallProgress} onChange={(event) => updateSummary("overallProgress", clampNumber(event.target.value))} /><span>%</span></div>
                </Field>
              </div>
              <div className="form-grid">
                <Field label="Headline ringkasan">
                  <input type="text" value={channel.summary.headline} onChange={(event) => updateSummary("headline", event.target.value)} />
                </Field>
                <Field label="Catatan perhatian">
                  <input type="text" value={channel.summary.alert} onChange={(event) => updateSummary("alert", event.target.value)} />
                </Field>
              </div>
            </div>
          )}

          {section === "products" && selectedProduct && (
            <div className="form-section">
              <div className="form-section-heading">
                <div><span className="eyebrow">Kondisi per produk</span><h3>Edit Produk</h3></div>
                <span className="section-chip chip-lavender">{channel.products.length} produk</span>
              </div>
              <Field label="Pilih produk">
                <select value={selectedProduct.id} onChange={(event) => setSelectedProductId(event.target.value)}>
                  {channel.products.map((product) => <option value={product.id} key={product.id}>{product.name}</option>)}
                </select>
              </Field>
              <div className="product-edit-banner">
                <div><span>Produk terpilih</span><strong>{selectedProduct.name}</strong></div>
                <span className={`stage-pill stage-${selectedProduct.stage.toLowerCase()}`}>{selectedProduct.stage}</span>
              </div>
              <div className="form-grid form-grid-three">
                <Field label="Progress produk" hint="Nilai 0–100%">
                  <div className="number-suffix"><input aria-label="Progress produk" type="number" min="0" max="100" value={selectedProduct.progress} onChange={(event) => updateProduct("progress", clampNumber(event.target.value))} /><span>%</span></div>
                </Field>
                <Field label="Tahap saat ini">
                  <select value={selectedProduct.stage} onChange={(event) => updateProduct("stage", event.target.value)}>
                    <option>Analisis</option><option>Development</option><option>Testing</option><option>UAT</option><option>Live</option>
                  </select>
                </Field>
                <Field label="Status kondisi" hint="Tahap Live otomatis berstatus Siap Digunakan.">
                  <select value={selectedProduct.status} disabled={selectedProduct.stage === "Live"} onChange={(event) => updateProduct("status", event.target.value)}>
                    {selectedProduct.stage === "Live" ? <option>Siap Digunakan</option> : <><option>On Track</option><option>Perlu Perhatian</option><option>Terlambat</option></>}
                  </select>
                </Field>
              </div>
              <div className="form-grid">
                <Field label="Kendala produk">
                  <textarea rows="4" value={selectedProduct.blocker} onChange={(event) => updateProduct("blocker", event.target.value)} />
                </Field>
                <Field label="Tahap selanjutnya">
                  <textarea rows="4" value={selectedProduct.nextStep} onChange={(event) => updateProduct("nextStep", event.target.value)} />
                </Field>
              </div>
              <Field label="Target tanggal">
                <input className="input-small" type="text" value={selectedProduct.targetDate} onChange={(event) => updateProduct("targetDate", event.target.value)} />
              </Field>
            </div>
          )}

          {section === "notes" && (
            <div className="form-section">
              <div className="form-section-heading">
                <div><span className="eyebrow">Kendala, jadwal, dan laporan</span><h3>Catatan Dashboard</h3></div>
                <span className="section-chip chip-peach">Manual</span>
              </div>
              <div className="notes-editor-grid">
                <section className="notes-editor-block note-blush">
                  <h4>Kendala Utama</h4>
                  {channel.blockers.map((item, index) => (
                    <div className="inline-edit-row" key={item.id}>
                      <input aria-label={`Produk kendala ${index + 1}`} value={item.product} onChange={(event) => updateBlocker(index, "product", event.target.value)} />
                      <input aria-label={`Deskripsi kendala ${index + 1}`} value={item.text} onChange={(event) => updateBlocker(index, "text", event.target.value)} />
                    </div>
                  ))}
                </section>
                <section className="notes-editor-block note-yellow">
                  <h4>Tahap Terdekat</h4>
                  {channel.upcoming.map((item, index) => (
                    <div className="inline-edit-row date-edit-row" key={item.id}>
                      <input aria-label={`Tanggal tahap ${index + 1}`} value={item.date} onChange={(event) => updateUpcoming(index, "date", event.target.value)} />
                      <input aria-label={`Deskripsi tahap ${index + 1}`} value={item.text} onChange={(event) => updateUpcoming(index, "text", event.target.value)} />
                    </div>
                  ))}
                </section>
              </div>
              <div className="report-editor">
                <h4>Narasi Report</h4>
                <div className="form-grid">
                  <Field label="Periode laporan"><input type="text" value={channel.report.period} onChange={(event) => updateReport("period", event.target.value)} /></Field>
                  <Field label="Headline laporan"><input type="text" value={channel.report.headline} onChange={(event) => updateReport("headline", event.target.value)} /></Field>
                </div>
                <Field label="Catatan laporan"><textarea rows="4" value={channel.report.note} onChange={(event) => updateReport("note", event.target.value)} /></Field>
              </div>
            </div>
          )}
        </article>
      </div>

    </section>
  );
}
