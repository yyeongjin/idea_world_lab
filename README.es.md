<!-- multilingual-docs: source=README.md lang=es hash=10f7d8bfde3fbfeec843c5e16f1ddef8988792011b2d60aa775f0fc778dff49c -->

# Idea World Lab

[한국어](README.md) | [English](README.en.md) | [日本語](README.ja.md) | [中文](README.zh.md) | [Português (BR)](README.pt-BR.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Русский](README.ru.md)

> Un laboratorio personal donde experimento y registro el uso de Godot, la recolección de datos y la creación de herramientas para crear `idea_world`.

## Dirección del repositorio

Al principio comenzó como un repositorio para crear juegos. Quería implementar dentro del juego escenas que había querido probar en la vida real, como una simulación de agricultura familiar.

Ahora el enfoque se ha ampliado a comprender mejor Godot, y a crear herramientas que expliquen, reparen y transformen código de Godot. Finalmente, con esa experiencia y esas herramientas, quiero crear también el `idea_world` que deseo.

Por eso este repositorio se parece más a un `idea_world_lab`. No es simplemente un lugar para lanzar ideas, sino un espacio de trabajo donde dejo anotaciones de experimentos, retrospectivas, arquitectura, recolección de datos, preparación de entrenamiento de modelos y dirección de desarrollo de juegos que son necesarios para construir `idea_world`.

No pretende verse como un producto terminado. Incluye experimentos fallidos y decisiones vacilantes, dejando constancia de cómo pienso y corrijo las cosas.

## Naturaleza del proyecto

No quiero que este proyecto sea solo un ejemplo de RAG copiado de la documentación de Godot. Recopilo material basado en la documentación oficial, preservo el texto original, separo funciones de tabla, emparejo fuentes, añado validadores y registro flujos de depuración para verificar fallos.

Los documentos oficiales de Godot y los assets externos dentro del repositorio siguen sus licencias originales y se indican por separado. Las retrospectivas, diagramas, capturas de pantalla, flujos de validación, orden de explicaciones y registros de diseño de herramientas son trabajos creados por mí.

Este proyecto no busca monopolizar el concepto abstracto de RAG. Dentro del ecosistema de código abierto quiero aprender y compartir, pero dejando claro el origen y contexto de mis fallos y flujos de diseño.

Las licencias y fuentes externas se detallan en [LICENSE](LICENSE) y [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Juego que originalmente quería crear

El juego que imaginé al principio fue una simulación de agricultura familiar. Quería capturar la tranquilidad que sentí en Stardew Valley, la sensación de vivir calmadamente en una granja, y recrear en el juego una vida que en la realidad es difícil de experimentar.

Ahora estoy creando primero modelos y herramientas de Godot que me ayuden a hacer ese juego mejor, en lugar de enfocarme directamente en la producción del juego. No es que la dirección haya desaparecido, sino que se ha ampliado a trabajos de base necesarios para crear el juego.

## Intereses actuales

- Recolección de la documentación oficial de Godot y conversión a JSONL
- Organización de evidencias para la migración de Godot 3 → Godot 4
- Diseño de conjuntos de datos para explicar y transformar código de Godot
- Experimentos con flujos de llamada a Retriever, Validator y LLM
- Crear herramientas y modelos que luego puedan volver a conectarse con la producción de juegos

## Flujo de desarrollo/automatización

- **LLM**: Experimentos basados en Qwen 3.6 35B. Validando flujos de clasificación de documentación, explicación de código y generación de datos de migración de Godot
- **AI PR review**: Con CodeRabbit GitHub App y, por separado, adaptando el workflow de qwen-code a mi gusto para dejar comentarios en PRs
- **AI PR review API**: Inicialmente se detuvo por costos, pero se cambió a usar openai/gpt-oss-120b:free en el nivel gratuito de OpenRouter y se está reintentando
- **Static CI**: GitHub Actions + ESLint
- **Puntuación de código**: Evaluación automática CodeFactor de la A~F
- **Assets**: Revisión de assets gratuitos/CC0 como Sprout Lands, FarmLands, SpriteCook, Kenney, etc.

## Diario de desarrollo

<details open>
<summary>Julio 2026</summary>

### 17 de julio de 2026

- Convertí la documentación oficial a JSONL con el *Markdown → JSONL Converter*, alcanzando 1 328 entradas
- Generé el favicon
- Mejoré el algoritmo SEO
- Retrospectiva: [docs/retrospectives/2026-07-17.md](docs/es/retrospectives/2026-07-17.md)

### 15 de julio de 2026

- Hoy trabajé en el autobús que subía a Seúl.
- Revisé desde el principio el flujo de clasificación, generación de código sintético, generación de JSONL y validación basándome en el documento de análisis del código `Qwen Validation Debugger` escrito el 13 de julio.
- Al analizar, identifiqué los siguientes problemas:
  - La explicación de la fase de clasificación `common`/`separate` se trasladó tal cual a la entrada de generación de código, lo que permitió que una sintaxis de versión incorrecta se mezclara como base factual en la siguiente fase de generación.
  - No se verificó si el código sintético generado era parseado por el motor Godot, de modo que sintaxis exclusiva de Godot 4 podía aparecer en código de Godot 3 y aun así pasar a la siguiente etapa.
  - Resultó difícil garantizar que el código generado por versión se mantuviera independiente y que ambos códigos conservaran la misma funcionalidad, flujo de entrada, objetivo y resultados.
  - No se restringieron suficientemente los tipos de campo y la estructura anidada de la respuesta JSONL, lo que permitía la generación de formas diferentes al esquema existente.
  - Al generar JSONL negativo, el código actual podía incluirse, lo que provocaba que el modelo reutilizara evidencia directa del código actual.
  - Cuando faltaba evidencia directa previa o había ranuras de versión distinta, el modelo podía decidir incorrectamente y producir un `sí` erróneo.
  - Falta de limitaciones de reintento y de respuestas estructuradas diferenciando HTTP 429, 502, 503, 504, cierres de conexión y tiempos de espera.
- Concluí que, en lugar de solucionar solo con ajustes parciales de prompts, era necesario replantear el flujo desde la base; redacté un nuevo documento que define el orden de entrada, generación, inspección, esquema y juicio para los datos sintéticos E2E.
- Reorganicé el objetivo del `Qwen Validation Debugger` para volver a enfatizar que se verifica el E2E con datos sintéticos antes de crear el Retriever y el validador.
- Separé la descripción del modelo de clasificación de la entrada de generación de código sintético para evitar que se mezcle con la generación de código Godot 3/4.
- Mejoré el proceso para que el código sintético generado no solo sea juzgado por Qwen, sino que se inspeccione inmediatamente con `--check-only --script` en los motores Godot 3/4.
- Modifiqué la generación de JSONL negativo para que no copie el código actual, seleccionando dinámicamente otros ítems de prueba y verificando después si se superpone con evidencia directa del código actual.
- Ahora se valida el esquema JSONL existente verificando campos obligatorios, tipos, enum y presencia de campos adicionales; los juicios que pueden resolverse solo con la versión y evidencia textual directa se procesan antes de llamar al modelo.
- Diseño y registro de pruebas: [docs/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md](docs/es/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md)
- Conecté el dominio `ideaworldlab.com` comprado en Cloudflare al proyecto Vercel y completé la verificación DNS y la emisión del certificado HTTPS.
- Configuré la base SEO/GEO para que las páginas analizadas desde README y docs se reflejen automáticamente en canonical, hreflang, sitemap, robots, Open Graph y JSON‑LD sin necesidad de registrar cada documento individualmente.
- Registré un sitemap dinámico que incluye coreano, inglés, japonés, chino, portugués (Brasil), español, francés, alemán, ruso y `x-default` en Google Search Console, confirmando que 1 074 páginas de `ideaworldlab.com` fueron reconocidas correctamente.
- Registrado en Google, Bing, Naver y Yandex.
- Baidu requiere número de teléfono y datos regionales chinos para registrar sitios, por lo que quedó excluido de esta ronda de registros de motores de búsqueda.
- Retrospectiva: [docs/retrospectives/2026-07-15.md](docs/es/retrospectives/2026-07-15.md)

### 13 de julio de 2026

- Con el Markdown → JSONL Converter aumenté la recolección de documentos oficiales en JSONL de 1 260 a 1 281.
- Continué el registro en `Qwen Validation Debugger` del número 33 al 35.
- El registro en motores de búsqueda, la corrección del programa de depuración, el cansancio y la insatisfacción con el diseño del sitio web se combinaron, provocando un fuerte burnout y la necesidad de cambiar tanto el espacio de trabajo como el método de trabajo.
- Para distinguir si el problema del `Qwen Validation Debugger` era de prompt, de código o de generación, redacté un documento de análisis de la estructura del código: [docs/observations/2026-07-13-qwen-validation-debugger-code-analysis.md](docs/es/observations/2026-07-13-qwen-validation-debugger-code-analysis.md)
- Hoy solo organicé el `Qwen Validation Debugger`.
- Retrospectiva: [docs/retrospectives/2026-07-13.md](docs/es/retrospectives/2026-07-13.md)

### 12 de julio de 2026

- Desplegué la aplicación de diario de desarrollo multilingüe en Vercel en modo producción.
- Enlace de despliegue: [https://ideaworldlab.com](https://ideaworldlab.com)
- Comenzó con el dominio predeterminado de Vercel y luego cambié el enlace oficial a un dominio personalizado.
- Con el Markdown → JSONL Converter aumenté la recolección de documentos oficiales en JSONL de 1 230 a 1 260.
- El 11 de julio introduje una canalización de traducción automática.
- Retrospectiva: [docs/retrospectives/2026-07-12.md](docs/es/retrospectives/2026-07-12.md)

### 10 de julio de 2026

- Se avanzó la recolección de la conversión de la documentación oficial a JSONL con **Markdown → JSONL Converter**, pasando de 1180 a 1230 elementos.
- Se constató que la canalización de traducción multilingüe se retrasa más de lo esperado, por lo que la estabilización podría tardar bastante.
- Se probó la canalización de sincronización de documentos multilingües en un repositorio privado, y se establecieron los siguientes criterios.

#### Criterios de estructura de documentos:

- El documento en coreano se toma como documento base.
- Los documentos en otros idiomas se ubican bajo la forma `docs/<lang>/...`.
- Las rutas que estaban directamente bajo `docs/` se consideran documentos base en coreano y se trasladan a `docs/ko/...`.
- Los códigos de idioma deben ser estándares (p. ej., `ja`, `zh`, `pt-BR`) y no códigos arbitrarios como `jp` o `ch`.
- El `README.md` en la raíz se mantiene como documento raíz.
- Las traducciones del README también se tratan como basadas en la raíz.
- Evitar que una modificación del `README.md` se propague erróneamente a archivos dentro de `docs/`.
- Evitar que carpetas de idioma existentes como `docs/en`, `docs/ja` se aniden (p. ej., `docs/ko/en`).
- En pruebas con archivos comprimidos, solo se extraen y reflejan `README` y `docs`.

#### Criterios de enlaces y rutas:

- Los enlaces internos de README y docs se cambian según el idioma de destino. Por ejemplo, un enlace `docs/ko/...` en el README coreano pasa a `docs/en/...` en el README inglés.
- Las rutas relativas entre documentos dentro de `docs` también se ajustan al idioma de destino.
- Mantener intactas las rutas de imágenes, enlaces a subdirectorios y rutas relativas durante la traducción/sincronización.
- Los enlaces de idioma en el README deben presentarse de forma que el usuario perciba que está navegando o cambiando al documento en ese idioma.

#### Criterios de sincronización automática:

- Cuando se agrega un archivo en `docs/ko`, se crea el archivo correspondiente en los demás idiomas.
- Cuando se elimina un archivo en `docs/ko`, se elimina también el archivo correspondiente en los demás idiomas.
- Cuando se modifica un archivo específico en `docs/ko`, solo los archivos correspondientes en los demás idiomas se marcan para regeneración.
- No se traduce todo desde cero en cada ejecución.
- Los archivos/idiomas que ya se tradujeron con éxito no se vuelven a traducir.
- No se eliminan los resultados exitosos aunque haya fallos.
- Sólo se elimina el archivo que falló y, en la siguiente ejecución, se vuelve a generar ese archivo.
- Se omiten las carpetas de idioma que ya coinciden mediante comparación de número de archivos o archivos de versión simples.
- Los archivos de versión usan formas simples como `v1` o un número, en lugar de JSON/ hashes complejos.

#### Criterios de procesamiento de traducción:

- Las traducciones se prueban con la API real.
- No se utilizan respuestas simuladas de éxito.
- Se determina el tamaño de los fragmentos (chunks) según los límites oficiales de contexto/salida del modelo.
- Se prioriza cortar la salida para que no supere `max_tokens`, incluso si el contexto de entrada es mayor.
- Cada fragmento se verifica inmediatamente después de traducirlo.
- Las áreas que fallan en la verificación se colocan en una cola.
- Sólo los fragmentos fallidos en la cola se subdividen con mayor profundidad y se vuelven a traducir/re‑verificar.
- Se evita la estrategia de verificar todo al final después de concatenar todos los fragmentos.

#### Criterios de verificación:

- Confirmar que no quede texto en coreano en el resultado de la traducción.
- Verificar que no se hayan perdido espacios.
- Asegurar que la estructura Markdown se conserve.
- Comprobar que los bloques de código, enlaces, imágenes y encabezados se mantengan.
- No juzgar únicamente por la longitud reducida en idiomas como el chino.
- Leer el producto final para detectar cualquier anomalía respecto al original.

#### Criterios de registro de fallos:

- Diferenciar causas de fallos como `HTTP 429`, `504`, `RemoteDisconnected`, `finish_reason=length`, respuestas vacías, etc.
- Registrar encabezados de respuesta, cuerpo, tiempo de respuesta, modelo, tamaño de entrada y consumo de tokens.
- Evitar que un solo fallo detenga toda la canalización o elimine los resultados generados.
- Analizar la causa antes de repetir intentos si los fallos son recurrentes.

#### Criterios de uso de la API de NVIDIA:

- La canalización de traducción se prueba con la API de NVIDIA.
- `gpt-oss-120b` acepta contextos de entrada de hasta 128 k tokens, pero la política de NVIDIA limita la salida a aproximadamente 4096 tokens.
- Aunque se pueda enviar una gran entrada, la salida puede truncarse; por ello, el tamaño de los fragmentos se basa en el límite de salida de 4096 tokens.
- Se intentan hasta 40 llamadas por minuto; ante errores, se aplican políticas de espera y reintento.

#### Criterios de codificación rígida:

- Se emplean reglas estructurales como `docs/<lang>`, marcadores, expresiones regulares de enlaces y análisis de bloques de código.
- No se sustituyen ni eliminan palabras arbitrariamente.
- No se elimina `example.com` de forma arbitraria.
- No se registra cada archivo de documentación mediante su ruta individual.
- No se forzan sustituciones de expresiones o palabras específicas.

#### Criterios operacionales:

- Se revisan tanto GitHub Actions como el runner auto‑alojado en Mac.
- En Mac, el flujo incluye commit y push automáticos al finalizar.
- Se brinda una vista del progreso similar a la de GitHub Actions.
- Los logs deben indicar qué idioma/archivo/fragmento está en proceso.
- Se registran claramente el nombre de la rama, URL de ejecución, causa del fallo y progreso actual.

### Otros hallazgos interesantes

- Se revisó el documento **[Pollinations APIDOCS.md](https://github.com/pollinations/pollinations/blob/master/APIDOCS.md#text-generation-api)**.  
  - Con `curl` se puede obtener una respuesta de texto y generar imágenes sin necesidad de una clave API.  
  - Parece una buena opción para experimentar sin preocuparse por facturación.  
  - Se desarrolló un prototipo divertido y se planea seguir usándolo antes de publicar.

- Se reorganizó la estructura de ranuras JSONL de **`Qwen Validation Debugger`**:
  - `docs_chunks` se mantiene como evidencia de explicación de código, conservando slots separados para código Godot 3 y Godot 4.
  - En lugar de crear JSONL separados para `api_mapping` y `label_prototypes` de Godot 3 y Godot 4, se combinan ambos códigos en un solo JSONL de conversión `3 → 4`.
  - Las expectativas de validación para la conversión `3 → 4` son: código Godot 3 → **sí**, código Godot 4 → **no**.
  - Para la conversión sin relación, la expectativa es **no** tanto para Godot 3 como para Godot 4.

- Reflexión: **[docs/retrospectives/2026-07-10.md](docs/es/retrospectives/2026-07-10.md)**.

### 8 de julio de 2026

- Con el conversor Markdown → JSONL se incrementó la cantidad de documentos oficiales convertidos de JSONL de 1074 a 1180.
- En la madrugada trabajé junto a un compañero de SSAFY y conversamos sobre filosofía de IA, astronomía y varias hipótesis, lo que me hizo sentir que mi pensamiento se expandió bastante.
- Conversando con el compañero de SSAFY sobre el tema “¿No será la IA igual a los humanos?”, reflexionamos comparando el aprendizaje de IA y el aprendizaje humano.
  - El proceso por el que un bebé aprende el mundo mediante sentidos como visión, audición y olfato me recordó al SFT, y la forma en que los padres corrigen al repetir las mismas palabras me hizo pensar en el DPO.
  - Imaginé que, si se creara una simulación de IA, podría incluir una IA infantil, una IA entrenada, eventos de descendencia/extinción/nacimiento, y también eventos naturales como la formación de la Tierra, evolución, meteoritos y terremotos.
  - Si todas las IA compartieran la misma filosofía y reglas de seguridad, podrían converger a un promedio o colapsar; por eso creo que es necesario un ecosistema de IA con filosofías y capacidades diferentes.
  - La disminución de la memoria o la demencia en la vejez pueden compararse con las alucinaciones de la IA, y la escritura de diarios, la lectura y la comprensión de contexto se sienten como un aprendizaje continuo y una corrección de la memoria también para los humanos.
- Revisé brevemente los materiales de referencia que compartió el compañero de SSAFY:
  - [Docusaurus Playground](https://docusaurus.io/docs/playground): página para probar directamente el sitio de documentación de Docusaurus en el navegador.
  - Artículo de Meta Astryx de DesignCompass: artículo sobre el sistema de diseño basado en React + StyleX publicado por Meta. Me llamó la atención que es un sistema de diseño pensado para que los agentes de codificación de IA lo comprendan y lo usen fácilmente.
- A medida que el README crece, consideré que la revisión de PR de Qwen podría quedar atrapada leyendo el cuerpo del README y no captar el contexto real del código.
- Modifiqué el flujo de trabajo de revisión de PR de Qwen para excluir `README.md` de la entrada de revisión.
- Registré del número 23 al 32 con `Qwen Validation Debugger`.
- Retrospectiva: [docs/retrospectives/2026-07-08.md](docs/es/retrospectives/2026-07-08.md)

### 7 de julio de 2026

- Mientras traducía ayer, se me ocurrió una idea: ¿qué tal si publico mis retrospectivas, registros de fallos y procesos de pensamiento en Vercel como sitios en 9 idiomas?
- Por ahora es solo una nota de idea; consideraré su implementación después de introducir un programa de traducción.
- Con el conversor Markdown → JSONL se incrementó la cantidad de documentos oficiales convertidos de JSONL de 1040 a 1074.
- Continué con `Qwen Validation Debugger` solo hasta el número 23 después del 22.
- Retrospectiva: [docs/retrospectives/2026-07-07.md](docs/es/retrospectives/2026-07-07.md)

### 6 de julio de 2026

- Decidimos crear un modelo de Godot y, basándonos en él, desarrollar juegos; por eso anotaremos las palabras clave diarias en [docs/story/README.md](docs/es/story/README.md).
- Con el conversor Markdown → JSONL se incrementó la cantidad de documentos oficiales convertidos de JSONL de 950 a 1040.
- Con `Qwen Validation Debugger` registré del número 11 al 22 después del 10.
- Intentamos ejecutar el sistema de traducción mediante un workflow de GitHub, pero problemas de límite y tiempos de procesamiento nos obligaron a cambiar a ejecución local en MacBook. Sin embargo, al traducir por fragmentos a veces se obtienen respuestas vacías, por lo que la implementación se ha retrasado un poco.
- Retrospectiva: [docs/retrospectives/2026-07-06.md](docs/es/retrospectives/2026-07-06.md)

### 5 de julio de 2026

- Después de aplicar una licencia estricta el 4 de julio, no pude dormir bien y me sentí incómodo, así que ordené mis ideas.
- Creé `idea_world` como un repositorio de hobby, pero me pareció que la advertencia fuerte no coincidía con la naturaleza del repositorio.
- Con esta ocasión redacté una retrospectiva para reflexionar sobre mí mismo.
- Con el conversor Markdown → JSONL se incrementó la cantidad de documentos oficiales convertidos de JSONL de 850 a 950.
- La mayoría de los modelos de endpoint gratuito de NVIDIA tienen un `max_tokens` de alrededor de 4096, lo que limitó nuestras pruebas del pipeline de traducción.
- Retrospectiva: [docs/retrospectives/2026-07-05.md](docs/es/retrospectives/2026-07-05.md)

### 4 de julio de 2026

- Tengo un fuerte apego a mi trabajo, así que generé un archivo de licencia para proteger el código/documentación/datos del repositorio.
- La licencia raíz se aplica a mis obras originales, mientras que la documentación de Godot y los assets externos conservan sus licencias originales; añadí una notificación separada en [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
- En ese momento temía que mi trabajo fuera reempaquetado bajo otro nombre, pero el 5 de julio decidí suavizar la redacción y enfocarme en la atribución y notificaciones.
- Próximamente organizaré masivamente documentos que incluyen la hoja de ruta, retrospectivas, diarios de observación y registros de implementación.
- Basándome en el flujo de traducción de la documentación oficial de GitHub, coloqué provisionalmente enlaces multilingües del README en 9 idiomas:
  - Inglés, coreano, japonés, chino simplificado, portugués de Brasil, español, francés, alemán, ruso.
- El pipeline de traducción probado el 3 de julio funcionó razonablemente bien con 4 idiomas; para ampliarlo a los 9 será necesario más testing.
- Retrospectiva: [docs/retrospectives/2026-07-04.md](docs/es/retrospectives/2026-07-04.md)

### 3 de julio de 2026

- Vi en Instagram Reels que NVIDIA ofrece una API de modelos en `https://build.nvidia.com/models`.
  - Al día de hoy, el filtro “Free Endpoint” muestra 78 endpoints gratuitos.
  - Es necesario confirmar el alcance real de la oferta gratuita, los límites de llamadas y las condiciones de uso por modelo.
  - Evaluaremos cómo integrar esto en el flujo de procesamiento de documentación y datos de Godot.
- Dado que actualmente hay mucha documentación acumulada, planeamos construir un sistema de traducción automática.
  - Primero debemos diseñar un flujo que permita organizar la documentación oficial, retrospectivas y documentos de diseño en varios idiomas.
  - El flujo de traducción automática ya está siendo probado en un repositorio privado.
  - El pipeline de traducción usando la API de modelos gratuitos de NVIDIA funciona parcialmente con secretos de workflow de GitHub.
  - Cuando esté completamente estabilizado, lo implementaremos; la traducción y sincronización suelen llevar bastante tiempo.
- Con el conversor Markdown → JSONL se incrementó la cantidad de documentos oficiales convertidos de JSONL de 737 a 850.
- Con el `Qwen Validation Debugger` creado el 30 de junio, validé 10 de los 50 ítems de prueba:
  - En el ítem 1, el validador consideró como “sí” una alternativa de explicación de código en `docs_chunks` que yo había usado como evidencia.
  - En los ítems 3, 4 y 7, la justificación de migración basada en Godot 3 también se marcó como “sí” en fragmentos de código de Godot 4, lo que es problemático.
  - En el ítem 8, una alternativa de `docs_chunks` sobre un tema similar se aceptó como “sí” aunque su comportamiento real difiere del código.
  - En lugar de bloquear ciertas cadenas, estamos afinando el prompt de validación para que evalúe con mayor precisión la relación entre el código actual y las candidatas en JSONL.
- Retrospectiva: [docs/retrospectives/2026-07-03.md](docs/es/retrospectives/2026-07-03.md)

### 2 de julio de 2026

- No hay retrospectiva separada
- Con el convertidor Markdown → JSONL se incrementó la recolección de documentos oficiales JSONL de 655 a 737
- Por el momento, en lugar de grandes implementaciones, pienso publicar breves registros de recolección diarios
- La recolección solo se realiza cuando se activa RunPod

</details>

<details>
<summary>Junio de 2026</summary>

### 30 de junio de 2026

- Por la temporada de la Copa del Mundo, al ver los partidos no pude dormir bien y no avancé mucho en el trabajo
- La conversión Markdown → JSONL en `localhost:8501` está actualmente en aproximadamente 655 elementos
- Hoy me centré más en crear y pulir una herramienta simple de depuración de pruebas de validación que en una gran recolección/entrenamiento
- Definí la estrategia de la herramienta de depuración de pruebas de validación y desarrollé la herramienta web `Qwen Validation Debugger`
  - La ruta de ejecución es `tools/qwen-validation-debugger`
  - El comando para ejecución local es `npm run validation-debug:debug`
  - La dirección base es `http://127.0.0.1:8520/`
- El 28 de junio creé manualmente fragmentos de código Godot y JSONL con el chatbot Qwen y realicé validaciones de “sí”/“no”
  - Este método demostró ser posible, pero a medida que aumentan los ítems, copiar/pegar y comparar resultados se vuelve excesivo
  - En particular, hay que probar las tres tablas `docs_chunks`, `api_mapping`, `label_prototypes`; si es sintaxis común se requieren 6 ranuras, y si se separa por versión, 12 ranuras, lo que complica mucho la gestión manual
- La herramienta carga como muestra 50 ítems de prueba de Godot y, para cada ítem, Qwen etiqueta si es sintaxis común o si pertenece a Godot 3/4
  - Si es sintaxis común, genera un solo código común
  - Si hay diferencia de versión, genera código para Godot 3 y para Godot 4 por separado
  - Luego configura automáticamente las ranuras JSONL por tabla
- Se confirmó nuevamente que no se pueden agrupar `docs_chunks`, `api_mapping` y `label_prototypes` bajo un único “sí/no”
  - `docs_chunks` sirve como evidencia de descripción de código, por lo que si coincide directamente con el código es “sí”
  - `api_mapping` y `label_prototypes` son evidencia de origen de migración; a menudo, el código ya aplicado en Godot 4 o la sintaxis común corresponde a “no”
  - Por eso, los nombres de las ranuras se dividieron en `evidencia de descripción`, `descripción irrelevante`, `requiere conversión`, `ya aplicado`, `común/innecesario`, `conversión irrelevante`
- El mayor cambio al crear la herramienta fue separar el `código base para generación de JSONL` del `código objetivo de validación`
  - Inicialmente, los JSONL creados con código de Godot 3 solo se validaban con código de Godot 3, y los de Godot 4 solo con código de Godot 4
  - Pero en la práctica también hay que verificar si un JSONL basado en Godot 3 produce “no” al probarlo con código de Godot 4
  - Así, cada ranura tiene botones separados de `validación de código Godot 3` y `validación de código Godot 4`, y los resultados se guardan individualmente
- Después de crear la herramienta, la productividad del desarrollo cambió notablemente
  - Antes se pedía a Qwen cada vez el código y el JSONL, se pegaba en el prompt, se validaba y se comparaba la respuesta esperada mentalmente
  - Ahora la selección de ítems, etiquetado, generación de código, generación de JSONL, validación cruzada Godot 3/4 y revisión de prompt/respuesta cruda se realizan en una sola pantalla
  - En lugar de producir mucho rápidamente, lo más importante fue evitar confusiones sobre qué criterios y qué código se usaron para generar y validar
  - Al repetir los 50 ítems de prueba, se reduce el estado que la persona debe recordar, lo que permite identificar patrones de falla más rápido
- Con esta herramienta se puede ver directamente en pantalla qué prompt se envía, el orden de llamadas para generación/validación masiva de JSONL, y cómo se estructuran los prompts de validación y de solicitud
  - Las respuestas esperadas se fijan según el etiquetado y la naturaleza de la ranura, evitando confusión entre “sí”/“no”
  - Los resultados aparecen inmediatamente por ranura, facilitando la identificación rápida de combinaciones de código y JSONL que fallan
  - Incluso si una falla se debe al prompt, el prompt usado queda visible en pantalla, lo que simplifica su corrección posterior
- Ahora que la herramienta está bastante avanzada, planeo reducir el ritmo, enfocarme en refinar lentamente los criterios de validación en lugar de forzar un aumento de volumen
- Documento de registro: [Estrategia e implementación del Qwen Validation Debugger](docs/es/roadmaps/2026-06-30-validation-debug-strategy.md)
- Retrospectiva: [docs/retrospectives/2026-06-30.md](docs/es/retrospectives/2026-06-30.md)

### 28 de junio de 2026

- Hoy el objetivo es decidir qué flujo elegir entre varias alternativas de búsqueda/validación  
  - Manteniendo `chunkText` como entrada tal cual, debemos determinar cómo combinar BM25, búsqueda de texto completo de PostgreSQL, embedding, reranker y el validador de evidencia directa de Qwen  
  - Al principio no había un diseño definitivo; se había reunido material sobre ventajas y desventajas de cada método de búsqueda obtenido mediante ChatGPT, junto con flujos de respuestas `sí`/`no` como referencia  
  - Posteriormente, basándonos en simulaciones de cada alternativa y una tabla comparativa integral, se decidió adoptar prioritariamente la estrategia F  
  - La estrategia F consiste en conectar `BM25 + embedding + reranker + Qwen direct-evidence validator`  
  - Es decir, se usa `chunkText` como entrada de búsqueda, se amplían los candidatos con BM25 y embedding, se reordenan con el reranker y, al final, Qwen verifica si el JSONL encontrado corresponde directamente al fragmento de código actual  
  - La siguiente validación será probar Qwen con `docs_chunks`, `api_mapping` y `label_prototypes`, 50 elementos por tabla  
  - En cada tabla se dividirán aproximadamente 50 muestras entre casos relevantes y no relevantes, para observar cómo varían las respuestas `sí` y `no` según corresponda  
  - Esta prueba no solo evalúa la calidad de la búsqueda, sino también si el validador de evidencia directa de Qwen acepta o descarta el JSONL como evidencia válida del fragmento de código  
  - Al hacerlo manualmente, la cantidad de pruebas necesarias resultó mucho mayor de lo esperado  
  - Se crearon 50 ítems de prueba para Godot, y cada ítem requiere revisar las tres tablas: `docs_chunks`, `api_mapping` y `label_prototypes`  
  - Si se trata de una función/comando común, se genera un fragmento de código Godot, se preparan los datos esperados `sí`/`no` para `docs_chunks`, `api_mapping` y `label_prototypes`, y luego se verifica el patrón de respuesta con el prompt + código de prueba + los 6 datos  
  - Si no es una función común, hay que crear códigos separados para Godot 3 y Godot 4, duplicando prácticamente el trabajo  
  - Para resumir los resultados más adelante con métricas de clasificación como el F1‑score, será necesario registrar manualmente el resultado verdadero/falso de cada caso  
  - Por eso se concluyó que completar los 50 ítems en un solo día es imposible; el objetivo de hoy se redujo a **5** ítems  
  - Después de completar esos 5, en lugar de seguir aumentando la cantidad de pruebas, se analizarán primero los patrones de respuestas `sí`/`no` obtenidos hasta ahora  
  - En la práctica se avanzó con 5 de los 50 ítems  
  - Aunque solo fueron 5, se observó que el flujo de respuestas difiere entre el JSONL generado con base en Godot 3 y el generado con base en Godot 4  
  - En particular, para código con diferencias de versión, el JSONL de Godot 3 puede producir `sí` al evaluar código de Godot 4 si existen cadenas comunes o evidencia de migración; inversamente, el JSONL de Godot 4 puede generar resultados ambiguos al evaluar código de Godot 3 cuando se mezclan cadenas de origen y destino  
  - Por lo tanto, en pruebas futuras no basta con comprobar que las 6 respuestas sean `sí`/`no`; primero hay que distinguir si se trata de una sintaxis común o de una diferencia de versión, y registrar por separado la **versión de referencia para generar el JSONL** y la **versión del código evaluado**  
  - Este proceso implica no solo ajustar el prompt de validación, sino también replantear la estrategia de prompting y la de recolección de datos  
  - En adelante, al crear JSONL será necesario separar claramente los criterios de recolección/generación para: sintaxis común, evidencia exclusiva de Godot 3, evidencia exclusiva de Godot 4 y evidencia bidireccional de migración  
  - Mientras tanto, la conversión de la documentación oficial de Markdown a JSONL continúa; hasta hoy se han convertido aproximadamente 600 de los 1 570 documentos Markdown totales  
  - Registro de pruebas: [Qwen Godot código JSONL evidencia coincidencia prueba checklist](docs/es/observations/2026-06-28-qwen-godot-code-jsonl-test-checklist.md)  
  - Esquema de referencia: [Qwen esquema JSONL para pruebas y uso](docs/es/observations/2026-06-28-qwen-jsonl-schema-reference.md)  
  - Nota de investigación: [Memo de alternativas de búsqueda Retriever por ChatGPT](docs/es/observations/2026-06-28-retrieval-alternatives-chatgpt-note.md)  
  - Documento de desglose para visualización: [Documento de desglose de alternativas de búsqueda Retriever](docs/es/observations/2026-06-28-retrieval-alternatives/README.md)  
  - Documentación detallada por alternativa: [A full‑text actual](docs/es/observations/2026-06-28-retrieval-alternatives/02-option-a-current-full-text.md), [B solo BM25](docs/es/observations/2026-06-28-retrieval-alternatives/03-option-b-bm25-only.md), [C solo embedding](docs/es/observations/2026-06-28-retrieval-alternatives/04-option-c-embedding-only.md), [D BM25 + embedding](docs/es/observations/2026-06-28-retrieval-alternatives/05-option-d-bm25-embedding.md), [E perfil de consulta Qwen](docs/es/observations/2026-06-28-retrieval-alternatives/06-option-e-qwen-query-profile.md), [F reranker + validador](docs/es/observations/2026-06-28-retrieval-alternatives/07-option-f-reranker-validator.md)  
  - Retrospectiva: [docs/retrospectives/2026-06-28.md](docs/es/retrospectives/2026-06-28.md)

### 27 de junio de 2026

- Después de volver a leer el [docs/roadmaps/2026-06-26-source-to-ast-input-flow.md](docs/es/roadmaps/2026-06-26-source-to-ast-input-flow.md) escrito el día 26, se determinó que la consistencia del documento era insuficiente
  - En lugar de añadir contenido nuevo, se consideró necesario crear un documento que reorganizara el mismo tema al 27
  - Por eso se creó el [docs/roadmaps/2026-06-27-source-to-ast-input-flow.md](docs/es/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- El documento del 27, redactado inicialmente, contenía muchas descripciones de objetos y estructuras, lo que dificultaba rastrear cómo fluía realmente la entrada
  - Luego, basándose en la retroalimentación del PR, se redefinió la dirección del documento
  - Se modificó para describir de forma concreta, en la entrada expandida con `# <ruta relativa>`, qué línea de qué archivo entra al AST Parser
  - Al estilo de E020‑E034 en `player.gd`, se organizó el flujo basándose en rangos de líneas reales, mostrando cómo esa parte del texto pasa a la búsqueda del Retriever y al juicio del LLM
  - Las rutas de archivo se usan solo para rastreo; se reafirmó que la búsqueda del Retriever solo incluye el `chunkText` del código/párrafo
- `docs_chunks`, `api_mapping` y `label_prototypes` se tratan de la misma manera, buscándolos y dejando que el LLM verifique los candidatos
- El objetivo del trabajo de hoy fue fijar por escrito, antes de la implementación, cómo la entrada y salida se conectan en cada punto, evitando que la IA cambie rangos o use descripciones abstractas
  - Hoja de ruta: [Flujo de rastreo de líneas desde la entrada de código hasta AST y Retriever](docs/es/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- Para validar el flujo documentado, se implementó la herramienta web **Source Flow Debugger**
  - Se ejecutó localmente en `http://127.0.0.1:8010/` para inspeccionar directamente la entrada del proyecto Godot
  - La entrada del proyecto expandida con `# <ruta relativa>` se dividió por archivo; los `.gd` se convirtieron en chunks de tipo AST y los `.godot` y `.tscn` en chunks directos
  - Con un pequeño proyecto Godot se verificó la descomposición en `5 files`, `14 chunks`, `AST 9`, `Direct 5`
  - Archivos como [README.md](README.md) se excluyeron del modo de análisis de origen, mostrando en pantalla que fueron excluidos y por qué
- Se añadió una UI de depuración por chunk
  - Debajo de cada chunk se colocaron los botones `docs_chunks 검색`, `api_mapping 검색`, `label_prototypes 검색`, `Validate JSONL`
  - En lugar de una casilla global, la búsqueda por tabla se realiza justo bajo el chunk actual
  - La entrada al Retriever muestra solo `{ "chunkText": "..." }`, excluyendo ruta, número de línea y prompt
  - La verificación con Qwen se limita a la fase `prompt + chunkText + retrieved JSONL`
- Se corrigieron problemas encontrados al usar el depurador web
  - Se eliminó la carga automática de código de muestra de Godot al iniciar la página
  - Al volver a subir el mismo archivo/carpeta, se vacía el valor del input de carga para que el evento `change` del navegador se dispare nuevamente
  - Se añadió `cache-control: no-store` a las respuestas de archivos estáticos para que no queden scripts JS antiguos durante el desarrollo
  - En la ruta de búsqueda de PostgreSQL, se protegió la llamada `client.end()` para que la limpieza sea segura incluso si falla la creación/conexión del cliente
- Se documentó el resultado de la implementación con capturas
- Registro de implementación: [Source Flow Debugger registro de implementación](docs/es/roadmaps/2026-06-27-source-flow-debugger-implementation.md)
- Captura: [Source Flow Debugger Godot pantalla de análisis](docs/es/roadmaps/images/2026-06-27-source-flow-debugger-godot-analysis.png)
- Con la descomposición por chunks considerada suficientemente exitosa, el próximo foco será cómo ejecutar la búsqueda en la base de datos
  - Se debe comprobar qué candidatos JSONL devuelven `docs_chunks`, `api_mapping` y `label_prototypes` usando solo `chunkText`
  - En la fase de verificación con Qwen, se debe determinar cómo juzgar y descartar los JSONL que no estén relacionados con el chunk actual
- Antes de integrar la búsqueda en la base de datos, se experimentó con GPT creando JSONL relacionados y no relacionados con chunks de Godot para probar prompts de coincidencia
  - Al principio, al preguntar “¿Este JSONL contiene contenido que corresponde al código fuente? Responde solo sí o no”, tanto los JSONL relevantes como los irrelevantes respondían “sí”
  - Luego se restringió a que al menos uno de `source_api`, `source_pattern`, `match_terms`, `required_when_seen_in_code`, `before_code` coincidiera exactamente con la cadena/API del código fuente para que la respuesta fuera “sí”
  - Se evitó que la similitud semántica amplia o el conocimiento previo del LLM sobre Godot influyeran; solo se consideró la evidencia textual presente en el JSONL, separando claramente “sí” (JSONL relevante) y “no” (JSONL irrelevante)
  - Este experimento mostró que la fase de verificación Qwen después de la búsqueda debe juzgar primero si el JSONL contiene evidencia textual que coincida directamente con el chunk, no una similitud vaga
- Diario de observación: [Registro de observación de selección de repositorio de prueba basado en el estado de recopilación de JSONL](docs/es/observations/2026-06-27-jsonl-repository-selection-observation.md)
- Diario de observación: [Observación del prompt de coincidencia de evidencia](docs/es/observations/2026-06-27-jsonl-evidence-matching-prompt-observation.md)
  - Retrospectiva: [docs/retrospectives/2026-06-27.md](docs/es/retrospectives/2026-06-27.md)
- Mañana se crearán varios conjuntos de demo de chunks de Godot con JSONL relacionados y no relacionados, para probar repetidamente cómo Qwen decide “sí” o “no” basándose en la evidencia

### 26 de junio de 2026

- Basado en [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/es/roadmaps/2026-06-25-source-analysis-scoring-architecture.md), se organizó el flujo que lleva el prompt y el código fuente al AST Parser
  - El prompt no se trata como objetivo de análisis sintáctico del AST, sino como intención de análisis y dirección para Retriever/LLM
  - El AST Parser recibe código fuente, ruta del archivo, tipo de archivo y metadatos como hash original, entre otros
  - Se definió que el Retriever debe buscar en la base vectorial usando API, símbolos, identificadores y la intención del prompt extraídos del fragmento de código, no la ruta del archivo
  - El documento escrito hoy necesita revisarse nuevamente mañana, especialmente para asegurar que los límites entre fragmentos de AST, chunks directos, consultas del Retriever y metadatos de rastreo se mantengan consistentes en todo el documento
  - Hoja de ruta: [Flujo que lleva la entrada de código fuente al análisis AST](docs/es/roadmaps/2026-06-26-source-to-ast-input-flow.md)
  - Retrospectiva: [docs/retrospectives/2026-06-26.md](docs/es/retrospectives/2026-06-26.md)

### 25 de junio de 2026

- En el pipeline de análisis de código fuente de Godot, se reorganizó el papel de `docs_chunks`, `api_mapping` y `label_prototypes`
  - `docs_chunks` se utiliza en el flujo de datos para generar descripciones de código. Busca fragmentos oficiales de documentación basándose en AST/fragmentos de código y prompts, descarta evidencia irrelevante y crea JSONL de descripciones.
  - `api_mapping` es el objetivo donde se almacena cómo cambiaron los nombres de funciones, clases y símbolos al pasar de Godot 3 a Godot 4.
  - `label_prototypes` es el objetivo donde se guardan patrones de transformación para casos en los que no solo cambió el nombre, sino que también cambiaron por completo la forma de usar la función, la composición de argumentos y los patrones de llamada.
- Se estructuró el proceso de analizar proyectos de GitHub o el sistema de archivos local por unidades de AST/fragmentos de código, llamar al Retriever necesario y luego invocar Qwen 3.6 bajo demanda
  - La documentación Markdown oficial se clasifica según su naturaleza: el cuerpo de la explicación se guarda en `docs_chunks`, los cambios de nombres/símbolos en `api_mapping`, y los cambios de uso/patrones de llamada en `label_prototypes`. Cada uno se almacena como JSONL.
  - Los resultados de búsqueda del Retriever por fragmento, la verificación del LLM y los resultados aprobados por el Validador se guardan en un flujo JSONL/DB de puntuaciones.
  - Las columnas, el método de agregación y las etiquetas de clasificación de la DB de puntuaciones aún no se han definido; por ahora se fija su función solo como almacenamiento de resultados preliminares antes de la clasificación del sistema de archivos.
  - En el futuro, los archivos clasificados servirán como fuente para diseñar SFT y DPO.
  - Al documentar el método de clasificación del LLM, se detectó que, a diferencia de lo solicitado, el LLM estaba enviando solo los primeros 3000 caracteres del Markdown en lugar del documento completo; se corrigió para transmitir todo el Markdown según el requerimiento original.
  - Esta tarea reafirmó que la documentación no es solo un registro simple, sino un proceso de validar el comportamiento real del código.
  - Durante la conversión de Markdown a JSONL, el servidor RunPod se detuvo inesperadamente; al reiniciar la aplicación Streamlit, se observó que el estado previo no se reinicializó y continuó.
  - Después de reiniciar la app, los archivos en proceso volvieron a `pending`; al reanudar, la aplicación reutilizó los resultados de clasificación existentes y continuó desde el mismo archivo.
  - Para trabajos de conversión prolongados, se concluyó que es necesario configurar alertas que avisen tempranamente cuando el servidor RunPod se apague o no responda.
  - Hoja de ruta: [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/es/roadmaps/2026-06-25-source-analysis-scoring-architecture.md)
  - Hoja de ruta: [docs/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md](docs/es/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md)
  - Hoja de ruta: [docs/roadmaps/2026-06-25-qwen-pr-review-workflow.md](docs/es/roadmaps/2026-06-25-qwen-pr-review-workflow.md)
  - Diario de observaciones: [docs/observations/2026-06-25-qwen-markdown-classification-observation.md](docs/es/observations/2026-06-25-qwen-markdown-classification-observation.md)
  - Retrospectiva: [docs/retrospectives/2026-06-25-source-analysis-scoring.md](docs/es/retrospectives/2026-06-25-source-analysis-scoring.md)

### 22 de junio de 2026

- Se añadió la configuración local de PostgreSQL para el clasificador RAG de la documentación oficial de Godot
  - Se organizó la ejecución de un contenedor `pgvector/pgvector:pg16` mediante Docker Compose.
  - La columna de payload de la base de datos se alineó con los nombres de campos de `docs_chunks.jsonl`, `api_mapping.jsonl` y `label_prototypes.jsonl`.
  - Se definieron tablas `docs_chunks`, `api_mapping`, `label_prototypes`, `ingest_reports` y índices para búsquedas por keyword/exact.
  - La columna de embedding se dejó abierta; el índice vectorial real se creará en una migración posterior, una vez se confirmen las dimensiones del modelo de embeddings.
  - Documentación de la configuración: [docs/database/2026-06-22-local-postgres-setup.md](docs/es/database/2026-06-22-local-postgres-setup.md)
- Se registró una retrospectiva del proceso de conversión de Markdown a JSONL y la preparación para la inserción en la DB local
  - En lugar de cargar directamente el Markdown oficial en la DB, se convierte a un producto intermedio JSONL para previsualizar y validar.
  - Se explicó por qué se dividió el resultado en `docs_chunks`, `api_mapping` y `label_prototypes`, y se estructuró de forma que sea fácil de insertar en PostgreSQL local.
  - Retrospectiva: [docs/retrospectives/2026-06-22.md](docs/es/retrospectives/2026-06-22.md)
- Se documentó la razón por la que el repositorio se hizo público y luego se volvió privado, y se reflexionó sobre la publicación
  - Aunque la inseguridad sobre mis habilidades hacía que publicar fuera intimidante, consideré que compartir el registro puede servir de base para otros y acelerar mi propio crecimiento.
  - También se planificó desplegar un endpoint LLM local en un entorno Oracle Cloud de 24 GB VRAM para automatizar flujos de trabajo y revisiones de PR en GitHub.
  - Debido a la pérdida de la cuenta de Oracle Cloud y la complejidad de la configuración de RunPod, se pospuso la automatización de revisiones de PR basadas en LLM para más adelante.
- Las tareas restantes para hoy se centraron en convertir aproximadamente 1 500 archivos Markdown de la documentación oficial a JSONL y cargarlos en la DB local
  - La conversión de un archivo lleva más tiempo de lo esperado, por lo que no está claro si se podrán completar los 1 500 hoy.
  - Según los registros actuales, en 1 hora 9 min se procesaron 39 archivos `done` + 4 `deferred`, totalizando 43 archivos.
  - La velocidad promedio es de ~1,6 min por archivo; para los 1 570 archivos se estima un tiempo total de cálculo de ~42 horas.
- Se planificó la validación que se realizará mañana y pasado mañana, ya que probablemente no habrá tiempo disponible
  - Se inyectará el JSONL ya generado en PostgreSQL local y se verificará que sea searchable.
  - Según el workflow del documento [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/es/roadmaps/2026-06-21-initial-rag-classifier-architecture.md), se probará en un script Python el flujo: source code → AST Parser → Retriever → evidence JSONL → llamada a la API de Qwen 3.6, en una escala pequeña.
  - Se revisará periódicamente cómo Qwen 3.6 responde basándose en la evidencia proporcionada por el Retriever.

### 21 de junio de 2026

- Sentí la necesidad de reescribir toda la arquitectura del agente Godot LLM/RAG/SWE
  - Hasta ahora, los trabajos parciales y los entregables surgieron primero, lo que hizo que el criterio global se tambaleara
  - Decidí que primero hay que reorganizar toda la arquitectura en conjunto y, después, diseñar por separado cada arquitectura detallada por paso
  - Planeo dividir el flujo que va desde la recolección de datos, análisis de la documentación oficial, chunking, RAG, etiquetado, SFT/DPO, hasta el agente SWE, y volver a estructurarlo paso a paso
- Documenté el esquema y la arquitectura del clasificador RAG de la documentación oficial de Godot como documento principal del roadmap
  - Definí los criterios para convertir los archivos Markdown originales en `outputs/godot_docs_full/pages` a JSONL
  - Documenté el borrador de las tablas PostgreSQL `docs_chunks`, `api_mapping`, `label_prototypes` y la estrategia de índices
  - Registré la separación de responsabilidades y el orden de inyección del AST Parser, Retriever, Validator y Qwen 3.6
  - Roadmap: [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/es/roadmaps/2026-06-21-initial-rag-classifier-architecture.md)
- Registré como retrospectiva la conversación con Qwen sobre la dirección para implementar un convertidor Markdown → JSONL
  - Más allá de un simple convertidor CLI, se necesita carga web, ingreso de API key, revisión de diff de la conversión, validación de esquema y enrutamiento a múltiples tablas
  - Señalé que un archivo Markdown puede mapearse simultáneamente a `docs_chunks`, `api_mapping` y `label_prototypes`
  - Retrospectiva: [docs/retrospectives/2026-06-21.md](docs/es/retrospectives/2026-06-21.md)

### 20 de junio de 2026

- Decidimos definir criterios de defensa para evitar la recolección de datos maliciosos
  - El código o la documentación generados por IA pueden contener transformaciones de ASCII, caracteres Unicode confusos, caracteres de control invisibles o cadenas ofuscadas, por lo que debemos pensar cómo detectarlos y normalizarlos en la fase de recolección
  - Concluimos que, antes que acumular gran cantidad de datos de GitHub, es crucial establecer primero los criterios para filtrar datos maliciosos, contaminados u ofuscados
- Por problemas de condición, el trabajo podría retrasarse un poco

### 18 de junio de 2026

- Ayer tomé alrededor de un litro de café en una cafetería y hoy me sentí muy mal, lo que me impidió programar adecuadamente
- Eliminé por completo los resultados de chunking/post‑procesamiento de Godot RAG creados el 17 de junio
  - Borré `docs_chunks.jsonl` (v1), `docs_chunks_v2.jsonl` (v2) y los resultados de catálogo/índice/mapeo de v3/v3.1
  - También removí los scripts preliminares de chunking/post‑procesamiento/validación y el borrador inicial del chat/index de RAG
  - Dejé `work/godot_rag/` vacío para que no se use como referencia de resultados incorrectos
- Documenté la razón de esta limpieza
  - Determiné que el problema fue haber iniciado el chunking antes de analizar suficientemente la estructura de la documentación oficial
  - El objetivo de basarse en toda la documentación oficial de Godot se desvió hacia “API MVP esencial” elegida arbitrariamente por el LLM y hacia una dirección de codificación rígida y sobre‑reforzada
  - Señalé que, sin mi instrucción, ChatGPT/Codex redujo el alcance de forma arbitraria o asumió respuestas antes de que el paso terminara, generando entregables prematuros
  - Concluí que, cuando se mezclan el origen de los productos del LLM, candidatos regex, referencias de la documentación oficial y reglas aprobadas por el usuario, no pueden usarse como criterio para el etiquetador o el clasificador RAG
- Volví a registrar las deficiencias de la arquitectura actual
  - La capa de análisis estático es débil
  - Falta validación basada en AST/parsers de GDScript
  - El grafo de dependencias del proyecto Godot es insuficiente
  - La verificación de ejecución y sintaxis es limitada
  - La taxonomía de etiquetas sigue siendo gruesa
  - La distinción del provenance entre los productos del LLM y las respuestas verificadas es pobre
  - El diseño para prevenir fugas y eliminar duplicados es insuficiente
- Reorienté la siguiente fase de trabajo hacia el análisis de la fuente `godot_docs_full`
  - En lugar de recrear RAG o catálogos de inmediato, primero analizaremos `outputs/godot_docs_full/pages`
  - Necesitamos verificar cómo están estructurados los documentos de referencia de clases, migración y tutoriales en Markdown
  - Según la estructura de la documentación oficial de Godot, debemos decidir si usamos unidades de chunk por página, por sección o por miembro de API
  - Antes del chunking, definiremos los criterios del informe de validación
- Retrospectiva de desarrollo: [docs/retrospectives/2026-06-18-godot-rag-reset.md](docs/es/retrospectives/2026-06-18-godot-rag-reset.md)

### 17 de junio de 2026

- Reorganicé la dirección del modelo de codificación de Godot 4 desde un aprendizaje simple de preguntas y respuestas a una perspectiva de aprendizaje de trayectorias de agentes SWE
  - Determiné que con solo pequeñas instrucciones Q&A es difícil manejar solicitudes a nivel de proyecto como “crea un mapa”.
  - Concluí que un agente de codificación real necesita una trayectoria que incluya exploración del repositorio, selección de archivos relevantes, modificación de código, pruebas/validación y generación de parches.
  - Registré las palabras clave `Long-context repository-level software engineering agent training` y `SWE-agent trajectory training`.
  - Como casos de referencia enumeré trayectorias de agentes SWE, SWE‑smith, SWE‑Gym, CoderForge‑Preview, ACC, RepoBench/CrossCodeEval/RepoCoder, aiXcoder CoLT, godot‑dodo, wallstoneai dataset.
- Documenté todo el roadmap de desarrollo del LLM de Godot en imágenes y texto
  - Definí el flujo general como `datos → chatbot RAG de primera fase → SFT → DPO → agente SWE`.
  - Dividí el proceso desde la fase de preparación (Stage 0) hasta la mejora continua (Stage 6), cubriendo recolección/estructuración de datos, chatbot RAG de primera fase, etiquetado de datos, entrenamiento del modelo, desarrollo del agente SWE y operación/re‑entrenamiento.
  - El punto clave es crear primero un chatbot RAG de primera fase como experto en la documentación de Godot, usarlo para etiquetar y procesar datos de GitHub, y luego expandir hacia el entrenamiento del modelo y el agente SWE.
- Añadí una nota sobre la estructura de generación de datos basada en el juzgador RAG de Godot
  - En lugar de delegar la decisión final de la etiqueta al LLM, la etiqueta y su verificación son determinadas por la tubería del sistema.
  - El LLM solo asume roles de asistencia en generación, como código corregido, explicaciones, preguntas/respuestas SFT, respuestas negativas DPO y borradores de parches.
  - Documenté el flujo que parte de la base de datos de mapeo de API, la base de vectores de la documentación oficial y la base de prototipos de etiquetas, pasando por extracción de símbolos, búsqueda, puntuación de etiquetas y ensamblaje/validación de JSONL.
  - Clasifiqué los conjuntos de datos objetivo en ocho categorías: clasificación de versiones, mapeo de API, corrección de migraciones, instrucción SFT, preferencia DPO, explorador de repositorios, generación de parches y verificación de metadatos.
- Registré en una nota separada el flujo MVP que conecta el juzgador RAG de Godot con el modelo de codificación Qwen 3.6
  - Desde la preparación del documento original `godot_docs_full.zip` hasta el chunking inicial con `chunk_docs.py`, el post‑procesamiento exclusivo de Godot y la construcción de la infraestructura de búsqueda local.
  - Combino Vector DB, índice de palabras clave, reranker, base de mapeo de API y base de prototipos de etiquetas para que el sistema decida las etiquetas.
  - Después de estructurar los datos de GitHub, ejecuto el juzgador RAG y separo el rol del LLM a asistencia de generación (código corregido, explicaciones, ejemplos QA, etc.).
  - En la primera fase SFT con Qwen 3.6, el objetivo es priorizar Godot 4, generar salida básica de GDScript y rechazar la API de Godot 3; luego se continúa con DPO y expansión hacia SWE.
- Solucioné el problema de reflejo del “grass” de GitHub ajustando la configuración de autor/email de Git
  - Cambié la configuración global a `yyeongjin <appsky1888@gmail.com>`.
  - Detecté que los correos de autor/committer en el historial `main` estaban mezclados entre el correo local, un correo de Naver y los noreply de GitHub.
  - Uniformé autor/committer del historial `main` a `yyeongjin <appsky1888@gmail.com>` y lo empujé al remoto.
  - Guardé el estado previo en la rama de respaldo local `backup/before-author-email-rewrite-2026-06-17`.

- Documentos
  - Nota de investigación: [docs/research-notes/2026-06-17-swe-agent-trajectory-keywords.md](docs/es/research-notes/2026-06-17-swe-agent-trajectory-keywords.md)
  - Nota de investigación: [docs/research-notes/2026-06-17-godot-rag-labeler-data-generation.md](docs/es/research-notes/2026-06-17-godot-rag-labeler-data-generation.md)
  - Nota de investigación: [docs/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md](docs/es/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md)
  - Roadmap: [docs/roadmaps/2026-06-17-godot-llm-roadmap.md](docs/es/roadmaps/2026-06-17-godot-llm-roadmap.md)
  - Retrospectiva de desarrollo: [docs/retrospectives/2026-06-17-godot-rag-judge.md](docs/es/retrospectives/2026-06-17-godot-rag-judge.md)

### 14 de junio de 2026

- En el autobús que sube a Seúl, volví a organizar mis dudas sobre el conjunto de datos/pipeline RAG de Godot 4
  - Antes pensaba en rastrear la documentación oficial de Godot, convertir proyectos de GitHub a formatos `md` y `jsonl`, y usar un chatbot RAG para determinar si se trata de Godot 3 o 4.
  - Sin embargo, me surgió la duda de si realmente se puede colocar todo el contexto del proyecto y los fragmentos de documentación oficial encontrados en una sola entrada al modelo.
- Reflexioné sobre los límites del contexto de entrada al crear un chatbot RAG
  - Un proyecto de GitHub incluye README, estructura de directorios, varios archivos `.gd`, archivos de escena y rutas de recursos.
  - Si a eso se añaden los documentos oficiales recuperados por RAG, el tamaño de la entrada crece, por lo que diseñar qué archivos y fragmentos seleccionar es más importante que simplemente acumular documentos.
- Preguntas sobre la forma del conjunto de datos de preguntas/respuestas
  - Una solicitud como “crea un mapa” no siempre se resuelve con una única pieza de código.
  - En la práctica se requieren varios pasos de razonamiento: entender la estructura del proyecto, identificar los assets a usar, analizar el estilo de código existente, revisar la sintaxis de Godot 4 y decidir qué archivos modificar.
  - Por ello, me cuestioné si basta con incluir solo el código final en el conjunto de datos de instrucciones, o si también es necesario registrar los procesos de exploración y decisión.
- Consideré la posibilidad de que el peso del pre‑entrenamiento en Python vuelva a predominar al procesar por chunks
  - Incluso si se pide “haz un mapa con Godot 4”, el modelo podría volver a favorecer pesos de Python al leer el proyecto y la documentación por chunks.
  - Sentí la necesidad de inyectar fuertemente el contexto de Godot 4 al inicio del prompt y filtrar con mayor rigor en la fase de pre‑procesamiento para evitar que se mezclen código de Godot 3 o respuestas al estilo Python.
- Resumen del día
  - RAG o el crawling por sí solos no son la solución; lo esencial es diseñar cómo el modelo leerá el contexto y tomará decisiones.
  - Dividiremos el contexto del proyecto por archivo/rol/dependencia y, además del resultado final, incluiremos en los datos de instrucción los flujos de exploración y decisión cuando sea necesario.
  - Será necesario reforzar el diseño de prompts, etiquetas, filtros y criterios de datos preferidos para que el contexto de Godot 4 no se diluya durante el razonamiento.
- Retrospectiva de desarrollo: [docs/retrospectives/2026-06-14.md](docs/es/retrospectives/2026-06-14.md)

### 12 de junio de 2026

- Decidí volver a escribir una retrospectiva de desarrollo después de mucho tiempo
  - Durante ese tiempo, el deseo de dejar solo registros perfectos me hizo postergar la documentación
  - Para dejar un registro significativo de los intentos y reflexiones de los últimos ~10 días, organicé la investigación y el diseño de arquitectura para crear un modelo de codificación especializado en Godot
- Realicé un experimento para reducir el costo de RunPod desplegando un modelo de la familia Qwen en mi PC local
  - Intenté ejecutar un modelo de 9 B en WSL con una RTX 3060
  - Sin embargo, los problemas de velocidad de conexión y latencia fueron graves, y antes de generar una respuesta real el proceso de razonamiento tardaba más de 5 min, por lo que suspendí el experimento local
- Investigué primero la forma de recopilar datasets para entrenar un modelo especializado en Godot
  - Verifiqué el dataset de referencia de Hugging Face [`wallstoneai/godot-gdscript-dataset`](https://huggingface.co/datasets/wallstoneai/godot-gdscript-dataset)
  - Analicé con Gemini cómo se había creado ese dataset
  - La clave consistía en combinar, por repositorio de GitHub, el [README.md](README.md), los archivos `.gd` y la estructura del proyecto en un solo texto, y usar el archivo de configuración `project.godot` y las diferencias de sintaxis de GDScript para clasificar entre Godot 3 y 4
  - En particular, al aprovechar pistas por versión como `config_version`, `config/features`, `onready var`, `@onready`, `KinematicBody`, `CharacterBody3D`, se obtuvo la visión de que incluso lenguajes poco comunes sin archivos de dependencias basados en JSON pueden filtrarse por versión
- Para comprender el flujo de fine‑tuning, revisé un video de fine‑tuning sobre el lenguaje de programación clásico OPL
  - Referencia: https://www.youtube.com/watch?v=5wGD92ktQL4
  - Noté que recolectar el dataset y convertirlo en un formato entrenable son problemas distintos
- Pregunté a mi coach de SSAFY cómo recopilar eficazmente datos de lenguajes poco comunes de una versión específica
  - Me respondieron que el dataset de Godot que había revisado se asemeja más a un dataset de código bruto que a un Q&A para entrenamiento de asistentes
  - Para crear un producto tipo chatbot, es mejor generar pares pregunta/respuesta con un LLM y convertirlos en un dataset de instrucciones, en lugar de usar los datos crudos tal cual
  - Sin este paso, un modelo tendería a responder con soluciones centradas en Python, que son las que más ha aprendido, ante peticiones como “diseña un mapa”
- Consideré como dataset de instrucciones [`ise-uiuc/Magicoder-Evol-Instruct-110K`](https://huggingface.co/datasets/ise-uiuc/Magicoder-Evol-Instruct-110K)
  - La mayor parte está escrita en Python, por lo que no sería adecuada para entrenar directamente con datos exclusivos de Godot 4
  - Me pregunté “¿Podría hacer que el modelo responda sobre Godot sin mencionar Godot explícitamente?”, pero concluí que, dado el gran peso del modelo en Python, es mejor proporcionar claramente el contexto de `Godot` en la pregunta para aumentar la probabilidad de una respuesta correcta
- Consulté a un senior de la universidad sobre RAG y prompting
  - Me sugirió que, en lugar de inyectar todos los datos al modelo, sería más realista crear una estructura de búsqueda vectorial basada en documentos Markdown y guiar al modelo a buscar la información necesaria
  - Dado el alto costo y tiempo de re‑indexar documentos masivos, en esta fase una arquitectura basada en búsqueda/prompting parece más adecuada que el entrenamiento directo
- Diseñé una arquitectura inicial para el modelo de codificación especializado en Godot
  - Inicialmente pensé en una cadena simple: `recolección de dataset → generación de dataset Q&A → entrenamiento del modelo`
  - Pero surgió el problema de que, para filtrar y generar datos de respuesta correctos, era necesario comprender a fondo los cambios de Godot 3 a 4
  - Si no se tiene cuidado, el dataset de respuestas podría mezclar código de Godot 3, código Python y APIs obsoletas, por lo que reconsideré la arquitectura
- Propuse una estructura que coloca un chatbot RAG basado en la documentación oficial al frente para clasificar y transformar versiones de Godot 3/4
  - La idea es rastrear la documentación oficial de migración y la documentación de Godot 4, crear un chatbot RAG y usarlo para determinar si los datos recopilados pertenecen a Godot 3 o 4
  - Luego, solo los datos identificados como Godot 4 se convertirían en dataset de instrucciones
- Obtuve insights adicionales de ChatGPT sobre direcciones de entrenamiento SFT/DPO
  - En SFT se pueden crear tareas como clasificación Godot 3/4, conversión Godot 3 → 4, generación de código Godot 4, corrección de errores Godot 4 y rechazo/corrección de API Godot 3
  - En DPO/Preference se pueden construir datos de preferencia con `respuesta mala = respuesta con código Godot 3 mezclado`, `respuesta buena = respuesta pura de código Godot 4`
- Utilicé [`unclecode/crawl4ai`](https://github.com/unclecode/crawl4ai) para rastrear la documentación oficial de Godot
  - Documento inicial: https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.html
  - Rastreé y documenté cerca de 1 500 páginas, incluyendo la documentación oficial de Godot 4, la guía de migración Godot 3 → 4, la referencia de clases de Godot 4 y los tutoriales
  - Aunque parecía mucho, representaba solo alrededor del 3 % del contexto total del modelo
- Pedí consejo adicional a un senior sobre cuellos de botella de I/O de disco en la tubería de almacenamiento y entrenamiento
  - Me recomendaron que, en lugar de hacer fine‑tuning en tiempo real, es mejor procesar la adquisición y pre/post‑procesamiento de datos lo más cerca posible del tiempo real y ejecutar el entrenamiento en modo batch
  - Decidí considerar un procesamiento por lotes basado en métricas, ejecutando refuerzo o fine‑tuning cuando el dataset supera cierto umbral
  - Como el costo de re‑indexado es estructuralmente difícil de eliminar, la estabilidad de la tubería de adquisición y procesamiento de datos es más crítica que la latencia del entrenamiento
- Dirección general actual
  - Rastrear la documentación oficial y construir una base de conocimiento RAG basada en Godot 4
  - Recopilar proyectos Godot de GitHub y combinar, por repositorio, README, estructura del proyecto y archivos GDScript
  - Filtrado inicial usando la configuración `project.godot` y diferencias de sintaxis entre Godot 3/4
  - Usar el chatbot RAG para determinar si es Godot 3/4, si usa APIs obsoletas y si es adecuado para Godot 4
  - Generar datos de instrucción/respuesta a partir de los datos filtrados para Godot 4
  - Entrenar el modelo de codificación Godot 4 con datos SFT y DPO/Preference
- Retrospectiva
  - Durante los últimos 10 días, al intentar dejar solo los resultados terminados, no logré registrar el proceso
  - Sin embargo, los experimentos fallidos, los puntos bloqueados y los cambios de criterio intermedios son los registros que realmente guían la siguiente dirección
  - En adelante, en lugar de buscar la perfección, mantendré un registro continuo de intentos y decisiones para seguir mejorando
- Retrospectiva de desarrollo: [docs/retrospectives/2026-06-12.md](docs/es/retrospectives/2026-06-12.md)

### 2 de junio de 2026

- Decidimos probar de nuevo el modelo asistente de trabajo de Godot [`bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit`](https://huggingface.co/bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit)
  - Sin embargo, dicho modelo carece de capacidad de interpretación de imágenes, por lo que se organizará para que Codex asuma el papel de asistente que revise y analice directamente los assets.
  - Codex guardará en [assets/ASSET_LABELS.md](assets/ASSET_LABELS.md) la ruta del asset, su tamaño en píxeles, uso, duplicación y advertencias, describiéndolos en inglés.
  - Planeamos que Qwen, al seleccionar assets en el código de Godot, consulte la descripción documentada del asset en lugar de abrir directamente el PNG.
- Desde Qwen, mediante `web-search-mcp` investigaremos candidatos de Reddit MCP y añadiremos [`karanb192/reddit-mcp-buddy`](https://github.com/karanb192/reddit-mcp-buddy)
  - Se probará conectar el flujo de búsqueda/investigación de Reddit como MCP para encontrar más fácilmente casos de la comunidad o recursos de solución de problemas relacionados con Godot.
- Revisaremos el proyecto de referencia [`noonghunna/club-3090`](https://github.com/noonghunna/club-3090) para ejecutar el modelo localmente con mayor facilidad
  - Evaluaremos si puede servir como guía para simplificar la configuración de ejecución del modelo en GPU/servidor local.
- Como posible candidato para fine‑tuning/entrenamiento, revisaremos [`hiyouga/LLaMA-Factory`](https://github.com/hiyouga/LLaMA-Factory)
  - En el futuro, si se acumulan patrones de trabajo o casos de falla en Godot, podríamos intentar adaptar o afinar el modelo.
- `qwen2.5-coder` mostró respuestas diferentes según se ejecutara con vLLM o con llama.cpp
  - En llama.cpp la llamada a herramientas de Qwen Code no se enlazó correctamente, generando textos como `<function=glob>` en la salida.
  - En vLLM la posibilidad de tool calling es mayor, pero en nuestras pruebas actuales ninguno de los dos logró producir correcciones de código estables.
  - La combinación actual de modelo/servicio carece de la capacidad de comprender el contexto completo del proyecto y corregirlo, pero no lo descartaremos; lo veremos como un reto de fine‑tuning y alineación de entorno para convertirlo en una herramienta de codificación.
  - El objetivo es transformar a Qwen de un asistente limitado a un agente de codificación que pueda realizar modificaciones reales de código.
- Investigaremos más a fondo AlphaEvolve, mencionado por el coach, y decidiremos si incorporarlo al flujo de experimentación/optimización del proyecto.
- Reflexión de desarrollo: [docs/retrospectives/2026-06-02.md](docs/es/retrospectives/2026-06-02.md)

### 1 de junio de 2026

- Ejecutamos el proyecto Godot y verificamos el resultado de la generación del mapa
  - El trabajo práctico de hoy consistió en lanzar Godot y observar el estado del mapa.
  - El modelo no pudo interpretar de forma fiable las imágenes ni los resultados en pantalla, dificultando la evaluación de mejoras al mapa.
- Personalizamos el MCP de investigación web en nuestro repositorio privado
  - Ajustamos `web-search-mcp` para que coincidiera con el flujo de búsqueda y la salida deseada.
  - En herramientas distintas a Qwen Code, la usabilidad del MCP de búsqueda web resultó inferior a lo esperado, generando frustración.
- Pruebas comparativas entre Qwen Code, Codex y OpenCode
  - Qwen Code tiende a repetir respuestas y a reintentar planes con frecuencia.
  - Codex y OpenCode muestran limitaciones al comprender el contexto de Godot y al interpretar imágenes.
  - Algunas herramientas fallan al planificar y, como sub‑agentes de investigación, consultan el sistema de archivos de forma inesperada, rompiendo el flujo.
- Experimentos con modelo especializado para Godot
  - Probamos el modelo Hugging Face `bekoozkan/godot-gemma-4-e4b-it-GGUF` en RunPod.
  - Referencia: https://huggingface.co/bekoozkan/godot-gemma-4-e4b-it-GGUF
  - Varios modelos tienden a proponer patrones de código de versiones anteriores de Godot; por eso probamos un modelo especializado.
  - Sin embargo, este modelo especializado tiene pocos parámetros y una comprensión de contexto limitada, por lo que no resultó tan estable como esperábamos.
- Reflexión sobre el uso de herramientas de IA
  - Qwen Code parece que, sin una afinación cuidadosa, seguirá presentando problemas repetitivos sin importar el modelo usado.
  - El trabajo en Godot es difícil de considerar completado sin una verificación visual del resultado en tiempo de ejecución.
  - Tengo la impresión de que este campo no encaja bien con mis habilidades.
  - A partir de mañana, recopilaré los patrones de trabajo necesarios en Godot para intentar un fine‑tuning propio.
- Reflexión de desarrollo: [docs/retrospectives/2026-06-01.md](docs/es/retrospectives/2026-06-01.md)
- Acta de reunión: [docs/meetings/2026-06-01.md](docs/es/meetings/2026-06-01.md)

</details>

<details>
<summary>mayo de 2026</summary>

### 29 de mayo de 2026

- Organización del entorno de automatización de Qwen Code
  - Sincronizamos los flujos de trabajo `.github` y la ruta de configuración `.qwen` del repositorio original `qwen-code` en la rama `test/ci-verify`.
  - El directorio `.qwen` está ignorado, por lo que lo incluimos forzadamente con `git add -f .qwen`.
  - Verificamos la configuración de GitHub Actions para revisión de PRs de Qwen, triage de issues y bot de seguimiento.
  - Ajustamos el guardia de repositorio exclusivo `QwenLM/qwen-code` en el workflow de automatización de Qwen según el repositorio actual.
- Integración de la API de Qwen en RunPod auto‑hosted
  - Según los Secrets de GitHub Actions se requieren `OPENAI_API_KEY`, `OPENAI_BASE_URL`, `OPENAI_MODEL`.
  - `QWEN_CODE_BOT_TOKEN` y `CI_BOT_PAT` no son claves de la API del modelo, sino tokens de PAT de GitHub.
- Limpieza de CI
  - Eliminamos el chequeo SDK Python y el workflow de E2E Tests que asumen la estructura original de Qwen Code.
  - Nuestro proyecto no contiene `packages/sdk-python`, `npm run build`, `npm run bundle` ni `test:e2e`, por lo que mantener el CI original provocaría fallos.
  - Simplificamos `Idea World CI` a `npm ci` + `npm run lint` adaptado al repositorio actual.
  - En PR #3 se completó exitosamente la verificación de lint actualizado y la ejecución manual de la revisión de PR de Qwen, y luego se realizó squash merge.
- Investigación del MCP de búsqueda web
  - Revisamos `web-search-mcp`, que ofrece búsquedas en `bing`, `brave` y `duckduckgo`.
  - Referencia: https://github.com/mrkrsl/web-search-mcp
  - Planeamos forkearlo y personalizar el formato de resultados y su integración con el flujo de Qwen Code.
- Problemas detectados al usar el modelo Qwen 3.6
  - Interpretamos erróneamente la necesidad de sincronizar directamente el workflow `.github` copiando algunos archivos de `.qwen`.
  - Confirmamos que cuanto más simple sea la sincronización de directorios, más importante es validar primero las diferencias entre origen y destino.
  - La capacidad de buscar resultados en la web mejoró, pero sigue siendo necesario validar por separado la interpretación de esos resultados dentro del contexto de trabajo de código.
- Después de las 14:00 hubo una interrupción de internet que desconectó el servidor Qwen en RunPod, deteniendo la verificación automática adicional.
- Reflexión de desarrollo: [docs/retrospectives/2026-05-29.md](docs/es/retrospectives/2026-05-29.md)

### 28 de mayo de 2026

- Creación del proyecto
- Organización del concepto del juego de agricultura
- Recolección y descarga de assets del juego completada (132 PNG)
  - Clonar repositorio de GitHub: GuardianofNature, FarmLands, Sproutville, OldTownFarm, claude-farmer
  - Fuente: Sprout Lands (Cup Nooble, CC0), SpriteCook (CC0), Kenney (CC0), CraftPix (Licencia gratuita)
  - Clasificación de assets: characters (26), tiles (19), objects (36), ui (31)
  - Todos disponibles para uso comercial
- Configuración del pipeline CI/CD: GitHub Actions + reviewdog + ESLint + actionlint
  - Migración de ESLint v9 flat config (`.eslintrc.json` → `eslint.config.js`)
  - Corrección del bug `fail_level` de reviewdog (`errors` → `error`)
  - Revisión de PR con CodeRabbit AI — todas las verificaciones aprobadas (5/5 ✅)
  - Integración con CodeFactor completada — puntuación de código (A~F) evaluada automáticamente
- Integración de herramientas de IA: CodeRabbit + Qwen Code (autoalojado en RunPod)
- LLM: Qwen 3.6 35B (RunPod) para el desarrollo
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
