import {
  CalendarBlank,
  CheckCircle,
  ClipboardText,
  Crosshair,
  Stack,
  WarningCircle,
  Wrench,
} from "@phosphor-icons/react";
import { Cell, Pie, PieChart } from "recharts";

const STAGE_ORDER = ["Development", "Testing", "UAT", "Live"];
const STAGE_COLORS = {
  Development: "#ffb990",
  Testing: "#9ecbfa",
  UAT: "#cdb1ff",
  Live: "#8fe2bb",
};

function stageClass(stage) {
  return `stage-${stage.toLowerCase().replaceAll(" ", "-")}`;
}

function MetricCard({ label, value, tone, Icon }) {
  return (
    <article className={`metric-card metric-${tone}`} data-metric-card>
      <span className="metric-icon">
        <Icon size={32} weight="duotone" aria-hidden="true" />
      </span>
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
      <i aria-hidden="true">•••</i>
    </article>
  );
}

export function BoardView({ channel, lastUpdated }) {
  const counts = channel.products.reduce(
    (result, product) => ({ ...result, [product.stage]: (result[product.stage] || 0) + 1 }),
    {},
  );
  const chartData = STAGE_ORDER.map((stage) => ({ name: stage, value: counts[stage] || 0 })).filter(
    (item) => item.value > 0,
  );

  return (
    <div className="board-view">
      <section className="insight-banner" aria-label="Ringkasan kondisi">
        <span className="insight-icon">
          <Crosshair size={30} weight="duotone" aria-hidden="true" />
        </span>
        <div>
          <h2>{channel.summary.headline}</h2>
          <p>{channel.summary.alert}</p>
        </div>
        <span className="last-updated">Diperbarui {lastUpdated}</span>
      </section>

      <section className="metrics-grid" aria-label="Metrik utama">
        <MetricCard label="Produk Aktif" value={channel.summary.active} tone="blue" Icon={Stack} />
        <MetricCard label="Siap Digunakan" value={channel.summary.ready} tone="mint" Icon={CheckCircle} />
        <MetricCard
          label="Dalam Pengembangan"
          value={channel.summary.development}
          tone="lavender"
          Icon={Wrench}
        />
      </section>

      <section className="board-grid">
        <article className="surface product-surface">
          <div className="surface-heading">
            <div>
              <span className="eyebrow">Portofolio aktif</span>
              <h2>Kondisi Produk</h2>
            </div>
            <span>{channel.products.length} produk</span>
          </div>
          <div className="product-table-wrap">
            <table className="product-table">
              <thead>
                <tr>
                  <th>No</th>
                  <th>Produk</th>
                  <th>Progress</th>
                  <th>Tahap</th>
                </tr>
              </thead>
              <tbody>
                {channel.products.map((product, index) => (
                  <tr key={product.id} className={product.status === "Terlambat" ? "is-delayed" : ""}>
                    <td>{index + 1}</td>
                    <th scope="row">{product.name}</th>
                    <td>
                      <div className="progress-cell">
                        <strong>{product.progress}%</strong>
                        <span className="progress-track" aria-hidden="true">
                          <span
                            className={stageClass(product.stage)}
                            style={{ width: `${Math.min(100, Math.max(0, product.progress))}%` }}
                          />
                        </span>
                      </div>
                    </td>
                    <td>
                      <span className={`stage-pill ${stageClass(product.stage)}`}>{product.stage}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>

        <article className="surface progress-surface">
          <div className="surface-heading">
            <div>
              <span className="eyebrow">Ringkasan tahap</span>
              <h2>Progress Keseluruhan</h2>
            </div>
          </div>
          <div className="progress-chart" role="img" aria-label={`Progress keseluruhan ${channel.summary.overallProgress}%`}>
            <PieChart width={220} height={220}>
              <Pie
                data={chartData}
                dataKey="value"
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={94}
                startAngle={90}
                endAngle={-270}
                stroke="#ffffff"
                strokeWidth={5}
              >
                {chartData.map((entry) => (
                  <Cell key={entry.name} fill={STAGE_COLORS[entry.name]} />
                ))}
              </Pie>
            </PieChart>
            <strong>{channel.summary.overallProgress}%</strong>
          </div>
          <ul className="stage-legend">
            {STAGE_ORDER.map((stage) => (
              <li key={stage}>
                <span style={{ backgroundColor: STAGE_COLORS[stage] }} aria-hidden="true" />
                <span>{stage}</span>
                <strong>{counts[stage] || 0}</strong>
              </li>
            ))}
          </ul>
        </article>

        <article className="surface intelligence-surface">
          <section className="intelligence-block blockers-block">
            <div className="intelligence-title">
              <WarningCircle size={23} weight="duotone" aria-hidden="true" />
              <h2>Kendala Utama</h2>
            </div>
            <ul>
              {channel.blockers.map((item) => (
                <li key={item.id} className={`tone-${item.tone}`}>
                  <strong>{item.product}</strong>
                  <span>— {item.text}</span>
                </li>
              ))}
            </ul>
          </section>
          <section className="intelligence-block upcoming-block">
            <div className="intelligence-title">
              <ClipboardText size={23} weight="duotone" aria-hidden="true" />
              <h2>Tahap Terdekat</h2>
            </div>
            <ul>
              {channel.upcoming.map((item) => (
                <li key={item.id}>
                  <span className="date-pill">
                    <CalendarBlank size={15} weight="duotone" aria-hidden="true" />
                    {item.date}
                  </span>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </section>
        </article>
      </section>
    </div>
  );
}
