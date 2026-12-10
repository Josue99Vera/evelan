# Instrucciones para Codex en Plan-E

## Reglas de código

### Reutilización de código

- Antes de crear una función o un componente, revisa qué existe en el proyecto y reutiliza el código que cubra la necesidad. En cada pantalla, identifica los elementos visuales que podrían usarse en otras pantallas. Cuando haga falta uno nuevo, créalo como componente independiente con props para los datos y las acciones que puedan variar, como una tarjeta de evento.
- Cuando la lógica de negocio pueda reutilizarse, sepárala de la presentación para compartirla entre pantallas o componentes.

### Comentarios en el código

- Incluye comentarios breves al agregar o modificar código. Explica el propósito de los cambios donde ayude a entenderlos y marca las integraciones pendientes con `TODO`.

### Textos traducibles

- Guarda todo texto visible o anunciado al usuario en los catálogos de `src/i18n/`. Incluye títulos, etiquetas, botones, ayudas, textos de accesibilidad y mensajes de validación y error.
- Usa claves del catálogo desde los componentes y devuelve claves desde la lógica de negocio. Para textos dinámicos, traduce frases completas y usa marcadores en el catálogo para los valores o enlaces.
- Mantén las mismas claves en los catálogos en español e inglés. Usa el idioma principal del dispositivo o navegador y recurre al español si ese idioma no está disponible.

### Convenciones de nombres

- Nombra las funciones en `camelCase`, con inicial minúscula en la primera palabra y mayúscula en las siguientes, como `crearEvento` u `obtenerFechaInicio`. Para los componentes visuales, usa `PascalCase`, como `TarjetaEvento`.
- Empieza los nombres de las variables globales con un guion bajo (`_`), como `_eventosActivos`. Usa nombres de estado que se puedan leer como preguntas, como `estaGuardando` o `tieneEventos`.

## Registro de subidas al repositorio remoto

- Después de cada `git push` exitoso que publique cambios de Plan-E, añade al final de `Documents\plan-e changes\changelog.txt` un resumen de los cambios publicados en esa subida. Usa la carpeta Documentos del usuario local de Windows.
- Si la carpeta `plan-e changes` o el archivo `changelog.txt` no existen, créalos al registrar la subida.
- Escribe un máximo de cinco líneas por resumen y conserva todas las entradas anteriores.
- Guarda `changelog.txt` después de añadir el resumen y verifica que la nueva entrada quedó registrada en el archivo.

## Documentación del proyecto

- Usa `README.md` para explicar cómo instalar e iniciar el proyecto.
- Guarda los documentos de requisitos, diseño y arquitectura en `docs/`.
- Usa nombres descriptivos en minúsculas y separados por guiones, como `crear-evento.md`.
- Empieza cada documento con un título `#`. Usa subtítulos `##`, listas y enlaces relativos cuando ayuden a leerlo.
