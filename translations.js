// TEXTOS DO SITE EM CADA IDIOMA
// Cada chave (ex.: "nav.about") corresponde a um data-i18n no index.html.
const traducoes = {
    en: {
        "pageTitle": "Caio Pereira Gillet Machado | Game Developer",
        "typing": "Computer Engineer | Game Developer",
        "copy": "Copy email",
        "copied": "Copied!",
        "resumeFile": "resume-caio-gillet.pdf",

        "nav.about": "About",
        "nav.project": "Project",
        "nav.skills": "Skills",
        "nav.education": "Education",
        "nav.experience": "Experience",
        "nav.contact": "Contact",

        "about.title": "About Me",
        "about.p1": "Hi! I'm a <strong>Computer Engineer</strong> and <strong>Gameplay Programmer</strong> who enjoys building game systems that feel good to play.",
        "about.p2": "I work mainly with <strong>Unity (C#)</strong> and <strong>Unreal Engine (C++ / Blueprint)</strong>. On <strong>Project Legends</strong>, a 2D folk horror metroidvania, I built nearly all the gameplay: combat, enemy AI and character movement.",
        "about.p3": "I graduated in <strong>Computer Engineering</strong> and I'm currently taking postgraduate courses in <strong>Digital Game Development</strong>, <strong>Full Stack Development</strong> and <strong>Databases</strong>.",

        "project.title": "Featured Project: Project Legends",
        "project.intro": "A <em>2D folk horror metroidvania</em> developed in Unity as a team. I was responsible for nearly all of the gameplay programming in C#.",
        "combat.title": "Combat System",
        "combat.text": "Melee combat built around the character's spear. Attacks use hitboxes to register hits, enemies have their own health bars, and both sides react to damage with hit feedback and knockback. Defeated enemies play a death effect before leaving the scene.",
        "ai.title": "Enemy AI",
        "ai.text": "Enemies detect the player, chase them and attack once they're in range. Multiple enemies can engage at the same time, each one handling its own state: moving, attacking, taking damage and dying.",
        "movement.title": "Character Movement",
        "movement.text": "Responsive 2D platformer movement: running, jumping, double jump, wall interaction and aerial attacks, tuned to feel precise when moving between platforms.",

        "skills.title": "Skills",
        "skills.gamedev": "Game Development",
        "skills.other": "Other",
        "skills.gameplay": "Gameplay programming",
        "skills.ai": "Enemy AI",
        "skills.networking": "Networking and IT infrastructure (CCNAv7)",

        "education.title": "Education",
        "edu.games": "Postgraduate Degree in Digital Game Development",
        "edu.fullstack": "Postgraduate Degree in Full Stack Development",
        "edu.databases": "Postgraduate Degree in Databases",
        "edu.bachelor": "Bachelor's Degree in Computer Engineering",
        "edu.inProgress": "(in progress)",

        "experience.title": "Experience",
        "exp.support": "Customer Support",
        "exp.partner": "Partner and IT Administrator",
        "exp.zone": "Zone Manager and IT Technician",
        "exp.admin": "Administrator and Stream Manager",
        "exp.intern": "Intern",

        "achievements.title": "Achievements",
        "ach.hacking": "<strong>2nd place at Amazon Hacking 2023</strong> – a machine built as a team to extract oil from Amazonian fruits more sustainably.",
        "ach.sinapse": "<strong>Sinapse Bio 2023 and 2024</strong> – startup acceleration program: reached the second phase in 2023 and graduated in 2024.",

        "contact.title": "Contact",
        "contact.text": "Interested in working together? Get in touch!",
        "contact.resume": "Download my resume (PDF)"
    },

    pt: {
        "pageTitle": "Caio Pereira Gillet Machado | Desenvolvedor de Jogos",
        "typing": "Engenheiro da Computação | Desenvolvedor de Jogos",
        "copy": "Copiar e-mail",
        "copied": "Copiado!",
        "resumeFile": "curriculo-caio-gillet.pdf",

        "nav.about": "Sobre",
        "nav.project": "Projeto",
        "nav.skills": "Habilidades",
        "nav.education": "Formação",
        "nav.experience": "Experiência",
        "nav.contact": "Contato",

        "about.title": "Sobre Mim",
        "about.p1": "Olá! Sou <strong>Engenheiro da Computação</strong> e <strong>Gameplay Programmer</strong>, e gosto de criar sistemas de jogo que sejam bons de jogar.",
        "about.p2": "Trabalho principalmente com <strong>Unity (C#)</strong> e <strong>Unreal Engine (C++ / Blueprint)</strong>. No <strong>Project Legends</strong>, um metroidvania 2D de folk horror, programei quase toda a gameplay: combate, IA dos inimigos e movimentação da personagem.",
        "about.p3": "Sou formado em <strong>Engenharia da Computação</strong> e atualmente curso pós-graduações em <strong>Desenvolvimento de Jogos Digitais</strong>, <strong>Desenvolvimento Full Stack</strong> e <strong>Banco de Dados</strong>.",

        "project.title": "Projeto em Destaque: Project Legends",
        "project.intro": "Um <em>metroidvania 2D de folk horror</em> desenvolvido em Unity, em equipe. Fui responsável por quase toda a programação de gameplay em C#.",
        "combat.title": "Sistema de Combate",
        "combat.text": "Combate corpo a corpo com a lança da personagem. Os ataques usam hitboxes para registrar os acertos, os inimigos têm barras de vida próprias e os dois lados reagem ao dano com feedback de impacto e knockback. Inimigos derrotados exibem um efeito de morte antes de sair de cena.",
        "ai.title": "IA dos Inimigos",
        "ai.text": "Os inimigos detectam o jogador, o perseguem e atacam quando ele está ao alcance. Vários inimigos podem lutar ao mesmo tempo, cada um controlando o próprio estado: movimento, ataque, dano e morte.",
        "movement.title": "Movimentação da Personagem",
        "movement.text": "Movimentação de plataforma 2D responsiva: corrida, pulo, pulo duplo, interação com paredes e ataques aéreos, ajustada para ser precisa ao saltar entre plataformas.",

        "skills.title": "Habilidades",
        "skills.gamedev": "Desenvolvimento de Jogos",
        "skills.other": "Outras",
        "skills.gameplay": "Programação de gameplay",
        "skills.ai": "IA de inimigos",
        "skills.networking": "Redes e infraestrutura de TI (CCNAv7)",

        "education.title": "Formação",
        "edu.games": "Pós-graduação em Desenvolvimento de Jogos Digitais",
        "edu.fullstack": "Pós-graduação em Desenvolvimento Full Stack",
        "edu.databases": "Pós-graduação em Banco de Dados",
        "edu.bachelor": "Bacharelado em Engenharia da Computação",
        "edu.inProgress": "(em andamento)",

        "experience.title": "Experiência",
        "exp.support": "Suporte e Atendimento",
        "exp.partner": "Sócio e Administrador de TI",
        "exp.zone": "Zone Manager e Técnico de TI",
        "exp.admin": "Administrador e Stream Manager",
        "exp.intern": "Estagiário",

        "achievements.title": "Conquistas",
        "ach.hacking": "<strong>2º lugar no Amazon Hacking 2023</strong> – máquina construída em equipe para extrair óleo de frutas amazônicas de forma mais sustentável.",
        "ach.sinapse": "<strong>Sinapse Bio 2023 e 2024</strong> – programa de aceleração de startups: segunda fase em 2023 e graduação em 2024.",

        "contact.title": "Contato",
        "contact.text": "Quer trabalhar comigo? Entre em contato!",
        "contact.resume": "Baixar meu currículo (PDF)"
    },

    es: {
        "pageTitle": "Caio Pereira Gillet Machado | Desarrollador de Videojuegos",
        "typing": "Ingeniero en Computación | Desarrollador de Videojuegos",
        "copy": "Copiar correo",
        "copied": "¡Copiado!",
        "resumeFile": "resume-caio-gillet.pdf",

        "nav.about": "Sobre mí",
        "nav.project": "Proyecto",
        "nav.skills": "Habilidades",
        "nav.education": "Formación",
        "nav.experience": "Experiencia",
        "nav.contact": "Contacto",

        "about.title": "Sobre Mí",
        "about.p1": "¡Hola! Soy <strong>Ingeniero en Computación</strong> y <strong>Gameplay Programmer</strong>, y disfruto creando sistemas de juego que se sientan bien al jugar.",
        "about.p2": "Trabajo principalmente con <strong>Unity (C#)</strong> y <strong>Unreal Engine (C++ / Blueprint)</strong>. En <strong>Project Legends</strong>, un metroidvania 2D de folk horror, programé casi todo el gameplay: el combate, la IA de los enemigos y el movimiento del personaje.",
        "about.p3": "Me gradué en <strong>Ingeniería en Computación</strong> y actualmente curso posgrados en <strong>Desarrollo de Videojuegos</strong>, <strong>Desarrollo Full Stack</strong> y <strong>Bases de Datos</strong>.",

        "project.title": "Proyecto Destacado: Project Legends",
        "project.intro": "Un <em>metroidvania 2D de folk horror</em> desarrollado en Unity, en equipo. Fui responsable de casi toda la programación de gameplay en C#.",
        "combat.title": "Sistema de Combate",
        "combat.text": "Combate cuerpo a cuerpo con la lanza del personaje. Los ataques usan hitboxes para registrar los golpes, los enemigos tienen sus propias barras de vida y ambos lados reaccionan al daño con retroalimentación de impacto y knockback. Los enemigos derrotados muestran un efecto de muerte antes de salir de escena.",
        "ai.title": "IA de los Enemigos",
        "ai.text": "Los enemigos detectan al jugador, lo persiguen y atacan cuando está a su alcance. Varios enemigos pueden pelear al mismo tiempo, y cada uno gestiona su propio estado: movimiento, ataque, daño y muerte.",
        "movement.title": "Movimiento del Personaje",
        "movement.text": "Movimiento de plataformas 2D con buena respuesta: correr, saltar, doble salto, interacción con paredes y ataques aéreos, ajustado para sentirse preciso al moverse entre plataformas.",

        "skills.title": "Habilidades",
        "skills.gamedev": "Desarrollo de Videojuegos",
        "skills.other": "Otras",
        "skills.gameplay": "Programación de gameplay",
        "skills.ai": "IA de enemigos",
        "skills.networking": "Redes e infraestructura de TI (CCNAv7)",

        "education.title": "Formación",
        "edu.games": "Posgrado en Desarrollo de Videojuegos",
        "edu.fullstack": "Posgrado en Desarrollo Full Stack",
        "edu.databases": "Posgrado en Bases de Datos",
        "edu.bachelor": "Licenciatura en Ingeniería en Computación",
        "edu.inProgress": "(en curso)",

        "experience.title": "Experiencia",
        "exp.support": "Atención al Cliente",
        "exp.partner": "Socio y Administrador de TI",
        "exp.zone": "Zone Manager y Técnico de TI",
        "exp.admin": "Administrador y Stream Manager",
        "exp.intern": "Pasante",

        "achievements.title": "Logros",
        "ach.hacking": "<strong>2.º lugar en Amazon Hacking 2023</strong> – una máquina construida en equipo para extraer aceite de frutos amazónicos de forma más sostenible.",
        "ach.sinapse": "<strong>Sinapse Bio 2023 y 2024</strong> – programa de aceleración de startups: llegué a la segunda fase en 2023 y me gradué en 2024.",

        "contact.title": "Contacto",
        "contact.text": "¿Te interesa que trabajemos juntos? ¡Escríbeme!",
        "contact.resume": "Descargar mi currículum (PDF)"
    }
};
