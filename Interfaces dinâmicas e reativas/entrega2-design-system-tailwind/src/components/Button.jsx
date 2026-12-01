// As classes ficam num objeto com nomes completos. O Tailwind só gera o que
// consegue ler como texto no código, então `bg-${cor}-600` NÃO funcionaria.
const variantes = {
  primary: 'bg-indigo-600 text-white hover:bg-indigo-700 focus:ring-indigo-300',
  secondary: 'bg-slate-200 text-slate-800 hover:bg-slate-300 focus:ring-slate-300',
  danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-300',
}

const tamanhos = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-base',
  lg: 'px-6 py-3 text-lg',
}

function Button({ variant = 'primary', size = 'md', children, ...rest }) {
  return (
    <button
      className={`rounded-lg font-medium transition focus:outline-none focus:ring-4 disabled:cursor-not-allowed disabled:opacity-50 ${variantes[variant]} ${tamanhos[size]}`}
      {...rest}
    >
      {children}
    </button>
  )
}

export default Button
