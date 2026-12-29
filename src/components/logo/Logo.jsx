import { Link } from 'react-router-dom'
import './logo.css'

/* A altura vem da variável --altura-logo, definida por quem usa o componente */
export default function Logo({ className = '' }) {
  return (
    <Link className={`logo ${className}`} to="/">
      <img src="/logo2.webp" alt="Casa do Oleiro, página inicial" />
    </Link>
  )
}
