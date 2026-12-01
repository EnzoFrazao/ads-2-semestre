// As classes ficam num objeto com nomes completos. O Tailwind só gera o que
// consegue ler como texto no código, então `bg-${cor}-600` NÃO funcionaria.
const variantes = {
  primary:
    'bg-indigo-600 text-white shadow-sm shadow-indigo-600/30 hover:bg-indigo-700 focus-visible:ring-indigo-300',
  secondary: 'bg-slate-100 text-slate-800 ring-1 ring-inset ring-slate-200 hover:bg-slate-200 focus-visible:ring-slate-300',
  danger: 'bg-red-600 text-white shadow-sm shadow-red-600/30 hover:bg-red-700 focus-visible:ring-red-300',
}

const tamanhos = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-base',
  lg: 'px-6 py-3 text-lg',
}

function Button({ variant = 'primary', size = 'md', children, ...rest }) {
  return (
    <button
      className={`rounded-lg font-semibold transition duration-150 focus:outline-none focus-visible:ring-4 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100 ${variantes[variant]} ${tamanhos[size]}`}
      {...rest}
    >
      {children}
    </button>
  )
}

export default Button
