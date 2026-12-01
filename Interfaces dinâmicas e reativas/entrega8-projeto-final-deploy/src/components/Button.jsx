const variantes = {
  primary: 'bg-indigo-600 text-white hover:bg-indigo-700 focus-visible:ring-indigo-300',
  secondary:
    'bg-slate-200 text-slate-800 hover:bg-slate-300 dark:bg-slate-700 dark:text-slate-100 dark:hover:bg-slate-600 focus-visible:ring-slate-300',
  ghost: 'text-slate-700 hover:bg-slate-200 dark:text-slate-200 dark:hover:bg-slate-700 focus-visible:ring-slate-300',
}

function Button({ variant = 'primary', className = '', children, ...rest }) {
  return (
    <button
      className={`rounded-lg px-4 py-2 text-sm font-medium transition focus:outline-none focus-visible:ring-4 disabled:cursor-not-allowed disabled:opacity-50 ${variantes[variant]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
}

export default Button
