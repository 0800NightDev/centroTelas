# Centro de Telas - Proyecto Web

Bienvenido al repositorio del proyecto web de **Centro de Telas**.

## Requisitos Previos

No es necesario tener Node.js instalado globalmente en tu máquina. El proyecto incluye un entorno portátil de Node.js (`node-env`) configurado específicamente para asegurar que todo el equipo use la misma versión y no haya problemas de compatibilidad.

## Cómo ejecutar el proyecto (Para el equipo)

Para iniciar el servidor de desarrollo y trabajar en el proyecto, simplemente utiliza el script `iniciar.sh`.

### Pasos:

1. **Abre tu terminal** y navega hasta la carpeta raíz del proyecto.
2. **Dale permisos de ejecución al script** (solo es necesario la primera vez que clonas el repositorio):
   ```bash
   chmod +x iniciar.sh
   ```
3. **Ejecuta el script**:
   ```bash
   ./iniciar.sh
   ```

Este script se encargará automáticamente de:
- Configurar la ruta para utilizar el Node.js portátil incluido en el proyecto.
- Instalar cualquier dependencia faltante de forma automática (`npm install`).
- Iniciar el servidor local de desarrollo (`npm run dev`).

Una vez que el servidor arranque, abre [http://localhost:3000](http://localhost:3000) en tu navegador para ver la página en vivo. La página se actualizará automáticamente a medida que guardes cambios en los archivos.

## Estructura de desarrollo
- `src/app/`: Contiene las páginas y rutas principales del sitio.
- `src/components/`: Componentes reutilizables de React.
- `src/context/`: Contextos globales (ej. Carrito de compras).
- `Productos/` y `scripts/`: Archivos para el procesamiento de la lista de productos en Excel y su conversión a datos para la web.
