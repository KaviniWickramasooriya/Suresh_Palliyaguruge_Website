import Placeholder from './Placeholder';

const files = import.meta.glob('../assets/images/acting/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
export const find = (name: string) => Object.entries(files).find(([path]) => path.split('/').pop()!.replace(/\.\w+$/, '').toLowerCase() === name)?.[1];

/** Shows assets/images/acting/<name>.* when it exists, otherwise a placeholder. */
export default function ActingStill({ name, label, className = '' }: { name: string; label: string; className?: string }) {
  const src = find(name);
  return src
    ? <img className={`still ${className}`} src={src} alt={label} loading="lazy" decoding="async" />
    : <Placeholder label={label} className={className} />;
}
