import { defineField, defineType } from 'sanity';

export const especialidadType = defineType({
  name: 'especialidad',
  title: 'Especialidades Técnicas',
  type: 'document',
  fields: [
    defineField({
      name: 'nombre',
      title: 'Nombre de la Especialidad',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'descripcion',
      title: 'Descripción',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required().max(300),
    }),
    defineField({
      name: 'imagen',
      title: 'Imagen del Taller',
      type: 'image',
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'duracion',
      title: 'Duración del programa',
      type: 'string',
      description: 'Ej: "12 meses", "6 meses"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'fechaInicio',
      title: 'Próxima Fecha de Inicio',
      type: 'string',
      description: 'Ej: "15 de julio 2026" — Déjalo vacío si aún no hay fecha confirmada.',
    }),
    defineField({
      name: 'cuposAgotados',
      title: '¿Cupos agotados?',
      type: 'boolean',
      description: 'Actívalo para mostrar la etiqueta "Cupos Agotados" en la tarjeta de la web.',
      initialValue: false,
    }),
    defineField({
      name: 'activo',
      title: '¿Mostrar en la web?',
      type: 'boolean',
      description: 'Desactívalo para ocultar temporalmente la especialidad de la web.',
      initialValue: true,
    }),
    defineField({
      name: 'orden',
      title: 'Orden de aparición',
      type: 'number',
      description: 'Número para controlar el orden (1 aparece primero).',
      validation: (Rule) => Rule.integer().positive(),
    }),
  ],
  preview: {
    select: { title: 'nombre', subtitle: 'duracion', media: 'imagen' },
  },
  orderings: [
    { title: 'Orden personalizado', name: 'ordenAsc', by: [{ field: 'orden', direction: 'asc' }] },
  ],
});
