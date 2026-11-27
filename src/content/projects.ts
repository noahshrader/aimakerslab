import type { Lang } from '@/lib/lang'
import { PAGE_PATHS } from '@/i18n/routes'

export type ProjectKind = 'embed' | 'story' | 'comic'

export interface Project {
  slug: string
  name: string
  creator: string
  description: Record<Lang, string>
  /** Hero image on the project page. */
  image: string
  /** Card image in the gallery. */
  galleryImage: string
  kind: ProjectKind
  /** Spark embed for kind "embed"; story and comic projects render their own viewer. */
  embedUrl?: string
}

/** Alphabetical, which is also the previous/next order in the play viewer. */
export const PROJECTS: readonly Project[] = [
  {
    slug: '3d-bike-dodger',
    name: '3D Bike Dodger',
    creator: 'Los Greenes',
    description: {
      en: 'A 3D bike game where you dodge people in your path using the left and right arrow keys or on-screen buttons.',
      es: 'Un juego de bici en 3D en el que esquivas a la gente que se cruza en tu camino con las flechas izquierda y derecha o los botones en pantalla.',
    },
    image: '/p/hackathon-santibanez/3d-bike-dodger.webp',
    galleryImage: '/p/hackathon-santibanez/3d-bike-dodger.webp',
    kind: 'embed',
    embedUrl: 'https://spark-preview.aikidsclub.org/projects/3d-bike-dodger-eadedd48/embed/',
  },
  {
    slug: '3d-car-dodger',
    name: '3D Car Dodger',
    creator: 'Isaac',
    description: {
      en: 'A 3D driving game where you dodge oncoming traffic, collect coins, and try to survive as long as possible.',
      es: 'Un juego de conducción en 3D en el que esquivas el tráfico, recoges monedas e intentas sobrevivir el mayor tiempo posible.',
    },
    image: '/p/3d-car-dodger/thumb.png',
    galleryImage: '/p/3d-car-dodger/thumb.png',
    kind: 'embed',
    embedUrl: 'https://spark.aikidsclub.org/projects/3d-car-dodger-48dd4196/embed/',
  },
  {
    slug: '3d-city-explorer',
    name: '3D City Explorer',
    creator: 'Adrian',
    description: {
      en: 'A 3D game where you walk through a modern city, exploring the streets and collecting items for your inventory.',
      es: 'Un juego en 3D en el que caminas por las calles de una ciudad moderna, explorando y guardando objetos en tu inventario.',
    },
    image: '/p/3d-city-explorer/thumb.png',
    galleryImage: '/p/3d-city-explorer/thumb.png',
    kind: 'embed',
    embedUrl: 'https://spark.aikidsclub.org/projects/3d-city-explorer-b862517e/embed/',
  },
  {
    slug: '3d-dam-builder',
    name: '3D Dam Builder',
    creator: 'Los Greenes',
    description: {
      en: 'A 3D building game — you stack blocks across a riverbed to build a dam, choosing between stone, wood, and steel with coins you earn.',
      es: 'Un juego de construcción en 3D: apilas bloques sobre un cauce para levantar una presa, eligiendo entre piedra, madera y acero según las monedas que tienes.',
    },
    image: '/p/hackathon-santibanez/3d-dam-builder.webp',
    galleryImage: '/p/hackathon-santibanez/3d-dam-builder.webp',
    kind: 'embed',
    embedUrl: 'https://spark-preview.aikidsclub.org/projects/3d-damn-builder-5795889d/embed/',
  },
  {
    slug: 'ajedrez-de-chris',
    name: 'Ajedrez de Chris',
    creator: 'Chris',
    description: {
      en: 'A playable chess board where you face a computer opponent set to balanced difficulty.',
      es: 'Un tablero de ajedrez donde juegas contra un rival controlado por ordenador con dificultad equilibrada.',
    },
    image: '/p/ajedrez-de-chris/thumb.png',
    galleryImage: '/p/ajedrez-de-chris/thumb.png',
    kind: 'embed',
    embedUrl: 'https://spark-preview.aikidsclub.org/projects/ajedrez-de-chris-9b7c3831/embed/',
  },
  {
    slug: 'anime-fighting-game',
    name: 'Anime Fighting Game',
    creator: 'Kenzo',
    description: {
      en: 'A turn-based fight between Luffy and Sanji. You pick Attack or Special and watch each hit knock down their health bars.',
      es: 'Un combate por turnos entre Luffy y Sanji. Eliges Ataque o Especial y ves cómo cada golpe baja las barras de vida.',
    },
    image: '/p/anime-fighting-game/thumb.png',
    galleryImage: '/p/anime-fighting-game/thumb.png',
    kind: 'embed',
    embedUrl: 'https://spark-preview.aikidsclub.org/projects/anime-fighting-game-05a6c419/embed/',
  },
  {
    slug: 'apples-kitchen-escape',
    name: "Apple's Kitchen Escape",
    creator: 'Milo',
    description: {
      en: 'You play as an apple, jumping over other fruits and vegetables to survive as long as you can.',
      es: 'Juegas con una manzana que salta sobre otras frutas y verduras para sobrevivir el mayor tiempo posible.',
    },
    image: '/p/apples-kitchen-escape/thumb.png',
    galleryImage: '/p/apples-kitchen-escape/thumb.png',
    kind: 'embed',
    embedUrl: 'https://spark-preview.aikidsclub.org/projects/apples-kitchen-escape-ef3757d3/embed/',
  },
  {
    slug: 'asteroid-dodger',
    name: 'Asteroid Dodger',
    creator: 'Oliwia',
    description: {
      en: 'You pilot a ship, steering with the arrow keys and shooting to dodge and clear a field of asteroids.',
      es: 'Pilotas una nave, la mueves con las flechas y disparas para esquivar y despejar un campo de asteroides.',
    },
    image: '/p/asteroid-dodger/thumb.png',
    galleryImage: '/p/asteroid-dodger/thumb.png',
    kind: 'embed',
    embedUrl: 'https://spark-preview.aikidsclub.org/projects/asteroid-dodger-b0567dd5/embed/',
  },
  {
    slug: 'atrapa-las-pipas',
    name: 'Atrapa las Pipas',
    creator: 'Hannah',
    description: {
      en: 'A hamster hunts for sunflower seeds scattered across the screen, and a counter at the top tracks how many pipas you collect.',
      es: 'Un hámster busca pipas de girasol repartidas por la pantalla, y un contador arriba lleva la cuenta de cuántas consigues.',
    },
    image: '/p/atrapa-las-pipas/thumb.png',
    galleryImage: '/p/atrapa-las-pipas/thumb.png',
    kind: 'embed',
    embedUrl: 'https://spark-preview.aikidsclub.org/projects/atrapa-las-pipas-0443fe34/embed/',
  },
  {
    slug: 'batalla-por-santibanez',
    name: 'Batalla por Santibáñez',
    creator: 'Luchadores de Santibáñez',
    description: {
      en: 'A battle royale for 20 fighters in Santibáñez de la Isla. You pick a character, grab weapons that fall from the sky, and aim then release to attack — last one standing wins.',
      es: 'Una batalla con 20 luchadores en Santibáñez de la Isla, todos contra todos. Eliges personaje, recoges armas que caen del cielo y apuntas y sueltas para atacar; gana el último en pie.',
    },
    image: '/p/hackathon-santibanez/batalla-por-santibanez.webp',
    galleryImage: '/p/hackathon-santibanez/batalla-por-santibanez.webp',
    kind: 'embed',
    embedUrl: 'https://spark-preview.aikidsclub.org/projects/batalla-por-santibanez-nuevo-c81bfe3e/embed/',
  },
  {
    slug: 'brr-brr-patapim-run',
    name: 'Brr Brr Patapim: Run!!!',
    creator: 'Ernestas',
    description: {
      en: 'An endless runner where meme phrases scroll in the background as you jump over obstacles to escape Sammy.',
      es: 'Un juego de correr sin parar con frases de memes de fondo, en el que saltas obstáculos para escapar de Sammy.',
    },
    image: '/p/brr-brr-patapim-run/thumb.png',
    galleryImage: '/p/brr-brr-patapim-run/thumb.png',
    kind: 'embed',
    embedUrl: 'https://spark-preview.aikidsclub.org/projects/brr-brr-patapim-run-c5bcf813/embed/',
  },
  {
    slug: 'carrera-en-santibanez',
    name: 'Carrera en Santibáñez',
    creator: 'Esniaga',
    description: {
      en: 'A 3D car race for up to five players — collect 15 coins and dodge the tires along the edges of the track.',
      es: 'Una carrera de coches en 3D para hasta cinco jugadores: recoges 15 monedas y esquivas las ruedas de los bordes de la pista.',
    },
    image: '/p/hackathon-santibanez/carrera-en-santibanez.webp',
    galleryImage: '/p/hackathon-santibanez/carrera-en-santibanez.webp',
    kind: 'embed',
    embedUrl: 'https://spark-preview.aikidsclub.org/projects/carrera-en-santibanez-61928084/embed/',
  },
  {
    slug: 'chess-champions-arena',
    name: 'Chess Champions Arena',
    creator: 'Leo',
    description: {
      en: 'Chess with a twist: capture pieces to earn gold, then spend it in a shop to unlock new moves and powers for your pieces.',
      es: 'Ajedrez con un giro: capturas piezas para ganar oro y lo gastas en una tienda para desbloquear nuevos movimientos y poderes.',
    },
    image: '/p/chess-champions-arena/thumb.png',
    galleryImage: '/p/chess-champions-arena/thumb.png',
    kind: 'embed',
    embedUrl: 'https://spark-preview.aikidsclub.org/projects/chess-champions-arena-5367a25c/embed/',
  },
  {
    slug: 'city-builder-quest',
    name: 'City Builder Quest',
    creator: 'David',
    description: {
      en: 'A blocky 3D city game — you explore the streets, talk to NPCs for quests, and buy buildings while earning XP.',
      es: 'Un juego de ciudad en 3D con bloques donde exploras las calles, hablas con los NPC para conseguir misiones y compras edificios mientras ganas experiencia.',
    },
    image: '/p/city-builder-quest/thumb.png',
    galleryImage: '/p/city-builder-quest/thumb.png',
    kind: 'embed',
    embedUrl: 'https://spark.aikidsclub.org/projects/city-builder-quest-c018ef55/embed/',
  },
  {
    slug: 'click-the-ants-off',
    name: 'Click The Ants Off',
    creator: 'Ernestas',
    description: {
      en: 'Ants march toward an apple in a tree, and you click them off before they reach it. Score earns you upgrades in the shop.',
      es: 'Las hormigas avanzan hacia una manzana en un árbol y tú las eliminas con clics antes de que lleguen. El puntaje se gasta en la tienda.',
    },
    image: '/p/click-the-ants-off/thumb.png',
    galleryImage: '/p/click-the-ants-off/thumb.png',
    kind: 'embed',
    embedUrl: 'https://spark-preview.aikidsclub.org/projects/click-the-ants-off-e5209034/embed/',
  },
  {
    slug: 'crazycat',
    name: 'Crazycat',
    creator: 'Chiara',
    description: {
      en: 'You send cats loose around a room to knock objects off shelves and furniture, then spend what you earn in the cat shop.',
      es: 'Sueltas a los gatos por una habitación para tirar objetos de estantes y muebles, y gastas lo ganado en la tienda de gatos.',
    },
    image: '/p/crazycat/thumb.png',
    galleryImage: '/p/crazycat/thumb.png',
    kind: 'embed',
    embedUrl: 'https://spark.aikidsclub.org/projects/crazycat-79a9effb/embed/',
  },
  {
    slug: 'desktop-escape',
    name: 'Desktop Escape',
    creator: 'Leo',
    description: {
      en: 'A retro desktop full of app icons - Roblox, Excel, Word, Paint, a working Minesweeper, a calculator - that you click through to find and solve puzzles, with hints like "flip it upside down" along the way.',
      es: 'Un escritorio retro lleno de iconos de apps - Roblox, Excel, Word, Paint, un Buscaminas jugable, calculadora - donde vas resolviendo puzles a base de clics, con pistas como "dale la vuelta" por el camino.',
    },
    image: '/p/desktop-escape/thumb.png',
    galleryImage: '/p/desktop-escape/thumb.png',
    kind: 'embed',
  },
  {
    slug: 'dragon-flap',
    name: 'Dragon Flap!',
    creator: 'Isaac & Marcos',
    description: {
      en: 'A flappy-bird style game: keep the dragon flying, dodge the gaps, and collect coins. Difficulty changes the gap size and how many points and coins you earn, and a shop unlocks skins, trails, and backgrounds.',
      es: 'Un juego al estilo flappy bird: mantienes al dragón volando, esquivas los huecos y recoges monedas. La dificultad cambia el tamaño de los huecos y los puntos y monedas que ganas, y una tienda desbloquea skins, estelas y fondos.',
    },
    image: '/p/dragon-flap/thumb.png',
    galleryImage: '/p/dragon-flap/thumb.png',
    kind: 'embed',
  },
  {
    slug: 'el-clasico-decisivo',
    name: 'El Clásico Decisivo',
    creator: 'Hugo',
    description: {
      en: 'You pick a side, Real Madrid or Barcelona, then make the big calls that decide a Clásico match.',
      es: 'Eliges tu equipo, Real Madrid o Barcelona, y tomas las decisiones que definen un Clásico.',
    },
    image: '/p/el-clasico-decisivo/thumb.png',
    galleryImage: '/p/el-clasico-decisivo/thumb.png',
    kind: 'embed',
    embedUrl: 'https://spark-preview.aikidsclub.org/projects/el-clasico-decisivo-ca943a8e/embed/',
  },
  {
    slug: 'el-duelo-de-penales',
    name: 'El Duelo de Penales',
    creator: 'Luis',
    description: {
      en: 'A penalty shootout game. Swipe from the ball toward the goal to shoot, and the screen tracks your goals and attempts.',
      es: 'Un juego de penaltis: deslizas desde la pelota hacia la portería para patear, y la pantalla lleva la cuenta de goles e intentos.',
    },
    image: '/p/el-duelo-de-penales/thumb.png',
    galleryImage: '/p/el-duelo-de-penales/thumb.png',
    kind: 'embed',
    embedUrl: 'https://spark-preview.aikidsclub.org/projects/el-duelo-de-penales-3a188797/embed/',
  },
  {
    slug: 'el-platano-corredor',
    name: '¡El Plátano Corredor!',
    creator: 'Conrado',
    description: {
      en: 'A running banana dodges falling forks and knives and jumps over spoons, controlled with the space bar or a tap.',
      es: 'Un plátano corredor esquiva tenedores y cuchillos que caen y salta cucharas, controlado con la barra espaciadora o un toque.',
    },
    image: '/p/el-platano-corredor/thumb.png',
    galleryImage: '/p/el-platano-corredor/thumb.png',
    kind: 'embed',
    embedUrl: 'https://spark-preview.aikidsclub.org/projects/el-platano-corredor-a2e8d7ad/embed/',
  },
  {
    slug: 'el-remix',
    name: 'El Remix',
    creator: 'Erin',
    description: {
      en: 'El Remix is a sports and culture magazine you generate yourself: pick a topic - football, music, boxing, basketball, or tennis - and it builds a random four-page issue with headlines like "El Clasico del siglo."',
      es: 'El Remix es una revista de deporte y cultura que tu generas: eliges un tema - futbol, musica, boxeo, baloncesto o tenis - y crea un numero aleatorio de cuatro paginas con titulares como "El Clasico del siglo".',
    },
    image: '/p/el-remix/thumb.png',
    galleryImage: '/p/el-remix/thumb.png',
    kind: 'embed',
  },
  {
    slug: 'elemental-card-battle',
    name: 'Elemental Card Battle',
    creator: 'Santi',
    description: {
      en: 'A card game where you design your own elemental fighter — pick an element, assign stat points, choose its moves — then battle other cards in the arena.',
      es: 'Un juego de cartas en el que diseñas tu propio luchador elemental: eliges un elemento, repartes puntos de estadísticas y sus movimientos, y lo llevas a la arena de combate.',
    },
    image: '/p/elemental-card-battle/thumb.png',
    galleryImage: '/p/elemental-card-battle/thumb.png',
    kind: 'embed',
    embedUrl: 'https://spark.aikidsclub.org/projects/elemental-card-battler-a2f3ed45/embed/',
  },
  {
    slug: 'en-bici-por-leon',
    name: 'En Bici por León',
    creator: 'Laprensa.es',
    description: {
      en: 'You ride a bike down the road, switching lanes to dodge pink cars and green tractors.',
      es: 'Montas en bici por la carretera y cambias de carril para esquivar los coches rosas y los tractores verdes.',
    },
    image: '/p/hackathon-santibanez/en-bici-por-leon.webp',
    galleryImage: '/p/hackathon-santibanez/en-bici-por-leon.webp',
    kind: 'embed',
    embedUrl: 'https://spark-preview.aikidsclub.org/projects/en-bici-por-leon-25b3ee99/embed/',
  },
  {
    slug: 'escape-osos',
    name: 'Escape Osos',
    creator: 'Sofia',
    description: {
      en: 'Escape de los Osos is a side-scrolling platformer: choose a character from dozens of options, then run and jump with the arrow keys, landing on top of bears to take them out.',
      es: 'Escape de los Osos es una plataformas de scroll lateral: eliges un personaje entre docenas de opciones y luego corres y saltas con las flechas, cayendo encima de los osos para eliminarlos.',
    },
    image: '/p/escape-osos/thumb.png',
    galleryImage: '/p/escape-osos/thumb.png',
    kind: 'embed',
  },
  {
    slug: 'football-game',
    name: 'Football Game',
    creator: 'Leonardo',
    description: {
      en: 'A simple soccer game — you use the arrow keys to kick the ball past the goalkeeper and score.',
      es: 'Un juego de fútbol sencillo: usas las flechas para chutar el balón y marcar gol esquivando al portero.',
    },
    image: '/p/football-game/thumb.png',
    galleryImage: '/p/football-game/thumb.png',
    kind: 'embed',
    embedUrl: 'https://spark.aikidsclub.org/projects/football-game-83ebb751/embed/',
  },
  {
    slug: 'gran-carrera-de-la-isla',
    name: 'Gran Carrera de la Isla',
    creator: 'Las Biciclets',
    description: {
      en: 'A bike race from Santibáñez de la Isla to Santa María de la Isla, playable solo or head-to-head with a friend.',
      es: 'Una carrera en bici de Santibáñez de la Isla a Santa María de la Isla, para jugar solo o contra un amigo.',
    },
    image: '/p/hackathon-santibanez/gran-carrera-de-la-isla.webp',
    galleryImage: '/p/hackathon-santibanez/gran-carrera-de-la-isla.webp',
    kind: 'embed',
    embedUrl: 'https://spark-preview.aikidsclub.org/projects/las-biciclets-cfb09eaa/embed/',
  },
  {
    slug: 'halloween',
    name: 'Halloween House',
    creator: '',
    description: {
      en: 'A seven-chapter illustrated novel. Alex Chen moves to Moonwood, where every house is decorated for Halloween by mid-October, and sees a mansion on the hill that the grown-ups think is empty.',
      es: 'Una novela ilustrada en siete capítulos. Alex Chen se muda a Moonwood, donde a mediados de octubre todas las casas ya están decoradas para Halloween, y ve en la colina una mansión que los adultos creen vacía.',
    },
    image: '/mini-camp/optimized/halloween-cover-card.webp',
    galleryImage: '/mini-camp/optimized/halloween-cover-card.webp',
    kind: 'story',
  },
  {
    slug: 'hamster-hambriento',
    name: 'Hámster Hambriento',
    creator: 'Nestor',
    description: {
      en: 'You move the cursor to help a hungry hamster catch sunflower seeds.',
      es: 'Mueves el cursor para ayudar a un hámster hambriento a atrapar pipas.',
    },
    image: '/p/hamster-hambriento/thumb.png',
    galleryImage: '/p/hamster-hambriento/thumb.png',
    kind: 'embed',
    embedUrl: 'https://spark-preview.aikidsclub.org/projects/hamster-hambriento-e4b389ba/embed/',
  },
  {
    slug: 'homemade-encyclopedia-floating-isles',
    name: 'Homemade Encyclopedia of the Floating Isles',
    creator: 'Leo',
    description: {
      en: 'An illustrated encyclopedia of an invented world, with entries on the peoples and creatures of the Floating Isles — where they live, what they wear, and what they ride.',
      es: 'Una enciclopedia ilustrada de un mundo inventado, con entradas sobre los pueblos y criaturas de las Islas Flotantes: dónde viven, qué visten y en qué se desplazan.',
    },
    image: '/p/homemade-encyclopedia-floating-isles/thumb.png',
    galleryImage: '/p/homemade-encyclopedia-floating-isles/thumb.png',
    kind: 'embed',
    embedUrl: 'https://spark.aikidsclub.org/projects/homemade-encyclopedia-of-the-floating-isles-838b2659/embed/',
  },
  {
    slug: 'huerto-heroico',
    name: 'Huerto Heroico',
    creator: 'Sandro',
    description: {
      en: 'A tower-defense garden game — plant sunflowers and other warrior plants to stop a zombie invasion before it reaches you.',
      es: 'Un juego de defensa tipo torre en un huerto: plantas girasoles y otras plantas guerreras para detener una invasión zombi.',
    },
    image: '/p/huerto-heroico/thumb.png',
    galleryImage: '/p/huerto-heroico/thumb.png',
    kind: 'embed',
    embedUrl: 'https://spark-preview.aikidsclub.org/projects/huerto-heroico-9712ec83/embed/',
  },
  {
    slug: 'huge-tag-game',
    name: 'Huge Tag Game',
    creator: 'Milo',
    description: {
      en: 'You control a dot in a game of tag, chasing colorful characters across a grid to tag all fourteen.',
      es: 'Controlas un punto en un juego del pilla-pilla: persigues a los personajes de colores por una cuadrícula para tocarlos a todos.',
    },
    image: '/p/huge-tag-game/thumb.png',
    galleryImage: '/p/huge-tag-game/thumb.png',
    kind: 'embed',
    embedUrl: 'https://spark-preview.aikidsclub.org/projects/huge-tag-game-a6104928/embed/',
  },
  {
    slug: 'juego-de-batalla',
    name: 'Juego de Batalla',
    creator: 'Martin',
    description: {
      en: 'A turn-based battle between a hero and a monster — press Attack and watch the health bars drop.',
      es: 'Un combate por turnos entre un héroe y un monstruo: pulsas Atacar y ves bajar la barra de vida.',
    },
    image: '/p/juego-de-batalla/thumb.png',
    galleryImage: '/p/juego-de-batalla/thumb.png',
    kind: 'embed',
    embedUrl: 'https://spark-preview.aikidsclub.org/projects/juego-de-batalla-1cdd37e9/embed/',
  },
  {
    slug: 'make-your-dream-team',
    name: 'Make Your Dream Team',
    creator: 'Fedir',
    description: {
      en: 'You build a football squad by buying player packs, then manage your team through matches and tournaments.',
      es: 'Construyes un equipo de fútbol comprando sobres de jugadores y lo gestionas en partidos y torneos.',
    },
    image: '/p/make-your-dream-team/thumb.png',
    galleryImage: '/p/make-your-dream-team/thumb.png',
    kind: 'embed',
    embedUrl: 'https://spark.aikidsclub.org/projects/make-your-dream-team-6a548c37/embed/',
  },
  {
    slug: 'marcoscraft',
    name: 'MarcosCraft',
    creator: 'Marcos',
    description: {
      en: 'MarcosCraft is a 2D adventure game where you mine, tame animals, fight, and craft items, with a shop and a cave to explore.',
      es: 'MarcosCraft es un juego de aventura 2D donde minas, domas animales, luchas y creas objetos, con una tienda y una cueva para explorar.',
    },
    image: '/p/marcoscraft/cover.png',
    galleryImage: '/p/marcoscraft/cover.png',
    kind: 'embed',
    embedUrl: 'https://spark-preview.aikidsclub.org/projects/marcoscraft-865dba2f/embed/',
  },
  {
    slug: 'master-chef-jr',
    name: 'Master Chef Jr',
    creator: 'Lara',
    description: {
      en: 'A cooking game where you follow recipes step by step to prepare dishes and serve them to customers.',
      es: 'Un juego de cocina en el que sigues recetas paso a paso para preparar platos y servirlos a los clientes.',
    },
    image: '/p/master-chef-jr/thumb.png',
    galleryImage: '/p/master-chef-jr/thumb.png',
    kind: 'embed',
    embedUrl: 'https://spark.aikidsclub.org/projects/cooking-game-4f3b7340/embed/',
  },
  {
    slug: 'matteos-football',
    name: "Matteo's Game of Football",
    creator: 'Matteo',
    description: {
      en: "Matteo's Game of Football lists real leagues and tournaments - La Liga, Premier League, Serie A, Copa del Rey, Champions League, the 2026 World Cup, Euro 2028 - each with its matchday count, ready to open.",
      es: "Matteo's Game of Football reune ligas y torneos reales - La Liga, Premier League, Serie A, Copa del Rey, Champions League, el Mundial 2026, la Eurocopa 2028 - cada uno con su numero de jornadas, listo para abrir.",
    },
    image: '/p/matteos-football/thumb.png',
    galleryImage: '/p/matteos-football/thumb.png',
    kind: 'embed',
  },
  {
    slug: 'mi-mascota-virtual',
    name: 'Mi Mascota Virtual',
    creator: 'Alessia',
    description: {
      en: 'A virtual pet hamster — you feed it and play with it to keep its hunger and happiness meters up.',
      es: 'Una mascota virtual: un hámster al que alimentas y con el que juegas para mantener sus niveles de hambre y felicidad.',
    },
    image: '/p/mi-mascota-virtual/thumb.png',
    galleryImage: '/p/mi-mascota-virtual/thumb.png',
    kind: 'embed',
    embedUrl: 'https://spark-preview.aikidsclub.org/projects/mi-mascota-virtual-0bd87182/embed/',
  },
  {
    slug: 'mi-mundo-de-videojuegos',
    name: 'Mi Mundo de Videojuegos',
    creator: 'Dario',
    description: {
      en: 'A top-down world you explore with the arrow keys, with monster encounters where you can attack or flee.',
      es: 'Un mundo visto desde arriba que exploras con las flechas, con encuentros contra monstruos en los que atacas o huyes.',
    },
    image: '/p/mi-mundo-de-videojuegos/thumb.png',
    galleryImage: '/p/mi-mundo-de-videojuegos/thumb.png',
    kind: 'embed',
    embedUrl: 'https://spark-preview.aikidsclub.org/projects/mi-mundo-de-videojuegos-f33b0c8b/embed/',
  },
  {
    slug: 'mi-tienda-animada',
    name: 'Mi Tienda Animada',
    creator: 'Zanzibar',
    description: {
      en: 'You run a shop day by day — open up, serve or turn away customers, charge for purchases, and sweep up before closing.',
      es: 'Llevas una tienda día a día: abres, atiendes o rechazas a los clientes, cobras las compras y barres antes de cerrar.',
    },
    image: '/p/hackathon-santibanez/mi-tienda-animada.webp',
    galleryImage: '/p/hackathon-santibanez/mi-tienda-animada.webp',
    kind: 'embed',
    embedUrl: 'https://spark-preview.aikidsclub.org/projects/mi-tienda-animada-e1f09a7c/embed/',
  },
  {
    slug: 'mi-tiendita',
    name: 'Mi Tiendita',
    creator: 'Zanzibar',
    description: {
      en: 'A shop-management game — you unload boxes to stock shelves each day and hit a sales goal to earn money for upgrades.',
      es: 'Un juego de gestión de una tienda: cada día sacas productos de las cajas para llenar las estanterías y cumplir la meta de ventas para ganar dinero.',
    },
    image: '/p/hackathon-santibanez/mi-tiendita.webp',
    galleryImage: '/p/hackathon-santibanez/mi-tiendita.webp',
    kind: 'embed',
    embedUrl: 'https://spark-preview.aikidsclub.org/projects/mi-tiendita-958f245a/embed/',
  },
  {
    slug: 'obby-maker',
    name: 'Obby Maker',
    creator: 'Lara',
    description: {
      en: 'Obby Maker is a tool for building obstacle-course levels. You place blocks, lava, spikes, and springs, then play the course you built.',
      es: 'Obby Maker es una herramienta para construir niveles de circuitos de obstáculos. Colocas bloques, lava, pinchos y resortes, y luego juegas el circuito.',
    },
    image: '/p/obby-maker/thumb.png',
    galleryImage: '/p/obby-maker/thumb.png',
    kind: 'embed',
    embedUrl: 'https://spark-preview.aikidsclub.org/projects/obby-maker-f0805fbf/embed/',
  },
  {
    slug: 'piolin-clicker',
    name: 'Piolín Clicker',
    creator: 'Sandro',
    description: {
      en: 'A clicker game — you tap a little yellow bird to earn points and spend them on upgrades in the shop.',
      es: 'Un juego clicker: tocas un pajarito amarillo para ganar puntos y los gastas en mejoras de la tienda.',
    },
    image: '/p/piolin-clicker/thumb.png',
    galleryImage: '/p/piolin-clicker/thumb.png',
    kind: 'embed',
    embedUrl: 'https://spark-preview.aikidsclub.org/projects/piolin-clicker-9f8d4b01/embed/',
  },
  {
    slug: 'pixel-craft-survival',
    name: 'Pixel Craft Survival',
    creator: 'Hudson',
    description: {
      en: 'A top-down survival game — you explore a grassy world with trees and chests, mine resources, and craft items to stay alive.',
      es: 'Un juego de supervivencia visto desde arriba: exploras un mundo de hierba con árboles y cofres, minas recursos y fabricas objetos para sobrevivir.',
    },
    image: '/p/pixel-craft-survival/thumb.png',
    galleryImage: '/p/pixel-craft-survival/thumb.png',
    kind: 'embed',
    embedUrl: 'https://spark.aikidsclub.org/projects/pixel-craft-survival-6a19bef5/embed/',
  },
  {
    slug: 'pixel-dash',
    name: 'Pixel Dash',
    creator: 'Isaac',
    description: {
      en: 'A side-scrolling parkour run where you jump, double jump, and wall jump to collect coins and beat the class best score.',
      es: 'Un parkour de scroll lateral en el que saltas, haces doble salto y saltas en paredes para recoger monedas y superar la mejor marca de la clase.',
    },
    image: '/p/pixel-dash/thumb.png',
    galleryImage: '/p/pixel-dash/thumb.png',
    kind: 'embed',
    embedUrl: 'https://spark-preview.aikidsclub.org/projects/pixel-dash-4756ba00/embed/',
  },
  {
    slug: 'pixel-painter',
    name: 'Pixel Painter',
    creator: 'Charlie',
    description: {
      en: 'A pixel-grid coloring puzzle: match the target image square by square, from a 5×5 grid up to a tougher 10×10.',
      es: 'Un puzle de pintar píxeles: reproduces la imagen objetivo casilla a casilla, de una cuadrícula de 5×5 hasta una de 10×10.',
    },
    image: '/p/pixel-painter/thumb.png',
    galleryImage: '/p/pixel-painter/thumb.png',
    kind: 'embed',
    embedUrl: 'https://spark-preview.aikidsclub.org/projects/pixel-painter-4bfe2ef2/embed/',
  },
  {
    slug: 'pixel-palace',
    name: 'Pixel Palace',
    creator: '',
    description: {
      en: 'Pixel Palace is a website that collects several small games, including Tetris and Flappy Bird, organized into themed halls you click through.',
      es: 'Pixel Palace es un sitio web que reúne varios minijuegos, entre ellos Tetris y Flappy Bird, organizados en salas temáticas por las que navegas.',
    },
    image: '/mini-camp/optimized/palace-background-card.webp',
    galleryImage: '/mini-camp/optimized/palace-background-card.webp',
    kind: 'embed',
  },
  {
    slug: 'plane-dodger',
    name: 'Plane Dodger',
    creator: 'Milo',
    description: {
      en: 'You run down a road dodging incoming planes, steering left and right with the arrow keys or on-screen buttons.',
      es: 'Corres por una carretera esquivando aviones que se acercan, moviéndote a izquierda y derecha con las flechas o los botones en pantalla.',
    },
    image: '/p/plane-dodger/thumb.png',
    galleryImage: '/p/plane-dodger/thumb.png',
    kind: 'embed',
    embedUrl: 'https://spark.aikidsclub.org/projects/plane-dodger-5d66fd23/embed/',
  },
  {
    slug: 'planet-painter',
    name: 'Planet Painter',
    creator: 'Santi',
    description: {
      en: "Planet Painter lets you paint a planet's surface with terrain types like sand, ocean, forest, and ice, then save it to a solar system and view it in 3D.",
      es: 'Planet Painter te deja pintar la superficie de un planeta con terrenos como arena, océano, bosque y hielo, y guardarla en un sistema solar para verla en 3D.',
    },
    image: '/p/planet-painter/thumb.png',
    galleryImage: '/p/planet-painter/thumb.png',
    kind: 'embed',
    embedUrl: 'https://spark-preview.aikidsclub.org/projects/planet-painter-1cfcb1f4/embed/',
  },
  {
    slug: 'plush-studio',
    name: 'Plush Studio',
    creator: 'Lara',
    description: {
      en: 'Plush Studio walks you through making a plush toy: pick a shape, sew it, stuff it, and decorate it, then add it to your shelf.',
      es: 'Plush Studio te guía para hacer un peluche: eliges una forma, la coses, la rellenas y la decoras, y luego la añades a tu estantería.',
    },
    image: '/p/plush-studio/thumb.png',
    galleryImage: '/p/plush-studio/thumb.png',
    kind: 'embed',
  },
  {
    slug: 'restaurante-rrl',
    name: 'Restaurante RRL',
    creator: 'RRL Chefs',
    description: {
      en: 'You listen to the waiter, remember the order, and plate each dish before the bell rings.',
      es: 'Escuchas al camarero, memorizas el pedido y preparas cada plato antes de que suene la campana.',
    },
    image: '/p/hackathon-santibanez/restaurante-rrl.webp',
    galleryImage: '/p/hackathon-santibanez/restaurante-rrl.webp',
    kind: 'embed',
    embedUrl: 'https://spark-preview.aikidsclub.org/projects/restaurante-rrl-56840dba/embed/',
  },
  {
    slug: 'july-camp-story-showcase',
    name: 'Robotersuperheld gegen Monster',
    creator: 'Terence',
    description: {
      en: 'A seven-page illustrated picture book, written in German: a robot superhero fights off the monsters attacking his city, and the city celebrates him.',
      es: 'Un cuento ilustrado de siete páginas escrito en alemán: un superhéroe robot vence a los monstruos que atacan su ciudad y la ciudad lo celebra.',
    },
    image: '/p/july-camp-story-showcase/thumb.png',
    galleryImage: '/p/july-camp-story-showcase/thumb.png',
    kind: 'embed',
    embedUrl: 'https://spark.aikidsclub.org/projects/robotersuperheld-gegen-monster-5178c9c5/embed/',
  },
  {
    slug: 'salto-de-lapiz-infinito',
    name: 'Salto de Lápiz Infinito',
    creator: 'Carlos',
    description: {
      en: 'You jump between giant pencils before they fall, with fewer pencils and more chaos each level.',
      es: 'Saltas entre lápices gigantes antes de que se caigan; en cada nivel hay menos lápices y más caos.',
    },
    image: '/p/salto-de-lapiz-infinito/thumb.png',
    galleryImage: '/p/salto-de-lapiz-infinito/thumb.png',
    kind: 'embed',
    embedUrl: 'https://spark-preview.aikidsclub.org/projects/salto-de-lapiz-infinito-501298fb/embed/',
  },
  {
    slug: 'salto-de-unicornio',
    name: 'Salto de Unicornio',
    creator: 'Las Biciclets',
    description: {
      en: 'You jump a unicorn from cloud to cloud, climbing as high as possible without falling.',
      es: 'Saltas con un unicornio de nube en nube, subiendo lo más alto posible sin caerte.',
    },
    image: '/p/hackathon-santibanez/salto-de-unicornio.webp',
    galleryImage: '/p/hackathon-santibanez/salto-de-unicornio.webp',
    kind: 'embed',
    embedUrl: 'https://spark-preview.aikidsclub.org/projects/salto-de-unicornio-f6b6b83c/embed/',
  },
  {
    slug: 'schlangen-snack',
    name: 'Schlangen-Snack',
    creator: 'Terence',
    description: {
      en: 'A Snake-style game — steer the snake to eat and grow longer while racking up points, with a shop and a life counter.',
      es: 'Un juego al estilo Snake: guías a la serpiente para que coma y crezca mientras sumas puntos, con tienda y contador de vidas.',
    },
    image: '/p/schlangen-snack/thumb.png',
    galleryImage: '/p/schlangen-snack/thumb.png',
    kind: 'embed',
    embedUrl: 'https://spark.aikidsclub.org/projects/schlangen-snack-786e5537/embed/',
  },
  {
    slug: 'shadowlight',
    name: 'ShadowLight',
    creator: '',
    description: {
      en: 'ShadowLight: The Lost Elemental Warriors is a comic book you page through online, following a story about elemental powers.',
      es: 'ShadowLight: The Lost Elemental Warriors es un cómic que se lee pasando páginas en línea, sobre una historia de poderes elementales.',
    },
    image: '/mini-camp/optimized/shadowlight-cover-card.webp',
    galleryImage: '/mini-camp/optimized/shadowlight-cover-card.webp',
    kind: 'comic',
  },
  {
    slug: 'skate-jam',
    name: 'Skate Jam',
    creator: 'Dario',
    description: {
      en: 'A skateboarding game — jump, kickflip, and grind through a city street to rack up points and speed boosts.',
      es: 'Un juego de skate: saltas, haces kickflips y grindas por una calle de la ciudad para sumar puntos y bonus de velocidad.',
    },
    image: '/p/skate-jam/thumb.png',
    galleryImage: '/p/skate-jam/thumb.png',
    kind: 'embed',
    embedUrl: 'https://spark-preview.aikidsclub.org/projects/skate-jam-4c5f2c33/embed/',
  },
  {
    slug: 'spelling-bee-spotlight',
    name: 'Spelling Bee Spotlight',
    creator: 'Charlie',
    description: {
      en: 'Spelling Bee Spotlight is a spelling game: pick a difficulty, hear the word, spell it, and use it in a sentence to score points.',
      es: 'Spelling Bee Spotlight es un juego de ortografía: eliges una dificultad, escuchas la palabra, la deletreas y la usas en una frase para sumar puntos.',
    },
    image: '/p/spelling-bee-spotlight/thumb.png',
    galleryImage: '/p/spelling-bee-spotlight/thumb.png',
    kind: 'embed',
    embedUrl: 'https://spark.aikidsclub.org/projects/spelling-bee-spotlight-23ac3709/embed/',
  },
  {
    slug: 'sprout',
    name: 'Sprout',
    creator: 'Leo',
    description: {
      en: 'A small survival game — you keep a plant alive run after run, collecting fertilizer to spend in the shop.',
      es: 'Un pequeño juego de supervivencia: mantienes viva una planta partida tras partida y gastas el fertilizante ganado en la tienda.',
    },
    image: '/p/sprout/thumb.png',
    galleryImage: '/p/sprout/thumb.png',
    kind: 'embed',
    embedUrl: 'https://spark.aikidsclub.org/projects/sprout-ecb36328/embed/',
  },
  {
    slug: 'swang-el-brawler-ultralegendario',
    name: 'Swang: El Brawler Ultralegendario',
    creator: 'Teo',
    description: {
      en: 'A brawler where you fight through enemies as a character who switches between a ballerina and a stork, each with its own powers.',
      es: 'Un brawler en el que luchas contra enemigos cambiando entre una bailarina y una cigüeña, cada una con sus propios poderes.',
    },
    image: '/p/swang-el-brawler-ultralegendario/thumb.png',
    galleryImage: '/p/swang-el-brawler-ultralegendario/thumb.png',
    kind: 'embed',
    embedUrl: 'https://spark-preview.aikidsclub.org/projects/swang-el-brawler-ultralegendario-7cd78152/embed/',
  },
  {
    slug: 'touchdown-run',
    name: 'Touchdown Run',
    creator: 'Nylo',
    description: {
      en: 'An American football game: steer left and right down the field toward the end zone, and try not to get tackled.',
      es: 'Un juego de fútbol americano: te mueves a izquierda y derecha por el campo hacia la zona de anotación, intentando que no te placen.',
    },
    image: '/p/touchdown-run/thumb.png',
    galleryImage: '/p/touchdown-run/thumb.png',
    kind: 'embed',
    embedUrl: 'https://spark.aikidsclub.org/projects/touchdown-run-f4f10fde/embed/',
  },
  {
    slug: 'tower-defense-insane',
    name: 'Tower Defense Insane!',
    creator: 'Iggy',
    description: {
      en: 'Place towers along the path to stop waves of enemies, earning money and unlocking new towers from a chest after each win.',
      es: 'Colocas torres junto al camino para frenar oleadas de enemigos, ganas dinero y desbloqueas nuevas torres al vencer cada oleada.',
    },
    image: '/p/tower-defense-insane/thumb.png',
    galleryImage: '/p/tower-defense-insane/thumb.png',
    kind: 'embed',
    embedUrl: 'https://spark-preview.aikidsclub.org/projects/tower-defense-insane-c4c98219/embed/',
  },
  {
    slug: 'viaje-a-teleno',
    name: 'Viaje a la Isla',
    creator: 'Laprensa.es',
    description: {
      en: 'You pedal a bike through the countryside, cross Astorga, and push through the snow of El Teleno on the way to La Isla.',
      es: 'Pedaleas en bici por el campo, cruzas Astorga y superas la nieve de El Teleno camino de La Isla.',
    },
    image: '/p/hackathon-santibanez/viaje-a-teleno.webp',
    galleryImage: '/p/hackathon-santibanez/viaje-a-teleno.webp',
    kind: 'embed',
    embedUrl: 'https://spark-preview.aikidsclub.org/projects/viaje-a-teleno-ca0d6ac9/embed/',
  },
  {
    slug: 'can-you-fool-them-all',
    name: "You Can't Fool Them All",
    creator: 'Santi',
    description: {
      en: "A reverse Turing test: an AI character decides whether you're human or AI. A suspicion meter climbs and a timer counts down while you try to convince a grumpy old man.",
      es: 'Un test de Turing inverso: un personaje de IA decide si eres humano o IA. El medidor de sospecha sube y el cronómetro baja mientras intentas convencer a un viejo gruñón.',
    },
    image: '/p/can-you-fool-them-all/thumb.png',
    galleryImage: '/p/can-you-fool-them-all/thumb.png',
    kind: 'embed',
  },
  {
    slug: 'zombi-clash',
    name: 'Zombi Clash',
    creator: 'Ollie',
    description: {
      en: 'A zombie survival game — build defenses between waves, then switch to shooting to fight off the horde and earn gems.',
      es: 'Un juego de supervivencia contra zombis: construyes defensas entre oleadas y luego disparas para hacerles frente y ganar gemas.',
    },
    image: '/p/zombi-clash/thumb.png',
    galleryImage: '/p/zombi-clash/thumb.png',
    kind: 'embed',
    embedUrl: 'https://spark-preview.aikidsclub.org/projects/zombi-clash-59109ce5/embed/',
  },
]

export function findProject(slug: string | undefined): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug)
}

export function projectPath(lang: Lang, slug: string): string {
  return `${PAGE_PATHS.projects[lang]}/${slug}`
}

export function projectPlayPath(lang: Lang, slug: string): string {
  return `${projectPath(lang, slug)}/play`
}

/** The other language's path for a project detail or play path, or undefined when pathname is not one. */
export function projectAlternatePath(pathname: string): string | undefined {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  const lang: Lang = clean.startsWith(`${PAGE_PATHS.projects.es}/`) ? 'es' : 'en'
  const base = PAGE_PATHS.projects[lang]
  if (!clean.startsWith(`${base}/`)) return undefined
  const [slug, rest, ...extra] = clean.slice(base.length + 1).split('/')
  if (!findProject(slug) || extra.length > 0 || (rest !== undefined && rest !== 'play')) return undefined
  const other: Lang = lang === 'en' ? 'es' : 'en'
  return rest ? projectPlayPath(other, slug) : projectPath(other, slug)
}
