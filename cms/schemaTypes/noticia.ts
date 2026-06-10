import { defineField, defineType } from 'sanity';

export const noticiaType = defineType({
  name: 'noticia',
  title: 'Noticias y Anuncios',
  type: 'document',
  fields: [
    defineField({
      name: 'titulo',
      title: 'Título',
      type: 'string',
      validation: (Rule) => Rule.required().min(5).max(120),
    }),
    defineField({
      name: 'resumen',
      title: 'Resumen / Descripción',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required().max(300),
    }),
    defineField({
      name: 'imagen',
      title: 'Imagen de Portada',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'categoria',
      title: 'Categoría',
      type: 'string',
      options: {
        list: [
          { title: '📅 Inicio de Clases', value: 'inicio-clases' },
          { title: '📋 Matrícula', value: 'matricula' },
          { title: '🎉 Evento', value: 'evento' },
          { title: '🤝 Convenio', value: 'convenio' },
          { title: '🏆 Logro', value: 'logro' },
          { title: '📢 General', value: 'general' },
        ],
      },
      initialValue: 'general',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'fecha',
      title: 'Fecha del Anuncio',
      type: 'date',
      options: { dateFormat: 'DD/MM/YYYY' },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'activo',
      title: '¿Mostrar en la web?',
      type: 'boolean',
      description: 'Si está desactivado, la noticia se guarda pero no aparece en la web.',
      initialValue: true,
    }),
  ],
  preview: {
    select: { title: 'titulo', subtitle: 'categoria', media: 'imagen' },
  },
  orderings: [
    { title: 'Más reciente primero', name: 'fechaDesc', by: [{ field: 'fecha', direction: 'desc' }] },
  ],
});
