function Card({ className = '', children }) {
  return (
    <div
      className={`rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 dark:bg-slate-800/80 dark:ring-slate-700 ${className}`}
    >
      {children}
    </div>
  )
}

export default Card
