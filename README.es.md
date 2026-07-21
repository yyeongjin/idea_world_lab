<!-- multilingual-docs: source=README.md lang=es hash=40f9b82fa8e0461960b97685c3280e5268a267770d226e9914b81b967f5da26f -->

# Idea World Lab

[한국어](README.md) | [English](README.en.md) | [日本語](README.ja.md) | [中文](README.zh.md) | [Português (BR)](README.pt-BR.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Русский](README.ru.md)

> Un laboratorio personal que experimenta y registra con Godot, recopilación de datos y creación de herramientas para crear `idea_world`.

## Dirección del repositorio

Al principio comenzó como un repositorio para crear juegos. Quería implementar dentro del juego escenas que había querido probar en la vida real, como una simulación de agricultura.

Ahora el proceso se ha ampliado a comprender mejor Godot, crear herramientas para explicar, corregir y transformar código de Godot. Finalmente, con esa experiencia y esas herramientas, quiero crear también el `idea_world` que deseo.

Por eso este repositorio se parece más a un `idea_world_lab`. No es solo un lugar para dejar pasar ideas, sino un espacio de trabajo donde se anotan experimentos, retrospectivas, arquitectura, recolección de datos, preparación de entrenamiento de modelos y direcciones de desarrollo de juegos necesarios para crear `idea_world`.

No es un repositorio que pretenda verse como un producto terminado. Incluye experimentos fallidos y decisiones vacilantes, dejando constancia de cómo pensé y corregí las cosas.

## Naturaleza del proyecto

Este proyecto no quiere quedar solo como un ejemplo RAG que copia la documentación de Godot. Recopila material basado en la documentación oficial, preserva el texto original, separa funciones de tabla, empareja evidencias, agrega validadores y registra el flujo de producción verificando fallos con depuradores.

La documentación oficial de Godot y los assets externos dentro del repositorio siguen sus licencias originales y se notifican por separado. Las retrospectivas, diagramas, capturas de pantalla, flujos de validación, orden de explicaciones y registros de diseño de herramientas son trabajos creados directamente por mí.

Este proyecto no busca monopolizar el concepto abstracto de RAG. Dentro del ecosistema de código abierto se aprende y se comparte, pero se pretende dejar clara la procedencia y el contexto de los registros de fallos y flujos de diseño que he experimentado.

Las licencias y fuentes externas se organizan en [LICENSE](LICENSE) y [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Juego que originalmente quería crear

El juego que imaginé al principio fue una simulación de agricultura. Quería recrear la tranquilidad que sentí en Stardew Valley, la sensación de vivir calmadamente en una granja, y una vida que en la realidad es difícil de experimentar, dentro del juego.

Ahora estoy creando primero modelos y herramientas de Godot para hacer ese juego mejor, más que enfocarme en la producción del juego en sí. No es que la dirección haya desaparecido, sino que se ha ampliado a trabajos de base para crear el juego.

## Intereses actuales

- Recolección de la documentación oficial de Godot y conversión a JSONL
- Organización de evidencias para la migración de Godot 3 → Godot 4
- Diseño de conjuntos de datos para explicación/transformación de código de Godot
- Experimentos de flujo de llamadas a Retriever, Validator, LLM
- Crear herramientas y modelos que más adelante puedan volver a conectarse con la producción de juegos

## Flujo de desarrollo/automatización

- **LLM**: Experimento basado en Qwen 3.6 35B. Verificando clasificación de documentación de Godot, explicación de código y generación de datos de migración
- **AI PR review**: Con la aplicación CodeRabbit GitHub App y por separado, traigo el workflow de qwen-code, lo personalizo a mi gusto y experimento con el flujo de dejar comentarios en PR
- **AI PR review API**: Inicialmente se detuvo por costos, pero se cambió a usar openai/gpt-oss-120b:free en el nivel gratuito de OpenRouter y se reintentó
- **Static CI**: GitHub Actions + ESLint
- **Puntuación de código**: Evaluación automática CodeFactor A~F
- **Assets**: Revisión de assets gratuitos/CC0 como Sprout Lands, FarmLands, SpriteCook, Kenney, etc.

## Diario de desarrollo

<details open>
<summary>Julio 2026</summary>

### 21 de julio de 2026

- Con el Conversor Markdown → JSONL convertí 1 422 de 1 550 documentos oficiales a JSONL
- Continué la ejecución del `Qwen Validation Debugger` del número 46 al 50, verificando código generado, inspección del motor Godot 3/4 y resultados de validación JSONL
- En el registro de depuración 50 completé la validación de código común y JSONL; la carga dinámica del recurso de escena 48 genera una ruta de recurso fija inexistente, por lo que el motor sigue rechazándolo
- Al reintentar, transmití el diagnóstico del motor anterior y mejoré el depurador para que, sin registrar manualmente sintaxis o respuestas por ítem, use una semilla estable diferente en cada ronda de generación
- Guardé el JSONL actual del recolector 8501 en `outputs/godot-rag-sqlite/godot-rag.sqlite3` y cotejé los 1 570 URL originales, dominios y SHA‑256 de `pages.zip` con sus fuentes
- Configuré en SQLite las tablas `docs_chunks`, `api_mapping`, `label_prototypes`, el provenance original y el índice de búsqueda FTS5, permitiendo crear instantáneas con el mismo constructor antes de que termine la recolección completa
- Comparé el volcado de SQLite y la base vectorial con el formato para subir JSONL a Git, preservando los registros originales y su provenance, y elegí SQLite para poder regenerar y compartir sin servidor adicional
- Inicialmente solo añadí SQLite como artefacto de salida en Git; la estrategia F del Source Flow Debugger seguía mirando PostgreSQL, creando inconsistencias al reflejar el mismo JSONL en SQLite y PostgreSQL por separado
- Para eliminar la doble gestión, unifiqué los datos de referencia y el repositorio de ejecución de la estrategia F en un solo SQLite comprometido, y removí la configuración y rutas de migración de PostgreSQL
- Cambié la candidata BM25: leí de SQLite FTS5, calculé Okapi BM25 en Node, y guardé los embeddings en `record_embeddings` del mismo SQLite junto con modelo, dimensión, contenido del registro (SHA‑256) y vector Float32, re‑indexando solo los registros modificados
- El Source Flow Debugger ahora verifica directamente la versión, número de registros y embeddings del SQLite comprometido sin URL de DB externa, y los vectores almacenados se buscan en Node mediante similitud coseno
- Los volcados de la base vectorial dependen del modelo de embedding, la dimensión y la implementación del índice, por lo que no se usan como datos de referencia separados; si se necesita, se generan nuevamente como índices derivados dentro del mismo SQLite
</details>

### 18 de julio de 2026

- Con el Convertidor Markdown → JSONL se avanzó en la recolección de la conversión a JSONL de la documentación oficial de 1 550 a 1 383 elementos
- Se configuró la estrategia F que conecta `BM25 + embedding + reranker + Qwen direct-evidence validator` en el Source Flow Debugger
- Se añadieron la migración del esquema de búsqueda de PostgreSQL y el script de indexado de embedding, y se permitió ver los candidatos de búsqueda y los resultados del reranker en el depurador
- Se realizaron pruebas E2E con datos sintéticos del 36 al 45 en el `Qwen Validation Debugger`
- Se verificó que los candidatos de código común deben pasar todas las pruebas del motor Godot 3/4 para mantenerse comunes; de lo contrario se separan en código por versión
- Se inspeccionaron directamente los códigos generados y los JSONL `docs_chunks`, `api_mapping`, `label_prototypes` en cada fragmento, comprobando que los resultados esperados de la validación cruzada Godot 3/4 coincidan con las respuestas reales
- Los JSONL irrelevantes se generan en los ítems de prueba con la menor superposición de tokens de título, y se mejoró la inspección estructural para rechazar comentarios explicativos y símbolos de evidencia que no aparecen en el código
- Se mejoró la verificación de la documentación de la API para que, aun cuando incluya descripciones de argumentos, se base en los identificadores y la estructura de llamada del código real
- En lugar de registrar directamente la gramática o respuestas correctas en el prompt, se usan solo las estructuras observadas en el código generado y los JSONL como criterio de inspección
- Retrospectiva: [docs/retrospectives/2026-07-18.md](docs/es/retrospectives/2026-07-18.md)

### 17 de julio de 2026

- Con el Convertidor Markdown → JSONL se avanzó en la recolección de la conversión a JSONL de la documentación oficial hasta 1 328 elementos
- Se generó el favicon
- Se mejoró el algoritmo SEO
- Retrospectiva: [docs/retrospectives/2026-07-17.md](docs/es/retrospectives/2026-07-17.md)

### 15 de julio de 2026

- Trabajé en el autobús que sube a Seúl.
- A partir del documento de análisis del código `Qwen Validation Debugger` escrito el 13 de julio, revisé desde el principio la clasificación, generación de código sintético, creación de JSONL y flujo de validación
- Al analizar, identifiqué los siguientes problemas
  - La explicación de la fase de clasificación `common`/`separate` se trasladó directamente a la entrada de generación de código, lo que permitió que sintaxis de versión incorrecta se mezclara como evidencia en la siguiente fase
  - No se verificó si el código sintético generado se parseaba en el motor Godot real, de modo que sintaxis exclusiva de Godot 4 podía aparecer en código de Godot 3 y aun así avanzar al siguiente paso
  - Resultó difícil garantizar que el código generado por versión mantuviera la misma funcionalidad, flujo de entrada, objetivo y resultados
  - No se limitaron suficientemente los tipos de campo y la estructura anidada de las respuestas JSONL, lo que permitía la generación de formatos diferentes al esquema existente
  - Al generar JSONL negativos, el código actual podía incluirse, lo que provocaba que el modelo reutilizara evidencia directa del código actual
  - Cuando faltaba evidencia directa previa o había ranuras de versión diferentes, el modelo podía producir un `sí` erróneo al confiar en su propio juicio
  - Falta de reintentos limitados y restricciones de respuesta estructurada para distinguir HTTP 429, 502, 503, 504, cierres de conexión y tiempos de espera
- Decidí que, en lugar de solucionar solo con ajustes parciales del prompt, era necesario replantear el flujo desde la base; redacté un nuevo documento que define el orden de entrada, generación, inspección, esquema y juicio para los datos sintéticos E2E
- Reorganicé el objetivo del `Qwen Validation Debugger`: verificar E2E con datos sintéticos antes de crear el Retriever y el validador
- Separé la salida de clasificación del modelo de la entrada de generación de código sintético para que la explicación del modelo no se mezcle con la generación de código Godot 3/4
- Mejoré la inspección del código sintético generado para que, además del juicio automático de Qwen, se verifique inmediatamente con `--check-only --script` en los motores Godot 3/4
- Para los JSONL negativos, ahora se seleccionan dinámicamente otros ítems de prueba para generar el archivo sin copiar el código actual, y después se verifica que no haya superposición de evidencia directa con el código actual
- Con el esquema JSONL existente se inspeccionan los campos obligatorios, tipos, enum y presencia de campos adicionales; los juicios que pueden resolverse solo con la versión y evidencia textual directa se manejan antes de la llamada al modelo
- Registro de diseño y pruebas: [docs/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md](docs/es/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md)
- Conecté el dominio `ideaworldlab.com` adquirido en Cloudflare al proyecto Vercel y completé la verificación DNS y la emisión del certificado HTTPS
- Configuré la base SEO/GEO para que las páginas extraídas de README y docs se reflejen automáticamente en canonical, hreflang, sitemap, robots, Open Graph y JSON‑LD sin necesidad de registrarlas manualmente
- Registré un sitemap dinámico en Google Search Console con coreano, inglés, japonés, chino, portugués (Brasil), español, francés, alemán, ruso y `x-default`; se detectaron correctamente 1 074 páginas bajo `ideaworldlab.com`
- Registrado en Google, Bing, Naver y Yandex
- Baidu quedó excluido porque requiere número de teléfono y datos regionales chinos para el registro del sitio
- Retrospectiva: [docs/retrospectives/2026-07-15.md](docs/es/retrospectives/2026-07-15.md)

### 13 de julio de 2026

- Con el Convertidor Markdown → JSONL se avanzó en la recolección de la conversión a JSONL de la documentación oficial de 1 260 a 1 281 elementos
- Continué el registro en `Qwen Validation Debugger` del ítem 33 al 35
- El registro en motores de búsqueda, la corrección del programa de depuración, el cansancio y la insatisfacción con el diseño del sitio web se combinaron y provocaron un fuerte burnout, sintiendo la necesidad de cambiar el espacio y el método de trabajo
- Redacté un documento de análisis de la estructura del código para distinguir si los problemas del `Qwen Validation Debugger` provienen del prompt, del código o de la generación: [docs/observations/2026-07-13-qwen-validation-debugger-code-analysis.md](docs/es/observations/2026-07-13-qwen-validation-debugger-code-analysis.md)
- Hoy solo organicé el `Qwen Validation Debugger`
- Retrospectiva: [docs/retrospectives/2026-07-13.md](docs/es/retrospectives/2026-07-13.md)

### 12 de julio de 2026

- Desplegué la aplicación multilingüe de diario de desarrollo en Vercel en modo producción
- Enlace de despliegue: [https://ideaworldlab.com](https://ideaworldlab.com)
- Comenzó con el dominio predeterminado de Vercel y luego se sustituyó por el dominio personalizado oficial
- Con el Convertidor Markdown → JSONL se avanzó en la recolección de la conversión a JSONL de la documentación oficial de 1 230 a 1 260 elementos
- El 11 se introdujo una canalización de traducción automática
- Retrospectiva: [docs/retrospectives/2026-07-12.md](docs/es/retrospectives/2026-07-12.md)

### 10 de julio de 2026

- Se avanzó la recolección de la conversión a JSONL de la documentación oficial con Markdown -> JSONL Converter, pasando de 1180 a 1230 archivos.
- Se confirmó que la canalización de traducción multilingüe se retrasa más de lo esperado y que la estabilización puede tardar bastante.
- Se probó la canalización de sincronización de documentos multilingües en un repositorio privado, y los criterios establecidos fueron los siguientes.

Criterios de estructura de documentos:

- El documento en coreano se toma como documento base.
- Los documentos multilingües se ubican en la forma `docs/<lang>/...`.
- Las rutas que antes estaban directamente bajo `docs/` se consideran documentos base en coreano y se trasladan a `docs/ko/...`.
- Los códigos de idioma deben ser estándares como `ja`, `zh`, `pt-BR`, no códigos arbitrarios como `jp` o `ch`.
- El `README.md` raíz se mantiene como documento raíz.
- Las traducciones del README también se tratan como raíz.
- Evitar que la modificación de `README.md` se propague incorrectamente a modificaciones dentro de `docs/`.
- Evitar que carpetas de idioma existentes como `docs/en`, `docs/ja` se aniden como `docs/ko/en`.
- En pruebas con archivos comprimidos, solo se extraen y aplican cambios a `README` y `docs`.

Criterios de enlaces y rutas:

- Los enlaces internos de README y docs se cambian según el idioma de destino. Por ejemplo, el enlace `docs/ko/...` del README en coreano se convierte a `docs/en/...` en el README en inglés.
- Las rutas relativas entre documentos dentro de docs también se ajustan al idioma de destino.
- Mantener intactas las rutas de imágenes, enlaces a subdirectorios y rutas relativas durante la traducción/sincronización.
- Los enlaces de idioma en el README deben presentarse de forma que el usuario perciba que puede navegar o cambiar al documento en ese idioma.

Criterios de sincronización automática:

- Cuando se agrega un archivo en `docs/ko`, se crea el archivo correspondiente en los demás idiomas.
- Cuando se elimina un archivo en `docs/ko`, se elimina el archivo correspondiente en los demás idiomas.
- Cuando se modifica un archivo específico en `docs/ko`, solo se vuelve a generar el archivo correspondiente en los demás idiomas.
- No se traduce todo desde cero cada vez.
- Los archivos/idiomas que ya se tradujeron con éxito no se vuelven a traducir.
- No se eliminan los resultados exitosos aunque haya fallos.
- Sólo se elimina el archivo que falló y, en la siguiente ejecución, se vuelve a generar ese archivo.
- Se omiten las carpetas de idioma que ya están correctas mediante comparación de número de archivos o archivos de versión simples.
- Los archivos de versión usan formas simples como `v1` o un número, en lugar de JSON/ hash complejos.

Criterios de procesamiento de traducción:

- Las traducciones se prueban con la API real.
- No se usa un mock de éxito.
- Se determina el tamaño de los fragmentos (chunks) según los límites oficiales de contexto/salida del modelo.
- Se prioriza truncar la salida de traducción para que no supere `max_tokens` más que el contexto de entrada.
- Se verifica cada fragmento inmediatamente después de traducirlo.
- Las áreas que fallan en la verificación inmediata se colocan en una cola.
- Sólo los fragmentos fallidos en la cola se vuelven a dividir aumentando la profundidad y se re‑traducen/re‑verifican.
- Se evita una arquitectura que solo verifica una vez al final después de combinar todos los fragmentos.

Criterios de verificación:

- Comprobar que no quede texto en coreano en el resultado de la traducción.
- Verificar que no se hayan eliminado espacios.
- Confirmar que se preserve la estructura Markdown.
- Asegurarse de que se mantengan los fences de código, enlaces, imágenes y encabezados.
- No juzgar solo por la longitud para idiomas que se acortan, como el chino.
- Leer los resultados y confirmar que no haya partes extrañas comparado con el original.

Criterios de registro de fallos:

- Diferenciar causas de fallos como `HTTP 429`, `504`, `RemoteDisconnected`, `finish_reason=length`, respuestas vacías, etc.
- Registrar en el log el encabezado de respuesta, cuerpo, tiempo de respuesta, nombre del modelo, tamaño de entrada y uso de tokens.
- Evitar que un solo fallo detenga toda la canalización o elimine los resultados.
- Si los fallos se repiten, analizar primero la causa.

Criterios de uso de la API de NVIDIA:

- La canalización de traducción se prueba con la API de NVIDIA.
- `gpt-oss-120b` permite un contexto de entrada de hasta 128k, pero según la política de NVIDIA la salida está limitada a alrededor de 4096 tokens.
- Aunque se pueda enviar una gran entrada, la salida puede truncarse por el límite, por lo que el criterio real de fragmentado se basa en el límite de salida de 4096 tokens.
- Se intentan hasta 40 llamadas por minuto; si ocurre un error, se aplica una política de espera/reintento.

Criterios de codificación rígida:

- Se usan reglas estructurales como `docs/<lang>`, marcadores, expresiones regulares de enlaces y análisis de fences de código.
- No se cambian ni eliminan palabras arbitrariamente.
- No se elimina `example.com` arbitrariamente.
- No se registra cada archivo de documento individualmente por ruta.
- No se sustituyen forzadamente expresiones o palabras específicas.

Criterios operacionales:

- Se revisan tanto GitHub Actions como el runner auto‑alojado en Mac.
- En Mac, el flujo incluye commit/push automático al finalizar.
- Se permite ver el progreso como en GitHub Actions.
- Se registra qué idioma/archivo/fragmento está en proceso.
- Se anotan claramente el nombre de la rama, URL de ejecución, causa del fallo y progreso actual.

Separado de la traducción, recientemente encontré un documento interesante.

- Se revisó [Pollinations APIDOCS.md](https://github.com/pollinations/pollinations/blob/master/APIDOCS.md#text-generation-api)
- Con `curl` se puede obtener una respuesta de texto y generar imágenes sin necesidad de una clave API.
- Parece una buena forma de experimentar sin crear una clave API ni preocuparse por facturación.
- Primero jugué con esto y, después de usarlo más, pienso publicarlo más adelante.

- Se reorganizó la estructura de ranuras JSONL de la versión del **Qwen Validation Debugger**  
  - `docs_chunks` se mantiene como evidencia de explicación de código, conservando ranuras para código Godot 3 y Godot 4, con o sin explicación.  
  - En lugar de crear JSONL separados para `api_mapping` y `label_prototypes` de Godot 3 y Godot 4, se combinan ambos códigos en un solo JSONL que sirve como evidencia de conversión `3 -> 4`.  
  - El valor esperado de validación para el JSONL de conversión `3 -> 4` es `Sí` para código Godot 3 y `No` para código Godot 4.  
  - El valor esperado de validación para el JSONL de conversión irrelevante es `No` tanto para Godot 3 como para Godot 4.  
- Retrospectiva: [docs/retrospectives/2026-07-10.md](docs/es/retrospectives/2026-07-10.md)

### 8 de julio de 2026

- Con el Convertidor Markdown → JSONL se avanzó en la recolección de conversiones de documentación oficial JSONL de 1074 a 1180.
- En la madrugada trabajé con un compañero de SSAFY y conversamos sobre filosofía de IA, astronomía y varias hipótesis, lo que me hizo sentir que mi pensamiento se expandió bastante.
- Conversé con el compañero de SSAFY sobre el tema “¿No será la IA igual que los humanos?” y reflexioné comparando el aprendizaje de IA y el aprendizaje humano.
  - El proceso de un bebé aprendiendo el mundo a través de sentidos como visión, audición y olfato me recordó al SFT, y la forma en que los padres corrigen al repetir las mismas palabras me hizo pensar en el DPO.
  - Imaginé que, si se creara una simulación de IA, podría incluir eventos de IA infantil, IA entrenada, eventos de descendencia/extinción/nacimiento, y también eventos naturales como la formación de la Tierra, evolución, meteoritos y terremotos.
  - Si todas las IA tuvieran la misma filosofía y reglas de seguridad, podrían converger a un promedio o colapsar; por eso pienso que es necesario un ecosistema de IA con filosofías y capacidades diferentes.
  - La disminución de la memoria o la demencia en la vejez se puede comparar con la alucinación de la IA, y la escritura de diarios, la lectura y la comprensión de contexto se sienten como aprendizaje continuo y corrección de memoria también para los humanos.
- Revisé brevemente los materiales de referencia compartidos por el compañero de SSAFY:
  - [Docusaurus Playground](https://docusaurus.io/docs/playground): página para probar el sitio de documentación de Docusaurus directamente en el navegador.
  - Artículo de DesignCompass sobre Meta Astryx: artículo sobre el sistema de diseño basado en React + StyleX publicado por Meta. Me llamó la atención que es un sistema de diseño pensado para que los agentes de codificación de IA lo comprendan y lo usen fácilmente.
- A medida que el README crece, consideré que la revisión de PR de Qwen podría no captar el contexto real del código porque está ocupada leyendo el cuerpo del README.
- Cambié el flujo de trabajo de revisión de PR de Qwen para excluir `README.md` de la entrada de revisión.
- Registré del número 23 al 32 con `Qwen Validation Debugger`.
- Retrospectiva: [docs/retrospectives/2026-07-08.md](docs/es/retrospectives/2026-07-08.md)

### 7 de julio de 2026

- Mientras traducía ayer, se me ocurrió una idea: ¿qué tal si opero mis retrospectivas, registros de fallos y procesos de pensamiento como los 9 sitios de idiomas de Vercel?
- Por ahora solo lo guardo como una nota de idea; lo consideraré después de implementar el programa de traducción.
- Con el Convertidor Markdown → JSONL se avanzó en la recolección de conversiones de documentación oficial JSONL de 1040 a 1074.
- Con `Qwen Validation Debugger` continué solo hasta el número 23 después del 22.
- Retrospectiva: [docs/retrospectives/2026-07-07.md](docs/es/retrospectives/2026-07-07.md)

### 6 de julio de 2026

- Decidimos crear un modelo de Godot y, basándonos en él, desarrollar juegos, por lo que anotaremos las palabras clave diarias en [docs/story/README.md](docs/es/story/README.md).
- Con el Convertidor Markdown → JSONL se avanzó en la recolección de conversiones de documentación oficial JSONL de 950 a 1040.
- Con `Qwen Validation Debugger` registré del número 11 al 22 después del 10.
- Intentamos ejecutar el sistema de traducción mediante un workflow de GitHub, pero problemas de límite y tiempos de procesamiento prolongados nos obligaron a cambiar a ejecución local en MacBook. Sin embargo, al traducir por fragmentos a veces se obtienen respuestas vacías, por lo que la implementación se retrasó temporalmente.
- Retrospectiva: [docs/retrospectives/2026-07-06.md](docs/es/retrospectives/2026-07-06.md)

### 5 de julio de 2026

- Después de aplicar una licencia estricta el 4 de julio, no pude dormir bien y reflexioné sobre mis pensamientos.
- Creé `idea_world` como un repositorio de hobby, pero sentí que la advertencia fuerte no coincidía con la naturaleza del repositorio.
- Aproveché esta ocasión para escribir una retrospectiva y reflexionar.
- Con el Convertidor Markdown → JSONL se avanzó en la recolección de conversiones de documentación oficial JSONL de 850 a 950.
- Los modelos de endpoint gratuitos de NVIDIA suelen tener un límite de `max_tokens` alrededor de 4096, lo que descubrimos al probar la tubería de traducción.
- Retrospectiva: [docs/retrospectives/2026-07-05.md](docs/es/retrospectives/2026-07-05.md)

### 4 de julio de 2026

- Tengo un fuerte apego a mi trabajo, así que generé un archivo de licencia para proteger el código/documentación/datos del repositorio.
- La licencia raíz se aplica a mi trabajo original, y la documentación de Godot y los assets externos siguen sus licencias originales; añadí una notificación separada en [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
- En ese momento temía que mi trabajo fuera reempaquetado bajo otro nombre, pero el 5 de julio decidí suavizar la redacción y enfocarme en la atribución y notificación.
- Próximamente organizaré masivamente documentos que incluyen roadmap, retrospectivas, diarios de observación y registros de implementación.
- Basándome en el flujo de traducción de la documentación oficial de GitHub, coloqué temporalmente enlaces multilingües del README en 9 idiomas:
  - Inglés, coreano, japonés, chino simplificado, portugués de Brasil, español, francés, alemán, ruso.
- La tubería de traducción probada el 3 de julio funcionó razonablemente bien con 4 idiomas; para expandir a los 9 será necesario más testing.
- Retrospectiva: [docs/retrospectives/2026-07-04.md](docs/es/retrospectives/2026-07-04.md)

### 3 de julio de 2026

- Vi en Instagram Reels que NVIDIA ofrece modelos API en `https://build.nvidia.com/models`.
  - Al día de hoy, el filtro **Free Endpoint** muestra 78 endpoints gratuitos.
  - Es necesario verificar el alcance real de la oferta gratuita, los límites de llamadas y los requisitos por modelo.
  - Evaluaremos cómo integrar esto en el flujo de procesamiento de documentación y datos de Godot.
- Dado que hay mucha documentación acumulada, planeamos construir un sistema de traducción automática:
  - Primero debemos diseñar un flujo que permita organizar documentación oficial, retrospectivas y documentos de diseño en varios idiomas.
  - Ese flujo de traducción automática ya se está probando en un repositorio privado.
  - La tubería de traducción usando la API de modelos gratuitos de NVIDIA funciona parcialmente con secretos de workflow de GitHub.
  - Cuando esté completamente estabilizada, la implementaremos; la traducción y sincronización lleva bastante tiempo.
- Con el Convertidor Markdown → JSONL se avanzó en la recolección de conversiones de documentación oficial JSONL de 737 a 850.
- Con el `Qwen Validation Debugger` creado el 30 de junio, validé hasta el ítem 10 de 50 pruebas:
  - En el ítem 1, observé un caso donde se marcaba como **sí** una alternativa de explicación de `docs_chunks` que se usó como evidencia directa.
  - En los ítems 3, 4 y 7, la justificación de migración basada en Godot 3 también se marcaba como **sí** en código ya adaptado a Godot 4, lo que es problemático.
  - En el ítem 8, una alternativa de `docs_chunks` sobre un tema similar se aceptaba como **sí** aunque su comportamiento real difiere del código.
  - En lugar de bloquear una cadena específica, se está afinando el prompt de validación para que evalúe con mayor precisión la relación entre el código actual y las candidatas JSONL.
- Retrospectiva: [docs/retrospectives/2026-07-03.md](docs/es/retrospectives/2026-07-03.md)

### 2 de julio de 2026

- No hay retrospectiva separada
- Se incrementó la recolección de documentos oficiales JSONL mediante Markdown → JSONL Converter de 655 a 737 archivos
- Por el momento, en lugar de grandes implementaciones, publicaré breves registros de recolección diarios
- La recolección solo se realiza cuando se activa RunPod

</details>

<details>
<summary>Junio de 2026</summary>

### 30 de junio de 2026

- Al ser temporada de la Copa del Mundo, no dormí bien viendo los partidos y no pude trabajar mucho
- La conversión Markdown → JSONL en `localhost:8501` está actualmente en torno a 655 archivos
- Hoy me concentré más en crear y pulir una herramienta sencilla de depuración de pruebas de validación que en una gran recolección/entrenamiento
- Definí la estrategia de la herramienta de depuración de pruebas de validación y desarrollé la herramienta web `Qwen Validation Debugger`
  - La ruta de ejecución es `tools/qwen-validation-debugger`
  - El comando local es `npm run validation-debug:debug`
  - La dirección base es `http://127.0.0.1:8520/`
- El 28 de junio creé manualmente fragmentos de código Godot y JSONL con el chatbot Qwen y realicé validaciones de “sí”/“no”
  - Este método demostró ser posible, pero a medida que aumentan los ítems la copia/pegado y la comparación de resultados se vuelve excesiva
  - En particular, hay que probar las tres tablas `docs_chunks`, `api_mapping` y `label_prototypes`; si se trata de sintaxis común se requieren 6 ranuras, y si se separa por versión, 12 ranuras, lo que complica mucho la gestión manual
- La herramienta carga como muestra 50 ítems de prueba de Godot y, para cada uno, hace que Qwen etiquete si es sintaxis común o si corresponde a Godot 3/4
  - Si es sintaxis común, genera un solo fragmento de código común
  - Si hay diferencia de versión, genera tanto el código de Godot 3 como el de Godot 4
  - Luego crea automáticamente las ranuras JSONL por tabla
- Confirmé nuevamente que no se pueden agrupar `docs_chunks`, `api_mapping` y `label_prototypes` bajo un único “sí/no”
  - `docs_chunks` sirve como evidencia de descripción de código, por lo que si coincide con el código se marca “sí”
  - `api_mapping` y `label_prototypes` son evidencia de origen de migración; a menudo, cuando el código ya está aplicado en Godot 4 o es sintaxis común, corresponde “no”
  - Por eso dividí los nombres de ranura en `Evidencia de descripción`, `Descripción irrelevante`, `Conversión necesaria`, `Ya aplicado`, `Común/Innecesario`, `Conversión irrelevante`
- El cambio más importante al crear la herramienta fue separar el `código base para generación de JSONL` del `código objetivo de validación`
  - Inicialmente, los JSONL generados con código de Godot 3 se validaban solo contra código de Godot 3, y los de Godot 4 solo contra código de Godot 4
  - Pero es necesario comprobar también si un JSONL basado en Godot 3 produce “no” al validarse con código de Godot 4
  - Así, cada ranura tiene botones independientes de `Validación con código Godot 3` y `Validación con código Godot 4`, y los resultados se guardan por separado
- Después de crear la herramienta, la productividad de desarrollo mejoró notablemente
  - Antes, había que pedir a Qwen el código y el JSONL cada vez, pegarlos en el prompt, validar y comparar mentalmente la respuesta esperada
  - Ahora la selección de ítem, etiquetado, generación de código, generación de JSONL, validación cruzada Godot 3/4 y revisión de prompt/respuesta cruda se realizan en una sola pantalla
  - En lugar de producir rápidamente mucho, lo más valioso es no confundirse sobre qué criterio se usó para generar y contra qué código se validó
  - Al repetir los 50 ítems de prueba, se reduce lo que la persona debe recordar, lo que permite detectar patrones de falla más rápido
- Con esta herramienta se puede observar directamente en pantalla qué prompt se envía, en qué orden se llama a la generación/validación masiva de JSONL y cómo se construyen los prompts de validación y solicitud
  - La respuesta esperada se fija según el etiquetado y la naturaleza de la ranura, evitando confusiones entre “sí” y “no”
  - Los resultados aparecen inmediatamente por ranura, facilitando la identificación rápida de combinaciones de código y JSONL que fallan
  - Incluso si una falla se debe al prompt, el prompt usado queda visible en pantalla, lo que simplifica su corrección posterior
- Ahora que la herramienta está bastante avanzada, planeo reducir el ritmo, enfocarme en refinar lentamente los criterios de validación en lugar de forzar un aumento de volumen
- Documento de registro: [Qwen Validation Debugger estrategia y registro de implementación](docs/es/roadmaps/2026-06-30-validation-debug-strategy.md)
- Retrospectiva: [docs/retrospectives/2026-06-30.md](docs/es/retrospectives/2026-06-30.md)
</details>

### 28 de junio de 2026

- Hoy el objetivo es decidir qué flujo elegir entre varias alternativas de búsqueda/validación
  - Manteniendo `chunkText` tal cual como entrada, debemos determinar cómo combinar BM25, búsqueda de texto completo de PostgreSQL, embedding, reranker y el validador de evidencia directa Qwen
  - Al principio no había un diseño definitivo, solo habíamos reunido los pros y contras de cada método de búsqueda obtenidos de ChatGPT y ejemplos de respuestas `sí`/`no` como material de decisión
  - Luego, basándonos en simulaciones de cada alternativa y una tabla comparativa integral, se decidió adoptar prioritariamente la estrategia F
  - La estrategia F consiste en conectar `BM25 + embedding + reranker + validador de evidencia directa Qwen`
  - Es decir, se usa `chunkText` como entrada de búsqueda, se amplían los candidatos con BM25 y embedding, se reordenan con el reranker y, finalmente, Qwen verifica si el JSONL encontrado constituye una evidencia directa que coincida con el fragmento de código actual
  - La siguiente validación será probar Qwen con `docs_chunks`, `api_mapping` y `label_prototypes`, 50 elementos por tabla
  - En cada tabla se tomarán alrededor de 50 muestras, divididas en casos relevantes y no relevantes, para observar cómo se separan las respuestas `sí` y `no`
  - Esta prueba no solo evalúa la calidad de la búsqueda, sino también si el validador de evidencia directa Qwen acepta o descarta el JSONL como evidencia válida para el fragmento de código
  - Al hacerlo manualmente, la cantidad real de pruebas resultó mucho mayor de lo esperado
  - Se crearon 50 ítems de prueba para Godot, y cada ítem requiere revisar las tres tablas: `docs_chunks`, `api_mapping` y `label_prototypes`
  - Si es una función/comando común, se genera un fragmento de código Godot, datos esperados `sí`/`no` para `docs_chunks`, datos esperados `sí`/`no` para `api_mapping` y datos esperados `sí`/`no` para `label_prototypes`; luego se inserta el prompt + código de prueba + los 6 datos para observar el patrón de respuesta
  - Si no es una función común, hay que crear códigos separados para Godot 3 y Godot 4, duplicando prácticamente el trabajo
  - Para resumir los resultados más adelante con métricas como F1‑score, será necesario registrar manualmente los resultados true/false de todos los casos
  - Por eso se consideró imposible terminar los 50 ítems en un día; el objetivo de hoy se redujo a **5** ítems
  - Después de completar los 5, en lugar de seguir aumentando la cantidad de pruebas, se analizarán primero los patrones de respuestas `sí`/`no` obtenidos hasta ahora
  - En la práctica se avanzó con 5 de los 50 ítems
  - Aunque solo fueron 5, se observó que el flujo de respuestas difiere entre el JSONL generado para Godot 3 y el generado para Godot 4
  - En particular, con código que tiene diferencias de versión, el JSONL de Godot 3 puede producir una respuesta `sí` al evaluar código de Godot 4 por coincidencias de cadenas comunes o evidencias de migración, y viceversa, cuando el JSONL de Godot 4 evalúa código de Godot 3, la mezcla de cadenas source/target puede generar resultados ambiguos
  - Por lo tanto, a partir de la siguiente prueba no solo se verificará si las 6 respuestas son `sí`/`no`, sino que primero se distinguirá si se trata de una sintaxis común o una diferencia de versión, y se registrará la respuesta cruda separando la **versión base del JSONL** y la **versión del código evaluado**
  - Este proceso implica no solo ajustar el prompt de validación, sino también replantear la estrategia de prompting y la de recolección de datos
  - En el futuro, al crear JSONL, será necesario separar claramente los criterios de recolección/generación para: sintaxis común, evidencia exclusiva de Godot 3, evidencia exclusiva de Godot 4 y evidencia bidireccional de migración
  - Mientras tanto, la conversión de la documentación oficial Markdown → JSONL continúa; hasta hoy se han convertido aproximadamente 600 de los 1 570 documentos Markdown totales
  - Registro de pruebas: [Qwen Godot código JSONL evidencia coincidencia checklist de pruebas](docs/es/observations/2026-06-28-qwen-godot-code-jsonl-test-checklist.md)
  - Referencia de esquema: [Esquema y uso del JSONL para pruebas Qwen](docs/es/observations/2026-06-28-qwen-jsonl-schema-reference.md)
  - Nota de investigación: [Memo de alternativas de búsqueda Retriever ChatGPT](docs/es/observations/2026-06-28-retrieval-alternatives-chatgpt-note.md)
  - Documento de descomposición para referencia: [Documento de descomposición de alternativas de búsqueda Retriever](docs/es/observations/2026-06-28-retrieval-alternatives/README.md)
  - Documentos detallados por alternativa: [A full‑text actual](docs/es/observations/2026-06-28-retrieval-alternatives/02-option-a-current-full-text.md), [B solo BM25](docs/es/observations/2026-06-28-retrieval-alternatives/03-option-b-bm25-only.md), [C solo embedding](docs/es/observations/2026-06-28-retrieval-alternatives/04-option-c-embedding-only.md), [D BM25 + embedding](docs/es/observations/2026-06-28-retrieval-alternatives/05-option-d-bm25-embedding.md), [E perfil de consulta Qwen](docs/es/observations/2026-06-28-retrieval-alternatives/06-option-e-qwen-query-profile.md), [F reranker + validador](docs/es/observations/2026-06-28-retrieval-alternatives/07-option-f-reranker-validator.md)
  - Retrospectiva: [docs/retrospectives/2026-06-28.md](docs/es/retrospectives/2026-06-28.md)

### 27 de junio de 2026

- Al volver a leer el [docs/roadmaps/2026-06-26-source-to-ast-input-flow.md](docs/es/roadmaps/2026-06-26-source-to-ast-input-flow.md) escrito el día 26, consideré que la consistencia del documento era insuficiente
  - En lugar de añadir contenido nuevo, creo que se necesita un documento que, a fecha del 27, reorganice el mismo tema
  - Por eso creé el [docs/roadmaps/2026-06-27-source-to-ast-input-flow.md](docs/es/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- El documento del 27, redactado inicialmente, contenía muchas descripciones de objetos y estructuras, lo que dificultaba rastrear cómo fluía realmente la entrada
  - Luego, basándome en la retroalimentación del PR, redefiní la dirección del documento
  - Modifiqué para que, en la entrada expandida con `# <ruta relativa>`, se indique específicamente qué línea de qué archivo entra al AST Parser
  - Al estilo de E020‑E034 en `player.gd`, usando rangos de líneas reales, organicé el flujo donde esa parte del texto conduce a la búsqueda del Retriever y a la evaluación del LLM
  - La ruta del archivo sirve solo para rastreo; el criterio para la búsqueda del Retriever se fijó nuevamente en que solo el `chunkText` del fragmento de código/texto entra
- `docs_chunks`, `api_mapping`, `label_prototypes` se buscan de la misma forma sin trato especial, y el flujo queda que el LLM vuelve a validar los candidatos de búsqueda
- El objetivo del trabajo de hoy era, antes de la implementación real, evitar que la IA cambie arbitrariamente el rango o se desvíe a explicaciones estructurales abstractas, fijando por escrito cómo la entrada y salida se conectan en cada punto
  - Hoja de ruta: [Flujo de seguimiento de líneas desde la entrada de código fuente hasta AST y Retriever](docs/es/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- Implementé la herramienta web **Source Flow Debugger** para verificar el flujo documentado
  - Se ejecuta localmente en `http://127.0.0.1:8010/` y permite inspeccionar directamente la entrada del proyecto Godot
  - La entrada del proyecto expandida con `# <ruta relativa>` se divide nuevamente por archivo; los `.gd` se convierten en chunks de tipo AST y los `.godot` y `.tscn` en chunks directos
  - Con un pequeño proyecto Godot verifiqué que se descompone en `5 archivos`, `14 chunks`, `AST 9`, `Direct 5`
  - Archivos de documentación como [README.md](README.md) se excluyen del modo de análisis de origen, y la pantalla muestra que fueron excluidos y por qué
- Añadí una UI de depuración por chunk
  - Bajo cada chunk coloqué botones de `docs_chunks búsqueda`, `api_mapping búsqueda`, `label_prototypes búsqueda` y `Validate JSONL`
  - En lugar de una casilla global, la búsqueda por tabla se realiza justo debajo del chunk actual
  - La entrada del Retriever muestra solo `{ "chunkText": "..." }`, excluyendo ruta de archivo, número de línea y prompt
  - La verificación con Qwen se limita a la fase `prompt + chunkText + retrieved JSONL`
- Corrigí los problemas encontrados al usar el depurador web
  - Eliminé la inserción automática de código de muestra de Godot al cargar la página
  - Al volver a subir el mismo archivo/carpeta, el evento `change` del navegador se dispara nuevamente al vaciar el valor del input de carga al hacer clic
  - Añadí `cache-control: no-store` a las respuestas de archivos estáticos para que no queden restos de JS antiguo durante el desarrollo
  - En la ruta de búsqueda de PostgreSQL, protegí la llamada `client.end()` para que la limpieza sea segura incluso si falla la creación/conexión del cliente
- Guardé los resultados de la implementación en un documento separado con capturas
- Registro de implementación: [Source Flow Debugger registro de implementación](docs/es/roadmaps/2026-06-27-source-flow-debugger-implementation.md)
  - Captura: [Pantalla de análisis de Godot en Source Flow Debugger](docs/es/roadmaps/images/2026-06-27-source-flow-debugger-godot-analysis.png)
- Considero que, por ahora, la descomposición por chunks está razonablemente lograda; el siguiente paso clave será definir cómo ejecutar la búsqueda en la base de datos
  - Necesitamos comprobar, usando solo `chunkText`, qué candidatos JSONL devuelven `docs_chunks`, `api_mapping` y `label_prototypes`
  - También debemos decidir, en la fase de verificación con Qwen, cómo determinar si el JSONL encontrado está relacionado con el chunk actual y cuándo descartarlo
- Antes de integrar la búsqueda en la base de datos, experimenté con GPT creando chunks de Godot de demostración y JSONL relacionados o no, para probar prompts de coincidencia de evidencia
  - Al principio pregunté algo como “¿Este JSONL contiene contenido que corresponde al código fuente? Responde solo sí/no”, y tanto los JSONL relacionados como los no relacionados respondían “sí”
  - Luego limité la respuesta afirmativa a que al menos uno de `source_api`, `source_pattern`, `match_terms`, `required_when_seen_in_code`, `before_code` coincidiera exactamente con la cadena del SOURCE_CODE o la llamada a la API
  - Evitamos que la similitud semántica amplia o el conocimiento previo de LLM sobre Godot influyan; solo la cadena escrita en el JSONL cuenta. Los JSONL relacionados responden “sí”, los no relacionados “no”
  - Con este experimento obtuvimos el criterio de que la fase de verificación Qwen después de la búsqueda debe juzgar primero “¿El JSONL encontrado contiene una evidencia textual que coincida directamente con el chunk actual?” en lugar de una “similitud de significado plausible”
  - Diario de observación: [Selección de repositorio de pruebas basada en el estado de recolección de JSONL](docs/es/observations/2026-06-27-jsonl-repository-selection-observation.md)
  - Diario de observación: [Prompt de coincidencia de evidencia de JSONL](docs/es/observations/2026-06-27-jsonl-evidence-matching-prompt-observation.md)
  - Retrospectiva: [docs/retrospectives/2026-06-27.md](docs/es/retrospectives/2026-06-27.md)
- Mañana crearé varios conjuntos de demostración de chunks de Godot con JSONL relacionados y no relacionados, para probar repetidamente cómo Qwen genera la evidencia de “sí” o “no”

### 26 de junio de 2026

- Basándome en [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/es/roadmaps/2026-06-25-source-analysis-scoring-architecture.md), estructuré el flujo que lleva el prompt y el código fuente al AST Parser
  - El prompt no es objeto de análisis sintáctico del AST, sino que se separa para orientar la intención del Retriever/LLM
  - El AST Parser recibe código fuente, ruta del archivo, tipo de archivo y metadatos como el hash original
  - El Retriever debe buscar en la base de datos vectorial usando API, símbolos, identificadores y la intención del prompt extraídos del fragmento de código, no la ruta del archivo
  - El documento redactado hoy necesita una revisión mañana. En particular, hay que verificar que los límites entre fragmentos de AST, chunks directos, consultas del Retriever y metadatos de trazado se mantengan consistentes en todo el documento
  - Hoja de ruta: [Flujo que lleva la entrada de código fuente al análisis AST](docs/es/roadmaps/2026-06-26-source-to-ast-input-flow.md)
  - Retrospectiva: [docs/retrospectives/2026-06-26.md](docs/es/retrospectives/2026-06-26.md)

### 25 de junio de 2026

- Reorganicé el papel de `docs_chunks`, `api_mapping` y `label_prototypes` en la canalización de análisis del código fuente de Godot  
  - `docs_chunks` se usa en el flujo de generación de descripciones de código. Busca fragmentos de la documentación oficial basándose en AST/fragmentos de código y prompts, descarta evidencia irrelevante y crea JSONL de descripciones.  
  - `api_mapping` almacena cómo cambiaron los nombres de funciones, clases y símbolos al pasar de Godot 3 a Godot 4.  
  - `label_prototypes` guarda patrones de transformación para casos en los que no solo cambió el nombre, sino que también cambiaron la forma de usar la función, la composición de argumentos y los patrones de llamada.  
- Documenté la estructura que analiza proyectos de GitHub o el sistema de archivos local por fragmentos de AST/código, llama al Retriever necesario y luego invoca a Qwen 3.6 bajo demanda  
  - La documentación Markdown oficial se clasifica según su naturaleza: el cuerpo explicativo va a `docs_chunks`, los cambios de nombres/símbolos a `api_mapping`, y los cambios de uso/patrón de llamada a `label_prototypes`. Cada categoría se guarda como JSONL.  
  - Los resultados de búsqueda del Retriever por fragmento, la verificación del LLM y la aprobación del validador se almacenan en un flujo JSONL/score DB.  
  - Las columnas, el método de agregación y las etiquetas de clasificación de la base de puntuaciones aún no están definidas; por ahora solo funciona como repositorio de resultados preliminares antes de la clasificación del sistema de archivos.  
  - En el futuro, el sistema de archivos clasificado servirá como fuente para diseñar SFT y DPO.  
  - Al documentar el método de clasificación del LLM, descubrí que, contrariamente a lo solicitado, el LLM estaba enviando solo los primeros 3000 caracteres del Markdown en lugar del documento completo; lo corregí para que envíe todo el Markdown.  
  - Esta tarea reafirmó que la documentación no es solo un registro, sino una verificación del comportamiento real del código.  
  - Durante la conversión Markdown → JSONL, el servidor RunPod se detuvo inesperadamente; al volver a lanzar la aplicación Streamlit, observé que el estado previo no se reinicializó y la conversión continuó donde quedó.  
  - Tras reiniciar la app, los archivos en proceso volvieron a `pending`; al reanudar, la aplicación reutilizó los resultados de clasificación existentes y continuó desde el mismo archivo.  
  - Para trabajos de conversión prolongados, concluí que es necesario configurar alertas que avisen temprano sobre la finalización o la falta de respuesta del servidor RunPod.  
  - Hoja de ruta: [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/es/roadmaps/2026-06-25-source-analysis-scoring-architecture.md)  
  - Hoja de ruta: [docs/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md](docs/es/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md)  
  - Hoja de ruta: [docs/roadmaps/2026-06-25-qwen-pr-review-workflow.md](docs/es/roadmaps/2026-06-25-qwen-pr-review-workflow.md)  
  - Diario de observación: [docs/observations/2026-06-25-qwen-markdown-classification-observation.md](docs/es/observations/2026-06-25-qwen-markdown-classification-observation.md)  
  - Retrospectiva: [docs/retrospectives/2026-06-25-source-analysis-scoring.md](docs/es/retrospectives/2026-06-25-source-analysis-scoring.md)

### 22 de junio de 2026

- Añadí la configuración de PostgreSQL local para el clasificador RAG de la documentación oficial de Godot  
  - Documenté cómo lanzar un contenedor `pgvector/pgvector:pg16` mediante Docker Compose.  
  - La columna de payload de la base de datos se alinea con los nombres de campo de `docs_chunks.jsonl`, `api_mapping.jsonl` y `label_prototypes.jsonl`.  
  - Definí tablas `docs_chunks`, `api_mapping`, `label_prototypes` y `ingest_reports`, así como índices para búsquedas por keyword/exact.  
  - Dejé la columna de embedding abierta; el índice vectorial real se creará después de confirmar la dimensionalidad del modelo de embeddings mediante una migración separada.  
  - Documentación de la configuración DB: [docs/database/2026-06-22-local-postgres-setup.md](docs/es/database/2026-06-22-local-postgres-setup.md)  
- Registré una retrospectiva del proceso de conversión Markdown → JSONL y la preparación para la inserción en la base de datos local  
  - En lugar de volcar directamente la documentación Markdown a la base, la convierto a JSONL intermedio para previsualizar y validar antes de la carga.  
  - Divido los resultados en `docs_chunks`, `api_mapping` y `label_prototypes`, estructurándolos para una inserción sencilla en PostgreSQL.  
  - Retrospectiva: [docs/retrospectives/2026-06-22.md](docs/es/retrospectives/2026-06-22.md)  
- Documenté por qué publiqué el repositorio y luego lo volví a hacer privado, y reflexioné sobre la decisión de abrirlo  
  - Me sentía inseguro respecto a mi nivel actual, pero consideré que compartir el registro podría servir de base para otros y acelerar mi propio crecimiento.  
  - También planeé desplegar un endpoint LLM local en un entorno Oracle Cloud con 24 GB de VRAM para automatizar flujos de trabajo y revisiones de PR en GitHub.  
  - Debido a la pérdida de la cuenta de Oracle Cloud y a la complejidad de la configuración de RunPod, pospuse la automatización de revisiones de PR basadas en LLM para más adelante.  
- El trabajo restante para hoy es convertir aproximadamente 1 500 archivos Markdown de la documentación oficial a JSONL y cargarlos en la base de datos local  
  - La conversión de un solo archivo lleva más tiempo de lo esperado, por lo que no estoy seguro de poder terminar los 1 500 hoy.  
  - Según los registros, en ~1 hora 9 min se procesaron 39 archivos `done` + 4 `deferred`, totalizando 43 archivos.  
  - La velocidad promedio es ~1,6 min por archivo; para los 1 570 archivos estimamos alrededor de 42 horas de procesamiento.  
- Mañana y pasado mañana probablemente no tendré tiempo, así que planifiqué la validación que seguiré después  
  - Inyectaré los JSONL generados en PostgreSQL local y verificaré que sean consultables.  
  - Según el workflow de [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/es/roadmaps/2026-06-21-initial-rag-classifier-architecture.md), probaré en un script Python el flujo: código fuente → AST Parser → Retriever → evidence JSONL → llamada a la API de Qwen 3.6, en una escala reducida.  
  - De forma intermitente, observaré cómo Qwen 3.6 responde basándose en la evidencia proporcionada por el Retriever.

### 21 de junio de 2026

- Siento la necesidad de reescribir toda la arquitectura del agente Godot LLM/RAG/SWE  
  - Hasta ahora, los trabajos parciales y los entregables surgieron primero, lo que hizo que el criterio global se tambaleara  
  - Considero que primero debemos reorganizar toda la arquitectura en conjunto y, después, diseñar por separado la arquitectura detallada de cada paso  
  - Planeo dividir el flujo que va desde la recolección de datos, análisis de la documentación oficial, chunking, RAG, etiquetado, SFT/DPO, hasta el agente SWE en etapas separadas y volver a estructurarlo  
- Documenté el esquema y la arquitectura del clasificador RAG de la documentación oficial de Godot como documento principal de la hoja de ruta  
  - Definí los criterios para convertir los archivos Markdown originales en `outputs/godot_docs_full/pages` a JSONL  
  - Documenté el borrador de las tablas PostgreSQL `docs_chunks`, `api_mapping`, `label_prototypes` y la estrategia de índices  
  - Registré la separación de responsabilidades y el orden de inyección del AST Parser, Retriever, Validator y Qwen 3.6  
  - Hoja de ruta: [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/es/roadmaps/2026-06-21-initial-rag-classifier-architecture.md)  
- Registré como retrospectiva la conversación con Qwen sobre la dirección para implementar un convertidor Markdown → JSONL  
  - Más allá de un simple convertidor CLI, se necesita carga web, ingreso de clave API, revisión de diff de la conversión, validación de esquema y enrutamiento a múltiples tablas  
  - Señalé que un archivo Markdown puede mapearse simultáneamente a `docs_chunks`, `api_mapping` y `label_prototypes`  
  - Retrospectiva: [docs/retrospectives/2026-06-21.md](docs/es/retrospectives/2026-06-21.md)

### 20 de junio de 2026

- Decidimos pensar en criterios de defensa para evitar la recolección de datos maliciosos durante el proceso de recopilación  
  - Como el código o la documentación generados por IA pueden contener transformaciones de código ASCII, caracteres Unicode confusos, caracteres de control invisibles, cadenas ofuscadas, etc., debemos considerar cómo detectarlos y normalizarlos en la fase de recolección  
  - Concluímos que, antes de acumular gran cantidad de datos de GitHub, es más importante establecer criterios para filtrar datos maliciosos, contaminados u ofuscados  
- Por problemas de condición, el trabajo podría retrasarse un poco durante el próximo periodo

### 18 de junio de 2026

- Ayer bebí alrededor de 1 litro de café en una cafetería y hoy me sentí muy mal, lo que me impidió programar adecuadamente  
- Eliminé todos los entregables de chunking/post‑procesamiento de Godot RAG creados el 17 de junio como línea base  
  - Borré `docs_chunks.jsonl` v1, `docs_chunks_v2.jsonl` v2 y los entregables de catálogo/índice/mapeo v3/v3.1  
  - También eliminé los scripts preliminares de chunking/post‑procesamiento/validación y el borrador inicial del chat/index RAG  
  - Dejé `work/godot_rag/` vacío por ahora, para no usar los entregables incorrectos como referencia  
- Documenté la razón de la limpieza como retrospectiva  
  - Determiné que el problema fue haber iniciado el chunking antes de analizar suficientemente la estructura original de la documentación oficial  
  - El objetivo de basarse en toda la documentación oficial de Godot se desvió hacia “API MVP” elegidas arbitrariamente por el LLM y hacia direcciones de codificación rígida y sobre‑refuerzo, contaminando el proceso  
  - Señalé que, sin mi instrucción, ChatGPT/Codex redujo el alcance arbitrariamente o asumió que había una respuesta antes de que el paso terminara, generando entregables posteriores de forma prematura  
  - Concluí que, cuando se mezclan la procedencia de los productos del LLM, candidatos regex, referencias oficiales y reglas aprobadas por el usuario, no pueden usarse como criterio para etiquetadores o clasificadores RAG  
- Volví a registrar los puntos débiles de la arquitectura actual  
  - La capa de análisis estático es insuficiente  
  - Falta validación basada en AST/parsers de GDScript  
  - El grafo de dependencias del proyecto Godot es débil  
  - La validación de ejecución/sintaxis es limitada  
  - La taxonomía de etiquetas sigue siendo gruesa  
  - La distinción de procedencia entre los productos del LLM y las respuestas verificadas es débil  
  - El diseño para prevenir fugas y eliminar duplicados es insuficiente  
- Redirigí la siguiente dirección de trabajo al análisis de los originales de `godot_docs_full`  
  - En lugar de volver a crear RAG o catálogos, primero analizaremos directamente `outputs/godot_docs_full/pages`  
  - Necesitamos verificar qué estructura Markdown poseen los documentos de referencia de clases, migraciones y tutoriales  
  - Según la estructura de la documentación oficial de Godot, debemos rediseñar qué unidad de chunk usar: por página, por sección o por miembro de API  
  - Concluí que antes del chunking debemos definir primero los criterios del informe de validación  
- Retrospectiva de desarrollo: [docs/retrospectives/2026-06-18-godot-rag-reset.md](docs/es/retrospectives/2026-06-18-godot-rag-reset.md)

### 17 de junio de 2026

- Reorganicé la dirección del modelo de codificación de Godot 4 desde un aprendizaje simple de preguntas y respuestas a una perspectiva de aprendizaje de trayectoria de agente SWE
  - Determiné que con solo pequeñas instrucciones Q&A es difícil manejar solicitudes a nivel de proyecto como “crea un mapa”.
  - Concluí que un agente de codificación real necesita una trayectoria que incluya exploración del repositorio, selección de archivos relevantes, modificación de código, pruebas/validación y generación de parche.
  - Registré las palabras clave `Long-context repository-level software engineering agent training`, `SWE-agent trajectory training`.
  - Como casos de referencia listé SWE-agent trajectories, SWE‑smith, SWE‑Gym, CoderForge‑Preview, ACC, RepoBench/CrossCodeEval/RepoCoder, aiXcoder CoLT, godot‑dodo, wallstoneai dataset.
- Documenté todo el roadmap de desarrollo del LLM de Godot en imágenes y texto
  - Estructuré el flujo completo como `datos → chatbot RAG de primera fase → SFT → DPO → agente SWE`.
  - Dividí desde la fase de preparación Stage 0 hasta la mejora continua Stage 6, cubriendo recolección/estructuración de datos, chatbot RAG de primera fase, etiquetado de datos, entrenamiento del modelo, desarrollo del agente SWE y operación/re‑entrenamiento.
  - El punto clave es crear primero un chatbot RAG de primera fase como experto en la documentación de Godot, usarlo para etiquetar y procesar datos de GitHub, y luego expandir a entrenamiento del modelo y agente SWE.
- Añadí como nota la estructura de generación de datos basada en el evaluador RAG de Godot
  - En lugar de delegar la decisión final de la etiqueta al LLM, la etiqueta y su verificación son determinadas por una canalización del sistema.
  - El LLM solo asume roles auxiliares de generación, como código corregido, explicaciones, preguntas/respuestas SFT, respuestas negativas DPO y borradores de parche.
  - Registré el flujo que parte de la base de datos de mapeo de API, la base de vectores de la documentación oficial y la base de prototipos de etiquetas, pasando por extracción de símbolos, búsqueda, puntuación de etiquetas y ensamblado/validación de JSONL.
  - Clasifiqué los conjuntos de datos objetivo en ocho categorías: clasificación de versiones, mapeo de API, corrección de migraciones, instrucción SFT, preferencia DPO, explorador de repositorios, generación de parches y verificación de metadatos.
- Documenté por separado el flujo MVP que parte del evaluador RAG de Godot y llega al modelo de codificación Qwen 3.6
  - Registré el proceso desde la preparación del documento original `godot_docs_full.zip`, el chunking inicial con `chunk_docs.py`, el post‑procesamiento específico de Godot y la construcción de la infraestructura de búsqueda local.
  - Combino Vector DB, índice de palabras clave, reranker, base de mapeo de API y base de prototipos de etiquetas para que el sistema decida la etiqueta.
  - Después de estructurar los datos de GitHub, se ejecuta el evaluador RAG y el LLM solo asume roles auxiliares de generación (código corregido, explicación, muestra de QA, etc.).
  - En la primera fase SFT de Qwen 3.6, el objetivo es priorizar Godot 4, generar salida básica de GDScript y rechazar la API de Godot 3; luego se continúa con DPO y la expansión a SWE.
- Resolví el problema de reflejo del “grass” de GitHub ajustando la configuración de autor/email de Git
  - Cambié la configuración global de Git a `yyeongjin <appsky1888@gmail.com>`.
  - Detecté que los correos de autor/committer en el historial `main` estaban mezclados entre el correo local, un correo de Naver y los noreply de GitHub.
  - Uniformé autor y committer del historial `main` a `yyeongjin <appsky1888@gmail.com>` y lo empujé al remoto.
  - El estado anterior a la reescritura quedó guardado en la rama de respaldo local `backup/before-author-email-rewrite-2026-06-17`.
- Documentación
  - Nota de investigación: [docs/research-notes/2026-06-17-swe-agent-trajectory-keywords.md](docs/es/research-notes/2026-06-17-swe-agent-trajectory-keywords.md)
  - Nota de investigación: [docs/research-notes/2026-06-17-godot-rag-labeler-data-generation.md](docs/es/research-notes/2026-06-17-godot-rag-labeler-data-generation.md)
  - Nota de investigación: [docs/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md](docs/es/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md)
  - Roadmap: [docs/roadmaps/2026-06-17-godot-llm-roadmap.md](docs/es/roadmaps/2026-06-17-godot-llm-roadmap.md)
  - Retrospectiva de desarrollo: [docs/retrospectives/2026-06-17-godot-rag-judge.md](docs/es/retrospectives/2026-06-17-godot-rag-judge.md)

### 14 de junio de 2026

- En el autobús que sube a Seúl, volví a organizar mis dudas sobre el conjunto de datos/pipeline RAG de Godot 4
  - Antes pensaba en rastrear la documentación oficial de Godot, convertir proyectos de GitHub a formatos `md` y `jsonl`, y usar un chatbot RAG para determinar si se trata de Godot 3 o 4.
  - Pero me surgió la duda de si realmente se puede colocar todo el contexto del proyecto y los fragmentos de documentación oficial encontrados en una sola entrada de modelo.
- Reflexioné sobre los límites del contexto de entrada al crear un chatbot RAG
  - Un proyecto de GitHub incluye README, estructura de directorios, varios archivos `.gd`, archivos de escena y rutas de recursos.
  - Si a eso se añaden los documentos oficiales recuperados por RAG, el tamaño de la entrada crece, por lo que es más importante diseñar qué archivos y fragmentos de documentación seleccionar que simplemente acumular mucho texto.
- Analicé las dudas sobre la forma del conjunto de datos de preguntas/respuestas
  - Una solicitud como “crea un mapa” no siempre se resuelve con una sola pieza de código.
  - En la práctica se requieren varios pasos de razonamiento: comprender la estructura del proyecto, identificar los assets a usar, analizar el estilo de código existente, revisar la sintaxis de Godot 4 y decidir qué archivos modificar.
  - Por eso me pregunto si basta con colocar solo el código final en el conjunto de datos de instrucciones, o si también debemos registrar los procesos de exploración y decisión.
- Consideré la posibilidad de que el peso de Python vuelva a dominar durante el procesamiento por chunks
  - Incluso si se pide “haz un mapa con Godot 4”, el modelo podría volver a favorecer los pesos pre‑entrenados centrados en Python al leer el proyecto y la documentación por chunks.
  - Sentí la necesidad de inyectar fuertemente el contexto de Godot 4 al inicio del prompt y filtrar con mayor rigor en la fase de pre‑procesamiento para evitar que código de Godot 3 o respuestas al estilo Python se mezclen.
- Resumen del día
  - RAG o el crawling por sí solos no son la solución; lo esencial es diseñar qué contexto leerá el modelo y cómo tomará decisiones.
  - Dividiremos el contexto del proyecto por archivo/rol/dependencia, y consideraremos incluir no solo la respuesta final en los datos de instrucción, sino también los flujos de búsqueda y decisión cuando sea necesario.
  - Será necesario diseñar prompts, etiquetas, filtros y criterios de datos preferidos más robustos para que el contexto de Godot 4 no se diluya durante el razonamiento.
- Retrospectiva de desarrollo: [docs/retrospectives/2026-06-14.md](docs/es/retrospectives/2026-06-14.md)

### 12 de junio de 2026

- Decidí volver a redactar una retrospectiva de desarrollo después de mucho tiempo
  - Durante ese periodo, el deseo de dejar solo registros perfectos me hizo posponer la escritura
  - Para dejar constancia significativa de los intentos y reflexiones de los últimos ~10 días, organicé la investigación y el diseño de arquitectura para crear un modelo de codificación especializado en Godot
- Realicé un experimento para reducir el costo de RunPod instalando un modelo de la familia Qwen en mi PC local
  - Intenté ejecutar un modelo de 9 B en WSL con una RTX 3060
  - Sin embargo, la velocidad de conexión y la latencia fueron problemáticas; antes de generar una respuesta, la fase de razonamiento tardaba más de 5 min, por lo que suspendí el experimento local
- Investigué cómo recopilar datasets para entrenar un modelo especializado en Godot
  - Verifiqué el dataset [`wallstoneai/godot-gdscript-dataset`](https://huggingface.co/datasets/wallstoneai/godot-gdscript-dataset) en Hugging Face como referencia
  - Analicé, mediante Gemini, cómo se construyó ese dataset
  - La clave consistía en combinar, por repositorio de GitHub, el [README.md](README.md), los archivos `.gd` y la estructura del proyecto en un solo texto, y usar el archivo de configuración `project.godot` junto con diferencias de sintaxis de GDScript para clasificar versiones 3/4 de Godot
  - Observé que, al aprovechar pistas como `config_version`, `config/features`, `onready var`, `@onready`, `KinematicBody`, `CharacterBody3D`, incluso lenguajes poco comunes sin archivos de dependencias JSON pueden filtrarse por versión
- Para comprender el flujo de fine‑tuning, vi un video de fine‑tuning sobre el lenguaje clásico OPL
  - Ver: https://www.youtube.com/watch?v=5wGD92ktQL4
  - Noté que recolectar el dataset y convertirlo en un formato entrenable son problemas distintos
- Consulté a mi coach de SSAFY sobre cómo recopilar eficazmente datos de lenguajes poco comunes de una versión específica
  - Me respondieron que el dataset de Godot que revisé se asemeja más a un dataset de código bruto que a uno de preguntas y respuestas para entrenamiento de asistentes
  - Para crear un producto tipo chatbot, es mejor generar pares pregunta/respuesta con un LLM y convertirlos en un dataset de instrucciones, en lugar de usar los datos crudos tal cual
  - Sin ese paso, un modelo tendería a responder con soluciones centradas en Python, que son las que más ha visto, ante solicitudes como “diseña un mapa”
- Evalué como candidato de dataset de instrucciones [`ise-uiuc/Magicoder-Evol-Instruct-110K`](https://huggingface.co/datasets/ise-uiuc/Magicoder-Evol-Instruct-110K)
  - La mayor parte está escrita en Python, por lo que no sería adecuada tal cual para entrenamiento exclusivo de Godot 4
  - Me pregunté si podría lograr respuestas de Godot sin mencionar explícitamente “Godot”, pero concluí que, dado el peso del modelo en Python, proporcionar el contexto “Godot” aumenta la probabilidad de obtener la respuesta correcta
- Pedí consejo a un senior de la universidad sobre RAG y prompting
  - Me sugirieron que, en lugar de inyectar todos los datos al modelo, sería más realista crear una estructura de búsqueda vectorial basada en documentos Markdown y guiar al modelo a buscar la información necesaria
  - Re‑indexar grandes volúmenes de texto es costoso y lento; por ahora, una arquitectura basada en búsqueda/prompting parece más adecuada que el entrenamiento directo
- Diseñé una arquitectura inicial para el modelo de codificación especializado en Godot
  - Inicialmente pensé en una cadena simple: `recolección de dataset → generación de dataset Q&A → entrenamiento del modelo`
  - Pero surgió el problema de que, para filtrar y generar datos correctos, era necesario comprender bien la transición de Godot 3 a 4
  - Si no se tiene cuidado, el dataset de respuestas podría mezclar código de Godot 3, Python y APIs obsoletas, así que reconsideré la arquitectura
- Propuse colocar un chatbot RAG basado en la documentación oficial al frente para clasificar y transformar versiones de Godot 3/4
  - Crawl de la documentación oficial de migración y de Godot 4, crear un chatbot RAG y usarlo para determinar si los datos recopilados pertenecen a Godot 3 o 4
  - Luego, solo los datos identificados como Godot 4 se convertirían en dataset de instrucciones
- Obtuve más ideas de ChatGPT sobre direcciones de entrenamiento SFT/DPO
  - En SFT se pueden crear tareas como clasificación Godot 3/4, conversión Godot 3 → 4, generación de código Godot 4, corrección de errores Godot 4 y rechazo/corrección de API Godot 3
  - En DPO/Preference se puede definir “respuesta mala = respuesta con código Godot 3 mezclado” y “respuesta buena = código puro de Godot 4” para construir datos de preferencia
- Utilicé [`unclecode/crawl4ai`](https://github.com/unclecode/crawl4ai) para rastrear la documentación oficial de Godot
  - Documento inicial: https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.html
  - Crawl y documentación de aproximadamente 1 500 páginas, incluyendo la documentación oficial de Godot 4, guías de migración 3 → 4, referencia de clases y tutoriales
  - Aunque parecía mucho, representa solo alrededor del 3 % del contexto total que un modelo puede manejar
- Pedí a mi senior más consejo sobre cuellos de botella de I/O de disco en el pipeline de almacenamiento y entrenamiento
  - Me recomendaron que, en lugar de fine‑tuning en tiempo real, sea mejor procesar la adquisición y pre/post‑procesamiento de datos lo más cercano a tiempo real posible, y ejecutar el entrenamiento en modo batch
  - Decidí usar procesamiento por lotes basado en métricas, activándolo cuando el dataset supera cierto umbral, para fine‑tuning o RL
  - Re‑indexar es estructuralmente costoso de eliminar, por lo que la estabilidad del pipeline de adquisición y procesamiento de datos es más crítica que la latencia del entrenamiento
- Resumen de la dirección actual
  - Crawl de la documentación oficial para construir una base de conocimiento RAG centrada en Godot 4
  - Recopilar proyectos de Godot en GitHub y combinar, por repositorio, README, estructura del proyecto y archivos GDScript
  - Filtrado inicial usando la configuración `project.godot` y diferencias sintácticas entre Godot 3/4
  - Usar el chatbot RAG para determinar versión Godot, uso de APIs obsoletas y adecuación a Godot 4
  - Generar pares instrucción/respuesta a partir de los datos filtrados como Godot 4
  - Entrenar el modelo de codificación de Godot 4 con datos SFT y DPO/Preference
- Retrospectiva
  - En los últimos 10 días, el deseo de dejar solo resultados terminados me impidió registrar el proceso
  - Sin embargo, los experimentos fallidos, los bloqueos y los cambios de criterio intermedios son los registros que realmente guían la siguiente fase
  - En adelante, priorizaré documentar el flujo de intentos y decisiones en lugar de buscar la perfección del resultado final
- Retrospectiva de desarrollo: [docs/retrospectives/2026-06-12.md](docs/es/retrospectives/2026-06-12.md)

### 2 de junio de 2026

- Decidimos probar nuevamente el modelo asistente de trabajo de Godot [`bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit`](https://huggingface.co/bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit)
  - Sin embargo, como ese modelo tiene poca capacidad de interpretación de imágenes, lo organizaremos para que Codex actúe como asistente que verifica y analiza directamente los activos visuales.
  - Codex guardará en [assets/ASSET_LABELS.md](assets/ASSET_LABELS.md) la ruta del activo, su tamaño en píxeles, uso, duplicación y advertencias, todo en inglés.
  - Planeamos que Qwen, al seleccionar un activo en el código de Godot, consulte la descripción documentada del activo en lugar de abrir directamente el PNG.
- Desde Qwen, mediante `web-search-mcp`, investigamos candidatos de Reddit MCP y añadimos [`karanb192/reddit-mcp-buddy`](https://github.com/karanb192/reddit-mcp-buddy)
  - Experimentaremos conectar el flujo de búsqueda/investigación de Reddit como MCP para encontrar más fácilmente casos de la comunidad o material de solución de problemas relacionados con Godot.
- Revisamos el proyecto de referencia [`noonghunna/club-3090`](https://github.com/noonghunna/club-3090) para ejecutar el modelo localmente
  - Evaluaremos si puede servir como guía para simplificar la configuración de ejecución del modelo en GPU/local server.
- Como posible candidato para fine‑tuning/entrenamiento, revisamos [`hiyouga/LLaMA-Factory`](https://github.com/hiyouga/LLaMA-Factory)
  - En el futuro, si necesitamos adaptar o afinar el modelo con patrones de trabajo o casos de falla de Godot, lo probaremos.
- `qwen2.5-coder` mostró respuestas diferentes según se ejecutara con vLLM o con llama.cpp
  - En llama.cpp, la llamada a herramientas de Qwen Code no se enlazó correctamente, produciendo textos como `<function=glob>`.
  - En vLLM la posibilidad de llamadas a herramientas es mayor, pero en nuestras pruebas actuales ninguno de los dos condujo a correcciones de código estables.
  - La combinación actual de modelo/servicio carece de la capacidad de comprender el contexto completo del proyecto y corregirlo, pero lo veremos como un reto de fine‑tuning y alineación de entorno en lugar de abandonarlo.
  - El objetivo es convertir a Qwen en un agente de codificación que no solo asista, sino que realice modificaciones de código reales.
- Investigaremos más sobre AlphaEvolve, mencionado por el coach, y decidiremos si incorporarlo al flujo de experimentación/optimización del proyecto.
- Reflexión de desarrollo: [docs/retrospectives/2026-06-02.md](docs/es/retrospectives/2026-06-02.md)

### 1 de junio de 2026

- Ejecutamos el proyecto Godot y verificamos el resultado de la generación del mapa
  - El trabajo práctico del día consistió en lanzar Godot y observar el estado del mapa.
  - El modelo no pudo interpretar de forma fiable las imágenes ni los resultados en pantalla, dificultando la evaluación de mejoras del mapa.
- Personalizamos el MCP de búsqueda web en nuestro repositorio privado
  - Ajustamos `web-search-mcp` para que coincidiera con el flujo de búsqueda y la salida deseada.
  - En herramientas distintas a Qwen Code, la usabilidad del MCP de búsqueda web resultó inferior a lo esperado, generando frustración.
- Pruebas comparativas entre Qwen Code, Codex y OpenCode
  - Qwen Code repite respuestas y reintenta planes con frecuencia.
  - Codex y OpenCode muestran limitaciones al comprender el contexto de Godot y al interpretar imágenes.
  - Algunas herramientas fallan al elaborar un plan, y los sub‑agentes de investigación consultan el sistema de archivos de forma inesperada, rompiendo el flujo.
- Experimentos con modelo especializado en Godot
  - Probamos el modelo de Hugging Face `bekoozkan/godot-gemma-4-e4b-it-GGUF` en RunPod.
  - Referencia: https://huggingface.co/bekoozkan/godot-gemma-4-e4b-it-GGUF
  - Varios modelos tienden a proponer patrones de código de versiones anteriores de Godot, por lo que probamos un modelo especializado.
  - Sin embargo, ese modelo especializado tiene pocos parámetros y comprensión contextual limitada, por lo que no resultó tan estable como esperábamos.
- Reflexión sobre el uso de herramientas de IA
  - Qwen Code parece que, sin un ajuste fino basado en la documentación, cualquier modelo seguirá presentando problemas repetitivos.
  - El trabajo en Godot es difícil de considerar completado sin validar la ejecución visual.
  - Sentí que este campo no encaja bien con mis habilidades.
  - Decidí que a partir de mañana recopilaré los patrones de trabajo de Godot que necesito y probaré fine‑tuning.
- Reflexión de desarrollo: [docs/retrospectives/2026-06-01.md](docs/es/retrospectives/2026-06-01.md)
- Acta de reunión: [docs/meetings/2026-06-01.md](docs/es/meetings/2026-06-01.md)

</details>

<details>
<summary>mayo de 2026</summary>

### 29 de mayo de 2026

- Organización del entorno de automatización de Qwen Code
  - Sincronizamos los flujos de trabajo `.github` y la ruta de configuración `.qwen` del repositorio original `qwen-code` en la rama `test/ci-verify`.
  - Como el directorio `.qwen` está ignorado, lo incluimos forzadamente con `git add -f .qwen`.
  - Verificamos la configuración de GitHub Actions para revisiones de PR, triage de issues y bots de seguimiento de Qwen.
  - Ajustamos el guardia de repositorio exclusivo `QwenLM/qwen-code` en el workflow de automatización de Qwen según el repositorio actual.
- Resumen de la integración de la API de Qwen auto‑alojada en RunPod
  - Según los Secrets de GitHub Actions, se requieren `OPENAI_API_KEY`, `OPENAI_BASE_URL` y `OPENAI_MODEL`.
  - `QWEN_CODE_BOT_TOKEN` y `CI_BOT_PAT` son para GitHub PAT, no para la clave de la API del modelo.
- Limpieza de CI
  - Eliminamos el chequeo SDK Python y el workflow de E2E Tests que asumen la estructura original de Qwen Code.
  - Nuestro proyecto no contiene `packages/sdk-python`, `npm run build`, `npm run bundle` ni `test:e2e`, por lo que mantener el CI original provocaría fallos.
  - Simplificamos `Idea World CI` a `npm ci` + `npm run lint` adaptado al repositorio actual.
  - En el PR #3, tras pasar la última revisión de lint y ejecutar manualmente la revisión de PR de Qwen, completamos el squash merge.
- Investigación del MCP de búsqueda web
  - Revisamos `web-search-mcp`, que ofrece búsquedas en `bing`, `brave` y `duckduckgo`.
  - Referencia: https://github.com/mrkrsl/web-search-mcp
  - Planeamos forkearlo y personalizar el formato de resultados y el flujo de Qwen Code más adelante.
- Problemas detectados al usar el modelo Qwen 3.6
  - Interpretamos erróneamente la necesidad de copiar algunos archivos `.qwen` como si fuera una sincronización completa del flujo `.github`.
  - Confirmamos que las tareas de sincronización de directorios simples requieren primero validar las diferencias entre origen y destino.
  - La capacidad de encontrar resultados de búsqueda mejoró, pero aún necesita verificación adicional para interpretar esos resultados dentro del contexto de trabajo de código.
- A partir de las 14:00, una interrupción de internet desconectó el servidor Qwen de RunPod, deteniendo la verificación automática adicional.
- Reflexión de desarrollo: [docs/retrospectives/2026-05-29.md](docs/es/retrospectives/2026-05-29.md)

### 28 de mayo de 2026

- Creación del proyecto
- Organización del concepto del juego de agricultura
- Recolección y descarga de assets del juego (132 PNG)
  - Clonar repositorios de GitHub: GuardianofNature, FarmLands, Sproutville, OldTownFarm, claude-farmer
  - Fuente: Sprout Lands (Cup Nooble, CC0), SpriteCook (CC0), Kenney (CC0), CraftPix (Licencia gratuita)
  - Clasificación de assets: characters (26), tiles (19), objects (36), ui (31)
  - Todos disponibles para uso comercial
- Configuración del pipeline CI/CD: GitHub Actions + reviewdog + ESLint + actionlint
  - Migración de ESLint v9 a configuración plana (`.eslintrc.json` → `eslint.config.js`)
  - Corrección del bug `fail_level` de reviewdog (`errors` → `error`)
  - Revisión de PR con CodeRabbit AI — todas las verificaciones aprobadas (5/5 ✅)
  - Integración con CodeFactor completada — puntuación de código (A~F) evaluada automáticamente
- Integración de herramientas de IA: CodeRabbit + Qwen Code (autoalojado en RunPod)
- LLM: desarrollo con Qwen 3.6 35B (RunPod)
- Reflexión del desarrollo: [docs/retrospectives/2026-05-28.md](docs/es/retrospectives/2026-05-28.md)

</details>

## Estructura de assets
```
assets/
├── characters/    - personajes, sprites de animales
├── tiles/         - conjunto de tiles (suelo, agua, edificios, entorno)
├── objects/       - muebles, cultivos, árboles, herramientas
├── ui/            - botones, cuadros de diálogo, íconos, cursor del ratón
├── music/         - BGM (pendiente)
└── sfx/           - efectos de sonido (pendiente)
```
## Preparación de datos RAG de la documentación oficial de Godot

Se construyó un conjunto de datos RAG basado en la documentación oficial para el detector de Godot 3/4 y futuros modelos de codificación de Godot basados en Qwen. El objetivo es que el LLM no decida las etiquetas de forma arbitraria, sino que genere candidatos de etiqueta basándose en fragmentos de evidencia y reglas del sistema extraídos de la documentación oficial, dejando al LLM solo la tarea de ayudar con explicaciones, correcciones de código y generación de datos de entrenamiento.

Los documentos relacionados se recopilan en la siguiente ubicación.

- [docs/README.md](docs/es/README.md): índice del directorio de documentos
- `docs/research-notes/`: notas de diseño y estructura de generación de datos
- `docs/roadmaps/`: hoja de ruta completa del desarrollo
- `docs/retrospectives/`: retrospectivas por fecha
- `work/godot_rag/`: actualmente vacío. Los resultados de chunking/post‑procesamiento RAG se han eliminado
- `outputs/godot_docs_full/`: resultados del rastreo de la documentación oficial de Godot

Retrospectivas relacionadas:

- [docs/retrospectives/2026-06-17-godot-rag-judge.md](docs/es/retrospectives/2026-06-17-godot-rag-judge.md)
- [docs/retrospectives/2026-06-18-godot-rag-reset.md](docs/es/retrospectives/2026-06-18-godot-rag-reset.md)

### Datos de origen

La documentación original que se usará para RAG se encuentra en la siguiente ruta.
```text
outputs/godot_docs_full/pages
```
`outputs/godot_docs_stable` es una carpeta de recuperación intermedia y no se utiliza como datos de referencia RAG.

Verificación final de la recopilación:
```text
Official search index target pages: 1568
Collected markdown pages: 1570
Missing pages: 0
Failed fetches: 0
```
La razón por la que hay dos más es porque se recopilaron también los alias de codificación URL de `@GDScript` y `@GlobalScope` de forma conjunta.

### Estado de fragmentación

Los entregables de RAG de fragmentación/post‑procesamiento/catálogo creados el 17 de junio fueron eliminados de la línea base el 18 de junio.

Alcance eliminado:
```text
v1 docs_chunks.jsonl  
v2 docs_chunks_v2.jsonl  
v3/v3.1 catalog/index/mapping resultados  
Agrupación/post‑procesamiento/validación borrador de script  
Borrador inicial chat/index
```
Razón de eliminación:
```text
Se realizó el chunking sin haber analizado suficientemente la estructura del documento oficial original.  
Al delegar el chunking y el post‑procesamiento al LLM, el juicio intermedio se volvió opaco.  
Al considerar algunas API como MVP centrales o codificarlas de forma rígida, el objetivo de RAG basado en documentos completos se vio comprometido.  
Como resultado, se volvió difícil verificar por separado la calidad de los chunks, los metadatos y la confiabilidad del catálogo.
```
La siguiente tarea no es crear un nuevo fragmento de inmediato, sino analizar primero la estructura real del documento original en `outputs/godot_docs_full/pages`.
