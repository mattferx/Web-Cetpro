import { defineField, defineType } from 'sanity';

export const galeriaType = defineType({
  name: 'galeria',
  title: 'Galería de Fotos',
  type: 'document',
  fields: [
    defineField({
      name: 'imagen',
      title: 'Imagen',
      type: 'image',
      description: 'Sube la foto para la galería. Se optimizará automáticamente en la web.',
      options: {
        hotspot: true, // Habilita el recorte visual interactivo de la imagen
      },
      validation: (Rule) => Rule.required().error('La imagen es obligatoria.'),
    }),
    defineField({
      name: 'alt',
      title: 'Descripción / Texto Alternativo',
      type: 'string',
      description: 'Una frase que describa la foto (ej. "Taller de Panadería - Elaboración de pasteles"). Ayuda al SEO y lectores de pantalla.',
      validation: (Rule) => Rule.required().min(5).max(120).error('La descripción debe tener entre 5 y 120 caracteres.'),
    }),
  ],
  preview: {
    select: {
      title: 'alt',
      media: 'imagen',
    },
  },
});
