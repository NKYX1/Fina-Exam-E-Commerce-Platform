export default function EmptyState({ title='Nothing here yet', subtitle='Try changing your filters or come back later.', cta=null }){
  return (
    <div className="empty">
      <h3 style={{marginTop:0}}>{title}</h3>
      <p className="muted" style={{marginTop:6}}>{subtitle}</p>
      {cta ? <div style={{marginTop:12}}>{cta}</div> : null}
    </div>
  )
}
