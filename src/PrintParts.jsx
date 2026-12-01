import { totalPages } from './printPlan'
export { asset } from './printPlan' // eslint-disable-line react-refresh/only-export-components

export function Sheet({ page, label, className = '', children }) {
  return <section className={`portfolio-sheet ${className}`} aria-label={label} data-page={page}>
    <div className="sheet-content">{children}</div>
    <footer className="portfolio-page-footer"><span>윤정민 / ROBOT SOFTWARE</span><span>{String(page).padStart(2, '0')} / {String(totalPages).padStart(2, '0')}</span></footer>
  </section>
}
export function RecognitionList({ items }) {
  return <ul className="recognition-list">{items.map(([name, meta]) => <li key={name}><span>{name}</span><small>{meta}</small></li>)}</ul>
}
