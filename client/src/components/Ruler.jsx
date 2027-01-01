// 8.5in US Letter at 96px/in = 816px, with 1in (96px) left and right margins.
const TOTAL_EIGHTHS = 68; // 8.5 * 8

export default function Ruler({ zoom = 100 }) {
  const scale = zoom / 100;
  const pagePx = 816 * scale;
  const marginPx = 96 * scale;

  return (
    <div className="ruler-bar" aria-hidden="true">
      <div className="ruler-track" style={{ width: `${pagePx}px` }}>
        <div className="ruler-margin ruler-margin-left" style={{ width: `${marginPx}px` }} />
        <div className="ruler-margin ruler-margin-right" style={{ width: `${marginPx}px` }} />
        <div className="ruler-ticks">
          {Array.from({ length: TOTAL_EIGHTHS + 1 }, (_, i) => {
            const left = (i / TOTAL_EIGHTHS) * 100;
            const isInch = i % 8 === 0;
            const isHalf = i % 4 === 0 && !isInch;
            const relInch = (i - 8) / 8;
            const showLabel = isInch && relInch > 0 && relInch < 7;
            return (
              <span
                key={i}
                className={`ruler-tick ${isInch ? 'is-inch' : isHalf ? 'is-half' : 'is-eighth'}`}
                style={{ left: `${left}%` }}
              >
                {showLabel && <span className="ruler-num">{relInch}</span>}
              </span>
            );
          })}
        </div>
        <span className="ruler-marker ruler-marker-left" style={{ left: `${marginPx}px` }} />
        <span className="ruler-marker ruler-marker-right" style={{ right: `${marginPx}px` }} />
      </div>
    </div>
  );
}
