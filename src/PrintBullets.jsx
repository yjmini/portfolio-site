// Authored evidence points, never split mechanically on punctuation (dates, decimals, filenames)
export default function PrintBullets({ points, className = '' }) {
  const items = Array.isArray(points) ? points : [points]
  return <ul className={`print-points ${className}`}>
    {items.filter(Boolean).map(point => <li key={point}>{point}</li>)}
  </ul>
}
