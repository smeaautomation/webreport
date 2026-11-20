import { CheckCircle, Circle, Clock, WarningCircle } from "@phosphor-icons/react";
import { useEffect, useState } from "react";

const JOURNEY = ["Analisis", "Development", "Testing", "UAT", "Live"];

export function DetailView({ channel, lastUpdated }) {
  const [selectedId, setSelectedId] = useState(channel.products[0]?.id);

  useEffect(() => {
    setSelectedId(channel.products[0]?.id);
  }, [channel.id]);

  const product = channel.products.find((item) => item.id === selectedId) || channel.products[0];
  const stageIndex = JOURNEY.indexOf(product.stage);

  return (
    <section className="detail-view">
      <div className="detail-header">
        <div>
          <span className="eyebrow">Kondisi dan riwayat tahap</span>
          <h2>Detail Produk {channel.label}</h2>
        </div>
        <span>Diperbarui {lastUpdated}</span>
      </div>
      <div className="detail-layout">
        <aside className="surface product-selector">
          {channel.products.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className={item.id === product.id ? "is-active" : ""}
              onClick={() => setSelectedId(item.id)}
            >
              <span>{index + 1}</span>
              <div>
                <strong>{item.name}</strong>
                <small>{item.stage}</small>
              </div>
              <em>{item.progress}%</em>
            </button>
          ))}
        </aside>
        <article className="surface product-detail-panel">
          <div className="product-detail-heading">
            <div>
              <span className={`stage-pill stage-${product.stage.toLowerCase()}`}>{product.stage}</span>
              <h2>{product.name}</h2>
            </div>
            <div className="detail-progress">
              <strong>{product.progress}%</strong>
              <span className="progress-track">
                <span className={`stage-${product.stage.toLowerCase()}`} style={{ width: `${product.progress}%` }} />
              </span>
            </div>
          </div>

          <div className="detail-cards">
            <section className="detail-card detail-status">
              <span><CheckCircle size={22} weight="duotone" aria-hidden="true" /> Status</span>
              <strong>{product.status}</strong>
            </section>
            <section className="detail-card detail-blocker">
              <span><WarningCircle size={22} weight="duotone" aria-hidden="true" /> Kendala</span>
              <p>{product.blocker}</p>
            </section>
            <section className="detail-card detail-next">
              <span><Clock size={22} weight="duotone" aria-hidden="true" /> Tahap Selanjutnya</span>
              <p>{product.nextStep} <strong>· {product.targetDate}</strong></p>
            </section>
          </div>

          <section className="history-section">
            <h3>Riwayat Progress</h3>
            <ol>
              {product.history.map((item, index) => (
                <li key={`${item.date}-${index}`} className={item.state === "current" ? "is-current" : ""}>
                  <CheckCircle size={19} weight={item.state === "current" ? "duotone" : "fill"} aria-hidden="true" />
                  <strong>{item.date}</strong>
                  <span>{item.text}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className="journey-section" aria-label="Tahap pengembangan produk">
            {JOURNEY.map((stage, index) => {
              const isDone = index < stageIndex || product.stage === "Live";
              const isCurrent = index === stageIndex && product.stage !== "Live";
              return (
                <div key={stage} className={`${isDone ? "is-done" : ""} ${isCurrent ? "is-current" : ""}`}>
                  {isDone ? <CheckCircle size={23} weight="fill" aria-hidden="true" /> : <Circle size={23} weight={isCurrent ? "duotone" : "regular"} aria-hidden="true" />}
                  <span>{stage}</span>
                </div>
              );
            })}
          </section>
        </article>
      </div>
    </section>
  );
}
