# CETPRO Ciro Alegría — CMS (Panel de Administración)

Este directorio contiene la configuración de **Sanity Studio v3**, el panel autoadministrable que permitirá al director y coordinadores subir fotos para la galería de la web institucional.

---

## Pasos para Inicializar y Desplegar el Panel

### 1. Iniciar Sesión o Crear Cuenta en Sanity
Si aún no tienes cuenta, regístrate gratis en [Sanity.io](https://www.sanity.io/).

### 2. Crear un Proyecto y Configurar las Credenciales
1. Entra a tu consola de Sanity y crea un nuevo proyecto limpio (ej. "CETPRO Ciro Alegría").
2. Copia el **Project ID** que te asigne Sanity.
3. Reemplaza `'tu_project_id_aqui'` con tu ID real en los siguientes archivos de este proyecto:
   * [cms/sanity.config.ts](file:///home/matt/Desktop/cetpro-ciro-alegria/cms/sanity.config.ts)
   * [cms/sanity.cli.ts](file:///home/matt/Desktop/cetpro-ciro-alegria/cms/sanity.cli.ts)
   * En tu archivo local `.env` en la raíz del proyecto web:
     ```env
     PUBLIC_SANITY_PROJECT_ID=tu_project_id_real
     PUBLIC_SANITY_DATASET=production
     ```

### 3. Instalar Dependencias del CMS
Abre tu terminal en la carpeta `/home/matt/Desktop/cetpro-ciro-alegria/cms` y ejecuta:
```bash
npm install
```

### 4. Probar el Panel en tu Computadora (Local)
Para levantar el panel en desarrollo local, ejecuta desde la carpeta `cms`:
```bash
npx sanity dev
```
Esto abrirá un servidor local (usualmente en `http://localhost:3333`) donde verás el panel de fotos. Inicia sesión con tu cuenta de Sanity y sube algunas fotos de prueba.

### 5. Desplegar el Panel a la Nube (Gratis)
Una vez que veas que el panel funciona y tienes tu ID configurado, ejecuta desde la carpeta `cms`:
```bash
npx sanity deploy
```
* Sanity te pedirá elegir un subdominio único (por ejemplo: `cetpro-ciro-alegria.sanity.studio`).
* Una vez completado, el director podrá entrar a esa dirección web desde cualquier lugar para administrar las fotos.

### 6. Configurar CORS (Muy Importante)
Para que el sitio web de Astro pueda leer las fotos de Sanity, debes dar permisos en el panel web de Sanity:
1. Ve a [sanity.io/manage](https://www.sanity.io/manage) y entra a tu proyecto.
2. Ve a la pestaña **API** -> **CORS origins**.
3. Añade los siguientes orígenes permitidos (dejando activa la opción "Allow credentials"):
   * `http://localhost:4321` (Para tu desarrollo local con Astro)
   * `https://www.cetprociroalegria.edu.pe` (El dominio de producción)
