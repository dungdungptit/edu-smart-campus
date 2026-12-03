import React, { createContext, useCallback, useContext, useState } from 'react';
import * as Lucide from 'lucide-react';

export function Icon({ name, size = 18, className = '', strokeWidth = 2 }) {
  const C = Lucide[name] || Lucide.Circle;
  return <C size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" />;
}

export const cx = (...a) => a.filter(Boolean).join(' ');

const TONES = {
  brand: 'bg-brand-50 text-brand-700 ring-brand-100',
  iris: 'bg-iris-50 text-iris-700 ring-iris-100',
  sun: 'bg-sun-50 text-sun-700 ring-sun-100',
  mint: 'bg-mint-50 text-mint-700 ring-mint-100',
  ink: 'bg-ink-100 text-ink-700 ring-ink-200',
  danger: 'bg-brand-50 text-brand-800 ring-brand-200',
};
export const toneClass = (t) => TONES[t] || TONES.ink;

export function Badge({ tone = 'ink', children, icon, className = '' }) {
  return (
    <span className={cx('inline-flex items-center gap-1 rounded-[3px] px-2 py-0.5 text-[11.5px] font-bold ring-1 ring-inset whitespace-nowrap', toneClass(tone), className)}>
      {icon && <Icon name={icon} size={12} />}
      {children}
    </span>
  );
}

const BTN = {
  primary: 'bg-brand-600 text-white hover:bg-brand-700',
  dark: 'bg-ink-900 text-white hover:bg-ink-800',
  soft: 'bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-100 hover:bg-brand-100',
  outline: 'bg-white text-ink-900 ring-1 ring-inset ring-ink-300 hover:ring-ink-900',
  ghost: 'text-ink-600 hover:bg-ink-100 hover:text-ink-900',
  danger: 'bg-brand-700 text-white hover:bg-brand-800',
  success: 'bg-mint-600 text-white hover:bg-mint-700',
};
export function Button({ variant = 'outline', size = 'md', icon, iconRight, children, className = '', ...p }) {
  const s = size === 'sm' ? 'h-8 px-3 text-[13px] gap-1.5' : size === 'lg' ? 'h-12 px-5 text-[15px] gap-2' : 'h-10 px-4 text-sm gap-2';
  return (
    <button type="button" className={cx('inline-flex items-center justify-center rounded-[3px] font-semibold tracking-[0.01em] transition-colors duration-200 disabled:opacity-50 disabled:pointer-events-none', s, BTN[variant], className)} {...p}>
      {icon && <Icon name={icon} size={size === 'sm' ? 15 : 17} />}
      {children}
      {iconRight && <Icon name={iconRight} size={size === 'sm' ? 15 : 17} />}
    </button>
  );
}

export function Card({ className = '', children, ...p }) {
  return <div className={cx('bg-white ring-1 ring-ink-200', className)} {...p}>{children}</div>;
}

const AV = ['bg-ink-900 text-white', 'bg-iris-600 text-white', 'bg-brand-600 text-white', 'bg-sun-100 text-sun-700', 'bg-mint-100 text-mint-700'];
export function Avatar({ text, size = 36, className = '' }) {
  const i = (text.charCodeAt(0) + (text.charCodeAt(1) || 0)) % AV.length;
  return (
    <span className={cx('inline-grid place-items-center rounded-full font-bold shrink-0 tracking-tight', AV[i], className)} style={{ width: size, height: size, fontSize: size * 0.36 }}>
      {text}
    </span>
  );
}

export function Progress({ value, tone = 'brand', className = '' }) {
  const bar = { brand: 'bg-brand-600', mint: 'bg-mint-600', sun: 'bg-sun-500', iris: 'bg-iris-600' }[tone];
  return (
    <div className={cx('h-1.5 w-full rounded-full bg-ink-100 overflow-hidden', className)} role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
      <div className={cx('h-full rounded-full transition-[width] duration-700', bar)} style={{ width: `${value}%` }} />
    </div>
  );
}

export function Toggle({ checked, onChange, label, desc }) {
  return (
    <label className="flex items-start justify-between gap-4 py-3 cursor-pointer">
      <span>
        <span className="block text-sm font-semibold text-ink-900">{label}</span>
        {desc && <span className="block text-[13px] text-ink-500">{desc}</span>}
      </span>
      <button type="button" role="switch" aria-checked={checked} onClick={() => onChange(!checked)}
        className={cx('relative mt-0.5 h-6 w-11 shrink-0 rounded-full transition-colors duration-200', checked ? 'bg-brand-600' : 'bg-ink-300')}>
        <span className={cx('absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform duration-200', checked && 'translate-x-5')} />
      </button>
    </label>
  );
}

export function Field({ label, hint, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[13px] font-semibold text-ink-700">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-ink-500">{hint}</span>}
    </label>
  );
}
export const inputCls = 'w-full h-10 rounded-[3px] bg-white px-3 text-sm ring-1 ring-inset ring-ink-200 placeholder:text-ink-400 focus:outline-none focus:ring-2 focus:ring-brand-500 transition';
export function Input(p) { return <input className={inputCls} {...p} />; }
export function Select({ options, ...p }) {
  return (
    <select className={cx(inputCls, 'appearance-none bg-[url("data:image/svg+xml;utf8,<svg xmlns=%27http://www.w3.org/2000/svg%27 width=%2716%27 height=%2716%27 fill=%27none%27 stroke=%27%236e6e80%27 stroke-width=%272%27><path d=%27M4 6l4 4 4-4%27/></svg>")] bg-no-repeat bg-[right_10px_center] pr-9')} {...p}>
      {options.map((o) => <option key={o}>{o}</option>)}
    </select>
  );
}
export function Textarea(p) { return <textarea className={cx(inputCls, 'h-auto min-h-24 py-2.5 leading-relaxed')} {...p} />; }

export function Chip({ active, children, onClick, icon }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={!!active}
      className={cx('inline-flex items-center gap-1.5 h-8 rounded-[2px] px-3 text-[13px] font-medium ring-1 ring-inset transition-colors duration-200',
        active ? 'bg-brand-600 text-white ring-brand-600' : 'bg-white text-ink-700 ring-ink-200 hover:ring-ink-400')}>
      {icon && <Icon name={icon} size={14} />}
      {children}
    </button>
  );
}

export function Stars({ value, onChange, size = 28 }) {
  return (
    <div className="flex gap-1" role="radiogroup" aria-label="Chấm sao">
      {[1, 2, 3, 4, 5].map((n) => (
        <button key={n} type="button" aria-label={`${n} sao`} onClick={() => onChange?.(n)} className="transition-transform hover:scale-110">
          <Lucide.Star size={size} className={n <= value ? 'fill-sun-500 text-sun-500' : 'text-ink-300'} />
        </button>
      ))}
    </div>
  );
}

export function ScorePill({ value }) {
  const tone = value >= 90 ? 'mint' : value >= 78 ? 'iris' : 'sun';
  return <Badge tone={tone}>{value}%</Badge>;
}

export function BarChart({ values, labels, height = 160, highlightLast = true, suffix = '' }) {
  const max = Math.max(...values) * 1.1;
  return (
    <div className="flex items-end gap-2" style={{ height }}>
      {values.map((v, i) => (
        <div key={i} className="group flex flex-1 flex-col items-center gap-1.5 h-full justify-end">
          <span className="text-[11px] font-semibold text-ink-500 opacity-0 group-hover:opacity-100 transition">{v}{suffix}</span>
          <div className={cx('w-full max-w-9 transition-all duration-500', highlightLast && i === values.length - 1 ? 'bg-brand-600' : 'bg-iris-100 group-hover:bg-iris-500/40')}
            style={{ height: `${(v / max) * 100}%` }} title={`${labels?.[i] ?? i + 1}: ${v}${suffix}`} />
          <span className="text-[11px] text-ink-500">{labels?.[i] ?? i + 1}</span>
        </div>
      ))}
    </div>
  );
}

export function Donut({ parts, size = 132 }) {
  const total = parts.reduce((s, p) => s + p.value, 0);
  const r = 52, c = 2 * Math.PI * r;
  let off = 0;
  return (
    <svg width={size} height={size} viewBox="0 0 132 132" role="img" aria-label="Biểu đồ tỷ lệ">
      <circle cx="66" cy="66" r={r} fill="none" stroke="var(--color-ink-100)" strokeWidth="10" />
      {parts.map((p, i) => {
        const len = (p.value / total) * c;
        const el = <circle key={i} cx="66" cy="66" r={r} fill="none" stroke={p.color} strokeWidth="10" strokeDasharray={`${len} ${c - len}`} strokeDashoffset={-off} transform="rotate(-90 66 66)" strokeLinecap="butt" />;
        off += len;
        return el;
      })}
      <text x="66" y="62" textAnchor="middle" className="fill-ink-900" style={{ font: '800 24px var(--font-display)' }}>{total}</text>
      <text x="66" y="80" textAnchor="middle" className="fill-ink-500" style={{ font: '500 11px var(--font-sans)' }}>tổng</text>
    </svg>
  );
}

export function Sparkline({ values, width = 96, height = 32, color = 'var(--color-brand-500)' }) {
  const max = Math.max(...values), min = Math.min(...values);
  const pts = values.map((v, i) => `${(i / (values.length - 1)) * width},${height - ((v - min) / (max - min || 1)) * (height - 4) - 2}`).join(' ');
  return <svg width={width} height={height} aria-hidden="true"><polyline points={pts} fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export function EmptyState({ icon = 'SearchX', title, desc, action }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-14 px-6 animate-fade-in">
      <div className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 text-brand-600"><Icon name={icon} size={26} /></div>
      <p className="text-lg font-bold text-ink-900">{title}</p>
      {desc && <p className="mt-1 max-w-sm text-sm text-ink-500">{desc}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

/* ---------- Toast ---------- */
const ToastCtx = createContext(() => {});
export const useToast = () => useContext(ToastCtx);
export function ToastProvider({ children }) {
  const [items, setItems] = useState([]);
  const push = useCallback((msg, tone = 'mint') => {
    const id = Math.random();
    setItems((x) => [...x, { id, msg, tone }]);
    setTimeout(() => setItems((x) => x.filter((i) => i.id !== id)), 2800);
  }, []);
  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div className="fixed bottom-5 left-1/2 z-[80] -translate-x-1/2 space-y-2" aria-live="polite">
        {items.map((t) => (
          <div key={t.id} className="flex items-center gap-2.5 rounded-[4px] bg-ink-900 px-4 py-3 text-sm font-medium text-white shadow-lift animate-fade-up">
            <span className={cx('grid h-6 w-6 place-items-center rounded-full', t.tone === 'danger' ? 'bg-brand-600' : 'bg-mint-600')}><Icon name={t.tone === 'danger' ? 'Trash2' : 'Check'} size={14} /></span>
            {t.msg}
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}
