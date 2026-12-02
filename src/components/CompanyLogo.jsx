import { assetUrl } from '../assetUrl.js'
import './company-logo.css'

// Logo quadrada de uma empresa (caminho de src/content/companies.js). `alt` vazio: o nome da empresa
// sempre aparece em texto ao lado.
export function CompanyLogo({ src, size = 40 }) {
  return <img className="company-logo" src={assetUrl(src)} alt="" width={size} height={size} loading="lazy" />
}
