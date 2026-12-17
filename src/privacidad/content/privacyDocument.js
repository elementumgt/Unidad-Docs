import { bilingual, list, paragraph, subtitle } from "../../shared/legal/documentBuilders.js";

export const privacyDocument = Object.freeze({
  kind: "privacy",
  title: bilingual("Política de Privacidad", "Privacy Policy"),
  eyebrow: bilingual("Privacidad por diseño", "Privacy by design"),
  summary: bilingual(
    "Esta política explica qué información procesa Unidad, para qué se utiliza y cómo puedes ejercer control sobre ella.",
    "This policy explains what information Unidad processes, why it is used, and how you can exercise control over it.",
  ),
  updated: bilingual("16 de diciembre de 2026", "December 16, 2026"),
  sections: [
    {
      id: "alcance",
      title: bilingual("1. Alcance y responsable", "1. Scope and controller"),
      blocks: [
        paragraph(
          "Esta Política de Privacidad se aplica al bot de Discord Unidad y a sus funciones dentro de los servidores donde se instala. El operador de Unidad determina los fines y medios del tratamiento descrito aquí.",
          "This Privacy Policy applies to the Unidad Discord bot and its features within servers where it is installed. Unidad’s operator determines the purposes and means of the processing described here.",
        ),
        paragraph(
          "Los administradores de cada servidor deciden qué módulos habilitar y pueden definir reglas adicionales para su comunidad. Discord trata información conforme a sus propias políticas, independientes de esta.",
          "Each server’s administrators decide which modules to enable and may establish additional rules for their community. Discord processes information under its own policies, independently from this one.",
        ),
      ],
    },
    {
      id: "datos",
      title: bilingual("2. Datos que procesamos", "2. Data we process"),
      blocks: [
        subtitle(
          "Identificadores y perfil de Discord",
          "Discord identifiers and profile",
          "Identificadores de usuario, servidor, canal, mensaje y rol; nombre visible, nombre de usuario, avatar y roles necesarios para ejecutar comandos y aplicar permisos.",
          "User, server, channel, message, and role identifiers; display name, username, avatar, and roles needed to run commands and enforce permissions.",
        ),
        subtitle(
          "Configuración y actividad comunitaria",
          "Configuration and community activity",
          "Preferencias del servidor, comandos personalizados, palabras moderadas, asignaciones de roles, XP, mensajes, niveles, economía, inventario, eventos, tickets, coaching, perfiles de juego, metadatos de canales de voz temporales, contadores y configuración de logs.",
          "Server preferences, custom commands, moderated words, role assignments, XP, messages, levels, economy, inventory, events, tickets, coaching, game profiles, temporary voice-channel metadata, counters, and log configuration.",
        ),
        subtitle(
          "Moderación",
          "Moderation",
          "Advertencias y baneos temporales: miembro afectado, moderador que los aplicó, motivo (hasta 400 caracteres), fechas de creación y, en los baneos temporales, la fecha de desbaneo. Los baneos temporales se conservan con su estado (pendiente, completado o cancelado) y no se borran al vencer; las advertencias se conservan hasta que un moderador las retira.",
          "Warnings and temporary bans: affected member, moderator who issued them, reason (up to 400 characters), creation dates and, for temporary bans, the unban date. Temporary bans are kept with their status (pending, completed, or cancelled) and are not deleted when they expire; warnings are kept until a moderator removes them.",
        ),
        subtitle(
          "Funciones sociales y contenido aportado",
          "Social features and submitted content",
          "Estados AFK y motivos, cumpleaños, relaciones familiares, los campos de perfil que cada miembro decide completar (sobre mí, edad, género, país de origen, cumpleaños, color, estado y favoritos), agradecimientos, atribución y recompensas de invitaciones, sorteos y participantes, sugerencias, reseñas, mensajes fijados dinámicamente, recordatorios, notas personales y contenido necesario para reportes o transcripciones de tickets.",
          "AFK status and reasons, birthdays, family relationships, the profile fields each member chooses to fill in (about me, age, gender, country of origin, birthday, color, status, and favorites), acknowledgements, invitation attribution and rewards, giveaways and participants, suggestions, reviews, sticky messages, reminders, personal notes, and content needed for reports or ticket transcripts.",
        ),
        subtitle(
          "Servidor de Minecraft",
          "Minecraft server",
          "Si una comunidad configura esta función: el nombre de jugador de Minecraft que cada miembro vincula a su cuenta de Discord, el número de logros obtenidos en el juego y las recompensas recibidas por ellos; y la dirección del servidor, los canales y las credenciales RCON que define un administrador (la contraseña RCON se guarda cifrada). Los mensajes de chat, conexiones, muertes y logros del juego se publican en el canal de Discord configurado, y lo que se escribe en ese canal se envía al juego; el bot no guarda esos mensajes en su base de datos.",
          "If a community configures this feature: the Minecraft player name each member links to their Discord account, the number of in-game achievements earned, and the rewards received for them; plus the server address, channels, and RCON credentials set by an administrator (the RCON password is stored encrypted). In-game chat messages, joins, deaths, and achievements are posted to the configured Discord channel, and what is written in that channel is sent to the game; the bot does not store those messages in its database.",
        ),
        subtitle(
          "Misiones semanales",
          "Weekly quests",
          "Contadores semanales por miembro de mensajes enviados, sesiones de voz, partidas jugadas y logros de Minecraft, junto con las misiones ya reclamadas, para calcular el progreso y entregar las recompensas.",
          "Weekly per-member counters of messages sent, voice sessions, games played, and Minecraft achievements, along with quests already claimed, used to track progress and deliver rewards.",
        ),
        subtitle(
          "Música",
          "Music",
          "Consultas o enlaces solicitados, título, autor, proveedor, duración, identificador y nombre visible del solicitante, estado de reproducción, marcas de tiempo, cola persistente e historial de reproducción.",
          "Requested queries or links, title, author, provider, duration, requester identifier and display name, playback status, timestamps, persistent queue, and playback history.",
        ),
        subtitle(
          "Asistente de IA (/ia)",
          "AI assistant (/ia)",
          "Solo cuando un administrador lo activa y un miembro usa un comando /ia: la pregunta o instrucción escrita; los mensajes que se piden resumir o revisar (texto, identificador del autor y fecha; hasta 300 mensajes en un resumen y hasta 15 de contexto en una revisión de moderación); la conversación de un ticket que el Staff pide analizar; y el audio adjunto que un miembro decide transcribir (hasta 1 MB). Se guardan los identificadores de los mensajes elegidos como fuentes de preguntas frecuentes (con su título y quién los agregó, no su texto), los borradores temporales de anuncios y encuestas, la configuración de /ia del servidor y un contador mensual de consumo por servidor.",
          "Only when an administrator enables it and a member uses an /ia command: the written question or instruction; the messages requested for a summary or review (text, author identifier, and date; up to 300 messages in a summary and up to 15 messages of context in a moderation review); a ticket conversation that Staff asks to analyze; and an audio attachment a member chooses to transcribe (up to 1 MB). Stored data is limited to the identifiers of messages chosen as FAQ sources (with their title and who added them, not their text), temporary announcement and poll drafts, the server’s /ia settings, and a monthly per-server usage counter.",
        ),
        subtitle(
          "Integraciones y operación",
          "Integrations and operations",
          "Nombres o identificadores de Twitch configurados por administradores; fuentes de publicaciones automáticas configuradas por el Staff (direcciones de feeds RSS, cuentas públicas de Bluesky y el canal de estrenos de anime, con su canal de destino, el idioma elegido, el identificador de quien la configuró y la lista de lo ya publicado para no repetirlo); consultas enviadas voluntariamente a búsqueda, traducción, juegos, GIF o chatbot; y registros técnicos limitados, como cambios de canales, roles, emojis, stickers, eventos y servidor, errores, tiempos e identificadores necesarios para operar o diagnosticar el servicio.",
          "Twitch names or identifiers configured by administrators; automatic-post sources configured by Staff (RSS feed addresses, public Bluesky accounts, and the anime-releases channel, with their target channel, chosen language, the identifier of who configured them, and the list of items already posted to avoid repeats); queries voluntarily sent to search, translation, games, GIF, or chatbot features; and limited technical logs such as channel, role, emoji, sticker, event, and server changes, errors, timing, and identifiers needed to operate or diagnose the service.",
        ),
      ],
    },
    {
      id: "no-recopilamos",
      title: bilingual("3. Datos que no recopilamos", "3. Data we do not collect"),
      blocks: [
        list(
          [
            "Unidad no graba ni almacena audio de los canales de voz. Un audio adjunto que un miembro envía a /ia transcribir se procesa en memoria y no se guarda.",
            "No almacena de forma general el contenido de todos los mensajes. El contenido puede procesarse transitoriamente para moderación, comandos personalizados y funciones solicitadas.",
            "No solicita contraseñas de Discord, datos bancarios ni información de tarjetas.",
            "No vende datos personales ni crea perfiles publicitarios.",
          ],
          [
            "Unidad does not record or store audio from voice channels. An audio attachment a member sends to /ia transcribir is processed in memory and is not stored.",
            "It does not generally store the content of every message. Content may be processed transiently for moderation, custom commands, and requested features.",
            "It does not request Discord passwords, bank details, or payment-card information.",
            "It does not sell personal data or create advertising profiles.",
          ],
        ),
      ],
    },
    {
      id: "finalidades",
      title: bilingual("4. Cómo y por qué usamos los datos", "4. How and why we use data"),
      blocks: [
        list(
          [
            "Prestar las funciones solicitadas y mantener configuraciones por servidor.",
            "Aplicar permisos, prevenir abuso, moderar contenido y limitar solicitudes excesivas.",
            "Mantener sistemas de XP, economía, roles, tickets, coaching, eventos y voz.",
            "Gestionar perfiles sociales, cumpleaños, invitaciones, sorteos, sugerencias, recordatorios, starboard y juegos comunitarios.",
            "Buscar, reproducir y restaurar música, así como mostrar un historial solicitado por la comunidad.",
            "Vincular cuentas de Minecraft, mantener la whitelist del servidor, mostrar su estado, conectar su chat con Discord y calcular el progreso de las misiones semanales.",
            "Enviar al proveedor configurado el contenido escrito en el canal de chatbot para generar una respuesta.",
            "Responder a los comandos /ia que un miembro ejecuta: contestar preguntas sobre el bot y el servidor, resumir mensajes, apoyar al Staff con tickets, revisiones de moderación y borradores de anuncios, proponer música y transcribir audios adjuntos. Los resultados son orientativos: la IA no aplica sanciones ni publica nada sin que una persona lo confirme.",
            "Publicar en los canales que elija cada servidor noticias de feeds RSS, publicaciones de cuentas públicas de Bluesky y avisos de episodios nuevos de anime; si el servidor elige español, enviar el texto de esas publicaciones (nunca datos de miembros) al proveedor de IA para traducirlo.",
            "Investigar errores, proteger la infraestructura y mejorar estabilidad y rendimiento.",
          ],
          [
            "Provide requested features and retain per-server settings.",
            "Enforce permissions, prevent abuse, moderate content, and rate-limit excessive requests.",
            "Operate XP, economy, roles, tickets, coaching, events, and voice systems.",
            "Manage social profiles, birthdays, invitations, giveaways, suggestions, reminders, starboard, and community games.",
            "Search, play, and restore music, and display community-requested history.",
            "Link Minecraft accounts, maintain the server whitelist, show its status, connect its chat with Discord, and track weekly quest progress.",
            "Send content written in the configured chatbot channel to the configured provider to generate a response.",
            "Respond to /ia commands a member runs: answer questions about the bot and the server, summarize messages, support Staff with tickets, moderation reviews, and announcement drafts, suggest music, and transcribe attached audio. Results are advisory: the AI applies no sanctions and publishes nothing unless a person confirms it.",
            "Post RSS news, posts from public Bluesky accounts, and new anime episode alerts to the channels each server chooses; when the server picks Spanish, send the text of those posts (never member data) to the AI provider for translation.",
            "Investigate errors, protect infrastructure, and improve stability and performance.",
          ],
        ),
        paragraph(
          "El tratamiento se basa en la prestación del servicio solicitado, el consentimiento expresado al ejecutar funciones opcionales y el interés legítimo de operar un servicio seguro. Los administradores deben informar a sus miembros cuando la normativa aplicable lo requiera.",
          "Processing is based on providing the requested service, consent expressed when using optional features, and the legitimate interest in operating a secure service. Administrators must notify members when applicable law requires it.",
        ),
      ],
    },
    {
      id: "terceros",
      title: bilingual("5. Proveedores y divulgación", "5. Providers and disclosure"),
      blocks: [
        paragraph(
          "Unidad utiliza servicios externos únicamente cuando son necesarios para una función. La información enviada se limita a lo requerido por cada integración.",
          "Unidad uses external services only when required for a feature. Information sent is limited to what each integration needs.",
        ),
        list(
          [
            "Discord, para recibir eventos, mostrar respuestas y administrar recursos autorizados.",
            "Proveedores musicales como YouTube, Spotify, SoundCloud y Apple Music, y el servicio Lavalink, para resolver búsquedas y reproducir contenido.",
            "Twitch, cuando un servidor configura avisos de creadores.",
            "El servidor de Minecraft que configure cada comunidad, que recibe los nombres de jugador para su whitelist y los mensajes escritos en el canal de chat enlazado.",
            "Gemini API de Google (nivel gratuito de AI Studio), proveedor de IA configurado por el operador: recibe lo escrito en el canal de chatbot cuando un administrador lo habilita, el contenido de cada solicitud /ia descrito en la sección 2 (incluidos los mensajes que se piden resumir o revisar y los audios adjuntos a /ia transcribir) y el texto de las publicaciones automáticas públicas que se traducen al español. En ese nivel Google puede usar el contenido enviado para mejorar sus productos, por lo que no conviene incluir datos personales o sensibles en lo que se envía al chatbot o a /ia. Unidad no registra el texto de esas solicitudes en sus logs.",
            "Las fuentes de las publicaciones automáticas: los sitios cuyos feeds RSS configure cada servidor, la API pública de Bluesky y AniList (horarios de emisión), con enlaces a Crunchyroll. Unidad solo lee de ellas contenido público; no les envía datos de miembros.",
            "Proveedores de consultas solicitadas: GIPHY, Open Trivia DB, servicios de dilemas, discord.js, GitHub, npm, Apple iTunes, CoinGecko, disease.sh, MyMemory, Open-Meteo, Anagramica e is.gd, según el comando utilizado.",
            "top.gg, que recibe tu identificador de usuario de Discord para comprobar si votaste por el bot; api.mcsrvstat.us, que recibe la dirección del servidor de Minecraft consultada; quickchart.io, que recibe el texto con el que se genera un código QR; y minotar.net, que recibe el nombre de jugador de Minecraft para mostrar su avatar.",
            "Fuentes de contenido multimedia: loremflickr.com (imágenes aleatorias por palabra clave), myinstants.com (sonidos del soundboard) y el stream de radio configurado (por defecto, servido por StreamTheWorld). Solo reciben la solicitud del contenido, no datos de miembros.",
            "Infraestructura administrada por el operador para PostgreSQL, Redis, registros y copias de seguridad.",
            "GitHub Pages, para publicar este centro de ayuda; sus registros de acceso se rigen por la política de GitHub.",
          ],
          [
            "Discord, to receive events, display responses, and manage authorized resources.",
            "Music providers such as YouTube, Spotify, SoundCloud, and Apple Music, plus Lavalink, to resolve searches and play content.",
            "Twitch, when a server configures creator notifications.",
            "The Minecraft server each community configures, which receives player names for its whitelist and the messages written in the linked chat channel.",
            "Google's Gemini API (AI Studio free tier), the AI provider configured by the operator: it receives what is written in the chatbot channel when an administrator enables it, the content of each /ia request described in section 2 (including the messages requested for a summary or review and audio attached to /ia transcribir), and the text of public automatic posts translated into Spanish. On that tier Google may use the content sent to improve its products, so personal or sensitive data should not be included in what is sent to the chatbot or /ia. Unidad does not record the text of those requests in its logs.",
            "The sources of automatic posts: the sites whose RSS feeds each server configures, Bluesky’s public API, and AniList (airing schedules), with links to Crunchyroll. Unidad only reads public content from them; it sends them no member data.",
            "Providers for requested queries: GIPHY, Open Trivia DB, dilemma services, discord.js, GitHub, npm, Apple iTunes, CoinGecko, disease.sh, MyMemory, Open-Meteo, Anagramica, and is.gd, depending on the command used.",
            "top.gg, which receives your Discord user ID to check whether you voted for the bot; api.mcsrvstat.us, which receives the Minecraft server address being queried; quickchart.io, which receives the text used to generate a QR code; and minotar.net, which receives the Minecraft player name to display its avatar.",
            "Media sources: loremflickr.com (random images by keyword), myinstants.com (soundboard sounds), and the configured radio stream (served by StreamTheWorld by default). They only receive the content request, not member data.",
            "Operator-managed infrastructure for PostgreSQL, Redis, logs, and backups.",
            "GitHub Pages, to publish this help center; access logs are governed by GitHub’s policy.",
          ],
        ),
        paragraph(
          "Podemos divulgar información si una obligación legal válida lo exige o cuando sea razonablemente necesario para proteger usuarios, el servicio o terceros frente a fraude, abuso o riesgos de seguridad.",
          "We may disclose information when required by a valid legal obligation or when reasonably necessary to protect users, the service, or third parties against fraud, abuse, or security risks.",
        ),
      ],
    },
    {
      id: "retencion",
      title: bilingual("6. Conservación y eliminación", "6. Retention and deletion"),
      blocks: [
        paragraph(
          "La configuración, progresión, economía, historial musical, perfiles, relaciones, invitaciones, sorteos, sugerencias, recordatorios y demás registros funcionales se conservan mientras sean necesarios para operar la característica correspondiente o hasta que un administrador autorizado o el usuario solicite su eliminación. Las advertencias de moderación se conservan hasta que un moderador las retira, y los baneos temporales se conservan con su estado una vez vencidos como historial de moderación. El estado AFK se elimina al volver a escribir. La vinculación de Minecraft se elimina al quitarla con /minecraft desvincular o al salir del servidor de Discord, y en ese momento el jugador se retira de la whitelist. El progreso de las misiones semanales se borra automáticamente pasadas 8 semanas. Los borradores de /ia caducan a los 15 minutos y las fuentes de preguntas frecuentes se conservan hasta que el Staff las quita; al retirar el bot de un servidor se eliminan sus fuentes, borradores y configuración de /ia, y solo se conserva el contador mensual de consumo. Los datos temporales de caché y sesiones interactivas expiran automáticamente. Las copias de seguridad pueden conservar datos durante su ciclo operativo limitado.",
          "Configuration, progression, economy, music history, profiles, relationships, invitations, giveaways, suggestions, reminders, and other functional records are retained while needed for the corresponding feature or until an authorized administrator or user requests deletion. Moderation warnings are kept until a moderator removes them, and temporary bans are kept with their status after they expire as moderation history. AFK status is removed when the user writes again. A Minecraft link is deleted when removed with /minecraft desvincular or when the member leaves the Discord server, and the player is then removed from the whitelist. Weekly quest progress is deleted automatically after 8 weeks. /ia drafts expire after 15 minutes and FAQ sources are kept until Staff removes them; when the bot is removed from a server, its /ia sources, drafts, and settings are deleted, and only the monthly usage counter is kept. Temporary cache and interactive-session data expire automatically. Backups may retain data for their limited operational lifecycle.",
        ),
        paragraph(
          "Retirar el bot de un servidor detiene nuevo tratamiento en ese servidor, pero no garantiza la eliminación inmediata de todos los registros existentes. El propietario del servidor puede solicitar la eliminación completa indicando el identificador del servidor.",
          "Removing the bot from a server stops new processing in that server but does not guarantee immediate deletion of every existing record. The server owner may request complete deletion by providing the server identifier.",
        ),
      ],
    },
    {
      id: "seguridad",
      title: bilingual("7. Seguridad", "7. Security"),
      blocks: [
        paragraph(
          "Aplicamos controles técnicos y organizativos razonables: acceso restringido, secretos fuera del código, conexiones autenticadas, aislamiento de servicios, permisos mínimos, límites de solicitudes, validación de entradas, copias de seguridad y registros operativos redactados.",
          "We apply reasonable technical and organizational safeguards: restricted access, secrets kept out of source code, authenticated connections, service isolation, least privilege, rate limits, input validation, backups, and redacted operational logs.",
        ),
        paragraph(
          "Ningún sistema conectado a Internet puede garantizar seguridad absoluta. Si detectamos un incidente material, actuaremos para contenerlo y notificaremos cuando la legislación aplicable lo exija.",
          "No Internet-connected system can guarantee absolute security. If we detect a material incident, we will act to contain it and provide notice where applicable law requires it.",
        ),
      ],
    },
    {
      id: "derechos",
      title: bilingual("8. Tus opciones y derechos", "8. Your choices and rights"),
      blocks: [
        list(
          [
            "Puedes dejar de utilizar comandos opcionales o abandonar el servidor.",
            "Los administradores pueden desactivar módulos y eliminar configuraciones mediante los comandos disponibles.",
            "Puedes solicitar acceso, corrección o eliminación de datos asociados a tu identificador de Discord.",
            "El propietario de un servidor puede solicitar la eliminación de los datos de toda su comunidad.",
          ],
          [
            "You may stop using optional commands or leave the server.",
            "Administrators may disable modules and remove settings using available commands.",
            "You may request access, correction, or deletion of data associated with your Discord identifier.",
            "A server owner may request deletion of their entire community’s data.",
          ],
        ),
        paragraph(
          "Para proteger a la comunidad, podemos pedir información suficiente para verificar tu identidad o autoridad antes de atender una solicitud. Algunas obligaciones legales o necesidades de seguridad pueden exigir conservar registros limitados.",
          "To protect the community, we may request enough information to verify your identity or authority before fulfilling a request. Some legal obligations or security needs may require limited records to be retained.",
        ),
      ],
    },
    {
      id: "menores",
      title: bilingual("9. Edad y transferencias", "9. Age and transfers"),
      blocks: [
        paragraph(
          "Unidad no está dirigido a menores que no tengan la edad mínima exigida para usar Discord en su país. Si crees que se procesaron datos de una persona que no cumple ese requisito, solicita su eliminación.",
          "Unidad is not directed at children below the minimum age required to use Discord in their country. If you believe data from someone below that age was processed, request its deletion.",
        ),
        paragraph(
          "Los proveedores utilizados pueden operar en otros países. Al usar el servicio, la información puede procesarse fuera de tu jurisdicción con las salvaguardas ofrecidas por dichos proveedores y la legislación aplicable.",
          "The providers used may operate in other countries. By using the service, information may be processed outside your jurisdiction under the safeguards offered by those providers and applicable law.",
        ),
      ],
    },
    {
      id: "contacto",
      title: bilingual("10. Cambios y contacto", "10. Changes and contact"),
      blocks: [
        paragraph(
          "Podemos actualizar esta política para reflejar cambios en el servicio, proveedores o requisitos legales. Publicaremos la nueva versión en esta página y actualizaremos la fecha indicada al inicio.",
          "We may update this policy to reflect changes to the service, providers, or legal requirements. We will publish the new version on this page and update the date shown above.",
        ),
        paragraph(
          "Para consultas de privacidad o solicitudes de datos, contacta al propietario de la aplicación en Discord: @bryanjosue_17. Incluye únicamente tu identificador de usuario o servidor y una descripción de la solicitud; nunca envíes contraseñas ni tokens.",
          "For privacy questions or data requests, contact the application owner on Discord: @bryanjosue_17. Include only your user or server identifier and a description of the request; never send passwords or tokens.",
        ),
      ],
    },
  ],
});

