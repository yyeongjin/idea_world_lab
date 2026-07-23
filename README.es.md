<!-- multilingual-docs: source=README.md lang=es hash=ba164f2e360bf7dc143866d83e4bcf3cd9963ed5df04b606215da23c98aa875c -->

# Idea World Lab

[한국어](README.md) | [English](README.en.md) | [日本語](README.ja.md) | [中文](README.zh.md) | [Português (BR)](README.pt-BR.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Русский](README.ru.md)

> Un laboratorio personal que experimenta y registra con Godot, recopilación de datos y creación de herramientas para crear `idea_world`.

## Dirección del repositorio

Al principio comenzó como un repositorio para crear juegos. Quería implementar en un juego escenas que había querido probar en la vida real, como una simulación de agricultura urbana.

Ahora el proceso se ha ampliado a comprender mejor Godot, y a crear herramientas que expliquen, reparen y transformen código de Godot. Finalmente, con esa experiencia y esas herramientas, quiero crear también el `idea_world` que deseo.

Por eso este repositorio se parece más a un `idea_world_lab`. No es solo un lugar donde dejar fluir ideas, sino un espacio de trabajo donde se registran experimentos, retrospectivas, arquitectura, recolección de datos, preparación de entrenamiento de modelos y direcciones de desarrollo de juegos necesarios para crear `idea_world`.

No es un repositorio que pretenda verse como un producto terminado. Incluye experimentos fallidos y decisiones vacilantes, dejando constancia de cómo pensé y corregí las cosas.

## Naturaleza del proyecto

Este proyecto no quiere quedar solo como un ejemplo RAG que copia la documentación de Godot. Recopila material basado en la documentación oficial, conserva el texto original, separa funciones de tabla, empareja fuentes, añade validadores y registra el flujo de producción verificando fallos con depuradores.

La documentación oficial de Godot y los recursos externos dentro del repositorio siguen sus licencias originales y se notifican por separado. Las retrospectivas, diagramas, capturas de pantalla, flujos de validación, orden de explicaciones y registros de diseño de herramientas son trabajos creados directamente por mí.

Este proyecto no busca monopolizar el concepto abstracto de RAG. Se aprende y comparte dentro del ecosistema de código abierto, pero se deja claro el origen y contexto de los fallos y flujos de diseño que he experimentado.

Las licencias y fuentes externas se organizan en [LICENSE](LICENSE) y [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Juego que originalmente quería crear

El juego que imaginé al principio era una simulación de agricultura urbana. Quería recrear la tranquilidad que sentí en Stardew Valley, la sensación de vivir calmadamente en una granja, y una vida que en la realidad es difícil de experimentar, dentro de un juego.

Ahora, en lugar de centrarme en la creación del juego en sí, estoy desarrollando primero modelos y herramientas de Godot que me ayuden a crear ese juego mejor. No es que la dirección se haya perdido, sino que se ha ampliado a trabajos de base para el desarrollo del juego.

## Intereses actuales

- Recolección de la documentación oficial de Godot y conversión a JSONL
- Organización de fundamentos para la migración de Godot 3 a Godot 4
- Diseño de conjuntos de datos para explicación/transformación de código Godot
- Experimentos con flujos de llamada de Retriever, Validator y LLM
- Creación de herramientas y modelos que puedan volver a conectarse con la producción de juegos en el futuro

## Desarrollo/Flujo de automatización

- **LLM**: Experimento basado en Qwen 3.6 35B. Verificando flujos de clasificación de documentación de Godot, explicación de código y generación de datos de migración.
- **Revisión de PR con IA**: Además de la aplicación GitHub CodeRabbit, se está probando un flujo que toma el workflow de qwen-code y lo personaliza a mi gusto para dejar comentarios en los PR.
- **API de revisión de PR con IA**: Se detuvo inicialmente por problemas de costo, pero se reintentó cambiando a la ruta que usa openai/gpt-oss-120b:free en el nivel gratuito de OpenRouter.
- **CI estático**: GitHub Actions + ESLint
- **Puntuación de código**: Evaluación automática CodeFactor de la A~F
- **Recursos**: Revisión de recursos gratuitos/CC0 como Sprout Lands, FarmLands, SpriteCook, Kenney, etc.

## Diario de desarrollo

<details open>
<summary>Julio de 2026</summary>

### 23 de julio de 2026

- Cambié la página raíz del dominio a una página fija que muestra la introducción del README, para que el archivo de archivo de fecha más reciente no aparezca como la página principal del sitio en los resultados de búsqueda.
- Organicé los datos estructurados del nombre del sitio, canonical, hreflang por idioma y el favicon en la raíz del dominio, mejorando la claridad del origen y la identidad del sitio en los resultados de búsqueda.
- Excluí el archivo de archivo de fecha del índice de búsqueda y del sitemap, y configuré para que los artículos individuales generen automáticamente metadatos de búsqueda a partir del título, la categoría y el resumen del contenido leídos en el documento.
- Añadí un script de auditoría de metadatos de búsqueda que inspecciona todos los artículos individuales y el sitemap en los 9 idiomas, sin registrar manualmente la ruta del documento.
- Separé la implementación de producción en Vercel del trabajo de traducción auto‑alojado en Mac y la configuré para que se ejecute en GitHub‑hosted Actions.
- Configuré `main` (solo código) para desplegarse inmediatamente, y cuando cambien el README o la documentación, la tubería de traducción multilingüe construirá y desplegará automáticamente la última versión de `main` después de completarse.
- Verifiqué nuevamente el SHA‑256 de los 1 570 archivos Markdown originales y de la base de datos SQLite, comparando tres tablas y el recuento de filas FTS5, y probé la búsqueda JSONL real mediante consultas generadas automáticamente a partir del contenido de los registros.
- Los 60 fragmentos de `docs_chunks`, 60 de `api_mapping` y 2 de `label_prototypes` se volvieron a buscar y ocuparon el puesto 1 en BM25; el único `api_mapping` con SHA‑256 declarado incorrectamente se excluyó de los candidatos de búsqueda.
- Tomé el proyecto `2d/hexagonal_map` del commit `cae8dc567a56d3e7936f171bcb85f0ccb9634ad0` del repositorio `godotengine/godot-demo-projects` bajo licencia MIT, y dividí los 6 archivos reales en 134 fragmentos para probar la búsqueda SQLite JSONL en la GUI del Source Flow Debugger.
- Verifiqué que los fragmentos de configuración del proyecto `Manually editing project.godot`, los fragmentos de movimiento 2D y `CharacterBody2D`, y los fragmentos de escena `TileMapLayer` aparecieran en los resultados superiores.
- Mejoré la tabla estructural para que solo devuelva registros que coincidan directamente con el fragmento original mediante `source_api`, `target_api` o una referencia de prototipo, excluyendo patrones negativos o palabras comunes desglosadas.
- El endpoint de Qwen está temporalmente suspendido, por lo que en esta ejecución solo se inspeccionaron los resultados de búsqueda SQLite; la re‑evaluación de la versión de Qwen se realizará después de reactivar el endpoint.
- Actualmente `record_embeddings` tiene 0 registros, así que se verificó la búsqueda lexical/BM25 en SQLite; la estrategia completa F E2E que conecta embedding, reranker y el validador Qwen deberá comprobarse después de generar el índice real.
- Retrospectiva: [docs/retrospectives/2026-07-23.md](docs/es/retrospectives/2026-07-23.md)

### 21 de julio de 2026

- Con el Conversor Markdown → JSONL se avanzó la recolección de documentos oficiales JSONL de 1 550 a 1 422
- Se ejecutó del número 46 al 50 del `Qwen Validation Debugger`, verificando el código generado, la inspección del motor Godot 3/4 y los resultados de validación JSONL
- En el registro de depuración del número 50 se completó el código común y la validación JSONL; la carga dinámica del recurso de escena número 48 generó una ruta de recurso fija inexistente, por lo que la inspección del motor siguió rechazándola
- Al reintentar, se transmitió el diagnóstico del motor anterior y se mejoró el depurador para usar una semilla estable diferente en cada ronda de generación, sin registrar manualmente la sintaxis o respuestas por ítem
- Se cargó el JSONL actual del recolector 8501 en `outputs/godot-rag-sqlite/godot-rag.sqlite3` y se compararon los 1 570 URL, dominios y SHA‑256 de origen de `pages.zip` con sus registros de procedencia
- En SQLite se configuraron `docs_chunks`, `api_mapping`, `label_prototypes`, la procedencia del texto original y el índice de búsqueda FTS5, permitiendo crear instantáneas con el mismo constructor antes de que finalice la recolección completa
- Tras comparar los volcados de SQLite y la base vectorial con el formato para subir el JSONL a Git, se optó por SQLite que conserva los registros originales y su procedencia, y permite regenerar y compartir sin servidor adicional
- Inicialmente SQLite solo se añadió como artefacto de salida en Git, mientras que la estrategia F del Source Flow Debugger seguía apuntando a PostgreSQL, lo que generó inconsistencias al tener que reflejar el mismo JSONL por separado en SQLite y PostgreSQL
- Para eliminar la gestión doble, se unificó la estrategia F en un único SQLite comprometido, removiendo la configuración de conexión y la ruta de migración de PostgreSQL
- Los candidatos BM25 se leen desde SQLite FTS5 y se calculan en Node con Okapi BM25; los embeddings se almacenan en `record_embeddings` del mismo SQLite junto con modelo, dimensión, SHA‑256 del contenido del registro y vector Float32, reindexando solo los registros modificados
- El Source Flow Debugger ahora verifica directamente la revisión, el número de registros y de embeddings del SQLite comprometido sin URL de base de datos externa, y los vectores almacenados se buscan en Node mediante similitud coseno
- Los volcados de la base vectorial dependen del modelo de embedding, la dimensión y la implementación del índice, por lo que no se tratan como datos de referencia independientes; si se necesita, se generan como índices derivados nuevamente en el mismo SQLite

### 18 de julio de 2026

- Con el Conversor Markdown → JSONL se avanzó la recolección de documentos oficiales JSONL de 1 550 a 1 383
- Se configuró la estrategia F en Source Flow Debugger que conecta `BM25 + embedding + reranker + Qwen direct-evidence validator`
- Se añadieron la migración del esquema de búsqueda en PostgreSQL y el script de indexado de embeddings, permitiendo revisar los candidatos de búsqueda y los resultados del reranker en el depurador
- Se realizaron pruebas E2E de datos sintéticos del `Qwen Validation Debugger` del número 36 al 45
- Los candidatos de código común deben pasar todas las inspecciones del motor Godot 3/4 para mantenerse comunes; de lo contrario, se separan por versión
- Se inspeccionan directamente el código generado y los JSONL `docs_chunks`, `api_mapping`, `label_prototypes` en cada fragmento, verificando que los resultados esperados de la validación cruzada de Godot 3/4 coincidan con las respuestas reales
- Los JSONL irrelevantes se generan en los ítems de prueba con la menor superposición de tokens de título, y se mejoró la inspección estructural para rechazar comentarios explicativos y símbolos de evidencia que no aparecen en el código
- Aunque la documentación de la API incluya descripciones de argumentos, la inspección se basa en los identificadores y la estructura de llamadas del código objetivo
- En lugar de registrar manualmente la sintaxis o respuestas por ítem en el prompt, se usan solo las estructuras observadas en el código generado y el JSONL como criterios de inspección
- Retrospectiva: [docs/retrospectives/2026-07-18.md](docs/es/retrospectives/2026-07-18.md)

### 17 de julio de 2026

- Con el Conversor Markdown → JSONL se avanzó la recolección de documentos oficiales JSONL hasta 1 328
- Se generó el favicon
- Se mejoró el algoritmo SEO
- Retrospectiva: [docs/retrospectives/2026-07-17.md](docs/es/retrospectives/2026-07-17.md)

### 15 de julio de 2026

- Hoy trabajé en el autobús que subía a Seúl.
- Basándome en el documento de análisis de código `Qwen Validation Debugger` escrito el 13 de julio, revisé desde el principio la clasificación, generación de código sintético, generación de JSONL y el flujo de validación.
- Al analizar, identifiqué los siguientes problemas:
  - La explicación de la fase de clasificación `common`/`separate` se trasladó directamente a la entrada de generación de código, lo que permitió que una sintaxis de versión incorrecta se mezclara como base factual en la siguiente fase de generación.
  - No se verificó si el código sintético generado se analizaba correctamente en el motor Godot, de modo que la sintaxis exclusiva de Godot 4 podía aparecer en código de Godot 3 y aun así pasar a la siguiente etapa.
  - Resultó difícil garantizar que el código generado por versión de forma independiente mantuviera la misma funcionalidad, flujo de entrada, objetivo y resultados.
  - No se restringieron suficientemente los tipos de campo y la estructura anidada de la respuesta JSONL, lo que permitió la generación de formas diferentes al esquema existente.
  - Al generar JSONL negativo, el código actual podía incluirse, lo que provocaba que el modelo reutilizara directamente la evidencia del código actual.
  - Cuando los slots tenían versiones diferentes o no había evidencia directa previa, se dejaba la decisión al modelo, lo que podía producir un `sí` incorrecto.
  - Falta de limitaciones de reintento estructurado y de respuesta estructurada para distinguir HTTP 429, 502, 503, 504, cierres de conexión y tiempos de espera.
- Decidí que, en lugar de solucionar solo con ajustes parciales de los prompts, era necesario replantear el flujo desde la base; redacté un nuevo documento que define el orden de entrada, generación, inspección, esquema y juicio para los datos sintéticos E2E.
- Reorganicé el objetivo del `Qwen Validation Debugger` para confirmar el E2E con datos sintéticos antes de crear el Retriever y el validador reales.
- Separé la descripción del modelo de clasificación de la entrada de generación de código sintético para que no se mezcle con la generación de código Godot 3/4.
- Mejoré el proceso para que el código sintético generado no se deje solo al juicio automático de Qwen, sino que se inspeccione inmediatamente con `--check-only --script` del motor Godot 3/4.
- Para JSONL negativo, ahora se seleccionan dinámicamente otros ítems de prueba para evitar copiar el código actual, y después de generar se verifica si la evidencia directa del código actual se superpone.
- Con el esquema JSONL existente, se inspeccionan los campos obligatorios, tipos, enum y la presencia de campos adicionales; los juicios que pueden determinarse solo con la versión y la evidencia textual directa se procesan antes de llamar al modelo.
- Diseño y registro de pruebas: [docs/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md](docs/es/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md)
- Conecté el dominio `ideaworldlab.com` comprado en Cloudflare al proyecto Vercel y completé la verificación DNS y la emisión del certificado HTTPS.
- Configuré la base SEO/GEO para que las páginas analizadas desde README y docs se reflejen automáticamente en canonical, hreflang, sitemap, robots, Open Graph y JSON‑LD, sin necesidad de registrar cada documento individualmente.
- Registré un sitemap dinámico que incluye coreano, inglés, japonés, chino, portugués (Brasil), español, francés, alemán, ruso y `x-default` en Google Search Console, confirmando que 1 074 páginas de `ideaworldlab.com` fueron reconocidas correctamente.
- Registrado en Google, Bing, Naver y Yandex.
- Baidu requiere número de teléfono y datos regionales de China para registrar sitios, por lo que quedó excluido de este registro de motores de búsqueda.
- Retrospectiva: [docs/retrospectives/2026-07-15.md](docs/es/retrospectives/2026-07-15.md)

### 13 de julio de 2026

- Con el Markdown → JSONL Converter, aumenté la recolección de documentos oficiales en JSONL de 1 260 a 1 281.
- Continué el registro con `Qwen Validation Debugger` del número 33 al 35.
- El registro en motores de búsqueda, la corrección del programa de depuración, el cansancio y la insatisfacción con el diseño del sitio web se combinaron, provocando un fuerte burnout y la necesidad de cambiar el espacio y el método de trabajo.
- Para distinguir si el problema del `Qwen Validation Debugger` era del prompt, del código o de la generación, redacté un documento de análisis de estructura de código: [docs/observations/2026-07-13-qwen-validation-debugger-code-analysis.md](docs/es/observations/2026-07-13-qwen-validation-debugger-code-analysis.md)
- Hoy solo organicé el `Qwen Validation Debugger`.
- Retrospectiva: [docs/retrospectives/2026-07-13.md](docs/es/retrospectives/2026-07-13.md)

### 12 de julio de 2026

- Desplegué la aplicación de diario de desarrollo multilingüe en Vercel en producción.
- Enlace de despliegue: [https://ideaworldlab.com](https://ideaworldlab.com)
- Comenzó con el dominio predeterminado de Vercel y luego se sustituyó por el enlace oficial con dominio personalizado.
- Con el Markdown → JSONL Converter, aumenté la recolección de documentos oficiales en JSONL de 1 230 a 1 260.
- El 11 introduje una canalización de traducción automática.
- Retrospectiva: [docs/retrospectives/2026-07-12.md](docs/es/retrospectives/2026-07-12.md)

### 10 de julio de 2026

- Se avanzó la recolección de documentos oficiales JSONL con el convertidor Markdown → JSONL, pasando de 1180 a 1230 archivos.
- Se confirmó que la canalización de traducción multilingüe se retrasa más de lo esperado y que la estabilización podría tomar bastante tiempo.
- Se probó la canalización de sincronización de documentos multilingües en un repositorio privado, y los criterios establecidos fueron los siguientes.

Criterios de estructura de documentos:

- El documento en coreano se toma como documento base.
- Los documentos multilingües se ubican en la forma `docs/<lang>/...`.
- Las rutas que estaban directamente bajo `docs/` se consideran documentos base en coreano y se trasladan a `docs/ko/...`.
- Los códigos de idioma deben ser códigos estándar como `ja`, `zh`, `pt-BR`, no códigos arbitrarios como `jp` o `ch`.
- El `README.md` raíz se mantiene como documento raíz.
- Las traducciones del README también se tratan como raíz.
- Evitar que la modificación de `README.md` se propague incorrectamente como una modificación de archivos dentro de `docs/`.
- Evitar que carpetas de idioma existentes como `docs/en`, `docs/ja` se aniden como `docs/ko/en`.
- En pruebas con archivos comprimidos, solo se extraen y aplican `README` y `docs`.

Criterios de enlaces y rutas:

- Los enlaces internos del README y de `docs` se cambian según el idioma de destino. Por ejemplo, el enlace `docs/ko/...` del README coreano se convierte en `docs/en/...` en el README inglés.
- Las rutas relativas entre documentos dentro de `docs` también se ajustan al idioma de destino.
- Mantener intactas las rutas de imágenes, enlaces a subdirectorios y rutas relativas durante la traducción/sincronización.
- Los enlaces de idioma en el README deben presentarse de forma que el usuario perciba que está navegando o cambiando al documento del idioma correspondiente.

Criterios de sincronización automática:

- Cuando se agrega un archivo en `docs/ko`, se crea el archivo correspondiente en los demás idiomas.
- Cuando se elimina un archivo en `docs/ko`, se elimina el archivo correspondiente en los demás idiomas.
- Cuando se modifica un archivo específico en `docs/ko`, solo los archivos correspondientes en los demás idiomas se marcan para regeneración.
- No se traduce todo desde cero cada vez.
- Los idiomas/archivos que ya se tradujeron con éxito no se vuelven a traducir.
- No se eliminan los resultados exitosos aunque haya fallos.
- Solo se eliminan los archivos fallidos y, en la siguiente ejecución, se vuelven a generar únicamente esos archivos.
- Se omiten las carpetas de idioma que ya tienen un archivo de versión que indica que están correctas.
- Los archivos de versión deben ser simples, como `v1` o un número, en lugar de JSON/ hash complejos.

Criterios de procesamiento de traducción:

- La traducción se prueba con la API real.
- No se usa un manejo de éxito simulado.
- Se determina el tamaño de los fragmentos (chunks) según los límites oficiales de contexto/salida del modelo.
- Es más importante recortar la salida de traducción para que no supere `max_tokens` que el contexto de entrada.
- Se verifica cada fragmento inmediatamente después de traducirlo.
- Las áreas que fallan en la verificación inmediata se colocan en una cola.
- Sólo las áreas fallidas en la cola se vuelven a dividir aumentando la profundidad y se re‑traducen/re‑verifican.
- Se evita una arquitectura que solo verifica una vez al final después de combinar todos los fragmentos.

Criterios de verificación:

- Comprobar que no quede texto en coreano en el resultado de la traducción.
- Verificar que no se hayan eliminado espacios.
- Asegurarse de que la estructura Markdown se conserve.
- Confirmar que los fences de código, enlaces, imágenes y encabezados se mantengan.
- No juzgar solo por la longitud en idiomas que tienden a acortarse, como el chino.
- Leer el producto final y confirmar que no haya partes extrañas comparado con el original.

Criterios de registro de fallos:

- Diferenciar causas de fallos como `HTTP 429`, `504`, `RemoteDisconnected`, `finish_reason=length`, respuestas vacías, etc.
- Registrar en el log los encabezados de respuesta, cuerpo, tiempo de respuesta, nombre del modelo, tamaño de entrada y uso de tokens.
- Evitar que un solo fallo interrumpa toda la canalización o elimine los resultados.
- Si los fallos se repiten, analizar primero la causa.

Criterios de uso de la API de NVIDIA:

- La canalización de traducción se prueba con la API de NVIDIA.
- `gpt-oss-120b` permite un contexto de entrada de hasta 128 k, pero la política de NVIDIA limita la salida a aproximadamente 4096 tokens.
- Aunque se pueda proporcionar una gran entrada, la salida puede truncarse por el límite, por lo que el criterio real de fragmentación se basa en el límite de salida de 4096 tokens.
- Se intentan hasta 40 llamadas por minuto; si ocurren errores, se aplican políticas de espera/reintento.

Criterios de codificación rígida:

- Se utilizan reglas estructurales como `docs/<lang>`, marcadores, expresiones regulares de enlaces y análisis de fences de código.
- No se cambian ni eliminan palabras arbitrariamente.
- No se elimina `example.com` arbitrariamente.
- No se registra cada archivo de documento individualmente mediante su ruta.
- No se sustituyen forzadamente expresiones o palabras específicas.

Criterios operacionales:

- Se revisan tanto GitHub Actions como runners auto‑alojados en Mac.
- En Mac, el flujo incluye commit/push automático al finalizar.
- Se permite visualizar el progreso como en GitHub Actions.
- Los logs deben indicar qué idioma/archivo/fragmento está en proceso.
- Se registran claramente el nombre de la rama, URL de ejecución, causa del fallo y progreso actual.

Separado de la traducción, recientemente descubrí un documento interesante.

- Se revisó [Pollinations APIDOCS.md](https://github.com/pollinations/pollinations/blob/master/APIDOCS.md#text-generation-api)
- Con `curl` se puede obtener una respuesta de texto y generar imágenes sin necesidad de una clave API.
- Parece una buena forma de experimentar sin preocuparse por costos de API.
- Primero jugué con esto y, después de usarlo un poco más, pienso publicarlo más adelante.

- Se reorganizó la estructura de ranuras JSONL de separación de versiones del **Qwen Validation Debugger**:
  - `docs_chunks` se mantiene como evidencia de explicación de código, conservando ranuras separadas para código Godot 3 y Godot 4, sin importar la explicación.
  - En lugar de crear JSONL separados para `api_mapping` y `label_prototypes` de Godot 3 y Godot 4, se combinan ambos códigos en un solo JSONL que sirve como evidencia de conversión `3 → 4`.
  - El valor esperado de validación para el JSONL de conversión `3 → 4` es `Sí` para código Godot 3 y `No` para código Godot 4.
  - El valor esperado de validación para el JSONL de conversión irrelevante es `No` tanto para código Godot 3 como para Godot 4.
- Retrospectiva: [docs/retrospectives/2026-07-10.md](docs/es/retrospectives/2026-07-10.md)

### 8 de julio de 2026

- Con el Convertidor Markdown → JSONL realicé la recolección de conversiones de la documentación oficial, pasando de 1074 a 1180 documentos.
- En la madrugada trabajé con un compañero de SSAFY y conversamos sobre filosofía de IA, astronomía y varias hipótesis; sentí que mi perspectiva se expandió bastante.
- Conversé con el compañero de SSAFY sobre el tema “¿No será la IA igual que los humanos?” y reflexioné comparando el aprendizaje de la IA con el aprendizaje humano.
  - El proceso por el cual un bebé aprende el mundo a través de sentidos como la visión, audición y olfato me recordó al SFT, y la forma en que los padres corrigen al repetir las mismas palabras me hizo pensar en el DPO.
  - Imaginé que, si se creara una simulación de IA, podría incluir eventos de IA infantil, IA entrenada, eventos de descendencia/extinción/nacimiento, e incluso eventos naturales como la formación de la Tierra, evolución, meteoritos y terremotos.
  - Si todas las IA compartieran la misma filosofía y reglas de seguridad, podrían converger a un promedio o colapsar; por eso creo que es necesario un ecosistema de IA con filosofías y capacidades diferentes.
  - La disminución de la memoria o la demencia en la vejez pueden compararse con las alucinaciones de la IA, y la escritura de diarios, la lectura y la comprensión de contexto se sienten como un aprendizaje continuo y una corrección de memoria también para los humanos.
- Revisé brevemente los recursos de referencia que compartió el compañero de SSAFY:
  - [Docusaurus Playground](https://docusaurus.io/docs/playground): página para probar el sitio de documentación de Docusaurus directamente en el navegador.
  - Artículo de Meta Astryx de DesignCompass: artículo sobre el sistema de diseño basado en React + StyleX publicado por Meta. Me llamó la atención que el sistema de diseño está pensado para que los agentes de codificación de IA lo comprendan y lo usen fácilmente.
- A medida que el README crecía, concluí que la revisión de PR de Qwen podría no captar el contexto real del código porque estaba ocupada leyendo el cuerpo del README.
- Modifiqué el flujo de trabajo de revisión de PR de Qwen para excluir `README.md` de la entrada de revisión.
- Continué registrando hasta el ítem 32 con `Qwen Validation Debugger` después del ítem 23.
- Retrospectiva: [docs/retrospectives/2026-07-08.md](docs/es/retrospectives/2026-07-08.md)

### 7 de julio de 2026

- Mientras traducía ayer, se me ocurrió una idea: ¿qué tal si publico mis retrospectivas, registros de fallos y procesos de pensamiento en Vercel como sitios en 9 idiomas?
- Por ahora solo lo mantengo como una nota de idea; lo consideraré después de implementar el programa de traducción.
- Con el Convertidor Markdown → JSONL avancé la recolección de conversiones de la documentación oficial, pasando de 1040 a 1074 documentos.
- Con `Qwen Validation Debugger` continué solo hasta el ítem 23 después del ítem 22.
- Retrospectiva: [docs/retrospectives/2026-07-07.md](docs/es/retrospectives/2026-07-07.md)

### 6 de julio de 2026

- Decidimos crear un modelo de Godot y, basándonos en él, desarrollar juegos; por eso acordamos registrar las palabras clave diarias en [docs/story/README.md](docs/es/story/README.md).
- Con el Convertidor Markdown → JSONL avancé la recolección de conversiones de la documentación oficial, pasando de 950 a 1040 documentos.
- Con `Qwen Validation Debugger` continué registrando del ítem 11 al 22 después del ítem 10.
- Intenté ejecutar el sistema de traducción mediante un workflow de GitHub, pero problemas de límite y tiempos de procesamiento me obligaron a cambiar a ejecución local en mi MacBook. Sin embargo, al traducir por fragmentos a veces se obtienen respuestas vacías, por lo que la implementación está temporalmente retrasada.
- Retrospectiva: [docs/retrospectives/2026-07-06.md](docs/es/retrospectives/2026-07-06.md)

### 5 de julio de 2026

- Después de aplicar una licencia estricta el 4 de julio, no pude dormir bien y me sentí incómodo, así que ordené mis pensamientos.
- Creé `idea_world` como un repositorio de hobby, pero me pareció que la advertencia fuerte no coincidía con la naturaleza del repositorio.
- Aproveché la ocasión para reflexionar y escribir una retrospectiva.
- Con el Convertidor Markdown → JSONL avancé la recolección de conversiones de la documentación oficial, pasando de 850 a 950 documentos.
- Los modelos de endpoint gratuitos de NVIDIA suelen tener un límite de `max_tokens` alrededor de 4096, lo que descubrí al probar el pipeline de traducción.
- Retrospectiva: [docs/retrospectives/2026-07-05.md](docs/es/retrospectives/2026-07-05.md)

### 4 de julio de 2026

- Tengo un fuerte apego a mi trabajo, así que generé un archivo de licencia para proteger el código, la documentación y los datos del repositorio.
- La licencia raíz se aplica a mi trabajo original, mientras que la documentación de Godot y los assets externos conservan sus licencias originales; añadí una notificación separada en [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
- En ese momento temía que mi trabajo fuera reempaquetado bajo otro nombre, pero el 5 de julio decidí suavizar la redacción y enfocarme en la atribución y notificación.
- Próximamente realizaré una gran limpieza de documentos que incluya roadmap, retrospectivas, diarios de observación y registros de implementación.
- Basándome en el flujo de traducción de la documentación oficial de GitHub, coloqué provisionalmente enlaces multilingües del README en 9 idiomas:
  - Inglés, coreano, japonés, chino simplificado, portugués de Brasil, español, francés, alemán, ruso.
- El pipeline de traducción probado el 3 de julio funcionó razonablemente bien con 4 idiomas; para expandir a los 9 completos será necesario más testing.
- Retrospectiva: [docs/retrospectives/2026-07-04.md](docs/es/retrospectives/2026-07-04.md)

### 3 de julio de 2026

- Vi en Instagram Reels que NVIDIA ofrece APIs de modelo en `https://build.nvidia.com/models`.
  - Al día de hoy, el filtro **Free Endpoint** muestra 78 endpoints gratuitos.
  - Es necesario verificar el alcance real de la oferta gratuita, los límites de llamadas y las condiciones de uso por modelo.
  - Evaluaré cómo integrar esto en el flujo de procesamiento de documentación y datos de Godot.
- Dado que la cantidad de documentación acumulada es grande, planeo construir un sistema de traducción automática:
  - Primero debo diseñar un flujo que permita organizar la documentación oficial, retrospectivas y documentos de diseño en varios idiomas.
  - Ese flujo de traducción automática ya está siendo probado en un repositorio privado.
  - El pipeline de traducción usando la API de modelos gratuitos de NVIDIA funciona parcialmente con secretos de workflow de GitHub.
  - Cuando esté completamente estabilizado, lo implementaremos; la traducción y sincronización consumen bastante tiempo.
- Con el Convertidor Markdown → JSONL avancé la recolección de conversiones de la documentación oficial, pasando de 737 a 850 documentos.
- Con el `Qwen Validation Debugger` creado el 30 de junio, verifiqué 10 de los 50 ítems de prueba:
  - En el ítem 1 observé un caso donde se aceptaba como “sí” una alternativa de explicación de código en `docs_chunks` sin evidencia suficiente.
  - En los ítems 3, 4 y 7, la justificación de migración basada en Godot 3 también se marcaba como “sí” para código ya adaptado a Godot 4, lo que es problemático.
  - En el ítem 8, una alternativa de `docs_chunks` sobre un tema similar se aceptaba como “sí” aunque difiere del comportamiento real del código.
  - En lugar de bloquear ciertas cadenas, se está afinando el prompt de validación para que evalúe con mayor precisión la relación entre el código actual y las candidatas en JSONL.
- Retrospectiva: [docs/retrospectives/2026-07-03.md](docs/es/retrospectives/2026-07-03.md)

### 2 de julio de 2026

- No hay revisión separada
- Convertidor Markdown → JSONL: se incrementó la cantidad de documentos oficiales JSONL recopilados de 655 a 737
- Por el momento, planeo publicar solo breves registros diarios de recopilación de esta manera, en lugar de implementaciones extensas
- La recopilación se realiza únicamente cuando se activa RunPod

</details>

<details>
<summary>Junio de 2026</summary>

### 30 de junio de 2026

- Es temporada de la Copa del Mundo y, al ver los partidos, no pude dormir bien, por lo que no pude trabajar mucho.
- La conversión de Markdown a JSONL en `localhost:8501` está actualmente completada hasta aproximadamente 655 elementos.
- Hoy me concentré en crear y pulir una herramienta simple de depuración de pruebas de validación, en lugar de realizar una gran recopilación o entrenamiento.
- Definí la estrategia de la herramienta de depuración de pruebas de validación y desarrollé la herramienta web separada `Qwen Validation Debugger`.
  - La ruta de ejecución es `tools/qwen-validation-debugger`.
  - El comando para ejecutar localmente es `npm run validation-debug:debug`.
  - La dirección base es `http://127.0.0.1:8520/`.
- El 28 de junio probé crear manualmente fragmentos de código de Godot y JSONL con el chatbot Qwen y realicé la validación de “sí”/“no”.
  - Este método permitió confirmar su viabilidad, pero a medida que aumentan los ítems, la copia/pegado y la comparación de resultados se vuelven excesivas.
  - En particular, hay que probar las tres tablas `docs_chunks`, `api_mapping`, `label_prototypes`; si es sintaxis común se requieren 6 ranuras, y si se separa por versiones, 12 ranuras, lo que complica enormemente la gestión manual.
- La herramienta carga como muestra 50 ítems de prueba de Godot y, para cada ítem, hace que Qwen etiquete primero si es sintaxis común o si está separada entre Godot 3/4.
  - Si es sintaxis común, genera un solo código común.
  - Si hay diferencia de versión, genera tanto el código de Godot 3 como el de Godot 4.
  - Luego, crea automáticamente las ranuras JSONL por tabla.
- Confirmé nuevamente que no se pueden agrupar `docs_chunks`, `api_mapping` y `label_prototypes` bajo la misma etiqueta “sí/no”.
  - `docs_chunks` sirve como evidencia de explicación del código, por lo que si coincide directamente con el código, la respuesta es “sí”.
  - `api_mapping` y `label_prototypes` son evidencia de origen de migración; a menudo la respuesta correcta es “no” cuando el código ya se ha aplicado a Godot 4 o pertenece a sintaxis común.
  - Por eso, dividí los nombres de las ranuras en `Evidencia de explicación`, `Explicación irrelevante`, `Transformación necesaria`, `Ya aplicado`, `Común/Innecesario`, `Transformación irrelevante`.
- El cambio más significativo al crear la herramienta fue separar el `código base para generación de JSONL` del `código objetivo de validación`.

- Al principio, los JSONL creados con código de Godot 3 solo se verificaban con código de Godot 3, y los JSONL creados con código de Godot 4 solo se verificaban con código de Godot 4.
  - Pero en la práctica, también hay que confirmar que, al aplicar un JSONL basado en Godot 3 al código de Godot 4, el resultado sea **“No”**.
  - Por eso, se mejoró colocando botones separados de **“Verificación con código de Godot 3”** y **“Verificación con código de Godot 4”** para cada ranura, y guardando los resultados por separado.
- Después de crear la herramienta, la productividad del desarrollo cambió notablemente.
  - Antes, había que pedir a Qwen el código y el JSONL cada vez, volver a pegarlos en el prompt para verificar, y comparar mentalmente la respuesta esperada.
  - Ahora la selección de ítems, el etiquetado, la generación de código, la generación de JSONL, la verificación cruzada Godot 3/4 y la inspección del prompt/respuesta cruda se realizan en una sola pantalla.
  - Más que producir rápidamente en gran cantidad, lo más importante es que ya no se confunde cuál fue el criterio de generación y en qué código se verificó.
  - Al repetir 50 ítems de prueba, el estado que la persona debe recordar disminuye, lo que permite identificar patrones de falla más rápido.
- Con esta herramienta se puede observar directamente en la pantalla:
  - Qué prompt se envía, en qué orden se llama a la generación/verificación masiva de JSONL, y cómo se estructuran tanto el prompt de verificación como el prompt de solicitud.
  - La respuesta esperada se fija según el etiquetado y la naturaleza de la ranura, evitando confusiones entre los criterios **“Sí”**/**“No”**.
  - Los resultados aparecen inmediatamente por ranura, facilitando la identificación rápida de la combinación de código y JSONL que falló.
  - Incluso si una falla se debe al prompt, el prompt utilizado queda visible en pantalla, lo que simplifica su corrección posterior.
- Ya que la herramienta está bastante avanzada, planeamos reducir el ritmo, enfocándonos en refinar lentamente los criterios de verificación en lugar de forzar un aumento de volumen.
- Documento de registro: [Qwen Validation Debugger estrategia e implementación registro](docs/es/roadmaps/2026-06-30-validation-debug-strategy.md)
- Retrospectiva: [docs/retrospectives/2026-06-30.md](docs/es/retrospectives/2026-06-30.md)

### 28 de junio de 2026

- Hoy el objetivo es decidir qué flujo elegir entre varias alternativas de búsqueda/validación
  - Manteniendo `chunkText` como entrada tal cual, debemos determinar cómo combinar BM25, búsqueda de texto completo de PostgreSQL, embedding, reranker y el validador de evidencia directa de Qwen
  - Al principio no había un diseño definitivo; se había reunido material de pros y contras de cada método de búsqueda obtenido a través de ChatGPT y flujos de respuesta `sí`/`no` como referencia
  - Posteriormente, basándonos en simulaciones de cada alternativa y una tabla comparativa integral, se decidió adoptar prioritariamente la estrategia F
  - La estrategia F consiste en un modo de conexión de `BM25 + embedding + reranker + validador de evidencia directa de Qwen`
  - Es decir, se usa `chunkText` como entrada de búsqueda, se amplían los candidatos con BM25 y embedding, luego se reordenan con el reranker y, al final, Qwen verifica si el JSONL encontrado constituye una evidencia directa que coincida con el fragmento de código actual
  - La siguiente validación será una prueba con Qwen de 50 elementos por tabla (`docs_chunks`, `api_mapping`, `label_prototypes`)
  - En cada tabla se tomarán alrededor de 50 muestras, se dividirán en casos relevantes y no relevantes, y se observará cómo varían las respuestas `sí` y `no` según corresponda
  - Esta prueba no solo evalúa la calidad de la búsqueda, sino también si el validador de evidencia directa de Qwen acepta o descarta el JSONL como evidencia directa del fragmento de código
  - Al hacerlo manualmente, la cantidad de pruebas reales resulta mucho mayor de lo esperado
  - Se crearon 50 ítems de prueba para Godot, y cada ítem requiere revisar las tres tablas (`docs_chunks`, `api_mapping`, `label_prototypes`)
  - Si es una función/sintaxis común, se crea un fragmento de código Godot, datos esperados `sí`/`no` para `docs_chunks`, datos esperados `sí`/`no` para `api_mapping` y datos esperados `sí`/`no` para `label_prototypes`; luego se inserta el prompt + código de prueba + los 6 datos para observar cómo varía el patrón de respuesta
  - Si no es una función común, hay que crear códigos separados para Godot 3 y Godot 4, duplicando prácticamente el trabajo
  - Para resumir estos resultados más adelante con métricas de clasificación como F1‑score, será necesario registrar manualmente los resultados true/false de todos los casos
  - Por eso se consideró imposible terminar los 50 ítems en un solo día; el objetivo de hoy se redujo a `5` ítems
  - Después de completar los 5, en lugar de seguir aumentando la cantidad de pruebas, se cambiará el enfoque a analizar primero los patrones de respuesta `sí`/`no` obtenidos hasta ahora
  - En la práctica se avanzó con 5 de los 50 ítems
  - Aunque solo fueron 5, se observó que el flujo de respuestas difiere entre el JSONL generado con base en Godot 3 y el generado con base en Godot 4
  - En particular, en código con diferencias de versión, el JSONL de Godot 3 puede producir un `sí` al evaluar código de Godot 4 debido a cadenas comunes o evidencias de migración, y viceversa, el JSONL de Godot 4 puede dar resultados ambiguos al inspeccionar código de Godot 3 si se mezclan cadenas source/target
  - Por lo tanto, en pruebas futuras no solo se verificará si las 6 respuestas son `sí`/`no`, sino que primero se distinguirá si se trata de sintaxis común o diferencia de versión, y luego se registrará la respuesta cruda separando `versión de generación del JSONL` y `versión del código inspeccionado`
  - Este proceso implica no solo ajustar el prompt de validación, sino también modificar la estrategia de prompting y la de recolección de datos
  - En adelante, al crear JSONL se deberá separar claramente los criterios de recolección/generación para evitar mezclar sintaxis común, evidencias exclusivas de Godot 3, evidencias exclusivas de Godot 4 y evidencias de migración bidireccional
  - Mientras tanto, la conversión de la documentación oficial de Markdown a JSONL continúa; hasta hoy se han convertido aproximadamente 600 de los 1 570 documentos Markdown totales
  - Registro de pruebas: [Qwen Godot código JSONL coincidencia de evidencia lista de verificación](docs/es/observations/2026-06-28-qwen-godot-code-jsonl-test-checklist.md)
  - Referencia de esquema: [Esquema y uso del JSONL para pruebas de Qwen](docs/es/observations/2026-06-28-qwen-jsonl-schema-reference.md)
  - Nota de investigación: [Memo de alternativas de búsqueda Retriever ChatGPT](docs/es/observations/2026-06-28-retrieval-alternatives-chatgpt-note.md)
  - Documento de descomposición de ejemplo: [Documento de descomposición de alternativas de búsqueda Retriever](docs/es/observations/2026-06-28-retrieval-alternatives/README.md)
  - Documentación detallada por alternativa: [A full‑text actual](docs/es/observations/2026-06-28-retrieval-alternatives/02-option-a-current-full-text.md), [B solo BM25](docs/es/observations/2026-06-28-retrieval-alternatives/03-option-b-bm25-only.md), [C solo embedding](docs/es/observations/2026-06-28-retrieval-alternatives/04-option-c-embedding-only.md), [D BM25 + embedding](docs/es/observations/2026-06-28-retrieval-alternatives/05-option-d-bm25-embedding.md), [E perfil de consulta Qwen](docs/es/observations/2026-06-28-retrieval-alternatives/06-option-e-qwen-query-profile.md), [F reranker + validador](docs/es/observations/2026-06-28-retrieval-alternatives/07-option-f-reranker-validator.md)
  - Retrospectiva: [docs/retrospectives/2026-06-28.md](docs/es/retrospectives/2026-06-28.md)

### 27 de junio de 2026

- Al volver a leer el [docs/roadmaps/2026-06-26-source-to-ast-input-flow.md](docs/es/roadmaps/2026-06-26-source-to-ast-input-flow.md) escrito el día 26, consideré que la consistencia del documento era insuficiente
  - En lugar de añadir contenido nuevo, creo que se necesita un documento que, a 27 de junio, reorganice el mismo tema
  - Por eso creé el [docs/roadmaps/2026-06-27-source-to-ast-input-flow.md](docs/es/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- El documento del 27, redactado inicialmente, tenía muchas descripciones de objetos y estructuras, lo que dificultaba rastrear cómo fluía realmente la entrada
  - Luego, basándome en la retroalimentación del PR, redefiní la dirección del documento
  - Lo modifiqué para que, en la entrada expandida con `# <ruta relativa>`, se indique específicamente qué línea de qué archivo entra al AST Parser
  - Al estilo de E020‑E034 en `player.gd`, usando rangos de líneas reales, organicé el flujo que lleva parte del contenido al buscador Retriever y al juicio del LLM
  - La ruta del archivo es solo para rastreo; establecí que en la búsqueda Retriever solo se incluye el `chunkText` del fragmento de código/texto
- `docs_chunks`, `api_mapping` y `label_prototypes` se buscan de la misma manera sin trato especial, y el LLM verifica nuevamente los candidatos de búsqueda
- El objetivo del trabajo de hoy era fijar por escrito, antes de la implementación, cómo la entrada y salida se conectan en cada punto, evitando que la IA cambie rangos arbitrariamente o use descripciones abstractas
  - Hoja de ruta: [Flujo de rastreo de líneas desde la entrada de código hasta AST y Retriever](docs/es/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- Implementé la herramienta web **Source Flow Debugger** para validar el flujo descrito
  - Se ejecuta localmente en `http://127.0.0.1:8010/` y permite inspeccionar directamente la entrada del proyecto Godot
  - La entrada del proyecto expandida con `# <ruta relativa>` se divide nuevamente por archivos; los `.gd` se convierten en chunks de tipo AST y los `.godot` y `.tscn` en chunks directos
  - Con un pequeño proyecto Godot verifiqué que se descompone en `5 files`, `14 chunks`, `AST 9`, `Direct 5`
  - Archivos de documentación como [README.md](README.md) se excluyen del modo de análisis de origen, y la exclusión y su motivo permanecen visibles en pantalla
- Añadí una UI de depuración por chunk
  - Debajo de cada chunk coloqué botones de `docs_chunks búsqueda`, `api_mapping búsqueda`, `label_prototypes búsqueda` y `Validate JSONL`
  - En lugar de una casilla global, la búsqueda por tabla se realiza justo bajo el chunk correspondiente
  - La entrada al Retriever muestra solo `{ "chunkText": "..." }`, excluyendo ruta del archivo, número de línea y prompt
  - La validación con Qwen se limita a la fase `prompt + chunkText + retrieved JSONL`
- Corrigí problemas descubiertos al usar el depurador web
  - Eliminé la carga automática de código Godot de muestra al iniciar la página
  - Al volver a subir el mismo archivo/carpeta, el evento `change` del navegador se dispara nuevamente al vaciar el valor del input al hacer clic
  - Añadí `cache-control: no-store` a las respuestas de archivos estáticos para que no queden restos de JS anterior durante el desarrollo
  - En la ruta de búsqueda PostgreSQL, protegí la llamada `client.end()` para que la limpieza sea segura incluso si falla la creación/conexión del cliente
- Documenté los resultados de la implementación con capturas en un documento separado
  - Registro de implementación: [Registro de implementación del Source Flow Debugger](docs/es/roadmaps/2026-06-27-source-flow-debugger-implementation.md)
  - Captura: [Pantalla de análisis de Godot del Source Flow Debugger](docs/es/roadmaps/images/2026-06-27-source-flow-debugger-godot-analysis.png)
- Hasta ahora, la descomposición por chunks parece exitosa; el siguiente paso clave será definir cómo ejecutar la búsqueda en la base de datos
  - Necesitamos comprobar, usando solo `chunkText`, qué candidatos JSONL devuelven `docs_chunks`, `api_mapping` y `label_prototypes`
  - También debemos decidir, en la fase de validación Qwen, cómo determinar si el JSONL encontrado está relacionado con el chunk actual y cuándo descartarlo
- Antes de integrar la búsqueda en la base de datos, experimenté con GPT creando JSONL relacionados y no relacionados con chunks de Godot para probar prompts de coincidencia de evidencia
  - Al principio pregunté algo como “¿Este JSONL contiene contenido que corresponde al código fuente? Responde solo sí o no”, y tanto los JSONL relevantes como los irrelevantes respondían “sí”
  - Luego restringí la respuesta a “sí” solo cuando al menos uno de `source_api`, `source_pattern`, `match_terms`, `required_when_seen_in_code` o `before_code` coincidía exactamente con la cadena/API del CÓDIGO FUENTE
  - Evitamos que la similitud semántica amplia o el conocimiento previo del LLM sobre Godot influyan; solo se considera la evidencia textual presente en el JSONL. Los JSONL relevantes devuelven “sí”, los irrelevantes “no”
  - Este experimento mostró que, después de la búsqueda en la base de datos, la fase Qwen debe juzgar primero “¿El JSONL encontrado contiene una evidencia textual que coincida directamente con el chunk actual?” en lugar de una mera similitud de significado
  - Diario de observación: [Selección de repositorio de pruebas basada en el estado de recolección de JSONL](docs/es/observations/2026-06-27-jsonl-repository-selection-observation.md)
  - Diario de observación: [Prompt de coincidencia de evidencia de JSONL](docs/es/observations/2026-06-27-jsonl-evidence-matching-prompt-observation.md)
  - Retrospectiva: [docs/retrospectives/2026-06-27.md](docs/es/retrospectives/2026-06-27.md)
- Mañana crearé varios conjuntos de demo de chunks de Godot con JSONL relacionados y no relacionados, para probar repetidamente cómo Qwen genera “sí” o “no” basándose en la evidencia

### 26 de junio de 2026

- Basado en [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/es/roadmaps/2026-06-25-source-analysis-scoring-architecture.md), estructuré el flujo que lleva el prompt y el código fuente al AST Parser
  - El prompt no es objeto de análisis sintáctico del AST, sino que se separa para orientar la intención del Retriever/LLM
  - El AST Parser recibe código fuente, ruta del archivo, tipo de archivo y metadatos como el hash original
  - El Retriever debe buscar en la base de vectores usando API, símbolos, identificadores y la intención del prompt extraídos del fragmento de código, no la ruta del archivo
  - El documento redactado hoy necesita una revisión mañana. En particular, hay que verificar que los límites entre fragmentos de AST, chunks directos, consultas Retriever y metadatos de rastreo se mantengan consistentes en todo el texto
  - Hoja de ruta: [Flujo que lleva la entrada de código fuente al análisis AST](docs/es/roadmaps/2026-06-26-source-to-ast-input-flow.md)
  - Retrospectiva: [docs/retrospectives/2026-06-26.md](docs/es/retrospectives/2026-06-26.md)

### 25 de junio de 2026

- En el pipeline de análisis de código fuente de Godot se reorganizó el papel de `docs_chunks`, `api_mapping` y `label_prototypes`
  - `docs_chunks` se utiliza en el flujo de generación de descripciones de código. Se buscan fragmentos de la documentación oficial basándose en AST/fragmentos de código y prompts, se descarta la evidencia no relevante y se crea un JSONL de descripciones.
  - `api_mapping` es el objetivo que almacena cómo cambiaron los nombres de funciones, clases y símbolos de Godot 3 a Godot 4.
  - `label_prototypes` es el objetivo que guarda patrones de transformación para casos en los que no solo cambió el nombre, sino que también cambiaron por completo el modo de uso de la función, la composición de argumentos y los patrones de llamada.
- Se estructuró el proceso de analizar proyectos de GitHub o el sistema de archivos local por fragmentos de AST/código, llamar al Retriever necesario y luego invocar Qwen 3.6 bajo demanda
  - La documentación Markdown oficial se clasifica según su naturaleza: el cuerpo de la explicación va a `docs_chunks`, los cambios de nombre/símbolo a `api_mapping` y los cambios de modo de uso/patrón de llamada a `label_prototypes`, guardándose como JSONL.
  - Los resultados de búsqueda del Retriever por fragmento, la verificación del LLM y los resultados aprobados por el Validador se almacenan en un flujo JSONL/score DB.
  - Las columnas, el método de agregación y las etiquetas de clasificación de la base de datos de puntuaciones aún no se han definido; por ahora solo funciona como un repositorio de resultados preliminares antes de la clasificación del sistema de archivos.
  - En el futuro, los sistemas de archivos clasificados servirán como fuente para diseñar SFT y DPO.
  - Al documentar el método de clasificación del LLM, se detectó que, a diferencia de lo solicitado, el código generado por el LLM solo enviaba los primeros 3000 caracteres del Markdown en lugar del documento completo; se corrigió para que se envíe todo el Markdown según el requerimiento original.
  - Esta tarea confirmó nuevamente que la documentación no es solo un registro, sino un proceso de verificación del comportamiento real del código.
  - Durante la conversión de Markdown a JSONL, el servidor RunPod se detuvo inesperadamente; al volver a lanzar la aplicación Streamlit, se observó que el estado anterior no se reinicializó y continuó donde quedó.
  - Después de reiniciar la aplicación, los archivos que estaban en proceso volvieron a `pending`; al reanudar, la aplicación reutilizó los resultados de clasificación existentes y continuó procesando desde el mismo archivo.
  - Para trabajos de conversión prolongados, se concluyó que es necesario configurar alertas que avisen temprano sobre la finalización o falta de respuesta del servidor RunPod.
  - Hoja de ruta: [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/es/roadmaps/2026-06-25-source-analysis-scoring-architecture.md)
  - Hoja de ruta: [docs/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md](docs/es/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md)
  - Hoja de ruta: [docs/roadmaps/2026-06-25-qwen-pr-review-workflow.md](docs/es/roadmaps/2026-06-25-qwen-pr-review-workflow.md)
  - Diario de observaciones: [docs/observations/2026-06-25-qwen-markdown-classification-observation.md](docs/es/observations/2026-06-25-qwen-markdown-classification-observation.md)
  - Retrospectiva: [docs/retrospectives/2026-06-25-source-analysis-scoring.md](docs/es/retrospectives/2026-06-25-source-analysis-scoring.md)

### 22 de junio de 2026

- Se añadió la configuración local de PostgreSQL para el clasificador RAG de la documentación oficial de Godot
  - Se documentó cómo ejecutar un contenedor `pgvector/pgvector:pg16` mediante Docker Compose.
  - La columna de payload de la base de datos se alinea con los nombres de campo de `docs_chunks.jsonl`, `api_mapping.jsonl` y `label_prototypes.jsonl`.
  - Se definieron las tablas `docs_chunks`, `api_mapping`, `label_prototypes`, `ingest_reports` y los índices para búsquedas por keyword/exact.
  - La columna de embedding se dejó abierta; el índice vectorial real se creará en una migración posterior, una vez se confirme la dimensión del modelo de embeddings.
  - Documentación de la configuración DB: [docs/database/2026-06-22-local-postgres-setup.md](docs/es/database/2026-06-22-local-postgres-setup.md)
- Se registró una retrospectiva del proceso de conversión de Markdown a JSONL y la preparación para la inserción en la base de datos local
  - Se describió el flujo de convertir la documentación Markdown a un producto intermedio JSONL para previsualizar y validar antes de cargarla en la base de datos.
  - Se explicó por qué se dividió el resultado en `docs_chunks`, `api_mapping` y `label_prototypes`, y se estructuró de forma que sea fácil de insertar en PostgreSQL local.
  - Retrospectiva: [docs/retrospectives/2026-06-22.md](docs/es/retrospectives/2026-06-22.md)
- Se reflexionó sobre la razón por la que el repositorio se hizo público y luego se volvió privado, y sobre las consideraciones de publicación
  - Aunque la inseguridad sobre el nivel de habilidad actual hizo que publicar fuera intimidante, se consideró que compartir el registro puede servir de trampolín para otros y acelerar mi propio ritmo de crecimiento.
  - También se planificó desplegar un endpoint LLM local en un entorno Oracle Cloud de 24 GB VRAM para integrarlo con flujos de trabajo de GitHub y automatizar revisiones de PR.
  - Debido a la pérdida de la cuenta de Oracle Cloud y a la complejidad de la configuración de RunPod, se pospuso la automatización de revisiones de PR basadas en LLM para más adelante.
- Las tareas restantes para hoy se centraron en convertir aproximadamente 1 500 archivos Markdown de la documentación oficial a JSONL y cargarlos en la base de datos local
  - La conversión de un archivo lleva más tiempo de lo esperado, por lo que aún es incierto si se podrán completar los 1 500 antes de que termine el día.
  - Según los registros actuales, en aproximadamente 1 hora 9 min se procesaron 39 archivos `done` + 4 `deferred`, totalizando 43 archivos.
  - La velocidad media es de ~1,6 min por archivo; se estima que convertir los 1 570 archivos requerirá alrededor de 42 horas de cálculo.
- Se planificó la verificación que se realizará mañana y pasado mañana, ya que es probable que no haya tiempo disponible
  - Se inyectará el JSONL ya generado en PostgreSQL local y se comprobará que sea searchable.
  - Según el workflow de [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/es/roadmaps/2026-06-21-initial-rag-classifier-architecture.md), se probará a pequeña escala el flujo: script Python → parser de código fuente → AST Parser → Retriever → evidence JSONL → llamada a la API de Qwen 3.6.
  - Se revisará periódicamente cómo Qwen 3.6 responde basándose en la evidencia proporcionada por el Retriever.

### 21 de junio de 2026

- Sentí la necesidad de reescribir toda la arquitectura del agente Godot LLM/RAG/SWE  
  - Hasta ahora, los trabajos parciales y los entregables surgieron primero, lo que hizo que el criterio global se tambaleara  
  - Decidí que primero debemos reorganizar toda la arquitectura en conjunto y, luego, diseñar por separado la arquitectura detallada de cada paso  
  - Planeo dividir el flujo que va desde la recolección de datos, análisis de la documentación oficial, chunking, RAG, etiquetado, SFT/DPO, hasta el agente SWE en etapas separadas y volver a estructurarlo  
- Documenté el esquema y la arquitectura del clasificador RAG de la documentación oficial de Godot como documento principal de la hoja de ruta  
  - Definí los criterios para convertir los archivos Markdown originales en `outputs/godot_docs_full/pages` a JSONL  
  - Documenté el borrador de las tablas PostgreSQL `docs_chunks`, `api_mapping`, `label_prototypes` y la estrategia de índices  
  - Registré la separación de responsabilidades y el orden de inyección del AST Parser, Retriever, Validator y Qwen 3.6  
  - Hoja de ruta: [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/es/roadmaps/2026-06-21-initial-rag-classifier-architecture.md)  
- Registré como retrospectiva la conversación con Qwen sobre la dirección para implementar un convertidor Markdown → JSONL  
  - Más allá de un simple convertidor CLI, se necesita carga web, ingreso de clave API, verificación de diff de conversión, validación de esquema y enrutamiento a múltiples tablas  
  - Señalé que un archivo Markdown puede mapearse simultáneamente a `docs_chunks`, `api_mapping` y `label_prototypes`  
  - Retrospectiva: [docs/retrospectives/2026-06-21.md](docs/es/retrospectives/2026-06-21.md)

### 20 de junio de 2026

- Decidimos definir criterios de defensa para evitar la recolección de datos maliciosos durante el proceso de recopilación  
  - El código o la documentación generados por IA pueden contener transformaciones de código ASCII, caracteres Unicode confusos, caracteres de control invisibles, cadenas ofuscadas, etc., por lo que debemos pensar cómo detectarlos y normalizarlos en la fase de recolección  
  - Concluimos que, antes de simplemente acumular muchos datos de GitHub, es crucial establecer primero criterios para filtrar datos maliciosos, contaminados u ofuscados  
- Por problemas de condición, el trabajo puede retrasarse un poco temporalmente  

### 18 de junio de 2026

- Ayer bebí alrededor de 1 litro de café en una cafetería y hoy me sentí muy mal, lo que me impidió programar adecuadamente  
- Eliminé todos los entregables de chunking/post‑procesamiento de Godot RAG creados el 17 de junio como línea base  
  - Borré `docs_chunks.jsonl` v1, `docs_chunks_v2.jsonl` v2 y los entregables de catálogo/índice/mapeo v3/v3.1  
  - También eliminé los scripts borradores de chunking/post‑procesamiento/validación y el borrador inicial del chat/index RAG  
  - Dejé `work/godot_rag/` vacío por ahora, para no usar los entregables incorrectos como referencia  
- Documenté la razón de esta limpieza como retrospectiva  
  - Determiné que el problema fue haber iniciado el chunking antes de analizar suficientemente la estructura original de la documentación oficial  
  - El objetivo de basarse en toda la documentación oficial de Godot se desvió hacia “API MVP clave” elegidas arbitrariamente por el LLM y hacia direcciones de hard‑coding/over‑engineering, contaminando el proceso  
  - Señalé que, sin mi instrucción, ChatGPT/Codex redujo el alcance arbitrariamente o asumió que había una respuesta antes de que el paso terminara, generando entregables prematuros  
  - Concluí que, cuando se mezclan los productos del LLM, candidatos regex, referencias de la documentación oficial y reglas aprobadas por el usuario, no pueden usarse como criterio para etiquetadores o clasificadores RAG  
  - Registré que la provenance de los productos del LLM y de las respuestas verificadas se vuelve indistinguible, lo que impide su uso fiable  
- Volví a registrar las deficiencias de la arquitectura actual  
  - La capa de análisis estático es débil  
  - No hay validación basada en AST/parsers de GDScript  
  - El grafo de dependencias del proyecto Godot es insuficiente  
  - La validación de ejecución/sintaxis es limitada  
  - La taxonomía de etiquetas sigue siendo gruesa  
  - La distinción de provenance entre productos del LLM y respuestas verificadas es pobre  
  - El diseño para prevenir fugas y eliminar duplicados es débil  
- Redefiní la dirección del próximo trabajo hacia el análisis de los originales de `godot_docs_full`  
  - En lugar de volver a crear RAG o catálogos, analizaremos primero `outputs/godot_docs_full/pages` directamente  
  - Necesitamos verificar qué estructura Markdown tienen los documentos de referencia de clases, migraciones y tutoriales  
  - Según la estructura de la documentación oficial de Godot, debemos decidir si usar chunks a nivel de página, sección o miembro de API y rediseñarlo  
  - Concluí que antes del chunking debemos definir primero los criterios del informe de validación  
- Retrospectiva de desarrollo: [docs/retrospectives/2026-06-18-godot-rag-reset.md](docs/es/retrospectives/2026-06-18-godot-rag-reset.md)

### 17 de junio de 2026

- Reorganizamos la dirección del modelo de codificación de Godot 4 desde el aprendizaje de Q&A simple a la perspectiva de aprendizaje de trayectoria de SWE‑agent
  - Se determinó que con solo pequeñas instrucciones Q&A es difícil manejar solicitudes a nivel de proyecto como “crea un mapa”.
  - Un agente de codificación real necesita una trayectoria que incluya exploración del repositorio, selección de archivos relevantes, modificación de código, pruebas/validación y generación de parche.
  - Registramos palabras clave relacionadas como `Long-context repository-level software engineering agent training`, `SWE-agent trajectory training`.
  - Como casos de referencia, organizamos SWE‑agent trajectories, SWE‑smith, SWE‑Gym, CoderForge‑Preview, ACC, RepoBench/CrossCodeEval/RepoCoder, aiXcoder CoLT, godot‑dodo, wallstoneai dataset.
- Documentamos todo el roadmap de desarrollo de Godot LLM en imágenes y texto
  - El flujo completo se estructuró en las etapas `datos → chatbot RAG de primera fase → SFT → DPO → SWE Agent`.
  - Desde la fase de preparación Stage 0 hasta la mejora continua Stage 6, dividimos la recolección/estructuración de datos, chatbot RAG de primera fase, etiquetado de datos, entrenamiento del modelo, desarrollo del SWE Agent y operación/re‑entrenamiento.
  - El punto clave es crear primero un chatbot RAG de primera fase como experto en la documentación de Godot, usar ese chatbot para etiquetar y procesar datos de GitHub, y luego expandir a entrenamiento del modelo y SWE Agent.
- Añadimos una nota sobre la estructura de generación de datos basada en el verificador RAG de Godot
  - En lugar de delegar la decisión final de la etiqueta al LLM, la etiqueta y su verificación son determinadas por la tubería del sistema.
  - El LLM solo asume un papel de asistencia en la generación: código corregido, explicaciones, preguntas/respuestas SFT, respuestas negativas DPO, borradores de parche, etc.
  - Registramos el flujo que parte de la base de datos de mapeo API, la base de datos vectorial de la documentación oficial y la base de datos de prototipos de etiquetas, pasando por extracción de símbolos, búsqueda, puntuación de etiquetas y ensamblaje/validación de JSONL.
  - Clasificamos los conjuntos de datos objetivo en 8 categorías: clasificación de versiones, mapeo API, corrección de migraciones, instrucción SFT, preferencia DPO, explorador de repositorios, generación de parches y verificación de metadatos.
- Nota separada sobre el flujo de desarrollo MVP que conecta el verificador RAG de Godot con el modelo de codificación Qwen 3.6
  - Desde la preparación del documento original `godot_docs_full.zip` hasta el chunking de primera fase basado en `chunk_docs.py`, el post‑procesado exclusivo de Godot y la construcción de la infraestructura de búsqueda local, se documentó todo el proceso.
  - Se combinan Vector DB, Keyword Index, Reranker, API Mapping DB y Label Prototype DB para que el sistema decida las etiquetas.
  - Después de estructurar los datos de GitHub, se ejecuta el verificador RAG y el LLM solo asume roles de asistencia (código corregido, explicación, muestras de QA, etc.).
  - En el SFT de primera fase con Qwen 3.6 se prioriza Godot 4, salida básica de GDScript y rechazo de la API de Godot 3; luego se continúa con DPO y expansión a SWE.
- Resolución del problema de reflejar el “grass” de GitHub ajustando la configuración de autor/email de Git
  - Cambiamos la configuración global de Git a `yyeongjin <appsky1888@gmail.com>`.
  - Detectamos que los correos de autor/committer en el historial `main` estaban mezclados entre correos locales, de Naver y de GitHub noreply.
  - Uniformamos autor/committer del historial `main` a `yyeongjin <appsky1888@gmail.com>` y lo empujamos al remoto.
  - El estado previo a la reescritura se guardó en la rama de respaldo local `backup/before-author-email-rewrite-2026-06-17`.
- Documentación
  - Nota de investigación: [docs/research-notes/2026-06-17-swe-agent-trajectory-keywords.md](docs/es/research-notes/2026-06-17-swe-agent-trajectory-keywords.md)
  - Nota de investigación: [docs/research-notes/2026-06-17-godot-rag-labeler-data-generation.md](docs/es/research-notes/2026-06-17-godot-rag-labeler-data-generation.md)
  - Nota de investigación: [docs/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md](docs/es/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md)
  - Roadmap: [docs/roadmaps/2026-06-17-godot-llm-roadmap.md](docs/es/roadmaps/2026-06-17-godot-llm-roadmap.md)
  - Retrospectiva de desarrollo: [docs/retrospectives/2026-06-17-godot-rag-judge.md](docs/es/retrospectives/2026-06-17-godot-rag-judge.md)

### 14 de junio de 2026

- En el autobús que subía a Seúl, volví a organizar mis dudas sobre el conjunto de datos/pipeline RAG de Godot 4
  - Antes pensaba en rastrear la documentación oficial de Godot, convertir proyectos de GitHub a formatos `md` y `jsonl`, y usar un chatbot RAG para determinar si era Godot 3 o 4.
  - Pero surgió la duda de si realmente se podía colocar todo el contexto del proyecto y los fragmentos de documentación oficial encontrados en una sola entrada al modelo.
- Reflexión sobre los límites del contexto de entrada al crear un chatbot RAG
  - Un proyecto de GitHub incluye README, estructura de directorios, varios archivos `.gd`, archivos de escena y rutas de recursos.
  - Si a eso se añaden los documentos oficiales recuperados por RAG, el input crece mucho; por lo tanto, diseñar qué archivos y fragmentos seleccionar es más importante que simplemente acumular documentos.
- Dudas sobre la forma del conjunto de datos de preguntas/respuestas
  - Una solicitud como “crea un mapa” no siempre se resuelve con una única pieza de código.
  - En la práctica se requieren varios pasos de razonamiento: entender la estructura del proyecto, identificar los assets a usar, analizar el estilo de código existente, revisar la sintaxis de Godot 4 y decidir qué archivos modificar.
  - Por ello, surge la cuestión de si basta con incluir solo el código final en el conjunto de datos de instrucciones o si también se debe registrar el proceso de exploración y decisión.
- Consideración de que el peso de Python pueda volver a dominar en el procesamiento por chunks
  - Incluso si se pide “crea un mapa con Godot 4”, el modelo podría volver a favorecer pesos pre‑entrenados centrados en Python al leer el proyecto y la documentación por chunks.
  - Se percibe la necesidad de inyectar fuertemente el contexto de Godot 4 al inicio del prompt y filtrar con mayor rigor en la fase de pre‑procesamiento para evitar que código de Godot 3 o respuestas al estilo Python se mezclen.
- Resumen del día
  - RAG o el crawling por sí solos no son la solución; lo esencial es diseñar qué contexto leerá el modelo y cómo tomará decisiones.
  - Se decidió dividir el contexto del proyecto por archivo/rol/dependencia y, en los datos de instrucción, incluir no solo la respuesta final sino también, cuando sea necesario, el flujo de exploración y juicio.
  - Es necesario diseñar con mayor fuerza los prompts, etiquetas, filtros y criterios de datos preferidos para que el contexto de Godot 4 no se diluya durante el razonamiento.
- Retrospectiva de desarrollo: [docs/retrospectives/2026-06-14.md](docs/es/retrospectives/2026-06-14.md)

### 12 de junio de 2026

- Decidí volver a redactar una retrospectiva de desarrollo después de mucho tiempo
  - Durante ese tiempo, el deseo de dejar solo registros perfectos me hizo posponer la escritura
  - Para dejar de forma significativa los intentos y reflexiones de los últimos ~10 días, organicé la investigación y el diseño de arquitectura para crear un modelo de codificación especializado en Godot
- Realicé un experimento para reducir el costo de RunPod desplegando un modelo de la familia Qwen en mi PC local
  - Intenté ejecutar un modelo de 9 B en WSL con una RTX 3060
  - Sin embargo, la velocidad de conexión y la latencia fueron problemáticas; antes de generar una respuesta real, la fase de razonamiento tardaba más de 5 min, por lo que suspendí el experimento local
- Investigué la forma de recopilar datasets para entrenar un modelo especializado en Godot
  - Verifiqué el dataset [`wallstoneai/godot-gdscript-dataset`](https://huggingface.co/datasets/wallstoneai/godot-gdscript-dataset) de Hugging Face como referencia
  - Analicé con Gemini cómo se había creado ese dataset
  - La clave consistía en combinar, a nivel de repositorio de GitHub, el [README.md](README.md), los archivos `.gd` y la estructura del proyecto en un solo texto, y usar el archivo de configuración `project.godot` y las diferencias de sintaxis de GDScript para clasificar versiones 3/4 de Godot
  - En particular, al aprovechar pistas como `config_version`, `config/features`, `onready var`, `@onready`, `KinematicBody`, `CharacterBody3D`, descubrí que incluso lenguajes poco comunes sin archivos de dependencias basados en JSON pueden filtrarse por versión
- Para comprender el flujo de fine‑tuning, consulté un video de fine‑tuning sobre el lenguaje clásico OPL
  - Referencia: https://www.youtube.com/watch?v=5wGD92ktQL4
  - Noté que recopilar el dataset y convertirlo en un formato entrenable son problemas distintos
- Pregunté a mi coach de SSAFY cómo recolectar eficazmente datos de lenguajes poco comunes de una versión específica
  - Me respondieron que el dataset de Godot que había revisado se asemeja más a un dataset de código bruto que a un Q&A para entrenamiento de asistentes
  - Para crear un producto tipo chatbot, es mejor generar pares pregunta/respuesta con un LLM y convertirlos en un dataset de instrucciones, en lugar de usar los datos crudos tal cual
  - Sin este paso, un modelo tendería a responder con soluciones centradas en Python cuando se le pida algo como “diseña un mapa”
- Evalué como candidato de dataset de instrucciones [`ise-uiuc/Magicoder-Evol-Instruct-110K`](https://huggingface.co/datasets/ise-uiuc/Magicoder-Evol-Instruct-110K)
  - La mayor parte está escrita en Python, por lo que no sería adecuada tal cual para entrenamiento exclusivo de Godot 4
  - Me pregunté si sería posible obtener respuestas de Godot sin mencionar explícitamente “Godot”; sin embargo, dado el peso del modelo en Python, proporcionar claramente el contexto `Godot` aumenta la probabilidad de obtener la respuesta correcta
- Consulté a un senior de la universidad sobre RAG y estrategias de prompting
  - En lugar de inyectar todo el corpus al modelo, sugirió crear una estructura de búsqueda vectorial basada en documentos Markdown y guiar al modelo a buscar la información necesaria
  - Re‑indexar grandes volúmenes de texto es costoso y lento; por ahora, una arquitectura basada en búsqueda/prompting parece más adecuada que el entrenamiento directo
- Diseñé una arquitectura inicial para un modelo de codificación especializado en Godot
  - Inicialmente pensé en una cadena simple: `recolección de dataset → generación de dataset Q/A → entrenamiento del modelo`
  - Pero surgió el problema de que, para filtrar y generar datos correctos, era necesario comprender bien la transición de Godot 3 a 4
  - Si no se tiene cuidado, el dataset de respuestas podría mezclar código de Godot 3, Python y APIs obsoletas, por lo que reconsideré la arquitectura
- Propuse colocar un chatbot RAG basado en la documentación oficial al frente para clasificar y transformar versiones de Godot 3/4
  - Crawlear la documentación oficial de migración de Godot y la de Godot 4, crear un chatbot RAG y usarlo para determinar si los datos recolectados pertenecen a Godot 3 o 4
  - Luego, solo los datos identificados como Godot 4 se procesarían como dataset de instrucciones
- Obtuve más ideas sobre entrenamiento SFT/DPO mediante ChatGPT
  - En SFT se pueden crear tareas como clasificación Godot 3/4, conversión Godot 3 → 4, generación de código Godot 4, corrección de errores Godot 4 y rechazo/corrección de API Godot 3
  - En DPO/Preference, se pueden construir datos de preferencia con `respuesta mala = respuesta que incluye código Godot 3`, `respuesta buena = respuesta con código puro de Godot 4`
- Utilicé [`unclecode/crawl4ai`](https://github.com/unclecode/crawl4ai) para crawlear la documentación oficial de Godot
  - Documento inicial: https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.html
  - Crawlé y documenté cerca de 1 500 páginas, incluyendo la documentación oficial de Godot 4, la guía de migración de Godot 3 → 4, la referencia de clases de Godot 4 y los tutoriales
  - Aunque parecía mucho, representa solo alrededor del 3 % del contexto total que puede manejar el modelo
- Pedí consejo adicional a un senior sobre cuellos de botella de I/O de disco en la pipeline de almacenamiento y entrenamiento
  - Recomendaron que, en lugar de hacer fine‑tuning en tiempo real, se procese la adquisición y pre/post‑procesamiento de datos lo más cerca posible del tiempo real, y que el entrenamiento se realice en modo batch
  - Decidí considerar un procesamiento por lotes basado en métricas, ejecutando refuerzo o fine‑tuning cuando el dataset supere cierto umbral
  - Dado que el costo de re‑indexado no se puede eliminar por completo, la estabilidad de la pipeline de adquisición y procesamiento de datos es más crítica que la latencia del entrenamiento
- Dirección general actual
  - Crawlear la documentación oficial y construir una base de conocimiento RAG centrada en Godot 4
  - Recopilar proyectos de Godot en GitHub y combinar, por repositorio, README, estructura del proyecto y archivos GDScript
  - Filtrado inicial usando la configuración `project.godot` y diferencias de sintaxis entre Godot 3/4
  - Usar el chatbot RAG para determinar si el contenido es de Godot 3/4, si usa APIs antiguas y su idoneidad para Godot 4
  - Generar datos de instrucción/respuesta a partir del contenido filtrado para Godot 4
  - Entrenar un modelo de codificación de Godot 4 con datos SFT y DPO/Preference
- Retrospectiva
  - En los últimos 10 días, al intentar conservar solo los resultados terminados, no logré registrar el proceso
  - Sin embargo, los experimentos fallidos, los obstáculos y los cambios de criterio intermedios son los registros que realmente guían la siguiente dirección
  - En adelante, en lugar de buscar la perfección, mantendré un registro constante de intentos y decisiones para seguir mejorando
- Retrospectiva de desarrollo: [docs/retrospectives/2026-06-12.md](docs/es/retrospectives/2026-06-12.md)

### 2 de junio de 2026

- Decidimos probar de nuevo el modelo asistente de trabajo de Godot [`bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit`](https://huggingface.co/bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit)
  - Sin embargo, dado que este modelo tiene poca capacidad de interpretación de imágenes, se organizará para que Codex asuma el papel de asistente que verifica y interpreta directamente las imágenes de los recursos
  - Codex guardará en [assets/ASSET_LABELS.md](assets/ASSET_LABELS.md) la ruta del recurso, el tamaño en píxeles, el uso, si está duplicado y las precauciones, con una descripción en inglés
  - Se planea que Qwen, al seleccionar recursos en la codificación de Godot, consulte la descripción documentada del recurso en lugar de abrir directamente el PNG
- Desde Qwen, investigamos candidatos de Reddit MCP mediante `web-search-mcp` y añadimos [`karanb192/reddit-mcp-buddy`](https://github.com/karanb192/reddit-mcp-buddy)
  - Se experimentará conectar el flujo de búsqueda/investigación de Reddit como MCP para encontrar más fácilmente casos de la comunidad o material de solución de problemas relacionado con Godot
- Revisamos el proyecto de referencia [`noonghunna/club-3090`](https://github.com/noonghunna/club-3090) para ejecutar modelos localmente con facilidad
  - Se evaluará si puede servir de guía para simplificar la configuración de ejecución del modelo en entornos GPU/servidor locales
- Exploramos como candidato de afinación/entrenamiento [`hiyouga/LLaMA-Factory`](https://github.com/hiyouga/LLaMA-Factory)
  - En el futuro, si se acumulan patrones de trabajo o casos de falla en Godot que requieran adaptación o afinación del modelo, se probará esta herramienta
- `qwen2.5-coder` mostró respuestas diferentes según se ejecutara con vLLM o llama.cpp
  - En llama.cpp, la llamada a herramientas de Qwen Code no se conectó correctamente, generando textos como `<function=glob>`
  - En vLLM la posibilidad de llamadas a herramientas es mayor, pero en los experimentos actuales ninguno condujo de manera estable a correcciones de código
  - La combinación actual de modelo/servicio carece de la capacidad de comprender el contexto completo del proyecto y corregirlo, pero se considerará como un desafío de afinación y alineación de entorno en lugar de abandonarlo
  - El objetivo es convertir a Qwen en un agente de codificación que no solo asista de forma limitada, sino que también realice correcciones de código reales
- Investigaremos más sobre AlphaEvolve, mencionado por el coach, y decidiremos si incorporarlo al flujo de experimentación/optimización del proyecto
- Reflexión de desarrollo: [docs/retrospectives/2026-06-02.md](docs/es/retrospectives/2026-06-02.md)

### 1 de junio de 2026

- Ejecutamos el proyecto Godot y verificamos el resultado de la generación del mapa
  - El trabajo práctico de hoy se centró en ejecutar Godot y observar el estado del mapa
  - El modelo no pudo interpretar de forma estable las imágenes y resultados en pantalla, dificultando la evaluación de mejoras del mapa
- Personalizamos el MCP de investigación web en un repositorio privado
  - Ajustamos `web-search-mcp` para que coincida con el flujo de búsqueda y la salida deseada
  - En herramientas distintas a Qwen Code, la usabilidad del MCP de búsqueda web resultó menos satisfactoria de lo esperado, generando frustración
- Pruebas comparativas entre Qwen Code, Codex y OpenCode
  - Qwen Code tiende a repetir respuestas y a reintentar planes con frecuencia
  - Codex y OpenCode mostraron limitaciones en la comprensión del contexto de Godot y la interpretación de imágenes
  - Algunas herramientas fallan al crear un plan y, como sub‑agente de investigación, consultan el sistema de archivos, rompiendo el flujo
- Experimentos con modelo especializado en Godot
  - Utilizamos el modelo `bekoozkan/godot-gemma-4-e4b-it-GGUF` de Hugging Face en RunPod
  - Referencia: https://huggingface.co/bekoozkan/godot-gemma-4-e4b-it-GGUF
  - Varios modelos tienden a proponer patrones de código de versiones anteriores de Godot, por lo que probamos un modelo especializado
  - Sin embargo, este modelo especializado tiene pocos parámetros y una comprensión contextual limitada, por lo que no fue tan estable como se esperaba
- Reflexión sobre el uso de herramientas de IA
  - Qwen Code parece que, sin una afinación cuidadosa, cualquier modelo seguirá presentando problemas repetitivos difíciles de corregir
  - El trabajo en Godot es difícil de considerar completado sin una verificación visual del resultado en ejecución
  - Dejé la impresión de que este campo no encaja bien conmigo
  - A partir de mañana, recopilaré los patrones de trabajo necesarios en Godot para intentar una afinación del modelo
- Reflexión de desarrollo: [docs/retrospectives/2026-06-01.md](docs/es/retrospectives/2026-06-01.md)
- Acta de reunión: [docs/meetings/2026-06-01.md](docs/es/meetings/2026-06-01.md)

</details>

<details>
<summary>mayo de 2026</summary>

### 29 de mayo de 2026

- Organización del entorno de automatización de Qwen Code
  - Sincronizamos el flujo de trabajo `.github` y la ruta de configuración `.qwen` del repositorio original `qwen-code` en la rama `test/ci-verify`
  - Como el directorio `.qwen` está ignorado, lo incluimos obligatoriamente con `git add -f .qwen`
  - Verificamos la configuración de GitHub Actions para revisión de PR de Qwen, triage de issues y bot de seguimiento
  - Ajustamos el guardia de repositorio exclusivo `QwenLM/qwen-code` en el workflow de automatización de Qwen según el repositorio actual
- Resumen de la integración de la API de Qwen en RunPod auto‑alojada
  - Se requieren los secretos de GitHub Actions `OPENAI_API_KEY`, `OPENAI_BASE_URL`, `OPENAI_MODEL`
  - `QWEN_CODE_BOT_TOKEN` y `CI_BOT_PAT` son para uso de PAT de GitHub, no claves de API del modelo
- Limpieza de CI
  - Eliminamos el flujo de trabajo de verificación de SDK Python y pruebas E2E que asume la estructura original de Qwen Code
  - El proyecto actual no contiene `packages/sdk-python`, `npm run build`, `npm run bundle` ni `test:e2e`, por lo que mantener el CI original provocaría fallos
  - `Idea World CI` se simplificó para el repositorio actual, centrado en `npm ci` + `npm run lint`
  - En PR #3, tras pasar la última verificación de lint y ejecutar manualmente la revisión de PR de Qwen, se completó el squash merge
- Investigación del MCP de búsqueda web
  - Revisamos `web-search-mcp`, que ofrece búsquedas en `bing`, `brave` y `duckduckgo`
  - Referencia: https://github.com/mrkrsl/web-search-mcp
  - Planeamos forkearlo más adelante y personalizar el formato de resultados y el flujo de Qwen Code
- Problemas detectados al usar el modelo Qwen 3.6
  - Se interpretó erróneamente que la sincronización del flujo `.github` debía hacerse copiando algunos archivos de `.qwen`
  - Confirmamos que cuanto más simple sea la sincronización de directorios, más importante es validar primero las diferencias entre origen y destino
  - La capacidad de encontrar resultados de búsqueda mejoró, pero la interpretación de esos resultados dentro del contexto de trabajo de código requiere validación adicional
- Después de las 2 p.m., una interrupción de internet desconectó el servidor Qwen en RunPod, deteniendo la verificación automática adicional
- Reflexión de desarrollo: [docs/retrospectives/2026-05-29.md](docs/es/retrospectives/2026-05-29.md)

### 28 de mayo de 2026

- Crear proyecto
- Organizar concepto del juego de agricultura
- Recolección y descarga de assets del juego completada (132 PNG)
  - Clonar repositorios de GitHub: GuardianofNature, FarmLands, Sproutville, OldTownFarm, claude-farmer
  - Fuente: Sprout Lands (Cup Nooble, CC0), SpriteCook (CC0), Kenney (CC0), CraftPix (Free License)
  - Clasificación de assets: characters (26), tiles (19), objects (36), ui (31)
  - Todos disponibles para uso comercial
- Configuración del pipeline CI/CD: GitHub Actions + reviewdog + ESLint + actionlint
  - Migración de ESLint v9 flat config (`.eslintrc.json` → `eslint.config.js`)
  - Corrección de bug de `fail_level` en reviewdog (`errors` → `error`)
  - Revisión AI PR de CodeRabbit — todas las verificaciones aprobadas (5/5 ✅)
  - Integración de CodeFactor completada — puntuación de código (A~F) evaluada automáticamente
- Integración de herramientas AI: CodeRabbit + Qwen Code (autoalojado en RunPod)
- LLM: Desarrollo con Qwen 3.6 35B (RunPod)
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
