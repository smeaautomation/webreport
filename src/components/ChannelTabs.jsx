import { Handshake, IdentificationBadge, UserCircle } from "@phosphor-icons/react";

const CHANNELS = [
  { id: "internal", label: "Internal", tone: "green", icon: "employee-badge", Icon: IdentificationBadge },
  { id: "external", label: "Eksternal", tone: "blue", icon: "end-user", Icon: UserCircle },
  { id: "partner", label: "Rekanan", tone: "orange", icon: "handshake", Icon: Handshake },
];

export function ChannelTabs({ channels, activeChannel, onChange }) {
  return (
    <div className="channel-tabs" aria-label="Jalur pembelian polis">
      {CHANNELS.map(({ id, label, tone, icon, Icon }) => {
        const count = channels[id].products.length;
        return (
          <button
            className={`channel-tab channel-${id} ${activeChannel === id ? "is-active" : ""}`}
            type="button"
            key={id}
            aria-pressed={activeChannel === id}
            aria-label={`${label}, ${count} produk`}
            data-channel-tone={tone}
            data-channel-icon={icon}
            onClick={() => onChange(id)}
          >
            <Icon size={24} weight="duotone" aria-hidden="true" />
            <span>{label}</span>
            <small>· {count} Produk</small>
          </button>
        );
      })}
    </div>
  );
}
