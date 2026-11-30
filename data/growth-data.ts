import type { Project } from "@/types";

export const growthData: Project = {
  id: "growth-data",
  title: "GROWTH & DATA",
  status: {
    fr: "Prototype en développement",
    en: "Prototype in development",
    pt: "Protótipo em desenvolvimento",
  },
  image: {
    src: "/images/projects/growth-data-logo.svg",
    alt: {
      fr: "Logo GROWTH & DATA : courbe blanche et point orange sur fond bleu.",
      en: "GROWTH & DATA logo: a white curve and an orange dot on a blue background.",
      pt: "Logótipo GROWTH & DATA: curva branca e ponto laranja sobre fundo azul.",
    },
    width: 280,
    height: 280,
  },
  accentColor: "#365c49",
  acquiredSkills: ["Python", "SQL / SQLite", "PySide6", "Analyse de données", "Visualisation de données"],
  secondaryTechnologies: ["pytest", "uv", "PyInstaller"],
  content: {
    fr: {
      summary: [
        "Je développe GROWTH & DATA pour aider les clubs à suivre la croissance et les capacités physiques de leurs jeunes footballeurs. L’ambition : rapprocher ces données de ce que le staff observe à l’entraînement et en match, pour mieux accompagner chaque joueur.",
      ],
      intro: "Un joueur progresse aux tests physiques. Retrouve-t-on cette progression dans son jeu ?",
      sections: [
        {
          title: "Comprendre la progression de chaque joueur",
          paragraphs: [
            "Est-il plus à l’aise dans les duels ? Parvient-il à répéter ses efforts jusqu’en fin de match ? GROWTH & DATA part de ces questions concrètes pour aider les préparateurs physiques et les éducateurs à suivre le développement des jeunes footballeurs.",
          ],
        },
        {
          title: "Des bilans individuels dans la durée",
          paragraphs: [
            "Le logiciel rassemble les mesures de croissance et les résultats des tests physiques dans un bilan individuel. Le staff peut retrouver les mesures précédentes, visualiser leur évolution et suivre le joueur dans la durée.",
          ],
        },
        {
          title: "La prochaine étape : les observations du terrain",
          paragraphs: [
            "La prochaine étape consiste à intégrer les observations du terrain. Elles permettront de mettre les résultats physiques en perspective avec les situations vécues à l’entraînement et en match, puis de reprendre ces observations lors du bilan suivant.",
          ],
        },
        {
          title: "Un outil au service du staff",
          paragraphs: [
            "Mon objectif est de construire un outil utile au quotidien : faciliter les échanges entre les membres du staff, préparer des bilans plus complets et mieux individualiser l’accompagnement des joueurs.",
          ],
        },
      ],
      conclusion: "La démonstration actuelle présente le suivi de la croissance et des tests physiques à partir des données fictives de PROTO CLUB.",
    },
    en: {
      summary: [
        "I am developing GROWTH & DATA to help clubs monitor the growth and physical abilities of their young footballers. The aim is to connect these measurements with what staff observe in training and matches, so they can better support each player.",
      ],
      intro: "A player improves in physical tests. Does that improvement carry over into their game?",
      sections: [
        {
          title: "Understanding each player’s progress",
          paragraphs: [
            "Are they more comfortable in duels? Can they sustain repeated efforts until the end of a match? GROWTH & DATA starts with these practical questions to help fitness coaches and youth coaches follow young footballers’ development.",
          ],
        },
        {
          title: "Individual reports over time",
          paragraphs: [
            "The software brings growth measurements and physical test results together in an individual report. Staff can retrieve previous measurements, visualise changes and follow the player’s progress over time.",
          ],
        },
        {
          title: "The next step: observations on the pitch",
          paragraphs: [
            "The next step is to incorporate observations from the pitch. These will help staff put physical test results into the context of training and match situations, then revisit those observations at the next review.",
          ],
        },
        {
          title: "A practical tool for staff",
          paragraphs: [
            "My goal is to build a useful everyday tool: making it easier for staff to share information, prepare more complete reviews and tailor their support to each player.",
          ],
        },
      ],
      conclusion: "The current demo presents growth and physical test tracking using fictional data from PROTO CLUB.",
    },
    pt: {
      summary: [
        "Estou a desenvolver GROWTH & DATA para ajudar os clubes a acompanhar o crescimento e as capacidades físicas dos seus jovens futebolistas. A ambição é relacionar estes dados com o que a equipa técnica observa nos treinos e nos jogos, para acompanhar melhor cada jogador.",
      ],
      intro: "Um jogador melhora nos testes físicos. Essa evolução também se reflete no seu jogo?",
      sections: [
        {
          title: "Compreender a evolução de cada jogador",
          paragraphs: [
            "Está mais à vontade nos duelos? Consegue repetir esforços até ao fim do jogo? GROWTH & DATA parte destas questões concretas para ajudar os preparadores físicos e os treinadores de formação a acompanhar o desenvolvimento dos jovens futebolistas.",
          ],
        },
        {
          title: "Balanços individuais ao longo do tempo",
          paragraphs: [
            "O software reúne as medições de crescimento e os resultados dos testes físicos num balanço individual. A equipa técnica pode consultar medições anteriores, visualizar a sua evolução e acompanhar o jogador ao longo do tempo.",
          ],
        },
        {
          title: "O próximo passo: as observações no terreno",
          paragraphs: [
            "O próximo passo consiste em integrar as observações no terreno. Estas permitirão contextualizar os resultados físicos com as situações vividas nos treinos e nos jogos, e retomar essas observações no balanço seguinte.",
          ],
        },
        {
          title: "Uma ferramenta ao serviço da equipa técnica",
          paragraphs: [
            "O meu objetivo é construir uma ferramenta útil no dia a dia: facilitar a partilha de informação entre os membros da equipa técnica, preparar balanços mais completos e adaptar melhor o acompanhamento a cada jogador.",
          ],
        },
      ],
      conclusion: "A demonstração atual apresenta o acompanhamento do crescimento e dos testes físicos com dados fictícios de PROTO CLUB.",
    },
  },
};
