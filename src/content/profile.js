import { companyLogos } from './companies.js'

// Dados pessoais e do topo do site. Campos `null` não aparecem na página:
// preencha quando tiver o arquivo (ponha em public/) ou o texto.
export const profile = {
  name: 'Walter Dalla Torre Neto',
  email: 'walterdallaprofissional@gmail.com',
  linkedin: 'https://linkedin.com/in/walter-dalla',
  linkedinHandle: 'in/walter-dalla',
  github: 'https://github.com/Walter-Dalla',
  githubHandle: 'Walter-Dalla',
  location: 'São Paulo, BR',
  timezone: 'UTC−3',
  // Retrato 4:5, ex.: '/img/walter.jpg'.
  photo: null,
  tagline: {
    pt: 'Engenheiro de Software Sênior & Arquiteto de Sistemas',
    en: 'Senior Software Engineer & Systems Architect',
  },
  pitch: {
    pt: 'Construo sistemas que custam menos, respondem mais rápido e não param.',
    en: "I build systems that cost less, respond faster and don't go down.",
  },
  // Disponibilidade mostrada no hero do Início e em Contato. `null` esconde a frase.
  availability: {
    pt: 'Aberto a propostas · remoto · PJ ou CLT',
    en: 'Open to offers · remote · contractor or full-time',
  },
}

// Empresa pela qual presto serviços como PJ. `null` esconde os blocos em Currículo e Contato.
export const company = {
  name: 'Walter Serviços de Arquitetura de Software LTDA',
  cnpj: '62.427.598/0001-57',
  location: 'São Paulo-SP',
  activity: {
    pt: 'Desenvolvimento e licenciamento de programas de computador customizáveis (CNAE 6202-3/00).',
    en: 'Development and licensing of customizable software (CNAE 6202-3/00).',
  },
  text: {
    pt: 'Minha empresa de arquitetura de software, pela qual atendo clientes como PJ — no Brasil e no exterior — em arquitetura, backend, DevOps e engenharia orientada por IA. Clientes: Qyon, AgileEngine (EUA) e Andelph Group.',
    en: 'My software architecture company, through which I serve clients as a contractor — in Brazil and abroad — in architecture, backend, DevOps and AI-driven engineering. Clients: Qyon, AgileEngine (USA) and Andelph Group.',
  },
}

// PDFs do currículo, servidos de public/cv/.
export const resumePdf = {
  pt: '/cv/walter-dalla-cv-pt.pdf',
  en: '/cv/walter-dalla-cv-en.pdf',
  // Data da última atualização dos PDFs, ex.: { pt: '05/2026', en: '05/2026' }.
  updated: { pt: '12/2026', en: '12/2026' },
}

// Faixa "Onde atuei" do Início, abaixo do hero: a logo e o nome de cada empresa, sem links.
// `name` é texto ou `{ pt, en }` quando muda com o idioma; `logo` vem de src/content/companies.js.
export const workedAt = [
  { name: 'BTG Pactual', logo: companyLogos.btg },
  { name: { pt: 'Linx (Grupo Stone)', en: 'Linx (Stone Group)' }, logo: companyLogos.linx },
  { name: 'AgileEngine', logo: companyLogos.agileengine },
  { name: 'Qyon', logo: companyLogos.qyon },
  { name: 'Act Digital', logo: companyLogos.actDigital },
  { name: 'Ez.Devs', logo: companyLogos.ezDevs },
  { name: 'Assertiva', logo: companyLogos.assertiva },
]

// `value` é texto ou `{ pt, en }` quando a notação do número muda com o idioma.
export const metrics = [
  {
    value: { pt: '7s→4,5s', en: '7s→4.5s' },
    label: {
      pt: 'P95 do antifraude do PIX, dentro do limite de 5s do Banco Central',
      en: "PIX fraud-screening P95, within the Central Bank's 5s limit",
    },
    source: 'BTG Pactual · 2023–25',
  },
  {
    value: '−23%',
    label: { pt: 'custos de AWS', en: 'AWS costs' },
    source: 'Qyon · 2025–26',
  },
  {
    value: '6',
    label: { pt: 'projetos feitos com arquitetura robusta + IA coding', en: 'projects built with robust architecture + AI coding' },
    source: 'Projetos · 2023–26',
  },
  {
    value: '7→1',
    label: { pt: 'dias entre o chamado técnico e a correção em produção', en: 'days from technical ticket to production fix' },
    source: 'BTG Pactual · 2023–25',
  },
]
