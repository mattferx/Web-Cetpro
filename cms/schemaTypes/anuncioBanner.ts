import { defineField, defineType } from 'sanity';

export const anuncioBannerType = defineType({
  name: 'anuncioBanner',
  title: 'Banner de Anuncio (Barra Superior)',
  type: 'document',
  fields: [
    defineField({
      name: 'texto',
      title: 'Texto del Anuncio',
      type: 'string',
      description: 'Ej: "¡Matrículas abiertas para el ciclo 2026-II! Inscríbete ahora."',
      validation: (Rule) => Rule.required().max(150),
    }),
    defineField({
      name: 'textoBoton',
      title: 'Texto del botón (opcional)',
      type: 'string',
      description: 'Ej: "Inscríbete aquí" — Si lo dejas vacío, no se mostrará botón.',
    }),
    defineField({
      name: 'linkBoton',
      title: 'Link del botón (opcional)',
      type: 'string',
      description: 'Ej: "#contacto" o una URL externa',
    }),
    defineField({
      name: 'color',
      title: 'Color del banner',
      type: 'string',
      options: {
        list: [
          { title: '🟡 Dorado (Matrícula)', value: 'gold' },
          { title: '🔵 Azul Institucional', value: 'blue' },
          { title: '🔴 Rojo (Urgente)', value: 'red' },
          { title: '🟢 Verde (Buenas noticias)', value: 'green' },
        ],
      },
      initialValue: 'gold',
    }),
    defineField({
      name: 'activo',
      title: '¿Mostrar el banner en la web?',
      type: 'boolean',
      description: 'Actívalo para mostrar el banner. Desactívalo cuando ya no sea necesario.',
      initialValue: false,
    }),
  ],
  preview: {
    select: { title: 'texto', subtitle: 'activo' },
    prepare({ title, subtitle }) {
      return { title, subtitle: subtitle ? '✅ Activo' : '⛔ Inactivo' };
    },
  },
});
