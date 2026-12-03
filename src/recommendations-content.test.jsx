import { describe, expect, it } from 'vitest'
import { recommendations } from './content/recommendations.js'

// Texto original das recomendações, como o dono colou do LinkedIn: escrito aqui de novo (não importado do
// conteúdo) para que um retoque no texto de terceiros quebre o teste.
const PT = [
  [
    'Walter é um excelente profissional, proativo, tecnicamente competente e comprometido com suas entregas. Possui uma comunicação clara e objetiva, facilitando a colaboração entre equipes.',
    'Implementou importantes soluções de escalabilidade e monitoramento de recursos, contribuindo para a eficiência operacional e a redução de custos. Recomendo Walter pela sua competência técnica, capacidade de comunicação e compromisso com os resultados.',
  ],
  [
    'Tenho o prazer de trabalhar com Walter atualmente no Banco BTG Pactual. Ele é um profissional altamente comprometido com a qualidade de suas entregas e demonstra um cuidado genuíno em entender o impacto do seu trabalho na experiência dos usuários finais. Walter possui um conhecimento técnico sólido e é habilidoso em propor soluções que agregam valor ao time e ao projeto.',
    'Além de sua capacidade técnica, Walter se destaca pela sua excelente comunicação e por sua postura sênior, que inspira confiança e colaboração entre os colegas. Sua preocupação com o sucesso do time e sua dedicação em buscar sempre o melhor resultado fazem dele um profissional exemplar e um grande ativo para qualquer equipe. Recomendo Walter para qualquer desafio profissional!',
  ],
]

const EN = [
  [
    'Walter is an excellent professional: proactive, technically competent and committed to his deliveries. He communicates clearly and objectively, which makes collaboration between teams easier.',
    'He implemented important scalability and resource-monitoring solutions, contributing to operational efficiency and cost reduction. I recommend Walter for his technical competence, communication skills and commitment to results.',
  ],
  [
    "I have the pleasure of currently working with Walter at Banco BTG Pactual. He is a professional highly committed to the quality of his deliveries and shows genuine care in understanding the impact of his work on the end users' experience. Walter has solid technical knowledge and is skilled at proposing solutions that add value to the team and the project.",
    "Beyond his technical ability, Walter stands out for his excellent communication and his senior posture, which inspires trust and collaboration among colleagues. His concern for the team's success and his dedication to always seeking the best result make him an exemplary professional and a great asset to any team. I recommend Walter for any professional challenge!",
  ],
]

describe('conteúdo das recomendações', () => {
  it('são duas, na ordem do LinkedIn, com nome, linha de cargo e mês', () => {
    expect(recommendations.map((r) => r.name)).toEqual(['Matheus Roque Petrachin', 'Joana Nunes Wiedenhoft'])
    expect(recommendations.map((r) => r.headline)).toEqual([
      'Developer C#/.NET | Angular',
      'Analista de Testes e Qualidade de Software | QA | CTFL | Automação de testes | SDET',
    ])
    expect(recommendations.map((r) => r.date)).toEqual(['12/2026', '11/2024'])
  })

  it('cada item tem só nome, linha de cargo, mês e parágrafos (sem empresa nem link de perfil)', () => {
    for (const r of recommendations) expect(Object.keys(r).sort()).toEqual(['date', 'headline', 'name', 'paragraphs'])
  })

  it('o português é o texto original, parágrafo a parágrafo', () => {
    recommendations.forEach((r, i) => {
      expect(r.paragraphs).toHaveLength(PT[i].length)
      r.paragraphs.forEach((p, j) => expect(p.pt).toBe(PT[i][j]))
    })
  })

  it('o inglês é a tradução revisada, parágrafo a parágrafo', () => {
    recommendations.forEach((r, i) => {
      r.paragraphs.forEach((p, j) => expect(p.en).toBe(EN[i][j]))
    })
  })
})
