import { ArrowUpRight, ChartBar, Flag, Sparkle } from "@phosphor-icons/react";

export function ReportView({ data, activeChannel }) {
  const channel = data.channels[activeChannel];
  const channels = Object.values(data.channels);

  return (
    <section className="report-view">
      <div className="report-heading">
        <div>
          <span className="eyebrow">Snapshot mingguan</span>
          <h2>Laporan Progress</h2>
          <p>{channel.report.period}</p>
        </div>
        <span className="report-badge"><Sparkle size={17} weight="fill" aria-hidden="true" /> Manual report</span>
      </div>

      <div className="report-grid">
        <article className="surface report-story">
          <span className="report-icon"><ArrowUpRight size={28} weight="duotone" aria-hidden="true" /></span>
          <h3>{channel.report.headline}</h3>
          <p>{channel.report.note}</p>
          <div className="report-stat-row">
            <div><span>Progress</span><strong>{channel.summary.overallProgress}%</strong></div>
            <div><span>Siap</span><strong>{channel.summary.ready}</strong></div>
            <div><span>Dikembangkan</span><strong>{channel.summary.development}</strong></div>
          </div>
        </article>
        <article className="surface comparison-panel">
          <div className="surface-heading">
            <div><span className="eyebrow">Per jalur</span><h3>Perbandingan Progress</h3></div>
            <ChartBar size={25} weight="duotone" aria-hidden="true" />
          </div>
          <ul>
            {channels.map((item) => (
              <li key={item.id} className={item.id === activeChannel ? "is-active" : ""}>
                <div><strong>{item.label}</strong><span>{item.products.length} produk</span></div>
                <span className="progress-track"><span style={{ width: `${item.summary.overallProgress}%` }} /></span>
                <strong>{item.summary.overallProgress}%</strong>
              </li>
            ))}
          </ul>
        </article>
      </div>

      <article className="surface portfolio-table">
        <div className="surface-heading">
          <div><span className="eyebrow">Portfolio overview</span><h3>Ringkasan Seluruh Jalur</h3></div>
          <Flag size={24} weight="duotone" aria-hidden="true" />
        </div>
        <div className="product-table-wrap">
          <table className="product-table report-table">
            <thead><tr><th>Jalur</th><th>Produk Aktif</th><th>Siap Digunakan</th><th>Dalam Pengembangan</th><th>Progress</th></tr></thead>
            <tbody>
              {channels.map((item) => (
                <tr key={item.id}>
                  <th scope="row">{item.label}</th>
                  <td>{item.summary.active}</td>
                  <td>{item.summary.ready}</td>
                  <td>{item.summary.development}</td>
                  <td><strong>{item.summary.overallProgress}%</strong></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </article>
    </section>
  );
}
