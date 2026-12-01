import { useTheme } from '../hooks/useTheme'
import Button from './Button'

function ThemeToggle() {
  const { tema, alternar } = useTheme()
  const escuro = tema === 'escuro'

  return (
    <Button variant="ghost" onClick={alternar} aria-label={`Ativar tema ${escuro ? 'claro' : 'escuro'}`}>
      {escuro ? '☀️ Claro' : '🌙 Escuro'}
    </Button>
  )
}

export default ThemeToggle
