import type { Project } from "@/types";

export const noteSetPiece: Project = {
  id: "note-set-piece",
  title: "NOTE SET PIECE",
  status: {
    fr: "Projet en conception",
    en: "Concept stage",
    pt: "Projeto em fase de conceção",
  },
  image: {
    src: "/images/projects/note-set-piece-square.png",
    alt: {
      fr: "Logo NOTE SET PIECE : coin de terrain et trajectoire rouge en grand, avec le nom en blanc sur fond bleu nuit.",
      en: "NOTE SET PIECE logo: a large pitch corner and red trajectory, with white lettering on a dark navy background.",
      pt: "Logótipo NOTE SET PIECE: canto do campo e trajetória vermelha em destaque, com o nome a branco sobre fundo azul-escuro.",
    },
    width: 1254,
    height: 1254,
  },
  accentColor: "#365c49",
  plannedSkills: ["Conception d’interfaces", "Structuration des données de match", "Représentation graphique des actions"],
  content: {
    fr: {
      summary: [
        "Un projet d’application pour aider les entraîneurs à noter et analyser les coups de pied arrêtés, en retraçant visuellement le déroulement et le résultat de chaque action.",
      ],
      intro: "NOTE SET PIECE est pensé comme un carnet graphique pour les entraîneurs.",
      sections: [
        {
          title: "Un carnet graphique au bord du terrain",
          paragraphs: [
            "Sur une représentation du terrain, les entraîneurs pourront tracer la trajectoire d’un corner ou d’un coup franc, indiquer qui récupère le ballon et enregistrer la suite de l’action : possession conservée, ballon récupéré par l’adversaire, tir cadré ou non cadré.",
          ],
        },
        {
          title: "Fonctionnalités prévues",
          paragraphs: [
            "Une interface graphique simple et ludique permettra de consigner les coups de pied arrêtés et de retrouver le déroulement des situations enregistrées.",
            "L’objectif est de garder une trace claire des situations jouées pour faciliter leur analyse et préparer les séances suivantes.",
          ],
        },
      ],
      conclusion: "Le projet est actuellement en conception. Le développement de l’application et le choix des technologies constituent les prochaines étapes.",
    },
    en: {
      summary: [
        "An app concept to help coaches record and analyse set pieces by visually retracing how each play unfolds and its outcome.",
      ],
      intro: "NOTE SET PIECE is designed as a visual notebook for football coaches.",
      sections: [
        {
          title: "A visual notebook beside the pitch",
          paragraphs: [
            "On a graphical pitch, coaches will be able to draw the trajectory of a corner or free kick, indicate who receives the ball and record what happens next: possession retained, the ball recovered by an opponent, or a shot on or off target.",
          ],
        },
        {
          title: "Planned features",
          paragraphs: [
            "A simple, intuitive graphical interface will let coaches document set pieces and review how recorded plays unfolded.",
            "The aim is to keep a clear record of those situations to make analysis easier and help prepare future training sessions.",
          ],
        },
      ],
      conclusion: "The project is currently at the concept stage. Developing the application and choosing its technologies are the next steps.",
    },
    pt: {
      summary: [
        "Um projeto de aplicação para ajudar os treinadores a registar e analisar as bolas paradas, representando visualmente o desenrolar e o resultado de cada jogada.",
      ],
      intro: "NOTE SET PIECE foi pensado como um caderno gráfico para treinadores de futebol.",
      sections: [
        {
          title: "Um caderno gráfico junto ao campo",
          paragraphs: [
            "Numa representação do campo, os treinadores poderão traçar a trajetória de um canto ou de um livre, indicar quem recebe a bola e registar o que acontece a seguir: posse mantida, bola recuperada pelo adversário ou remate enquadrado ou desenquadrado.",
          ],
        },
        {
          title: "Funcionalidades previstas",
          paragraphs: [
            "Uma interface gráfica simples e intuitiva permitirá registar as bolas paradas e consultar o desenrolar das situações guardadas.",
            "O objetivo é manter um registo claro das jogadas para facilitar a sua análise e preparar as sessões de treino seguintes.",
          ],
        },
      ],
      conclusion: "O projeto está atualmente em fase de conceção. O desenvolvimento da aplicação e a escolha das tecnologias constituem os próximos passos.",
    },
  },
};
