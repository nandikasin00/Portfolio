import { X } from 'lucide-react';

export function WindowFrame({ title, subtitle, onClose, children, wide = false }) {
  return (
    <div className="window-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className={`app-window ${wide ? 'app-window-wide' : ''}`} role="dialog" aria-modal="true" aria-label={title}>
        <div className="window-chrome"><div className="window-lights"><i /><i /><i /></div><div className="window-title">Nandika.exe <span>/ {title}</span></div><button className="window-close" onClick={onClose} aria-label="Close window"><X size={19} /></button></div>
        <div className="window-heading"><div><span className="eyebrow">DIGITAL WORKSPACE / {title.toUpperCase()}</span><h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</div></div>
        <div className="window-body">{children}</div>
      </section>
    </div>
  );
}
