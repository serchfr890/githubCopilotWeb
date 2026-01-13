# Dashboard Proyecto

Dashboard desarrollado con **Angular 21**.

## Descripción

Este proyecto es una aplicación de dashboard interactivo construida con Angular, que incluye componentes de gráficos para visualización de datos.

## Requisitos Previos

Antes de instalar las dependencias, asegúrate de tener instalado:

- **Node.js** (versión 18 o superior): [https://nodejs.org/](https://nodejs.org/)
- **npm** (incluido con Node.js)

Verifica la instalación ejecutando:
```bash
node --version
npm --version
```

## Instalación de Dependencias

Para instalar todas las dependencias del proyecto, ejecuta:

```bash
npm install
```

Este comando descargará e instalará todos los paquetes necesarios especificados en `package.json`.

## Ejecución del Proyecto

### Servidor de Desarrollo

Para iniciar el servidor de desarrollo, ejecuta:

```bash
npm start
```

o alternativamente:

```bash
ng serve
```

Una vez que el servidor esté en ejecución, abre tu navegador y navega a:

```
http://localhost:4200/
```

La aplicación se recargará automáticamente cuando realices cambios en los archivos de origen.

## Otros Scripts Disponibles

- **Build para producción**: Compila el proyecto para producción:
  ```bash
  npm run build
  ```

- **Watch Mode**: Compila el proyecto en modo "watch" (desarrollo):
  ```bash
  npm run watch
  ```

- **Tests**: Ejecuta las pruebas unitarias:
  ```bash
  npm test
  ```

## Tecnologías Utilizadas

- **Framework**: Angular 21
- **Lenguaje**: TypeScript 5.9
- **Gráficos**: Chart.js 4.5 y ng2-charts 8.0
- **Styling**: CSS personalizado
- **Testing**: Vitest

## Estructura del Proyecto

```
src/
├── app/                    # Componentes y configuración de la aplicación
│   ├── app.ts             # Componente raíz
│   ├── app.routes.ts      # Definición de rutas
│   ├── app.config.ts      # Configuración de la aplicación
│   ├── chart.ts           # Componente de gráficos
│   ├── line-chart.ts      # Componente de gráfico de líneas
│   └── grafico-de-barras.ts  # Componente de gráfico de barras
├── api.ts                 # Configuración de la API
├── main.ts                # Punto de entrada principal
├── styles.css             # Estilos globales
└── index.html             # Archivo HTML principal
```

## Contacto y Soporte

Para más información sobre Angular, visita la [documentación oficial](https://angular.io/).
