// Projetos de Análise de Dados — somente projetos reais (dashboards publicados, repositórios públicos e experiência profissional)
const PBI = "https://app.powerbi.com/view?r=";

export const projetos = [
  {
    titulo: "Preço dos Combustíveis no Maranhão (2024–2026)",
    descricao: "1,4 milhão de preços da ANP (dados abertos): a gasolina subiu 25% no estado, o diesel subiu R$ 1,52 em 6 semanas e devolveu só 18% depois, e o etanol não compensou em nenhum mês. Relatório completo e código reproduzível.",
    imagem: "./images/combustiveis-maranhao.jpg",
    tipo: "imagem",
    conteudo: "./images/combustiveis-maranhao.jpg",
    linkLive: "https://luisilvak.github.io/combustiveis-maranhao/",
    linkRepo: "https://github.com/LuiSilvak/combustiveis-maranhao",
    tecnologias: ["Python", "Pandas", "Matplotlib", "Dados Abertos"]
  },
  {
    titulo: "Dashboard de Vendas (Power BI)",
    descricao: "Painel com quantidade vendida, faturamento total e ticket médio, evolução das vendas por data e quebras por região, categoria e produto, com filtros de produto, vendedor e região. Dados simulados.",
    imagem: "./images/powerbi-vendas.jpg",
    tipo: "iframe",
    conteudo: PBI + "eyJrIjoiZmZkMDhiNWMtNTRiNS00ZGFkLTk3MDAtODM4NmZjZWU0MmJlIiwidCI6ImVjNmU0N2QyLWEwNGMtNGQ2Yy1iZjhmLWQ4ZWQyNzg1NzQ5YiJ9",
    linkLive: PBI + "eyJrIjoiZmZkMDhiNWMtNTRiNS00ZGFkLTk3MDAtODM4NmZjZWU0MmJlIiwidCI6ImVjNmU0N2QyLWEwNGMtNGQ2Yy1iZjhmLWQ4ZWQyNzg1NzQ5YiJ9",
    linkRepo: "https://github.com/LuiSilvak/portfolio-powerbi",
    tecnologias: ["Power BI", "DAX", "KPIs"]
  },
  {
    titulo: "Chamados de Suporte Técnico (Power BI)",
    descricao: "Acompanhamento de chamados com tempo médio de resolução, total de chamados e satisfação média, distribuição por status e tipo, evolução por data de abertura e tabela por responsável. Dados simulados.",
    imagem: "./images/powerbi-chamados.jpg",
    tipo: "iframe",
    conteudo: PBI + "eyJrIjoiZWEzNGNlOWYtNmMzYS00YmJlLWE3MmUtZDkwNDllY2EyNDY3IiwidCI6ImVjNmU0N2QyLWEwNGMtNGQ2Yy1iZjhmLWQ4ZWQyNzg1NzQ5YiJ9",
    linkLive: PBI + "eyJrIjoiZWEzNGNlOWYtNmMzYS00YmJlLWE3MmUtZDkwNDllY2EyNDY3IiwidCI6ImVjNmU0N2QyLWEwNGMtNGQ2Yy1iZjhmLWQ4ZWQyNzg1NzQ5YiJ9",
    linkRepo: "https://github.com/LuiSilvak/portfolio-powerbi",
    tecnologias: ["Power BI", "DAX", "KPIs"]
  },
  {
    titulo: "Participantes e Conclusões de Cursos (Power BI)",
    descricao: "Indicadores de capacitação: total de participantes, conclusões e avaliação média, conclusões por curso e por módulo e evolução das inscrições, com filtros de status, curso e módulo. Dados simulados.",
    imagem: "./images/powerbi-treinamentos.jpg",
    tipo: "iframe",
    conteudo: PBI + "eyJrIjoiYzEzMmNhOTQtZTVhNy00NDZhLWIyOTYtNzNjYTc1Mjk1ZjhkIiwidCI6ImVjNmU0N2QyLWEwNGMtNGQ2Yy1iZjhmLWQ4ZWQyNzg1NzQ5YiJ9",
    linkLive: PBI + "eyJrIjoiYzEzMmNhOTQtZTVhNy00NDZhLWIyOTYtNzNjYTc1Mjk1ZjhkIiwidCI6ImVjNmU0N2QyLWEwNGMtNGQ2Yy1iZjhmLWQ4ZWQyNzg1NzQ5YiJ9",
    linkRepo: "https://github.com/LuiSilvak/portfolio-powerbi",
    tecnologias: ["Power BI", "DAX", "KPIs"]
  },
  {
    titulo: "Desempenho de Alunos (Power BI)",
    descricao: "Painel escolar com média geral das notas, melhor desempenho e frequência, desempenho por matéria, evolução das notas no tempo e tabela por aluno e matéria. Dados simulados.",
    imagem: "./images/powerbi-alunos.jpg",
    tipo: "iframe",
    conteudo: PBI + "eyJrIjoiM2M0NjE5ZWEtODk0Yy00MDM3LThmODMtNzViNWUwNDA4ZmZmIiwidCI6ImVjNmU0N2QyLWEwNGMtNGQ2Yy1iZjhmLWQ4ZWQyNzg1NzQ5YiJ9",
    linkLive: PBI + "eyJrIjoiM2M0NjE5ZWEtODk0Yy00MDM3LThmODMtNzViNWUwNDA4ZmZmIiwidCI6ImVjNmU0N2QyLWEwNGMtNGQ2Yy1iZjhmLWQ4ZWQyNzg1NzQ5YiJ9",
    linkRepo: "https://github.com/LuiSilvak/portfolio-powerbi",
    tecnologias: ["Power BI", "DAX", "KPIs"]
  },
  {
    titulo: "Dashboards Gerenciais — TCE-MA (ESCEX)",
    descricao: "Experiência profissional (2021–2025): dashboards em Power BI e Qlik Sense para acompanhamento das capacitações da Escola Superior de Controle Externo (ESCEX) do TCE-MA, com mashups Qlik integrados ao portal institucional de dados (acesso restrito).",
    imagem: "",
    tipo: "imagem",
    conteudo: "",
    linkLive: "",
    linkRepo: "",
    tecnologias: ["Power BI", "Qlik Sense", "ETL"]
  }
];
