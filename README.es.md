<!-- multilingual-docs: source=README.md lang=es hash=922eb1c9f8975c4bd3e384d0199da658054730beedb01acd172bfccd8c55a592 -->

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

### 10 de julio de 2026

- Con el Convertidor de Markdown a JSONL se avanzó la recolección de documentos oficiales JSONL de 1180 a 1230.
- Se confirmó que la canalización de traducción multilingüe se retrasa más de lo esperado y que la estabilización puede tardar bastante.
- Se probó la canalización de sincronización de documentos multilingües en un repositorio privado y, durante ese proceso, se establecieron los siguientes criterios.

Criterios de estructura de documentos:
- Se toma el documento en coreano como documento base.
- Los documentos multilingües se ubican en la forma `docs/<lang>/...`.
- Las rutas que antes estaban directamente bajo `docs/` se consideran documentos base en coreano y se trasladan a `docs/ko/...`.
- Los códigos de idioma deben ser estándares como `ja`, `zh`, `pt-BR`, no códigos arbitrarios como `jp` o `ch`.
- El `README.md` raíz se mantiene como documento raíz.
- Las traducciones del README también se tratan como raíz.
- Se evita que la modificación del `README.md` se propague incorrectamente a archivos dentro de `docs/`.
- Se impide que carpetas de idioma ya existentes como `docs/en`, `docs/ja` se aniden como `docs/ko/en`.
- En pruebas con archivos comprimidos, solo se extraen y reflejan `README` y `docs`.

Criterios de enlaces y rutas:
- Los enlaces internos del README y de `docs` se cambian según el idioma de destino. Por ejemplo, el enlace `docs/ko/...` del README en coreano se convierte a `docs/en/...` en el README en inglés.
- Las rutas relativas entre documentos internos de `docs` también se ajustan al idioma de destino.
- Se asegura que rutas de imágenes, enlaces a subdirectorios y rutas relativas no se rompan durante la traducción/sincronización.
- Los enlaces de idioma del README deben presentarse de forma que el usuario perciba que está navegando o cambiando al documento en ese idioma.

Criterios de sincronización automática:
- Cuando se agrega un archivo en `docs/ko`, se crea el archivo correspondiente en los demás idiomas.
- Cuando se elimina un archivo en `docs/ko`, se elimina el archivo correspondiente en los demás idiomas.
- Cuando se modifica un archivo específico en `docs/ko`, solo los archivos correspondientes en los demás idiomas se marcan para regeneración.
- No se traduce todo desde cero cada vez.
- Los idiomas/archivos que ya se tradujeron con éxito no se vuelven a traducir.
- Si ocurre un error, no se eliminan los resultados exitosos.
- Solo se elimina el archivo fallido y, en la siguiente ejecución, se vuelve a generar ese archivo.
- Se omiten las carpetas de idioma que ya tienen un archivo de versión que indica que están correctas.
- Los archivos de versión deben ser simples, como `v1` o un número, en lugar de JSON/ hashes complejos.

Criterios de procesamiento de traducción:
- Las traducciones se prueban con la API real.
- No se usan simulaciones de éxito.
- Se determina el tamaño de los fragmentos (chunks) según los límites oficiales de contexto/salida del modelo.
- Se prioriza truncar la salida de traducción para que no supere `max_tokens` más que el contexto de entrada.
- Se verifica cada fragmento inmediatamente después de traducirlo.
- Las áreas que fallan en la verificación inmediata se colocan en una cola.
- Solo los fragmentos fallidos en la cola se vuelven a dividir con mayor profundidad y se re‑traducen/re‑verifican.
- Se evita una arquitectura que solo verifica una vez al final después de combinar todos los fragmentos.

Criterios de verificación:
- Comprobar que el coreano no quede intacto en el resultado traducido.
- Verificar que no haya espacios en blanco perdidos.
- Asegurarse de que la estructura Markdown se conserve.
- Confirmar que los fences de código, enlaces, imágenes y encabezados se mantengan.
- No juzgar solo por longitud en idiomas que tienden a acortarse, como el chino.
- Leer el producto final para asegurarse de que no haya partes extrañas comparado con el original.

Criterios de registro de fallos:
- Diferenciar causas de fallos como `HTTP 429`, `504`, `RemoteDisconnected`, `finish_reason=length`, respuestas vacías, etc.
- Registrar encabezados de respuesta, cuerpo, tiempo de respuesta, nombre del modelo, tamaño de entrada y uso de tokens.
- Evitar que un solo fallo detenga toda la canalización o elimine los resultados.
- Si los fallos se repiten, analizar primero la causa.

Criterios de uso de la API de NVIDIA:
- La canalización de traducción se prueba con la API de NVIDIA.
- `gpt-oss-120b` permite contexto de entrada de hasta 128 k, pero la política de NVIDIA limita la salida a alrededor de 4096 tokens.
- Aunque se pueda ingresar mucho texto, la salida puede truncarse; por eso el criterio de fragmento se basa en el límite de salida de 4096 tokens.
- Se intentan hasta 40 llamadas por minuto; si ocurre un error, se aplican políticas de espera/reintento.

Criterios de codificación rígida:
- Se usan reglas estructurales como `docs/<lang>`, marcadores, expresiones regulares de enlaces y análisis de fences de código.
- No se cambian ni eliminan palabras arbitrariamente.
- No se elimina `example.com` arbitrariamente.
- No se registra cada archivo de documento individualmente mediante su ruta.
- No se sustituyen forzadamente expresiones o palabras específicas.

Criterios operacionales:
- Se revisan tanto GitHub Actions como el runner auto‑alojado en Mac.
- En Mac, el flujo incluye commit/push automático al finalizar.
- Se permite ver el progreso como en GitHub Actions.
- Los logs deben indicar qué idioma/archivo/fragmento está en proceso.
- Se registran claramente el nombre de la rama, URL de ejecución, causa del fallo y progreso actual.

Separado de la traducción, recientemente encontré un documento interesante.

- Se revisó [Pollinations APIDOCS.md](https://github.com/pollinations/pollinations/blob/master/APIDOCS.md#text-generation-api)
- Con `curl` se puede obtener una respuesta de texto sin necesidad de una clave API, y también parece posible generar imágenes.
- Me pregunto si podríamos experimentar fácilmente sin crear una clave API ni preocuparnos por facturación.
- Primero jugué con esto y, después de usarlo un poco más, pienso publicarlo más adelante.

- Se reorganizó la estructura de ranuras JSONL de separación de versiones del **Qwen Validation Debugger**:
  - `docs_chunks` sirve como evidencia de explicación de código, por lo que se mantienen ranuras separadas para código Godot 3 y Godot 4, con o sin relación.
  - En lugar de crear JSONL separados para `api_mapping` y `label_prototypes` de Godot 3 y Godot 4, se combinan ambos códigos en un solo JSONL que sirve como evidencia de conversión `3 -> 4`.
  - El valor esperado de validación para el JSONL de conversión `3 -> 4` es `Sí` para código Godot 3 y `No` para código Godot 4.
  - El valor esperado de validación para el JSONL de conversión sin relación es `No` tanto para código Godot 3 como para Godot 4.
- Retrospectiva: [docs/retrospectives/2026-07-10.md](docs/es/retrospectives/2026-07-10.md)

### 8 de julio de 2026

- Con el Convertidor de Markdown a JSONL convertí la cantidad de documentos oficiales JSONL de 1074 a 1180.
- En la madrugada trabajé con un compañero de SSAFY y hablamos de filosofía de IA, astronomía y varias hipótesis; sentí que mi pensamiento se expandió bastante.
- Conversé con el compañero de SSAFY sobre el tema “¿No será la IA igual que los humanos?” y reflexioné comparando el aprendizaje de IA y el aprendizaje humano.
  - Pensé que el proceso en que un bebé aprende el mundo mediante visión, audición, olfato, etc., se parece al SFT, y que la corrección de los padres cuando el bebé repite la misma frase podría verse como DPO.
  - Imaginé que, si se crea una simulación de IA, podría incluir IA infantil, IA entrenada, eventos de descendencia/extinción/nacimiento, y también eventos naturales como la formación de la Tierra, evolución, meteoritos y terremotos.
  - Si todas las IA tuvieran la misma filosofía y reglas de seguridad, podrían converger a un promedio o colapsar; por eso creo que se necesita un ecosistema de IA con filosofías y capacidades diferentes.
  - La disminución de la memoria o la demencia en la vejez se puede comparar con las alucinaciones de la IA, y la escritura de diarios/lectura/comprensión de contexto se siente como un aprendizaje continuo y corrección de memoria también para los humanos.
- Revisé brevemente los materiales de referencia que compartió el compañero de SSAFY:
  - [Docusaurus Playground](https://docusaurus.io/docs/playground): página para probar el sitio de documentación de Docusaurus directamente en el navegador.
  - Artículo de DesignCompass sobre Meta Astryx: artículo sobre el sistema de diseño basado en React + StyleX publicado por Meta. Me llamó la atención que es un sistema de diseño pensado para que los agentes de codificación de IA lo comprendan y lo usen fácilmente.
- A medida que el README crece, consideré que la revisión de PR de Qwen podría no captar el contexto real del código porque está ocupada leyendo el cuerpo del README.
- Cambié el flujo de trabajo de revisión de PR de Qwen para excluir `README.md` de la entrada de revisión.
- Registré del número 23 al 32 con `Qwen Validation Debugger`.
- Retrospectiva: [docs/retrospectives/2026-07-08.md](docs/es/retrospectives/2026-07-08.md)

### 7 de julio de 2026

- Mientras traducía ayer, se me ocurrió una idea: ¿qué tal si publico mis retrospectivas, registros de fallos y procesos de pensamiento en Vercel como sitios en 9 idiomas?
- Por ahora solo lo dejo como una nota de idea; consideraré su implementación después de introducir el programa de traducción.
- Con el Convertidor de Markdown a JSONL convertí la cantidad de documentos oficiales JSONL de 1040 a 1074.
- Continué con `Qwen Validation Debugger` solo hasta el número 23 después del 22.
- Retrospectiva: [docs/retrospectives/2026-07-07.md](docs/es/retrospectives/2026-07-07.md)

### 6 de julio de 2026

- Decidimos crear un modelo de Godot y, basándonos en él, desarrollar juegos; por eso anotaremos las palabras clave diarias en [docs/story/README.md](docs/es/story/README.md).
- Con el Convertidor de Markdown a JSONL convertí la cantidad de documentos oficiales JSONL de 950 a 1040.
- Con `Qwen Validation Debugger` registré del número 11 al 22 después del 10 original.
- Intentamos ejecutar el sistema de traducción mediante un flujo de trabajo de GitHub, pero por límites de cuota y tiempos de procesamiento extensos lo cambiamos a ejecución local en MacBook. Sin embargo, a veces aparecen respuestas vacías al traducir por fragmentos, así que la implementación se ha retrasado temporalmente.
- Retrospectiva: [docs/retrospectives/2026-07-06.md](docs/es/retrospectives/2026-07-06.md)

### 5 de julio de 2026

- Después de aplicar una licencia estricta el 4 de julio, no pude dormir bien y me sentí incómodo, así que ordené mis pensamientos.
- Creé `idea_world` como un repositorio de hobby, pero me pareció que la advertencia fuerte no encajaba con la naturaleza del repositorio.
- Aproveché la ocasión para reflexionar y escribir una retrospectiva.
- Con el Convertidor de Markdown a JSONL convertí la cantidad de documentos oficiales JSONL de 850 a 950.
- La mayoría de los modelos de endpoint gratuito de NVIDIA tienen un límite de `max_tokens` alrededor de 4096, lo que descubrí al probar la tubería de traducción.
- Retrospectiva: [docs/retrospectives/2026-07-05.md](docs/es/retrospectives/2026-07-05.md)

### 4 de julio de 2026

- Tengo un fuerte apego a mi trabajo, así que generé un archivo de licencia para proteger el código/documentación/datos del repositorio.
- La licencia raíz se aplica a mi obra original, y la documentación de Godot y los assets externos siguen sus licencias originales; añadí una notificación separada en [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
- En ese momento temía que mi trabajo fuera reempaquetado bajo otro nombre, pero el 5 de julio decidí suavizar la redacción y centrarme en la atribución y avisos.
- Próximamente organizaré masivamente documentos que incluyen la hoja de ruta, retrospectivas, diarios de observación y registros de implementación.
- Basándome en el flujo de traducción de la documentación oficial de GitHub, coloqué provisionalmente enlaces multilingües del README en 9 idiomas:
  - Inglés, coreano, japonés, chino simplificado, portugués de Brasil, español, francés, alemán, ruso.
- La tubería de traducción probada el 3 de julio funcionó razonablemente bien con 4 idiomas; para ampliarla a los 9 será necesario más testing.
- Retrospectiva: [docs/retrospectives/2026-07-04.md](docs/es/retrospectives/2026-07-04.md)

### 3 de julio de 2026

- Vi en Instagram Reels que NVIDIA ofrece una API de modelos en `https://build.nvidia.com/models`.
  - Al día de hoy, el filtro **Free Endpoint** muestra 78 endpoints gratuitos.
  - Es necesario verificar el alcance real de la oferta gratuita, los límites de llamadas y las condiciones de uso por modelo.
  - Evaluaremos cómo incorporar esto en el flujo de procesamiento de documentación y datos de Godot.
- Dado que hay mucha documentación acumulada, planeamos construir un sistema de traducción automática:
  - Primero debemos diseñar un flujo que permita organizar la documentación oficial, retrospectivas y documentos de diseño en varios idiomas.
  - Ese flujo automático ya se está probando parcialmente en un repositorio privado.
  - La tubería de traducción que usa la API de modelos gratuitos de NVIDIA funciona parcialmente con secretos de GitHub workflow.
  - Cuando esté completamente estabilizada, la implementaremos; la traducción y sincronización suelen llevar bastante tiempo.
- Con el Convertidor de Markdown a JSONL convertí la cantidad de documentos oficiales JSONL de 737 a 850.
- Con el `Qwen Validation Debugger` creado el 30 de junio, validé 10 de los 50 ítems de prueba:
  - En el ítem 1, detecté casos donde se consideraba “sí” a candidatos de explicación de `docs_chunks` que en realidad eran solo ejemplos.
  - En los ítems 3, 4 y 7, la justificación de migración de Godot 3 aparecía también como “sí” en fragmentos de código de Godot 4, lo que es problemático.
  - En el ítem 8, un candidato de `docs_chunks` sobre un tema similar se marcaba como “sí” aunque su código real difiere.
  - En lugar de bloquear ciertas cadenas, estamos afinando el prompt de validación para que evalúe con mayor precisión la relación entre el código actual y los candidatos JSONL.
- Retrospectiva: [docs/retrospectives/2026-07-03.md](docs/es/retrospectives/2026-07-03.md)

### 2 de julio de 2026

- No hay retrospectiva separada
- Con el convertidor Markdown → JSONL se incrementó la recolección de documentos oficiales JSONL de 655 a 737
- Por el momento, en lugar de grandes implementaciones, pienso publicar registros breves de recolección diarios
- La recolección solo se realiza cuando se activa RunPod

</details>

<details>
<summary>Junio de 2026</summary>

### 30 de junio de 2026

- Fue temporada de la Copa del Mundo, y al ver los partidos no pude dormir bien, por lo que no avancé mucho
- La conversión Markdown → JSONL en `localhost:8501` está actualmente en aproximadamente 655 registros
- Hoy me concentré en crear y pulir una herramienta sencilla de depuración de pruebas de validación, más que en una gran recolección/entrenamiento
- Definí la estrategia de la herramienta de depuración de pruebas de validación y desarrollé la herramienta web `Qwen Validation Debugger`
  - Ruta de ejecución: `tools/qwen-validation-debugger`
  - Comando local: `npm run validation-debug:debug`
  - Dirección base: `http://127.0.0.1:8520/`
- El 28 de junio probé manualmente la creación de fragmentos de código Godot y JSONL con el chatbot Qwen, realizando validaciones de “sí”/“no”
  - Este método demostró ser viable, pero a medida que aumentan los ítems, la copia/pegado y la comparación de resultados se vuelven excesivas
  - En particular, hay que probar las tres tablas `docs_chunks`, `api_mapping` y `label_prototypes`; si es sintaxis común se requieren 6 ranuras, y si se separa por versión, 12, lo que complica mucho la gestión manual
- La herramienta carga como muestra 50 ítems de prueba de Godot y, para cada uno, Qwen etiqueta primero si es sintaxis común o si pertenece a Godot 3/4
  - Si es sintaxis común, genera un solo código común
  - Si hay diferencia de versión, genera código para Godot 3 y para Godot 4 por separado
  - Luego crea automáticamente las ranuras JSONL correspondientes a cada tabla
- Confirmé nuevamente que no se pueden agrupar `docs_chunks`, `api_mapping` y `label_prototypes` bajo un único “sí/no”
  - `docs_chunks` sirve como evidencia de explicación del código, por lo que si coincide directamente con el código, la respuesta es “sí”
  - `api_mapping` y `label_prototypes` son evidencia de origen de migración; a menudo la respuesta correcta es “no” cuando el código ya está aplicado en Godot 4 o es sintaxis común
  - Por eso dividí los nombres de las ranuras en: `evidencia de explicación`, `explicación irrelevante`, `requiere conversión`, `ya aplicado`, `común/innecesario`, `conversión irrelevante`
- El cambio más importante al crear la herramienta fue separar el `código base para generación de JSONL` del `código objetivo de validación`
  - Inicialmente, los JSONL generados con código de Godot 3 se validaban solo contra código de Godot 3, y los de Godot 4 solo contra código de Godot 4
  - Sin embargo, también es necesario comprobar que un JSONL basado en Godot 3 produzca “no” cuando se aplica a código de Godot 4
  - Por ello, añadí botones separados de `validación de código Godot 3` y `validación de código Godot 4` para cada ranura, guardando los resultados por separado
- Después de crear la herramienta, la productividad de desarrollo mejoró notablemente
  - Antes se solicitaba a Qwen el código y el JSONL cada vez, se pegaba en el prompt, se validaba y se comparaba la respuesta esperada mentalmente
  - Ahora la selección de ítems, etiquetado, generación de código, creación de JSONL, validación cruzada Godot 3/4 y revisión de prompt/respuesta cruda se realizan en una sola pantalla
  - Más que producir rápidamente en gran cantidad, lo más valioso es no confundirse sobre qué criterio se usó para generar y contra qué código se validó
  - Al repetir los 50 ítems de prueba, se reduce el estado que la persona debe recordar, lo que permite identificar patrones de falla más rápido
- Con esta herramienta se puede observar directamente en pantalla:
  - Qué prompt se envía, el orden de llamadas para generación/validación masiva de JSONL, y cómo se estructuran tanto el prompt de validación como el de solicitud
  - Las respuestas esperadas están fijadas según el etiquetado y la naturaleza de la ranura, evitando confusión entre “sí” y “no”
  - Los resultados aparecen inmediatamente por ranura, facilitando la identificación rápida de combinaciones de código y JSONL que fallan
  - Incluso si una falla se debe al prompt, el prompt usado permanece visible, lo que simplifica su corrección posterior
- Como la herramienta ya está bastante avanzada, planeo reducir el ritmo, enfocándome en refinar lentamente los criterios de validación en lugar de forzar un aumento de volumen
- Documento de registro: [Estrategia e implementación del Qwen Validation Debugger](docs/es/roadmaps/2026-06-30-validation-debug-strategy.md)
- Retrospectiva: [docs/retrospectives/2026-06-30.md](docs/es/retrospectives/2026-06-30.md)

### 28 de junio de 2026

- Hoy el objetivo es decidir qué flujo elegir entre varias alternativas de búsqueda/validación
  - Manteniendo `chunkText` tal cual como entrada, debemos determinar cómo combinar BM25, búsqueda de texto completo de PostgreSQL, embedding, reranker y el validador de evidencia directa de Qwen
  - Al principio no había un diseño definitivo; se había reunido material sobre los pros y contras de cada método de búsqueda obtenidos de ChatGPT y flujos de respuesta `sí`/`no`
  - Luego, basándonos en simulaciones de cada alternativa y una tabla comparativa integral, se decidió adoptar prioritariamente la estrategia F
  - La estrategia F consiste en conectar `BM25 + embedding + reranker + validador de evidencia directa de Qwen`
  - Es decir, se usa `chunkText` como entrada de búsqueda, se amplían los candidatos con BM25 y embedding, se reordenan con el reranker y, finalmente, Qwen verifica si el JSONL encontrado constituye una evidencia directa que coincida con el fragmento de código actual
  - La siguiente validación será con Qwen, probando 50 elementos de `docs_chunks`, `api_mapping` y `label_prototypes` en cada tabla
  - En cada tabla se tomarán alrededor de 50 muestras, divididas en casos relevantes y no relevantes, para observar cómo se separan las respuestas `sí` y `no`
  - Esta prueba no solo evalúa la calidad de la búsqueda, sino también si el validador de evidencia directa de Qwen acepta o descarta el JSONL como evidencia válida para el fragmento de código
  - Al hacerlo manualmente, la cantidad de pruebas reales resulta mucho mayor de lo esperado
  - Se crearon 50 ítems de prueba para Godot, y cada ítem requiere revisar las tres tablas: `docs_chunks`, `api_mapping` y `label_prototypes`
  - Si la función/sintaxis es común, se crea un fragmento de código Godot, se generan datos esperados `sí`/`no` para `docs_chunks`, `api_mapping` y `label_prototypes`, y luego se verifica con prompt + código de prueba + los 6 datos cómo varía el patrón de respuesta
  - Si la función no es común, se deben crear códigos separados para Godot 3 y Godot 4, duplicando el trabajo
  - Para resumir los resultados más adelante con métricas de clasificación como F1‑score, es necesario registrar manualmente los resultados true/false de todos los casos
  - Por eso se consideró imposible terminar los 50 ítems en un día; el objetivo de hoy se redujo a **5** ítems
  - Después de completar los 5, en lugar de seguir aumentando la cantidad de pruebas, se cambiará el enfoque a analizar primero los patrones de respuesta `sí`/`no` obtenidos hasta ahora
  - En la práctica se avanzó con 5 de los 50 ítems
  - Aunque solo fueron 5, se observó que el flujo de respuestas difiere entre el JSONL generado con base en Godot 3 y el generado con base en Godot 4
  - En particular, cuando hay diferencias de versión, el JSONL de Godot 3 puede producir un `sí` al evaluar código de Godot 4 debido a cadenas comunes o evidencias de migración, y viceversa; si las cadenas source/target se mezclan, el resultado puede ser ambiguo
  - Por lo tanto, a partir de la siguiente prueba no solo se verificará si las 6 respuestas son `sí`/`no`, sino que primero se distinguirá si se trata de una sintaxis común o de una diferencia de versión, y luego se registrará la respuesta cruda separando `versión de generación del JSONL` y `versión del código evaluado`
  - Este proceso implica no solo ajustar el prompt de validación, sino también replantear la estrategia de prompting y la de recolección de datos
  - En el futuro, al crear JSONL, se deberá separar claramente los criterios de recolección/generación para sintaxis común, evidencia exclusiva de Godot 3, evidencia exclusiva de Godot 4 y evidencia bidireccional de migración
  - Mientras tanto, la conversión de la documentación oficial de Markdown a JSONL continúa; hasta hoy se han convertido aproximadamente 600 de los 1 570 documentos Markdown totales
  - Registro de pruebas: [Lista de verificación de pruebas de coincidencia de evidencia de código JSONL de Qwen Godot](docs/es/observations/2026-06-28-qwen-godot-code-jsonl-test-checklist.md)
  - Esquema de referencia: [Esquema y uso del JSONL de pruebas de Qwen](docs/es/observations/2026-06-28-qwen-jsonl-schema-reference.md)
  - Nota de investigación: [Nota de ChatGPT sobre alternativas de búsqueda Retriever](docs/es/observations/2026-06-28-retrieval-alternatives-chatgpt-note.md)
  - Documento de descomposición para visualización: [Documento de descomposición de alternativas de búsqueda Retriever](docs/es/observations/2026-06-28-retrieval-alternatives/README.md)
  - Documentos detallados por alternativa: [A full‑text actual](docs/es/observations/2026-06-28-retrieval-alternatives/02-option-a-current-full-text.md), [B solo BM25](docs/es/observations/2026-06-28-retrieval-alternatives/03-option-b-bm25-only.md), [C solo embedding](docs/es/observations/2026-06-28-retrieval-alternatives/04-option-c-embedding-only.md), [D BM25 + embedding](docs/es/observations/2026-06-28-retrieval-alternatives/05-option-d-bm25-embedding.md), [E perfil de consulta Qwen](docs/es/observations/2026-06-28-retrieval-alternatives/06-option-e-qwen-query-profile.md), [F reranker + validador](docs/es/observations/2026-06-28-retrieval-alternatives/07-option-f-reranker-validator.md)
  - Retrospectiva: [docs/retrospectives/2026-06-28.md](docs/es/retrospectives/2026-06-28.md)

### 27 de junio de 2026

- Al volver a leer el [docs/roadmaps/2026-06-26-source-to-ast-input-flow.md](docs/es/roadmaps/2026-06-26-source-to-ast-input-flow.md) que redacté el día 26, consideré que la consistencia del documento era insuficiente  
  - En lugar de añadir contenido nuevo, creo que se necesita un documento que, a 27 de junio, reorganice el mismo tema  
  - Por eso redacté el [docs/roadmaps/2026-06-27-source-to-ast-input-flow.md](docs/es/roadmaps/2026-06-27-source-to-ast-input-flow.md)  
- El documento inicial del 27 tenía muchas descripciones de objetos y estructuras, lo que dificultaba rastrear cómo fluía realmente la entrada  
  - Con base en la retroalimentación del PR, redefiní la dirección del documento  
  - Cambié el formato a `# <ruta relativa>` para indicar concretamente qué línea de qué archivo entra al AST Parser  
  - Al estilo de E020‑E034 en `player.gd`, utilicé rangos de líneas reales para describir cómo esa parte del texto pasa a la búsqueda del Retriever y a la valoración del LLM  
  - Las rutas de archivo son solo para seguimiento; el Retriever solo recibe el `chunkText` del fragmento de código/texto  
- `docs_chunks`, `api_mapping` y `label_prototypes` se tratan de la misma forma, sin tratamiento especial, y el LLM verifica nuevamente los candidatos de búsqueda  
- El objetivo del trabajo de hoy era fijar por escrito, antes de la implementación, cómo la entrada y la salida se conectan en cada punto, evitando que la IA cambie rangos arbitrariamente o se quede en explicaciones estructurales abstractas  
  - Hoja de ruta: [Flujo de rastreo de líneas desde la entrada de código fuente hasta AST y Retriever](docs/es/roadmaps/2026-06-27-source-to-ast-input-flow.md)  
- Para validar el flujo descrito, implementé la herramienta web **Source Flow Debugger**  
  - Se ejecuta localmente en `http://127.0.0.1:8010/` y permite inspeccionar directamente la entrada del proyecto Godot  
  - El proyecto se divide nuevamente por archivo a partir de `# <ruta relativa>`; los archivos `.gd` se convierten en chunks de tipo AST, mientras que `.godot` y `.tscn` se convierten en chunks directos  
  - Con un proyecto pequeño de Godot verifiqué la descomposición en `5 files`, `14 chunks`, `AST 9`, `Direct 5`  
  - Archivos como [README.md](README.md) se excluyen en modo *source‑analysis* y la exclusión queda visible en la pantalla con su motivo  
- Añadí una UI de depuración por chunk  
  - Debajo de cada chunk coloqué los botones **docs_chunks búsqueda**, **api_mapping búsqueda**, **label_prototypes búsqueda** y **Validate JSONL**  
  - En lugar de una casilla global, la búsqueda se realiza justo bajo el chunk actual, por tabla  
  - La entrada al Retriever muestra solo `{ "chunkText": "..." }`, excluyendo ruta, número de línea y prompt  
  - La validación con Qwen se usa únicamente en la fase `prompt + chunkText + retrieved JSONL`  
- Corrigí los problemas encontrados al usar el depurador web  
  - Eliminé la carga automática de código de ejemplo al iniciar la página  
  - Al volver a subir el mismo archivo o carpeta, el evento `change` del navegador se dispara nuevamente vaciando el valor del input de carga al hacer clic  
  - Añadí `cache-control: no-store` a las respuestas estáticas para que no queden scripts JS antiguos durante el desarrollo  
  - En la ruta de búsqueda de PostgreSQL, protegí la llamada `client.end()` para que la limpieza sea segura aun cuando la creación o conexión del cliente falle  
- Documenté los resultados de la implementación con capturas de pantalla en un documento separado  
  - Registro de implementación: [Source Flow Debugger implementación registro](docs/es/roadmaps/2026-06-27-source-flow-debugger-implementation.md)  
  - Captura: [Pantalla de análisis de Godot en Source Flow Debugger](docs/es/roadmaps/images/2026-06-27-source-flow-debugger-godot-analysis.png)  
- Con la descomposición por chunks ya razonablemente lograda, el siguiente objetivo es definir cómo se realizará la búsqueda en la base de datos  
  - Necesitamos comprobar, usando solo `chunkText`, qué candidatos JSONL devuelven `docs_chunks`, `api_mapping` y `label_prototypes`  
  - También debemos decidir, en la fase de validación con Qwen, cómo determinar si el JSONL encontrado está realmente relacionado con el chunk actual y cuándo descartarlo  
- Antes de integrar la búsqueda en la BD, probé con GPT la generación de chunks de Godot y JSONL relacionados o no relacionados, para experimentar con prompts de coincidencia de evidencia  
  - Al principio pregunté algo como “¿Este JSONL contiene contenido que corresponde al código fuente? Responde solo sí o no”, y tanto los JSONL relevantes como los irrelevantes respondían “sí”.  
  - Luego restringí la respuesta a “sí” solo cuando al menos uno de los campos `source_api`, `source_pattern`, `match_terms`, `required_when_seen_in_code` o `before_code` coincidía literalmente con la cadena del CÓDIGO_FUENTE o la llamada a la API.  
  - Evitamos que el modelo use similitud semántica amplia o conocimiento previo de Godot; solo se consideran las cadenas escritas en el JSONL. Así, los JSONL relevantes devuelven “sí” y los irrelevantes “no”.  
  - Esta prueba confirmó que la fase de validación con Qwen después de la búsqueda debe juzgar primero “¿existe una evidencia textual directa en el JSONL que coincida con el chunk actual?” en lugar de una similitud de significado vaga.  
  - Diario de observación: [Selección de repositorio de pruebas basada en estado de recolección de JSONL](docs/es/observations/2026-06-27-jsonl-repository-selection-observation.md)  
  - Diario de observación: [Prompt de coincidencia de evidencia JSONL](docs/es/observations/2026-06-27-jsonl-evidence-matching-prompt-observation.md)  
  - Retrospectiva: [docs/retrospectives/2026-06-27.md](docs/es/retrospectives/2026-06-27.md)  
- Mañana crearé varios conjuntos de demo de chunks de Godot con JSONL relacionados y no relacionados, para probar repetidamente qué evidencia usa Qwen para producir “sí” o “no”.

### 26 de junio de 2026

- Partiendo de [docs/roadmaps/2026-05-25-source-analysis-scoring-architecture.md](docs/es/roadmaps/2026-06-25-source-analysis-scoring-architecture.md), estructuré el flujo que lleva los prompts y el código fuente al AST Parser  
  - Los prompts no son objeto de análisis sintáctico del AST; se separan para indicar la intención y la dirección de la valoración del Retriever/LLM  
  - El AST Parser recibe código fuente, ruta del archivo, tipo de archivo y metadatos como el hash original, entre otros datos de origen  
  - El Retriever debe buscar en la base vectorial usando API, símbolos, identificadores y la intención del prompt extraídos del fragmento de código, no mediante la ruta del archivo  
  - El documento redactado hoy necesita una revisión mañana. En particular, hay que verificar que los límites entre fragmentos AST, chunks directos, consultas del Retriever y metadatos de rastreo se mantengan consistentes en todo el texto  
  - Hoja de ruta: [Flujo que lleva la entrada de código fuente al análisis AST](docs/es/roadmaps/2026-06-26-source-to-ast-input-flow.md)  
  - Retrospectiva: [docs/retrospectives/2026-06-26.md](docs/es/retrospectives/2026-06-26.md)

### 25 de junio de 2026

- Se reorganizó el papel de `docs_chunks`, `api_mapping` y `label_prototypes` en la canalización de análisis de código fuente de Godot  
  - `docs_chunks` se utiliza en el flujo de datos para generar descripciones de código. Busca fragmentos de la documentación oficial basándose en AST/fragmentos de código y prompts, descarta evidencia no relevante y crea JSONL de descripciones.  
  - `api_mapping` es el objetivo donde se almacena cómo cambiaron los nombres de funciones, clases y símbolos de Godot 3 a Godot 4.  
  - `label_prototypes` es el objetivo donde se guardan patrones de transformación para casos en los que no solo cambió el nombre, sino que también cambiaron la forma de usar la función, la composición de argumentos y los patrones de llamada.  
- Se estructuró el proceso de analizar proyectos de GitHub o el sistema de archivos local por fragmentos de AST/código, invocar el Retriever necesario y luego llamar a Qwen 3.6 bajo demanda  
  - La documentación Markdown oficial se clasifica según su naturaleza: el cuerpo de la explicación va a `docs_chunks`, los cambios de nombre/símbolo a `api_mapping`, y los cambios de uso/patrón de llamada a `label_prototypes`. Cada uno se guarda como JSONL.  
  - Los resultados de búsqueda del Retriever por fragmento, la verificación del LLM y los resultados aprobados por el Validador se almacenan en un flujo JSONL/base de datos de puntuaciones.  
  - Las columnas, el método de agregación y las etiquetas de clasificación de la base de datos de puntuaciones aún no se han definido; por ahora su función está fija como repositorio de resultados preliminares antes de la clasificación del sistema de archivos.  
  - En el futuro, el sistema de archivos clasificado servirá como fuente para diseñar SFT y DPO.  
  - Al documentar el método de clasificación del LLM, se detectó que, contrariamente a lo solicitado, el código generado por el LLM solo enviaba los primeros 3000 caracteres del Markdown en lugar del documento completo; se corrigió para transmitir todo el Markdown según el requerimiento original.  
  - Esta tarea reafirmó que la documentación no es solo un registro, sino un proceso de validar el comportamiento real del código.  
  - Durante la conversión de Markdown a JSONL, el servidor RunPod se detuvo inesperadamente; al volver a lanzar la aplicación Streamlit, se observó que el estado previo no se reinicializó y la conversión continuó.  
  - Después de reiniciar la aplicación, los archivos que estaban en proceso volvieron a `pending`; al reanudar, la aplicación reutilizó los resultados de clasificación existentes y continuó desde el mismo archivo.  
  - Para trabajos de conversión prolongados, se concluyó que es necesario configurar alertas que avisen temprano sobre la finalización o falta de respuesta del servidor RunPod.  
  - Hoja de ruta: [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/es/roadmaps/2026-06-25-source-analysis-scoring-architecture.md)  
  - Hoja de ruta: [docs/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md](docs/es/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md)  
  - Hoja de ruta: [docs/roadmaps/2026-06-25-qwen-pr-review-workflow.md](docs/es/roadmaps/2026-06-25-qwen-pr-review-workflow.md)  
  - Diario de observaciones: [docs/observations/2026-06-25-qwen-markdown-classification-observation.md](docs/es/observations/2026-06-25-qwen-markdown-classification-observation.md)  
  - Retrospectiva: [docs/retrospectives/2026-06-25-source-analysis-scoring.md](docs/es/retrospectives/2026-06-25-source-analysis-scoring.md)

### 22 de junio de 2026

- Se añadió la configuración de PostgreSQL local para el clasificador RAG de la documentación oficial de Godot  
  - Se documentó cómo ejecutar un contenedor `pgvector/pgvector:pg16` mediante Docker Compose.  
  - La columna de payload de la base de datos se alineó con los nombres de campo de `docs_chunks.jsonl`, `api_mapping.jsonl` y `label_prototypes.jsonl`.  
  - Se definieron las tablas `docs_chunks`, `api_mapping`, `label_prototypes`, `ingest_reports` y los índices para búsquedas por keyword/exact.  
  - La columna de embedding se dejó abierta; el índice vectorial real se creará después de confirmar la dimensión del modelo de embeddings mediante una migración separada.  
  - Documentación de la configuración: [docs/database/2026-06-22-local-postgres-setup.md](docs/es/database/2026-06-22-local-postgres-setup.md)  
- Se registró una retrospectiva del proceso de conversión de Markdown a JSONL y la preparación para la inserción en la base de datos local  
  - En lugar de cargar directamente la documentación Markdown en la base de datos, se convierte primero a JSONL intermedio para previsualizar y validar.  
  - Se explicó por qué se dividió el resultado en `docs_chunks`, `api_mapping` y `label_prototypes`, y se estructuró de forma que sea fácil de insertar en PostgreSQL local.  
  - Retrospectiva: [docs/retrospectives/2026-06-22.md](docs/es/retrospectives/2026-06-22.md)  
- Se reflexionó sobre la razón por la que el repositorio se hizo público y luego se volvió privado, y se documentaron las consideraciones al respecto  
  - La inseguridad sobre el nivel de habilidad actual hizo que la publicación fuera intimidante, pero compartir el registro puede servir de base para otros y acelerar mi propio crecimiento.  
  - También se planificó desplegar un endpoint LLM local en un entorno Oracle Cloud con 24 GB de VRAM para automatizar flujos de trabajo y revisiones de PR en GitHub.  
  - Debido a la pérdida de la cuenta de Oracle Cloud y la complejidad de la configuración de RunPod, se pospuso la automatización de revisiones de PR basada en LLM.  
- Las tareas restantes para hoy se centraron en convertir aproximadamente 1 500 archivos Markdown de la documentación oficial a JSONL y cargarlos en la base de datos local  
  - La conversión de un solo archivo lleva más tiempo de lo esperado, por lo que aún es incierto si se podrán terminar los 1 500 hoy.  
  - Según los registros actuales, en aproximadamente 1 hora 9 min se procesaron 39 archivos `done` + 4 `deferred`, totalizando 43 archivos.  
  - La velocidad promedio es de ~1,6 min por archivo; se estima que convertir los 1 570 archivos requerirá alrededor de 42 horas.  
- Se planificó la verificación que se realizará mañana y pasado mañana, ya que es probable que no haya tiempo disponible en esos días  
  - Se inyectará el JSONL ya generado en PostgreSQL local y se comprobará que sea consultable.  
  - Según el workflow del documento [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/es/roadmaps/2026-06-21-initial-rag-classifier-architecture.md), se probará en un script Python el flujo: código fuente → AST Parser → Retriever → evidence JSONL → llamada a la API de Qwen 3.6, en una escala reducida.  
  - Se revisará periódicamente cómo Qwen 3.6 responde basándose en la evidencia proporcionada por el Retriever.

### 21 de junio de 2026

- Sentí la necesidad de reescribir toda la arquitectura de Godot LLM/RAG/SWE Agent
  - Hasta ahora, los trabajos parciales y los entregables surgieron primero, lo que hizo que el estándar global se tambaleara
  - Considero que primero debemos reorganizar toda la arquitectura en conjunto y, después, diseñar por separado la arquitectura detallada de cada paso
  - Planeo dividir el flujo que va desde la recopilación de datos, análisis de la documentación oficial, chunking, RAG, etiquetado, SFT/DPO, hasta el agente SWE en etapas separadas y volver a estructurarlo
- Documenté el esquema y la arquitectura del clasificador RAG de la documentación oficial de Godot como documento principal del roadmap
  - Definí los criterios para convertir el Markdown original de `outputs/godot_docs_full/pages` a JSONL
  - Documenté el borrador de las tablas PostgreSQL `docs_chunks`, `api_mapping`, `label_prototypes` y la estrategia de índices
  - Registré la separación de responsabilidades y el orden de inyección del AST Parser, Retriever, Validator y Qwen 3.6
  - Roadmap: [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/es/roadmaps/2026-06-21-initial-rag-classifier-architecture.md)
- Registré como retrospectiva la conversación con Qwen sobre la dirección para implementar un convertidor Markdown → JSONL
  - Más allá de un simple convertidor CLI, se necesita carga web, ingreso de clave API, verificación de diff de conversión, validación de esquema y enrutamiento a múltiples tablas
  - Se especificó que un archivo Markdown puede mapearse simultáneamente a `docs_chunks`, `api_mapping` y `label_prototypes`
  - Retrospectiva: [docs/retrospectives/2026-06-21.md](docs/es/retrospectives/2026-06-21.md)

### 20 de junio de 2026

- Decidimos reflexionar sobre criterios de defensa para evitar la recolección de datos maliciosos durante el proceso de recopilación
  - El código o la documentación generados por IA pueden contener transformaciones de código ASCII, caracteres Unicode confusos, caracteres de control invisibles o cadenas ofuscadas; debemos pensar cómo detectarlos y normalizarlos en la fase de recolección
  - Concluímos que, antes de acumular gran cantidad de datos de GitHub, es más importante establecer criterios para filtrar datos maliciosos, contaminados u ofuscados
- Por problemas de condición, el trabajo puede retrasarse un poco temporalmente

### 18 de junio de 2026

- Ayer bebí alrededor de 1 litro de café en una cafetería y hoy me sentí muy mal, lo que me impidió programar adecuadamente
- Eliminé todos los entregables de chunking/post‑procesamiento de Godot RAG creados el 17 de junio como línea base
  - Borré `docs_chunks.jsonl` v1, `docs_chunks_v2.jsonl` v2 y los entregables de catálogo/índice/mapeo v3/v3.1
  - También eliminé los scripts preliminares de chunking/post‑procesamiento/validación y el borrador inicial del chat/index de RAG
  - Dejé `work/godot_rag/` vacío para no usar los entregables incorrectos como referencia
- Documenté la razón de la limpieza como retrospectiva
  - Determiné que el problema fue haber iniciado el chunking antes de analizar suficientemente la estructura original de la documentación oficial
  - El objetivo de basarse en toda la documentación oficial de Godot se contaminó porque el LLM tomó arbitrariamente un “API central MVP” y siguió una dirección de codificación rígida/over‑engineered
  - Señalé que, sin mi instrucción, ChatGPT/Codex redujo el alcance de forma arbitraria o asumió respuestas antes de que el paso terminara, generando entregables posteriores
  - Concluí que cuando se mezclan los productos del LLM, candidatos regex, referencias de la documentación oficial y reglas aprobadas por el usuario, no pueden usarse como criterio para el etiquetador o el clasificador RAG
- Volví a registrar los puntos débiles de la arquitectura actual
  - La capa de análisis estático es insuficiente
  - Falta validación basada en AST/parsers de GDScript
  - El grafo de dependencias del proyecto Godot es débil
  - La validación de ejecución/sintaxis es limitada
  - La taxonomía de etiquetas aún es gruesa
  - La distinción de procedencia entre los productos del LLM y las respuestas verificadas es débil
  - El diseño para prevenir fugas y eliminar duplicados es insuficiente
- Reorienté la dirección del próximo trabajo al análisis original de `godot_docs_full`
  - En lugar de volver a crear RAG o catálogos, primero analizaremos directamente `outputs/godot_docs_full/pages`
  - Necesitamos verificar qué estructura Markdown tienen los documentos de referencia de clases, migración y tutoriales
  - Según la estructura de la documentación oficial de Godot, debemos rediseñar qué unidad de chunk usar: por página, por sección o por miembro de API
  - Antes del chunking, definiremos primero los criterios del informe de validación
- Retrospectiva de desarrollo: [docs/retrospectives/2026-06-18-godot-rag-reset.md](docs/es/retrospectives/2026-06-18-godot-rag-reset.md)

### 17 de junio de 2026

- Reorganicé la dirección del modelo de codificación de Godot 4 desde un aprendizaje simple de preguntas y respuestas a una perspectiva de aprendizaje de trayectoria de agente SWE
  - Determiné que con solo preguntas y respuestas pequeñas de instrucción es difícil manejar solicitudes a nivel de proyecto como “crea un mapa”
  - Concluí que un agente de codificación real necesita una trayectoria que incluya exploración del repositorio, selección de archivos relevantes, modificación de código, pruebas/validación y generación de parches
  - Registré las palabras clave `Long-context repository-level software engineering agent training`, `SWE-agent trajectory training`
  - Como casos de referencia, enumeré SWE-agent trajectories, SWE‑smith, SWE‑Gym, CoderForge‑Preview, ACC, RepoBench/CrossCodeEval/RepoCoder, aiXcoder CoLT, godot‑dodo, wallstoneai dataset
- Documenté todo el roadmap de desarrollo de Godot LLM con imágenes y texto
  - Estructuré el flujo completo como `datos → chatbot RAG de primera fase → SFT → DPO → agente SWE`
  - Dividí desde la fase de preparación Stage 0 hasta la mejora continua Stage 6, registrando recolección/estructuración de datos, chatbot RAG de primera fase, etiquetado de datos, entrenamiento del modelo, desarrollo del agente SWE y operación/re‑entrenamiento
  - El punto clave es crear primero un chatbot RAG de primera fase como experto en la documentación de Godot, usar ese chatbot para etiquetar y procesar datos de GitHub, y luego expandir a entrenamiento del modelo y agente SWE
- Añadí una nota sobre la estructura de generación de datos basada en el juzgador RAG de Godot
  - En lugar de delegar la decisión final de la etiqueta al LLM, la etiqueta y la verificación son determinadas por la tubería del sistema
  - El LLM solo asume roles auxiliares de generación, como código corregido, explicaciones, preguntas/respuestas SFT, respuestas negativas DPO y borradores de parches
  - Registré el flujo que parte de la base de datos de mapeo API, la base de datos vectorial de documentación oficial y la base de datos de prototipos de etiquetas, pasando por extracción de símbolos, búsqueda, puntuación de etiquetas y ensamblaje/validación JSONL
  - Clasifiqué los conjuntos de datos objetivo en ocho categorías: clasificación de versiones, mapeo API, corrección de migraciones, instrucción SFT, preferencia DPO, explorador de repositorios, generación de parches y verificación de metadatos
- Documenté por separado el flujo de desarrollo MVP que conecta el juzgador RAG de Godot con el modelo de codificación Qwen 3.6
  - Registré el proceso desde la preparación del documento original `godot_docs_full.zip` hasta el chunking de primera fase con `chunk_docs.py`, el post‑procesamiento específico de Godot y la construcción de la infraestructura de búsqueda local
  - Combino Vector DB, Keyword Index, Reranker, API Mapping DB y Label Prototype DB para que el sistema decida las etiquetas
  - Después de estructurar los datos de GitHub, ejecuto el juzgador RAG y separo el rol del LLM a asistencia de generación (código corregido, explicaciones, ejemplos QA, etc.)
  - En la primera fase SFT con Qwen 3.6, el objetivo es priorizar Godot 4, salida básica de GDScript y rechazo de la API de Godot 3; luego continúo con DPO y expansión a SWE
- Resolví el problema de reflejo del “grass” de GitHub ajustando la configuración de autor/email de Git
  - Cambié la configuración global de Git a `yyeongjin <appsky1888@gmail.com>`
  - Detecté que los correos de autor/committer en el historial `main` estaban mezclados entre correo local, correo de Naver y GitHub noreply
  - Uniformé autor/committer del historial `main` a `yyeongjin <appsky1888@gmail.com>` y lo empujé al remoto
  - Guardé el estado previo a la reescritura en la rama de respaldo local `backup/before-author-email-rewrite-2026-06-17`
- Documentos registrados
  - Nota de investigación: [docs/research-notes/2026-06-17-swe-agent-trajectory-keywords.md](docs/es/research-notes/2026-06-17-swe-agent-trajectory-keywords.md)
  - Nota de investigación: [docs/research-notes/2026-06-17-godot-rag-labeler-data-generation.md](docs/es/research-notes/2026-06-17-godot-rag-labeler-data-generation.md)
  - Nota de investigación: [docs/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md](docs/es/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md)
  - Roadmap: [docs/roadmaps/2026-06-17-godot-llm-roadmap.md](docs/es/roadmaps/2026-06-17-godot-llm-roadmap.md)
  - Retrospectiva de desarrollo: [docs/retrospectives/2026-06-17-godot-rag-judge.md](docs/es/retrospectives/2026-06-17-godot-rag-judge.md)

### 14 de junio de 2026

- En el autobús que subía a Seúl, volví a organizar mis dudas sobre el conjunto de datos/pipeline RAG de Godot 4
  - Antes pensaba en rastrear la documentación oficial de Godot, convertir proyectos de GitHub a formatos `md` y `jsonl`, y usar un chatbot RAG para determinar si era Godot 3 o 4
  - Pero me surgió la duda de si realmente se puede colocar todo el contexto del proyecto y los fragmentos de documentación oficial encontrados en una sola entrada al modelo
- Reflexioné sobre los límites del contexto de entrada al crear un chatbot RAG
  - Un proyecto de GitHub incluye README, estructura de directorios, varios archivos `.gd`, archivos de escena y rutas de recursos
  - Si a eso se añaden los documentos oficiales recuperados por RAG, el input crece mucho; por eso, diseñar qué archivos y fragmentos seleccionar es más importante que simplemente acumular documentos
- Pregunté sobre la forma del conjunto de datos de preguntas/respuestas
  - Una solicitud como “crea un mapa” no siempre se resuelve con una sola pieza de código
  - En la práctica se requieren varios pasos de razonamiento: entender la estructura del proyecto, identificar los assets, analizar el estilo de código existente, revisar la sintaxis de Godot 4 y decidir qué archivos modificar
  - Por lo tanto, me cuestioné si basta con colocar solo el código final en el conjunto de datos de instrucción, o si también debemos registrar los procesos de exploración y decisión
- Consideré la posibilidad de que el peso de Python vuelva a dominar al procesar por chunks
  - Incluso si se pide “crea un mapa con Godot 4”, el modelo podría volver a priorizar pesos pre‑entrenados centrados en Python al leer el proyecto y la documentación por chunks
  - Sentí la necesidad de inyectar fuertemente el contexto de Godot 4 al inicio del prompt y filtrar de manera más estricta en la fase de pre‑procesamiento para evitar que código de Godot 3 o respuestas estilo Python se mezclen
- Resumen del día
  - RAG o crawling por sí solos no son la solución; lo esencial es diseñar qué contexto leerá el modelo y cómo tomará decisiones
  - Dividiremos el contexto del proyecto por archivo/rol/dependencia, y consideraremos incluir no solo la respuesta final sino también el flujo de exploración y juicio en los datos de instrucción cuando sea necesario
  - Es necesario diseñar prompts, etiquetas, filtros y criterios de datos preferidos más robustos para que el contexto de Godot 4 no se diluya durante el razonamiento
- Retrospectiva de desarrollo: [docs/retrospectives/2026-06-14.md](docs/es/retrospectives/2026-06-14.md)

### 12 de junio de 2026

- Decidí volver a redactar una retrospectiva de desarrollo después de mucho tiempo  
  - Durante ese tiempo, el deseo de dejar solo registros perfectos me hizo posponer la escritura  
  - Para dejar constancia significativa de los intentos y reflexiones de los últimos ~10 días, organicé la investigación y el diseño de arquitectura para crear un modelo de codificación especializado en Godot  
- Realicé un experimento para reducir el costo de RunPod colocando un modelo de la familia Qwen en mi PC local  
  - Intenté ejecutar un modelo de 9 B en WSL con una RTX 3060  
  - Sin embargo, los problemas de velocidad de conexión y latencia fueron graves; la fase de razonamiento antes de generar la respuesta tardaba más de 5 min, por lo que suspendí el experimento local  
- Investigué primero la forma de recopilar datasets para entrenar un modelo especializado en Godot  
  - Verifiqué el dataset [`wallstoneai/godot-gdscript-dataset`](https://huggingface.co/datasets/wallstoneai/godot-gdscript-dataset) de Hugging Face como referencia  
  - Analicé con Gemini cómo se había creado ese dataset  
  - La clave consistía en combinar, a nivel de repositorio de GitHub, el [README.md](README.md), los archivos `.gd` y la estructura del proyecto en un solo texto, y usar el archivo de configuración `project.godot` y las diferencias de sintaxis de GDScript para clasificar versiones 3/4 de Godot  
  - Observé que, al aprovechar pistas por versión como `config_version`, `config/features`, `onready var`, `@onready`, `KinematicBody`, `CharacterBody3D`, incluso lenguajes poco comunes sin archivos de dependencias basados en JSON pueden filtrarse por versión  
- Para entender el flujo de fine‑tuning, consulté un video de fine‑tuning dirigido al lenguaje de programación clásico OPL  
  - Referencia: https://www.youtube.com/watch?v=5wGD92ktQL4  
  - Noté que recopilar el dataset y convertirlo en un formato entrenable son problemas diferentes  
- Pregunté al coach de SSAFY cómo recolectar datos de lenguajes poco comunes de forma eficaz para una versión específica  
  - Me respondieron que el dataset de Godot que había revisado se asemeja más a un dataset de código bruto que a un dataset de preguntas‑respuestas para entrenamiento de asistentes  
  - Concluí que, para crear un producto tipo chatbot, es mejor generar pares pregunta‑respuesta con un LLM y convertirlos en un dataset de instrucciones, en lugar de usar los datos crudos tal cual  
  - Sin este paso, un modelo tendería a responder con soluciones centradas en Python, que son las que más ha visto, ante peticiones como “diseña un mapa”  
- Evalué como candidato de dataset de instrucciones [`ise-uiuc/Magicoder-Evol-Instruct-110K`](https://huggingface.co/datasets/ise-uiuc/Magicoder-Evol-Instruct-110K)  
  - La mayor parte está escrita en Python, por lo que no sería adecuada tal cual para entrenamiento exclusivo de Godot 4  
  - Me pregunté “¿Podría hacer que el modelo responda sobre Godot sin mencionar Godot explícitamente?” pero concluí que, dado el peso del conocimiento de Python en el modelo, es mejor proporcionar claramente el contexto “Godot” en la pregunta para aumentar la probabilidad de una respuesta correcta  
- Consulté a un senior de la universidad sobre RAG y estrategias de prompting  
  - Me sugirió que, en lugar de inyectar todos los datos al modelo, sería más realista crear una estructura de búsqueda vectorial basada en documentos Markdown y guiar al modelo a buscar la información necesaria  
  - Dado el alto costo y tiempo de re‑indexar documentos masivos, en esta fase una arquitectura basada en búsqueda/prompting podría ser más adecuada que el entrenamiento directo  
- Diseñé una arquitectura inicial para el modelo de codificación especializado en Godot  
  - Inicialmente pensé en una cadena simple: `recolección de dataset → generación de dataset Q&A → entrenamiento del modelo`  
  - Pero surgió el problema de que, para filtrar y generar datos correctos, era necesario comprender a fondo los cambios de Godot 3 a 4  
  - Temía que código de Godot 3, código Python o APIs obsoletas se mezclaran en los datos de respuesta, por lo que reconsideré la arquitectura  
- Propuse colocar un chatbot RAG basado en la documentación oficial al frente para clasificar y convertir versiones de Godot 3/4  
  - La idea es rastrear la documentación oficial de migración y la de Godot 4, crear un chatbot RAG y usarlo para determinar si los datos recopilados pertenecen a Godot 3 o 4  
  - Luego, solo los datos identificados como Godot 4 se transformarían en un dataset de instrucciones  
- Obtuve insights adicionales de ChatGPT sobre direcciones de entrenamiento SFT/DPO  
  - En SFT se pueden crear tareas como clasificación Godot 3/4, conversión Godot 3 → 4, generación de código Godot 4, corrección de errores Godot 4 y rechazo/corrección de APIs Godot 3  
  - En DPO/Preference se pueden construir datos de preferencia con `respuesta mala = respuesta que mezcla código Godot 3`, `respuesta buena = código puro de Godot 4`  
- Utilicé [`unclecode/crawl4ai`](https://github.com/unclecode/crawl4ai) para rastrear la documentación oficial de Godot  
  - Documento inicial: https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.html  
  - Rastreé y documenté cerca de 1 500 páginas, incluyendo la documentación oficial de Godot 4, la guía de migración de Godot 3 → 4, la referencia de clases de Godot 4 y los tutoriales de Godot 4  
  - Aunque parecía mucho, representa solo alrededor del 3 % del contexto total que puede manejar el modelo  
- Pedí consejo adicional a un senior sobre el cuello de botella de I/O de disco en la tubería de almacenamiento y entrenamiento de datos  
  - Me recomendaron que, en lugar de hacer fine‑tuning en tiempo real, es mejor procesar la adquisición y pre/post‑procesamiento de datos lo más cerca posible del tiempo real, y ejecutar el entrenamiento en modo batch  
  - Decidí considerar un procesamiento por lotes basado en métricas, activado cuando el dataset supera cierto umbral, para lanzar RL o fine‑tuning  
  - Como el costo de re‑indexado es estructuralmente difícil de eliminar, concluí que la estabilidad de la tubería de adquisición y procesamiento de datos es más importante que la latencia del entrenamiento  
- Dirección general actual  
  - Rastrear la documentación oficial y construir una base de conocimiento RAG centrada en Godot 4  
  - Recopilar proyectos de Godot en GitHub y combinar, por repositorio, README, estructura del proyecto y archivos GDScript  
  - Aplicar un filtrado inicial usando la configuración `project.godot` y las diferencias de sintaxis entre Godot 3/4  
  - Utilizar el chatbot RAG para determinar si el contenido es de Godot 3/4, si usa APIs obsoletas y si es adecuado para Godot 4  
  - Generar datos de instrucción/respuesta a partir de los datos filtrados como Godot 4  
  - Entrenar el modelo de codificación de Godot 4 con datos SFT y DPO/Preference  
- Retrospectiva  
  - En los últimos 10 días, al intentar dejar solo resultados terminados, no logré registrar el proceso  
  - Sin embargo, los experimentos fallidos, los obstáculos y los cambios de criterio a mitad de camino son los registros que realmente guían la siguiente dirección  
  - En adelante, en lugar de buscar la perfección, mantendré un registro continuo de intentos y decisiones para seguir mejorando  
- Retrospectiva de desarrollo: [docs/retrospectives/2026-06-12.md](docs/es/retrospectives/2026-06-12.md)

### 2 de junio de 2026

- Decidimos probar nuevamente el modelo de asistencia para Godot [`bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit`](https://huggingface.co/bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit)
  - Sin embargo, dicho modelo carece de capacidad de interpretación de imágenes, por lo que se organizará de modo que Codex asuma el papel de asistente que verifica y analiza directamente los recursos visuales.
  - Codex guardará en [assets/ASSET_LABELS.md](assets/ASSET_LABELS.md) la ruta del recurso, su tamaño en píxeles, uso, duplicación y advertencias, todo en inglés.
  - Se planea que Qwen, al seleccionar recursos en el código de Godot, consulte la descripción documentada del recurso en lugar de abrir directamente el PNG.
- Desde Qwen, mediante `web-search-mcp`, investigamos candidatos de Reddit MCP y añadimos [`karanb192/reddit-mcp-buddy`](https://github.com/karanb192/reddit-mcp-buddy)
  - Se experimentará conectar el flujo de búsqueda/investigación de Reddit como MCP para encontrar más fácilmente casos de la comunidad o material de solución de problemas relacionado con Godot.
- Revisamos el proyecto de referencia [`noonghunna/club-3090`](https://github.com/noonghunna/club-3090) para ejecutar el modelo localmente
  - Se evaluará si puede servir como guía para simplificar la configuración de ejecución del modelo en GPU/servidor local.
- Como candidato para fine‑tuning/entrenamiento, revisamos [`hiyouga/LLaMA-Factory`](https://github.com/hiyouga/LLaMA-Factory)
  - En el futuro, si se acumulan patrones de trabajo o casos de falla en Godot que requieran adaptación o afinado del modelo, se probará esta herramienta.
- `qwen2.5-coder` mostró respuestas diferentes según se ejecutara con vLLM o con llama.cpp
  - En llama.cpp, la llamada a herramientas de Qwen Code no se enlazó correctamente, produciendo textos como `<function=glob>`.
  - En vLLM la posibilidad de llamadas a herramientas es mayor, pero en los experimentos actuales ninguno de los dos condujo a correcciones de código estables.
  - La combinación actual de modelo/servicio carece de la capacidad de comprender el contexto completo del proyecto y corregirlo; sin embargo, se considerará como un desafío de fine‑tuning y alineación de entorno en lugar de abandonarlo.
  - El objetivo es transformar a Qwen de una herramienta de asistencia limitada a un agente de codificación capaz de realizar correcciones reales.
- Investigaremos más a fondo AlphaEvolve, mencionado por el coach, y decidiremos si incorporarlo al flujo de experimentación/optimización del proyecto.
- Reflexión de desarrollo: [docs/retrospectives/2026-06-02.md](docs/es/retrospectives/2026-06-02.md)

### 1 de junio de 2026

- Ejecutamos el proyecto Godot y verificamos el resultado de la generación del mapa
  - El trabajo del día consistió principalmente en lanzar Godot y observar el estado del mapa.
  - El modelo no pudo interpretar de forma fiable las imágenes ni los resultados en pantalla, dificultando la toma de decisiones para mejorar el mapa.
- Personalizamos el MCP de investigación web en un repositorio privado
  - Ajustamos `web-search-mcp` para que coincidiera con el flujo de búsqueda y la salida deseada.
  - En herramientas distintas a Qwen Code, la usabilidad del MCP de búsqueda web resultó inferior a lo esperado, generando frustración.
- Pruebas comparativas entre Qwen Code, Codex y OpenCode
  - Qwen Code repite respuestas y vuelve a intentar planes con frecuencia.
  - Codex y OpenCode mostraron limitaciones al comprender el contexto de Godot y al interpretar imágenes.
  - Algunas herramientas fallan al planificar y, como sub‑agentes de investigación, inspeccionan el sistema de archivos, rompiendo el flujo.
- Experimento con modelo especializado para Godot
  - Utilizamos el modelo `bekoozkan/godot-gemma-4-e4b-it-GGUF` de Hugging Face en RunPod.
  - Referencia: https://huggingface.co/bekoozkan/godot-gemma-4-e4b-it-GGUF
  - Varios modelos tienden a proponer patrones de código de versiones anteriores de Godot; por eso probamos un modelo especializado.
  - Sin embargo, este modelo especializado tiene pocos parámetros y comprensión de contexto limitada, por lo que no resultó tan estable como se esperaba.
- Reflexión sobre el uso de herramientas de IA
  - Qwen Code parece que, sin una afinación cuidadosa, cualquier modelo seguirá presentando problemas repetitivos.
  - El trabajo en Godot es difícil de considerar completado sin verificación visual en tiempo de ejecución.
  - Sentí que este campo no encaja bien con mis habilidades.
  - A partir de mañana, recopilaré los patrones de trabajo necesarios en Godot para intentar un fine‑tuning propio.
- Reflexión de desarrollo: [docs/retrospectives/2026-06-01.md](docs/es/retrospectives/2026-06-01.md)
- Acta de reunión: [docs/meetings/2026-06-01.md](docs/es/meetings/2026-06-01.md)

</details>

<details>
<summary>mayo de 2026</summary>

### 29 de mayo de 2026

- Organización del entorno de automatización de Qwen Code
  - Sincronizamos el flujo de trabajo `.github` y la ruta de configuración `.qwen` del repositorio original `qwen-code` en la rama `test/ci-verify`.
  - Como el directorio `.qwen` está ignorado, lo incluimos forzadamente con `git add -f .qwen`.
  - Verificamos la configuración de GitHub Actions para revisión de PRs, triage de issues y bot de seguimiento de Qwen.
  - El guardia de repositorio exclusivo `QwenLM/qwen-code` se ajustó en el workflow de automatización de Qwen según el repositorio actual.
- Resumen de la integración de la API de Qwen en RunPod auto‑alojada
  - Según los Secrets de GitHub Actions se requieren `OPENAI_API_KEY`, `OPENAI_BASE_URL` y `OPENAI_MODEL`.
  - `QWEN_CODE_BOT_TOKEN` y `CI_BOT_PAT` son para GitHub PAT, no para la clave de la API del modelo.
- Limpieza de CI
  - Eliminamos los checks de SDK Python y el workflow de E2E Tests que asumen la estructura original de Qwen Code.
  - Nuestro proyecto no contiene `packages/sdk-python`, `npm run build`, `npm run bundle` ni `test:e2e`, por lo que mantener el CI original provocaría fallos.
  - `Idea World CI` se simplificó a `npm ci` + `npm run lint` adaptado al repositorio actual.
  - En el PR #3, tras pasar los últimos lint checks y ejecutar manualmente la revisión de PR de Qwen, se completó el squash merge.
- Investigación del MCP de búsqueda web
  - Revisamos `web-search-mcp`, que ofrece búsquedas en `bing`, `brave` y `duckduckgo`.
  - Referencia: https://github.com/mrkrsl/web-search-mcp
  - Planeamos forkearlo más adelante y personalizar el formato de resultados y el flujo de Qwen Code.
- Problemas detectados al usar el modelo Qwen 3.6
  - Interpretamos erróneamente que la sincronización del workflow `.github` podía lograrse copiando algunos archivos de `.qwen`.
  - Confirmamos que cualquier sincronización de directorios debe validar primero las diferencias origen/destino.
  - La capacidad de buscar resultados en la web mejoró, pero aún se necesita verificación adicional para interpretar esos resultados dentro del contexto de trabajo de código.
- Después de las 14:00, una interrupción de internet desconectó el servidor Qwen de RunPod, deteniendo la verificación automática adicional.
- Reflexión de desarrollo: [docs/retrospectives/2026-05-29.md](docs/es/retrospectives/2026-05-29.md)

### 28 de mayo de 2026

- Creación del proyecto
- Organización del concepto del juego de agricultura
- Recolección y descarga de recursos del juego (132 PNG)
  - Clonar repositorio de GitHub: GuardianofNature, FarmLands, Sproutville, OldTownFarm, claude-farmer
  - Fuente: Sprout Lands (Cup Nooble, CC0), SpriteCook (CC0), Kenney (CC0), CraftPix (Licencia gratuita)
  - Clasificación de recursos: personajes (26), mosaicos (19), objetos (36), interfaz (31)
  - Todos disponibles para uso comercial
- Configuración de la canalización CI/CD: GitHub Actions + reviewdog + ESLint + actionlint
  - Migración de ESLint v9 a configuración plana (`.eslintrc.json` → `eslint.config.js`)
  - Corrección del bug `fail_level` de reviewdog (`errors` → `error`)
  - Revisión de PR con CodeRabbit AI — todas las verificaciones aprobadas (5/5 ✅)
  - Integración con CodeFactor completada — puntuación de código (A~F) evaluada automáticamente
- Integración de herramientas de IA: CodeRabbit + Qwen Code (autoalojado en RunPod)
- LLM: Desarrollo con Qwen 3.6 35B (RunPod)
- Retrospectiva del desarrollo: [docs/retrospectives/2026-05-28.md](docs/es/retrospectives/2026-05-28.md)

</details>

## Estructura de activos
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
