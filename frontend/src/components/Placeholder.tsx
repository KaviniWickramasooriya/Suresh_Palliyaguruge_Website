const files = import.meta.glob('../assets/images/slots/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const find = (name: string) => Object.entries(files).find(([path]) => path.split('/').pop()!.replace(/\.\w+$/, '').toLowerCase() === name)?.[1];

/**
 * A photo slot. Shows assets/images/slots/<name>.* when that file exists, otherwise a placeholder.
 * <name> is the label in lower case with dashes, e.g. "Early years" -> early-years.
 */
export default function Placeholder({ label, className = '' }: { label: string; className?: string }) {
  const src = find(label.toLowerCase().replaceAll(' ', '-'));
  if (src) return <div className={`placeholder filled ${className}`}><img src={src} alt={label} loading="lazy" decoding="async" /></div>;
  return <div className={`placeholder ${className}`} role="img" aria-label={`Photograph to come: ${label}`}><span>{label}</span><small>Photograph to come</small></div>;
}
