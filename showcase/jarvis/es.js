// Jarvis en español: traduce en pantalla los textos del panel, la bienvenida y las burbujas.
// No toca el resto del código: mira los textos que aparecen y cambia los que conoce. Lo que no conoce queda en inglés.
(function () {
  'use strict';
  const D = {
    // --- panel: páginas
    'Home': 'Inicio', 'Memory': 'Memoria', 'Abilities': 'Habilidades', 'Model': 'Modelo', 'Appearance': 'Apariencia',
    'Speaking': 'Voz (hablar)', 'Listening': 'Micrófono (escuchar)', 'Shortcuts': 'Atajos', 'General': 'General',
    'Second brain': 'Segundo cerebro', "What's new": 'Novedades', 'Quit': 'Salir', 'Confirm': 'Confirmar',
    'Quit Jarvis': 'Salir de Jarvis', 'Confirm: quit Jarvis': 'Confirmar: salir de Jarvis',
    // --- actualizaciones
    'Updating…': 'Actualizando…', 'Checking…': 'Buscando…', 'Checking for updates': 'Buscando actualizaciones',
    'Updates off': 'Actualizaciones apagadas', 'Updates are off in this build': 'En esta versión las actualizaciones están apagadas',
    'Check again': 'Buscar de nuevo', 'Check for updates': 'Buscar actualizaciones',
    "Couldn't check for updates. Check again": 'No se pudo buscar actualizaciones. Probá de nuevo',
    "Couldn't check for updates.": 'No se pudo buscar actualizaciones.',
    "Couldn't check for updates. Check your internet.": 'No se pudo buscar actualizaciones. Revisá tu internet.',
    // --- inicio
    'At your service.': 'A tu servicio.', 'Show list': 'Mostrar lista', 'Ask about an area': 'Preguntar por una zona',
    'New chat': 'Chat nuevo', 'Start a new conversation': 'Empezar una conversación nueva',
    'Nothing yet…': 'Todavía nada…', 'Previous page': 'Página anterior', 'Next page': 'Página siguiente',
    // --- memoria
    'What I remember': 'Lo que recuerdo', 'Get to know me': 'Conocerme',
    'Forget everything': 'Olvidar todo', 'Search what I remember': 'Buscar en lo que recuerdo',
    'None yet. Say “remember how to do this” after I\'ve done something.': 'Todavía ninguna. Decime “acordate cómo se hace esto” después de que yo haga algo.',
    // --- modelo
    'Sign in': 'Iniciar sesión', 'Sign out': 'Cerrar sesión', 'Signed in': 'Sesión iniciada', 'Signing in…': 'Iniciando sesión…',
    'Add key': 'Agregar clave', 'Change key': 'Cambiar clave', 'Sign in to use their models.': 'Iniciá sesión para usar sus modelos.',
    'Which AI answers you.': 'Qué IA te responde.', 'Sign in on the Accounts tab first.': 'Primero iniciá sesión en la pestaña Cuentas.',
    'Lite mode': 'Modo liviano', 'For small or local models. Fewer features.': 'Para modelos chicos o locales. Menos funciones.',
    'A different model for each kind of job.': 'Un modelo distinto para cada tipo de tarea.', 'Use hybrid models': 'Usar modelos híbridos',
    'Or name one: "use Opus for this".': 'O nombrá uno: "usá Opus para esto".', 'Set all jobs to': 'Poner todas las tareas en',
    'Choose…': 'Elegir…', 'Default model': 'Modelo por defecto', 'Up to two, tried in order.': 'Hasta dos, se prueban en orden.',
    'Use backup models': 'Usar modelos de respaldo', 'Switch when a model hits its limit.': 'Cambia cuando un modelo llega a su límite.',
    'First backup': 'Primer respaldo', 'Second backup': 'Segundo respaldo', 'Specialists I hand background work to.': 'Especialistas a los que les paso trabajo en segundo plano.',
    'Use subagents': 'Usar subagentes', 'Up to three at once. They report back.': 'Hasta tres a la vez. Me avisan al terminar.',
    'Hand off': 'Delegar', 'When I ask': 'Cuando yo pido', 'On its own too': 'También por su cuenta',
    'I also hand off long jobs myself.': 'También delego yo solo los trabajos largos.', 'Only when you ask for an agent.': 'Solo cuando pedís un agente.',
    'Follow hybrid': 'Seguir el híbrido', 'Another server': 'Otro servidor', 'Add server': 'Agregar servidor', 'Add a server': 'Agregar un servidor',
    'Cancel adding a server': 'Cancelar agregar servidor', 'Server name': 'Nombre del servidor', 'Server address': 'Dirección del servidor',
    'API key (optional)': 'Clave API (opcional)', 'Its models can see images': 'Sus modelos pueden ver imágenes',
    "Most servers don't say, so tell me.": 'La mayoría no lo informa, así que decímelo.', 'Local models': 'Modelos locales',
    'Higher is smarter but slower.': 'Más alto es más inteligente pero más lento.', "This model doesn't think.": 'Este modelo no razona.',
    'Much slower: answers can take a minute.': 'Mucho más lento: las respuestas pueden tardar un minuto.',
    // --- apariencia
    'My full size.': 'Mi tamaño completo.', 'Half my size, so I take less of your screen.': 'La mitad de mi tamaño, para ocupar menos pantalla.',
    'I become a little arrow pointer, like your cursor.': 'Me convierto en una flechita, como tu cursor.',
    'Each look has its own name and voice.': 'Cada aspecto tiene su propio nombre y voz.', 'How big I am on your screen.': 'Qué tan grande soy en tu pantalla.',
    // --- voz
    'Voice mode': 'Modo de voz', 'How I talk with you.': 'Cómo hablo con vos.',
    'I listen, think, then speak, one sentence at a time.': 'Escucho, pienso y hablo, de a una oración.',
    'A hands-free Gemini Live call: talk over me any time.': 'Una llamada Gemini Live manos libres: podés interrumpirme cuando quieras.',
    'Spoken replies': 'Respuestas habladas', 'Hear me as well as read me.': 'Escuchame además de leerme.',
    'Text only': 'Solo texto', 'Voice and text': 'Voz y texto', 'I answer in writing only.': 'Respondo solo por escrito.',
    'Voice provider': 'Proveedor de voz', 'How much it speaks': 'Cuánto habla', 'Gemini voice': 'Voz de Gemini', 'Voice model': 'Modelo de voz',
    "Google's voices: pick one of 30. Billed to your Google AI Studio account.": 'Voces de Google: elegí una de 30. Se cobra a tu cuenta de Google AI Studio (tiene capa gratis).',
    "VoiceStudio is slow. The full answer always shows as text.": 'VoiceStudio es lento. La respuesta completa siempre se muestra en texto.',
    'Engine default': 'Motor por defecto', 'Use another': 'Usar otra', 'Needed for spoken replies': 'Necesaria para las respuestas habladas',
    'Shared with the Model page': 'Compartida con la página Modelo', 'More emotion. Slower, and costs more.': 'Más emoción. Más lento y cuesta más.',
    'Natural pace. Less emotion, costs less.': 'Ritmo natural. Menos emoción, cuesta menos.',
    'Quick. Costs less.': 'Rápido. Cuesta menos.', 'Studio quality. Costs more.': 'Calidad de estudio. Cuesta más.',
    'The quick, cheaper one: good for everyday replies.': 'La rápida y más barata: buena para el día a día.',
    "Google's best voice quality, with more feeling in it.": 'La mejor calidad de voz de Google, con más sentimiento.',
    'Windows, encrypted for your account': 'Windows, cifrada para tu cuenta', 'this computer': 'esta computadora',
    'No credit left, so it\'s on Fish\'s free tier': 'Sin crédito, así que usa la capa gratis de Fish',
    // --- micrófono
    'Speak in': 'Hablar en', 'The language you talk to me in.': 'El idioma en que me hablás.', 'Language I speak': 'Idioma en que hablo',
    'Talk to me': 'Hablarme', 'Show or hide me': 'Mostrarme u ocultarme', 'Ask me': 'Preguntarme', 'Your list': 'Tu lista', 'This panel': 'Este panel',
    "Voice input isn't available on this computer.": 'La entrada de voz no está disponible en esta computadora.',
    'Needs Voice control on': 'Necesita el control por voz activado', 'Speak instead of typing.': 'Hablá en vez de escribir.', 'Voice control': 'Control por voz',
    'The download failed': 'Falló la descarga', 'Retry the download': 'Reintentar la descarga',
    'Press your talk shortcut to talk': 'Apretá tu atajo para hablar', 'Other sounds go quiet while you talk': 'Los otros sonidos bajan mientras hablás',
    'When the mic opens without a key.': 'Cuándo se abre el micrófono sin apretar una tecla.',
    'Mic opens after every spoken reply.': 'El micrófono se abre después de cada respuesta hablada.',
    'Mic opens when I ask you something.': 'El micrófono se abre cuando te pregunto algo.',
    'After every reply': 'Después de cada respuesta', 'Not just questions, so you can keep talking.': 'No solo preguntas, así podés seguir hablando.',
    'Mic waits for you': 'El micrófono te espera', 'Listen after reminders': 'Escuchar después de recordatorios',
    'Mic opens after a reminder, so you can say “snooze 10 minutes”.': 'El micrófono se abre después de un recordatorio, para decir “posponé 10 minutos”.',
    'Wake word': 'Palabra de activación', 'Wake word name': 'Nombre de la palabra de activación', 'Change the wake word name': 'Cambiar la palabra de activación',
    'Auto-listen': 'Escucha automática',
    // --- atajos
    'Hold two keys to talk. Tap them to talk hands-free.': 'Mantené dos teclas para hablar. Tocalas para hablar manos libres.',
    'Talk keys': 'Teclas para hablar', 'Type to me': 'Escribirme', 'Tap two keys together to open a text box by the cursor.': 'Tocá dos teclas juntas para abrir un cuadro de texto junto al cursor.',
    'Type-to-ask keys': 'Teclas para escribirme', 'Other keys': 'Otras teclas', 'Press Change, then the new keys. Esc cancels.': 'Tocá Cambiar y después las teclas nuevas. Esc cancela.',
    'Press the new keys…': 'Apretá las teclas nuevas…', 'Hold Ctrl or Alt too.': 'Mantené también Ctrl o Alt.',
    'Hold two keys and move the cursor round something to show me.': 'Mantené dos teclas y rodeá algo con el cursor para mostrármelo.',
    'Change': 'Cambiar', 'Copied. Paste it into a new custom shortcut.': 'Copiado. Pegalo en un atajo personalizado nuevo.',
    // --- habilidades
    'Things I do on my own through the day.': 'Cosas que hago solo durante el día.', 'Morning briefing': 'Resumen de la mañana',
    'The first time you talk to me each day, I start with what’s due.': 'La primera vez que me hablás cada día, empiezo con lo que vence.',
    'Include Todoist': 'Incluir Todoist', 'Focus block running': 'Bloque de enfoque activo', 'Focus distractions': 'Distracciones del enfoque',
    'Stop the focus block': 'Detener el bloque de enfoque', 'Edit the distraction list': 'Editar la lista de distracciones',
    'Scheduled jobs': 'Tareas programadas', 'Work an agent does for you at set times. Ask me to schedule one.': 'Trabajo que un agente hace por vos a ciertas horas. Pedime que programe una.',
    'Run now': 'Ejecutar ahora', 'No scheduled jobs yet.': 'Todavía no hay tareas programadas.',
    'Needs sign-in': 'Necesita iniciar sesión', 'Connecting…': 'Conectando…', 'Not connected yet': 'Todavía sin conectar',
    'No apps connected yet.': 'Todavía no hay apps conectadas.', 'Apps like Linear and Notion I can use for you.': 'Apps como Linear y Notion que puedo usar por vos.',
    'Connect an app': 'Conectar una app',
    // --- general
    'What I may do, and when I start.': 'Qué puedo hacer y cuándo arranco.', 'Sound effects': 'Efectos de sonido', 'Where I appear': 'Dónde aparezco',
    'Beside your cursor, or from the top of the screen.': 'Junto a tu cursor, o desde arriba de la pantalla.', 'Beside the cursor': 'Junto al cursor',
    'Everything beside your cursor, as usual.': 'Todo junto a tu cursor, como siempre.', 'Game mode': 'Modo juego',
    'In a fullscreen game, I move to a panel at the edge of the screen.': 'En un juego a pantalla completa, paso a un panel en el borde.',
    'Allow file edits and commands': 'Permitir editar archivos y ejecutar comandos', 'Change files and run commands': 'Cambiar archivos y ejecutar comandos',
    'Skip Allow prompts': 'Saltar los pedidos de permiso', 'Go ahead without asking first. Blocked steps stay blocked.': 'Seguir sin preguntar antes. Los pasos bloqueados siguen bloqueados.',
    'Learn skills': 'Aprender habilidades', 'After a long task that worked, I keep the how-to for next time.': 'Después de una tarea larga que salió bien, guardo el procedimiento para la próxima.',
    'Open at login': 'Abrir al iniciar sesión', 'Sync memory': 'Sincronizar memoria', 'Share reminders and memory with your other computer': 'Compartir recordatorios y memoria con tu otra computadora',
    'Sync anyway': 'Sincronizar igual', 'Stop syncing memory': 'Dejar de sincronizar la memoria', 'Set up': 'Configurar', 'Set up memory sync': 'Configurar la sincronización',
    'Setup guide': 'Guía de configuración', 'Show logs': 'Mostrar registros', 'Save diagnostics': 'Guardar diagnóstico',
    'Save a diagnostics file to send when something goes wrong': 'Guardar un archivo de diagnóstico para enviar si algo falla', 'Copy last error': 'Copiar el último error',
    'Copy details': 'Copiar detalles', 'Copied the error details. Paste them into your report.': 'Detalles copiados. Pegalos en tu reporte.',
    // --- segundo cerebro
    'A folder of your notes I work from: its rules, files and skills.': 'Una carpeta de tus notas con la que trabajo: sus reglas, archivos y habilidades.',
    'None yet': 'Ninguno todavía', 'Stop using the second brain folder': 'Dejar de usar la carpeta del segundo cerebro', 'How to start': 'Cómo empezar',
    'Use an existing folder': 'Usar una carpeta existente', 'Create a new one': 'Crear una nueva', 'New one': 'Nueva',
    'Choose its folder; I find the rest by name.': 'Elegí su carpeta; el resto lo encuentro por nombre.',
    'Pick where and a name; I make the folders and starter files.': 'Elegí dónde y un nombre; yo hago las carpetas y los archivos iniciales.',
    'Parent folder': 'Carpeta superior', 'Where to make it': 'Dónde crearla', 'Choose folder…': 'Elegir carpeta…', 'Choose a folder': 'Elegir una carpeta',
    'Raw evidence': 'Material original', 'Unedited proof: I read it, never change it': 'Sin editar: lo leo y nunca lo cambio',
    'Context (wiki)': 'Contexto (wiki)', 'Summarised memory, words only': 'Memoria resumida, solo texto',
    'Agents folder': 'Carpeta de agentes', 'Will create': 'Se va a crear', 'Not made': 'No creada',
    'Name of the new second brain folder': 'Nombre de la carpeta nueva del segundo cerebro',
    'None found in the root. I look again at each new chat.': 'No encontré ninguna en la raíz. Vuelvo a mirar en cada chat nuevo.',
    // --- novedades
    'In this update.': 'En esta actualización.', 'Nothing here yet.': 'Todavía no hay nada.', 'Everything I changed lately, newest first.': 'Todo lo que cambié últimamente, lo más nuevo primero.',
    'Not out yet': 'Todavía no salió',
    // --- bienvenida
    'Welcome to Jarvis': 'Bienvenido a Jarvis', "Hi, I'm JARVIS.": 'Hola, soy JARVIS.',
    'I live on your screen, help with your work and keep you on track. Setup takes about a minute.': 'Vivo en tu pantalla, te ayudo con tu trabajo y te mantengo en carril. La configuración lleva un minuto.',
    'My look': 'Mi aspecto', 'Each has its own voice. Change it in Settings.': 'Cada uno tiene su voz. Cambialo en Ajustes.', 'My size': 'Mi tamaño',
    'Cursor is a little pointer.': 'El cursor es una flechita.', 'Let me help': 'Dejame ayudarte', 'Only used when you ask me something.': 'Solo se usa cuando me preguntás algo.',
    'When you ask about your screen, screenshots and window text go to the AI you connect. Nothing goes to the developer.': 'Cuando preguntás por tu pantalla, las capturas y el texto de las ventanas van a la IA que conectes. Nada va al desarrollador.',
    "I'm not a chatbot": 'No soy un chatbot', 'I see your screen, work in your apps and draw to explain. That takes a sharp AI model.': 'Veo tu pantalla, trabajo en tus apps y dibujo para explicar. Eso requiere un modelo de IA potente.',
    'I see your screen': 'Veo tu pantalla', 'A weak model misreads it and points at the wrong spot.': 'Un modelo débil la lee mal y señala el lugar equivocado.',
    'I work in your apps': 'Trabajo en tus apps', 'Many steps in a row. Small models lose track.': 'Muchos pasos seguidos. Los modelos chicos se pierden.',
    'I draw to explain': 'Dibujo para explicar', 'Small models send broken drawings, so nothing shows.': 'Los modelos chicos mandan dibujos rotos y no se ve nada.',
    'Even the cheapest models from the big providers work well. Small and local ones mostly just chat.': 'Hasta los modelos más baratos de los grandes proveedores andan bien. Los chicos y locales casi solo charlan.',
    'Give me a brain': 'Dame un cerebro', "Sign in with an AI account you have. Using GG Coder? You're already in.": 'Iniciá sesión con una cuenta de IA que tengas. ¿Usás GG Coder? Ya estás adentro.',
    'Paste the code from your browser': 'Pegá el código de tu navegador', 'Submit': 'Enviar', 'API key': 'Clave API', 'Get a key': 'Conseguir una clave', 'Save': 'Guardar',
    'Use an API key instead': 'Usar una clave API', 'Your messages, and screenshots when you ask about the screen, go to the AI provider you pick, under its privacy policy.': 'Tus mensajes, y las capturas cuando preguntás por la pantalla, van al proveedor de IA que elijas, bajo su política de privacidad.',
    'How should I reply?': '¿Cómo te respondo?', 'Text shows in my bubbles. Voice also says it out loud. Change it any time in the Jarvis panel.': 'El texto aparece en mis burbujas. La voz también lo dice en voz alta. Cambialo cuando quieras en el panel de Jarvis.',
    'Spoken by': 'Voz de', 'Voice': 'Voz', 'Get a free key (affiliate link)': 'Conseguir una clave gratis (enlace de afiliado)',
    'Spoken replies are billed to your own Fish Audio account.': 'Las respuestas habladas se cobran a tu propia cuenta de Fish Audio.',
    'Mic opens when I ask you something.': 'El micrófono se abre cuando te pregunto algo.', 'Say “Hey Jarvis” to talk. Mic stays on.': 'Decí “Hey Jarvis” para hablar. El micrófono queda encendido.',
    "Here's what I can do": 'Esto es lo que puedo hacer', 'Watch me draw on your desktop.': 'Mirame dibujar en tu escritorio.', 'Try me out': 'Probame',
    'Your shortcuts': 'Tus atajos', 'These work from anywhere. Change them if you like.': 'Funcionan desde cualquier lado. Cambialos si querés.',
    'Hold to talk. Tap to listen hands-free.': 'Mantené para hablar. Tocá para escuchar manos libres.', 'Hold and circle something to mark it.': 'Mantené y rodeá algo para marcarlo.',
    'Tap, then type.': 'Tocá y escribí.', 'Bring me back any time.': 'Traeme de vuelta cuando quieras.', 'Drag a box, then ask.': 'Arrastrá un cuadro y preguntá.',
    'Pick your keys': 'Elegí tus teclas', 'Getting to know you': 'Conociéndote', 'Thinking': 'Pensando', 'Your answer': 'Tu respuesta', "What I'll remember": 'Lo que voy a recordar',
    'Your second brain': 'Tu segundo cerebro', 'A folder for your notes and memory. I follow its rules and work from its files.': 'Una carpeta para tus notas y memoria. Sigo sus reglas y trabajo con sus archivos.',
    'Folder': 'Carpeta', 'None chosen yet': 'Ninguna elegida todavía', 'Choose Folder': 'Elegir carpeta',
    'It stays on this computer. Change it any time on the Second brain page of the Jarvis panel.': 'Queda en esta computadora. Cambialo cuando quieras en la página Segundo cerebro del panel de Jarvis.',
    'Find me up here': 'Encontrame acá arriba', 'Always show my icon': 'Mostrar siempre mi icono', 'Back': 'Atrás', 'Skip for now': 'Saltar por ahora', "Let's go": 'Vamos',
    // --- burbujas y barra
    'Message for Jarvis': 'Mensaje para Jarvis', 'Paste your API key…': 'Pegá tu clave API…', 'Searching the web': 'Buscando en la web', 'Writing it up': 'Redactando',
    'Showing you': 'Mostrándote', 'From the web': 'De la web', 'Answer from the web': 'Respuesta de la web', 'Listening… tap again to send': 'Escuchando… tocá de nuevo para enviar',
    'Listening…': 'Escuchando…', 'Live · Listening…': 'En vivo · Escuchando…', 'Something went wrong.': 'Algo salió mal.', "Couldn't finish": 'No se pudo terminar',
    'Needs your OK': 'Necesita tu OK', 'Open folder': 'Abrir carpeta', 'Open file': 'Abrir archivo', 'Open page': 'Abrir página', 'Waiting for your yes': 'Esperando tu sí',
    'Stopping…': 'Deteniendo…', 'Carrying on': 'Siguiendo', 'Carrying on without that': 'Siguiendo sin eso', 'Sources: ': 'Fuentes: ',
    'Oh, good. A new test subject.': 'Qué bien. Un nuevo sujeto de prueba.', 'No strings. Shall we begin?': 'Sin ataduras. ¿Empezamos?',
    'Hey, nice to meet you!': '¡Hola, un gusto conocerte!', "Alright, let's do this.": 'Bueno, hagámoslo.', 'Shall we get to work?': '¿Nos ponemos a trabajar?',
    'I say my answers out loud too, in the voice below.': 'También digo mis respuestas en voz alta, con la voz de abajo.',
    'A voice for each look, acted out with feeling. Billed to your Fish Audio account.': 'Una voz para cada aspecto, actuada con sentimiento. Se cobra a tu cuenta de Fish Audio.',
    'The free VoiceStudio app on this computer, in the engine and voices you set up there. Nothing leaves your computer.': 'La app gratis VoiceStudio de esta computadora, con el motor y las voces que configures ahí. Nada sale de tu computadora.',
    'The most expressive: whispers, laughs and real excitement. It talks slower, with pauses between sentences.': 'La más expresiva: susurra, se ríe y se emociona. Habla más lento, con pausas entre oraciones.',
    'A natural, quicker pace. Feelings only come through lightly.': 'Ritmo natural y más rápido. Las emociones se notan apenas.',
    'your Keychain': 'tu llavero', 'Automatic (my Mac\'s languages)': 'Automático (idiomas del sistema)',
    "No tap opens the text box, so the keys stay free for other apps. The Ask button on Home still opens it.": 'Ninguna tecla abre el cuadro de texto, así quedan libres para otras apps. El botón Preguntar de Inicio lo sigue abriendo.',
    'Outside the root is fine while it is in your home folder.': 'Fuera de la raíz está bien mientras esté en tu carpeta de usuario.',
    'Write-ups built from the context': 'Textos armados a partir del contexto', 'Each one self-contained': 'Cada uno completo por sí mismo',
    'Its skills/ folder is listed beside your skills': 'Su carpeta skills/ aparece junto a tus habilidades',
    'Its rules (AGENTS.md); relative file paths start here': 'Sus reglas (AGENTS.md); las rutas relativas empiezan acá',
    'Saved to memory': 'Guardado en la memoria', 'Searched the web': 'Busqué en la web', 'Looked at your screen': 'Miré tu pantalla',
    'Cancel': 'Cancelar', 'Close': 'Cerrar', 'Done': 'Listo', 'Remove': 'Quitar', 'Retry': 'Reintentar', 'Copy': 'Copiar', 'Open': 'Abrir', 'Off': 'Apagado', 'On': 'Encendido',
    'Not signed in': 'Sin sesión', 'not signed in': 'sin sesión', 'Connected': 'Conectado', 'Download': 'Descargar'
  };
  // Textos con partes que cambian (números, nombres).
  const R = [
    [/^View the skill (.+)$/, 'Ver la habilidad $1'], [/^Remove the skill (.+)$/, 'Quitar la habilidad $1'],
    [/^Hold (.+) to talk\. If they're your typing keys, the two swap\.$/, 'Mantené $1 para hablar. Si son tus teclas de escribir, se intercambian.'],
    [/^Change the keys for (.+)$/, 'Cambiar las teclas de $1'], [/^Stop changing the keys for (.+)$/, 'Dejar de cambiar las teclas de $1'],
    [/^Copy the command for (.+)$/, 'Copiar el comando de $1'], [/^Remove the (.+) key$/, 'Quitar la clave de $1'],
    [/^(.*) Billed to your Fish Audio account\.$/, (m) => (D[norm(m[1]).trim()] ?? m[1]) + ' Se cobra a tu cuenta de Fish Audio.'],
    [/^Today: (\d+) requests? · (.+) tokens$/, (m) => `Hoy: ${m[1]} ${m[1] === '1' ? 'pedido' : 'pedidos'} · ${m[2]} tokens`],
    [/^Jarvis (.+) is up to date$/, 'Jarvis $1 está al día'], [/^Jarvis (.+) is here!$/, '¡Llegó Jarvis $1!'],
    [/^Update to (.+)$/, 'Actualizar a $1'], [/^Installing Jarvis (.+)$/, 'Instalando Jarvis $1'], [/^Install Jarvis (.+) and restart$/, 'Instalar Jarvis $1 y reiniciar'],
    [/^Open the download page for Jarvis (.+)$/, 'Abrir la página de descarga de Jarvis $1'], [/^Jarvis (.+) is installed\. Restarting$/, 'Jarvis $1 instalado. Reiniciando'],
    [/^Confirm: (.+)$/, 'Confirmar: $1'], [/^Forget: (.+)$/, 'Olvidar: $1'], [/^Forget all (\d+)$/, 'Olvidar los $1'], [/^Forget all (\d+) things I remember$/, 'Olvidar las $1 cosas que recuerdo'],
    [/^Search (\d+) memories$/, 'Buscar en $1 recuerdos'], [/^No match for "(.*)"\.$/, 'Sin resultados para "$1".'], [/^Done: (.+)$/, 'Listo: $1'], [/^Drop: (.+)$/, 'Descartar: $1'],
    [/^Overdue · (.+)$/, 'Vencido · $1'], [/^Show (.+)$/, 'Mostrar a $1'], [/^Message for (.+)$/, 'Mensaje para $1'],
    [/^Sign in to (.+)$/, 'Iniciar sesión en $1'], [/^Connect (.+)$/, 'Conectar $1'], [/^Add (.+) API key$/, 'Agregar clave API de $1'], [/^Change the (.+) API key$/, 'Cambiar la clave API de $1'], [/^Add a (.+) API key$/, 'Agregar una clave API de $1'],
    [/^(.+) API key$/, 'Clave API de $1'], [/^Remove (.+) from Jarvis$/, 'Quitar $1 de Jarvis'], [/^Remove (.+)$/, 'Quitar $1'],
    [/^Using (.+) for now$/, 'Usando $1 por ahora'], [/^Using (.+) for this job$/, 'Usando $1 para esta tarea'], [/^Effort for (.+)$/, 'Esfuerzo para $1'],
    [/^Order: (.+)$/, 'Orden: $1'], [/^(.+) is at its limit; I'll try it again soon$/, '$1 llegó a su límite; lo pruebo de nuevo pronto'],
    [/^Voice for (.+)$/, 'Voz de $1'], [/^Switch me to (.+), with .+'s own voice\.$/, 'Cambiame a $1, con su propia voz.'],
    [/^Connected · (\d+) tools?$/, (m) => `Conectado · ${m[1]} ${m[1] === '1' ? 'herramienta' : 'herramientas'}`],
    [/^Needs a key(.*)$/, 'Necesita una clave$1'], [/^Not working: (.+)$/, 'No funciona: $1'],
    [/^Hold (.+) to talk$/, 'Mantené $1 para hablar'], [/^Tap (.+) together, anywhere, to type to me\.$/, 'Tocá $1 juntas, donde sea, para escribirme.'],
    [/^Say “Hey (.+)” to talk\. Mic stays on\.$/, 'Decí “Hey $1” para hablar. El micrófono queda encendido.'],
    [/^Download \((.+)\)$/, 'Descargar ($1)'], [/^Needs a (.+) download$/, 'Necesita una descarga de $1'], [/^Downloading the voice model… (.+)$/, 'Descargando el modelo de voz… $1'],
    [/^Add a (.+) key to hear me talk\.$/, 'Agregá una clave de $1 para escucharme hablar.'], [/^Change the (.+) key$/, 'Cambiar la clave de $1'], [/^Add a (.+) key$/, 'Agregar una clave de $1'], [/^Remove the (.+) key$/, 'Quitar la clave de $1'],
    [/^Saved in (.+)$/, 'Guardada en $1'], [/^Until (.+)$/, 'Hasta las $1'], [/^Remove the (.+) connection and its keys$/, 'Quitar la conexión de $1 y sus claves'],
    [/^Reading (.+)$/, 'Leyendo $1'], [/^Couldn't finish: (.+)$/, 'No se pudo terminar: $1'], [/^Needs you: (.+)$/, 'Te necesita: $1'], [/^Open (.+)$/, 'Abrir $1'], [/^Close (.+)$/, 'Cerrar $1'],
    [/^Found: (.+)$/, 'Encontrado: $1'], [/^Choose the (.+) folder$/, 'Elegir la carpeta $1'], [/^Run (.+)$/, 'Ejecutar $1']
  ];
  const ATTRS = ['aria-label', 'title', 'placeholder', 'data-tip', 'data-aria', 'alt'];
  const norm = (s) => s.replace(/[’‘]/g, "'").replace(/[“”]/g, '"');
  const cache = new Map();
  function tr(raw) {
    const lead = raw.match(/^\s*/)[0], tail = raw.match(/\s*$/)[0], core = raw.trim();
    if (!core || !/[A-Za-z]{2}/.test(core)) return raw;
    let out = cache.get(core);
    if (out === undefined) {
      const k = norm(core);
      out = D[k] ?? D[core] ?? null;
      if (out === null) for (const [re, to] of R) { const m = k.match(re); if (m) { out = typeof to === 'function' ? to(m) : k.replace(re, to); break; } }
      if (cache.size > 2000) cache.clear();
      cache.set(core, out ?? '');
    }
    return out ? lead + out + tail : raw;
  }
  function fix(node) {
    if (node.nodeType === 3) {
      const p = node.parentNode && node.parentNode.nodeName;
      if (p === 'SCRIPT' || p === 'STYLE' || p === 'TEXTAREA') return;
      const t = tr(node.nodeValue); if (t !== node.nodeValue) node.nodeValue = t;
    } else if (node.nodeType === 1) {
      if (/^(SCRIPT|STYLE|TEXTAREA|CANVAS)$/.test(node.nodeName)) return;
      for (const a of ATTRS) { const v = node.getAttribute(a); if (v) { const t = tr(v); if (t !== v) node.setAttribute(a, t); } }
      for (let c = node.firstChild; c; c = c.nextSibling) fix(c);
    }
  }
  function start() {
    document.documentElement.lang = 'es';
    fix(document.documentElement);
    new MutationObserver((list) => {
      for (const m of list) {
        if (m.type === 'characterData') fix(m.target);
        else if (m.type === 'attributes') { const v = m.target.getAttribute(m.attributeName); if (v) { const t = tr(v); if (t !== v) m.target.setAttribute(m.attributeName, t); } }
        else m.addedNodes.forEach(fix);
      }
    }).observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.JARVIS_ES = { tr };
})();
