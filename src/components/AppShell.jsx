import {
  Archive,
  CalendarBlank,
  ChartBar,
  Kanban,
  NotePencil,
  SquaresFour,
} from "@phosphor-icons/react";
import { ChannelTabs } from "./ChannelTabs.jsx";

const LOCAL_VIEWS = [
  { id: "board", label: "Board", Icon: Kanban },
  { id: "detail", label: "Detail Produk", Icon: SquaresFour },
  { id: "report", label: "Report", Icon: ChartBar },
];

export function AppShell({ data, activeChannel, onChannelChange, view, onViewChange, onEdit, children }) {
  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand-lockup">
          <SquaresFour size={30} weight="duotone" aria-hidden="true" />
          <span>Project Web</span>
        </div>
        <nav className="global-nav" aria-label="Navigasi utama">
          <button className="global-nav-item is-active" type="button">
            <Kanban size={19} weight="duotone" aria-hidden="true" />
            Eksekusi Proyek
          </button>
          <button className="global-nav-item" type="button">
            <CalendarBlank size={19} aria-hidden="true" />
            Timeline
          </button>
          <button className="global-nav-item" type="button">
            <ChartBar size={19} weight="fill" aria-hidden="true" />
            Laporan
          </button>
          <button className="global-nav-item" type="button">
            <Archive size={19} aria-hidden="true" />
            Arsip
          </button>
        </nav>
      </header>

      <section className="dashboard-frame">
        <div className="page-heading-row">
          <div className="page-title-wrap">
            <span className="title-accent" aria-hidden="true" />
            <div>
              <h1>Dashboard Project Web</h1>
              <p>Monitoring Internal, Eksternal &amp; Rekanan</p>
            </div>
          </div>
          <div className="current-date">
            <CalendarBlank size={25} weight="duotone" aria-hidden="true" />
            <strong>{data.dateLabel}</strong>
          </div>
        </div>

        <div className="channel-heading-row">
          <h2>Jalur Pembelian Polis</h2>
          <ChannelTabs
            channels={data.channels}
            activeChannel={activeChannel}
            onChange={onChannelChange}
          />
        </div>

        <div className="local-toolbar">
          <div className="local-tabs" aria-label="Tampilan dashboard">
            {LOCAL_VIEWS.map(({ id, label, Icon }) => (
              <button
                className={`local-tab ${view === id ? "is-active" : ""}`}
                type="button"
                key={id}
                aria-pressed={view === id}
                onClick={() => onViewChange(id)}
              >
                <Icon size={17} weight="duotone" aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>
          <button className={`edit-dashboard-button ${view === "login" || view === "edit" ? "is-active" : ""}`} type="button" onClick={onEdit}>
            <NotePencil size={18} weight="duotone" aria-hidden="true" />
            Edit Dashboard
          </button>
        </div>

        {children}
      </section>
    </main>
  );
}
