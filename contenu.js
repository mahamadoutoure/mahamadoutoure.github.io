/*
   Contenu du site.
   Le plus simple : ouvre admin.html, l'interface pour tout modifier.

   Règles :
   - Un texte s'écrit ["en français", "in English"].
     S'il est identique dans les deux langues : "Python, Django".
   - Un lien vide "" n'est pas affiché. Colle l'adresse entre les guillemets
     et le bouton apparaît.
   - Pour ajouter un projet, copie un bloc { ... }, et change les textes.
   - Garde bien les guillemets et la virgule à la fin de chaque ligne.
*/
window.CONTENU = {

  /* Couleurs du site : le reste (boutons, lignes) s'adapte tout seul.
     D'autres idées sont dans le guide. */
  couleurs: { fond: "#f3f3f1", texte: "#111111", accent: "#1c1c1c", entete: "#000000", pied: "#000000" },

  nom: ["Mahamadou", "TOURE"],
  photo: "photo.jpg",
  phrase: ["Élève ingénieur en électronique et en informatique pour les systèmes embarqués. Je travaille sur des robots, des microcontrôleurs et des backends web.",
           "Engineering student in electronics and computer science for embedded systems. I work on robots, microcontrollers and web backends."],

  liens: {
    email: "email.mahamadou.toure@gmail.com",
    telephone: "+33 7 51 44 73 46",
    linkedin: "https://www.linkedin.com/in/mohamed8m7t",
    github: "https://github.com/Mohamedtoure-moh",
    github2: "https://github.com/mahamadoutoure",
    youtube: "https://www.youtube.com/@mohamed_toure7",
    cv: "",
  },

  infos: [
    { titre: ["Recherche", "Looking for"], texte: ["Stage de mai à juin 2027", "Internship, May to June 2027"] },
    { titre: ["École", "School"], texte: ["Polytech Grenoble, filière IESE", "Polytech Grenoble, IESE programme"] },
    { titre: ["En ce moment", "Currently"], texte: ["Chef de projet de 3e année à Polybot", "Third-year project lead at Polybot"] },
  ],

  /* Pour chaque projet, tout est facultatif sauf le titre :
     resume: ["...", "..."]   (la phrase affichée sur l'accueil ; sinon, le premier texte)
     image: "mon-image.jpg"   (fichier à placer à côté de celui-ci)
     lien: "https://..."      (bouton « Voir le site »)
     code: "https://..."      (bouton « Voir le code »)
     video: "https://..."     (bouton « Voir la vidéo »)            */
  projets: [
    {
      categorie: ["Systèmes embarqués et robotique", "Embedded systems and robotics"],
      annee: ["2026 à 2027", "2026 to 2027"],
      icone: "robot",
      titre: "PAMI Bagarre",
      role: ["Polybot, chef de projet de 3e année", "Polybot, third-year project lead"],
      resume: ["Petit robot autonome pour la Coupe de France de Robotique. Je dirige l'équipe de 3e année et je programme ce robot dans un groupe de 3 personnes.",
               "Small autonomous robot for the French Robotics Cup. I lead the third-year team and program this robot in a group of 3."],
      textes: [
        ["Polybot est l'association de robotique de Polytech Grenoble. Je suis chef de projet de l'équipe de 3e année, qui compte 15 personnes réparties en petits groupes. Avec les 2 autres membres de mon groupe, je conçois le PAMI Bagarre.",
         "Polybot is the robotics association of Polytech Grenoble. I am project lead of the third-year team, which has 15 people split into small groups. With the 2 other members of my group, I am building the PAMI Bagarre."],
        ["Un PAMI est un petit robot qui accompagne le robot principal. Il n'a le droit de bouger qu'à partir de la 85e seconde du match. Ensuite, il doit agir tout seul, sans télécommande.",
         "A PAMI is a small robot that supports the main robot. It may only move from the 85th second of the match. After that, it has to act on its own, without a remote control."],
      ],
      points: [
        ["Je programme le robot sur une carte STM32, avec PlatformIO", "I program the robot on an STM32 board, with PlatformIO"],
        ["Des capteurs de distance (ToF) lui permettent de repérer ce qui l'entoure", "Distance sensors (ToF) let it detect what is around it"],
        ["Des servomoteurs font bouger son bras", "Servomotors move its arm"],
      ],
      techno: ["STM32, PlatformIO, Capteurs ToF, Servomoteurs", "STM32, PlatformIO, ToF sensors, Servomotors"],
      savoir: [
        { nom: ["La Coupe de France de Robotique", "The French Robotics Cup"], lien: "https://www.coupederobotique.fr/levenement/lacoupe/" },
        { nom: ["L'édition 2027", "The 2027 edition"], lien: "https://www.coupederobotique.fr/edition-2027/" },
        { nom: ["Le règlement 2027 (PDF)", "The 2027 rules (PDF, in French)"], lien: "https://www.eurobot.org/wp-content/uploads/2026/10/Eurobot2027_Rules_FR.pdf" },
      ],
      image: "", lien: "", code: "", video: "",
    },
    {
      categorie: ["Systèmes embarqués et robotique", "Embedded systems and robotics"],
      annee: "2025",
      icone: "puce",
      titre: ["Applications sur MSP430", "MSP430 applications"],
      role: "Université de Bretagne Occidentale",
      resume: ["Un thermomètre, une alarme, une horloge et un jeu, programmés en C sur une petite carte électronique.",
               "A thermometer, an alarm, a clock and a game, programmed in C on a small electronic board."],
      textes: [
        ["Le MSP430 est un microcontrôleur, c'est-à-dire une puce qui contient un tout petit ordinateur, comme celles qu'on trouve dans beaucoup d'appareils du quotidien. J'ai écrit les programmes qui lui disent quoi faire.",
         "The MSP430 is a microcontroller, a chip that contains a tiny computer, like those found in many everyday devices. I wrote the programs that tell it what to do."],
      ],
      points: [
        ["Un thermomètre qui affiche la température en direct, en °C, en °F ou en K", "A thermometer that displays the temperature live, in °C, °F or K"],
        ["Une alarme qui se déclenche en cas d'intrusion", "An alarm that goes off when it detects an intrusion"],
        ["Une horloge avec chronomètre", "A clock with a stopwatch"],
        ["Un jeu animé où les objets réagissent quand ils se touchent", "An animated game where objects react when they touch"],
      ],
      techno: ["C, ADC12, Timers, Interruptions", "C, ADC12, Timers, Interrupts"],
      image: "", lien: "", code: "", video: "",
    },
    {
      categorie: ["Systèmes embarqués et robotique", "Embedded systems and robotics"],
      annee: "2025",
      icone: "circuit",
      titre: ["Systèmes numériques sur FPGA", "Digital systems on FPGA"],
      role: "Université de Bretagne Occidentale",
      resume: ["Un monte-charge, des feux de circulation et le jeu Pong, réalisés avec une puce dont on choisit soi-même les circuits.",
               "A goods lift, traffic lights and the game Pong, made with a chip whose circuits you define yourself."],
      textes: [
        ["Un FPGA est une puce vide au départ. On décrit les circuits que l'on veut, et elle les réalise. Je les ai décrits en VHDL, le langage prévu pour ça, puis je les ai simulés et validés.",
         "An FPGA is a chip that starts out blank. You describe the circuits you want, and it creates them. I described them in VHDL, a language made for this, then simulated and validated them."],
      ],
      points: [
        ["Un monte-charge qui enchaîne ses mouvements automatiquement", "A goods lift that runs through its movements automatically"],
        ["Des feux de circulation pour les voitures et les piétons", "Traffic lights for cars and pedestrians"],
        ["Le célèbre jeu de balle Pong", "The famous ball game Pong"],
      ],
      techno: "VHDL, FPGA",
      image: "", lien: "", code: "", video: "",
    },
    {
      categorie: ["Web et logiciel", "Web and software"],
      annee: "2026",
      icone: "voiture",
      titre: "Ankata",
      role: ["Développeur backend", "Backend developer"],
      textes: [
        ["Service de VTC qui met en relation les taximen et leurs clients. J'ai développé le backend, la partie invisible qui fait fonctionner l'application.",
         "Ride-hailing service connecting taxi drivers with passengers. I built the backend, the hidden part that makes the application work."],
        ["Mise en ligne à venir.", "Launch to come."],
      ],
      techno: "Backend",
      image: "", lien: "", code: "", video: "",
    },
    {
      categorie: ["Web et logiciel", "Web and software"],
      annee: "2026",
      icone: "ecole",
      titre: ["Application web de l'ENETP", "ENETP web application"],
      role: ["École normale d'enseignement technique et professionnel, Bamako", "Technical and vocational teacher training school, Bamako"],
      textes: [
        ["Projet collaboratif mené en deux mois. Je me suis surtout occupé du backend, c'est-à-dire des données et de tout ce qui se passe derrière les pages que l'on voit à l'écran.",
         "Team project completed in two months. I mainly handled the backend, meaning the data and everything that happens behind the pages people see on screen."],
      ],
      techno: "Python, Django",
      image: "", lien: "", code: "", video: "",
    },
    {
      categorie: ["Web et logiciel", "Web and software"],
      annee: "2025",
      icone: "navigateur",
      titre: ["Six projets web", "Six web projects"],
      resume: ["Dont un site d'enchères, une messagerie et un réseau social, à voir en vidéo.", "Including an auction site, an email client and a social network, all on video."],
      role: "CS50, Harvard",
      textes: [["Trois de ces projets sont visibles en vidéo.", "Three of these projects can be seen on video."]],
      /* Liste de petits projets avec une vidéo chacun */
      liste: [
        { nom: "Commerce", texte: ["Site d'enchères", "Auction site"], video: "https://www.youtube.com/watch?v=MGxdLoN9j7c" },
        { nom: "Mail", texte: ["Messagerie sur une page", "Single-page email client"], video: "https://www.youtube.com/watch?v=5ZVhKfGFGlQ" },
        { nom: "Network", texte: ["Réseau social", "Social network"], video: "https://www.youtube.com/watch?v=JoLrBpINRmg" },
      ],
      techno: "Python, Django, JavaScript",
      image: "", lien: "", code: "", video: "",
    },
    {
      categorie: ["Web et logiciel", "Web and software"],
      annee: "2024",
      icone: "avion",
      titre: "Flight Management System",
      role: ["Projet final du CS50 Python, Harvard", "Final project for CS50 Python, Harvard"],
      textes: [["Système de gestion de vols, conçu et programmé en Python.", "Flight management system, designed and written in Python."]],
      techno: "Python",
      image: "", lien: "", code: "", video: "https://www.youtube.com/watch?v=drQls714kjU",
    },
  ],

  competences: [
    { icone: "code", titre: ["Langages", "Languages"], texte: "C, VHDL, Python, JavaScript, MATLAB" },
    { icone: "puce", titre: ["Cibles", "Targets"], texte: ["STM32, MSP430, FPGA, automates Omron", "STM32, MSP430, FPGA, Omron PLCs"] },
    { icone: "chrono", titre: ["Embarqué", "Embedded"], texte: ["Temps réel, interruptions, timers, ADC, capteurs ToF", "Real time, interrupts, timers, ADC, ToF sensors"] },
    { icone: "navigateur", titre: "Web", texte: "Django" },
    { icone: "langues", titre: ["Langues", "Spoken"], texte: ["Soninké (maternelle), français C1, anglais B1/B2", "Soninke (native), French C1, English B1/B2"] },
  ],

  experience: [
    { date: ["Mai à août 2026", "May to August 2026"], titre: ["Ouvrier maraîcher en serre, SCEA Ty Glas", "Greenhouse grower, SCEA Ty Glas"],
      texte: ["Saison complète à Brest, en équipe, avec de l'endurance, de la rigueur et un respect strict des normes et des consignes.", "Full season in Brest, working in a team, with endurance, rigour and strict respect for standards and instructions."] },
    { date: ["Févr. à sept. 2026", "Feb. to Sept. 2026"], titre: ["Équipier polyvalent, O'Tacos", "Crew member, O'Tacos"],
      texte: ["Temps partiel à Brest, en parallèle des études.", "Part-time in Brest, alongside my studies."] },
    { date: ["17 mois", "17 months"], titre: ["Tuteur en algorithmique et C, ENETP", "Algorithms and C tutor, ENETP"],
      texte: ["Environ 17 étudiants de L1 accompagnés.", "Around 17 first-year students supported."] },
  ],

  formation: [
    { date: ["2026 à 2029", "2026 to 2029"], titre: "Polytech Grenoble",
      texte: ["Ingénieur en électronique et en informatique pour les systèmes embarqués", "Engineering degree in electronics and computer science for embedded systems"] },
    { date: ["2025 à 2026", "2025 to 2026"], titre: "Université de Bretagne Occidentale",
      texte: ["Licence Électronique, Signal, Télécommunications et Réseaux", "Bachelor's degree, Electronics, Signal, Telecommunications and Networks"] },
    { date: ["2022 à 2025", "2022 to 2025"], titre: "ENETP, Bamako",
      texte: ["Génie électrique et électronique", "Electrical and electronics engineering"] },
  ],

  /* Réalisations : des images avec un titre et un texte (concours, robots...).
     active: false = cachée ; active: true = visible, dès qu'il y a au moins un élément. */
  realisations: {
    active: false,
    titre: ["Réalisations", "Achievements"],
    liste: [],
  },

  certificats: [
    { titre: "Web Programming with Python and JavaScript", source: "Harvard, 2025", image: "cert-web.jpg", lien: "https://cs50.harvard.edu/certificates/2fd5c207-94e1-4b94-b451-75651f00c407" },
    { titre: "Introduction to Programming with Python", source: "Harvard, 2024", image: "cert-python.jpg", lien: "https://cs50.harvard.edu/certificates/95353e15-9965-4380-950d-a45197cb120d" },
  ],

  /* Documents à consulter (PDF...). Visible dès qu'il y a au moins un fichier. */
  documents: {
    active: true,
    titre: ["Documents", "Documents"],
    liste: [],
  },

  /* Nouvelles parties du site (associations, loisirs, prix...). Voir le guide.
     Tant que c'est vide, rien ne s'affiche. */
  autres: [
  ],

  /* Liens automatiques : dès qu'un de ces noms est écrit dans les compétences,
     les technologies, l'école ou le cadre d'un projet, il devient cliquable. */
  savoir: [
    { nom: "Polytech Grenoble", lien: "https://polytech.grenoble-inp.fr/fr/formations/informatique-et-electronique-des-systemes-embarques-1" },
    { nom: "Université de Bretagne Occidentale", lien: "https://formations.univ-brest.fr/fr/index/sciences-technologies-sante-STS/licence-XA/licence-mention-sciences-pour-l-ingenieur-INR8J8HF/parcours-electronique-signal-telecommunications-reseaux-INR8J8OL.html" },
    { nom: "Polybot", lien: "https://gitlab.com/polybot-grenoble" },
    { nom: "CS50", lien: "https://cs50.harvard.edu/" },
    { nom: "C", lien: ["https://fr.wikipedia.org/wiki/C_(langage)", "https://en.wikipedia.org/wiki/C_(programming_language)"] },
    { nom: "VHDL", lien: ["https://fr.wikipedia.org/wiki/VHDL", "https://en.wikipedia.org/wiki/VHDL"] },
    { nom: "Python", lien: "https://www.python.org/" },
    { nom: "JavaScript", lien: ["https://developer.mozilla.org/fr/docs/Web/JavaScript", "https://developer.mozilla.org/en-US/docs/Web/JavaScript"] },
    { nom: "MATLAB", lien: "https://www.mathworks.com/products/matlab.html" },
    { nom: "Django", lien: "https://www.djangoproject.com/" },
    { nom: "STM32", lien: "https://www.st.com/en/microcontrollers-microprocessors/stm32-32-bit-arm-cortex-mcus.html" },
    { nom: "MSP430", lien: ["https://fr.wikipedia.org/wiki/Microcontr%C3%B4leur", "https://en.wikipedia.org/wiki/TI_MSP430"] },
    { nom: "FPGA", lien: ["https://fr.wikipedia.org/wiki/Circuit_logique_programmable", "https://en.wikipedia.org/wiki/Field-programmable_gate_array"] },
    { nom: ["Automates Omron", "Omron PLCs"], lien: ["https://fr.wikipedia.org/wiki/Automate_programmable_industriel", "https://en.wikipedia.org/wiki/Programmable_logic_controller"] },
    { nom: ["Temps réel", "Real time"], lien: ["https://fr.wikipedia.org/wiki/Syst%C3%A8me_temps_r%C3%A9el", "https://en.wikipedia.org/wiki/Real-time_computing"] },
    { nom: ["Interruptions", "Interrupts"], lien: ["https://fr.wikipedia.org/wiki/Interruption_mat%C3%A9rielle", "https://en.wikipedia.org/wiki/Interrupt"] },
    { nom: "ADC", lien: ["https://fr.wikipedia.org/wiki/Convertisseur_analogique-num%C3%A9rique", "https://en.wikipedia.org/wiki/Analog-to-digital_converter"] },
    { nom: "ADC12", lien: ["https://fr.wikipedia.org/wiki/Convertisseur_analogique-num%C3%A9rique", "https://en.wikipedia.org/wiki/Analog-to-digital_converter"] },
    { nom: ["Capteurs ToF", "ToF sensors"], lien: ["https://fr.wikipedia.org/wiki/Cam%C3%A9ra_temps_de_vol", "https://en.wikipedia.org/wiki/Time-of-flight_camera"] },
    { nom: ["Servomoteurs", "Servomotors"], lien: ["https://fr.wikipedia.org/wiki/Servomoteur", "https://en.wikipedia.org/wiki/Servomotor"] },
    { nom: "PlatformIO", lien: "https://platformio.org/" },
  ],
};
