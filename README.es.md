<!-- multilingual-docs: source=README.md lang=es hash=77534edf6e4bf32f735beb13789ab959fd586602bdac87e61301214d73d87d84 -->

# Idea World Lab

[Coreano](README.md) | [English](README.en.md) | [日本語](README.ja.md) | [中文](README.zh.md) | [Português (BR)](README.pt-BR.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Русский](README.ru.md)

> Un laboratorio personal que experimenta y registra con Godot, recopilación de datos y creación de herramientas para crear `idea_world`.

## Dirección del repositorio

Al principio comenzó como un repositorio para crear juegos. Quería implementar en el juego escenas que me gustaría probar en la vida real, como una simulación de agricultura.

Ahora ese proceso se ha ampliado a comprender mejor Godot, y a crear herramientas que expliquen, corrijan y transformen el código de Godot. Finalmente, con esa experiencia y esas herramientas, quiero crear también mi `idea_world`.

Por eso este repositorio se asemeja a un `idea_world_lab`. No es simplemente un lugar donde se dejan pasar ideas, sino un espacio de trabajo donde se registran experimentos, retrospectivas, arquitectura, recopilación de datos, preparación de entrenamiento de modelos y direcciones de desarrollo de juegos necesarios para crear `idea_world`.

Sin embargo, no es un repositorio que pretenda verse como un producto terminado. Incluye experimentos fallidos y decisiones vacilantes, y sirve como un espacio para dejar constancia de cómo pienso y corrijo mis ideas.

## Naturaleza del proyecto

No queremos que este proyecto sea solo un ejemplo de RAG que simplemente copia la documentación de Godot. Estamos recopilando material basado en la documentación oficial, preservando el texto original, separando la función de las tablas, emparejando las fuentes, añadiendo validadores y registrando los flujos de depuración para confirmar fallos.

Los documentos oficiales de Godot y los recursos externos en el repositorio siguen sus licencias originales y se indican por separado. El resto —reflexiones, diagramas, capturas de pantalla, flujos de validación, orden de explicaciones, registros de diseño de herramientas— son trabajos creados directamente por nosotros.

Este proyecto no busca monopolizar el concepto abstracto de RAG. Queremos aprender y compartir dentro del ecosistema de código abierto, pero dejando claros el origen y el contexto de los registros de fallos y los flujos de diseño que hemos experimentado personalmente.

Las licencias y las fuentes de los materiales externos se organizan en [LICENSE](LICENSE) y [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## El juego que originalmente quería crear

El juego que imaginé al principio era una simulación de agricultura familiar. Quería capturar la tranquilidad que sentí en Stardew Valley, la sensación de vivir calmadamente en una granja, y recrear en un juego una vida que en la realidad es difícil de llevar a cabo de inmediato.

Ahora, en lugar de centrarme en la creación del juego en sí, estoy desarrollando primero el modelo y las herramientas de Godot que nos ayudarán a hacerlo mejor. No es que la dirección se haya perdido, sino que se ha ampliado a trabajos de base necesarios para crear el juego.

## Intereses actuales

- Recolección de la documentación oficial de Godot y conversión a JSONL  
- Organización de la evidencia para la migración de Godot 3 → Godot 4  
- Diseño de conjuntos de datos para explicar y convertir código de Godot  
- Experimentos con flujos de llamada de Retriever, Validator y LLM  
- Crear herramientas y modelos que más adelante puedan volver a conectarse con la producción del juego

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

### 15 de julio de 2026

- Hoy trabajé en el autobús que subía a Seúl.
- Basándome en el documento de análisis de código `Qwen Validation Debugger` escrito el 13 de julio, revisé desde el principio la clasificación, generación de código sintético, creación de JSONL y el flujo de validación.
- Al analizar, identifiqué los siguientes problemas:
  - La explicación de la fase de clasificación `common`/`separate` se trasladó directamente a la entrada de generación de código, lo que permitió que una sintaxis de versión incorrecta se mezclara como base factual en la siguiente fase de generación.
  - No se verificó si el código sintético generado se analizaba correctamente en el motor Godot, de modo que la sintaxis exclusiva de Godot 4 podía aparecer en código de Godot 3 y aun así pasar a la siguiente etapa.
  - Resultó difícil garantizar que el código generado por versión de forma independiente mantuviera la misma funcionalidad, flujo de entrada, objetivo y resultados.
  - No se restringieron suficientemente los tipos de campo y la estructura anidada de la respuesta JSONL, lo que permitía la generación de formas diferentes a las del esquema existente.
  - Al generar JSONL negativo, el código actual podía incluirse, lo que provocaba que el modelo reutilizara directamente la evidencia del código presente.
  - Cuando los slots tenían versiones diferentes o no había evidencia directa previa, el modelo podía decidir incorrectamente y producir un `sí` erróneo.
  - Falta de limitación y reintentos diferenciados para HTTP 429, 502, 503, 504, cierres de conexión y tiempos de espera, así como de restricciones en respuestas estructuradas.
- En lugar de intentar solucionar solo con ajustes parciales de los prompts, concluí que era necesario replantear el flujo desde cero; redacté un nuevo documento que define el orden de entrada, generación, inspección, esquema y juicio para los datos sintéticos E2E.
- Reorganicé el objetivo del `Qwen Validation Debugger`: verificar el E2E con datos sintéticos antes de crear el Retriever y el validador.
- Separé la salida del modelo de clasificación de la entrada para la generación de código sintético, evitando que se mezcle con la generación de código Godot 3/4.
- Mejoré la inspección del código sintético generado: en lugar de confiar solo en la auto‑evaluación de Qwen, ahora se verifica inmediatamente con `--check-only --script` en los motores Godot 3/4.
- Para JSONL negativo, ahora se eligen dinámicamente otros ítems de prueba para evitar copiar el código actual, y después de generar se comprueba si la evidencia directa del código actual se superpone.
- Con el esquema JSONL existente, se validan los campos obligatorios, tipos, enums y la presencia de campos adicionales; los juicios que pueden determinarse únicamente por la versión y la evidencia textual directa se procesan antes de llamar al modelo.
- Diseño y registro de pruebas: [docs/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md](docs/es/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md)
- Compré el dominio `ideaworldlab.com` en Cloudflare, lo conecté al proyecto Vercel y completé la verificación DNS y la emisión del certificado HTTPS.
- Configuré la base SEO/GEO para que las páginas analizadas desde README y docs se reflejen automáticamente en canonical, hreflang, sitemap, robots, Open Graph y JSON‑LD, sin necesidad de registrar cada documento individualmente.
- Registré un sitemap dinámico en Google Search Console que incluye coreano, inglés, japonés, chino, portugués (Brasil), español, francés, alemán, ruso y `x-default`; se confirmaron 1 074 páginas reconocidas correctamente para `ideaworldlab.com`.
- También lo registré en Google, Bing, Naver y Yandex.
- Baidu requiere número de teléfono y datos regionales de China, por lo que quedó excluido de esta ronda de registros.
- Retrospectiva: [docs/retrospectives/2026-07-15.md](docs/es/retrospectives/2026-07-15.md)

### 13 de julio de 2026

- Con el conversor Markdown → JSONL, aumenté la cantidad de documentos oficiales convertidos de 1 260 a 1 281.
- Continué el registro en `Qwen Validation Debugger` del número 33 al 35.
- El registro en motores de búsqueda, la corrección del programa de depuración, el cansancio y la insatisfacción con el diseño del sitio web se combinaron, provocando un fuerte burnout y la necesidad de cambiar mi espacio y método de trabajo.
- Para distinguir si los problemas de `Qwen Validation Debugger` provienen del prompt, del código o de la generación, redacté un documento de análisis de la estructura del código: [docs/observations/2026-07-13-qwen-validation-debugger-code-analysis.md](docs/es/observations/2026-07-13-qwen-validation-debugger-code-analysis.md)
- Hoy solo organicé el `Qwen Validation Debugger`.
- Retrospectiva: [docs/retrospectives/2026-07-13.md](docs/es/retrospectives/2026-07-13.md)

### 12 de julio de 2026

- Desplegué la aplicación multilingüe de diario de desarrollo en Vercel en modo producción.
- Enlace de despliegue: [https://ideaworldlab.com](https://ideaworldlab.com)
- Comencé con el dominio predeterminado de Vercel y luego lo reemplacé por el dominio personalizado oficial.
- Con el conversor Markdown → JSONL, aumenté la cantidad de documentos oficiales convertidos de 1 230 a 1 260.
- El 11 de julio introduje una canalización de traducción automática.
- Retrospectiva: [docs/retrospectives/2026-07-12.md](docs/es/retrospectives/2026-07-12.md)

### 10 de julio de 2026

- Se avanzó la recolección de la conversión del documento oficial a JSONL con el Conversor Markdown → JSONL, pasando de 1180 a 1230 archivos.
- Se constató que la canalización de traducción multilingüe se retrasa más de lo esperado, por lo que la estabilización podría tardar bastante tiempo.
- Se probó la canalización de sincronización de documentos multilingües en un repositorio privado, y los criterios establecidos fueron los siguientes.

Criterios de estructura de documentos:

- Se toma el documento en coreano como documento base.
- Los documentos multilingües se ubican en la forma `docs/<lang>/...`.
- Las rutas que antes estaban directamente bajo `docs/` se consideran documentos base en coreano y se trasladan a `docs/ko/...`.
- Los códigos de idioma deben ser códigos estándar como `ja`, `zh`, `pt-BR`, no códigos arbitrarios como `jp` o `ch`.
- El `README.md` raíz se mantiene como documento raíz.
- Las traducciones del README también se tratan como raíz.
- Se evita que la modificación del `README.md` se propague erróneamente como una modificación de archivos dentro de `docs/`.
- Se impide que carpetas de idioma existentes como `docs/en`, `docs/ja` se aniden, por ejemplo, como `docs/ko/en`.
- En pruebas con archivos comprimidos, solo se extraen y reflejan `README` y `docs`.

Criterios de enlaces y rutas:

- Los enlaces internos del README y de los docs se cambian según el idioma de destino. Por ejemplo, el enlace `docs/ko/...` del README coreano se convierte en `docs/en/...` en el README inglés.
- Las rutas relativas entre documentos internos de los docs también se ajustan al idioma de destino.
- Se asegura que las rutas de imágenes, enlaces a subdirectorios y rutas relativas no se rompan durante la traducción/sincronización.
- Los enlaces de idioma del README se presentan de forma que el usuario perciba que está navegando o cambiando al documento en ese idioma.

Criterios de sincronización automática:

- Cuando se agrega un archivo en `docs/ko`, se crea el archivo correspondiente en los demás idiomas.
- Cuando se elimina un archivo en `docs/ko`, se elimina el archivo correspondiente en los demás idiomas.
- Cuando se modifica un archivo específico en `docs/ko`, solo los archivos correspondientes en los otros idiomas se marcan para regeneración.
- No se traduce todo desde cero cada vez.
- Los idiomas/archivos que ya se tradujeron con éxito no se vuelven a traducir.
- Si ocurre un error, no se eliminan los resultados exitosos.
- Solo se eliminan los archivos de destino fallidos y, en la siguiente ejecución, se vuelven a generar únicamente esos archivos.
- Se omiten las carpetas de idioma que ya tienen el número correcto de archivos o un simple archivo de versión.
- Los archivos de versión usan un formato simple como `v1` o un número, en lugar de JSON/ hash complejos.

Criterios de procesamiento de traducción:

- La traducción se prueba con la API real.
- No se utiliza un manejo de éxito simulado.
- Se determina el tamaño de los fragmentos (chunks) según los límites oficiales de contexto/salida del modelo.
- Se prioriza recortar la salida de traducción para que no supere `max_tokens` más que el contexto de entrada.
- Se verifica cada fragmento inmediatamente después de traducirlo.
- Las áreas que fallan en la verificación inmediata se colocan en una cola.
- Sólo las áreas fallidas en la cola se vuelven a dividir aumentando la profundidad y se re‑traducen/re‑verifican.
- Se evita una arquitectura que solo verifica una vez al final después de combinar todos los fragmentos.

Criterios de verificación:

- Se comprueba que no queden fragmentos en coreano en el resultado traducido.
- Se verifica que no se hayan eliminado espacios.
- Se asegura que la estructura Markdown se conserve.
- Se verifica que se mantengan los fences de código, enlaces, imágenes y encabezados.
- Para idiomas como el chino, cuya longitud disminuye, no se juzga solo por la comparación de longitud.
- Se revisa el producto final leyendo el texto para confirmar que no haya anomalías respecto al original.

Criterios de registro de fallos:

- Se distinguen causas de fallos como `HTTP 429`, `504`, `RemoteDisconnected`, `finish_reason=length`, respuestas vacías, etc.
- Se registran en el log el encabezado de respuesta, cuerpo de respuesta, tiempo de ejecución, nombre del modelo, tamaño de entrada y uso de tokens.
- Un solo fallo no debe detener toda la canalización ni hacer desaparecer los resultados.
- Si los fallos se repiten, se analiza primero la causa.

Criterios de uso de la API de NVIDIA:

- La canalización de traducción se prueba con la API de NVIDIA.
- `gpt-oss-120b` permite un contexto de entrada de hasta 128 k, pero según la política de la API de NVIDIA la salida está limitada a alrededor de 4096 tokens.
- Aunque se pueda enviar una gran entrada, la salida puede truncarse por el límite, por lo que el criterio real de fragmentado se basa en el límite de salida de 4096 tokens.
- Se intentan hasta 40 llamadas por minuto; si ocurre un error, se aplican políticas de espera/reintento.

Criterios de codificación rígida:

- Se utilizan reglas estructurales como `docs/<lang>`, marcadores, expresiones regulares de enlaces y análisis de fences de código.
- No se cambian ni eliminan palabras arbitrariamente.
- No se elimina `example.com` de forma arbitraria.
- No se registra cada archivo de documento individualmente mediante su ruta.
- No se sustituyen forzadamente expresiones o palabras específicas por otras.

Criterios operacionales:

- Se revisan tanto GitHub Actions como el runner auto‑alojado en Mac.
- En Mac, el flujo incluye commit/push automático al finalizar.
- Se permite visualizar el progreso al estilo de GitHub Actions.
- Se registra qué idioma/archivo/fragmento está en proceso.
- Se anotan claramente el nombre de la rama, la URL de ejecución, la causa del fallo y el progreso actual.

Separado de la traducción, recientemente descubrí un documento interesante.

- Se revisó [Pollinations APIDOCS.md](https://github.com/pollinations/pollinations/blob/master/APIDOCS.md#text-generation-api)
- Con `curl` se puede obtener una respuesta de texto sin necesidad de una clave API, y parece posible generar imágenes también.
- Me pregunto si podríamos experimentar ligeramente sin crear una clave API ni preocuparnos por facturación.
- Por ahora he desarrollado algo divertido con esto y, después de usarlo un poco más, pienso publicarlo más adelante.

- Se reorganizó la estructura de ranuras JSONL de separación de versiones del **Qwen Validation Debugger**
  - `docs_chunks` sirve como base de explicación del código, por lo que se mantienen ranuras separadas para código Godot 3 y Godot 4, sin importar la explicación.
  - En lugar de crear JSONL separados para `api_mapping` y `label_prototypes` de Godot 3 y Godot 4, se combinan ambos códigos en un solo JSONL que sirve como evidencia de conversión `3 → 4`.
  - La expectativa de validación del JSONL de conversión `3 → 4` se establece como **sí** para código Godot 3 y **no** para código Godot 4.
  - La expectativa de validación del JSONL de conversión irrelevante se establece como **no** tanto para código Godot 3 como para Godot 4.
- Retrospectiva: [docs/retrospectives/2026-07-10.md](docs/es/retrospectives/2026-07-10.md)

### 8 de julio de 2026

- Con el Convertidor de Markdown a JSONL se avanzó en la recolección de conversiones de documentos oficiales JSONL de 1 074 a 1 180.
- En la madrugada trabajé junto a un compañero de SSAFY y conversamos sobre filosofía de IA, astronomía y varias hipótesis, lo que me dio la sensación de haber ampliado bastante mi perspectiva.
- Conversé con el compañero de SSAFY sobre el tema “¿No será la IA igual que los humanos?” y reflexioné comparando el aprendizaje de IA y el aprendizaje humano.
  - El proceso por el que un bebé aprende el mundo mediante sentidos como la vista, el oído o el olfato me recordó al SFT, y la forma en que los padres corrigen al repetir las mismas palabras me hizo pensar en el DPO.
  - Imaginé que, si se creara una simulación de IA, podría incluir eventos de IA infantil, IA entrenada, eventos de descendencia/extinción/nacimiento, e incluso eventos naturales como la formación de la Tierra, la evolución, meteoritos o terremotos.
  - Si todas las IA compartieran la misma filosofía y reglas de seguridad, podrían converger a un promedio o colapsar; por eso creo que es necesario un ecosistema de IA con filosofías y capacidades diferentes.
  - La pérdida de memoria o demencia en la vejez puede compararse con las alucinaciones de la IA, y actividades como escribir un diario, leer o comprender contexto se sienten como aprendizaje continuo y corrección de memoria también para los humanos.
- Revisé brevemente los materiales de referencia que compartió el compañero de SSAFY:
  - [Docusaurus Playground](https://docusaurus.io/docs/playground): página para probar directamente el sitio de documentación de Docusaurus en el navegador.
  - Artículo de Meta Astryx de DesignCompass: artículo sobre el sistema de diseño basado en React + StyleX publicado por Meta. Me llamó la atención que es un sistema de diseño pensado para que los agentes de codificación de IA lo comprendan y lo usen fácilmente.
- A medida que el README crece, consideré que la revisión de PR de Qwen podría quedar atrapada leyendo el cuerpo del README y no captar correctamente el contexto del código real.
- Cambié el flujo de trabajo de revisión de PR de Qwen para excluir `README.md` de la entrada de revisión.
- Continué registrando con `Qwen Validation Debugger` del número 23 al 32.
- Retrospectiva: [docs/retrospectives/2026-07-08.md](docs/es/retrospectives/2026-07-08.md)

### 7 de julio de 2026

- Mientras traducía ayer, se me ocurrió una idea: ¿qué tal si publico mis retrospectivas, registros de fallos y procesos de pensamiento en Vercel como sitios en 9 idiomas?
- Por ahora solo lo guardo como una nota de idea, pensando en implementarlo después de introducir un programa de traducción.
- Con el Convertidor de Markdown a JSONL se avanzó en la recolección de conversiones de documentos oficiales JSONL de 1 040 a 1 074.
- Con `Qwen Validation Debugger` solo se avanzó del número 22 al 23.
- Retrospectiva: [docs/retrospectives/2026-07-07.md](docs/es/retrospectives/2026-07-07.md)

### 6 de julio de 2026

- Decidimos crear un modelo de Godot y, basándonos en él, desarrollar juegos; por eso anotaremos la palabra clave de cada día en [docs/story/README.md](docs/es/story/README.md).
- Con el Convertidor de Markdown a JSONL se avanzó en la recolección de conversiones de documentos oficiales JSONL de 950 a 1 040.
- Con `Qwen Validation Debugger` se continuó el registro desde el número 11 hasta el 22, después del número 10.
- Intentamos ejecutar el sistema de traducción mediante un workflow de GitHub, pero problemas de límite y tiempos de procesamiento nos obligaron a cambiar a ejecución local en MacBook. Sin embargo, al traducir por fragmentos a veces se obtienen respuestas vacías, por lo que la implementación se ha retrasado un poco.
- Retrospectiva: [docs/retrospectives/2026-07-06.md](docs/es/retrospectives/2026-07-06.md)

### 5 de julio de 2026

- Después de aplicar una licencia estricta el 4 de julio, no pude dormir bien y me sentí incómodo, así que reflexioné sobre ello.
- Creé `idea_world` como un repositorio de hobby, pero me pareció que la advertencia fuerte no coincidía con la naturaleza del repositorio.
- Aproveché la ocasión para escribir una retrospectiva y reflexionar sobre mí mismo.
- Con el Convertidor de Markdown a JSONL se avanzó en la recolección de conversiones de documentos oficiales JSONL de 850 a 950.
- Los modelos de endpoint gratuito de NVIDIA suelen tener un `max_tokens` de alrededor de 4096, lo que limitó nuestras pruebas del pipeline de traducción.
- Retrospectiva: [docs/retrospectives/2026-07-05.md](docs/es/retrospectives/2026-07-05.md)

### 4 de julio de 2026

- Tengo un gran apego a mi trabajo, así que generé un archivo de licencia para proteger el código/documentación/datos del repositorio.
- La licencia raíz se aplica a mi obra original, y la documentación de Godot y los assets externos conservan sus licencias originales; añadí una notificación separada en [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
- En ese momento temía que mi trabajo fuera reempaquetado bajo otro nombre, pero el 5 de julio decidí suavizar la redacción y enfocarme en la atribución y avisos.
- Próximamente organizaré masivamente documentos como roadmap, retrospectivas, diarios de observación y registros de implementación en un solo lugar.
- Basándome en el flujo de traducción de la documentación oficial de GitHub, coloqué enlaces temporales a README en 9 idiomas:
  - Inglés, coreano, japonés, chino simplificado, portugués de Brasil, español, francés, alemán, ruso.
- El pipeline de traducción probado el 3 de julio funcionó razonablemente bien con 4 idiomas; para ampliarlo a los 9 será necesario más testing.
- Retrospectiva: [docs/retrospectives/2026-07-04.md](docs/es/retrospectives/2026-07-04.md)

### 3 de julio de 2026

- Vi en Instagram Reels que NVIDIA ofrece APIs de modelo en `https://build.nvidia.com/models`.
  - Al día de hoy, el filtro **Free Endpoint** muestra 78 endpoints gratuitos.
  - Es necesario verificar el alcance real de la oferta gratuita, los límites de llamadas y las condiciones de uso por modelo.
  - Evaluaremos cómo integrar esto en el flujo de procesamiento de documentación y datos de Godot.
- Dado que hay mucha documentación acumulada, planeo construir un sistema de traducción automática:
  - Primero debemos diseñar un flujo que permita organizar documentación oficial, retrospectivas y documentos de diseño en varios idiomas.
  - Ese flujo de traducción automática ya se está probando en un repositorio privado.
  - El pipeline de traducción usando la API de modelos gratuitos de NVIDIA funciona parcialmente con secretos de workflow de GitHub.
  - Cuando esté completamente estabilizado, se implementará; la traducción y sincronización consumen bastante tiempo.
- Con el Convertidor de Markdown a JSONL se avanzó en la recolección de conversiones de documentos oficiales JSONL de 737 a 850.
- Con el `Qwen Validation Debugger` creado el 30 de junio, se verificaron 10 de 50 ítems de prueba:
  - En el ítem 1, se confirmó un caso donde se juzga como “sí” una alternativa de explicación de código en `docs_chunks` usada como evidencia directa.
  - En los ítems 3, 4 y 7, la evidencia de migración de Godot 3 se marcó como “sí” incluso en código ya adaptado a Godot 4.
  - En el ítem 8, una alternativa de `docs_chunks` sobre un tema similar se aceptó como “sí” pese a que difiere del comportamiento real del código.
  - En lugar de bloquear ciertas cadenas, se está afinando el prompt de validación para que evalúe con mayor precisión la relación entre el código actual y las candidatas JSONL.
- Retrospectiva: [docs/retrospectives/2026-07-03.md](docs/es/retrospectives/2026-07-03.md)

### 2 de julio de 2026

- No hay retrospectiva separada
- Con el convertidor Markdown → JSONL se incrementó la cantidad de documentos oficiales JSONL recopilados de 655 a 737
- Por el momento, planeo publicar registros de recopilación breves cada día en lugar de grandes implementaciones
- La recopilación solo se realiza cuando se activa RunPod

</details>

<details>
<summary>Junio de 2026</summary>

### 30 de junio de 2026

- Como era temporada de la Copa del Mundo, estuve viendo partidos y no dormí bien, por lo que no pude trabajar mucho
- La conversión Markdown → JSONL en `localhost:8501` está actualmente en alrededor de 655 documentos
- Hoy me concentré en crear y pulir una herramienta sencilla de depuración de pruebas de validación, más que en una gran recopilación/entrenamiento
- Se definió la estrategia de la herramienta de depuración de pruebas de validación y se implementó la herramienta web `Qwen Validation Debugger`
  - La ruta de ejecución es `tools/qwen-validation-debugger`
  - El comando de ejecución local es `npm run validation-debug:debug`
  - La dirección base es `http://127.0.0.1:8520/`
- El 28 de junio creé manualmente fragmentos de código Godot y JSONL con el chatbot Qwen y realicé validaciones de “sí”/“no”
  - Este método demostró ser posible, pero a medida que aumentaban los ítems, la copia/pegado y la comparación de resultados se volvieron excesivas
  - En particular, había que probar las tres tablas `docs_chunks`, `api_mapping` y `label_prototypes`; si era sintaxis común se necesitaban 6 ranuras, y si había separación por versiones, 12, lo que complicó mucho la gestión manual
- La herramienta carga como muestra 50 ítems de prueba de Godot y, para cada ítem, hace que Qwen etiquete primero si es sintaxis común o separación Godot 3/4
  - Si es sintaxis común, genera un solo código común
  - Si hay diferencia de versión, genera código para Godot 3 y para Godot 4 por separado
  - Luego, crea automáticamente las ranuras JSONL por tabla
- Se confirmó nuevamente que no se pueden agrupar `docs_chunks`, `api_mapping` y `label_prototypes` bajo un único “sí/no”
  - `docs_chunks` sirve como evidencia de explicación del código, por lo que si coincide directamente con el código es “sí”
  - `api_mapping` y `label_prototypes` son evidencia de origen de migración; a menudo la respuesta correcta es “no” cuando el código ya está aplicado en Godot 4 o es sintaxis común
  - Por eso, los nombres de las ranuras se dividieron en `evidencia de explicación`, `explicación irrelevante`, `requiere conversión`, `ya aplicado`, `común/innecesario`, `conversión irrelevante`
- El cambio más grande al crear la herramienta fue separar el `código base de generación de JSONL` del `código objetivo de validación`
  - Inicialmente, los JSONL creados con código Godot 3 solo se validaban con código Godot 3, y los creados con Godot 4 solo con código Godot 4
  - Pero en la práctica también hay que comprobar si un JSONL basado en Godot 3 produce “no” cuando se prueba con código Godot 4
  - Así que se añadieron botones separados de `validación de código Godot 3` y `validación de código Godot 4` para cada ranura, y los resultados se guardan por separado
- Después de crear la herramienta, la productividad del desarrollo cambió notablemente
  - Antes, había que pedir a Qwen el código y el JSONL cada vez, volver a insertarlos en el prompt, validar y comparar mentalmente la respuesta esperada
  - Ahora, la selección de ítems, etiquetado, generación de código, generación de JSONL, validación cruzada Godot 3/4 y la revisión del prompt/respuesta cruda se realizan en una sola pantalla
  - Más que producir rápidamente mucho, lo más importante es no confundirse sobre qué criterio se usó para generar y en qué código se validó
  - Al repetir los 50 ítems de prueba, se reduce el estado que la persona debe recordar, lo que permite identificar patrones de falla más rápido
- Con esta herramienta se puede ver directamente en pantalla qué prompt se envía, en qué orden se llama a la generación/validación masiva de JSONL, y cómo se estructuran los prompts de validación y solicitud
  - La respuesta esperada se fija según el etiquetado y la naturaleza de la ranura, evitando confusiones entre “sí” y “no”
  - Los resultados aparecen inmediatamente por ranura, facilitando la identificación rápida de combinaciones de código y JSONL que fallan
  - Incluso si una falla se debe al prompt, el prompt usado queda visible en pantalla, lo que simplifica su corrección posterior
- Ahora que la herramienta está bastante avanzada, planeo reducir el ritmo, enfocándome en refinar lentamente los criterios de validación en lugar de aumentar la cantidad a la fuerza
- Documento de registro: [Estrategia e implementación del Qwen Validation Debugger](docs/es/roadmaps/2026-06-30-validation-debug-strategy.md)
- Retrospectiva: [docs/retrospectives/2026-06-30.md](docs/es/retrospectives/2026-06-30.md)

### 28 de junio de 2026

- Hoy el objetivo es decidir qué flujo elegir entre varias alternativas de búsqueda/validación
  - Manteniendo `chunkText` como entrada tal cual, debemos determinar cómo combinar BM25, búsqueda de texto completo de PostgreSQL, embedding, reranker y el validador de evidencia directa de Qwen
  - Al principio no había un diseño definitivo; se había reunido material sobre los pros y contras de cada método de búsqueda obtenidos mediante ChatGPT y los flujos de respuesta `sí`/`no`
  - Luego, basándonos en simulaciones de cada alternativa y una tabla comparativa integral, se decidió adoptar prioritariamente la estrategia F
  - La estrategia F consiste en conectar `BM25 + embedding + reranker + Qwen direct-evidence validator`
  - Es decir, se usa `chunkText` como entrada de búsqueda, se amplían los candidatos con BM25 y embedding, se reordenan con el reranker y, finalmente, Qwen verifica si el JSONL encontrado constituye una evidencia directa que coincida con el fragmento de código actual
  - La siguiente validación será probar Qwen con `docs_chunks`, `api_mapping` y `label_prototypes`, 50 casos por tabla
  - En cada tabla se tomarán alrededor de 50 muestras, divididas en casos relevantes y no relevantes, para observar cómo se separan las respuestas `sí` y `no`
  - Esta prueba no solo verifica que la búsqueda funcione, sino que también comprueba si el validador de evidencia directa de Qwen acepta o descarta el JSONL como prueba válida del fragmento de código
  - Al hacerlo manualmente, la cantidad de pruebas reales resultó ser mucho mayor de lo esperado
  - Se crearon 50 ítems de prueba para Godot, y cada ítem requiere revisar las tres tablas: `docs_chunks`, `api_mapping` y `label_prototypes`
  - Si es una función/sintaxis común, se crea un fragmento de código Godot, datos esperados `sí`/`no` para `docs_chunks`, `api_mapping` y `label_prototypes`, y luego se verifica con el prompt + código de prueba + los 6 datos cómo varía el patrón de respuesta
  - Si no es una función común, hay que crear códigos separados para Godot 3 y Godot 4, duplicando prácticamente el trabajo
  - Para resumir los resultados más adelante con métricas de clasificación como F1‑score, es necesario registrar manualmente los resultados true/false de todos los casos
  - Por eso se consideró imposible terminar los 50 ítems en un día; el objetivo de hoy se redujo a `5` ítems
  - Después de completar los 5, en lugar de seguir aumentando el número de pruebas, se cambiará el enfoque a analizar primero los patrones de respuesta `sí`/`no` obtenidos hasta ahora
  - En la práctica se avanzó con 5 de los 50 ítems
  - Aunque solo se hicieron 5, se observó que el flujo de respuestas difiere entre el JSONL generado con base en Godot 3 y el generado con base en Godot 4
  - En particular, en código con diferencias de versión, el JSONL de Godot 3 puede producir una respuesta `sí` al evaluar código de Godot 4 debido a cadenas comunes o evidencias de migración, y viceversa, cuando el JSONL de Godot 4 evalúa código de Godot 3, la mezcla de cadenas source/target puede generar resultados ambiguos
  - Por lo tanto, en pruebas futuras no solo se verificará si las 6 respuestas son `sí`/`no`, sino que primero se distinguirá si se trata de sintaxis común o diferencia de versión, y luego se registrará la respuesta cruda separando `versión de generación del JSONL` y `versión del código evaluado`
  - Este proceso implica no solo ajustar el prompt de validación, sino también modificar la estrategia de prompting y la de recolección de datos
  - En adelante, al crear JSONL se deberá separar claramente los criterios de recolección/generación para: sintaxis común, evidencia exclusiva de Godot 3, evidencia exclusiva de Godot 4 y evidencia bidireccional de migración
  - Mientras tanto, la conversión de la documentación oficial de Markdown a JSONL continúa; hasta hoy, de los 1 570 documentos Markdown totales, aproximadamente 600 se han convertido a JSONL
  - Registro de pruebas: [Qwen Godot código JSONL evidencia coincidencia lista de verificación](docs/es/observations/2026-06-28-qwen-godot-code-jsonl-test-checklist.md)
  - Referencia de esquema: [Esquema y uso de JSONL para pruebas de Qwen](docs/es/observations/2026-06-28-qwen-jsonl-schema-reference.md)
  - Nota de investigación: [Memo de alternativas de búsqueda Retriever con ChatGPT](docs/es/observations/2026-06-28-retrieval-alternatives-chatgpt-note.md)
  - Documento de descomposición para referencia: [Documento de descomposición de alternativas de búsqueda Retriever](docs/es/observations/2026-06-28-retrieval-alternatives/README.md)
  - Documentación detallada por alternativa: [A full‑text actual](docs/es/observations/2026-06-28-retrieval-alternatives/02-option-a-current-full-text.md), [B solo BM25](docs/es/observations/2026-06-28-retrieval-alternatives/03-option-b-bm25-only.md), [C solo embedding](docs/es/observations/2026-06-28-retrieval-alternatives/04-option-c-embedding-only.md), [D BM25 + embedding](docs/es/observations/2026-06-28-retrieval-alternatives/05-option-d-bm25-embedding.md), [E perfil de consulta Qwen](docs/es/observations/2026-06-28-retrieval-alternatives/06-option-e-qwen-query-profile.md), [F reranker + validador](docs/es/observations/2026-06-28-retrieval-alternatives/07-option-f-reranker-validator.md)
  - Retrospectiva: [docs/retrospectives/2026-06-28.md](docs/es/retrospectives/2026-06-28.md)

### 27 de junio de 2026

- Al volver a leer el [docs/roadmaps/2026-06-26-source-to-ast-input-flow.md](docs/es/roadmaps/2026-06-26-source-to-ast-input-flow.md) escrito el día 26, consideré que la consistencia del documento era insuficiente
  - En lugar de simplemente añadir contenido, creo que es necesario un documento que, a fecha del 27, reorganice el mismo tema
  - Por eso creé el [docs/roadmaps/2026-06-27-source-to-ast-input-flow.md](docs/es/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- El documento del 27, redactado inicialmente, contenía muchas descripciones de objetos y estructuras, lo que dificultaba rastrear cómo fluía realmente la entrada
  - Luego, basándome en la retroalimentación del PR, redefiní la dirección del documento
  - Lo modifiqué para describir específicamente, en la entrada expandida con `# <ruta_relativa>`, qué línea de qué archivo entra al AST Parser
  - Al estilo de E020‑E034 en `player.gd`, utilicé rangos de líneas reales para organizar el flujo que lleva parte del contenido a la búsqueda Retriever y a la evaluación LLM
  - Las rutas de archivo son solo para rastreo; establecí que en la búsqueda Retriever solo se incluye el `chunkText` del fragmento de código/texto
- `docs_chunks`, `api_mapping` y `label_prototypes` se tratan de la misma manera, buscándolos sin tratamiento especial y dejando que el LLM vuelva a validar los candidatos
- El objetivo del trabajo de hoy era, antes de la implementación real, fijar por escrito cómo la entrada y la salida se conectan en cada punto, evitando que la IA cambie rangos arbitrariamente o describa estructuras de forma abstracta
  - Hoja de ruta: [Flujo de seguimiento de líneas desde la entrada de código hasta AST y Retriever](docs/es/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- Implementé la herramienta web `Source Flow Debugger` para verificar el flujo descrito en el documento
  - La ejecuté localmente en `http://127.0.0.1:8010/` y revisé directamente la entrada del proyecto Godot
  - Dividí la entrada del proyecto expandida con `# <ruta_relativa>` por archivos; los `.gd` se convirtieron en chunks de tipo AST y los `.godot` y `.tscn` en chunks directos
  - Con un pequeño proyecto Godot confirmé la descomposición en `5 files`, `14 chunks`, `AST 9`, `Direct 5`
  - Los archivos de documentación como [README.md](README.md) se excluyeron del modo source‑analysis y se mostró en pantalla el hecho y la razón de la exclusión
- Añadí una UI de depuración por chunk
  - Bajo cada chunk coloqué botones de `docs_chunks 검색`, `api_mapping 검색`, `label_prototypes 검색` y `Validate JSONL`
  - En lugar de una casilla global, la búsqueda por tabla se realiza justo debajo del chunk actual
  - La entrada al Retriever muestra solo `{ "chunkText": "..." }`, excluyendo ruta de archivo, número de línea y prompt
  - La validación con Qwen se limita a la fase `prompt + chunkText + retrieved JSONL`
- Corrigí los problemas encontrados al usar el depurador web
  - Eliminé la carga automática de código de muestra de Godot al iniciar la página
  - Hice que, al volver a subir el mismo archivo o carpeta, el evento `change` del navegador se dispare nuevamente vaciando el valor del input de carga al hacer clic
  - Añadí `cache-control: no-store` a las respuestas de archivos estáticos para que no queden restos de JS antiguo durante el desarrollo
  - En la ruta de búsqueda PostgreSQL, protegí la llamada `client.end()` para que la limpieza sea segura incluso si falla la creación/conexión del cliente
- Documenté los resultados de la implementación con capturas de pantalla en un documento separado
- Registro de implementación: [Source Flow Debugger registro de implementación](docs/es/roadmaps/2026-06-27-source-flow-debugger-implementation.md)
- Captura: [Source Flow Debugger Godot pantalla de análisis](docs/es/roadmaps/images/2026-06-27-source-flow-debugger-godot-analysis.png)
- Considero que, por ahora, la descomposición por chunks está razonablemente lograda; el próximo foco será cómo ejecutar realmente la búsqueda en la base de datos
  - Necesitamos comprobar, usando solo `chunkText`, qué candidatos JSONL devuelven `docs_chunks`, `api_mapping` y `label_prototypes`
  - También debemos definir en la fase de validación Qwen cómo determinar si el JSONL encontrado está relacionado con el chunk actual y cuándo descartarlo
- Antes de integrar la búsqueda en la base de datos, probé con GPT prompts de coincidencia para chunks de Godot y JSONL relacionados o no relacionados
  - Al principio pregunté algo como “¿Este JSONL contiene contenido que corresponde al código fuente? Responde solo sí o no”, y tanto los JSONL relevantes como los irrelevantes respondían “sí”
  - Luego restringí la respuesta a “sí” solo cuando al menos uno de `source_api`, `source_pattern`, `match_terms`, `required_when_seen_in_code` o `before_code` coincidía exactamente con la cadena del código fuente o la llamada API
  - Evitamos que la similitud semántica amplia o el conocimiento previo de LLM sobre Godot influyan; la decisión se basa únicamente en la evidencia textual presente en el JSONL: los relevantes dan “sí”, los irrelevantes “no”
  - Con este experimento establecí que la fase Qwen después de la búsqueda DB debe juzgar primero “¿El JSONL encontrado contiene una evidencia textual que coincida directamente con el chunk actual?” en lugar de una mera similitud de significado
- Diario de observación: [Registro de observación de selección de repositorio de pruebas basado en el estado de recolección de JSONL](docs/es/observations/2026-06-27-jsonl-repository-selection-observation.md)
- Diario de observación: [Observación del prompt de coincidencia de evidencia](docs/es/observations/2026-06-27-jsonl-evidence-matching-prompt-observation.md)
  - Retrospectiva: [docs/retrospectives/2026-06-27.md](docs/es/retrospectives/2026-06-27.md)
- Mañana crearé varios conjuntos de demo de chunks de Godot con JSONL relacionados y no relacionados, para probar repetidamente cómo Qwen genera la respuesta “sí” o “no” basada en la evidencia

### 26 de junio de 2026

- Basándome en [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/es/roadmaps/2026-06-25-source-analysis-scoring-architecture.md), estructuré el flujo que lleva el prompt y el código fuente al AST Parser
  - El prompt no es objeto de análisis sintáctico del AST, sino que se separa para orientar la intención del análisis y la dirección de la evaluación Retriever/LLM
  - El AST Parser recibe código fuente, ruta del archivo, tipo de archivo y metadatos como el hash original del código
  - El Retriever debe buscar en la base de vectores usando API, símbolos, identificadores y la intención del prompt extraídos del fragmento de código, no la ruta del archivo
  - El documento escrito hoy necesita ser revisado nuevamente mañana, especialmente para asegurar que los límites entre fragmentos de AST, chunks directos, consultas Retriever y metadatos de trazado se mantengan consistentes en todo el texto
  - Hoja de ruta: [Flujo de entrada de código fuente hacia el análisis AST](docs/es/roadmaps/2026-06-26-source-to-ast-input-flow.md)
  - Retrospectiva: [docs/retrospectives/2026-06-26.md](docs/es/retrospectives/2026-06-26.md)

### 25 de junio de 2026

- En la canalización de análisis del código fuente de Godot, se reorganizó el papel de `docs_chunks`, `api_mapping` y `label_prototypes`
  - `docs_chunks` se utiliza en el flujo de datos para generar descripciones de código. Busca fragmentos oficiales en la documentación basándose en AST/fragmentos de código y prompts, descarta evidencias irrelevantes y crea JSONL de descripciones.
  - `api_mapping` es el objetivo donde se almacena cómo cambiaron los nombres de funciones, clases y símbolos de Godot 3 a Godot 4.
  - `label_prototypes` guarda patrones de transformación para casos en los que no solo cambió el nombre, sino que también cambiaron la forma de usar la función, la composición de argumentos y los patrones de llamada.
- Se estructuró el proceso de analizar proyectos de GitHub o el sistema de archivos local por unidades de AST/fragmentos de código, invocar el Retriever necesario y luego llamar a Qwen 3.6 bajo demanda
  - La documentación Markdown oficial se clasifica según su naturaleza: el cuerpo explicativo va a `docs_chunks`, los cambios de nombres/símbolos a `api_mapping` y los cambios de uso/patrón de llamada a `label_prototypes`. Cada uno se guarda como JSONL.
  - Los resultados de búsqueda del Retriever por fragmento, la validación por LLM y los resultados aprobados por el Validador se almacenan en un flujo JSONL/DB de puntuaciones.
  - Las columnas, el método de agregación y las etiquetas de clasificación de la DB de puntuaciones aún no están definidas; por ahora la DB solo funciona como repositorio de resultados preliminares antes de la clasificación del sistema de archivos.
  - En el futuro, los archivos clasificados servirán como fuente para diseñar SFT y DPO.
  - Al documentar el método de clasificación por LLM, se detectó que, contrariamente a lo solicitado, el código generado por el LLM solo enviaba los primeros 3000 caracteres del Markdown en lugar del documento completo; se corrigió para enviar todo el Markdown según el requerimiento original.
  - Esta tarea reafirmó que la documentación no es solo un registro, sino un proceso de verificación del comportamiento real del código.
  - Durante la conversión de Markdown a JSONL, el servidor RunPod se detuvo inesperadamente; al reiniciar la aplicación Streamlit, se observó que el estado previo no se reinicializó y continuó desde donde quedó.
  - Tras reiniciar la app, los archivos en proceso volvieron a `pending`; al reanudar, la aplicación reutilizó los resultados de clasificación existentes y continuó desde el mismo archivo.
  - Para trabajos de conversión prolongados, se concluyó que es necesario configurar alertas que avisen temprano sobre la finalización o la falta de respuesta del servidor RunPod.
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
  - La columna de embedding quedó reservada; el índice vectorial real se creará después de confirmar la dimensionalidad del modelo de embeddings mediante una migración separada.
  - Documentación de la configuración DB: [docs/database/2026-06-22-local-postgres-setup.md](docs/es/database/2026-06-22-local-postgres-setup.md)
- Se registró una retrospectiva del proceso de conversión de Markdown a JSONL y la preparación para la inserción en la DB local
  - Se describió el flujo que convierte la documentación Markdown en un producto intermedio JSONL para previsualizar y validar antes de cargarla en la DB.
  - Se explicó por qué los resultados se dividieron en `docs_chunks`, `api_mapping` y `label_prototypes`, y se estructuraron de forma que resulten fáciles de insertar en PostgreSQL local.
  - Retrospectiva: [docs/retrospectives/2026-06-22.md](docs/es/retrospectives/2026-06-22.md)
- Se documentó la razón por la que el repositorio se volvió a poner privado después de haber sido público y se reflexionó sobre la publicación
  - La inseguridad sobre el nivel de habilidad actual hizo que la publicación fuera incómoda, pero se consideró que compartir el registro puede servir de base a otros y acelerar mi propio crecimiento.
  - También se anotó el plan de desplegar un endpoint LLM local en un entorno Oracle Cloud de 24 GB VRAM para automatizar flujos de trabajo y revisiones de PR en GitHub.
  - Debido a la pérdida de la cuenta de Oracle Cloud y a la complejidad de la configuración de RunPod, se pospuso la automatización de revisiones de PR basadas en LLM para más adelante.
- Las tareas restantes para hoy se centraron en convertir aproximadamente 1 500 archivos Markdown de la documentación oficial a JSONL y cargarlos en la DB local
  - La conversión de un archivo lleva más tiempo de lo esperado, por lo que no está claro si se podrán completar los 1 500 hoy.
  - Según los registros, en aproximadamente 1 hora 9 min se procesaron 39 archivos `done` + 4 `deferred`, totalizando 43 archivos.
  - La velocidad media es de ~1,6 min por archivo; para los 1 570 archivos totales se estima que se requerirán alrededor de 42 horas.
- Se planificó la validación que se realizará mañana y pasado mañana, ya que es probable que no haya tiempo disponible
  - Se inyectará el JSONL ya generado en PostgreSQL local y se verificará que sea consultable.
  - Según el flujo descrito en [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/es/roadmaps/2026-06-21-initial-rag-classifier-architecture.md), se probará en un script Python el proceso: código fuente → AST Parser → Retriever → evidence JSONL → llamada a la API de Qwen 3.6, en una escala reducida.
  - Se revisará periódicamente cómo Qwen 3.6 responde basándose en la evidencia proporcionada por el Retriever.

### 21 de junio de 2026

- Sentí la necesidad de reescribir toda la arquitectura del agente Godot LLM/RAG/SWE  
  - Hasta ahora, los trabajos parciales y los entregables surgieron primero, lo que hizo que el marco general se tambaleara  
  - Decidí que primero debemos organizar toda la arquitectura de una vez, y luego diseñar por separado la arquitectura detallada de cada paso  
  - Planeo dividir el flujo que va desde la recopilación de datos, análisis de la documentación oficial, chunking, RAG, etiquetado, SFT/DPO, hasta el agente SWE en etapas separadas y volver a estructurarlo  
- Documenté el esquema y la arquitectura del clasificador RAG de la documentación oficial de Godot como documento principal del roadmap  
  - Definí los criterios para convertir los archivos Markdown originales en `outputs/godot_docs_full/pages` a JSONL  
  - Documenté el borrador de las tablas PostgreSQL `docs_chunks`, `api_mapping`, `label_prototypes` y la estrategia de índices  
  - Registré la separación de responsabilidades y el orden de inyección del AST Parser, Retriever, Validator y Qwen 3.6  
  - Roadmap: [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/es/roadmaps/2026-06-21-initial-rag-classifier-architecture.md)  
- Registré como retrospectiva la conversación con Qwen sobre la dirección para implementar un convertidor Markdown → JSONL  
  - Más allá de un simple convertidor CLI, concluí que se necesita carga web, ingreso de clave API, verificación de diff de la conversión, validación de esquema y enrutamiento a múltiples tablas  
  - Señalé que un archivo Markdown puede mapearse simultáneamente a `docs_chunks`, `api_mapping` y `label_prototypes`  
  - Retrospectiva: [docs/retrospectives/2026-06-21.md](docs/es/retrospectives/2026-06-21.md)

### 20 de junio de 2026

- Decidimos pensar en criterios de defensa para evitar la recolección de datos maliciosos durante el proceso de recopilación  
  - Como el código o la documentación generados por IA pueden contener transformaciones de código ASCII, caracteres Unicode confusos, caracteres de control invisibles o cadenas ofuscadas, debemos considerar cómo detectarlos y normalizarlos en la fase de recolección  
  - Concluí que es más importante establecer primero criterios para filtrar datos maliciosos/contaminados/ofuscados que simplemente acumular muchos datos de GitHub  
- Por problemas de condición, el trabajo podría retrasarse un poco durante un tiempo

### 18 de junio de 2026

- Ayer bebí alrededor de 1 litro de café en una cafetería y hoy me sentí muy mal, lo que me impidió programar adecuadamente  
- Eliminé todos los entregables de chunking/post‑procesamiento de Godot RAG creados el 17 de junio de la línea base  
  - Borré `docs_chunks.jsonl` v1, `docs_chunks_v2.jsonl` v2 y los entregables de catálogo/índice/mapeo v3/v3.1  
  - También eliminé los scripts preliminares de chunking/post‑procesamiento/validación y el borrador inicial del chat/index de RAG  
  - Dejé `work/godot_rag/` vacío por ahora, para no usar los entregables incorrectos como referencia  
- Registré la razón de la limpieza como retrospectiva  
  - Determiné que el problema fue haber comenzado el chunking antes de analizar suficientemente la estructura de la documentación oficial  
  - El objetivo de basarse en toda la documentación oficial de Godot se contaminó porque el LLM tomó arbitrariamente un “API central MVP” y siguió una dirección de codificación dura/over‑engineering  
  - Señalé que, sin mi instrucción, ChatGPT/Codex redujo el alcance de forma arbitraria o asumió que había una respuesta antes de que el paso terminara, generando entregables posteriores de manera indebida  
  - Concluí que cuando se mezclan los productos del LLM, candidatos regex, referencias de la documentación oficial y reglas aprobadas por el usuario, no pueden usarse como criterio para el etiquetador o el clasificador RAG  
- Volví a registrar los puntos débiles de la arquitectura actual  
  - La capa de análisis estático es débil  
  - No hay validación basada en AST/parsers de GDScript  
  - El grafo de dependencias del proyecto Godot es insuficiente  
  - La validación de ejecución/sintaxis es limitada  
  - La taxonomía de etiquetas sigue siendo gruesa  
  - La distinción del provenance entre los productos del LLM y las respuestas verificadas es pobre  
  - El diseño para prevenir fugas y eliminar duplicados es deficiente  
- Reorienté la siguiente dirección de trabajo al análisis de los originales de `godot_docs_full`  
  - En lugar de volver a crear RAG o catálogos de inmediato, analizaremos primero `outputs/godot_docs_full/pages` directamente  
  - Necesitamos verificar qué estructura Markdown tienen los documentos de referencia de clases, migración y tutoriales  
  - Según la estructura de la documentación oficial de Godot, debemos rediseñar qué unidad de chunk (por página, por sección o por miembro de API) utilizaremos  
  - Concluí que antes del chunking debemos definir primero los criterios del informe de validación  
- Retrospectiva de desarrollo: [docs/retrospectives/2026-06-18-godot-rag-reset.md](docs/es/retrospectives/2026-06-18-godot-rag-reset.md)

### 17 de junio de 2026

- Reorganizamos la dirección del modelo de codificación de Godot 4 desde el aprendizaje de preguntas‑respuestas simple a la perspectiva de aprendizaje de trayectorias de agentes SWE.
  - Se determinó que con solo preguntas‑respuestas pequeñas es difícil atender solicitudes a nivel de proyecto como “crea un mapa”.
  - Un agente de codificación real necesita una trayectoria que incluya exploración del repositorio, selección de archivos relevantes, modificación de código, pruebas/validación y generación de parches.
  - Registramos palabras clave como `Long-context repository-level software engineering agent training` y `SWE-agent trajectory training`.
  - Como casos de referencia listamos trayectorias de agentes SWE, SWE‑smith, SWE‑Gym, CoderForge‑Preview, ACC, RepoBench/CrossCodeEval/RepoCoder, aiXcoder CoLT, godot‑dodo, wallstoneai dataset.
- Documentamos todo el roadmap de desarrollo del LLM de Godot en imágenes y texto.
  - El flujo completo se estructuró como `datos → chatbot RAG de primera fase → SFT → DPO → Agente SWE`.
  - Desde la fase 0 de preparación hasta la fase 6 de mejora continua, dividimos la recolección/estructuración de datos, el chatbot RAG de primera fase, el etiquetado de datos, el entrenamiento del modelo, el desarrollo del agente SWE y la operación/re‑entrenamiento.
  - El punto clave es crear primero un chatbot RAG de primera fase como experto en la documentación de Godot, usarlo para etiquetar y procesar datos de GitHub, y luego ampliar hacia el entrenamiento del modelo y el agente SWE.
- Añadimos una nota sobre la estructura de generación de datos basada en el evaluador RAG de Godot.
  - En lugar de delegar la decisión final de la etiqueta al LLM, la etiqueta y su verificación son determinadas por el pipeline del sistema.
  - El LLM solo asume roles de asistencia generativa, como código corregido, explicaciones, preguntas/respuestas SFT, respuestas negativas DPO y borradores de parches.
  - Registramos el flujo que parte de la base de datos de mapeo de API, la base de datos vectorial de la documentación oficial y la base de datos de prototipos de etiquetas, pasando por extracción de símbolos, búsqueda, puntuación de etiquetas y ensamblado/validación de JSONL.
  - Clasificamos los conjuntos de datos objetivo en ocho categorías: clasificación de versiones, mapeo de API, corrección de migraciones, instrucción SFT, preferencia DPO, explorador de repositorios, generación de parches y verificación de metadatos.
- Documentamos por separado el flujo MVP que conecta el evaluador RAG de Godot con el modelo de codificación Qwen 3.6.
  - Desde la preparación del documento original `godot_docs_full.zip` hasta el chunking inicial con `chunk_docs.py`, el post‑procesamiento exclusivo de Godot y la construcción de la infraestructura de búsqueda local.
  - Combinamos Vector DB, índice de palabras clave, reranker, base de datos de mapeo de API y base de datos de prototipos de etiquetas para que el sistema decida las etiquetas.
  - Después de estructurar los datos de GitHub, ejecutamos el evaluador RAG y separamos el rol del LLM a asistencia generativa (código corregido, explicaciones, muestras de QA, etc.).
  - En la primera fase SFT con Qwen 3.6, el objetivo es priorizar Godot 4, generar salida básica de GDScript y rechazar la API de Godot 3; luego se continúa con DPO y expansión hacia SWE.
- Solucionamos el problema de reflejo del “grass” de GitHub ajustando la configuración de autor/email de Git.
  - Cambiamos la configuración global a `yyeongjin <appsky1888@gmail.com>`.
  - Detectamos que los correos de autor/committer en el historial `main` estaban mezclados entre el correo local, correos de Naver y los noreply de GitHub.
  - Uniformamos autor y committer del historial `main` a `yyeongjin <appsky1888@gmail.com>` y lo empujamos al remoto.
  - El estado previo a la reescritura se guardó en la rama de respaldo local `backup/before-author-email-rewrite-2026-06-17`.
- Documentos registrados
  - Nota de investigación: [docs/research-notes/2026-06-17-swe-agent-trajectory-keywords.md](docs/es/research-notes/2026-06-17-swe-agent-trajectory-keywords.md)
  - Nota de investigación: [docs/research-notes/2026-06-17-godot-rag-labeler-data-generation.md](docs/es/research-notes/2026-06-17-godot-rag-labeler-data-generation.md)
  - Nota de investigación: [docs/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md](docs/es/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md)
  - Roadmap: [docs/roadmaps/2026-06-17-godot-llm-roadmap.md](docs/es/roadmaps/2026-06-17-godot-llm-roadmap.md)
  - Retrospectiva de desarrollo: [docs/retrospectives/2026-06-17-godot-rag-judge.md](docs/es/retrospectives/2026-06-17-godot-rag-judge.md)

### 14 de junio de 2026

- En el autobús hacia Seúl, volví a organizar mis dudas sobre el conjunto de datos/pipeline RAG de Godot 4.
  - Antes pensaba en rastrear la documentación oficial de Godot, convertir proyectos de GitHub a formatos `md` y `jsonl`, y usar un chatbot RAG para determinar si se trata de Godot 3 o 4.
  - Sin embargo, surgió la duda de si el modelo podría aceptar todo el contexto del proyecto completo junto con los fragmentos de documentación oficial encontrados en una sola entrada.
- Reflexioné sobre los límites del contexto de entrada al crear un chatbot RAG.
  - Un proyecto de GitHub incluye README, estructura de directorios, varios archivos `.gd`, archivos de escena y rutas de recursos.
  - Si a eso se añaden los fragmentos de documentación oficial recuperados por RAG, el tamaño de la entrada crece, por lo que es más importante diseñar qué archivos y fragmentos seleccionar que simplemente acumular documentos.
- Planteé preguntas sobre la forma del conjunto de datos de preguntas/respuestas.
  - Una solicitud como “crea un mapa” no siempre se resuelve con una única pieza de código.
  - En la práctica, se requieren varios pasos de razonamiento: entender la estructura del proyecto, identificar los assets a usar, analizar el estilo de código existente, revisar la sintaxis de Godot 4 y decidir qué archivos modificar.
  - Por ello, me cuestioné si basta con incluir solo el código final en el conjunto de datos de instrucciones o si también debemos registrar los procesos de exploración y decisión.
- Consideré la posibilidad de que el peso de Python vuelva a dominar durante el procesamiento por chunks.
  - Incluso si se pide “haz un mapa con Godot 4”, el modelo podría volver a favorecer pesos pre‑entrenados centrados en Python al leer el proyecto y la documentación por chunks.
  - Sentí la necesidad de inyectar fuertemente el contexto de Godot 4 al inicio del prompt y filtrar con mayor rigor en la fase de pre‑procesamiento para evitar que se mezclen código de Godot 3 o respuestas al estilo Python.
- Resumen del día
  - RAG o el rastreo por sí solos no son la solución; lo esencial es diseñar qué contexto leerá el modelo y cómo tomará decisiones.
  - Dividiremos el contexto del proyecto por archivo/rol/dependencia y, en los datos de instrucción, incluiremos no solo la respuesta final sino también, cuando sea necesario, el flujo de exploración y juicio.
  - Será necesario reforzar el diseño del prompt, etiquetas, filtrado y criterios de datos preferidos para que el contexto de Godot 4 no se diluya durante el razonamiento.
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
  - Analicé, mediante Gemini, cómo se construyó ese dataset
  - La clave consistía en combinar, a nivel de repositorio de GitHub, el [README.md](README.md), los archivos `.gd` y la estructura del proyecto en un solo texto, y usar el archivo de configuración `project.godot` y las diferencias de sintaxis de GDScript para clasificar entre Godot 3 y 4
  - En particular, al aprovechar pistas versionadas como `config_version`, `config/features`, `onready var`, `@onready`, `KinematicBody`, `CharacterBody3D`, se obtuvo la visión de que incluso lenguajes poco comunes sin archivos de dependencias basados en JSON pueden filtrarse por versión
- Para comprender el flujo de fine‑tuning, revisé un video de fine‑tuning centrado en el lenguaje de programación clásico OPL
  - Referencia: https://www.youtube.com/watch?v=5wGD92ktQL4
  - Sin embargo, sentí que recopilar el dataset y convertirlo en un formato entrenable son problemas distintos
- Pregunté al coach de SSAFY sobre cómo recopilar eficazmente datos de lenguajes poco comunes de una versión específica
  - Me respondieron que el dataset de Godot que había consultado se asemeja más a un dataset de código bruto que a un dataset Q&A para entrenamiento de asistentes
  - Concluí que, para crear un producto tipo chatbot, es mejor generar pares pregunta/respuesta con un LLM y transformarlos en un dataset de instrucciones, en lugar de usar los datos crudos tal cual
  - Sin este paso, un modelo probablemente respondería a solicitudes como “diseña un mapa” con respuestas centradas en Python, que ha sido mucho más entrenado
- Evalué como candidato de dataset de instrucciones [`ise-uiuc/Magicoder-Evol-Instruct-110K`](https://huggingface.co/datasets/ise-uiuc/Magicoder-Evol-Instruct-110K)
  - La mayor parte está escrita en Python, por lo que no sería adecuada para usar directamente como dataset de entrenamiento exclusivo de Godot 4
  - Me pregunté “¿Podría hacer que el modelo responda sobre Godot sin mencionarlo explícitamente?”, pero concluí que, dado el peso del modelo en Python, proporcionar claramente el contexto `Godot` en la pregunta aumenta la probabilidad de obtener la respuesta correcta
- Consulté a un senior de la universidad sobre RAG y estrategias de prompting
  - Me aconsejaron que, en lugar de inyectar todos los datos al modelo, sería más realista crear una estructura de búsqueda vectorial basada en documentos Markdown y guiar al modelo a buscar la información necesaria
  - Dado el alto costo y tiempo de re‑indexar documentos extensos, consideraron que, en esta etapa, una arquitectura basada en búsqueda/prompting es más adecuada que el entrenamiento directo
- Diseñé la arquitectura inicial para un modelo de codificación especializado en Godot
  - Inicialmente pensé en una cadena simple: `recopilación de dataset → generación de dataset Q&A → entrenamiento del modelo`
  - Pero surgió el problema de que, para filtrar y generar datos correctos, era necesario comprender bien los cambios de Godot 3 a 4
  - Decidí replantear la arquitectura para evitar mezclar código de Godot 3, código Python y APIs obsoletas en los datos de respuesta
- Propuse una arquitectura que coloca un chatbot RAG basado en la documentación oficial al frente para la clasificación y conversión de versiones Godot 3/4
  - La idea es rastrear la documentación oficial de migración y la de Godot 4, crear un chatbot RAG y usarlo para determinar si los datos recopilados pertenecen a Godot 3 o 4
  - Luego, solo los datos identificados como Godot 4 se procesarían para crear el dataset de instrucciones
- Obtuve insights adicionales de ChatGPT sobre direcciones de entrenamiento SFT/DPO
  - En SFT se pueden crear tareas como clasificación Godot 3/4, conversión Godot 3 → 4, generación de código Godot 4, corrección de errores Godot 4 y rechazo/corrección de API Godot 3
  - En DPO/Preference se puede estructurar datos de preferencia con `respuesta mala = respuesta que incluye código Godot 3`, `respuesta buena = respuesta con código puro de Godot 4`
- Utilicé [`unclecode/crawl4ai`](https://github.com/unclecode/crawl4ai) para rastrear la documentación oficial de Godot
  - Documento inicial: https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.html
  - Rastreé y documenté cerca de 1 500 páginas, incluyendo la documentación oficial de Godot 4, la guía de migración de Godot 3 → 4, la referencia de clases de Godot 4 y los tutoriales
  - Aunque parecía mucho, representaba solo alrededor del 3 % del contexto total del modelo
- Pedí consejo adicional a un senior sobre cuellos de botella de I/O de disco en el pipeline de almacenamiento y entrenamiento
  - Me recomendaron que, en lugar de hacer fine‑tuning en tiempo real, sea mejor procesar la adquisición y pre/post‑procesamiento de datos lo más cerca posible del tiempo real, y ejecutar el entrenamiento de forma batch
  - Decidimos considerar un procesamiento batch basado en métricas, activado cuando el dataset supera cierto umbral, para ejecutar RL o fine‑tuning
  - Como el costo de re‑indexado es estructuralmente difícil de eliminar, concluí que la estabilidad del pipeline de adquisición y procesamiento de datos es más crítica que la latencia del entrenamiento
- Dirección general actual
  - Rastrear la documentación oficial para construir una base de conocimiento RAG basada en Godot 4
  - Recopilar proyectos Godot de GitHub y combinar, por repositorio, README, estructura del proyecto y archivos GDScript
  - Filtrado inicial usando la configuración `project.godot` y diferencias de sintaxis entre Godot 3/4
  - Utilizar el chatbot RAG para determinar si es Godot 3/4, si usa APIs antiguas y la idoneidad para Godot 4
  - Generar datos de instrucción/respuesta a partir de los datos refinados para Godot 4
  - Entrenar el modelo de codificación Godot 4 con datos SFT y DPO/Preference
- Retrospectiva
  - Durante los últimos 10 días, el deseo de dejar solo resultados terminados me impidió registrar el proceso
  - Sin embargo, los experimentos fallidos, los obstáculos y los cambios de juicio intermedios son los registros que realmente guían la siguiente dirección
  - En adelante, en lugar de buscar la perfección, me comprometo a documentar continuamente los intentos y decisiones para seguir mejorando
- Retrospectiva de desarrollo: [docs/retrospectives/2026-06-12.md](docs/es/retrospectives/2026-06-12.md)

### 2 de junio de 2026

- Decidimos probar de nuevo el modelo asistente de trabajo de Godot [`bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit`](https://huggingface.co/bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit)
  - Sin embargo, dado que este modelo tiene poca capacidad de interpretación de imágenes, se organizará de modo que Codex asuma el papel de asistente que verifica y interpreta directamente las imágenes de los assets
  - Codex guardará en [assets/ASSET_LABELS.md](assets/ASSET_LABELS.md) la ruta del asset, su tamaño en píxeles, uso, duplicación y advertencias, todo en inglés
  - Se planea que Qwen, al seleccionar assets durante la codificación en Godot, consulte la descripción documentada del asset en lugar de abrir directamente el PNG
- Desde Qwen, investigamos candidatos de Reddit MCP mediante `web-search-mcp` y añadimos [`karanb192/reddit-mcp-buddy`](https://github.com/karanb192/reddit-mcp-buddy)
  - Se experimentará conectar el flujo de búsqueda/investigación de Reddit como MCP para encontrar más fácilmente casos de la comunidad o material de solución de problemas relacionados con Godot
- Revisamos el proyecto de referencia [`noonghunna/club-3090`](https://github.com/noonghunna/club-3090) para ejecutar el modelo localmente con facilidad
  - Se evaluará si puede servir de guía para simplificar la configuración de ejecución del modelo en entornos GPU/servidor locales
- Como candidato para experimentos de fine‑tuning/entrenamiento, revisamos [`hiyouga/LLaMA-Factory`](https://github.com/hiyouga/LLaMA-Factory)
  - En el futuro, si se acumulan patrones de trabajo o casos de falla en Godot que requieran adaptación o ajuste del modelo, se probará esta herramienta
- `qwen2.5-coder` mostró respuestas diferentes según se ejecutara con vLLM o llama.cpp
  - En llama.cpp, la llamada a herramientas de Qwen Code no se conectó correctamente, produciendo texto como `<function=glob>`
  - En vLLM la posibilidad de llamadas a herramientas es mayor, pero en los experimentos actuales ninguno condujo a una corrección de código estable
  - La combinación actual de modelo/servicio carece de la capacidad de comprender y reparar el contexto completo del proyecto; sin embargo, se decidió no abandonarla y considerarla un desafío de fine‑tuning y alineación del entorno para convertirla en una herramienta de codificación
  - El objetivo es transformar a Qwen de una herramienta asistente limitada a un agente de codificación que pueda realizar correcciones reales de código
- Investigaremos más a fondo AlphaEvolve, mencionado por el coach, y decidiremos si incorporarlo al flujo de experimentación/optimización del proyecto
- Reflexión de desarrollo: [docs/retrospectives/2026-06-02.md](docs/es/retrospectives/2026-06-02.md)

### 1 de junio de 2026

- Ejecutamos el proyecto Godot y verificamos el resultado de la generación del mapa
  - El trabajo práctico de hoy se centró en lanzar Godot y observar el estado del mapa
  - El modelo no pudo interpretar de forma fiable las imágenes y resultados en pantalla, dificultando la evaluación de mejoras al mapa
- Personalizamos el MCP de investigación web en un repositorio privado
  - Ajustamos `web-search-mcp` para que coincida con el flujo de búsqueda y la salida deseada
  - En herramientas distintas a Qwen Code, la usabilidad del MCP de búsqueda web resultó menos satisfactoria de lo esperado, generando frustración
- Pruebas comparativas entre Qwen Code, Codex y OpenCode
  - Qwen Code tiende a repetir respuestas y a reintentar planes con frecuencia
  - Codex y OpenCode mostraron limitaciones al comprender el contexto de Godot y al interpretar imágenes
  - Algunas herramientas fallan al elaborar un plan y, como sub‑agentes de investigación, consultan el sistema de archivos de forma incoherente
- Experimentos con modelo especializado para Godot
  - Probamos el modelo `bekoozkan/godot-gemma-4-e4b-it-GGUF` de Hugging Face en RunPod
  - Referencia: https://huggingface.co/bekoozkan/godot-gemma-4-e4b-it-GGUF
  - Varios modelos tienden a sugerir patrones de código de versiones anteriores de Godot, por lo que se probó un modelo especializado
  - Sin embargo, este modelo especializado tiene pocos parámetros y comprensión de contexto limitada, por lo que no resultó tan estable como se esperaba
- Reflexión sobre el uso de herramientas de IA
  - Qwen Code parece que, sin una afinación cuidadosa, cualquier modelo seguirá presentando problemas de repetición que son difíciles de corregir
  - El trabajo en Godot es difícil de considerar completado sin verificación en pantalla del resultado real
  - Dejé la impresión de que este campo no encaja bien conmigo
  - Decidí que a partir de mañana recopilaré los patrones de trabajo de Godot que necesito y probaré fine‑tuning
- Reflexión de desarrollo: [docs/retrospectives/2026-06-01.md](docs/es/retrospectives/2026-06-01.md)
- Actas de la reunión: [docs/meetings/2026-06-01.md](docs/es/meetings/2026-06-01.md)

</details>

<details>
<summary>mayo de 2026</summary>

### 29 de mayo de 2026

- Organización del entorno de automatización de Qwen Code
  - Sincronizamos el flujo de trabajo `.github` y la ruta de configuración `.qwen` del `qwen-code` original en la rama `test/ci-verify`
  - Como el directorio `.qwen` está ignorado, lo incluimos obligatoriamente con `git add -f .qwen`
  - Verificamos la configuración de GitHub Actions para revisión de PRs de Qwen, triage de issues y bot de seguimiento
  - Ajustamos el guardia de repositorio exclusivo `QwenLM/qwen-code` en el workflow de automatización de Qwen según el repositorio actual
- Resumen de la integración de la API de Qwen en RunPod auto‑alojado
  - Según los Secrets de GitHub Actions, se requieren `OPENAI_API_KEY`, `OPENAI_BASE_URL`, `OPENAI_MODEL`
  - `QWEN_CODE_BOT_TOKEN` y `CI_BOT_PAT` son para GitHub PAT, no claves de API del modelo
- Limpieza de CI
  - Eliminamos el flujo de trabajo de SDK Python y pruebas E2E que asumen la estructura original de Qwen Code
  - Nuestro proyecto no contiene `packages/sdk-python`, `npm run build`, `npm run bundle` ni `test:e2e`, por lo que mantener el CI original provocaría fallos
  - Simplificamos `Idea World CI` a `npm ci` + `npm run lint` adaptado al repositorio actual
  - En PR #3, tras pasar la última verificación de lint y ejecutar manualmente la revisión de PR de Qwen, se completó el squash merge
- Investigación del MCP de búsqueda web
  - Revisamos `web-search-mcp`, que ofrece búsquedas en `bing`, `brave` y `duckduckgo`
  - Referencia: https://github.com/mrkrsl/web-search-mcp
  - Planeamos bifurcarlo más adelante para personalizar el formato de resultados y alinearlo con el flujo de Qwen Code
- Problemas detectados al usar el modelo Qwen 3.6
  - Interpretamos erróneamente la necesidad de sincronizar el flujo de trabajo `.github` copiando algunos archivos de `.qwen`
  - Confirmamos que cuanto más simple sea la sincronización de directorios, más importante es validar primero las diferencias entre origen y destino
  - La capacidad de buscar resultados en la web mejoró, pero aún se necesita verificación adicional para interpretar esos resultados dentro del contexto de trabajo de código
- Después de las 2 p.m., una interrupción de internet desconectó el servidor Qwen en RunPod, deteniendo la validación automática adicional
- Reflexión de desarrollo: [docs/retrospectives/2026-05-29.md](docs/es/retrospectives/2026-05-29.md)

### 28 de mayo de 2026

- Creación del proyecto
- Organización del concepto del juego de agricultura
- Recolección y descarga de assets del juego (132 PNG)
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
