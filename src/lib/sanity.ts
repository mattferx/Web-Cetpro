import { createClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';

const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID;
const dataset = import.meta.env.PUBLIC_SANITY_DATASET || 'production';

// Verificamos si las credenciales son reales o marcadores de posición
export const isConfigured = 
  projectId && 
  projectId !== 'tu_project_id_aqui' && 
  projectId !== 'placeholder' &&
  projectId.trim() !== '';

export const sanityClient = createClient({
  projectId: isConfigured ? projectId : 'placeholder',
  dataset: dataset,
  useCdn: true, // true para usar la CDN y caché rápida de Sanity
  apiVersion: '2024-03-11',
});

const builder = createImageUrlBuilder(sanityClient);

export function urlFor(source: any) {
  if (!isConfigured || !source) {
    // Retornamos un objeto mock que emula el builder para evitar errores de ejecución
    return {
      url: () => '',
      width: () => ({ url: () => '' }),
      height: () => ({ url: () => '' }),
      format: () => ({ url: () => '' }),
      ignoreImageParams: () => ({ url: () => '' }),
    };
  }
  return builder.image(source);
}
