import type { Lang } from '@/lib/lang'

export interface Testimonial {
  quote: string
  highlight?: string
  author: string
  role: string
  sourceGroup: string
  type: 'parent' | 'kid'
}

export interface TestimonialsCopy {
  title: string
  googleLabel: string
  items: Testimonial[]
}

export const TESTIMONIALS: Record<Lang, TestimonialsCopy> = {
  en: {
    title: 'What Parents Say',
    googleLabel: '5.0 on Google',
    items: [
      {
        quote:
          'The patience and care Brian and Ariana bring make something that would feel cold to adults almost magical for the kids.',
        highlight: 'almost magical',
        author: 'Hector',
        role: 'Dad, 3rd grader',
        sourceGroup: 'summer-2026',
        type: 'parent',
      },
      {
        quote:
          'In a few weeks they went from not knowing how to use a computer to creating their own games and digital projects.',
        highlight: 'creating their own games and digital projects',
        author: 'María',
        role: 'Mom, 5th and 6th graders',
        sourceGroup: 'spring-2026',
        type: 'parent',
      },
      {
        quote:
          'He built his very first game and was so proud to present it at the demo. He came home excited after each class and kept building.',
        highlight: 'built his very first game',
        author: 'Natasha',
        role: 'Mom, 4th grader',
        sourceGroup: 'summer-2026',
        type: 'parent',
      },
      {
        quote:
          "It's impressive how it gets kids to not just understand AI, but want to learn more and create their own projects. A 10/10.",
        highlight: 'create their own projects',
        author: 'Cristina',
        role: 'Mom, 5th grader',
        sourceGroup: 'spring-2026',
        type: 'parent',
      },
      {
        quote:
          'First they have to imagine what they want to make and learn to give the right instructions to get there.',
        highlight: 'imagine what they want to make',
        author: 'Paula',
        role: 'Mom, 4th grader',
        sourceGroup: 'summer-2026',
        type: 'parent',
      },
      {
        quote:
          'What I liked most was that the first step was for them to think up an idea themselves, then develop it with AI.',
        highlight: 'think up an idea themselves',
        author: 'Hannah',
        role: 'Mom, 2nd grader',
        sourceGroup: 'summer-2026',
        type: 'parent',
      },
      {
        quote:
          'A safe, supportive, and engaging environment where the children could explore AI. Brian is a patient and enthusiastic teacher who knows how to make complex ideas easy to understand.',
        highlight: 'make complex ideas easy to understand',
        author: 'Tom',
        role: 'Dad, 4th grader',
        sourceGroup: 'summer-2026',
        type: 'parent',
      },
      {
        quote: 'Knowledge disguised as fun. He loved it, learned a lot, and wants to keep going.',
        highlight: 'Knowledge disguised as fun',
        author: 'Esther',
        role: 'Mom, 2nd grader',
        sourceGroup: 'summer-2026',
        type: 'parent',
      },
      {
        quote: 'When does the next camp start?',
        author: 'Every kid',
        role: 'After Demo Day',
        sourceGroup: 'demo-day',
        type: 'kid',
      },
    ],
  },
  es: {
    title: 'Lo que dicen las familias',
    googleLabel: '5,0 en Google',
    items: [
      {
        quote:
          'La paciencia y el cariño que ponen Brian y Ariana con los niños convierten en casi mágico un proceso que para los adultos sería frío.',
        highlight: 'casi mágico',
        author: 'Hector',
        role: 'Padre de un alumno de 3º',
        sourceGroup: 'summer-2026',
        type: 'parent',
      },
      {
        quote:
          'En tan solo unas semanas, pasaron de no saber utilizar un ordenador a crear sus propios juegos y proyectos digitales.',
        highlight: 'crear sus propios juegos y proyectos digitales',
        author: 'María',
        role: 'Madre de alumnas de 5º y 6º',
        sourceGroup: 'spring-2026',
        type: 'parent',
      },
      {
        quote:
          'Creó su primer videojuego y estaba orgullosísimo de presentarlo en la demo. Volvía a casa ilusionado después de cada clase y seguía construyendo.',
        highlight: 'Creó su primer videojuego',
        author: 'Natasha',
        role: 'Madre de un alumno de 4º',
        sourceGroup: 'summer-2026',
        type: 'parent',
      },
      {
        quote:
          'Es impresionante cómo logra que los niños no solo entiendan qué es la IA, sino que quieran aprender más y crear sus propios proyectos. Un 10/10.',
        highlight: 'crear sus propios proyectos',
        author: 'Cristina',
        role: 'Madre de un alumno de 5º',
        sourceGroup: 'spring-2026',
        type: 'parent',
      },
      {
        quote:
          'Antes tienen que imaginar qué quieren hacer y aprender a dar las instrucciones adecuadas para conseguirlo.',
        highlight: 'imaginar qué quieren hacer',
        author: 'Paula',
        role: 'Madre de un alumno de 4º',
        sourceGroup: 'summer-2026',
        type: 'parent',
      },
      {
        quote:
          'Lo que más me gustó es que el primer paso era que ellos mismos pensaran una idea, y luego desarrollarla con la IA.',
        highlight: 'ellos mismos pensaran una idea',
        author: 'Hannah',
        role: 'Madre de una alumna de 2º',
        sourceGroup: 'summer-2026',
        type: 'parent',
      },
      {
        quote:
          'Un entorno seguro, cercano y motivador donde los niños exploran la IA. Brian es un profesor paciente y entusiasta que sabe hacer fáciles las ideas complejas.',
        highlight: 'sabe hacer fáciles las ideas complejas',
        author: 'Tom',
        role: 'Padre de un alumno de 4º',
        sourceGroup: 'summer-2026',
        type: 'parent',
      },
      {
        quote: 'Conocimiento disfrazado de diversión. Le ha encantado, ha aprendido y quiere seguir avanzando.',
        highlight: 'Conocimiento disfrazado de diversión',
        author: 'Esther',
        role: 'Madre de un alumno de 2º',
        sourceGroup: 'summer-2026',
        type: 'parent',
      },
      {
        quote: '¿Cuándo es el próximo campamento?',
        author: 'Todos los niños',
        role: 'Después del Demo Day',
        sourceGroup: 'demo-day',
        type: 'kid',
      },
    ],
  },
}
