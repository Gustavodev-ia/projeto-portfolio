export const projetos = [
  {
    titulo: "Travel Flow — Sistema de Gestão de Cotações",
    descricao:
      "Sistema full stack em produção para gestão de cotações de agentes de viagens, atualmente em uso real por uma agência, com integração a múltiplas companhias aéreas.",

    tecnologias: [
      "Node.js",
      "Express",
      "MySQL",
      "Next.js",
      "Tailwind CSS",
      "Docker",
      "Terraform"
    ],

    detalhes: [
      "Arquitetura completa: backend, frontend e infraestrutura",
      "Integração com múltiplas companhias aéreas",
      "Containerização com Docker",
      "Infraestrutura provisionada com Terraform",
      "Deploy em produção (Render + Vercel)"
    ],

    github: "", // código privado — projeto para cliente real
    demo: "", // adicionar link do vídeo de demonstração quando gravar
    privado: true, // flag pra você tratar esse card diferente no componente (ex: mostrar nota em vez de botão GitHub)
    destaque: true // opcional: pra estilizar como projeto principal
  },

  {
    titulo: "Blog com Painel Admin",
    descricao:
      "Sistema completo de blog com autenticação de usuários e painel administrativo para criação e gerenciamento de posts.",

    tecnologias: [
      "Node.js",
      "Express",
      "Sequelize",
      "MySQL",
      "JWT",
      "Next.js"
    ],

    detalhes: [
      "Cadastro e login de usuários",
      "Autenticação com JWT",
      "Criação e gerenciamento de posts",
      "Painel administrativo",
      "API REST com Express"
    ],

    github: "https://github.com/Gustavodev-ia/Projeto-Blog-Administrativo",
    demo: "" // ⚠️ era "https://seu-projeto.vercel.app" (placeholder) — corrigir ou deixar vazio até ter link real
  },

  {
    titulo: "Calculadora de Gorjeta",
    descricao:
      "Aplicativo mobile desenvolvido em React Native para calcular automaticamente o valor da gorjeta em contas de restaurantes.",

    tecnologias: [
      "React Native",
      "Expo",
      "JavaScript",
      "Hooks"
    ],

    detalhes: [
      "Inserção do valor da conta",
      "Seleção de porcentagem de gorjeta",
      "Cálculo automático do valor total",
      "Exibição da gorjeta separadamente",
      "Interface responsiva"
    ],

    github: "https://github.com/Gustavodev-ia/Calculadora-de-Gorjeta-",
    demo: ""
  },

  {
    titulo: "Biblioteca Web",
    descricao:
      "Sistema web completo para gerenciamento de biblioteca com cadastro de livros e movimentação.",

    tecnologias: [
      "NestJS",
      "MySQL",
      "Next.js",
      "Railway"
    ],

    detalhes: [
      "Cadastro de livros",
      "Movimentação de empréstimos",
      "API REST com NestJS",
      "Banco de dados MySQL",
      "Deploy backend no Railway"
    ],

    github: "https://github.com/Gustavodev-ia/biblioteca-web",
    demo: "https://biblioteca-web-omega.vercel.app/"
  },

  {
    titulo: "App IMC - React Native",
    descricao:
      "Aplicativo mobile desenvolvido em aula para introdução ao React Native utilizando Expo.",

    tecnologias: [
      "React Native",
      "Expo",
      "JavaScript"
    ],

    detalhes: [
      "Inserção de peso e altura",
      "Cálculo do IMC",
      "Exibição do resultado com Alert",
      "Projeto simples ideal para iniciantes"
    ],

    github: "https://github.com/Gustavodev-ia/nome-do-repo-do-imc", // ⚠️ estava apontando só pro perfil geral — trocar pelo repo específico
    demo: ""
  }
]