// Conteúdo conferido com o currículo e o perfil do GitHub (dez. 2026).
// `link: null` + `fechado: true` = projeto sem repositório público.
export const projetos = [
  {
    id: 'agiliza-transparencia',
    nome: 'Agiliza Transparência',
    tag: 'STC/MA',
    descricao:
      'Plataforma que substitui a coleta manual, em planilhas, de dados de transparência entre a Secretaria e mais de 60 órgãos do Maranhão.',
    descricaoLonga:
      'Desenvolvimento full-stack no Oxygeni Hub (CEUMA), em parceria com a Secretaria de Transparência e Controle do Maranhão. Modelei a estrutura de dados e o controle de acesso (três perfis e login único institucional) e construí a fundação full-stack: rotas, páginas e testes de domínio. Cada ciclo de coleta tem prazo por unidade, revisão opcional por um ponto focal e uma trilha de auditoria em que nenhum registro é sobrescrito.',
    stack: ['Laravel', 'React', 'PostgreSQL', 'Keycloak', 'Docker'],
    cor: 'cyan',
    icone: '🏛️',
    link: null,
    demo: null,
    fechado: true,
  },
  {
    id: 'safework',
    nome: 'SafeWork',
    tag: 'FUNDADOR',
    descricao:
      'Analisa imagens de CCTV do cliente, detecta a ausência de EPIs e gera um relatório de conformidade em segurança do trabalho.',
    descricaoLonga:
      'Como fundador e CEO, lidero a empresa, a equipe e o produto, e construí o backend: da ingestão do vídeo à detecção com YOLO11 em GPU serverless, passando por API, banco de dados e automações. A falta de capacete é uma regra derivada das classes pessoa, cabeça e capacete, para ninguém ser apontado só porque o modelo não viu um chapéu. O modelo de detecção é do co-fundador.',
    stack: ['Python', 'YOLO11', 'FastAPI', 'PostgreSQL', 'n8n', 'Docker'],
    cor: 'neon',
    icone: '🛡️',
    link: null,
    demo: null,
    fechado: true,
  },
  {
    id: 'ouvidoria-mpma',
    nome: 'Ouvidoria MP/MA no WhatsApp',
    tag: 'FREELANCER',
    descricao:
      'Chatbot de primeiro atendimento da Ouvidoria do Ministério Público do Maranhão, na API oficial do WhatsApp.',
    descricaoLonga:
      'Uma máquina de estados conduz o cidadão pelo consentimento da LGPD, pela escolha entre atendimento identificado, sigiloso ou anônimo, pela coleta validada dos dados, pelo relato com anexos e por uma revisão antes do envio. O Redis guarda a sessão por três horas, descarta mensagens duplicadas e usa um lock distribuído para que mensagens simultâneas não corrompam a conversa.',
    stack: ['n8n', 'WhatsApp Cloud API', 'Redis'],
    cor: 'esmeralda',
    icone: '💬',
    link: null,
    demo: null,
    fechado: true,
  },
  {
    id: 'analista-pedidos-ia',
    nome: 'Analista de pedidos com IA',
    tag: 'IA',
    descricao:
      'Agente que responde em português perguntas de negócio sobre os pedidos de um restaurante, com SQL somente leitura.',
    descricaoLonga:
      'Usa tool calling e SQL somente leitura em cinco camadas de segurança, gera um relatório semanal e tem painel Streamlit no ar. Avaliado em 3 rodadas com 25 perguntas: acertou as 22 objetivas e errou as 3 ambíguas (88% no geral). Dados sintéticos, só para demonstração.',
    stack: ['Python', 'SQLite', 'Streamlit', 'LLM'],
    cor: 'roxo',
    icone: '🤖',
    link: 'https://github.com/EnzoFrazao/analista-pedidos-ia',
    demo: 'https://pedidoai.streamlit.app/',
    fechado: false,
  },
  {
    id: 'agenda-inteligente',
    nome: 'Agenda Inteligente',
    tag: 'AUTOMAÇÃO',
    descricao: 'Workflow que lê o cartaz de um evento recebido por e-mail e cria o evento no Google Agenda.',
    descricaoLonga:
      'Um LLM de visão (Gemini) lê o cartaz, regras em código validam os campos e o fluxo avisa se houver choque de horário antes de criar o evento no Google Agenda e responder ao remetente. Testado em execuções reais com 3 cartazes e 1 anexo corrompido, criados para o desenvolvimento.',
    stack: ['n8n', 'Gemini', 'Google Calendar', 'Gmail'],
    cor: 'laranja',
    icone: '📅',
    link: 'https://github.com/EnzoFrazao/agenda-inteligente-n8n',
    demo: null,
    fechado: false,
  },
  {
    id: 'guara',
    nome: 'KaizenDO Vale · GUARÁ',
    tag: 'LÍDER',
    descricao:
      'Posição em tempo real das equipes do pátio ferroviário da Estrada de Ferro Carajás, no desafio KaizenDO da Vale.',
    descricaoLonga:
      'Liderei a equipe na imersão de 5 dias. O problema: não se sabe onde cada maquinista e manobrista está nos 13 km do pátio. A solução: etiquetas ESP32 com GPS enviam a posição a um Raspberry Pi, e um painel web em Next.js com Leaflet mostra quem chega mais rápido a cada frente de trabalho (dados ilustrativos).',
    stack: ['TypeScript', 'Next.js', 'ESP32', 'Raspberry Pi'],
    cor: 'ambar',
    icone: '🚆',
    link: 'https://github.com/EnzoFrazao/guara-app',
    demo: null,
    fechado: false,
  },
]
