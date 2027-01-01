const PALETTE = [
  '#1a73e8',
  '#188038',
  '#d93025',
  '#9334e6',
  '#e37400',
  '#007b83',
  '#c5221f',
  '#1967d2',
];

function colorFor(seed = '') {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) hash = (hash * 31 + seed.charCodeAt(i)) | 0;
  return PALETTE[Math.abs(hash) % PALETTE.length];
}

export function Avatar({ name = '?', email = '', size = 32, className = '', title }) {
  const initial = (name || email || '?').trim().charAt(0).toUpperCase();
  const bg = colorFor(email || name);
  return (
    <span
      className={`avatar ${className}`}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.44), backgroundColor: bg }}
      title={title || (email ? `${name} (${email})` : name)}
      aria-label={name}
    >
      {initial}
    </span>
  );
}

export function AvatarStack({ people = [], max = 3 }) {
  if (!people.length) return null;
  const shown = people.slice(0, max);
  const extra = people.length - shown.length;
  return (
    <div className="avatar-stack" aria-label="Collaborators">
      {shown.map((p) => (
        <Avatar
          key={p._id || p.id || p.email}
          name={p.name}
          email={p.email}
          size={28}
          className="avatar-ring"
          title={`${p.name}${p.role ? ` (${p.role})` : ''}`}
        />
      ))}
      {extra > 0 && (
        <span className="avatar avatar-ring avatar-more" style={{ width: 28, height: 28 }}>
          +{extra}
        </span>
      )}
    </div>
  );
}
