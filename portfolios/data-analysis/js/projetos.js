// Projetos de Análise de Dados — somente projetos reais (dashboards publicados, repositórios públicos e experiência profissional)
const PBI = "https://app.powerbi.com/view?r=";

export const projetos = [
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
    descricao: "Experiência profissional (2021–2022): dashboards em Power BI e Qlik Sense para acompanhamento das capacitações da Escola de Contas do TCE-MA, com mashups Qlik integrados ao portal institucional de dados (acesso restrito).",
    imagem: "",
    tipo: "imagem",
    conteudo: "",
    linkLive: "",
    linkRepo: "",
    tecnologias: ["Power BI", "Qlik Sense", "ETL"]
  },
  {
    titulo: "Análise de Dados de COVID-19",
    descricao: "Análise da evolução da pandemia: casos confirmados, óbitos, recuperações e vacinação ao longo do tempo, com comparação entre regiões e gráficos de séries temporais.",
    imagem: "./images/covid19.jpg",
    tipo: "imagem",
    conteudo: "./images/covid19.jpg",
    linkLive: "",
    linkRepo: "https://github.com/LuiSilvak/COVID-19_Data_Analysis",
    tecnologias: ["Python", "Pandas", "Matplotlib"]
  },
  {
    titulo: "Analisador de Tráfego Web",
    descricao: "Métricas de comportamento de usuários em um site: visitas, páginas mais acessadas, tempo médio de sessão e origem do tráfego (orgânico, direto, redes sociais, anúncios).",
    imagem: "./images/trafego-web.jpg",
    tipo: "imagem",
    conteudo: "./images/trafego-web.jpg",
    linkLive: "",
    linkRepo: "https://github.com/LuiSilvak/Web-Traffic_Analyzer",
    tecnologias: ["Python", "Pandas", "Matplotlib"]
  }
];
