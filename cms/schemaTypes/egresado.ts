import { defineField, defineType } from 'sanity';

export const egresadoType = defineType({
  name: 'egresado',
  title: 'Egresados Destacados',
  type: 'document',
  fields: [
    defineField({
      name: 'nombre',
      title: 'Nombre completo',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'foto',
      title: 'Foto del egresado',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'especialidad',
      title: 'Especialidad cursada',
      type: 'string',
      description: 'Ej: "Panadería y Pastelería", "Computación e Informática"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'empresaONegocio',
      title: 'Empresa o Negocio Propio',
      type: 'string',
      description: 'Ej: "Pastelería Los Andes (Propietaria)", "Empresa Textil SAC"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'frase',
      title: 'Frase / Testimonio',
      type: 'text',
      rows: 3,
      description: 'Una frase inspiracional del egresado sobre su experiencia en el CETPRO.',
      validation: (Rule) => Rule.required().max(250),
    }),
    defineField({
      name: 'anioEgreso',
      title: 'Año de egreso',
      type: 'string',
      description: 'Ej: "2023"',
    }),
    defineField({
      name: 'activo',
      title: '¿Mostrar en la web?',
      type: 'boolean',
      initialValue: true,
    }),
  ],
  preview: {
    select: { title: 'nombre', subtitle: 'especialidad', media: 'foto' },
  },
});
