<!-- multilingual-docs: source=README.md lang=es hash=2b1c7d23e7b326b028dcfd7308c19be14218e9008cf821e80df87b254b1016b5 -->

# Idea World Lab

[한국어](README.md) | [English](README.en.md) | [日本語](README.ja.md) | [中文](README.zh.md) | [Português (BR)](README.pt-BR.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Русский](README.ru.md)

> Un laboratorio personal donde experimento y registro el uso de Godot, la recolección de datos y la creación de herramientas para crear `idea_world`.

## Dirección del repositorio

Al principio comenzó como un repositorio para crear juegos. Quería implementar en un juego escenas que había querido probar en la vida real, como una simulación de agricultura familiar.

Ahora el objetivo se ha ampliado a comprender mejor Godot, y a crear herramientas que expliquen, reparen y transformen código de Godot. Finalmente, con esa experiencia y esas herramientas, quiero crear también el `idea_world` que deseo.

Por eso este repositorio se asemeja más a `idea_world_lab`. No es simplemente un lugar para lanzar ideas, sino un espacio de trabajo donde dejo anotaciones de experimentos, retrospectivas, arquitectura, recolección de datos, preparación de entrenamiento de modelos y direcciones de desarrollo de juegos que son necesarias para crear `idea_world`.

No pretende ser un repositorio que parezca un producto terminado. Incluye experimentos fallidos y decisiones inestables, sirviendo como registro de cómo pienso y corrijo mis ideas.

## Naturaleza del proyecto

Este proyecto no quiere quedar solo como un ejemplo de RAG copiado de la documentación de Godot. Recopilo material basado en la documentación oficial, preservo el texto original, separo funciones de tabla, emparejo fuentes, añado validadores y registro flujos de depuración que confirman fallos.

Los documentos oficiales de Godot y los assets externos dentro del repositorio siguen sus licencias originales y se indican por separado. Las retrospectivas, diagramas, capturas de pantalla, flujos de validación, orden de explicaciones y registros de diseño de herramientas son trabajos creados por mí.

El proyecto no busca monopolizar el concepto abstracto de RAG. Dentro del ecosistema de código abierto, quiero aprender y compartir, pero dejando claros los orígenes y el contexto de mis fallos y flujos de diseño.

Las licencias y fuentes externas se detallan en [LICENSE](LICENSE) y [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Juego que originalmente quería crear

El juego que imaginé al principio era una simulación de agricultura familiar. Quería reproducir la tranquilidad que sentí en Stardew Valley, la sensación de vivir calmadamente en una granja, y una vida que en la realidad es difícil de experimentar, dentro de un juego.

Ahora estoy creando primero modelos y herramientas de Godot que me ayuden a hacer ese juego mejor, en lugar de enfocarme directamente en la producción del juego. No es que la dirección se haya perdido, sino que se ha ampliado a trabajos de base para el juego.

## Intereses actuales

- Recolección de la documentación oficial de Godot y conversión a JSONL
- Organización de evidencias para la migración de Godot 3 a Godot 4
- Diseño de conjuntos de datos para explicación y transformación de código de Godot
- Experimentos con flujos de Retriever, Validator y llamadas a LLM
- Crear herramientas y modelos que más adelante puedan volver a conectarse con la producción del juego

## Flujo de desarrollo/automatización

- **LLM**: Experimento basado en Qwen 3.6 35B. Validando flujos de clasificación de documentación de Godot, explicación de código y generación de datos de migración
- **AI PR review**: Con CodeRabbit GitHub App y, por separado, importando el workflow de qwen-code para personalizarlo y dejar comentarios en los PRs
- **AI PR review API**: Inicialmente se detuvo por costos, pero se reintentó cambiando a la ruta que usa openai/gpt-oss-120b:free en el nivel gratuito de OpenRouter
- **Static CI**: GitHub Actions + ESLint
- **Puntuación de código**: Evaluación automática CodeFactor A~F
- **Assets**: Revisión de assets gratuitos/CC0 como Sprout Lands, FarmLands, SpriteCook, Kenney, etc.

## Diario de desarrollo

<details open>
<summary>Julio 2026</summary>

### 30 de julio de 2026

- Durante los últimos dos meses he sentido una gran frustración por no ver progreso, ya que solo he estado recopilando datos y observando búsquedas de fragmentos; esta semana me dediqué principalmente a ver videos de AWS MLA en Udemy.
- El día 24 cambié la pantalla inicial del sitio vacío a una lista de entradas de diario por fecha, y ajusté la estructura para que la lista mensual en móvil se pliegue en lugar de expandirse horizontalmente.
- Del 28 al 29 dividí el archivo `hexagonal_map` en 134 fragmentos y probé búsquedas SQLite JSONL, elaborando un informe que compara los resultados BM25 con los textos originales de SQLite.
- Hoy sigo revisando los resultados de búsqueda SQLite basados en los fragmentos de código y verificando que los JSONL y los textos originales coincidan.
- Retrospectiva: [docs/retrospectives/2026-07-30.md](docs/es/retrospectives/2026-07-30.md)
</details>

### 23 de julio de 2026

- Cambié la página raíz del dominio a una página fija que muestra la introducción del README, para que el archivo de archivo de fecha más reciente no aparezca como la página principal del sitio en los resultados de búsqueda.
- Organicé los datos estructurados del nombre del sitio, canonical, hreflang por idioma y favicon en la raíz del dominio, mejorando la claridad del origen e identidad del sitio en los resultados de búsqueda.
- Excluí el archivo de fecha del índice de búsqueda y del sitemap, y configuré para que los metadatos de búsqueda de cada artículo individual se generen automáticamente a partir del título, la categoría y el resumen del contenido leídos en el documento.
- Añadí un script de auditoría de metadatos de búsqueda que inspecciona todos los artículos individuales y el sitemap en los 9 idiomas, sin registrar manualmente las rutas de los documentos.
- Separé la implementación de producción en Vercel del trabajo de traducción auto‑alojado en Mac, y la configuré para ejecutarse en GitHub‑hosted Actions.
- Configuré `main` (solo código) para desplegarse inmediatamente, y cuando cambien el README o la documentación, el pipeline de traducción multilingüe construirá y desplegará automáticamente la última versión de `main` después de completarse.
- Volví a comparar los SHA‑256 de los 1 570 archivos Markdown originales y la base SQLite comprometida, junto con los tres tablas y el recuento de filas FTS5, y verifiqué la búsqueda JSONL real mediante consultas generadas automáticamente a partir del contenido de los registros.
- Los 60 registros de `docs_chunks`, 60 de `api_mapping` y 2 de `label_prototypes` fueron re‑buscados y todos quedaron en el primer puesto BM25; el registro `api_mapping` con SHA‑256 declarado incorrectamente se excluyó de los candidatos de búsqueda.
- Tomé el proyecto `2d/hexagonal_map` del commit `cae8dc567a56d3e7936f171bcb85f0ccb9634ad0` del repositorio `godotengine/godot-demo-projects` bajo licencia MIT, lo dividí en 134 fragmentos a partir de 6 archivos reales en la GUI del Source Flow Debugger y verifiqué la búsqueda SQLite JSONL.
- Verifiqué que los fragmentos de configuración del proyecto (`Manually editing project.godot`), los fragmentos de movimiento (movimiento 2D y `CharacterBody2D`) y los fragmentos de escena (`TileMapLayer`) aparecieran en los resultados superiores.
- Mejoré la tabla estructural para que solo devuelva registros que tengan una coincidencia directa con `source_api`, `target_api` o una referencia de prototipo, excluyendo aquellos que solo comparten patrones negativos o palabras comunes fragmentadas.
- El endpoint de Qwen estaba temporalmente suspendido, por lo que en esta ejecución solo se inspeccionaron los resultados de búsqueda SQLite; la reevaluación de la versión de Qwen se realizará después de reactivar el endpoint.
- Como `record_embeddings` está vacío, verifiqué hasta la búsqueda lexical/BM25 de SQLite; la estrategia completa F que conecta embedding, reranker y validador Qwen debe probarse end‑to‑end después de generar el índice real.
- Retrospectiva: [docs/retrospectives/2026-07-23.md](docs/es/retrospectives/2026-07-23.md)

### 21 de julio de 2026

- Con el Convertidor Markdown → JSONL avancé la recolección de conversiones de documentación oficial de 1 550 a 1 422 archivos.
- Continué la ejecución del `Qwen Validation Debugger` del caso 46 al 50, revisando el código generado, la inspección del motor Godot 3/4 y los resultados de validación JSONL.
- En el registro de depuración 50 completé el código común y la validación JSONL; la carga dinámica del recurso de escena 48 generó una ruta de recurso fija inexistente, por lo que el motor siguió rechazándolo.
- Al reintentar, transmití el diagnóstico del motor anterior y mejoré el depurador para usar una semilla estable diferente en cada ronda de generación, sin registrar manualmente la sintaxis o respuestas por ítem.
- Cargué el JSONL actual del recolector 8501 en `outputs/godot-rag-sqlite/godot-rag.sqlite3` y cotejé los 1 570 URL originales, dominios y SHA‑256 con sus fuentes de registro.
- Configuré en SQLite las tablas `docs_chunks`, `api_mapping`, `label_prototypes`, el provenance original y el índice de búsqueda FTS5, permitiendo crear instantáneas con el mismo builder antes de que finalice la recolección completa.
- Comparé los volcados de SQLite y la base vectorial con el JSONL listo para subir a Git, conservando el provenance y los registros originales, y elegí SQLite como formato reproducible y compartible sin servidor adicional.
- Inicialmente solo añadí SQLite como artefacto de referencia en Git y mantuve la estrategia F del Source Flow Debugger apuntando a PostgreSQL, lo que provocó inconsistencias al reflejar el mismo JSONL en ambas bases.
- Para eliminar la doble gestión, unifiqué los datos de referencia y el repositorio de ejecución de la estrategia F en un solo SQLite comprometido, y removí la configuración y rutas de migración de PostgreSQL.
- Los candidatos BM25 se leen de SQLite FTS5, se calculan en Node con Okapi BM25, y los embeddings se guardan junto con modelo, dimensión, SHA‑256 del contenido del registro y vector Float32 en `record_embeddings` del mismo SQLite, re‑indexando solo los registros modificados.
- El Source Flow Debugger ahora verifica directamente la revisión, el número de registros y embeddings del SQLite comprometido, y los vectores almacenados se buscan en Node mediante similitud coseno.
- Los volcados de bases vectoriales dependen del modelo de embedding, la dimensión y la implementación del índice, por lo que no se tratan como datos de referencia independientes; si se necesitan, se generan como índices derivados a partir del mismo SQLite.

### 18 de julio de 2026

- Con el Convertidor Markdown → JSONL avancé la recolección de conversiones de documentación oficial de 1 550 a 1 383 archivos.
- Configuré la estrategia F que conecta `BM25 + embedding + reranker + Qwen direct‑evidence validator` en el Source Flow Debugger.
- Añadí la migración del esquema de búsqueda de PostgreSQL y el script de indexado de embeddings, permitiendo inspeccionar candidatos de búsqueda y resultados del reranker en el depurador.
- Ejecuté pruebas E2E de datos sintéticos del `Qwen Validation Debugger` del caso 36 al 45.
- Los candidatos de código común deben pasar todas las inspecciones del motor Godot 3/4 para mantenerse comunes; de lo contrario, se separan por versión.
- Inspeccioné directamente en cada fragmento los códigos generados y los JSONL de `docs_chunks`, `api_mapping`, `label_prototypes`, verificando que los resultados esperados de la validación cruzada Godot 3/4 coincidieran con las respuestas reales.
- Generé JSONL irrelevante en los ítems de prueba con menor superposición de tokens en los títulos, y mejoré la inspección estructural para rechazar comentarios explicativos y símbolos de referencia que no aparecen en el código.
- Mejoré la verificación de la notación API para que, aun cuando incluya descripciones de argumentos, se base en los identificadores y la estructura de llamadas del código objetivo.
- En lugar de registrar manualmente la sintaxis o respuestas por ítem en el prompt, usé solo la estructura observada en el código generado y el JSONL como criterio de inspección.
- Retrospectiva: [docs/retrospectives/2026-07-18.md](docs/es/retrospectives/2026-07-18.md)

### 17 de julio de 2026

- Con el Convertidor Markdown → JSONL avancé la recolección de conversiones de documentación oficial a 1 328 archivos.
- Generé el favicon.
- Mejoré el algoritmo SEO.
- Retrospectiva: [docs/retrospectives/2026-07-17.md](docs/es/retrospectives/2026-07-17.md)

### 15 de julio de 2026

- Hoy trabajé en el autobús que sube a Seúl.
- Basándome en el documento de análisis de código `Qwen Validation Debugger` redactado el 13 de julio, revisé desde el principio la clasificación, generación de código sintético, generación de JSONL y el flujo de validación.
- Al analizar, identifiqué los siguientes problemas:
  - La explicación de la fase de clasificación `common`/`separate` se trasladó tal cual a la entrada de generación de código, lo que permitió que una sintaxis de versión incorrecta se mezclara como base factual en la siguiente fase de generación.
  - No se verificó si el código sintético generado era parseado por el motor Godot, de modo que sintaxis exclusiva de Godot 4 podía aparecer en código de Godot 3 y aun así pasar a la siguiente etapa.
  - Resultó difícil garantizar que el código generado de forma independiente para cada versión mantuviera la misma funcionalidad, flujo de entrada, objetivo y resultados.
  - No se restringieron suficientemente los tipos de campo y la estructura anidada de la respuesta JSONL, lo que permitía la generación de formas diferentes al esquema existente.
  - Al generar JSONL negativo, el código actual podía incluirse, lo que provocaba que el modelo reutilizara directamente la evidencia del código presente.
  - Cuando faltaba una ranura de versión diferente o una evidencia directa previa, se delegaba la decisión al modelo, lo que podía producir un `sí` incorrecto.
  - Falta de limitaciones de reintentos estructurados y restricciones de respuesta para distinguir HTTP 429, 502, 503, 504, cierres de conexión y tiempos de espera.
- En lugar de intentar solucionar solo con ajustes parciales de los prompts, consideré necesario replantear el flujo desde cero, por lo que redacté un nuevo documento que define el orden de entrada, generación, inspección, esquema y juicio para los datos sintéticos E2E.
- Reorganicé el objetivo del `Qwen Validation Debugger` para que, antes de crear el Retriever y el validador, se verifique el E2E con datos sintéticos.
- Separé la descripción del modelo de clasificación de la entrada de generación de código sintético para evitar que se mezcle con la generación de código Godot 3/4.
- Mejoré el proceso para que el código sintético generado no se deje solo al juicio automático de Qwen, sino que se inspeccione inmediatamente con `--check-only --script` en los motores Godot 3/4.
- Modifiqué la generación de JSONL negativo para que no copie el código actual, seleccionando dinámicamente otros ítems de prueba y verificando después si la evidencia directa del código actual se superpone.
- Con el esquema JSONL existente, ahora se inspeccionan los campos obligatorios, tipos, enum y la presencia de campos adicionales; los juicios que pueden decidirse únicamente con la versión y la evidencia textual directa se manejan antes de la llamada al modelo.
- Diseño y registro de pruebas: [docs/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md](docs/es/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md)
- Conecté el dominio `ideaworldlab.com`, adquirido en Cloudflare, al proyecto Vercel y completé la verificación DNS y la emisión del certificado HTTPS.
- Configuré la base SEO/GEO para que las páginas analizadas desde README y docs se reflejen automáticamente en canonical, hreflang, sitemap, robots, Open Graph y JSON‑LD, sin necesidad de registrar cada documento individualmente.
- Registré un sitemap dinámico que incluye coreano, inglés, japonés, chino, portugués (Brasil), español, francés, alemán, ruso y `x-default` en Google Search Console, confirmando que 1 074 páginas de `ideaworldlab.com` fueron reconocidas correctamente.
- Registrado en Google, Bing, Naver y Yandex.
- Baidu requiere número de teléfono y datos regionales de China para registrar sitios, por lo que quedó excluido de esta ronda de registro de motores de búsqueda.
- Retrospectiva: [docs/retrospectives/2026-07-15.md](docs/es/retrospectives/2026-07-15.md)

### 13 de julio de 2026

- Con el conversor Markdown → JSONL, aumenté la cantidad de documentos oficiales convertidos de 1 260 a 1 281.
- Continué el registro en `Qwen Validation Debugger` del número 33 al 35.
- El registro en motores de búsqueda, la corrección del programa de depuración, el cansancio y la insatisfacción con el diseño del sitio web se combinaron, provocando un fuerte burnout y la necesidad de cambiar mi espacio y método de trabajo.
- Redacté un documento de análisis de estructura de código para distinguir si los problemas de `Qwen Validation Debugger` provienen del prompt, del código o de la generación: [docs/observations/2026-07-13-qwen-validation-debugger-code-analysis.md](docs/es/observations/2026-07-13-qwen-validation-debugger-code-analysis.md)
- Hoy solo organicé el `Qwen Validation Debugger`.
- Retrospectiva: [docs/retrospectives/2026-07-13.md](docs/es/retrospectives/2026-07-13.md)

### 12 de julio de 2026

- Desplegué la aplicación de diario de desarrollo multilingüe en Vercel en modo producción.
- Enlace de despliegue: [https://ideaworldlab.com](https://ideaworldlab.com)
- Comencé con el dominio predeterminado de Vercel y luego cambié el enlace oficial a un dominio personalizado.
- Con el conversor Markdown → JSONL, aumenté la cantidad de documentos oficiales convertidos de 1 230 a 1 260.
- El 11 de julio introduje una canalización de traducción automática.
- Retrospectiva: [docs/retrospectives/2026-07-12.md](docs/es/retrospectives/2026-07-12.md)

### 10 de julio de 2026

- Se avanzó la recolección de documentos oficiales JSONL de 1180 a 1230 usando el conversor Markdown → JSONL.
- Se confirmó que la canalización de traducción multilingüe se retrasa más de lo esperado y que la estabilización puede tardar bastante.
- Se probó la canalización de sincronización de documentos multilingües en un repositorio privado, y los criterios establecidos fueron los siguientes.

Criterios de estructura de documentos:

- El documento en coreano se toma como documento base.
- Los documentos multilingües se ubican en la forma `docs/<lang>/...`.
- Las rutas que estaban directamente bajo `docs/` se consideran documentos base en coreano y se trasladan a `docs/ko/...`.
- Los códigos de idioma deben ser códigos estándar como `ja`, `zh`, `pt-BR`, no códigos arbitrarios como `jp` o `ch`.
- El `README.md` raíz se mantiene como documento raíz.
- Las traducciones del README también se tratan como base raíz.
- Evitar que la modificación de `README.md` se propague incorrectamente a modificaciones de archivos dentro de `docs/`.
- Evitar que carpetas de idioma existentes como `docs/en`, `docs/ja` se aniden como `docs/ko/en`.
- En pruebas con archivos comprimidos, solo se extraen y aplican `README` y `docs`.

Criterios de enlaces y rutas:

- Los enlaces internos de README y docs se cambian según el idioma de destino. Por ejemplo, el enlace `docs/ko/...` del README coreano se convierte a `docs/en/...` en el README inglés.
- Las rutas relativas entre documentos dentro de docs también se ajustan al idioma de destino.
- Mantener intactas las rutas de imágenes, enlaces a subdirectorios y rutas relativas durante la traducción/sincronización.
- Los enlaces de idioma en el README deben presentarse de forma que el usuario perciba que puede cambiar o moverse al documento en ese idioma.

Criterios de sincronización automática:

- Cuando se agrega un archivo en `docs/ko`, se crea el archivo correspondiente en los demás idiomas.
- Cuando se elimina un archivo en `docs/ko`, se elimina el archivo correspondiente en los demás idiomas.
- Cuando se modifica un archivo específico en `docs/ko`, solo los archivos correspondientes en los demás idiomas se marcan para regeneración.
- No se traduce todo desde cero cada vez.
- Los archivos/idiomas que ya se tradujeron con éxito no se vuelven a traducir.
- No se eliminan los resultados exitosos aunque haya fallos.
- Solo se eliminan los archivos fallidos y se vuelven a generar en la siguiente ejecución.
- Se omiten las carpetas de idioma que ya coinciden mediante comparación de número de archivos o archivos de versión simples.
- Los archivos de versión usan formas simples como `v1` o un número, en lugar de JSON/ hash complejos.

Criterios de procesamiento de traducción:

- Las traducciones se prueban con la API real.
- No se usa una respuesta simulada de éxito.
- Se determina el tamaño de los fragmentos (chunks) según los límites oficiales de contexto/salida del modelo.
- Se prioriza truncar la salida de traducción para que no supere `max_tokens` respecto al contexto de entrada.
- Se verifica cada fragmento inmediatamente después de traducirlo.
- Las áreas que fallan en la verificación inmediata se colocan en una cola.
- Sólo los fragmentos fallidos en la cola se vuelven a dividir aumentando la profundidad y se re‑traducen/re‑verifican.
- Se evita una arquitectura que solo verifica una vez al final después de combinar todos los fragmentos.

Criterios de verificación:

- Comprobar que no quede texto en coreano en el resultado traducido.
- Verificar que no se hayan eliminado espacios.
- Confirmar que se preserve la estructura Markdown.
- Asegurarse de que se mantengan los fences de código, enlaces, imágenes y encabezados.
- No juzgar solo por la longitud en idiomas que tienden a acortarse, como el chino.
- Revisar el producto final leyendo el texto para detectar anomalías respecto al original.

Criterios de registro de fallos:

- Diferenciar causas de fallos como `HTTP 429`, `504`, `RemoteDisconnected`, `finish_reason=length`, respuestas vacías, etc.
- Registrar en el log el encabezado de respuesta, cuerpo, tiempo de respuesta, nombre del modelo, tamaño de entrada y uso de tokens.
- Evitar que un solo fallo detenga toda la canalización o haga desaparecer los resultados.
- Analizar la causa antes de repetir intentos si los fallos persisten.

Criterios de uso de la API de NVIDIA:

- La canalización de traducción se prueba con la API de NVIDIA.
- `gpt-oss-120b` permite un contexto de entrada de hasta 128 k, pero la política de NVIDIA limita la salida a aproximadamente 4096 tokens.
- Aunque se pueda enviar una gran entrada, la salida puede truncarse por el límite, por lo que el criterio de fragmentado se basa en el límite de salida de 4096 tokens.
- Se intentan hasta 40 llamadas por minuto; si ocurre un error, se aplican políticas de espera/reintento.

Criterios de codificación rígida:

- Se utilizan reglas estructurales como `docs/<lang>`, marcadores, expresiones regulares de enlaces y análisis de fences de código.
- No se sustituyen ni eliminan palabras arbitrariamente.
- No se elimina `example.com` arbitrariamente.
- No se registra cada archivo de documento individualmente mediante su ruta.
- No se forzan sustituciones de expresiones o palabras específicas por razones lingüísticas.

Criterios operacionales:

- Se revisan tanto GitHub Actions como el runner auto‑alojado en Mac.
- En Mac, el flujo incluye commit/push automático al finalizar.
- Se permite visualizar el progreso como en GitHub Actions.
- Los logs deben indicar qué idioma/archivo/fragmento está en proceso.
- Se registran claramente el nombre de la rama, URL de ejecución, causa del fallo y progreso actual.

Además de la traducción, recientemente encontré un documento interesante.

- Se revisó [Pollinations APIDOCS.md](https://github.com/pollinations/pollinations/blob/master/APIDOCS.md#text-generation-api)
- Con `curl` se puede obtener una respuesta de texto sin necesidad de una clave API, y parece que también se pueden generar imágenes.
- Podría ser útil experimentar sin preocuparse por crear una clave API ni por facturación.
- Primero jugué con esto y, después de usarlo un poco más, pienso publicarlo más adelante.

- Se reorganizó la estructura de ranuras JSONL de separación de versiones del **Qwen Validation Debugger**:
  - `docs_chunks` se mantiene como evidencia de explicación de código, conservando ranuras separadas para código Godot 3 y Godot 4, sin relación entre ellas.
  - En lugar de crear JSONL separados para `api_mapping` y `label_prototypes` de Godot 3 y Godot 4, se combinan ambos códigos en un solo JSONL que sirve como evidencia de conversión `3 → 4`.
  - El valor esperado de validación para el JSONL de conversión `3 → 4` es `Sí` para código Godot 3 y `No` para código Godot 4.
  - El valor esperado de validación para el JSONL de conversión sin relación es `No` tanto para código Godot 3 como para Godot 4.
- Retrospectiva: [docs/retrospectives/2026-07-10.md](docs/es/retrospectives/2026-07-10.md)

### 8 de julio de 2026

- Con el Convertidor de Markdown a JSONL se avanzó la recolección de conversiones de documentos oficiales de 1074 a 1180.
- En la madrugada trabajé con un compañero de SSAFY y conversamos sobre filosofía de IA, astronomía y varias hipótesis, lo que me hizo sentir que mi pensamiento se expandió bastante.
- Conversando con el compañero de SSAFY sobre el tema “¿No será la IA igual que los humanos?” reflexionamos comparando el aprendizaje de IA y el aprendizaje humano:
  - El proceso por el cual un bebé aprende el mundo a través de sentidos como visión, audición y olfato me recordó al SFT, y la forma en que los padres corrigen al repetir las mismas palabras me hizo pensar en el DPO.
  - Imaginé que, si se creara una simulación de IA, podría incluir eventos de IA infantil, IA entrenada, eventos de descendencia/extinción/nacimiento, e incluso eventos naturales como la formación de la Tierra, evolución, meteoritos y terremotos.
  - Si todas las IA tuvieran la misma filosofía y reglas de seguridad, podrían converger a un promedio o colapsar; por eso creo que es necesario un ecosistema de IA con filosofías y capacidades diferentes.
  - La pérdida de memoria o demencia en la vejez se puede comparar con las alucinaciones de la IA, y la escritura de diarios, la lectura y la comprensión de contexto se sienten como aprendizaje continuo y corrección de memoria también para los humanos.
- Revisé brevemente los materiales de referencia compartidos por el compañero de SSAFY:
  - [Docusaurus Playground](https://docusaurus.io/docs/playground): página para probar directamente el sitio de documentación de Docusaurus en el navegador.
  - Artículo de DesignCompass sobre Meta Astryx: artículo sobre el sistema de diseño basado en React + StyleX publicado por Meta. Me llamó la atención que es un sistema de diseño pensado para que los agentes de codificación de IA lo comprendan y lo usen fácilmente.
- A medida que el README crece, consideré que la revisión de PR de Qwen podría quedar atrapada leyendo el cuerpo del README y no captar correctamente el contexto del código real.
- Cambié el flujo de trabajo de revisión de PR de Qwen para excluir `README.md` de la entrada de revisión.
- Registré del número 23 al 32 con `Qwen Validation Debugger`.
- Retrospectiva: [docs/retrospectives/2026-07-08.md](docs/es/retrospectives/2026-07-08.md)

### 7 de julio de 2026

- Mientras traducía ayer, se me ocurrió una idea: ¿qué tal si opero mis retrospectivas, registros de fallos y procesos de pensamiento como un sitio multilingüe en Vercel, similar a los de 9 idiomas?
- Por ahora solo lo mantengo como una nota de idea; lo consideraré después de implementar el programa de traducción.
- Con el Convertidor de Markdown a JSONL se avanzó la recolección de conversiones de documentos oficiales de 1040 a 1074.
- Continué hasta el número 23 con `Qwen Validation Debugger` después del 22.
- Retrospectiva: [docs/retrospectives/2026-07-07.md](docs/es/retrospectives/2026-07-07.md)

### 6 de julio de 2026

- Decidimos crear un modelo en Godot y, basándonos en él, desarrollar juegos; por eso anotaremos las palabras clave diarias en [docs/story/README.md](docs/es/story/README.md).
- Con el Convertidor de Markdown a JSONL se avanzó la recolección de conversiones de documentos oficiales de 950 a 1040.
- Registré del número 11 al 22 con `Qwen Validation Debugger` después del 10.
- Intentamos ejecutar el sistema de traducción mediante un workflow de GitHub, pero problemas de límite y tiempos de procesamiento nos obligaron a pasar a ejecución local en MacBook. Sin embargo, al traducir por fragmentos a veces se obtienen respuestas vacías, por lo que la implementación se ha retrasado momentáneamente.
- Retrospectiva: [docs/retrospectives/2026-07-06.md](docs/es/retrospectives/2026-07-06.md)

### 5 de julio de 2026

- Después de aplicar una licencia estricta el 4 de julio, no pude dormir bien y me sentí incómodo, así que ordené mis pensamientos.
- Escribí `idea_world` como un repositorio de hobby, pero me pareció que la advertencia fuerte no coincidía con la naturaleza del repositorio.
- Aproveché esta ocasión para reflexionar y redactar una retrospectiva.
- Con el Convertidor de Markdown a JSONL se avanzó la recolección de conversiones de documentos oficiales de 850 a 950.
- Los modelos de endpoint gratuitos de NVIDIA suelen tener un `max_tokens` de alrededor de 4096, lo que limitó nuestras pruebas del pipeline de traducción.
- Retrospectiva: [docs/retrospectives/2026-07-05.md](docs/es/retrospectives/2026-07-05.md)

### 4 de julio de 2026

- Tengo un fuerte apego a mi trabajo, así que creé un archivo de licencia para proteger el código/documentación/datos del repositorio.
- La licencia raíz se aplica a mis obras originales, mientras que la documentación de Godot y los assets externos siguen sus licencias originales; añadí una notificación separada en [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
- En ese momento temía que mi trabajo fuera reempaquetado bajo otro nombre, pero el 5 de julio decidí suavizar la redacción y enfocarme en la atribución y notificación.
- Próximamente organizaré masivamente documentos como roadmap, retrospectivas, diarios de observación y registros de implementación.
- Basándome en el flujo de traducción de la documentación oficial de GitHub, coloqué temporalmente enlaces multilingües del README en 9 idiomas:
  - Inglés, coreano, japonés, chino simplificado, portugués de Brasil, español, francés, alemán, ruso.
- La pipeline de traducción probada el 3 de julio funcionó razonablemente bien con 4 idiomas; para ampliarla a los 9 será necesario más testing.
- Retrospectiva: [docs/retrospectives/2026-07-04.md](docs/es/retrospectives/2026-07-04.md)

### 3 de julio de 2026

- Vi en Instagram Reels que NVIDIA ofrece APIs de modelo en `https://build.nvidia.com/models`:
  - Al día de hoy, el filtro **Free Endpoint** muestra 78 endpoints gratuitos.
  - Es necesario verificar el alcance real de la gratuidad, los límites de llamadas y las condiciones de uso por modelo.
  - Evaluaremos cómo integrar esto en el flujo de procesamiento de documentación y datos de Godot.
- Dado que hay mucha documentación acumulada, planeamos construir un sistema de traducción automática:
  - Primero debemos diseñar un flujo que permita organizar documentación oficial, retrospectivas y documentos de diseño en varios idiomas.
  - Ese flujo de traducción automática ya se está probando en un repositorio privado.
  - La pipeline de traducción usando la API de modelos gratuitos de NVIDIA funciona parcialmente con secretos de GitHub workflow.
  - Cuando esté completamente estabilizada, la implementaremos; la traducción y sincronización lleva bastante tiempo.
- Con el Convertidor de Markdown a JSONL se avanzó la recolección de conversiones de documentos oficiales de 737 a 850.
- Con el `Qwen Validation Debugger` creado el 30 de junio, validé hasta el ítem 10 de 50 pruebas:
  - En el ítem 1, el validador consideró como “sí” una alternativa de explicación de `docs_chunks` que yo había usado como evidencia.
  - En los ítems 3, 4 y 7, la justificación de migración basada en Godot 3 también se marcó como “sí” en código ya convertido a Godot 4, lo que es problemático.
  - En el ítem 8, un candidato de `docs_chunks` sobre un tema similar se aceptó como “sí” aunque su comportamiento real difiere del código.
  - En lugar de bloquear ciertas cadenas, estamos afinando el prompt de validación para que evalúe con mayor precisión la relación entre el código actual y los candidatos JSONL.
- Retrospectiva: [docs/retrospectives/2026-07-03.md](docs/es/retrospectives/2026-07-03.md)

### 2 de julio de 2026

- No hay retrospectiva separada
- Con el convertidor Markdown → JSONL se incrementó la recolección de documentos oficiales JSONL de 655 a 737
- Por el momento, planeo publicar solo breves registros diarios en lugar de grandes implementaciones
- La recolección se realiza únicamente cuando se activa RunPod

</details>

<details>
<summary>junio de 2026</summary>

### 30 de junio de 2026

- Fue temporada de la Copa del Mundo, y al ver los partidos no pude dormir bien, por lo que no avancé mucho en el trabajo
- La conversión Markdown → JSONL en `localhost:8501` está actualmente en alrededor de 655 documentos
- Hoy me concentré en crear y pulir una herramienta sencilla de depuración de pruebas de validación, más que en una gran recolección/entrenamiento
- Definí la estrategia de la herramienta de depuración de pruebas de validación y desarrollé la herramienta web `Qwen Validation Debugger`
  - La ruta de ejecución es `tools/qwen-validation-debugger`
  - El comando local es `npm run validation-debug:debug`
  - La URL base es `http://127.0.0.1:8520/`
- El 28 de junio probé crear manualmente fragmentos de código Godot y JSONL con el chatbot Qwen y realicé validaciones de “sí”/“no”
  - Este método demostró ser posible, pero a medida que aumentan los ítems, la copia/pegado y la comparación de resultados se vuelven excesivas
  - En particular, hay que probar las tres tablas `docs_chunks`, `api_mapping` y `label_prototypes`; si es sintaxis común se requieren 6 ranuras, y si está separada por versiones, 12 ranuras, lo que complica mucho la gestión manual
- La herramienta carga una muestra de 50 ítems de prueba de Godot y, para cada ítem, Qwen etiqueta si es sintaxis común o si está separada para Godot 3/4
  - Si es sintaxis común, genera un solo código común
  - Si hay diferencia de versión, genera tanto el código para Godot 3 como para Godot 4
  - Luego crea automáticamente las ranuras JSONL correspondientes a cada tabla
- Confirmé nuevamente que no se pueden agrupar `docs_chunks`, `api_mapping` y `label_prototypes` bajo un único “sí/no”
  - `docs_chunks` sirve como evidencia de descripción de código, por lo que si coincide directamente con el código se marca como “sí”
  - `api_mapping` y `label_prototypes` son evidencia de origen de migración; a menudo, el código ya aplicado en Godot 4 o la sintaxis común se marca como “no”
  - Por eso dividí los nombres de ranura en `evidencia de descripción`, `descripción irrelevante`, `requiere conversión`, `ya aplicado`, `común/innecesario`, `conversión irrelevante`
- El cambio más importante al crear la herramienta fue separar el `código base para generación de JSONL` del `código objetivo de validación`
  - Inicialmente, los JSONL generados con código de Godot 3 se validaban solo contra código de Godot 3, y los de Godot 4 solo contra código de Godot 4
  - Pero en la práctica también hay que comprobar si un JSONL basado en Godot 3 produce “no” cuando se aplica al código de Godot 4
  - Así que añadí botones separados de `validación de código Godot 3` y `validación de código Godot 4` para cada ranura, y guardo los resultados por separado
- Después de crear la herramienta, la productividad de desarrollo mejoró notablemente
  - Antes, tenía que pedir a Qwen cada vez el código y el JSONL, volver a pegarlos en el prompt, validar y comparar mentalmente la respuesta esperada
  - Ahora la selección de ítems, el etiquetado, la generación de código, la generación de JSONL, la validación cruzada Godot 3/4 y la revisión del prompt/respuesta cruda se realizan en una sola pantalla
  - Más que producir rápido y mucho, lo más valioso es no confundirse sobre qué criterio se usó para generar y contra qué código se validó
  - Al repetir los 50 ítems de prueba, se reduce la carga cognitiva del desarrollador, lo que permite detectar patrones de falla más rápidamente
- Con esta herramienta se puede observar directamente en pantalla qué prompt se envía, el orden de llamadas para la generación/validación masiva de JSONL, y cómo se estructuran tanto el prompt de validación como el prompt de solicitud
  - Las respuestas esperadas se fijan según el etiquetado y la naturaleza de la ranura, evitando confusiones entre “sí” y “no”
  - Los resultados aparecen inmediatamente por ranura, facilitando la identificación rápida de combinaciones de código y JSONL que fallan
  - Incluso si una falla se debe al prompt, el prompt usado queda visible en pantalla, lo que simplifica su corrección posterior
- Ahora que la herramienta está bastante avanzada, planeo reducir el ritmo, enfocarme en refinar lentamente los criterios de validación en lugar de forzar un aumento de volumen
- Documento de registro: [Qwen Validation Debugger estrategia e implementación registro](docs/es/roadmaps/2026-06-30-validation-debug-strategy.md)
- Retrospectiva: [docs/retrospectives/2026-06-30.md](docs/es/retrospectives/2026-06-30.md)

### 28 de junio de 2026

- Hoy el objetivo es decidir qué flujo elegir entre varias alternativas de búsqueda/validación
  - Manteniendo `chunkText` como entrada tal cual, debemos determinar cómo combinar BM25, búsqueda de texto completo de PostgreSQL, embedding, reranker y el validador de evidencia directa de Qwen
  - Al principio no había un diseño definitivo; se había reunido información sobre los pros y contras de cada método de búsqueda obtenidos mediante ChatGPT y ejemplos de respuestas `sí`/`no` como material de decisión
  - Posteriormente, basándonos en simulaciones de cada alternativa y una tabla comparativa integral, se decidió adoptar prioritariamente la estrategia F
  - La estrategia F consiste en conectar `BM25 + embedding + reranker + validador de evidencia directa de Qwen`
  - Es decir, se usa `chunkText` como entrada de búsqueda, se amplían los candidatos con BM25 y embedding, luego se reordenan con el reranker y, al final, Qwen verifica si el JSONL encontrado constituye una evidencia directa que coincida con el fragmento de código actual
  - La siguiente validación será probar Qwen con `docs_chunks`, `api_mapping` y `label_prototypes`, 50 ejemplos por tabla
  - En cada tabla se tomarán alrededor de 50 muestras, divididas en casos relevantes y no relevantes, para observar cómo se diferencian las respuestas `sí` y `no`
  - Esta prueba no solo verifica que la búsqueda funcione, sino que también comprueba si el validador de evidencia directa de Qwen acepta o descarta el JSONL como evidencia válida para el fragmento de código
  - Al hacerlo manualmente, la cantidad de pruebas a ejecutar resultó mucho mayor de lo esperado
  - Se crearon 50 ítems de prueba para Godot, y cada ítem requiere revisar las tres tablas: `docs_chunks`, `api_mapping` y `label_prototypes`
  - Si la función es común, se crea un fragmento de código Godot y se generan datos esperados `sí`/`no` para cada tabla; luego se inserta el prompt + código de prueba + los 6 datos para observar el patrón de respuesta
  - Si la función no es común, se deben crear códigos separados para Godot 3 y Godot 4, duplicando prácticamente el trabajo
  - Para resumir los resultados más adelante con métricas de clasificación como F1‑score, será necesario registrar manualmente el resultado true/false de cada caso
  - Por eso se consideró imposible terminar los 50 ítems en un día; el objetivo de hoy se redujo a **5** ítems
  - Después de completar los 5, en lugar de seguir aumentando la cantidad de pruebas, se analizarán primero los patrones de respuesta `sí`/`no` obtenidos hasta ahora
  - En la práctica se ejecutaron 5 de los 50 ítems
  - Aunque solo fueron 5, se observó que el flujo de respuestas difiere entre el JSONL generado con base en Godot 3 y el generado con base en Godot 4
  - En particular, en código con diferencias de versión, el JSONL de Godot 3 puede producir `sí` al evaluar código de Godot 4 por coincidencias de cadenas comunes o motivos de migración, y viceversa, si el JSONL de Godot 4 se usa sobre código de Godot 3 y aparecen cadenas de origen/objetivo mezcladas, el resultado puede ser ambiguo
  - Por lo tanto, en pruebas futuras no solo se verificará si las 6 respuestas son `sí`/`no`, sino que primero se distinguirá si se trata de una sintaxis común o una diferencia de versión, y se registrará la respuesta cruda separando `versión base para generar JSONL` y `versión del código evaluado`
  - Este proceso implica no solo ajustar el prompt de validación, sino también modificar la estrategia de prompting y la de recolección de datos
  - En adelante, al crear JSONL se deberá separar claramente los criterios de recolección/generación para: sintaxis común, evidencia exclusiva de Godot 3, evidencia exclusiva de Godot 4 y evidencia bidireccional de migración
  - Mientras tanto, la conversión de la documentación oficial de Markdown a JSONL continúa; hasta hoy se han convertido aproximadamente 600 de los 1 570 documentos Markdown totales
  - Registro de pruebas: [Lista de verificación de pruebas de coincidencia de código JSONL de Qwen Godot](docs/es/observations/2026-06-28-qwen-godot-code-jsonl-test-checklist.md)
  - Referencia de esquema: [Esquema y uso de JSONL para pruebas de Qwen](docs/es/observations/2026-06-28-qwen-jsonl-schema-reference.md)
  - Nota de investigación: [Memo de alternativas de búsqueda Retriever con ChatGPT](docs/es/observations/2026-06-28-retrieval-alternatives-chatgpt-note.md)
  - Documento de descomposición para referencia: [Documento de descomposición de alternativas de búsqueda Retriever](docs/es/observations/2026-06-28-retrieval-alternatives/README.md)
  - Documentación detallada por alternativa: [A full‑text actual](docs/es/observations/2026-06-28-retrieval-alternatives/02-option-a-current-full-text.md), [B solo BM25](docs/es/observations/2026-06-28-retrieval-alternatives/03-option-b-bm25-only.md), [C solo embedding](docs/es/observations/2026-06-28-retrieval-alternatives/04-option-c-embedding-only.md), [D BM25 + embedding](docs/es/observations/2026-06-28-retrieval-alternatives/05-option-d-bm25-embedding.md), [E perfil de consulta Qwen](docs/es/observations/2026-06-28-retrieval-alternatives/06-option-e-qwen-query-profile.md), [F reranker + validador](docs/es/observations/2026-06-28-retrieval-alternatives/07-option-f-reranker-validator.md)
  - Retrospectiva: [docs/retrospectives/2026-06-28.md](docs/es/retrospectives/2026-06-28.md)

### 27 de junio de 2026

- Al volver a leer el [docs/roadmaps/2026-06-26-source-to-ast-input-flow.md](docs/es/roadmaps/2026-06-26-source-to-ast-input-flow.md) que escribí el día 26, juzgué que la consistencia del documento era insuficiente
  - En lugar de simplemente añadir contenido, considero necesario un documento que, a fecha del 27, reorganice el mismo tema
  - Por eso creé el [docs/roadmaps/2026-06-27-source-to-ast-input-flow.md](docs/es/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- El documento del día 27, redactado inicialmente, contenía muchas descripciones de objetos y estructuras, lo que dificultaba rastrear cómo fluía realmente la entrada
  - Luego, basándome en la retroalimentación del PR, redefiní la dirección del documento
  - Modifiqué el formato para describir específicamente, en la entrada expandida con `# <ruta relativa>`, qué línea de qué archivo se envía al AST Parser
  - Al estilo de E020‑E034 en `player.gd`, organicé el flujo basándome en rangos de líneas reales, indicando cómo esa parte del texto pasa a la búsqueda del Retriever y a la evaluación del LLM
  - La ruta del archivo sirve solo para rastreo; el Retriever solo recibe el `chunkText` del fragmento de código/texto, y fijé nuevamente ese criterio
- `docs_chunks`, `api_mapping` y `label_prototypes` se buscan de la misma manera sin tratamiento especial, y el LLM vuelve a validar los candidatos de búsqueda
- El objetivo del trabajo de hoy era, antes de la implementación real, fijar por escrito cómo la entrada y la salida se conectan en cada punto, para evitar que la IA cambie rangos arbitrariamente o describa estructuras de forma abstracta
  - Hoja de ruta: [Flujo de rastreo de líneas desde la entrada de código hasta AST y Retriever](docs/es/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- Implementé la herramienta web **Source Flow Debugger** para verificar el flujo descrito en el documento
  - Se ejecuta localmente en `http://127.0.0.1:8010/` y permite inspeccionar directamente la entrada del proyecto Godot
  - La entrada del proyecto expandida con `# <ruta relativa>` se divide nuevamente por archivo; los `.gd` se convierten en chunks de tipo AST y los `.godot` y `.tscn` en chunks directos
  - Con un pequeño proyecto Godot, confirmé que se descompone en `5 files`, `14 chunks`, `AST 9`, `Direct 5`
  - Archivos como [README.md](README.md) se excluyen en modo source‑analysis y se muestra en pantalla el hecho y la razón de la exclusión
- Añadí una UI de depuración por chunk
  - Debajo de cada chunk coloqué los botones `docs_chunks 검색`, `api_mapping 검색`, `label_prototypes 검색`, `Validate JSONL`
  - En lugar de una casilla global, la búsqueda por tabla se realiza justo bajo el chunk actual
  - La entrada al Retriever muestra solo `{ "chunkText": "..." }`, excluyendo ruta de archivo, número de línea y prompt
  - La validación con Qwen se usa únicamente en la fase `prompt + chunkText + retrieved JSONL`
- Corrigí los problemas encontrados al usar el depurador web
  - Eliminé la inserción automática de código de muestra de Godot al cargar la página
  - Al volver a subir el mismo archivo o carpeta, el evento `change` del navegador se dispara nuevamente al vaciar el valor del input al hacer clic
  - Añadí `cache-control: no-store` a las respuestas de archivos estáticos para que no queden scripts JS antiguos durante el desarrollo
  - En la ruta de búsqueda de PostgreSQL, protegí la llamada `client.end()` para que la limpieza sea segura incluso si falla la creación/conexión del cliente
- Guardé los resultados de la implementación en un documento separado con capturas de pantalla
- Registro de implementación: [Source Flow Debugger registro de implementación](docs/es/roadmaps/2026-06-27-source-flow-debugger-implementation.md)
- Captura: [Source Flow Debugger Godot pantalla de análisis](docs/es/roadmaps/images/2026-06-27-source-flow-debugger-godot-analysis.png)
- Considero que, por ahora, la descomposición por chunks está razonablemente lograda; el próximo objetivo es definir cómo realizar la búsqueda en la base de datos
  - Necesitamos verificar, usando solo `chunkText`, qué candidatos JSONL devuelven `docs_chunks`, `api_mapping` y `label_prototypes`
  - También debemos determinar, en la fase de validación con Qwen, cómo juzgar y descartar los JSONL que no estén relacionados con el chunk actual
- Antes de integrar la búsqueda en la base de datos, experimenté con GPT creando JSONL relacionados y no relacionados con chunks de Godot de demostración, y diseñé prompts de coincidencia de evidencia
  - Al principio, al preguntar “¿Este JSONL contiene contenido que corresponde al código fuente? Responde solo sí o no”, tanto los JSONL relevantes como los irrelevantes respondían “sí”
  - Luego limité la respuesta afirmativa a que al menos uno de `source_api`, `source_pattern`, `match_terms`, `required_when_seen_in_code`, `before_code` coincidiera literalmente con la cadena SOURCE_CODE o la llamada a la API
  - Evitamos que la similitud semántica amplia o el conocimiento previo del LLM sobre Godot influyan; solo se consideran las cadenas presentes en el JSONL. Los JSONL relevantes dan “sí”, los irrelevantes “no”
  - Este experimento mostró que, después de la búsqueda en la base de datos, la fase de validación con Qwen debe juzgar primero si el JSONL contiene evidencia textual que coincida directamente con el chunk actual, no una “similitud de significado plausible”
- Diario de observación: [JSONL Diario de observación basado en el estado de recolección para la selección del repositorio de pruebas](docs/es/observations/2026-06-27-jsonl-repository-selection-observation.md)
- Diario de observación: [Observación del prompt de coincidencia de evidencia](docs/es/observations/2026-06-27-jsonl-evidence-matching-prompt-observation.md)
  - Retrospectiva: [docs/retrospectives/2026-06-27.md](docs/es/retrospectives/2026-06-27.md)
- Mañana crearé varios conjuntos de demo de chunks de Godot con JSONL relacionados y no relacionados, para probar repetidamente cómo Qwen decide “sí” o “no” basándose en la evidencia

### 26 de junio de 2026

- Basándome en [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/es/roadmaps/2026-06-25-source-analysis-scoring-architecture.md), estructuré el flujo que lleva el prompt y el código fuente al AST Parser
  - El prompt no es objeto de análisis sintáctico del AST, sino que se separa para orientar la intención del análisis y la dirección de la evaluación del Retriever/LLM
  - El AST Parser recibe el código fuente, la ruta del archivo, el tipo de archivo y metadatos como el hash original del código
  - El Retriever debe buscar en la base de vectores usando API, símbolos, identificadores y la intención del prompt extraídos del fragmento de código, no la ruta del archivo
  - El documento redactado hoy necesita una revisión mañana. En particular, hay que confirmar que los límites entre fragmentos de AST, chunks directos, consultas del Retriever y metadatos de rastreo se mantengan consistentes en todo el documento
  - Hoja de ruta: [Flujo que lleva la entrada de código fuente al análisis AST](docs/es/roadmaps/2026-06-26-source-to-ast-input-flow.md)
  - Retrospectiva: [docs/retrospectives/2026-06-26.md](docs/es/retrospectives/2026-06-26.md)

### 25 de junio de 2026

- Reorganicé el papel de `docs_chunks`, `api_mapping` y `label_prototypes` en la canalización de análisis de código fuente de Godot
  - `docs_chunks` se usa en el flujo de datos para generar descripciones de código. Busca fragmentos de la documentación oficial basándose en AST/fragmentos de código y prompts, descarta evidencias irrelevantes y crea JSONL de descripciones.
  - `api_mapping` es el objetivo donde se almacena cómo cambian los nombres de funciones, clases y símbolos de Godot 3 a Godot 4.
  - `label_prototypes` es el objetivo donde se guardan patrones de transformación para casos en los que no solo cambia el nombre, sino que también cambian por completo el modo de uso de la función, la composición de argumentos y los patrones de llamada.
- Documenté la estructura que analiza proyectos de GitHub o el sistema de archivos local por fragmentos de AST/código, llama al Retriever necesario y luego invoca a Qwen 3.6 bajo demanda
  - La documentación Markdown oficial se clasifica según su naturaleza: el cuerpo explicativo va a `docs_chunks`, los cambios de nombre/símbolo a `api_mapping`, y los cambios de modo de uso/patrón de llamada a `label_prototypes`. Cada uno se guarda como JSONL.
  - Los resultados de búsqueda del Retriever por fragmento, la verificación del LLM y los resultados aprobados por el Validador se almacenan en un flujo JSONL/base de datos de puntuaciones.
  - Las columnas, el método de agregación y las etiquetas de clasificación de la base de datos de puntuaciones aún no están definidas; por ahora solo funciona como repositorio de resultados preliminares antes de la clasificación del sistema de archivos.
  - En el futuro, los archivos clasificados servirán como fuente para diseñar SFT y DPO.
  - Al documentar el método de clasificación del LLM, descubrí que, contrariamente a lo solicitado, el LLM estaba enviando solo los primeros 3000 caracteres del Markdown en lugar del documento completo; lo corregí para que envíe todo el Markdown.
  - Esta tarea confirmó que la documentación no es solo un registro, sino también un proceso de verificación del comportamiento real del código.
  - Durante la conversión de Markdown a JSONL, el servidor RunPod se detuvo inesperadamente; al volver a lanzar la aplicación Streamlit, observé que el estado previo no se reinicializó y la conversión continuó.
  - Tras reiniciar la aplicación, los archivos que estaban en proceso volvieron a `pending`; al reanudar, la aplicación reutilizó los resultados de clasificación existentes y continuó desde el mismo archivo.
  - Para trabajos de conversión prolongados, concluí que es necesario configurar alertas que avisen temprano sobre la finalización o la falta de respuesta del servidor RunPod.
  - Hoja de ruta: [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/es/roadmaps/2026-06-25-source-analysis-scoring-architecture.md)
  - Hoja de ruta: [docs/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md](docs/es/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md)
  - Hoja de ruta: [docs/roadmaps/2026-06-25-qwen-pr-review-workflow.md](docs/es/roadmaps/2026-06-25-qwen-pr-review-workflow.md)
  - Diario de observaciones: [docs/observations/2026-06-25-qwen-markdown-classification-observation.md](docs/es/observations/2026-06-25-qwen-markdown-classification-observation.md)
  - Retrospectiva: [docs/retrospectives/2026-06-25-source-analysis-scoring.md](docs/es/retrospectives/2026-06-25-source-analysis-scoring.md)

### 22 de junio de 2026

- Añadí la configuración de PostgreSQL local para el clasificador RAG de la documentación oficial de Godot
  - Documenté cómo ejecutar un contenedor `pgvector/pgvector:pg16` mediante Docker Compose.
  - La columna de payload de la base de datos se alinea con los nombres de campo de `docs_chunks.jsonl`, `api_mapping.jsonl` y `label_prototypes.jsonl`.
  - Definí tablas `docs_chunks`, `api_mapping`, `label_prototypes` y `ingest_reports`, así como índices para búsquedas por keyword/exact.
  - Dejé la columna de embedding abierta; el índice vectorial real se creará en una migración posterior, una vez confirmadas las dimensiones del modelo de embeddings.
  - Documentación de la configuración: [docs/database/2026-06-22-local-postgres-setup.md](docs/es/database/2026-06-22-local-postgres-setup.md)
- Registré una retrospectiva del proceso de conversión de Markdown a JSONL y la preparación para la inserción en la base de datos local
  - En lugar de volcar directamente el Markdown oficial en la base de datos, lo convierto a JSONL intermedio para previsualizar y validar.
  - Divido los resultados en `docs_chunks`, `api_mapping` y `label_prototypes`, y los estructuro de forma que sea fácil insertarlos en PostgreSQL local.
  - Retrospectiva: [docs/retrospectives/2026-06-22.md](docs/es/retrospectives/2026-06-22.md)
- Documenté por qué publiqué el repositorio y luego lo volví a poner privado, y reflexioné sobre la publicación
  - Me sentía inseguro respecto a mi nivel actual, por lo que publicar resultaba intimidante, pero consideré que compartir el registro podría servir de base para otros y acelerar mi propio crecimiento.
  - También incluí el plan de desplegar un endpoint LLM local en un entorno Oracle Cloud de 24 GB VRAM para integrarlo con flujos de trabajo de GitHub y automatizar revisiones de PR.
  - Decidí posponer la automatización de revisiones de PR basada en LLM debido a la pérdida de la cuenta de Oracle Cloud y a la complejidad de la configuración de RunPod.
- Las tareas restantes para hoy se centrarán en convertir aproximadamente 1 500 archivos Markdown de la documentación oficial a JSONL y cargarlos en la base de datos local
  - La conversión de un solo archivo lleva más tiempo de lo esperado, así que no estoy seguro de poder terminar los 1 500 antes de que termine el día.
  - Según los registros actuales, en aproximadamente 1 hora 9 min se han procesado 39 archivos `done` y 4 `deferred`, totalizando 43 archivos.
  - La velocidad media es de ~1,6 min por archivo; para los 1 570 archivos estimados se necesitarían alrededor de 42 horas de cálculo.
- Para mañana y pasado mañana probablemente no habrá tiempo, así que planifiqué la validación que seguirá
  - Inyectaré los JSONL ya generados en PostgreSQL local y verificaré que sean consultables.
  - Según el flujo de trabajo de [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/es/roadmaps/2026-06-21-initial-rag-classifier-architecture.md), probaré en un script Python pequeño: código fuente → AST Parser → Retriever → evidence JSONL → llamada a la API de Qwen 3.6.
  - De vez en cuando revisaré cómo Qwen 3.6 responde basándose en la evidencia proporcionada por el Retriever.

### 21 de junio de 2026

- Sentí la necesidad de reescribir toda la arquitectura del agente Godot LLM/RAG/SWE  
  - Hasta ahora, los trabajos parciales y los entregables surgieron primero, lo que hizo que el criterio global se tambaleara  
  - Decidí que primero debemos reorganizar toda la arquitectura en conjunto y, luego, diseñar por separado la arquitectura detallada de cada paso  
  - Planeo dividir el flujo que va desde la recolección de datos, análisis de la documentación oficial, chunking, RAG, etiquetado, SFT/DPO, hasta el agente SWE en etapas separadas y volver a estructurarlo  
- Documenté el esquema y la arquitectura del clasificador RAG de la documentación oficial de Godot como documento principal del roadmap  
  - Definí el criterio para convertir los archivos Markdown originales en `outputs/godot_docs_full/pages` a JSONL  
  - Documenté el borrador de las tablas PostgreSQL `docs_chunks`, `api_mapping`, `label_prototypes` y la estrategia de índices  
  - Registré la separación de responsabilidades y el orden de inyección del AST Parser, Retriever, Validator y Qwen 3.6  
  - Roadmap: [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/es/roadmaps/2026-06-21-initial-rag-classifier-architecture.md)  
- Registré como retrospectiva la conversación con Qwen sobre la dirección para implementar un convertidor Markdown → JSONL  
  - Más allá de un simple convertidor CLI, se necesita carga web, ingreso de clave API, verificación de diff de conversión, validación de esquema y enrutamiento a múltiples tablas  
  - Señalé que un archivo Markdown puede mapearse simultáneamente a `docs_chunks`, `api_mapping` y `label_prototypes`  
  - Retrospectiva: [docs/retrospectives/2026-06-21.md](docs/es/retrospectives/2026-06-21.md)

### 20 de junio de 2026

- Decidimos pensar en criterios de defensa para evitar la recolección de datos maliciosos durante el proceso de recopilación  
  - Como el código o la documentación generados por IA pueden contener caracteres ASCII modificados, caracteres Unicode confusos, caracteres de control invisibles o cadenas ofuscadas, debemos considerar cómo detectarlos y normalizarlos en la fase de recolección  
  - Concluímos que, más que simplemente acumular muchos datos de GitHub, es crucial establecer primero criterios para filtrar datos maliciosos, contaminados u ofuscados  
- Por problemas de condición, el trabajo podría retrasarse un poco durante un tiempo

### 18 de junio de 2026

- Ayer bebí alrededor de 1 litro de café en una cafetería y hoy me sentí muy mal, lo que me impidió codificar correctamente  
- Eliminé todos los entregables de chunking/post‑procesamiento de Godot RAG creados el 17 de junio de la línea base  
  - Borré `docs_chunks.jsonl` v1, `docs_chunks_v2.jsonl` v2 y los entregables de catálogo/índice/mapeo v3/v3.1  
  - También eliminé los scripts preliminares de chunking/post‑procesamiento/validación y el borrador inicial del chat/index RAG  
  - Dejé `work/godot_rag/` vacío por ahora, para no usar los entregables incorrectos como referencia  
- Registré la razón de la limpieza como retrospectiva  
  - Determiné que el problema fue haber iniciado el chunking antes de analizar suficientemente la estructura original de la documentación oficial  
  - El objetivo de basarse en toda la documentación oficial de Godot se contaminó al enfocarse en “API MVP” elegidas arbitrariamente por el LLM y en direcciones de codificación dura/over‑engineering  
  - Señalé que, sin mi instrucción, ChatGPT/Codex redujo el alcance arbitrariamente o asumió que había una respuesta antes de que el paso terminara, generando entregables adicionales  
  - Concluí que cuando se mezclan los productos del LLM, candidatos regex, referencias de la documentación oficial y reglas aprobadas por el usuario, no pueden usarse como criterio para etiquetadores o clasificadores RAG  
- Volví a registrar los puntos débiles de la arquitectura actual  
  - La capa de análisis estático es débil  
  - No hay validación basada en AST/parsers de GDScript  
  - El grafo de dependencias del proyecto Godot es insuficiente  
  - La validación de ejecución/sintaxis es limitada  
  - La taxonomía de etiquetas sigue siendo gruesa  
  - La distinción de procedencia entre los productos del LLM y las respuestas verificadas es escasa  
  - El diseño para prevenir fugas y eliminar duplicados es insuficiente  
- Reorienté la siguiente dirección de trabajo hacia el análisis del origen `godot_docs_full`  
  - En lugar de volver a crear RAG o catálogos de inmediato, analizaremos primero `outputs/godot_docs_full/pages` directamente  
  - Necesitamos verificar qué estructura Markdown tienen los documentos de referencia de clases, migraciones y tutoriales  
  - Según la estructura de la documentación oficial de Godot, debemos rediseñar qué unidad de chunk usar: por página, por sección o por miembro de API  
  - También concluí que antes del chunking debemos definir los criterios del informe de validación  
- Retrospectiva de desarrollo: [docs/retrospectives/2026-06-18-godot-rag-reset.md](docs/es/retrospectives/2026-06-18-godot-rag-reset.md)

### 17 de junio de 2026

- Reorganicé la dirección del modelo de codificación de Godot 4 desde un aprendizaje simple de preguntas‑respuestas a una perspectiva de entrenamiento de trayectoria de agente SWE
  - Determiné que con solo pequeñas instrucciones Q&A es difícil manejar solicitudes a nivel de proyecto como “crea un mapa”.
  - Concluí que un agente de codificación real necesita una trayectoria que incluya exploración del repositorio, selección de archivos relevantes, modificación de código, pruebas/validación y generación de parches.
  - Registré palabras clave relacionadas: `Long-context repository-level software engineering agent training`, `SWE-agent trajectory training`.
  - Como casos de referencia enumeré: SWE-agent trajectories, SWE-smith, SWE-Gym, CoderForge-Preview, ACC, RepoBench/CrossCodeEval/RepoCoder, aiXcoder CoLT, godot-dodo, wallstoneai dataset.
- Documenté todo el roadmap de desarrollo del LLM de Godot en imágenes y texto
  - Estructuré el flujo completo como `datos → chatbot RAG de primera fase → SFT → DPO → agente SWE`.
  - Dividí desde la fase de preparación Stage 0 hasta la mejora continua Stage 6, cubriendo recolección/estructuración de datos, chatbot RAG de primera fase, etiquetado de datos, entrenamiento del modelo, desarrollo del agente SWE y operación/re‑entrenamiento.
  - El punto clave es crear primero un chatbot RAG de primera fase como experto en la documentación de Godot, usar ese chatbot para etiquetar y procesar datos de GitHub, y luego expandir a entrenamiento del modelo y agente SWE.
- Añadí una nota sobre la estructura de generación de datos basada en el juzgador RAG de Godot
  - En lugar de delegar la decisión final de la etiqueta al LLM, la etiqueta y su verificación son determinadas por la tubería del sistema.
  - El LLM solo asume roles auxiliares de generación, como código corregido, explicaciones, preguntas/respuestas SFT, respuestas negativas DPO y borradores de parches.
  - Registré el flujo que parte de la extracción de símbolos, búsqueda, puntuación de etiquetas y ensamblaje/validación JSONL, usando bases de datos de mapeo API, vectores de documentación oficial y prototipos de etiquetas.
  - Clasifiqué los ocho tipos de datos objetivo: clasificación de versiones, mapeo API, corrección de migraciones, instrucción SFT, preferencia DPO, explorador de repositorios, generación de parches y verificación de metadatos.
- Preparé una nota separada sobre el flujo MVP que conecta el juzgador RAG de Godot con el modelo de codificación Qwen 3.6
  - Documenté el proceso desde la preparación del documento original `godot_docs_full.zip`, el chunking inicial con `chunk_docs.py`, el post‑procesamiento específico de Godot y la construcción de la infraestructura de búsqueda local.
  - Describí la combinación de Vector DB, índice de palabras clave, reranker, base de datos de mapeo API y base de datos de prototipo de etiqueta para que el sistema decida las etiquetas.
  - Después de estructurar los datos de GitHub, se ejecuta el juzgador RAG y el LLM solo asume roles auxiliares (código corregido, explicación, muestras QA, etc.).
  - En la primera fase SFT con Qwen 3.6, el objetivo es priorizar Godot 4, generar salida básica de GDScript y rechazar la API de Godot 3; luego se avanza a DPO y expansión al agente SWE.
- Resolví el problema de reflejo del “grass” de GitHub ajustando la configuración de autor/email de Git
  - Cambié la configuración global de Git a `yyeongjin <appsky1888@gmail.com>`.
  - Detecté que los correos de autor/committer en el historial `main` estaban mezclados entre correo local, correo de Naver y correos noreply de GitHub.
  - Uniformé autor/committer del historial `main` a `yyeongjin <appsky1888@gmail.com>` y lo sincronizé con el remoto.
  - Guardé el estado previo en la rama de respaldo local `backup/before-author-email-rewrite-2026-06-17`.
- Documentos
  - Nota de investigación: [docs/research-notes/2026-06-17-swe-agent-trajectory-keywords.md](docs/es/research-notes/2026-06-17-swe-agent-trajectory-keywords.md)
  - Nota de investigación: [docs/research-notes/2026-06-17-godot-rag-labeler-data-generation.md](docs/es/research-notes/2026-06-17-godot-rag-labeler-data-generation.md)
  - Nota de investigación: [docs/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md](docs/es/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md)
  - Roadmap: [docs/roadmaps/2026-06-17-godot-llm-roadmap.md](docs/es/roadmaps/2026-06-17-godot-llm-roadmap.md)
  - Retrospectiva de desarrollo: [docs/retrospectives/2026-06-17-godot-rag-judge.md](docs/es/retrospectives/2026-06-17-godot-rag-judge.md)

### 14 de junio de 2026

- En el autobús que subía a Seúl, volví a organizar mis dudas sobre el conjunto de datos/pipeline RAG de Godot 4
  - Antes pensaba en rastrear la documentación oficial de Godot, convertir proyectos de GitHub a formatos `md` y `jsonl`, y usar un chatbot RAG para determinar si se trata de Godot 3 o 4.
  - Sin embargo, me surgió la duda de si realmente se puede colocar todo el contexto del proyecto y los fragmentos de documentación oficial encontrados en una sola entrada al modelo.
- Reflexioné sobre los límites del contexto de entrada al crear un chatbot RAG
  - Un proyecto de GitHub incluye README, estructura de directorios, varios archivos `.gd`, archivos de escena y rutas de recursos.
  - Si a eso se añaden los fragmentos de documentación oficial obtenidos mediante RAG, el tamaño de la entrada crece mucho; por lo tanto, diseñar qué archivos y fragmentos seleccionar es más importante que simplemente acumular documentos.
- Planteé preguntas sobre la forma del conjunto de datos de preguntas/respuestas
  - Una solicitud como “crea un mapa” no siempre se resuelve con una única pieza de código.
  - En la práctica se requieren varios pasos de razonamiento: comprender la estructura del proyecto, identificar los assets a usar, analizar el estilo de código existente, revisar la sintaxis de Godot 4 y decidir qué archivos modificar.
  - Por ello, me cuestioné si basta con incluir solo el código final en el conjunto de datos de instrucciones, o si también es necesario registrar los procesos de exploración y decisión.
- Consideré la posibilidad de que el peso del pre‑entrenamiento en Python vuelva a dominar al procesar por chunks
  - Incluso si se pide “crea un mapa con Godot 4”, el modelo podría volver a favorecer pesos pre‑entrenados centrados en Python al leer el proyecto y la documentación por chunks.
  - Sentí la necesidad de inyectar fuertemente el contexto de Godot 4 al inicio del prompt y filtrar de manera más estricta en la fase de pre‑procesamiento para evitar que se mezclen código de Godot 3 o respuestas al estilo Python.
- Resumen del día
  - RAG o el rastreo por sí solos no son la solución; lo crucial es diseñar cómo el modelo leerá el contexto real de la solicitud y qué juicios realizará.
  - Decidí dividir el contexto del proyecto por archivo/rol/dependencia y, además del resultado final, incluir en los datos de instrucción los flujos de exploración y decisión cuando sea necesario.
  - Es necesario reforzar el diseño del prompt, etiquetas, filtrado y criterios de datos preferidos para que el contexto de Godot 4 no se diluya durante el razonamiento.
- Retrospectiva de desarrollo: [docs/retrospectives/2026-06-14.md](docs/es/retrospectives/2026-06-14.md)

### 12 de junio de 2026

- Decidí volver a redactar una retrospectiva de desarrollo después de mucho tiempo
  - Durante ese tiempo, el deseo de dejar solo registros perfectos me hizo posponer la documentación
  - Para dejar de forma significativa los intentos y reflexiones de los últimos ~10 días, organicé la investigación y el diseño de arquitectura para crear un modelo de codificación especializado en Godot
- Realicé un experimento para reducir el costo de RunPod desplegando un modelo de la familia Qwen en mi PC local
  - Intenté ejecutar un modelo de 9 B en WSL con una RTX 3060
  - Sin embargo, los problemas de velocidad de conexión y latencia fueron graves, y antes de generar una respuesta real el proceso de razonamiento tardaba más de 5 min, por lo que suspendí el experimento local
- Investigué el método de recopilación de datos para entrenar un modelo especializado en Godot
  - Verifiqué el conjunto de datos de referencia de Hugging Face [`wallstoneai/godot-gdscript-dataset`](https://huggingface.co/datasets/wallstoneai/godot-gdscript-dataset)
  - Analicé con Gemini cómo se había creado ese conjunto de datos
  - La clave consistía en combinar, por repositorio de GitHub, el [README.md](README.md), los archivos `.gd` y la estructura del proyecto en un solo texto, y usar el archivo de configuración `project.godot` y las diferencias de sintaxis de GDScript para clasificar versiones 3/4 de Godot
  - En particular, al aprovechar pistas por versión como `config_version`, `config/features`, `onready var`, `@onready`, `KinematicBody`, `CharacterBody3D`, se obtuvo la visión de que incluso lenguajes poco comunes sin archivos de dependencia basados en JSON pueden filtrarse por versión
- Para entender el flujo de fine‑tuning, revisé un video de fine‑tuning sobre el lenguaje de programación clásico OPL
  - Referencia: https://www.youtube.com/watch?v=5wGD92ktQL4
  - Sin embargo, percibí que recopilar el conjunto de datos y convertirlo en un formato entrenable son problemas distintos
- Pregunté a mi coach de SSAFY cómo recopilar eficazmente datos de lenguajes poco comunes de una versión específica
  - Me respondieron que el conjunto de datos de Godot que estaba usando se asemeja más a un conjunto de datos de código bruto que a un Q&A para entrenamiento de asistentes
  - Para crear un producto tipo chatbot, es mejor generar pares pregunta/respuesta con un LLM y procesarlos como conjunto de datos de instrucciones, en lugar de usar los datos crudos tal cual
  - Sin este paso, un modelo probablemente respondería a solicitudes como “diseña un mapa” con respuestas centradas en Python, que son muy comunes en los datos de entrenamiento existentes
- Evalué como candidato de conjunto de datos de instrucciones [`ise-uiuc/Magicoder-Evol-Instruct-110K`](https://huggingface.co/datasets/ise-uiuc/Magicoder-Evol-Instruct-110K)
  - La mayor parte está escrita con foco en Python, por lo que no sería adecuada tal cual para entrenamiento exclusivo de Godot 4
  - Me pregunté “¿Podría hacer que el modelo responda sobre Godot sin mencionar Godot explícitamente?” pero concluí que, dado el peso del modelo en Python, proporcionar claramente el contexto `Godot` en la pregunta aumenta la probabilidad de obtener la respuesta correcta
- Consulté a un senior de la universidad sobre RAG y estrategias de prompting
  - Me aconsejaron que, en lugar de inyectar todos los datos al modelo, sería más realista crear una estructura de búsqueda vectorial basada en documentos Markdown y guiar al modelo a buscar la información necesaria
  - Re‑indexar documentos masivos es costoso y lleva tiempo, por lo que en esta etapa una arquitectura basada en búsqueda/prompting parece más adecuada que el entrenamiento directo
- Diseñé la arquitectura inicial para un modelo de codificación especializado en Godot
  - Inicialmente pensé en una cadena simple: `recopilación de datos → generación de conjunto Q&A → entrenamiento del modelo`
  - Pero surgió el problema de que, para filtrar y generar datos de respuesta correctos, era necesario comprender a fondo los cambios de Godot 3 a 4
  - Temía que, de no hacerlo bien, se mezclaran código de Godot 3, código Python y APIs obsoletas en los datos de respuesta, por lo que reconsideré la arquitectura
- Propuse una estructura que coloca un chatbot RAG basado en la documentación oficial al frente para clasificar y convertir versiones de Godot 3/4
  - La idea es rastrear la documentación oficial de migración de Godot y la documentación de Godot 4, crear un chatbot RAG y usarlo para determinar si los datos recopilados pertenecen a Godot 3 o 4
  - Luego, solo los datos identificados como Godot 4 se procesarían como conjunto de datos de instrucciones
- Obtuve más ideas sobre SFT/DPO a través de ChatGPT
  - En SFT se pueden crear tareas como clasificación Godot 3/4, conversión Godot 3 → 4, generación de código Godot 4, corrección de errores Godot 4, rechazo/corrección de API Godot 3, etc.
  - En DPO/Preference se puede estructurar datos de preferencia con `respuesta mala = respuesta con código Godot 3 mezclado`, `respuesta buena = código puro de Godot 4`
- Utilicé [`unclecode/crawl4ai`](https://github.com/unclecode/crawl4ai) para rastrear la documentación oficial de Godot
  - Documento inicial: https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.html
  - Rastree y documenté casi 1 500 páginas, incluyendo la documentación oficial de Godot 4, la guía de migración de Godot 3 → 4, la referencia de clases de Godot 4 y los tutoriales de Godot 4
  - Aunque parecía mucho, representaba solo alrededor del 3 % del contexto total del modelo
- Pedí a mi senior universitario más consejo sobre el cuello de botella de I/O de disco en la tubería de almacenamiento y entrenamiento
  - Me sugirieron que, en lugar de hacer fine‑tuning en tiempo real, es mejor procesar la adquisición y pre/post‑procesamiento de datos lo más cerca posible del tiempo real, y ejecutar el entrenamiento en modo batch
  - Decidí considerar un procesamiento por lotes basado en métricas, ejecutando refuerzo o fine‑tuning cuando el conjunto de datos supera cierto umbral
  - Como el costo de re‑indexado es estructuralmente difícil de eliminar, concluí que la estabilidad de la tubería de adquisición y procesamiento de datos es más importante que la latencia del entrenamiento
- Dirección general actual
  - Rastrear la documentación oficial y construir una base de conocimiento RAG basada en Godot 4
  - Recopilar proyectos de Godot en GitHub y combinar, por repositorio, README, estructura del proyecto y archivos GDScript
  - Aplicar un filtrado inicial usando la configuración `project.godot` y las diferencias de sintaxis entre Godot 3/4
  - Usar el chatbot RAG para determinar si es Godot 3/4, si usa APIs antiguas y si es adecuado para Godot 4
  - Generar datos de instrucción/respuesta a partir de los datos filtrados para Godot 4
  - Entrenar el modelo de codificación de Godot 4 con datos de SFT y DPO/Preference
- Retrospectiva
  - En los últimos 10 días, el deseo de dejar solo resultados terminados me impidió registrar el proceso
  - Sin embargo, los experimentos fallidos, los puntos bloqueados y los cambios de criterio intermedios son los registros que realmente guían la siguiente dirección
  - En adelante, en lugar de buscar la perfección, seguiré documentando continuamente el flujo de intentos y decisiones para avanzar
- Retrospectiva de desarrollo: [docs/retrospectives/2026-06-12.md](docs/es/retrospectives/2026-06-12.md)

### 2 de junio de 2026

- Como modelo auxiliar para tareas de Godot se decidió probar nuevamente [`bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit`](https://huggingface.co/bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit)
  - Sin embargo, dicho modelo carece de capacidad de interpretación de imágenes, por lo que se organizará para que Codex asuma el papel auxiliar de revisar y analizar directamente las imágenes de los assets
  - Codex guardará en [assets/ASSET_LABELS.md](assets/ASSET_LABELS.md) la ruta del asset, el tamaño en píxeles, el uso, si está duplicado y las precauciones, con una descripción en inglés
  - Se planea que Qwen, al seleccionar assets durante la codificación en Godot, consulte la descripción documentada del asset en lugar de abrir directamente el PNG
- Desde Qwen, mediante `web-search-mcp` se investigaron candidatos de Reddit MCP y se añadió [`karanb192/reddit-mcp-buddy`](https://github.com/karanb192/reddit-mcp-buddy)
  - Se experimentará conectar el flujo de búsqueda/investigación de Reddit como MCP para encontrar más fácilmente casos de la comunidad o material de solución de problemas relacionados con Godot
- Como proyecto de referencia para ejecutar el modelo localmente se revisó [`noonghunna/club-3090`](https://github.com/noonghunna/club-3090)
  - Se evaluará si puede servir de guía para simplificar la configuración de ejecución del modelo en entornos GPU/servidor locales
- Como candidato para experimentos de fine‑tuning/entrenamiento se revisó [`hiyouga/LLaMA-Factory`](https://github.com/hiyouga/LLaMA-Factory)
  - En el futuro, si se acumulan patrones de trabajo o casos de falla en Godot que requieran adaptación o ajuste del modelo, se considerará probarlo
- `qwen2.5-coder` mostró respuestas diferentes según se ejecutara con vLLM o con llama.cpp
  - En llama.cpp la llamada a herramientas de Qwen Code no se conectó correctamente, generando textos como `<function=glob>` en la salida
  - En vLLM la posibilidad de llamadas a herramientas es mayor por la forma de ejecución, pero en los experimentos actuales ninguno de los dos logró producir correcciones de código estables
  - La combinación actual de modelo/servicio carece de la capacidad de comprender y reparar el contexto completo del proyecto; sin embargo, se decidió no abandonarla y considerarla como un desafío de fine‑tuning y alineación del entorno para convertirla en una herramienta de codificación en Godot
  - El objetivo es transformar a Qwen de una herramienta auxiliar limitada a un agente de codificación que pueda realizar modificaciones reales de código
- Se buscarán más ideas sobre AlphaEvolve, mencionado por el coach, y se decidirá si incorporarlo al flujo de experimentación/optimización del proyecto
- Reflexión de desarrollo: [docs/retrospectives/2026-06-02.md](docs/es/retrospectives/2026-06-02.md)

1 de junio de 2026

- Ejecutar el proyecto Godot y revisar el resultado de la generación del mapa
  - El trabajo práctico de hoy consistió en lanzar Godot y observar el estado del mapa
  - El modelo no pudo interpretar de forma fiable las imágenes y la salida visual, lo que dificultó decidir mejoras al mapa
- Personalizar MCP de búsqueda web en el repositorio privado
  - Ajustar `web-search-mcp` para que coincida con el flujo de búsqueda y la salida deseada
  - En herramientas distintas a Qwen Code, la usabilidad de web‑search MCP resultó menos satisfactoria de lo esperado, generando frustración
- Pruebas comparativas entre Qwen Code, Codex y OpenCode
  - Qwen Code tiende a repetir respuestas y a reintentar planes con frecuencia
  - Codex y OpenCode muestran limitaciones al comprender el contexto de Godot y al interpretar imágenes
  - Algunas herramientas fallan al planificar y, como sub‑agentes de investigación, consultan el sistema de archivos de forma incoherente
- Experimentos con modelo especializado para Godot
  - Modelo `bekoozkan/godot-gemma-4-e4b-it-GGUF` de Hugging Face usado en RunPod
  - Referencia: https://huggingface.co/bekoozkan/godot-gemma-4-e4b-it-GGUF
  - Varios modelos tienden a proponer patrones de código de versiones anteriores de Godot; por eso se probó un modelo especializado
  - Sin embargo, ese modelo especializado tiene pocos parámetros y comprensión de contexto limitada, por lo que no resultó tan estable como se esperaba
- Reflexión sobre el uso de herramientas de IA
  - Qwen Code parece que, sin un ajuste fino según la documentación, seguirá presentando problemas repetitivos sin importar el modelo usado
  - El trabajo en Godot es difícil de considerar completado sin validar la ejecución visual del resultado
  - Se percibe que este campo no encaja bien con mis habilidades
  - A partir de mañana se recopilarán los patrones de trabajo de Godot necesarios para intentar un fine‑tuning propio
- Reflexión de desarrollo: [docs/retrospectives/2026-06-01.md](docs/es/retrospectives/2026-06-01.md)
- Acta de reunión: [docs/meetings/2026-06-01.md](docs/es/meetings/2026-06-01.md)

</details>

<details>
<summary>mayo de 2026</summary>

### 29 de mayo de 2026

- Organización del entorno de automatización de Qwen Code
  - Alinear los flujos de trabajo `.github` y la ruta de configuración `.qwen` del `qwen-code` original en la rama `test/ci-verify`
  - El directorio `.qwen` está ignorado, por lo que se incluye obligatoriamente con `git add -f .qwen`
  - Verificar la configuración de GitHub Actions relacionada con revisión de PR de Qwen, triage de issues y bot de seguimiento
  - Ajustar el guardia de repositorio exclusivo `QwenLM/qwen-code` en el workflow de automatización de Qwen según el repositorio actual
- Resumen de la integración de la API de Qwen en RunPod auto‑alojada
  - Según los Secrets de GitHub Actions se requieren `OPENAI_API_KEY`, `OPENAI_BASE_URL`, `OPENAI_MODEL`
  - `QWEN_CODE_BOT_TOKEN` y `CI_BOT_PAT` son para GitHub PAT, no claves de API del modelo
- Limpieza de CI
  - Eliminar el chequeo SDK Python y el workflow de E2E Tests que asumen la estructura original de Qwen Code
  - El proyecto actual no contiene `packages/sdk-python`, `npm run build`, `npm run bundle` ni `test:e2e`, por lo que mantener el CI original provocaría fallos
  - `Idea World CI` se simplifica a `npm ci` + `npm run lint` adaptado al repositorio actual
  - En PR #3 se completó el lint actualizado, la ejecución manual de la revisión de PR de Qwen y el squash merge
- Investigación de MCP de búsqueda web
  - Se revisó `web-search-mcp`, que ofrece búsquedas en `bing`, `brave` y `duckduckgo`
  - Referencia: https://github.com/mrkrsl/web-search-mcp
  - Se planea forkearlo más adelante para personalizar el formato de resultados y alinearlo con el flujo de Qwen Code
- Problemas detectados al usar el modelo Qwen 3.6
  - Se interpretó erróneamente que la sincronización del workflow `.github` podía lograrse copiando algunos archivos de `.qwen`
  - Se confirmó que cuanto más simple sea la sincronización de directorios, más importante es validar primero las diferencias entre origen y destino
  - La capacidad de buscar resultados en la web mejoró, pero aún se necesita validar por separado la interpretación de esos resultados dentro del contexto de trabajo de código
- Después de las 2 p.m. hubo una interrupción de internet que desconectó el servidor Qwen de RunPod, deteniendo la verificación automática adicional
- Reflexión de desarrollo: [docs/retrospectives/2026-05-29.md](docs/es/retrospectives/2026-05-29.md)

### 28 de mayo de 2026

- Crear proyecto
- Organizar concepto del juego de agricultura
- Recolección y descarga de assets del juego completada (132 PNG)
  - Clonar repositorios de GitHub: GuardianofNature, FarmLands, Sproutville, OldTownFarm, claude-farmer
  - Fuente: Sprout Lands (Cup Nooble, CC0), SpriteCook (CC0), Kenney (CC0), CraftPix (Free License)
  - Clasificación de assets: characters (26), tiles (19), objects (36), ui (31)
  - Todos pueden usarse comercialmente
- Configuración del pipeline CI/CD: GitHub Actions + reviewdog + ESLint + actionlint
  - Migración de ESLint v9 flat config (`.eslintrc.json` → `eslint.config.js`)
  - Corrección de bug de `fail_level` en reviewdog (`errors` → `error`)
  - Revisión de PR con CodeRabbit AI — todas las verificaciones aprobadas (5/5 ✅)
  - Integración de CodeFactor completada — puntuación de código (A~F) evaluada automáticamente
- Integración de herramientas AI: CodeRabbit + Qwen Code (autohospedado en RunPod)
- Desarrollo con LLM: Qwen 3.6 35B (RunPod)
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
