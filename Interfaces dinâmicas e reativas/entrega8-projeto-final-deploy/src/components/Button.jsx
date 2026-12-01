const variantes = {
  primary:
    'bg-indigo-600 text-white shadow-sm shadow-indigo-600/30 hover:bg-indigo-700 focus-visible:ring-indigo-300',
  secondary:
    'bg-white text-slate-700 ring-1 ring-inset ring-slate-200 hover:bg-slate-50 dark:bg-slate-800 dark:text-slate-100 dark:ring-slate-700 dark:hover:bg-slate-700 focus-visible:ring-slate-300',
  light:
    'bg-white text-indigo-700 shadow-sm hover:bg-indigo-50 focus-visible:ring-white/50',
  ghost: 'text-slate-700 hover:bg-slate-200/70 dark:text-slate-200 dark:hover:bg-slate-700/70 focus-visible:ring-slate-300',
}

function Button({ variant = 'primary', className = '', children, ...rest }) {
  return (
    <button
      className={`rounded-xl px-4 py-2 text-sm font-semibold transition duration-150 focus:outline-none focus-visible:ring-4 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100 ${variantes[variant]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
}

export default Button
