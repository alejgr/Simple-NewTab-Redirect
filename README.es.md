# Simple New Tab Redirect (SNTR)

[![en](https://img.shields.io/badge/lang-en-red.svg)](https://github.com/alejgr/Simple-NewTab-Redirect/blob/master/README.md)
[![es](https://img.shields.io/badge/lang-es-yellow.svg)](https://github.com/alejgr/Simple-NewTab-Redirect/blob/master/README.es.md)

Versión extremadamente simplificada y de uso personal de [NewTab-Redirect](https://github.com/nicedoc/NewTab-Redirect) de [Jim Schubert](https://github.com/jimschubert). Todo el crédito por la idea original es suyo.

Este fork reduce la extensión a lo esencial — solo un campo de URL y una redirección — para quienes quieren la funcionalidad básica sin extras.

## Características

- Redirige nuevas pestañas a cualquier URL (`https://`, `file:///`, etc.)
- Mínima y rápida — sin carga innecesaria
- Página de opciones sencilla para configurar la URL de redirección

## Instalación

1. Clona o descarga este repositorio
2. Abre `chrome://extensions/` en Chrome
3. Activa el **Modo desarrollador** (interruptor arriba a la derecha)
4. Haz clic en **Cargar extensión sin empaquetar** y selecciona la carpeta del proyecto

## Uso

1. Haz clic derecho en el icono de la extensión y selecciona **Opciones** (o ve a `chrome://extensions/` → SNTR → Detalles → Opciones de extensión)
2. Introduce la URL a la que quieres redirigir las nuevas pestañas
3. Haz clic en **Save**
4. Abre una nueva pestaña — se redirigirá a la URL configurada

### Archivos locales

Para redirigir a un archivo HTML local, usa el protocolo `file:///`:

```
file:///Users/tunombre/ruta/al/archivo.html
```

> Chrome requiere el permiso **Permitir acceso a URL de archivos** para que esto funcione. Actívalo en `chrome://extensions/` → SNTR → Detalles.
