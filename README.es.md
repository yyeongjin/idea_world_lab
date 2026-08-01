<!-- multilingual-docs: source=README.md lang=es hash=d783f14e3a1dbba21bbf2f2e592918d77c016b2cda79f9323e7638e6c5bb270b -->

# Idea World Lab

[Coreano](README.md) | [Inglés](README.en.md) | [Japonés](README.ja.md) | [Chino](README.zh.md) | [Portugués (BR)](README.pt-BR.md) | [Español](README.es.md) | [Francés](README.fr.md) | [Alemán](README.de.md) | [Ruso](README.ru.md)

> `idea_world` para crear, experimentar y registrar herramientas y recopilación de datos en Godot.

## Dirección del repositorio

Al principio comenzó como un repositorio para crear juegos. Quería implementar en el juego escenas que había querido probar en la vida real, como una simulación de agricultura.

Ahora el proceso se ha ampliado a comprender mejor Godot, y a crear herramientas que expliquen, reparen y transformen código de Godot. Finalmente, con esa experiencia y esas herramientas, quiero crear también el `idea_world` que deseo.

Por eso, este repositorio se acerca más a un `idea_world_lab`. No es simplemente un lugar para dejar pasar ideas, sino un espacio de trabajo donde dejo experimentos, retrospectivas, arquitectura, recopilación de datos, preparación de entrenamiento de modelos y direcciones de desarrollo de juegos necesarios para crear `idea_world`.

Sin embargo, no es un repositorio que pretenda verse como un producto terminado. Incluye experimentos fallidos y decisiones inestables, y sirve como un registro de cómo pienso y corrijo mis ideas.

## Naturaleza del proyecto

Este proyecto no quiere quedar solo como un ejemplo RAG que copia la documentación de Godot. Recopila material basado en la documentación oficial, conserva el texto original, separa funciones de tabla, empareja evidencias, añade verificadores y registra el flujo de producción con depuradores para confirmar fallos.

La documentación oficial de Godot y los recursos externos dentro del repositorio siguen sus licencias originales y se notifican por separado. Las retrospectivas, diagramas, capturas de pantalla, flujos de verificación, orden de explicaciones y registros de diseño de herramientas son trabajos creados directamente por mí.

Este proyecto no busca monopolizar el concepto abstracto de RAG. Dentro del ecosistema de código abierto, se aprende y se comparte, pero se deja claro el origen y el contexto de los registros de fallos y flujos de diseño que he experimentado personalmente.

Las licencias y fuentes de materiales externos se organizan por separado en [LICENCIA](LICENSE) y [AVISOS_DE_TERCEROS.md](THIRD_PARTY_NOTICES.md).

## Juego que originalmente quería crear

La primera idea del juego era una simulación de agricultura. Quería capturar la tranquilidad que sentí en Stardew Valley, la sensación de vivir tranquilamente en una granja, y recrear una vida que en la realidad es difícil de lograr, dentro del juego.

Ahora estoy creando primero modelos y herramientas de Godot para hacer ese juego mejor, en lugar de enfocarme directamente en la producción del juego. No es que haya perdido la dirección, sino que el trabajo se ha ampliado a la base necesaria para crear el juego.

## Intereses actuales

- Recolección de la documentación oficial de Godot y conversión a JSONL
- Organización de la justificación para la migración de Godot 3 a Godot 4
- Diseño de un conjunto de datos para explicar y convertir código de Godot
- Experimentos con flujos de Retriever, Validator y llamadas a LLM
- Crear herramientas y modelos que más adelante puedan volver a conectarse con la producción del juego

## Flujo de desarrollo/automatización

- **LLM**: Experimento basado en Qwen 3.6 35B. Verificando flujos de clasificación de documentación de Godot, explicación de código y generación de datos de migración
- **Revisión de PR con IA**: Además de la aplicación CodeRabbit para GitHub, traigo el flujo de trabajo de qwen-code y lo personalizo a mi gusto para dejar comentarios en los PR
- **API de revisión de PR con IA**: Inicialmente se detuvo por costos, pero ahora se reintenta usando la ruta que aprovecha openai/gpt-oss-120b:free en el nivel gratuito de OpenRouter
- **CI estática**: GitHub Actions + ESLint
- **Puntuación de código**: Evaluación automática CodeFactor de A~F
- **Recursos**: Revisión de recursos gratuitos/CC0 como Sprout Lands, FarmLands, SpriteCook, Kenney, etc.

## Diario de desarrollo

<details open>
<summary>Agosto de 2026</summary>

### 1 de agosto de 2026

- Se descartó el plan de generación automática de etiquetas para motores de búsqueda y se eliminó la visualización de etiquetas creadas arbitrariamente a partir del nombre de archivo y la categoría
- Sin modificar el cuerpo del artículo, se organizó la exclusión de las palabras clave de bajo valor de búsqueda del índice y del sitemap
- En Source Flow Debugger, se dividieron 6 archivos reales de Godot en 146 fragmentos y se comparó la procedencia y el texto original de los resultados de búsqueda SQLite JSONL
- Sólo 891 URL con valor de exposición en búsquedas se mantuvieron en el sitemap; los artículos de historia y las páginas agrupadas por fecha se separaron como `noindex, follow` y excluidas del sitemap
- Retrospectiva: [docs/ko/retrospectives/2026-08-01.md](docs/es/retrospectives/2026-08-01.md)

</details>

<details>
<summary>Julio de 2026</summary>

### 30 de julio de 2026

- En los últimos dos meses he sentido una profunda autocrítica por haberme limitado a observar la recopilación de datos y la búsqueda de fragmentos, y esta semana, al enfocarme principalmente en la recopilación, he pasado la mayor parte del tiempo viendo videos de AWS MLA en Udemy.
- El día 24 cambié la pantalla inicial del sitio, que estaba vacía, a una lista de diarios de desarrollo por fecha, y ajusté la estructura de la pantalla para que la lista mensual en móvil no se expandiera horizontalmente sino que se plegara.
- Del 28 al 29 revisé la búsqueda en SQLite JSONL dividiendo el archivo real `hexagonal_map` en 134 fragmentos, y redacté un informe comparando los resultados devueltos por BM25 con el texto original de SQLite.
- Hoy continúo revisando los resultados de búsqueda en SQLite basados en la recopilación de datos y los fragmentos de código fuente, verificando que los JSONL encontrados coincidan con el texto original de SQLite.
- Retrospectiva: [docs/retrospectives/2026-07-30.md](docs/es/retrospectives/2026-07-30.md)

### 23 de julio de 2026

- Cambié la página de inicio del dominio a una página fija que muestra la introducción del README, para que el archivo de archivo de fecha reciente no aparezca como la página principal del sitio en los resultados de búsqueda.
- Organicé los datos estructurados del nombre del sitio, canonical, hreflang por idioma y favicon en la raíz del dominio, mejorando la claridad de la procedencia e identidad del sitio en los resultados de búsqueda.
- Excluí el archivo de archivo de fecha del índice de búsqueda y del sitemap, y configuré que los metadatos de búsqueda de cada artículo individual se generen automáticamente a partir del título leído del documento, la categoría y el resumen del contenido.
- Añadí un script de auditoría de metadatos de búsqueda que inspecciona todos los artículos individuales y el sitemap en los 9 idiomas, sin registrar manualmente la ruta del documento.
- Separé la implementación de producción de Vercel del trabajo de traducción auto‑alojado en Mac y la configuré para ejecutarse en GitHub‑hosted Actions.
- Configuré que `main` con solo cambios de código se despliegue inmediatamente, y que cuando cambien el README o la documentación, la tubería de traducción multilingüe compile y despliegue automáticamente la última versión de `main` después de completarse.
- Volví a comparar el SHA‑256 de los 1 570 archivos Markdown originales y la base SQLite, junto con los tres tablas y el recuento de filas FTS5, y verifiqué la búsqueda JSONL real mediante consultas generadas automáticamente a partir del contenido de los registros.
- Los 60 registros de `docs_chunks`, 60 de `api_mapping` y 2 de `label_prototypes` se volvieron a buscar con BM25 en primer lugar; el único `api_mapping` con SHA‑256 declarado incorrectamente se excluyó de los candidatos de búsqueda.
- Tomé el proyecto `2d/hexagonal_map` del commit `cae8dc567a56d3e7936f171bcb85f0ccb9634ad0` del repositorio `godotengine/godot-demo-projects` bajo licencia MIT, y dividí los 6 archivos reales en 134 fragmentos para probar la búsqueda SQLite JSONL en la GUI del Source Flow Debugger.
- Verifiqué que los fragmentos de configuración del proyecto (`Manually editing project.godot`), los de movimiento (2D movement y `CharacterBody2D`) y los de escena (`TileMapLayer`) aparezcan en los resultados superiores.
- Mejoré la tabla de estructuras para que solo devuelva registros cuando haya una coincidencia directa con `source_api`, `target_api` o una referencia de prototipo, excluyendo registros que solo compartan patrones negativos o palabras comunes fragmentadas.
- El endpoint de Qwen estaba temporalmente suspendido, por lo que en esta ejecución solo se verificaron los resultados de búsqueda SQLite; la reevaluación de la versión de Qwen se realizará después de que el endpoint se reactive.
- Como `record_embeddings` está vacío, solo se verificó la búsqueda lexical/BM25 de SQLite; la estrategia completa F E2E que conecta embedding, reranker y validador Qwen se probará después de generar el índice real.
- Retrospectiva: [docs/retrospectives/2026-07-23.md](docs/es/retrospectives/2026-07-23.md)

### 21 de julio de 2026

- Con el Convertidor Markdown → JSONL, avancé la recolección de conversiones oficiales de JSONL de 1 550 a 1 422 documentos.
- Continué la ejecución del `Qwen Validation Debugger` del caso 46 al 50, revisando el código generado, la inspección del motor Godot 3/4 y los resultados de validación JSONL.
- En el caso 50, completé la salida de registro de depuración para el código común y la validación JSONL; en el caso 48, la carga dinámica de recursos de escena falló porque el motor generó una ruta de recurso fija inexistente, que siguió siendo rechazada.
- Al reintentar, transmití el diagnóstico del motor anterior y mejoré el depurador para usar una semilla estable diferente en cada ronda de generación, sin registrar manualmente la sintaxis o respuestas por ítem.
- Cargué el JSONL actual del recolector 8501 en `outputs/godot-rag-sqlite/godot-rag.sqlite3` y comparé los 1 570 URL, dominios y SHA‑256 originales con sus fuentes de registro.
- Configuré `docs_chunks`, `api_mapping`, `label_prototypes`, la procedencia original y el índice de búsqueda FTS5 en SQLite, permitiendo crear instantáneas con el mismo constructor antes de que finalice la recolección completa.
- Comparé los volcados de SQLite y la base vectorial con el JSONL listo para subir a Git, preservando la procedencia y los registros originales, y elegí SQLite como formato reproducible y compartible sin servidor adicional.
- Inicialmente, solo añadí SQLite como artefacto de salida para Git y mantuve la estrategia F del Source Flow Debugger apuntando a PostgreSQL, lo que generó inconsistencias al tener que reflejar el mismo JSONL en ambas bases.
- Para eliminar la doble gestión, unifiqué los datos de referencia y el repositorio de ejecución de la estrategia F en un solo SQLite comprometido, y eliminé la configuración y rutas de migración de PostgreSQL.
- Los candidatos BM25 se leen de SQLite FTS5, se calculan en Node con Okapi BM25, y los embeddings se guardan junto con modelo, dimensión, SHA‑256 del contenido del registro y vector Float32 en `record_embeddings` del mismo SQLite, re‑indexando solo los registros modificados.
- El Source Flow Debugger ahora verifica directamente la revisión, el recuento de registros y de embeddings del SQLite comprometido sin necesidad de una URL de base externa; los vectores almacenados se buscan en Node mediante similitud coseno.
- Los volcados de bases vectoriales dependen del modelo de embedding, la dimensión y la implementación del índice, por lo que no se tratan como datos de referencia independientes, sino como índices derivados que pueden regenerarse en el mismo SQLite cuando sea necesario.

### 18 de julio de 2026

- Con el Convertidor Markdown → JSONL, avancé la recolección de conversiones oficiales de JSONL de 1 550 a 1 383 documentos.
- Configuré la estrategia F en el Source Flow Debugger para conectar `BM25 + embedding + reranker + validador Qwen direct‑evidence`.
- Añadí la migración del esquema de búsqueda de PostgreSQL y el script de indexado de embeddings, permitiendo inspeccionar candidatos de búsqueda y resultados del reranker en el depurador.
- Ejecuté pruebas E2E de datos sintéticos del `Qwen Validation Debugger` del caso 36 al 45.
- Los candidatos de código común deben pasar todas las inspecciones del motor Godot 3/4 para mantenerse comunes; de lo contrario, se separan por versión.
- Inspeccioné directamente en cada fragmento los códigos generados y los JSONL de `docs_chunks`, `api_mapping`, `label_prototypes`, verificando que los resultados esperados de la validación cruzada Godot 3/4 coincidan con las respuestas reales.
- Generé JSONL irrelevante en los ítems de prueba con la menor superposición de tokens de título y mejoré la inspección estructural para rechazar comentarios explicativos y símbolos de referencia que no aparecen en el código.
- Mejoré la verificación de la notación API para que, aun cuando incluya descripciones de argumentos, se base en los identificadores y la estructura de llamadas del código objetivo.
- En lugar de registrar sintaxis o respuestas por ítem en el prompt, usé solo la estructura observada en el código generado y el JSONL como criterio de inspección.
- Retrospectiva: [docs/retrospectives/2026-07-18.md](docs/es/retrospectives/2026-07-18.md)

### 17 de julio de 2026

- Con el Convertidor Markdown → JSONL, avancé la recolección de conversiones oficiales de JSONL hasta 1 328 documentos.
- Generé el favicon.
- Mejoré el algoritmo SEO.
- Retrospectiva: [docs/retrospectives/2026-07-17.md](docs/es/retrospectives/2026-07-17.md)

### 15 de julio de 2026

- Hoy trabajé en el autobús que subía a Seúl.
- A partir del documento de análisis de código `Qwen Validation Debugger` redactado el 13 de julio, revisé desde el principio la clasificación, generación de código sintético, creación de JSONL y el flujo de validación.
- Al analizar, identifiqué los siguientes problemas:
  - La explicación de la fase de clasificación `common`/`separate` se trasladó directamente a la entrada de generación de código, lo que permitió que una sintaxis de versión incorrecta se mezclara como base factual en la siguiente fase de generación.
  - No se verificó si el código sintético generado era parseado por el motor Godot, de modo que sintaxis exclusiva de Godot 4 podía aparecer en código de Godot 3 y aun así pasar a la siguiente etapa.
  - Resultó difícil garantizar que los códigos generados de forma independiente para cada versión mantuvieran la misma funcionalidad, flujo de entrada, objetivo y resultados.
  - No se limitaron suficientemente los tipos de campo y la estructura anidada de la respuesta JSONL, lo que permitía la generación de formas distintas al esquema existente.
  - Al generar JSONL negativo, el código actual podía incluirse, lo que provocaba que el modelo reutilizara evidencia directa del código actual.
  - Cuando faltaba evidencia directa previa o había ranuras de versiones diferentes, el modelo podía decidir incorrectamente y producir un `sí` erróneo.
  - Falta de reintentos limitados y de restricciones de respuesta estructurada para distinguir entre HTTP 429, 502, 503, 504, cierres de conexión y tiempos de espera agotados.
- En lugar de intentar resolverlo solo con ajustes parciales del prompt, consideré que era necesario replantear el flujo desde la base; redacté un nuevo documento que define el orden de entrada, generación, inspección, esquema y juicio para datos sintéticos E2E.
- Reorganicé el objetivo del `Qwen Validation Debugger`, que es verificar el E2E con datos sintéticos antes de crear el Retriever y el validador.
- Separé la descripción del modelo de clasificación de la entrada de generación de código sintético para que no se mezcle con la generación de código Godot 3/4.
- Mejoré el proceso para que el código sintético generado no se deje solo al juicio automático de Qwen, sino que se inspeccione inmediatamente con `--check-only --script` del motor Godot 3/4.
- Para JSONL negativo, ahora se generan pruebas seleccionando dinámicamente otros ítems, evitando copiar el código actual, y se verifica después si la evidencia directa del código actual se superpone.
- Con el esquema JSONL existente, se inspeccionan los campos obligatorios, tipos, enum y la presencia de campos adicionales; los juicios que pueden decidirse solo con la versión y evidencia textual directa se manejan antes de llamar al modelo.
- Diseño y registro de pruebas: [docs/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md](docs/es/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md)
- Conecté el dominio `ideaworldlab.com`, adquirido en Cloudflare, al proyecto de Vercel y completé la verificación DNS y la emisión del certificado HTTPS.
- Configuré la base SEO/GEO para que, sin registrar cada documento individualmente, las páginas analizadas desde README y docs se reflejen automáticamente en canonical, hreflang, sitemap, robots, Open Graph y JSON‑LD.
- Registré un sitemap dinámico que incluye coreano, inglés, japonés, chino, portugués (Brasil), español, francés, alemán, ruso y `x-default` en Google Search Console; se confirmó que 1 074 páginas de `ideaworldlab.com` fueron reconocidas correctamente.
- Registrado en Google, Bing, Naver y Yandex.
- Baidu requiere número de teléfono y datos regionales de China para registrar sitios, por lo que quedó excluido de esta ronda de registros.
- Retrospectiva: [docs/retrospectives/2026-07-15.md](docs/es/retrospectives/2026-07-15.md)

### 13 de julio de 2026

- Con el Markdown → JSONL Converter aumenté la recolección de documentos oficiales en JSONL de 1 260 a 1 281.
- Continué el registro en `Qwen Validation Debugger` del número 33 al 35.
- El registro en motores de búsqueda, la corrección del programa de depuración, el cansancio y la insatisfacción con el diseño del sitio web se combinaron, provocando un fuerte burnout y la necesidad de cambiar tanto el espacio de trabajo como el método de trabajo.
- Para distinguir si el problema del `Qwen Validation Debugger` era de prompt, de código o de generación, redacté un documento de análisis de la estructura del código: [docs/observations/2026-07-13-qwen-validation-debugger-code-analysis.md](docs/es/observations/2026-07-13-qwen-validation-debugger-code-analysis.md)
- Hoy solo organicé el `Qwen Validation Debugger`.
- Retrospectiva: [docs/retrospectives/2026-07-13.md](docs/es/retrospectives/2026-07-13.md)

### 12 de julio de 2026

- Desplegué la aplicación multilingüe de diario de desarrollo en Vercel en modo producción.
- Enlace de despliegue: [https://ideaworldlab.com](https://ideaworldlab.com)
- Comenzó con el dominio predeterminado de Vercel y luego se sustituyó por el enlace oficial con dominio personalizado.
- Con el Markdown → JSONL Converter aumenté la recolección de documentos oficiales en JSONL de 1 230 a 1 260.
- El 11 de julio implementé una canalización de traducción automática.
- Retrospectiva: [docs/retrospectives/2026-07-12.md](docs/es/retrospectives/2026-07-12.md)

### 10 de julio de 2026

- Con el **Markdown → JSONL Converter** se incrementó la recolección de documentos oficiales JSONL de 1 180 a 1 230.
- Se constató que la canalización de traducción multilingüe se retrasa más de lo esperado, por lo que la estabilización podría requerir tiempo adicional.
- Se probó la sincronización de documentos multilingües en un repositorio privado y, durante ese proceso, se establecieron los siguientes criterios.

#### Criterios de estructura de documentos

- El documento en coreano se toma como documento base.
- Los documentos en otros idiomas se ubican bajo la forma `docs/<lang>/...`.
- Las rutas que antes estaban directamente bajo `docs/` se consideran documentos base en coreano y se trasladan a `docs/ko/...`.
- Los códigos de idioma deben ser estándares (p. ej., `ja`, `zh`, `pt-BR`) y no códigos arbitrarios como `jp` o `ch`.
- El `README.md` en la raíz se mantiene como documento raíz.
- Las traducciones del `README` también se tratan como documentos raíz.
- Evitar que una modificación del `README.md` se propague erróneamente a archivos dentro de `docs/`.
- Evitar que carpetas de idioma ya existentes como `docs/en`, `docs/ja` se aniden (p. ej., `docs/ko/en`).
- En pruebas con archivos comprimidos, solo se extraen y aplican cambios a `README` y `docs`.

#### Criterios de enlaces y rutas

- Los enlaces internos de `README` y de los documentos en `docs` se adaptan al idioma de destino. Por ejemplo, el enlace `docs/ko/...` del `README` coreano se cambia a `docs/en/...` en el `README` en inglés.
- Las rutas relativas entre documentos dentro de `docs` también se ajustan según el idioma de destino.
- Se asegura que las rutas de imágenes, enlaces a subdirectorios y rutas relativas no se rompan durante la traducción/sincronización.
- Los enlaces de idioma en el `README` deben presentarse de forma que el usuario perciba que está cambiando o navegando al documento en ese idioma.

#### Criterios de sincronización automática

- Cuando se agrega un archivo en `docs/ko`, se crea el archivo correspondiente en los demás idiomas.
- Cuando se elimina un archivo en `docs/ko`, se elimina también en los demás idiomas.
- Cuando se modifica un archivo específico en `docs/ko`, solo los archivos correspondientes en los demás idiomas se marcan para regeneración.
- No se traduce todo el conjunto desde cero en cada ejecución.
- Los archivos/idiomas que ya se tradujeron con éxito no se vuelven a traducir.
- Si ocurre un error, los resultados exitosos no se eliminan.
- Sólo se elimina el archivo que falló y, en la siguiente ejecución, se vuelve a generar ese archivo.
- Se omiten carpetas de idioma que ya coinciden mediante comparación de número de archivos o archivos de versión simples.
- Los archivos de versión utilizan formas simples como `v1` o un número, en lugar de JSON/ hashes complejos.

#### Criterios de procesamiento de traducción

- Las traducciones se prueban con la API real.
- No se utilizan simulaciones de éxito (`mock`).
- Se determina el tamaño de los fragmentos (chunks) según los límites oficiales de contexto/salida del modelo.
- Se prioriza truncar la salida para que no supere `max_tokens` más que el contexto de entrada.
- Cada fragmento se verifica inmediatamente después de traducirse.
- Las áreas que fallan en la verificación se colocan en una cola.
- Sólo los fragmentos en la cola se vuelven a dividir (a mayor profundidad) y se re‑traducen/re‑verifican.
- Se evita la estrategia de verificar todo al final después de concatenar todos los fragmentos.

#### Criterios de verificación

- Confirmar que no quede texto en coreano en el resultado traducido.
- Verificar que no se hayan eliminado espacios.
- Asegurarse de que la estructura Markdown se conserve.
- Comprobar que los bloques de código, enlaces, imágenes y encabezados permanezcan intactos.
- Para idiomas como el chino, que tienden a reducir la longitud, no se juzga solo por la diferencia de longitud.
- Revisar manualmente el producto final para detectar cualquier anomalía respecto al original.

#### Criterios de registro de fallos

- Diferenciar causas de fallos como `HTTP 429`, `504`, `RemoteDisconnected`, `finish_reason=length`, respuestas vacías, etc.
- Registrar en los logs: encabezados de respuesta, cuerpo de respuesta, tiempo de ejecución, nombre del modelo, tamaño de entrada y consumo de tokens.
- Garantizar que un solo fallo no detenga toda la canalización ni haga desaparecer los productos generados.
- Si los fallos se repiten, analizar primero la causa raíz.

#### Criterios de uso de la API de NVIDIA

- La canalización de traducción se prueba con la API de NVIDIA.
- `gpt-oss-120b` permite un contexto de entrada de hasta 128 k tokens, pero la política de NVIDIA limita la salida a aproximadamente 4 096 tokens.
- Aunque se pueda enviar una gran entrada, la salida puede truncarse; por ello, el tamaño de los fragmentos se define según el límite de salida de 4 096 tokens.
- Se intentan hasta 40 llamadas por minuto; si ocurre un error, se aplican políticas de espera y reintento.

#### Criterios de codificación rígida (hard‑coding)

- Se utilizan reglas estructurales como `docs/<lang>`, marcadores, expresiones regulares de enlaces y análisis de bloques de código.
- No se sustituyen ni eliminan palabras arbitrariamente.
- No se elimina `example.com` de forma arbitraria.
- No se registra cada archivo de documento individualmente mediante su ruta.
- No se forzan sustituciones de expresiones o palabras específicas.

#### Criterios operacionales

- Se revisan tanto GitHub Actions como el runner auto‑alojado en Mac.
- En Mac, el flujo incluye commit y push automáticos al finalizar.
- Se provee una vista del progreso similar a la de GitHub Actions.
- Los logs deben indicar qué idioma/archivo/fragmento está en proceso.
- Se registran claramente el nombre de la rama, la URL de ejecución, la causa del fallo y el progreso actual.

#### Otros hallazgos interesantes

- Se revisó el documento **[Pollinations APIDOCS.md](https://github.com/pollinations/pollinations/blob/master/APIDOCS.md#text-generation-api)**.
- Con `curl` es posible obtener respuestas de texto e incluso generar imágenes sin necesidad de una clave API, lo que permite experimentar sin preocuparse por facturación.
- Se desarrolló un prototipo divertido con ello y, tras usarlo más, se planea publicar el proyecto más adelante.

#### Actualizaciones de `Qwen Validation Debugger`

- Se reorganizó la estructura de ranuras JSONL para la separación de versiones:
  - `docs_chunks` se mantiene como evidencia de explicación de código, conservando slots separados para código Godot 3 y Godot 4.
  - En lugar de crear JSONL independientes para `api_mapping` y `label_prototypes` de Godot 3 y Godot 4, se combinan ambos códigos en un solo JSONL que sirve como evidencia de conversión `3 → 4`.
  - El valor esperado de validación para la conversión `3 → 4` es **sí** para código Godot 3 y **no** para código Godot 4.
  - Para la conversión sin relación, el valor esperado es **no** tanto para Godot 3 como para Godot 4.
- Reflexión: **[docs/retrospectives/2026-07-10.md](docs/es/retrospectives/2026-07-10.md)**.

### 8 de julio de 2026

- Con el Convertidor Markdown → JSONL se avanzó en la recolección de conversiones de documentos oficiales JSONL de 1074 a 1180.
- En la madrugada trabajé junto a un compañero de SSAFY y conversamos sobre filosofía de IA, astronomía y varias hipótesis, lo que me hizo sentir que mi pensamiento se expandió bastante.
- Conversé con el compañero de SSAFY sobre el tema “¿No será la IA igual que los humanos?” y reflexioné comparando el aprendizaje de IA y el aprendizaje humano.
  - El proceso mediante el cual un bebé aprende el mundo a través de sentidos como visión, audición y olfato me recordó al SFT, y la forma en que los padres corrigen al repetir las mismas palabras me hizo pensar que podría verse como DPO.
  - Imaginé que, si se creara una simulación de IA, se podrían incluir eventos como IA infantil, IA entrenada, eventos de descendencia/extinción/nacimiento, y también eventos naturales como la formación de la Tierra, evolución, meteoritos y terremotos.
  - Si todas las IA tuvieran la misma filosofía y reglas de seguridad, podrían converger a un promedio o colapsar; por eso pienso que es necesario un ecosistema de IA con filosofías y capacidades diferentes.
  - La disminución de la memoria o la demencia en la vejez se pueden comparar con las alucinaciones de la IA, y la escritura de diarios, la lectura y la comprensión de contexto se sienten como un aprendizaje continuo y una corrección de la memoria también para los humanos.
- Revisé brevemente los materiales de referencia compartidos por el compañero de SSAFY:
  - [Docusaurus Playground](https://docusaurus.io/docs/playground): página para probar directamente el sitio de documentación de Docusaurus en el navegador.
  - Artículo de Meta Astryx de DesignCompass: artículo sobre el sistema de diseño basado en React + StyleX que Meta publicó. Me llamó la atención que es un sistema de diseño pensado para que los agentes de codificación de IA lo comprendan y lo usen fácilmente.
- A medida que el README crece, consideré que la revisión de PR de Qwen podría no captar el contexto real del código porque está ocupada leyendo el cuerpo del README.
- Cambié el flujo de trabajo de revisión de PR de Qwen para excluir `README.md` de la entrada de revisión.
- Registré del número 23 al 32 con `Qwen Validation Debugger`.
- Retrospectiva: [docs/retrospectives/2026-07-08.md](docs/es/retrospectives/2026-07-08.md)

### 7 de julio de 2026

- Mientras traducía ayer, se me ocurrió una idea: ¿qué tal si publico mis retrospectivas, registros de fallos y procesos de pensamiento en Vercel como sitios en 9 idiomas?
- Por ahora solo lo mantengo como una nota de idea; lo consideraré después de implementar el programa de traducción.
- Con el Convertidor Markdown → JSONL se avanzó en la recolección de conversiones de documentos oficiales JSONL de 1040 a 1074.
- Con `Qwen Validation Debugger` continué solo hasta el número 23 después del 22.
- Retrospectiva: [docs/retrospectives/2026-07-07.md](docs/es/retrospectives/2026-07-07.md)

### 6 de julio de 2026

- Decidimos crear un modelo de Godot y, basándonos en él, desarrollar juegos; por eso anotaremos las palabras clave diarias en [docs/story/README.md](docs/es/story/README.md).
- Con el Convertidor Markdown → JSONL se avanzó en la recolección de conversiones de documentos oficiales JSONL de 950 a 1040.
- Con `Qwen Validation Debugger` continué desde el número 11 hasta el 22 después del 10 anterior.
- Intenté ejecutar el sistema de traducción mediante un flujo de trabajo de GitHub, pero por límites y tiempos de procesamiento extensos lo cambié a ejecución local en MacBook. Sin embargo, al traducir por fragmentos a veces aparecen respuestas vacías, por lo que la implementación se retrasó un poco.
- Retrospectiva: [docs/retrospectives/2026-07-06.md](docs/es/retrospectives/2026-07-06.md)

### 5 de julio de 2026

- Después de aplicar una licencia estricta el 4 de julio, me quedé sin dormir y sin tranquilidad, así que reflexioné sobre ello.
- Creé `idea_world` como un repositorio de hobby, pero sentí que una advertencia tan fuerte no encajaba con la naturaleza del repositorio.
- Aproveché la ocasión para escribir una retrospectiva y reflexionar.
- Con el Convertidor Markdown → JSONL se avanzó en la recolección de conversiones de documentos oficiales JSONL de 850 a 950.
- Los modelos de endpoint gratuito de NVIDIA suelen tener un límite de `max_tokens` alrededor de 4096, lo que descubrí al probar la tubería de traducción.
- Retrospectiva: [docs/retrospectives/2026-07-05.md](docs/es/retrospectives/2026-07-05.md)

### 4 de julio de 2026

- Tengo un fuerte apego a mi trabajo, así que generé un archivo de licencia para proteger el código/documentación/datos del repositorio.
- La licencia raíz se aplica a mi trabajo original, y la documentación de Godot y los assets externos siguen sus licencias originales; añadí una notificación separada en [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
- En ese momento temía que mi trabajo se reempaquetara bajo otro nombre, pero el 5 de julio decidí suavizar la redacción y enfocarme en la atribución y notificación.
- Próximamente organizaré masivamente documentos como hoja de ruta, retrospectivas, diarios de observación y registros de implementación.
- Basándome en el flujo de traducción de la documentación oficial de GitHub, coloqué temporalmente enlaces multilingües del README en 9 idiomas:
  - Inglés, coreano, japonés, chino simplificado, portugués de Brasil, español, francés, alemán, ruso.
- La tubería de traducción probada el 3 de julio funcionó razonablemente bien con 4 idiomas; para expandir a los 9 será necesario más testing.
- Retrospectiva: [docs/retrospectives/2026-07-04.md](docs/es/retrospectives/2026-07-04.md)

### 3 de julio de 2026

- Vi en Instagram Reels que NVIDIA ofrece APIs de modelo en `https://build.nvidia.com/models`.
  - Al día de hoy, el filtro “Free Endpoint” muestra 78 endpoints gratuitos.
  - Es necesario verificar el alcance real de la oferta gratuita, los límites de llamadas y las condiciones de uso por modelo.
  - Evaluaré cómo integrar esto en el flujo de procesamiento de documentación y datos de Godot.
- Dado que hay mucha documentación acumulada, planeo construir un sistema de traducción automática.
  - Primero debo diseñar un flujo para organizar documentación oficial, retrospectivas y documentos de diseño en varios idiomas.
  - Ese flujo automático ya se está probando en un repositorio privado.
  - La tubería de traducción usando la API de modelos gratuitos de NVIDIA funciona parcialmente con secretos de GitHub workflow.
  - Cuando esté completamente estabilizada, se implementará; la traducción y sincronización lleva bastante tiempo.
- Con el Convertidor Markdown → JSONL se avanzó en la recolección de conversiones de documentos oficiales JSONL de 737 a 850.
- Con el `Qwen Validation Debugger` creado el 30 de junio, verifiqué hasta el ítem 10 de 50 pruebas.
  - En el ítem 1 observé un caso donde se aceptaba como “sí” una alternativa de explicación de código en `docs_chunks` basada solo en una suposición.
  - En los ítems 3, 4 y 7 surgió el problema de que evidencias de migración de Godot 3 se marcaban como “sí” incluso en código ya adaptado a Godot 4.
  - En el ítem 8, una alternativa de `docs_chunks` sobre un tema similar se aceptaba como “sí” a pesar de no coincidir con el comportamiento real del código.
  - En lugar de bloquear ciertas cadenas, se está afinando el prompt de validación para que juzgue con mayor precisión la relación entre el código actual y las candidatas JSONL.
- Retrospectiva: [docs/retrospectives/2026-07-03.md](docs/es/retrospectives/2026-07-03.md)

### 2 de julio de 2026

- No hay retrospectiva separada
- Con el convertidor Markdown → JSONL se incrementó la recolección de documentos oficiales JSONL de 655 a 737
- Por el momento, planeo publicar registros de recolección breves cada día en lugar de grandes implementaciones
- La recolección solo se realiza cuando se activa RunPod

</details>

<details>
<summary>Junio de 2026</summary>

### 30 de junio de 2026

- Como era temporada de la Copa del Mundo, pasé mucho tiempo viendo los partidos y no dormí bien, por lo que no pude trabajar mucho
- La conversión Markdown → JSONL en `localhost:8501` está actualmente en aproximadamente 655 elementos
- Hoy me concentré en crear y pulir una herramienta sencilla de depuración de pruebas de validación, en lugar de una gran recolección/entrenamiento
- Definí la estrategia de la herramienta de pruebas de validación y desarrollé la herramienta web `Qwen Validation Debugger`
  - La ruta de ejecución es `tools/qwen-validation-debugger`
  - El comando local es `npm run validation-debug:debug`
  - La dirección base es `http://127.0.0.1:8520/`
- El 28 de junio creé manualmente fragmentos de código Godot y JSONL con el chatbot Qwen y realicé validaciones de “sí”/“no”
  - Este método demostró ser posible, pero a medida que aumentaban los ítems, la copia/pegado y la comparación de resultados se volvieron excesivas
  - En particular, había que probar las tres tablas `docs_chunks`, `api_mapping` y `label_prototypes`; si era sintaxis común se necesitaban 6 ranuras, y si había separación por versiones, 12 ranuras, lo que complicó mucho la gestión manual
- La herramienta carga como muestra 50 ítems de prueba de Godot y, para cada ítem, Qwen etiqueta si es sintaxis común o separación Godot 3/4
  - Si es sintaxis común, genera un solo código común
  - Si hay diferencia de versión, genera código para Godot 3 y para Godot 4 por separado
  - Luego configura automáticamente las ranuras JSONL por tabla
- Se confirmó nuevamente que no se pueden agrupar `docs_chunks`, `api_mapping` y `label_prototypes` bajo un único “sí/no”
  - `docs_chunks` sirve como evidencia de explicación del código, por lo que si coincide directamente con el código es “sí”
  - `api_mapping` y `label_prototypes` son evidencia de origen de migración; a menudo el caso correcto es “no” cuando el código ya está aplicado en Godot 4 o es sintaxis común
  - Por ello, los nombres de las ranuras se dividieron en `evidencia de explicación`, `explicación irrelevante`, `requiere conversión`, `ya aplicado`, `común/innecesario`, `conversión irrelevante`
- El cambio más importante al crear la herramienta fue separar el `código base de generación JSONL` del `código objetivo de validación`
  - Inicialmente, los JSONL creados con código Godot 3 se validaban solo contra código Godot 3, y los creados con Godot 4 solo contra Godot 4
  - Pero en la práctica también hay que verificar si un JSONL basado en Godot 3 produce “no” cuando se prueba contra código Godot 4
  - Así que se añadieron botones separados de `Validar código Godot 3` y `Validar código Godot 4` para cada ranura, y los resultados se guardan individualmente
- Después de crear la herramienta, la productividad del desarrollo mejoró notablemente
  - Antes se pedía a Qwen el código y el JSONL cada vez, se copiaba al prompt, se validaba y se comparaba la respuesta esperada mentalmente
  - Ahora la selección de ítems, etiquetado, generación de código, generación de JSONL, validación cruzada Godot 3/4 y revisión de prompt/respuesta cruda ocurren en una sola pantalla
  - En lugar de simplemente producir mucho rápido, ahora es claro bajo qué criterio se generó y qué código se validó, evitando confusiones
  - Al repetir los 50 ítems de prueba, la carga cognitiva disminuye, lo que permite identificar patrones de falla más rápido
- Con esta herramienta se puede ver directamente en pantalla qué prompt se envía, el orden de llamadas para generación/validación masiva de JSONL, y cómo se estructuran los prompts de validación y solicitud
  - Las respuestas esperadas se fijan según el etiquetado y la naturaleza de la ranura, evitando confusión entre “sí” y “no”
  - Los resultados aparecen inmediatamente por ranura, facilitando la identificación rápida de combinaciones de código y JSONL que fallan
  - Incluso si una falla se debe al prompt, el prompt usado queda visible en pantalla, lo que simplifica su corrección posterior
- Ahora que la herramienta está bastante avanzada, planeo reducir el ritmo, enfocándome en refinar lentamente los criterios de validación en lugar de forzar un aumento de volumen
- Documento de registro: [Estrategia e implementación del Qwen Validation Debugger](docs/es/roadmaps/2026-06-30-validation-debug-strategy.md)
- Retrospectiva: [docs/retrospectives/2026-06-30.md](docs/es/retrospectives/2026-06-30.md)

### 28 de junio de 2026

- Hoy el objetivo es decidir qué flujo elegir entre varias alternativas de búsqueda/validación
  - Manteniendo `chunkText` como entrada tal cual, debemos determinar cómo combinar BM25, búsqueda de texto completo de PostgreSQL, embedding, reranker y el validador de evidencia directa de Qwen
  - Al principio no había un diseño definitivo; se había reunido material sobre las ventajas y desventajas de cada método de búsqueda obtenidas a través de ChatGPT y los flujos de respuesta `sí`/`no`
  - Posteriormente, basándonos en simulaciones de cada alternativa y una tabla comparativa integral, se decidió adoptar prioritariamente la estrategia F
  - La estrategia F consiste en conectar `BM25 + embedding + reranker + validador de evidencia directa de Qwen`
  - Es decir, se usa `chunkText` como entrada de búsqueda, se amplían los candidatos con BM25 y embedding, se reordenan con el reranker y, al final, Qwen verifica si el JSONL encontrado constituye una evidencia directa que coincida con el fragmento de código actual
  - La siguiente validación se realizará con Qwen probando 50 elementos de cada tabla: `docs_chunks`, `api_mapping`, `label_prototypes`
  - En cada tabla se tomarán alrededor de 50 muestras, divididas en casos relevantes y no relevantes, para observar cómo se diferencian las respuestas `sí` y `no`
  - Esta prueba no solo verifica que la búsqueda funcione, sino que también comprueba si el validador de evidencia directa de Qwen acepta o descarta el JSONL como evidencia válida para el fragmento de código
  - Al hacerlo manualmente, la cantidad de pruebas reales resulta mucho mayor de lo esperado
  - Se crearon 50 ítems de prueba para Godot, y cada ítem requiere revisar las tres tablas `docs_chunks`, `api_mapping`, `label_prototypes`
  - Si la función/sintaxis es común, se crea un fragmento de código Godot y se generan datos esperados `sí`/`no` para `docs_chunks`, `api_mapping` y `label_prototypes`; luego se inserta el prompt + código de prueba + los 6 datos para observar el patrón de respuesta
  - Si no es una función común, hay que crear códigos separados para Godot 3 y Godot 4, lo que duplica prácticamente la carga de trabajo
  - Para resumir los resultados más adelante con métricas de clasificación como F1‑score, será necesario registrar manualmente los resultados true/false de todos los casos
  - Por eso se consideró imposible terminar los 50 ítems en un día; el objetivo de hoy se redujo a `5` ítems
  - Después de completar los 5, en lugar de simplemente aumentar el número de pruebas, se cambiará el enfoque a analizar primero los patrones de respuesta `sí`/`no` obtenidos hasta ahora
  - En la práctica se avanzó con 5 de los 50 ítems
  - Aunque solo se hicieron 5, se observó que el flujo de respuestas difiere entre el JSONL generado con base en Godot 3 y el generado con base en Godot 4
  - En particular, en código con diferencias de versión, el JSONL de Godot 3 puede producir `sí` al evaluar código de Godot 4 debido a cadenas comunes o evidencias de migración, y viceversa, cuando el JSONL de Godot 4 evalúa código de Godot 3, la mezcla de cadenas source/target puede generar resultados ambiguos
  - Por lo tanto, en pruebas futuras no solo se verificará si las 6 respuestas son `sí`/`no`, sino que primero se distinguirá si se trata de una sintaxis común o una diferencia de versión, y se registrará la respuesta cruda separando `versión base para generar JSONL` y `versión del código evaluado`
  - Este proceso implica no solo ajustar el prompt de validación, sino también modificar la estrategia de prompting y la de recolección de datos
  - En adelante, al crear JSONL se deberá separar claramente los criterios de recolección/generación para evitar mezclar sintaxis común, evidencias exclusivas de Godot 3, evidencias exclusivas de Godot 4 y evidencias de migración bidireccional
  - Mientras tanto, la conversión de la documentación oficial de Markdown a JSONL continúa; hasta hoy se han convertido aproximadamente 600 de los 1 570 documentos Markdown totales
  - Documento de registro de pruebas: [Lista de verificación de pruebas de coincidencia de código JSONL de Qwen Godot](docs/es/observations/2026-06-28-qwen-godot-code-jsonl-test-checklist.md)
  - Referencia de esquema: [Esquema y uso de JSONL para pruebas de Qwen](docs/es/observations/2026-06-28-qwen-jsonl-schema-reference.md)
  - Nota de investigación: [Memo de alternativas de búsqueda Retriever con ChatGPT](docs/es/observations/2026-06-28-retrieval-alternatives-chatgpt-note.md)
  - Documento de descomposición para referencia: [Documento de descomposición de alternativas de búsqueda Retriever](docs/es/observations/2026-06-28-retrieval-alternatives/README.md)
  - Documentación detallada por alternativa: [A full‑text actual](docs/es/observations/2026-06-28-retrieval-alternatives/02-option-a-current-full-text.md), [B solo BM25](docs/es/observations/2026-06-28-retrieval-alternatives/03-option-b-bm25-only.md), [C solo embedding](docs/es/observations/2026-06-28-retrieval-alternatives/04-option-c-embedding-only.md), [D BM25 + embedding](docs/es/observations/2026-06-28-retrieval-alternatives/05-option-d-bm25-embedding.md), [E perfil de consulta Qwen](docs/es/observations/2026-06-28-retrieval-alternatives/06-option-e-qwen-query-profile.md), [F reranker + validador](docs/es/observations/2026-06-28-retrieval-alternatives/07-option-f-reranker-validator.md)
  - Retrospectiva: [docs/retrospectives/2026-06-28.md](docs/es/retrospectives/2026-06-28.md)

### 27 de junio de 2026

- Al volver a leer el [docs/roadmaps/2026-06-26-source-to-ast-input-flow.md](docs/es/roadmaps/2026-06-26-source-to-ast-input-flow.md) escrito el día 26, se determinó que la consistencia del documento era insuficiente
  - En lugar de simplemente añadir contenido, se consideró necesario crear un documento que reorganizara el mismo tema a partir del día 27
  - Por eso se redactó el nuevo [docs/roadmaps/2026-06-27-source-to-ast-input-flow.md](docs/es/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- El documento del día 27, redactado inicialmente, contenía muchas descripciones de objetos y estructuras, lo que dificultaba rastrear cómo fluía realmente la entrada
  - Posteriormente, se ajustó la dirección del documento basándose en la retroalimentación del PR
  - Se modificó a un formato que indique específicamente, en la entrada expandida con `# <ruta relativa>`, qué línea de qué archivo ingresa al AST Parser
  - Al estilo de E020‑E034 de `player.gd`, se organizó el flujo basándose en rangos de líneas reales, mostrando cómo esa parte del texto conduce a la búsqueda del Retriever y a la evaluación del LLM
  - Las rutas de archivo se usan solo para rastreo; se reafirmó que en la búsqueda del Retriever solo se incluye el `chunkText` del código/texto
- `docs_chunks`, `api_mapping` y `label_prototypes` se tratan de la misma manera, buscándolos sin tratamiento especial y dejando que el LLM verifique nuevamente los candidatos
- El objetivo del trabajo de hoy era, antes de la implementación real, fijar por escrito cómo la entrada y la salida se conectan en cada punto, evitando que la IA cambie rangos arbitrariamente o describa estructuras abstractas
  - Hoja de ruta: [Flujo de seguimiento de líneas desde la entrada de código fuente hasta AST y Retriever](docs/es/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- Se implementó la herramienta web **Source Flow Debugger** para validar el flujo descrito en el documento
  - Se ejecutó localmente en `http://127.0.0.1:8010/` para inspeccionar directamente la entrada del proyecto Godot
  - La entrada del proyecto expandida con `# <ruta relativa>` se divide nuevamente por archivo; los archivos `.gd` se convierten en chunks de tipo AST y los `.godot` y `.tscn` en chunks directos
  - Con un pequeño proyecto Godot se verificó la descomposición en `5 files`, `14 chunks`, `AST 9`, `Direct 5`
  - Los archivos de documentación como [README.md](README.md) se excluyen del modo de análisis de origen, y la exclusión y su razón permanecen visibles en pantalla
- Se añadió una UI de depuración por chunk
  - Bajo cada chunk se colocaron los botones `docs_chunks 검색`, `api_mapping 검색`, `label_prototypes 검색`, `Validate JSONL`
  - En lugar de una casilla global, la búsqueda por tabla se realiza justo debajo del chunk actual
  - La entrada del Retriever muestra solo `{ "chunkText": "..." }`, excluyendo ruta de archivo, número de línea y prompt
  - La validación con Qwen se limita a la fase `prompt + chunkText + retrieved JSONL`
- Se corrigieron problemas detectados al usar el depurador web
  - Se eliminó la inserción automática de código de ejemplo de Godot al cargar la página
  - Al volver a subir el mismo archivo/carpeta, se vacía el valor del input de carga al hacer clic, de modo que el evento `change` del navegador se dispare nuevamente
  - Se añadió `cache-control: no-store` a las respuestas de archivos estáticos para evitar que quede JS antiguo durante el desarrollo
  - En la ruta de búsqueda de PostgreSQL, se protegió la llamada `client.end()` para que la limpieza sea segura aun cuando falle la creación/conexión del cliente
- Se archivó el resultado de la implementación con capturas en un documento separado
- Registro de implementación: [Registro de implementación del depurador de flujo de origen](docs/es/roadmaps/2026-06-27-source-flow-debugger-implementation.md)
- Captura: [Source Flow Debugger Godot pantalla de análisis](docs/es/roadmaps/images/2026-06-27-source-flow-debugger-godot-analysis.png)
- Con base en el estado actual, se considera que la descomposición por chunk ha tenido éxito razonable; el siguiente objetivo es definir cómo se realizará la búsqueda en la base de datos
  - Se debe comprobar, usando solo `chunkText`, qué candidatos JSONL devuelven `docs_chunks`, `api_mapping` y `label_prototypes`
  - También es necesario determinar, en la fase de validación con Qwen, cómo juzgar si el JSONL encontrado está relacionado con el chunk actual y cuándo descartarlo
- Antes de integrar la búsqueda en la base de datos, se experimentó con GPT creando JSONL relacionados y no relacionados con chunks de Godot de demostración, para probar los prompts de coincidencia de evidencia
  - Al principio, al preguntar “¿Este JSONL contiene contenido que corresponde al código fuente? Responde solo sí o no”, tanto los JSONL relevantes como los irrelevantes respondían “sí”, lo cual era problemático
  - Luego se restringió la respuesta a “sí” solo cuando al menos uno de `source_api`, `source_pattern`, `match_terms`, `required_when_seen_in_code`, `before_code` coincidía exactamente con la cadena del CÓDIGO FUENTE o la llamada a la API
  - Se evitó que la similitud semántica amplia o el conocimiento previo de LLM sobre Godot influyeran; solo se consideró la evidencia textual presente en el JSONL, resultando en “sí” para JSONL relevantes y “no” para los irrelevantes
  - Este experimento mostró que la fase de validación Qwen después de la búsqueda en la base de datos debe juzgar primero “¿Existe evidencia textual dentro del JSONL que coincida directamente con el chunk actual?” en lugar de una “similitud de significado plausible”
- Diario de observación: [Registro de observación de selección del repositorio de pruebas basado en el estado de recolección de JSONL](docs/es/observations/2026-06-27-jsonl-repository-selection-observation.md)
- Diario de observación: [Observación del prompt de coincidencia de evidencia](docs/es/observations/2026-06-27-jsonl-evidence-matching-prompt-observation.md)
  - Retrospectiva: [docs/retrospectives/2026-06-27.md](docs/es/retrospectives/2026-06-27.md)
- Mañana se crearán varios conjuntos de demostración de chunks de Godot con JSONL relacionados y no relacionados, para probar repetidamente cómo Qwen genera la evidencia para “sí” o “no”

### 26 de junio de 2026

- Basado en [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/es/roadmaps/2026-06-25-source-analysis-scoring-architecture.md), se estructuró el flujo que lleva los prompts y el código fuente al AST Parser
  - El prompt no se trata como objetivo de análisis sintáctico del AST, sino que se separa para orientar la intención del análisis y la dirección de la evaluación del Retriever/LLM
  - El AST Parser recibe código fuente, ruta de archivo, tipo de archivo y metadatos como el hash original del código
  - Se definió que el Retriever debe buscar en la base de vectores usando API, símbolos, identificadores y la intención del prompt extraídos del fragmento de código, no la ruta del archivo
  - El documento redactado hoy necesita ser revisado nuevamente mañana, especialmente para asegurar que los límites entre fragmentos de AST, chunks directos, consultas del Retriever y metadatos de trazado se mantengan consistentes en todo el documento
  - Hoja de ruta: [Flujo que lleva la entrada de código fuente al análisis AST](docs/es/roadmaps/2026-06-26-source-to-ast-input-flow.md)
  - Retrospectiva: [docs/retrospectives/2026-06-26.md](docs/es/retrospectives/2026-06-26.md)

### 25 de junio de 2026

- Se reorganizó el papel de `docs_chunks`, `api_mapping` y `label_prototypes` en la canalización de análisis de código fuente de Godot  
  - `docs_chunks` se utiliza en el flujo de generación de descripciones de código. Se buscan fragmentos de la documentación oficial basándose en fragmentos de AST/código y prompts, se descarta la evidencia no relevante y se crea un JSONL de descripciones.  
  - `api_mapping` es el objetivo donde se almacena cómo cambiaron los nombres de funciones, clases y símbolos de Godot 3 a Godot 4.  
  - `label_prototypes` es el objetivo donde se guardan patrones de transformación para casos en los que no solo cambió el nombre, sino que también cambiaron la forma de usar la función, la composición de argumentos y los patrones de llamada.  
- Se estructuró el proceso de analizar proyectos de GitHub o el sistema de archivos local por fragmentos de AST/código, llamar al Retriever necesario y luego invocar Qwen 3.6 bajo demanda  
  - La documentación Markdown oficial se clasifica según su naturaleza: el cuerpo explicativo va a `docs_chunks`, los cambios de nombre/símbolo a `api_mapping` y los cambios de uso/patrón de llamada a `label_prototypes`. Cada uno se guarda como JSONL.  
  - Los resultados de búsqueda del Retriever por fragmento, la verificación del LLM y el paso del validador se almacenan en un flujo JSONL/base de datos de puntuaciones.  
  - Las columnas, el método de agregación y las etiquetas de clasificación de la base de datos de puntuaciones aún no se han definido; por ahora su función está fija como repositorio de resultados preliminares antes de la clasificación del sistema de archivos.  
  - En el futuro, el sistema de archivos clasificado servirá como fuente para diseñar SFT y DPO.  
  - Al documentar el método de clasificación del LLM, se detectó que, contrariamente a lo solicitado, el LLM enviaba solo los primeros 3000 caracteres del Markdown en lugar del documento completo; se corrigió para transmitir todo el Markdown según el requerimiento original.  
  - Esta tarea reafirmó que la documentación no es solo un registro, sino un proceso de validar el comportamiento real del código.  
  - Durante la conversión de Markdown a JSONL, el servidor RunPod se detuvo inesperadamente; al volver a lanzar la aplicación Streamlit, se observó que el estado previo no se reinicializó y la conversión continuó.  
  - Tras reiniciar la app, los archivos en proceso volvieron a `pending`; al reanudar, la aplicación reutilizó los resultados de clasificación existentes y continuó desde el mismo archivo.  
  - Para trabajos de conversión prolongados, se concluyó que es necesario configurar alertas que avisen temprano sobre la finalización o la imposibilidad de respuesta del servidor RunPod.  
  - Hoja de ruta: [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/es/roadmaps/2026-06-25-source-analysis-scoring-architecture.md)  
  - Hoja de ruta: [docs/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md](docs/es/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md)  
  - Hoja de ruta: [docs/roadmaps/2026-06-25-qwen-pr-review-workflow.md](docs/es/roadmaps/2026-06-25-qwen-pr-review-workflow.md)  
  - Diario de observaciones: [docs/observations/2026-06-25-qwen-markdown-classification-observation.md](docs/es/observations/2026-06-25-qwen-markdown-classification-observation.md)  
  - Retrospectiva: [docs/retrospectives/2026-06-25-source-analysis-scoring.md](docs/es/retrospectives/2026-06-25-source-analysis-scoring.md)

### 22 de junio de 2026

- Se añadió la configuración de PostgreSQL local para el clasificador RAG de la documentación oficial de Godot  
  - Se documentó la ejecución de un contenedor `pgvector/pgvector:pg16` mediante Docker Compose.  
  - La columna de payload de la base de datos se alineó con los nombres de campo de `docs_chunks.jsonl`, `api_mapping.jsonl` y `label_prototypes.jsonl`.  
  - Se definieron las tablas `docs_chunks`, `api_mapping`, `label_prototypes`, `ingest_reports` y los índices para búsquedas por keyword/exact.  
  - La columna de embedding se dejó abierta; el índice vectorial real se creará en una migración posterior, una vez se confirme la dimensión del modelo de embeddings.  
  - Documentación de la configuración: [docs/database/2026-06-22-local-postgres-setup.md](docs/es/database/2026-06-22-local-postgres-setup.md)  
- Se registró una retrospectiva del proceso de conversión de Markdown a JSONL y la preparación para la inserción en la base de datos local  
  - En lugar de cargar directamente el Markdown oficial en la base de datos, se convierte a un artefacto intermedio JSONL para previsualizar y validar.  
  - Se explicó por qué los resultados se dividen en `docs_chunks`, `api_mapping` y `label_prototypes`, y se estructuraron de forma que resulten fáciles de insertar en PostgreSQL local.  
  - Retrospectiva: [docs/retrospectives/2026-06-22.md](docs/es/retrospectives/2026-06-22.md)  
- Se documentó la razón por la que el repositorio se hizo público y luego se volvió privado, y se reflexionó sobre la publicación  
  - Aunque la inseguridad sobre el propio nivel de habilidad hizo que la publicación fuera intimidante, se consideró que compartir el registro puede servir de base para otros y acelerar el propio crecimiento.  
  - También se describió el plan de desplegar un endpoint LLM local en un entorno Oracle Cloud de 24 GB VRAM para automatizar flujos de trabajo y revisiones de PR en GitHub.  
  - Debido a la pérdida de la cuenta de Oracle Cloud y a la complejidad de la configuración de RunPod, la automatización de revisiones de PR basada en LLM se pospondrá para más adelante.  
- Las tareas restantes para hoy se centraron en convertir aproximadamente 1 500 archivos Markdown de la documentación oficial a JSONL y cargarlos en la base de datos local  
  - La conversión de un solo archivo lleva más tiempo de lo esperado, por lo que no está claro si se podrán terminar los 1 500 en el día.  
  - Según los registros actuales, en aproximadamente 1 hora 9 min se procesaron 39 archivos `done` + 4 `deferred`, totalizando 43 archivos.  
  - La velocidad promedio es de ~1,6 min por archivo; se estima que convertir los 1 570 archivos requerirá alrededor de 42 horas de cómputo.  
- Se planificó la validación que se realizará mañana y pasado mañana, ya que es probable que no haya tiempo disponible esos días  
  - Se inyectará el JSONL ya generado en PostgreSQL local y se verificará que sea searchable.  
  - Según el flujo de trabajo descrito en [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/es/roadmaps/2026-06-21-initial-rag-classifier-architecture.md), se probará a pequeña escala el script Python: código fuente → AST Parser → Retriever → evidence JSONL → llamada a la API de Qwen 3.6.  
  - Se revisará periódicamente cómo Qwen 3.6 responde basándose en la evidencia proporcionada por el Retriever.

### 21 de junio de 2026

- Siento la necesidad de reescribir toda la arquitectura del agente Godot LLM/RAG/SWE  
  - Hasta ahora, los trabajos parciales y los entregables surgieron primero, lo que hizo que el criterio global se tambaleara  
  - Decidí que primero debemos reorganizar toda la arquitectura como un todo, y luego diseñar por separado la arquitectura detallada de cada paso  
  - Planeo dividir el flujo que va desde la recolección de datos, análisis de la documentación oficial, chunking, RAG, etiquetado, SFT/DPO, hasta el agente SWE en etapas y volver a estructurarlo  
- Documenté el esquema y la arquitectura del clasificador RAG de la documentación oficial de Godot como documento principal del roadmap  
  - Definí los criterios para convertir los archivos Markdown originales en `outputs/godot_docs_full/pages` a JSONL  
  - Documenté el borrador de las tablas PostgreSQL `docs_chunks`, `api_mapping`, `label_prototypes` y la estrategia de índices  
  - Registré la separación de responsabilidades y el orden de inyección del AST Parser, Retriever, Validator y Qwen 3.6  
  - Roadmap: [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/es/roadmaps/2026-06-21-initial-rag-classifier-architecture.md)  
- Registré como retrospectiva la conversación con Qwen sobre la dirección para implementar un convertidor Markdown → JSONL  
  - Concluí que, más allá de un simple convertidor CLI, se necesita carga web, ingreso de API key, verificación de diff de conversión, validación de esquema y enrutamiento a múltiples tablas  
  - Señalé que un archivo Markdown puede mapearse simultáneamente a `docs_chunks`, `api_mapping` y `label_prototypes`  
  - Retrospectiva: [docs/retrospectives/2026-06-21.md](docs/es/retrospectives/2026-06-21.md)

### 20 de junio de 2026

- Decidimos pensar en criterios de defensa para evitar la recolección de datos maliciosos durante el proceso de recopilación  
  - Dado que el código o la documentación generados por IA pueden contener caracteres ASCII modificados, caracteres Unicode confusos, caracteres de control invisibles, cadenas ofuscadas, etc., debemos considerar cómo detectarlos y normalizarlos en la fase de recolección  
  - Concluí que, antes de simplemente acumular muchos datos de GitHub, es crucial establecer primero criterios para filtrar datos maliciosos, contaminados o ofuscados  
- Por problemas de condición, el trabajo podría retrasarse un poco temporalmente

### 18 de junio de 2026

- Ayer bebí alrededor de 1 litro de café en una cafetería y hoy me sentí muy mal, lo que me impidió programar adecuadamente  
- Eliminé todos los entregables de chunking/post‑procesamiento de Godot RAG creados el 17 de junio como línea base  
  - Borré `docs_chunks.jsonl` v1, `docs_chunks_v2.jsonl` v2 y los entregables de catálogo/índice/mapeo v3/v3.1  
  - También eliminé los scripts preliminares de chunking/post‑procesamiento/validación y el borrador inicial del chat/index de RAG  
  - Dejé `work/godot_rag/` vacío por ahora, para no usar los entregables incorrectos como referencia  
- Registré la razón de la limpieza como retrospectiva  
  - Determiné que el problema fue haber comenzado el chunking antes de analizar suficientemente la estructura de la documentación oficial  
  - El objetivo de basarse en toda la documentación oficial de Godot se desvió hacia un “API MVP” arbitrario elegido por el LLM y hacia direcciones de codificación dura y sobre‑refuerzo, contaminando el proceso  
  - Señalé que, sin mi instrucción, ChatGPT/Codex redujo el alcance arbitrariamente o asumió que había una respuesta antes de que el paso terminara, generando entregables posteriores de forma indebida  
  - Concluí que cuando se mezclan los productos del LLM, candidatos regex, referencias de la documentación oficial y reglas aprobadas por el usuario, no pueden usarse como criterio para el etiquetador o el clasificador RAG  
- Volví a registrar los puntos débiles de la arquitectura actual  
  - La capa de análisis estático es débil  
  - No hay validación basada en AST/parsador de GDScript  
  - El grafo de dependencias del proyecto Godot es insuficiente  
  - La validación de ejecución/sintaxis es limitada  
  - La taxonomía de etiquetas aún es gruesa  
  - La distinción de la procedencia entre los productos del LLM y las respuestas verificadas es pobre  
  - El diseño para prevenir fugas y eliminar duplicados es deficiente  
- Reorienté la siguiente dirección de trabajo al análisis de los originales de `godot_docs_full`  
  - En lugar de volver a crear RAG o catálogos de inmediato, analizaremos primero `outputs/godot_docs_full/pages` directamente  
  - Necesitamos verificar qué estructura Markdown tienen los documentos de referencia de clases, migraciones y tutoriales  
  - Según la estructura de la documentación oficial de Godot, debemos rediseñar qué unidad de chunk usar: por página, por sección o por miembro de API  
  - Concluí que antes del chunking debemos definir primero los criterios del informe de validación  
- Retrospectiva de desarrollo: [docs/retrospectives/2026-06-18-godot-rag-reset.md](docs/es/retrospectives/2026-06-18-godot-rag-reset.md)

### 17 de junio de 2026

- Reorganicé la dirección del modelo de codificación de Godot 4 desde un aprendizaje simple de preguntas y respuestas a una perspectiva de aprendizaje de trayectorias de agentes SWE.
  - Determiné que con solo pequeñas instrucciones Q&A es difícil manejar solicitudes a nivel de proyecto como “crea un mapa”.
  - Concluí que un agente de codificación real necesita una trayectoria que incluya exploración del repositorio, selección de archivos relevantes, modificación de código, pruebas/validación y generación de parches.
  - Registré palabras clave relacionadas como `Long-context repository-level software engineering agent training` y `SWE-agent trajectory training`.
  - Como casos de referencia, enumeré trayectorias de agentes SWE, SWE‑smith, SWE‑Gym, CoderForge‑Preview, ACC, RepoBench/CrossCodeEval/RepoCoder, aiXcoder CoLT, godot‑dodo, wallstoneai dataset.
- Documenté todo el roadmap de desarrollo del LLM de Godot en imágenes y texto.
  - Estructuré el flujo completo como `datos → chatbot RAG de primera fase → SFT → DPO → agente SWE`.
  - Dividí desde la fase de preparación Stage 0 hasta la mejora continua Stage 6, cubriendo recolección/estructuración de datos, chatbot RAG de primera fase, etiquetado de datos, entrenamiento del modelo, desarrollo del agente SWE y operación/re‑entrenamiento.
  - El punto clave es crear primero un chatbot RAG de primera fase como experto en la documentación de Godot, usar ese chatbot para etiquetar y procesar datos de GitHub, y luego ampliar a entrenamiento del modelo y agente SWE.
- Añadí una nota sobre la estructura de generación de datos basada en el verificador RAG de Godot.
  - En lugar de delegar la decisión final de la etiqueta al LLM, la etiqueta y su validación son determinadas por la tubería del sistema.
  - El LLM solo asume roles de asistencia generativa, como código corregido, explicaciones, preguntas/respuestas SFT, respuestas negativas DPO y borradores de parches.
  - Documenté el flujo que parte de la base de datos de mapeo de API, la base de vectores de la documentación oficial y la base de prototipos de etiquetas, pasando por extracción de símbolos, búsqueda, puntuación de etiquetas, ensamblado/validación de JSONL.
  - Clasifiqué los conjuntos de datos objetivo en ocho categorías: clasificación de versiones, mapeo de API, corrección de migraciones, instrucción SFT, preferencia DPO, explorador de repositorios, generación de parches y verificación de metadatos.
- Registré por separado el flujo MVP que conecta el verificador RAG de Godot con el modelo de codificación Qwen 3.6.
  - Desde la preparación del documento original `godot_docs_full.zip` hasta el chunking inicial con `chunk_docs.py`, el post‑procesamiento exclusivo de Godot y la construcción de la infraestructura de búsqueda local.
  - Combino Vector DB, índice de palabras clave, reranker, base de datos de mapeo de API y base de datos de prototipos de etiquetas para que el sistema decida las etiquetas.
  - Después de estructurar los datos de GitHub, ejecuto el verificador RAG y separo el rol del LLM a asistencia generativa (código corregido, explicaciones, muestras de QA).
  - En la primera fase SFT con Qwen 3.6, el objetivo es priorizar Godot 4, generar salidas básicas de GDScript y rechazar la API de Godot 3; luego se continúa con DPO y expansión al agente SWE.
- Resolví el problema de reflejo del “grass” de GitHub ajustando la configuración de autor/email de Git.
  - Cambié la configuración global de Git a `yyeongjin <appsky1888@gmail.com>`.
  - Detecté que los correos de autor/committer en el historial `main` estaban mezclados entre el correo local, un correo de Naver y los noreply de GitHub.
  - Uniformé autor y committer del historial `main` a `yyeongjin <appsky1888@gmail.com>` y lo empujé al remoto.
  - El estado anterior a la reescritura quedó guardado en la rama local de respaldo `backup/before-author-email-rewrite-2026-06-17`.
- Documentos de registro
  - Nota de investigación: [docs/research-notes/2026-06-17-swe-agent-trajectory-keywords.md](docs/es/research-notes/2026-06-17-swe-agent-trajectory-keywords.md)
  - Nota de investigación: [docs/research-notes/2026-06-17-godot-rag-labeler-data-generation.md](docs/es/research-notes/2026-06-17-godot-rag-labeler-data-generation.md)
  - Nota de investigación: [docs/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md](docs/es/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md)
  - Roadmap: [docs/roadmaps/2026-06-17-godot-llm-roadmap.md](docs/es/roadmaps/2026-06-17-godot-llm-roadmap.md)
  - Retrospectiva de desarrollo: [docs/retrospectives/2026-06-17-godot-rag-judge.md](docs/es/retrospectives/2026-06-17-godot-rag-judge.md)

### 14 de junio de 2026

- En el autobús que subía a Seúl, volví a organizar mis dudas sobre el conjunto de datos/pipeline RAG de Godot 4.
  - Antes pensaba en rastrear la documentación oficial de Godot, convertir proyectos de GitHub a formatos `md` y `jsonl`, y usar un chatbot RAG para determinar si se trata de Godot 3 o 4.
  - Sin embargo, me surgió la duda de si realmente se puede colocar todo el contexto del proyecto y los fragmentos de documentación oficial encontrados en una sola entrada al modelo.
- Reflexioné sobre los límites del contexto de entrada al crear un chatbot RAG.
  - Un proyecto de GitHub incluye README, estructura de directorios, varios archivos `.gd`, archivos de escena y rutas de recursos.
  - Si a eso se añaden los fragmentos de documentación oficial obtenidos mediante RAG, el tamaño de la entrada crece mucho; por eso, diseñar qué archivos y fragmentos seleccionar es más importante que simplemente acumular documentos.
- Planteé preguntas sobre la forma del conjunto de datos de preguntas/respuestas.
  - Una solicitud como “crea un mapa” no siempre se resuelve con una única pieza de código.
  - En la práctica, se requieren varios pasos de razonamiento: comprender la estructura del proyecto, identificar los assets a usar, analizar el estilo de código existente, revisar la sintaxis de Godot 4 y decidir qué archivos modificar.
  - Por lo tanto, me cuestioné si basta con incluir solo el código final en el conjunto de datos de instrucciones, o si también es necesario registrar los procesos de exploración y decisión.
- Consideré la posibilidad de que el peso de Python vuelva a dominar durante el procesamiento por chunks.
  - Incluso si se pide “haz un mapa con Godot 4”, el modelo podría volver a favorecer pesos pre‑entrenados centrados en Python al leer el proyecto y la documentación por chunks.
  - Sentí la necesidad de inyectar fuertemente el contexto de Godot 4 al inicio del prompt y filtrar con mayor rigor en la fase de pre‑procesamiento para evitar que se mezclen código de Godot 3 o respuestas al estilo Python.
- Resumen del día
  - RAG o el rastreo por sí solos no son la solución; lo crucial es diseñar cómo el modelo leerá el contexto real de la solicitud y qué juicios realizará.
  - Decidí dividir el contexto del proyecto por archivo/rol/dependencia y, en los datos de instrucción, incluir no solo la respuesta final sino también, cuando sea necesario, el flujo de exploración y decisión.
  - Es necesario diseñar prompts, etiquetas, filtros y criterios de datos preferidos más robustos para que el contexto de Godot 4 no se diluya durante el razonamiento.
- Retrospectiva de desarrollo: [docs/retrospectives/2026-06-14.md](docs/es/retrospectives/2026-06-14.md)

### 12 de junio de 2026

- Decidí volver a escribir una retrospectiva de desarrollo después de mucho tiempo
  - Durante ese tiempo, el deseo de dejar solo registros perfectos me hizo posponer la documentación
  - Para dejar de forma significativa los intentos y reflexiones de los últimos ~10 días, organicé la investigación y el diseño de arquitectura para crear un modelo de codificación especializado en Godot
- Realicé un experimento para reducir el costo de RunPod desplegando un modelo de la familia Qwen en mi PC local
  - Intenté ejecutar un modelo de 9 B en WSL con una RTX 3060
  - Sin embargo, los problemas de velocidad de conexión y latencia fueron graves; la fase de razonamiento antes de generar la respuesta tardaba más de 5 min, por lo que suspendí el experimento local
- Investigué primero la forma de recopilar datasets para entrenar un modelo especializado en Godot
  - Verifiqué el dataset de referencia de Hugging Face [`wallstoneai/godot-gdscript-dataset`](https://huggingface.co/datasets/wallstoneai/godot-gdscript-dataset)
  - Analicé con Gemini cómo se había creado ese dataset
  - La clave consistía en combinar, por repositorio de GitHub, el [README.md](README.md), los archivos `.gd` y la estructura del proyecto en un solo texto, y usar el archivo de configuración `project.godot` y las diferencias de sintaxis de GDScript para clasificar entre Godot 3 y 4
  - En particular, al aprovechar pistas versionadas como `config_version`, `config/features`, `onready var`, `@onready`, `KinematicBody`, `CharacterBody3D`, se obtuvo la visión de que incluso lenguajes poco comunes sin archivos de dependencias basados en JSON pueden filtrarse por versión
- Para comprender el flujo de fine‑tuning, consulté un video de fine‑tuning sobre el lenguaje de programación clásico OPL
  - Referencia: https://www.youtube.com/watch?v=5wGD92ktQL4
  - Sin embargo, sentí que recopilar el dataset y convertirlo en un formato entrenable son problemas distintos
- Pregunté al coach de SSAFY cómo recolectar eficazmente datos de lenguajes poco comunes de una versión específica
  - Me respondieron que el dataset de Godot que había revisado se asemeja más a un dataset de código bruto que a un dataset de preguntas y respuestas para entrenamiento de asistentes
  - Para crear un producto tipo chatbot, es mejor generar pares pregunta/respuesta con un LLM y transformarlos en un dataset de instrucciones, en lugar de usar los datos crudos tal cual
  - Sin este paso, un modelo tendería a responder a solicitudes como “diseña un mapa” con respuestas centradas en Python, que son las que más ha aprendido
- Evalué como candidato de dataset de instrucciones [`ise-uiuc/Magicoder-Evol-Instruct-110K`](https://huggingface.co/datasets/ise-uiuc/Magicoder-Evol-Instruct-110K)
  - La mayor parte está escrita en Python, por lo que no es adecuada para usar directamente como dataset de entrenamiento exclusivo de Godot 4
  - Me pregunté “¿Podría hacer que el modelo responda sobre Godot sin mencionar explícitamente Godot?” pero concluí que, dado el gran peso del conocimiento de Python en el modelo, proporcionar claramente el contexto `Godot` en la pregunta aumenta la probabilidad de obtener la respuesta correcta
- Consulté a un senior de la universidad sobre RAG y prompting
  - Me aconsejaron que, en lugar de inyectar todos los datos al modelo, podría ser más realista crear una estructura de búsqueda vectorial basada en documentos Markdown y guiar al modelo a buscar la información necesaria
  - Re‑indexar grandes volúmenes de documentos es costoso y lento; por ahora, una arquitectura basada en búsqueda/prompting parece más adecuada que el entrenamiento directo
- Diseñé la arquitectura inicial para crear un modelo de codificación especializado en Godot
  - Inicialmente pensé en una cadena simple: `recolección de dataset → generación de dataset Q&A → entrenamiento del modelo`
  - Pero surgió el problema de que, para filtrar y generar datos correctos, era necesario comprender bien los cambios de Godot 3 a 4
  - Temí que código de Godot 3, código Python y APIs obsoletas se mezclaran en los datos de respuesta, por lo que reconsideré la arquitectura
- Propuse una estructura que coloca un chatbot RAG basado en la documentación oficial al frente para clasificar y convertir versiones de Godot 3/4
  - Crawleé la documentación oficial de migración de Godot y la documentación de Godot 4 para crear un chatbot RAG, y usarlo para determinar si los datos recolectados pertenecen a Godot 3 o 4
  - Luego, solo los datos identificados como Godot 4 se procesarían para crear el dataset de instrucciones
- Obtuve insights adicionales de ChatGPT sobre la dirección del entrenamiento SFT/DPO
  - En SFT se pueden crear tareas como clasificación Godot 3/4, conversión Godot 3 → 4, generación de código Godot 4, corrección de errores Godot 4, y rechazo/corrección de API Godot 3
  - En DPO/Preference se puede estructurar datos de preferencia con `respuesta mala = respuesta que mezcla código Godot 3`, `respuesta buena = código puro de Godot 4`
- Utilicé [`unclecode/crawl4ai`](https://github.com/unclecode/crawl4ai) para rastrear la documentación oficial de Godot
  - Documento inicial: https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.html
  - Crawlé y documenté cerca de 1 500 páginas, incluyendo la documentación oficial de Godot 4, la guía de migración Godot 3 → 4, la referencia de clases de Godot 4 y los tutoriales
  - Aunque parecía mucho, representa solo alrededor del 3 % del contexto total del modelo
- Pedí consejo adicional a un senior sobre el cuello de botella de I/O de disco en la tubería de almacenamiento y entrenamiento
  - Me recomendaron procesar la adquisición y pre/post‑procesamiento de datos lo más cerca posible del tiempo real, y ejecutar el entrenamiento en modo batch
  - Decidí considerar un procesamiento por lotes basado en métricas, ejecutando refuerzo o fine‑tuning cuando el dataset supere cierto umbral
  - Como el costo de re‑indexado es estructuralmente difícil de eliminar, la estabilidad de la tubería de adquisición y procesamiento de datos es más importante que la latencia del entrenamiento
- Dirección general actual
  - Crawl de la documentación oficial para construir una base de conocimiento RAG basada en Godot 4
  - Recolección de proyectos Godot en GitHub y fusión de README, estructura del proyecto y archivos GDScript por repositorio
  - Filtrado inicial usando la configuración `project.godot` y diferencias de sintaxis entre Godot 3/4
  - Uso de un chatbot RAG para determinar si el contenido es Godot 3/4, si usa APIs obsoletas y su idoneidad para Godot 4
  - Generación de datos de instrucción/respuesta a partir de los datos filtrados para Godot 4
  - Entrenamiento del modelo de codificación Godot 4 con datos SFT y DPO/Preference
- Retrospectiva
  - Durante los últimos 10 días, el deseo de dejar solo resultados terminados me impidió registrar el proceso
  - Sin embargo, los experimentos fallidos, los obstáculos y los cambios de decisión intermedios son los registros que realmente guían la siguiente dirección
  - En adelante, en lugar de buscar la perfección, me comprometo a documentar continuamente el flujo de intentos y decisiones para seguir mejorando
- Retrospectiva de desarrollo: [docs/retrospectives/2026-06-12.md](docs/es/retrospectives/2026-06-12.md)

### 2 de junio de 2026

- Como modelo auxiliar para tareas de Godot, se decidió probar recientemente [`bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit`](https://huggingface.co/bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit)
  - Sin embargo, dado que dicho modelo tiene capacidades limitadas de interpretación de imágenes, se organizará de modo que Codex asuma un papel auxiliar al revisar y analizar directamente las imágenes de los assets
  - Codex guardará en [assets/ASSET_LABELS.md](assets/ASSET_LABELS.md) la ruta del asset, su tamaño en píxeles, uso, si está duplicado y notas de precaución, todo en inglés
  - Se planea que Qwen, al seleccionar assets durante la codificación en Godot, consulte la descripción documentada del asset en lugar de abrir directamente el PNG
- Desde Qwen, mediante `web-search-mcp` se investigaron candidatos de Reddit MCP y se añadió [`karanb192/reddit-mcp-buddy`](https://github.com/karanb192/reddit-mcp-buddy)
  - Se experimentará integrando el flujo de búsqueda/investigación de Reddit como MCP para encontrar más fácilmente casos de la comunidad o material de solución de problemas relacionado con Godot
- Como proyecto de referencia para ejecutar el modelo localmente, se revisó [`noonghunna/club-3090`](https://github.com/noonghunna/club-3090)
  - Se evaluará si puede servir de guía para simplificar la configuración de ejecución del modelo en entornos GPU/servidor locales
- Como candidato para experimentos de fine‑tuning/entrenamiento, se revisó [`hiyouga/LLaMA-Factory`](https://github.com/hiyouga/LLaMA-Factory)
  - En el futuro, si se acumulan patrones de trabajo o casos de falla en Godot que requieran adaptación o ajuste del modelo, se probará esta herramienta
- `qwen2.5-coder` mostró respuestas diferentes según se ejecutara con vLLM o con llama.cpp
  - En llama.cpp, la llamada a herramientas de Qwen Code no se conectó correctamente, generando textos como `<function=glob>`
  - En vLLM la posibilidad de llamadas a herramientas es mayor, pero en los experimentos actuales ninguno de los dos condujo a correcciones de código estables
  - La combinación actual de modelo/servicio carece de la capacidad de comprender y reparar el contexto completo del proyecto; sin embargo, se decidió considerarlo como un desafío de fine‑tuning y alineación del entorno en lugar de abandonarlo
  - El objetivo es transformar a Qwen de una herramienta auxiliar limitada a un agente de codificación capaz de realizar correcciones reales de código
- Se buscarán más ideas sobre AlphaEvolve, mencionado por el coach, y se decidirá si incorporarlo al flujo de experimentación/optimización del proyecto
- Retroalimentación del desarrollo: [docs/retrospectives/2026-06-02.md](docs/es/retrospectives/2026-06-02.md)

### 1 de junio de 2026

- Se ejecutó el proyecto Godot y se verificaron los resultados de generación del mapa
  - El trabajo práctico del día consistió en lanzar Godot y observar el estado del mapa
  - El modelo no pudo interpretar de forma fiable las imágenes y resultados en pantalla, dificultando la toma de decisiones sobre mejoras del mapa
- Personalización del MCP de investigación web en un repositorio privado
  - Se ajustó `web-search-mcp` para que coincidiera con el flujo de búsqueda y la salida deseada
  - En herramientas distintas a Qwen Code, la usabilidad del MCP de búsqueda web resultó menos satisfactoria de lo esperado, generando frustración
- Pruebas comparativas entre Qwen Code, Codex y OpenCode
  - Qwen Code tiende a repetir respuestas y a reintentar planes con frecuencia
  - Codex y OpenCode mostraron limitaciones en la comprensión del contexto de Godot y en la interpretación de imágenes
  - Algunas herramientas fallan al elaborar un plan y, como sub‑agente de investigación, consultan el sistema de archivos, rompiendo el flujo previsto
- Experimentos con modelos especializados para Godot
  - Se utilizó el modelo `bekoozkan/godot-gemma-4-e4b-it-GGUF` de Hugging Face en RunPod
  - Referencia: https://huggingface.co/bekoozkan/godot-gemma-4-e4b-it-GGUF
  - Varios modelos tienden a proponer patrones de código de versiones anteriores de Godot en lugar de la versión más reciente, por lo que se probó un modelo especializado
  - Sin embargo, este modelo especializado tiene pocos parámetros y una comprensión de contexto limitada, por lo que no resultó tan estable como se esperaba
- Reflexión sobre el uso de herramientas de IA
  - Qwen Code parece que, sin una afinación cuidadosa, seguirá presentando problemas repetitivos sin importar el modelo usado
  - Las tareas de Godot son difíciles de considerar completadas sin una verificación visual del resultado en ejecución
  - Se dejó la impresión de que este campo no encaja bien con mis habilidades
  - A partir de mañana, se decidirá recopilar los patrones de trabajo de Godot necesarios y probar fine‑tuning directamente
- Retroalimentación del desarrollo: [docs/retrospectives/2026-06-01.md](docs/es/retrospectives/2026-06-01.md)
- Acta de la reunión: [docs/meetings/2026-06-01.md](docs/es/meetings/2026-06-01.md)

</details>

<details>
<summary>Mayo de 2026</summary>

### 29 de mayo de 2026

- Organización del entorno de automatización de Qwen Code
  - Se alinearon los flujos de trabajo `.github` y la ruta de configuración `.qwen` del repositorio original `qwen-code` en la rama `test/ci-verify`
  - Como el directorio `.qwen` está ignorado, se forzó su inclusión con `git add -f .qwen`
  - Se verificó la configuración de GitHub Actions relacionada con revisiones de PR de Qwen, triage de issues y bots de seguimiento
  - El guardia de repositorio exclusivo de `QwenLM/qwen-code` se ajustó en el workflow de automatización de Qwen según los criterios del repositorio actual
- Resumen de la integración de la API de Qwen en RunPod auto‑alojada
  - Según los Secrets de GitHub Actions, se requieren `OPENAI_API_KEY`, `OPENAI_BASE_URL` y `OPENAI_MODEL`
  - `QWEN_CODE_BOT_TOKEN` y `CI_BOT_PAT` no son claves de API del modelo, sino tokens de PAT de GitHub
- Limpieza del CI
  - Se eliminaron los checks de SDK Python y el workflow de E2E Tests que asumen la estructura original de Qwen Code
  - El proyecto actual no contiene `packages/sdk-python`, `npm run build`, `npm run bundle` ni la estructura `test:e2e`, por lo que mantener el CI original provocaría fallos
  - `Idea World CI` se simplificó para el repositorio actual, centrado en `npm ci` + `npm run lint`
  - En el PR #3, tras pasar los últimos checks de lint y ejecutar manualmente la revisión de PR de Qwen, se completó el squash merge
- Investigación del MCP de búsqueda web
  - Se revisó `web-search-mcp`, que ofrece búsquedas en `bing`, `brave` y `duckduckgo`
  - Referencia: https://github.com/mrkrsl/web-search-mcp
  - Se planea forkearlo más adelante y personalizar el formato de resultados y el flujo de Qwen Code
- Problemas detectados al usar el modelo Qwen 3.6
  - Se interpretó erróneamente que la sincronización del workflow `.github` podía lograrse copiando algunos archivos de `.qwen`
  - Se confirmó que, cuanto más simple sea la sincronización de directorios, mayor es la necesidad de validar primero las diferencias entre origen y destino
  - La capacidad de encontrar resultados de búsqueda mejoró, pero la interpretación de esos resultados dentro del contexto de trabajo de código aún requiere validación adicional
- Después de las 2 p.m., una interrupción de internet desconectó el servidor Qwen en RunPod, deteniendo la verificación automática adicional
- Retroalimentación del desarrollo: [docs/retrospectives/2026-05-29.md](docs/es/retrospectives/2026-05-29.md)

### 28 de mayo de 2026

- Creación del proyecto
- Organización del concepto del juego de agricultura
- Recolección y descarga de activos del juego completada (132 PNG)
  - Clonar repositorio de GitHub: GuardianofNature, FarmLands, Sproutville, OldTownFarm, claude-farmer
  - Fuente: Sprout Lands (Cup Nooble, CC0), SpriteCook (CC0), Kenney (CC0), CraftPix (Licencia gratuita)
  - Clasificación de activos: personajes (26), mosaicos (19), objetos (36), interfaz (31)
  - Todos disponibles para uso comercial
- Configuración de la canalización CI/CD: GitHub Actions + reviewdog + ESLint + actionlint
  - Migración de ESLint v9 a configuración plana (`.eslintrc.json` → `eslint.config.js`)
  - Corrección del bug `fail_level` de reviewdog (`errors` → `error`)
  - Revisión de PR con CodeRabbit AI — todas las verificaciones aprobadas (5/5 ✅)
  - Integración con CodeFactor completada — puntuación de código (A~F) evaluada automáticamente
- Integración de herramientas de IA: CodeRabbit + Qwen Code (autoalojado en RunPod)
- LLM: Qwen 3.6 35B (RunPod) para el desarrollo
- Reflexión del desarrollo: [docs/retrospectives/2026-05-28.md](docs/es/retrospectives/2026-05-28.md)

</details>

## Estructura de los activos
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
