<!-- multilingual-docs: source=README.md lang=es hash=aae611c205fe15290b7cd3281fb0790942b5f3616b11f783de0ed50a6633a69e -->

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

## El juego que originalmente quería crear

El juego que imaginé al principio era una simulación de agricultura. Quería capturar la tranquilidad que sentí en Stardew Valley, la sensación de vivir calmadamente en una granja, y recrear una vida que en la realidad es difícil de lograr, dentro del juego.

Ahora estoy creando primero un modelo y herramientas de Godot para poder hacer ese juego mejor, antes que el propio desarrollo del juego. No es que haya perdido la dirección, sino que el trabajo de base para crear el juego se ha ampliado.

## Intereses actuales

- Recopilación de la documentación oficial de Godot y conversión a JSONL
- Organización de la justificación para la migración de Godot 3 → Godot 4
- Diseño de un conjunto de datos para explicar y convertir código de Godot
- Experimentos con flujos de Retriever, Validator y llamadas a LLM
- Crear herramientas y modelos que luego puedan volver a conectarse con la producción de juegos

## Flujo de desarrollo/automatización

- **LLM**: Experimento basado en Qwen 3.6 35B. Verificando el flujo de clasificación de documentación de Godot, explicación de código y generación de datos de migración
- **Revisión de PR con IA**: Separado de la aplicación CodeRabbit GitHub, importé el flujo de trabajo de qwen-code y lo personalicé para dejar comentarios en los PR
- **API de revisión de PR con IA**: Inicialmente se detuvo por costos, pero se cambió a usar la ruta de OpenRouter free tier con openai/gpt-oss-120b:free y se está reintentando
- **CI estática**: GitHub Actions + ESLint
- **Puntuación de código**: Evaluación automática CodeFactor de la A~F
- **Activos**: Revisión de activos gratuitos/CC0 como Sprout Lands, FarmLands, SpriteCook, Kenney, etc.

## Diario de desarrollo

<details open>
<summary>Julio de 2026</summary>

### 13 de julio de 2026

- Convertí la documentación oficial a JSONL con Markdown → JSONL Converter, aumentando la cantidad recopilada de 1260 a 1281
- Registré del número 33 al 35 con `Qwen Validation Debugger`
- El registro en el motor de búsqueda, la corrección del programa de depuración, el cansancio y la insatisfacción con el diseño del sitio web se combinaron, provocando un fuerte burnout; sentí la necesidad de cambiar tanto el espacio de trabajo como el método
- Redacté un documento de análisis de la estructura del código para distinguir si el problema del `Qwen Validation Debugger` era de prompt, de código o de generación: [docs/observations/2026-07-13-qwen-validation-debugger-code-analysis.md](docs/es/observations/2026-07-13-qwen-validation-debugger-code-analysis.md)
- Hoy solo organicé el `Qwen Validation Debugger`
- Retrospectiva: [docs/retrospectives/2026-07-13.md](docs/es/retrospectives/2026-07-13.md)
</details>

### 12 de julio de 2026

- Desplegué la aplicación de diario de desarrollo multilingüe en producción en Vercel
- Enlace de despliegue: [https://ideaworldlab.vercel.app](https://ideaworldlab.vercel.app)
- Actualmente es el dominio predeterminado de Vercel, y más adelante, al conectar un dominio personalizado, se reemplazará el enlace oficial en el README.
- Con el Convertidor Markdown -> JSONL, aumenté la cantidad de documentos oficiales convertidos a JSONL de 1230 a 1260.
- El día 11 implementé una canalización de traducción automática.
- Retrospectiva: [docs/retrospectives/2026-07-12.md](docs/es/retrospectives/2026-07-12.md)

### 10 de julio de 2026

- Se avanzó la recolección de documentos oficiales JSONL con el Convertidor Markdown → JSONL, pasando de 1180 a 1230 archivos.
- Se constató que la canalización de traducción multilingüe se retrasa más de lo esperado, por lo que la estabilización podría tardar bastante.
- Se probó la canalización de sincronización de documentos multilingües en un repositorio privado, y los criterios establecidos fueron los siguientes.

Criterios de estructura de documentos:
- Se toma el documento en coreano como documento base.
- Los documentos multilingües se ubican en la forma `docs/<lang>/...`.
- Las rutas que estaban directamente bajo `docs/` se consideran documentos base en coreano y se trasladan a `docs/ko/...`.
- Los códigos de idioma no son códigos arbitrarios como `jp`, `ch`, sino códigos estándar como `ja`, `zh`, `pt-BR`.
- El `README.md` raíz se mantiene como documento raíz.
- Las traducciones del README también se tratan como base raíz.
- Se evita que la modificación del `README.md` se propague incorrectamente como una modificación de archivos dentro de `docs/`.
- Se evita que carpetas de idioma existentes como `docs/en`, `docs/ja` se aniden como `docs/ko/en`.
- En pruebas con archivos comprimidos, solo se extraen y reflejan `README` y `docs`.

Criterios de enlaces y rutas:
- Los enlaces internos del README y de `docs` se cambian según el idioma de destino. Por ejemplo, el enlace `docs/ko/...` del README en coreano se convierte en `docs/en/...` en el README en inglés.
- Las rutas relativas entre documentos internos de `docs` también se ajustan al idioma de destino.
- Se asegura que las rutas de imágenes, enlaces a subdirectorios y rutas relativas no se rompan durante la traducción/sincronización.
- Los enlaces de idioma del README se presentan de forma que el usuario perciba que está navegando o cambiando al documento en ese idioma.

Criterios de sincronización automática:
- Cuando se agrega un archivo en `docs/ko`, se crea el archivo correspondiente en los demás idiomas.
- Cuando se elimina un archivo en `docs/ko`, se elimina el archivo correspondiente en los demás idiomas.
- Cuando se modifica un archivo específico en `docs/ko`, solo se vuelve a generar el archivo correspondiente en los demás idiomas.
- No se traduce todo desde cero cada vez.
- Los archivos/idiomas que ya se tradujeron con éxito no se vuelven a traducir.
- No se eliminan los resultados exitosos aunque haya fallos.
- Solo se elimina el archivo que falló y, en la siguiente ejecución, se vuelve a generar ese archivo.
- Se omiten las carpetas de idioma que ya coinciden mediante comparación de número de archivos o archivos de versión simples.
- Los archivos de versión usan un formato sencillo como `v1` o un número, en lugar de JSON/ hash complejos.

Criterios de procesamiento de traducción:
- La traducción se prueba con la API real.
- No se utilizan simulaciones de éxito.
- Se determina el tamaño de los fragmentos (chunks) según los límites oficiales de contexto/salida del modelo.
- Se prioriza cortar la salida de traducción para que no supere `max_tokens` respecto al contexto de entrada.
- Se verifica cada fragmento inmediatamente después de traducirlo.
- Las áreas que fallan en la verificación inmediata se colocan en una cola.
- Sólo los fragmentos fallidos en la cola se vuelven a dividir con mayor profundidad y se re‑traducen/re‑verifican.
- Se evita una arquitectura que solo verifica una vez al final después de combinar todos los fragmentos.

Criterios de verificación:
- Se comprueba que no queden fragmentos en coreano en el resultado traducido.
- Se verifica que no se hayan eliminado espacios.
- Se asegura que la estructura Markdown se mantenga.
- Se verifica que los fences de código, enlaces, imágenes y encabezados se conserven.
- Para idiomas como el chino, cuya longitud disminuye, no se juzga solo por la comparación de longitud.
- Se revisa el producto final leyendo el texto para confirmar que no haya anomalías respecto al original.

Criterios de registro de fallos:
- Se distinguen causas de fallos como `HTTP 429`, `504`, `RemoteDisconnected`, `finish_reason=length`, respuestas vacías, etc.
- Se registran en el log los encabezados de respuesta, cuerpo de respuesta, tiempo de ejecución, nombre del modelo, tamaño de entrada y uso de tokens.
- Un solo fallo no debe detener toda la canalización ni hacer desaparecer los resultados.
- Si los fallos se repiten, primero se analiza la causa.

Criterios de uso de la API de NVIDIA:
- La canalización de traducción se prueba con la API de NVIDIA.
- `gpt-oss-120b` permite un contexto de entrada de hasta 128 k, pero la política de la API de NVIDIA limita la salida a aproximadamente 4096 tokens.
- Aunque se pueda proporcionar una gran entrada, la salida puede truncarse por el límite, por lo que el criterio de fragmentado real se basa en el límite de salida de 4096 tokens.
- Se intentan hasta 40 llamadas por minuto; si ocurre un error, se aplica una política de espera/reintento.

Criterios de codificación rígida:
- Se utilizan reglas estructurales como `docs/<lang>`, marcadores, expresiones regulares de enlaces y análisis de fences de código.
- No se cambian ni eliminan palabras arbitrariamente.
- No se elimina `example.com` arbitrariamente.
- No se registra cada archivo de documento individualmente mediante su ruta.
- No se sustituyen forzadamente expresiones o palabras específicas por otras.

Criterios operacionales:
- Se revisan tanto GitHub Actions como el runner auto‑alojado en Mac.
- En Mac, el flujo incluye commit/push automático al finalizar.
- Se permite visualizar el progreso como en GitHub Actions.
- Se pueden consultar en los logs qué idioma/archivo/fragmento está en proceso.
- Se registran claramente el nombre de la rama, la URL de ejecución, la causa del fallo y el progreso actual.

Separado de la traducción, recientemente descubrí un documento interesante.

- Se revisó [Pollinations APIDOCS.md](https://github.com/pollinations/pollinations/blob/master/APIDOCS.md#text-generation-api)
- Con `curl` se puede obtener una respuesta de texto sin necesidad de una clave API, y parece posible generar imágenes también
- Creo que podríamos experimentar fácilmente sin preocuparnos por crear una clave API ni por facturación
- Primero jugué con esto y, después de usarlo un poco más, pienso publicarlo más adelante

- Se reorganizó la estructura de ranuras JSONL de separación de versiones del **Qwen Validation Debugger**
  - `docs_chunks` se mantiene como evidencia de explicación de código, conservando ranuras para código Godot 3, código Godot 4 y explicaciones no relacionadas
  - En lugar de crear JSONL separados para `api_mapping` y `label_prototypes` de Godot 3 y Godot 4, se combinan ambos códigos en un solo JSONL que sirve como evidencia de conversión `3 → 4`
  - Los valores esperados de validación del JSONL de conversión `3 → 4` son `Sí` para código Godot 3 y `No` para código Godot 4
  - Los valores esperados de validación del JSONL de conversión no relacionada son `No` tanto para código Godot 3 como para Godot 4
- Retrospectiva: [docs/retrospectives/2026-07-10.md](docs/es/retrospectives/2026-07-10.md)

### 8 de julio de 2026

- Con el Conversor Markdown → JSONL se avanzó la recolección de conversiones de documentos oficiales JSONL de 1074 a 1180.
- En la madrugada trabajé con un compañero de SSAFY y conversamos sobre filosofía de IA, astronomía y varias hipótesis, lo que me hizo sentir que mi pensamiento se expandió bastante.
- Conversando con el compañero de SSAFY sobre el tema “¿No será la IA igual que los humanos?”, reflexionamos comparando el aprendizaje de IA y el aprendizaje humano.
  - El proceso de un bebé aprendiendo el mundo a través de sentidos como visión, audición y olfato me recordó al SFT, y la forma en que los padres corrigen al repetir las mismas palabras podría verse como DPO.
  - Imaginé que, si se creara una simulación de IA, podría incluir eventos de IA infantil, IA entrenada, eventos de descendencia/extinción/nacimiento, e incluso eventos naturales como la formación de la Tierra, evolución, meteoritos y terremotos.
  - Si todas las IA tuvieran la misma filosofía y reglas de seguridad, podrían converger a un promedio o colapsar; por eso pienso que se necesita un ecosistema de IA con filosofías y capacidades diferentes.
  - La disminución de la memoria o la demencia en la vejez se puede comparar con las alucinaciones de la IA, y la escritura de diarios/lectura/contextualización se siente como un aprendizaje continuo y corrección de memoria también para los humanos.
- Revisé brevemente los materiales de referencia compartidos por el compañero de SSAFY.
  - [Docusaurus Playground](https://docusaurus.io/docs/playground): página para probar directamente el sitio de documentación de Docusaurus en el navegador.
  - Artículo de Meta Astryx de DesignCompass: artículo sobre el sistema de diseño basado en React + StyleX publicado por Meta. Me llamó la atención que es un sistema de diseño pensado para que los agentes de codificación de IA lo comprendan y lo usen fácilmente.
- Al crecer el README, consideré que la revisión de PR de Qwen podría no captar el contexto real del código porque se ocupa leyendo el cuerpo del README.
- Cambié el flujo de trabajo de revisión de PR de Qwen para excluir `README.md` de la entrada de revisión.
- Registré del número 23 al 32 con `Qwen Validation Debugger`.
- Retrospectiva: [docs/retrospectives/2026-07-08.md](docs/es/retrospectives/2026-07-08.md)

### 7 de julio de 2026

- Mientras traducía ayer, se me ocurrió una idea: ¿qué tal si publico mis retrospectivas, registros de fallos y procesos de pensamiento en Vercel como sitios en 9 idiomas?
- Por ahora es solo una idea que consideraré después de introducir el programa de traducción; por ahora la dejo como una nota de idea.
- Con el Conversor Markdown → JSONL se avanzó la recolección de conversiones de documentos oficiales JSONL de 1040 a 1074.
- Continué con `Qwen Validation Debugger` solo hasta el número 23 después del 22.
- Retrospectiva: [docs/retrospectives/2026-07-07.md](docs/es/retrospectives/2026-07-07.md)

### 6 de julio de 2026

- Decidimos crear un modelo en Godot y, basándonos en él, desarrollar juegos; por eso acordamos registrar las palabras clave diarias en [docs/story/README.md](docs/es/story/README.md).
- Con el Conversor Markdown → JSONL se avanzó la recolección de conversiones de documentos oficiales JSONL de 950 a 1040.
- Con `Qwen Validation Debugger` registré del número 11 al 22 después del 10.
- Intentamos ejecutar el sistema de traducción mediante un workflow de GitHub, pero problemas de límite y tiempos de procesamiento nos obligaron a cambiar a ejecución local en MacBook. Sin embargo, al traducir por fragmentos a veces se obtienen respuestas vacías, por lo que la implementación se retrasó un poco.
- Retrospectiva: [docs/retrospectives/2026-07-06.md](docs/es/retrospectives/2026-07-06.md)

### 5 de julio de 2026

- Después de aplicar una licencia estricta el 4 de julio, no pude dormir bien y reflexioné sobre ello.
- Creé `idea_world` como un repositorio de hobby, pero sentí que la advertencia fuerte no coincidía con la naturaleza del repositorio.
- Aproveché la ocasión para escribir una retrospectiva y reflexionar.
- Con el Conversor Markdown → JSONL se avanzó la recolección de conversiones de documentos oficiales JSONL de 850 a 950.
- Los modelos de endpoint gratuitos de NVIDIA suelen tener un límite de `max_tokens` alrededor de 4096, lo que descubrimos al probar el pipeline de traducción.
- Retrospectiva: [docs/retrospectives/2026-07-05.md](docs/es/retrospectives/2026-07-05.md)

### 4 de julio de 2026

- Tenía un fuerte apego a mi trabajo, así que generé un archivo de licencia para proteger el código/documentación/datos del repositorio.
- La licencia raíz se aplica a mi trabajo original, y la documentación de Godot y los assets externos siguen sus licencias originales; añadí una notificación separada en [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
- En ese momento temía que mi trabajo fuera reempaquetado bajo otro nombre, pero el 5 de julio decidí suavizar la redacción y centrarme en la atribución y notificaciones.
- Próximamente organizaré en masa documentos que acumulen hoja de ruta, retrospectivas, diarios de observación y registros de implementación.
- Basándome en el flujo de traducción de la documentación oficial de GitHub, coloqué temporalmente enlaces multilingües del README en 9 idiomas:
  - Inglés, coreano, japonés, chino simplificado, portugués de Brasil, español, francés, alemán, ruso.
- La pipeline de traducción probada el 3 de julio funcionó razonablemente bien en 4 idiomas; para ampliarla a los 9 será necesario más testing.
- Retrospectiva: [docs/retrospectives/2026-07-04.md](docs/es/retrospectives/2026-07-04.md)

### 3 de julio de 2026

- Vi en Instagram Reels que NVIDIA ofrece una API de modelos en `https://build.nvidia.com/models`.
  - Al día de hoy, el filtro **Free Endpoint** muestra 78 endpoints gratuitos.
  - Es necesario verificar el alcance real de la oferta gratuita, los límites de llamadas y las condiciones de uso por modelo.
  - Evaluaremos cómo integrar esto en el flujo de procesamiento de documentación y datos de Godot.
- Dado que actualmente hay mucha documentación acumulada, planeamos construir un sistema de traducción automática.
  - Primero debemos diseñar un flujo que permita organizar documentación oficial, retrospectivas y documentos de diseño en varios idiomas.
  - El flujo de traducción automática ya está siendo probado en un repositorio privado.
  - La pipeline de traducción usando la API de modelos gratuitos de NVIDIA funciona parcialmente con secretos de workflow de GitHub.
  - Cuando esté completamente estabilizada, la implementaremos; la traducción y sincronización suele llevar bastante tiempo.
- Con el Conversor Markdown → JSONL se avanzó la recolección de conversiones de documentos oficiales JSONL de 737 a 850.
- Con el `Qwen Validation Debugger` creado el 30 de junio, validé hasta el ítem 10 de 50 pruebas.
  - En el ítem 1 observé un caso donde se juzgó como **sí** una alternativa de explicación de código en `docs_chunks` usada como evidencia directa.
  - En los ítems 3, 4 y 7 apareció el problema de que evidencias de migración basadas en Godot 3 también se marcaban como **sí** en código ya adaptado a Godot 4.
  - En el ítem 8 se vio que una alternativa de `docs_chunks` sobre un tema similar se aceptaba como **sí** aunque su comportamiento real difiere del código.
  - En lugar de bloquear ciertas cadenas, se está afinando el prompt de validación para que evalúe con mayor precisión la relación entre el código actual y las candidatas en JSONL.
- Retrospectiva: [docs/retrospectives/2026-07-03.md](docs/es/retrospectives/2026-07-03.md)

### 2 de julio de 2026

- No hay retrospectiva separada
- Con el convertidor Markdown → JSONL se incrementó la recolección de documentos oficiales JSONL de 655 a 737
- Por el momento, planeo publicar registros breves de recolección diaria de esta forma en lugar de grandes implementaciones
- La recolección solo se realiza cuando se activa RunPod

</details>

<details>
<summary>Junio de 2026</summary>

### 30 de junio de 2026

- Fue temporada de la Copa del Mundo, y al ver los partidos no dormí bien, por lo que no pude trabajar mucho
- La conversión Markdown → JSONL en `localhost:8501` está actualmente alrededor de 655 documentos
- Hoy me concentré en crear y pulir una herramienta sencilla de depuración de pruebas de validación, en lugar de una gran recolección/entrenamiento
- Definí la estrategia de la herramienta de depuración de pruebas de validación y desarrollé la herramienta web `Qwen Validation Debugger`
  - Ruta de ejecución: `tools/qwen-validation-debugger`
  - Comando local: `npm run validation-debug:debug`
  - Dirección base: `http://127.0.0.1:8520/`
- El 28 de junio probé crear manualmente fragmentos de código Godot y JSONL con el chatbot Qwen y realicé validaciones de “sí”/“no”
  - Este método demostró ser viable, pero a medida que aumentan los ítems, la copia/pegado y la comparación de resultados se vuelve excesiva
  - En particular, hay que probar las tres tablas `docs_chunks`, `api_mapping` y `label_prototypes`; si es sintaxis común se requieren 6 ranuras, y si se separa por versiones, 12 ranuras, lo que complica mucho la gestión manual
- La herramienta carga como muestra 50 ítems de prueba de Godot y, para cada ítem, hace que Qwen etiquete primero si es sintaxis común o separación Godot 3/4
  - Si es sintaxis común, genera un solo código común
  - Si hay diferencia de versión, genera código para Godot 3 y para Godot 4 por separado
  - Luego crea automáticamente las ranuras JSONL por tabla
- Confirmé nuevamente que no se pueden agrupar `docs_chunks`, `api_mapping` y `label_prototypes` bajo un único “sí/no”
  - `docs_chunks` sirve como evidencia de explicación del código, por lo que si coincide directamente con el código, la respuesta es “sí”
  - `api_mapping` y `label_prototypes` son evidencia de origen de migración; a menudo la respuesta correcta es “no” cuando el código ya está aplicado en Godot 4 o es sintaxis común
  - Por eso dividí los nombres de ranura en: `evidencia de explicación`, `explicación irrelevante`, `requiere conversión`, `ya aplicado`, `común/innecesario`, `conversión irrelevante`
- El cambio más importante al crear la herramienta fue separar el **código base de generación JSONL** del **código objetivo de validación**
  - Inicialmente, los JSONL creados con código Godot 3 se validaban solo contra código Godot 3, y los creados con Godot 4 solo contra Godot 4
  - Pero en la práctica también hay que comprobar si un JSONL basado en Godot 3 produce “no” cuando se aplica al código Godot 4
  - Así que añadí botones separados de `Validación de código Godot 3` y `Validación de código Godot 4` para cada ranura, y guardo los resultados por separado
- Después de crear la herramienta, la productividad de desarrollo mejoró notablemente
  - Antes, tenía que pedir a Qwen el código y el JSONL cada vez, volver a insertarlos en el prompt, validar y comparar mentalmente la respuesta esperada
  - Ahora la selección de ítems, etiquetado, generación de código, generación de JSONL, validación cruzada Godot 3/4 y revisión de prompt/respuesta cruda ocurren en una sola pantalla
  - En lugar de simplemente producir mucho rápido, lo más valioso es que ahora sé con qué criterio se generó y contra qué código se validó, sin confusiones
  - Al repetir los 50 ítems de prueba, el estado que la persona debe recordar disminuye, lo que permite detectar patrones de falla más rápido
- Con esta herramienta puedo ver directamente en pantalla:
  - Qué prompt se envía, cómo se llama la generación/validación masiva de JSONL y en qué orden
  - Cómo se estructuran el prompt de validación y el prompt de solicitud
  - La respuesta esperada está fijada según el etiquetado y la naturaleza de la ranura, evitando confusiones entre “sí” y “no”
  - Los resultados aparecen inmediatamente por ranura, facilitando la identificación rápida de combinaciones de código y JSONL que fallan
  - Incluso si una falla se debe al prompt, el prompt usado queda visible, lo que simplifica su corrección posterior
- Ahora que la herramienta está bastante avanzada, planeo reducir el ritmo, enfocarme en refinar lentamente los criterios de validación en lugar de forzar un aumento de volumen
- Documento de registro: [Estrategia e implementación del Qwen Validation Debugger](docs/es/roadmaps/2026-06-30-validation-debug-strategy.md)
- Retrospectiva: [docs/retrospectives/2026-06-30.md](docs/es/retrospectives/2026-06-30.md)

### 28 de junio de 2026

- Hoy el objetivo es decidir qué flujo elegir entre varias alternativas de búsqueda/validación
  - Manteniendo `chunkText` como entrada tal cual, debemos determinar cómo combinar BM25, búsqueda de texto completo de PostgreSQL, embedding, reranker y el validador de evidencia directa de Qwen
  - Al principio no había un diseño definitivo; se había reunido material sobre los pros y contras de cada método de búsqueda obtenido mediante ChatGPT y los flujos de respuesta `sí`/`no` como referencia
  - Posteriormente, basándonos en simulaciones de cada alternativa y una tabla comparativa integral, se decidió adoptar prioritariamente la estrategia F
  - La estrategia F consiste en conectar `BM25 + embedding + reranker + validador de evidencia directa de Qwen`
  - Es decir, se usa `chunkText` como entrada de búsqueda, se amplían los candidatos con BM25 y embedding, se reordenan con el reranker y, al final, Qwen verifica si el JSONL encontrado constituye una evidencia directa que coincida con el fragmento de código actual
  - La siguiente validación será con Qwen probando 50 ítems en cada tabla: `docs_chunks`, `api_mapping`, `label_prototypes`
  - En cada tabla se tomarán alrededor de 50 muestras, se dividirán en casos relevantes y no relevantes, y se observará cómo difieren las respuestas `sí` y `no` esperadas
  - Esta prueba no solo verifica que la búsqueda funcione, sino que el validador de evidencia directa de Qwen acepte o descarte el JSONL como prueba directa del fragmento de código
  - Al hacerlo manualmente, la cantidad real de pruebas resulta mucho mayor de lo anticipado
  - Se crearon 50 ítems de prueba para Godot, y cada ítem requiere revisar las tres tablas `docs_chunks`, `api_mapping` y `label_prototypes`
  - Si es una función/sintaxis común, se genera un fragmento de código Godot, datos esperados `sí`/`no` para `docs_chunks`, datos esperados `sí`/`no` para `api_mapping` y datos esperados `sí`/`no` para `label_prototypes`; luego se inserta el prompt + código de prueba + los 6 datos para observar el patrón de respuesta
  - Si no es una función común, hay que crear códigos separados para Godot 3 y Godot 4, lo que duplica el trabajo
  - Para resumir los resultados más adelante con métricas de clasificación como F1‑score, será necesario registrar manualmente los resultados true/false de todos los casos
  - Por eso se consideró imposible terminar los 50 ítems en un solo día; el objetivo de hoy se redujo a **5 ítems**
  - Después de completar los 5, en lugar de seguir aumentando la cantidad de pruebas, se cambiará el enfoque a analizar primero los patrones de respuesta `sí`/`no` obtenidos hasta ahora
  - En la práctica se ejecutaron 5 de los 50 ítems
  - Aunque solo fueron 5, se observó que el flujo de respuestas difiere entre el JSONL generado con base en Godot 3 y el generado con base en Godot 4
  - En particular, en código con diferencias de versión, el JSONL de Godot 3 puede producir `sí` al evaluar código de Godot 4 debido a cadenas comunes o evidencia de migración, y viceversa, cuando el JSONL de Godot 4 evalúa código de Godot 3, la mezcla de cadenas source/target puede generar resultados ambiguos
  - Por lo tanto, en pruebas futuras no solo se verificará si las 6 respuestas son `sí`/`no`, sino que primero se distinguirá si se trata de sintaxis común o diferencia de versión, y se registrará la respuesta cruda separando `versión de generación del JSONL` y `versión del código evaluado`
  - Este proceso implica no solo ajustar el prompt de validación, sino también modificar la estrategia de prompting y la de recolección de datos
  - En adelante, al crear JSONL se deberá separar claramente los criterios de recolección/generación para: sintaxis común, evidencia exclusiva de Godot 3, evidencia exclusiva de Godot 4 y evidencia bidireccional de migración
  - Mientras tanto, la conversión de la documentación oficial Markdown → JSONL continúa; hasta hoy se han convertido aproximadamente 600 de los 1 570 documentos Markdown totales
  - Registro de pruebas: [Checklist de pruebas de coincidencia de evidencia de código Godot de Qwen](docs/es/observations/2026-06-28-qwen-godot-code-jsonl-test-checklist.md)
  - Esquema de referencia: [Esquema y uso del JSONL de pruebas de Qwen](docs/es/observations/2026-06-28-qwen-jsonl-schema-reference.md)
  - Nota de investigación: [Memo de alternativas de búsqueda Retriever con ChatGPT](docs/es/observations/2026-06-28-retrieval-alternatives-chatgpt-note.md)
  - Documento de descomposición para referencia: [Documento de descomposición de alternativas de búsqueda Retriever](docs/es/observations/2026-06-28-retrieval-alternatives/README.md)
  - Documentos detallados por alternativa: [A full‑text actual](docs/es/observations/2026-06-28-retrieval-alternatives/02-option-a-current-full-text.md), [B solo BM25](docs/es/observations/2026-06-28-retrieval-alternatives/03-option-b-bm25-only.md), [C solo embedding](docs/es/observations/2026-06-28-retrieval-alternatives/04-option-c-embedding-only.md), [D BM25 + embedding](docs/es/observations/2026-06-28-retrieval-alternatives/05-option-d-bm25-embedding.md), [E perfil de consulta Qwen](docs/es/observations/2026-06-28-retrieval-alternatives/06-option-e-qwen-query-profile.md), [F reranker + validador](docs/es/observations/2026-06-28-retrieval-alternatives/07-option-f-reranker-validator.md)
  - Retrospectiva: [docs/retrospectives/2026-06-28.md](docs/es/retrospectives/2026-06-28.md)

### 27 de junio de 2026

- Al volver a leer el [docs/roadmaps/2026-06-26-source-to-ast-input-flow.md](docs/es/roadmaps/2026-06-26-source-to-ast-input-flow.md) escrito el día 26, consideré que la consistencia del documento era insuficiente
  - En lugar de simplemente añadir contenido, creo que se necesita un documento que, a 27 de junio, reorganice el mismo tema
  - Por eso redacté el [docs/roadmaps/2026-06-27-source-to-ast-input-flow.md](docs/es/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- El documento inicial del día 27 contenía muchas descripciones de objetos y estructuras, lo que dificultaba rastrear cómo fluía realmente la entrada
  - Luego, basándome en la retroalimentación del PR, redefiní la dirección del documento
  - Modifiqué el formato para describir específicamente, en la entrada expandida con `# <ruta relativa>`, qué línea de qué archivo se envía al AST Parser
  - Al estilo de los rangos de líneas E020‑E034 en `player.gd`, organicé el flujo a partir de rangos de líneas reales, mostrando cómo esa parte del texto pasa a la búsqueda del Retriever y a la evaluación del LLM
  - La ruta del archivo sirve solo para rastreo; establecí que en la búsqueda del Retriever solo se incluye el `chunkText` del fragmento de código/texto
- `docs_chunks`, `api_mapping` y `label_prototypes` se buscan de la misma manera, sin tratamiento especial, y el LLM verifica nuevamente los candidatos encontrados
- El objetivo del trabajo de hoy era, antes de la implementación real, fijar por escrito cómo la entrada y la salida se conectan en cada punto, evitando que la IA cambie arbitrariamente los rangos o recurra a explicaciones estructurales abstractas
  - Hoja de ruta: [Flujo de seguimiento de líneas desde la entrada de código hasta AST y Retriever](docs/es/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- Implementé la herramienta web **Source Flow Debugger** para validar el flujo descrito en el documento
  - Se ejecuta localmente en `http://127.0.0.1:8010/` y permite inspeccionar directamente la entrada del proyecto Godot
  - La entrada del proyecto expandida con `# <ruta relativa>` se divide nuevamente por archivos; los `.gd` se tratan como chunks de tipo AST, mientras que `.godot` y `.tscn` se descomponen en chunks directos
  - Con un pequeño proyecto Godot verifiqué que se descompone en `5 files`, `14 chunks`, `AST 9`, `Direct 5`
  - Los archivos de documentación como [README.md](README.md) se excluyen del modo de análisis de origen, y la pantalla muestra que fueron excluidos y por qué
- Añadí una UI de depuración por chunk
  - Debajo de cada chunk coloqué los botones `docs_chunks 검색`, `api_mapping 검색`, `label_prototypes 검색` y `Validate JSONL`
  - En lugar de una casilla de verificación global, la búsqueda por tabla se realiza justo bajo el chunk actual
  - La entrada del Retriever muestra solo `{ "chunkText": "..." }`, excluyendo la ruta del archivo, número de línea y prompt
  - La validación con Qwen se limita a la fase `prompt + chunkText + retrieved JSONL`
- Corrigí los problemas encontrados al usar el depurador web
  - Eliminé la inserción automática de código de ejemplo de Godot al cargar la página
  - Vacío el valor del input de carga al hacer clic, de modo que volver a subir el mismo archivo o carpeta dispare nuevamente el evento `change` del navegador
  - Añadí `cache-control: no-store` a las respuestas de archivos estáticos para que no queden restos de JS antiguo durante el desarrollo
  - En la ruta de búsqueda de PostgreSQL, protegí la llamada `client.end()` para que la limpieza se ejecute de forma segura aun cuando falle la creación/conexión del cliente
- Documenté los resultados de la implementación con capturas de pantalla en un documento separado
- Registro de implementación: [Source Flow Debugger registro de implementación](docs/es/roadmaps/2026-06-27-source-flow-debugger-implementation.md)
- Captura: [Source Flow Debugger Godot pantalla de análisis](docs/es/roadmaps/images/2026-06-27-source-flow-debugger-godot-analysis.png)
- Con base en el estado actual, considero que la descomposición por chunks está razonablemente lograda; el siguiente paso clave será definir cómo ejecutar realmente la búsqueda en la base de datos
  - Necesitamos comprobar, usando solo `chunkText`, qué candidatos JSONL devuelven `docs_chunks`, `api_mapping` y `label_prototypes`
  - También debemos determinar, en la fase de validación con Qwen, cómo decidir si el JSONL encontrado está relacionado con el chunk actual y, de no ser así, descartarlo
- Antes de integrar la búsqueda en la base de datos, experimenté con GPT creando chunks de Godot de demostración y JSONL relacionados o no relacionados, para probar prompts de coincidencia de evidencia
  - Al principio pregunté algo como “¿Este JSONL contiene contenido que corresponde al código fuente? Responde solo sí o no”, y tanto los JSONL relevantes como los irrelevantes respondían “sí”
  - Luego restringí la respuesta a “sí” solo cuando al menos uno de `source_api`, `source_pattern`, `match_terms`, `required_when_seen_in_code` o `before_code` coincidiera exactamente con la cadena del CÓDIGO FUENTE o la llamada a la API
  - Evité que la evaluación se basara en similitud semántica amplia o en conocimientos previos de LLM sobre Godot; la decisión se tomó únicamente con la evidencia textual presente en el JSONL: los relevantes dieron “sí”, los irrelevantes “no”
  - Este experimento mostró que la fase de validación con Qwen después de la búsqueda debe juzgar primero “¿existe evidencia textual directa en el JSONL que coincida con el chunk actual?” en lugar de una mera similitud de significado plausible
- Diario de observación: [Observación de la selección del repositorio de prueba basada en el estado de recolección de JSONL](docs/es/observations/2026-06-27-jsonl-repository-selection-observation.md)
- Diario de observación: [JSONL observación del prompt de coincidencia de evidencia](docs/es/observations/2026-06-27-jsonl-evidence-matching-prompt-observation.md)
  - Retrospectiva: [docs/retrospectives/2026-06-27.md](docs/es/retrospectives/2026-06-27.md)
- Mañana crearé varios conjuntos de demostración de chunks de Godot con JSONL relacionados y no relacionados, para probar repetidamente cómo Qwen genera “sí” o “no” basándose en la evidencia

### 26 de junio de 2026

- Basándome en [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/es/roadmaps/2026-06-25-source-analysis-scoring-architecture.md), estructuré el flujo que lleva el prompt y el código fuente al AST Parser
  - El prompt no es objeto de análisis sintáctico del AST, sino que se separa para orientar la intención del análisis y la dirección de la evaluación del Retriever/LLM
  - El AST Parser recibe el código fuente, la ruta del archivo, el tipo de archivo y metadatos como el hash original, entre otros datos de origen
  - El Retriever debe buscar en la base de datos vectorial usando API, símbolos, identificadores y la intención del prompt extraídos del fragmento de código, no la ruta del archivo
  - El documento escrito hoy necesita ser revisado nuevamente mañana, especialmente para asegurar que los límites entre fragmentos de AST, chunks directos, consultas del Retriever y metadatos de trazado se mantengan consistentes en todo el texto
  - Hoja de ruta: [Flujo que lleva la entrada de código fuente al análisis AST](docs/es/roadmaps/2026-06-26-source-to-ast-input-flow.md)
  - Retrospectiva: [docs/retrospectives/2026-06-26.md](docs/es/retrospectives/2026-06-26.md)

### 25 de junio de 2026

- En el pipeline de análisis de código fuente de Godot, se reorganizó el papel de `docs_chunks`, `api_mapping` y `label_prototypes`.
  - `docs_chunks` se utiliza en el flujo de generación de descripciones de código. Se buscan fragmentos de la documentación oficial basándose en fragmentos de AST/código y prompts, se descartan evidencias irrelevantes y se crea un JSONL de descripciones.
  - `api_mapping` es el objetivo donde se almacena cómo cambiaron los nombres de funciones, clases y símbolos de Godot 3 a Godot 4.
  - `label_prototypes` es el objetivo donde se guardan patrones de transformación para casos en los que no solo cambió el nombre, sino que también cambiaron la forma de usar la función, la composición de argumentos y los patrones de llamada en su totalidad.
- Se estructuró el proceso de analizar proyectos de GitHub o el sistema de archivos local por fragmentos de AST/código, llamar al Retriever necesario y luego invocar Qwen 3.6 bajo demanda.
  - La documentación oficial en Markdown se clasifica según su naturaleza: el cuerpo de la explicación va a `docs_chunks`, los cambios de nombre/símbolo a `api_mapping`, y los cambios de uso/patrón de llamada a `label_prototypes`. Cada uno se guarda como JSONL.
  - Los resultados de búsqueda del Retriever por fragmento, los resultados de validación del LLM y los resultados aprobados por el Validador se almacenan en un flujo JSONL/score DB.
  - Las columnas, el método de agregación y las etiquetas de clasificación de la base de datos de puntuaciones aún no se han definido; por ahora se fija su función solo como repositorio de resultados preliminares antes de la clasificación del sistema de archivos.
  - En el futuro, se utilizará el sistema de archivos clasificado como fuente para diseñar SFT y DPO.
  - Al documentar el método de clasificación del LLM, se detectó que, contrariamente a lo solicitado, el LLM entregaba solo los primeros 3000 caracteres del Markdown en lugar del documento completo; se corrigió para enviar todo el Markdown según el requerimiento original.
  - Esta tarea confirmó nuevamente que la documentación no es solo un registro, sino un proceso de verificación del comportamiento real del código.
  - Durante la conversión de Markdown a JSONL, el servidor RunPod se detuvo inesperadamente; al volver a lanzar la aplicación Streamlit, se observó que el estado previo no se reinicializó y continuó.
  - Tras reiniciar la aplicación, los archivos que estaban en proceso volvieron a `pending`; al reanudar, se reutilizaron los resultados de clasificación existentes y se continuó desde el mismo archivo.
  - Para trabajos de conversión prolongados, se concluyó que es necesario configurar alertas que avisen temprano sobre la finalización o la falta de respuesta del servidor RunPod.
  - Hoja de ruta: [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/es/roadmaps/2026-06-25-source-analysis-scoring-architecture.md)
  - Hoja de ruta: [docs/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md](docs/es/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md)
  - Hoja de ruta: [docs/roadmaps/2026-06-25-qwen-pr-review-workflow.md](docs/es/roadmaps/2026-06-25-qwen-pr-review-workflow.md)
  - Diario de observaciones: [docs/observations/2026-06-25-qwen-markdown-classification-observation.md](docs/es/observations/2026-06-25-qwen-markdown-classification-observation.md)
  - Retrospectiva: [docs/retrospectives/2026-06-25-source-analysis-scoring.md](docs/es/retrospectives/2026-06-25-source-analysis-scoring.md)

### 22 de junio de 2026

- Se añadió la configuración local de PostgreSQL para el clasificador RAG de la documentación oficial de Godot.
  - Se organizó la ejecución de un contenedor `pgvector/pgvector:pg16` mediante Docker Compose.
  - La columna de payload de la base de datos se alineó con los nombres de campo de `docs_chunks.jsonl`, `api_mapping.jsonl` y `label_prototypes.jsonl`.
  - Se definieron las tablas `docs_chunks`, `api_mapping`, `label_prototypes`, `ingest_reports` y los índices para búsquedas por keyword/exact.
  - La columna de embedding se dejó abierta; el índice vectorial real se creará después de confirmar la dimensión del modelo de embeddings mediante una migración separada.
  - Documentación de la configuración DB: [docs/database/2026-06-22-local-postgres-setup.md](docs/es/database/2026-06-22-local-postgres-setup.md)
- Se registró una retrospectiva del proceso de conversión de Markdown a JSONL y la preparación para la inserción en la base de datos local.
  - Se describió el flujo de convertir la documentación oficial de Markdown a un producto intermedio JSONL para previsualizar y validar antes de cargarlo en la base de datos.
  - Se explicó por qué se dividió el resultado en `docs_chunks`, `api_mapping` y `label_prototypes`, y se estructuró de forma que sea fácil de insertar en PostgreSQL local.
  - Retrospectiva: [docs/retrospectives/2026-06-22.md](docs/es/retrospectives/2026-06-22.md)
- Se documentó la razón por la que el repositorio se volvió a poner privado después de haber sido público y se reflexionó sobre la publicación.
  - Aunque la inseguridad sobre el propio nivel de habilidad hacía que la publicación fuera intimidante, se consideró que compartir el registro podría servir de base para otros y acelerar mi propio crecimiento.
  - También se planificó desplegar un endpoint LLM local en un entorno Oracle Cloud con 24 GB de VRAM para integrarlo en la automatización de workflows/PR reviews de GitHub.
  - Debido a la pérdida de la cuenta de Oracle Cloud y la complejidad de la configuración de RunPod, se pospuso la automatización de revisiones de PR basadas en LLM para más adelante.
- Las tareas restantes para hoy se centraron en convertir aproximadamente 1 500 archivos Markdown de la documentación oficial a JSONL y cargarlos en la base de datos local.
  - La conversión de un solo archivo tomó más tiempo de lo esperado, por lo que no está claro si se podrán completar los 1 500 dentro del día.
  - Según los registros actuales, en aproximadamente 1 hora 9 min se procesaron 39 archivos `done` + 4 `deferred`, totalizando 43 archivos.
  - La velocidad media es de ~1,6 min por archivo; para los 1 570 archivos totales se estima que tomará alrededor de 42 horas.
- Dado que es poco probable disponer de tiempo mañana y pasado mañana, se planificó la verificación que se continuará después.
  - Se inyectará el JSONL ya generado en PostgreSQL local y se comprobará que sea searchable.
  - Según el workflow del documento [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/es/roadmaps/2026-06-21-initial-rag-classifier-architecture.md), se probará en un script Python el flujo: source code → AST Parser → Retriever → evidence JSONL → llamada a la API de Qwen 3.6, en una escala reducida.
  - Se revisará periódicamente cómo Qwen 3.6 responde basándose en la evidencia proporcionada por el Retriever.

### 21 de junio de 2026

- Sentí la necesidad de reescribir toda la arquitectura del agente Godot LLM/RAG/SWE  
  - Hasta ahora, los trabajos parciales y los entregables surgieron primero, lo que hizo que el criterio global se tambaleara  
  - Decidí que primero debemos reorganizar toda la arquitectura en conjunto y, después, diseñar por separado la arquitectura detallada de cada paso  
  - Planeo dividir el flujo que va desde la recolección de datos, análisis de la documentación oficial, chunking, RAG, etiquetado, SFT/DPO, hasta el agente SWE en etapas separadas y volver a estructurarlo  
- Documenté el esquema y la arquitectura del clasificador RAG de la documentación oficial de Godot como documento principal de la hoja de ruta  
  - Definí los criterios para convertir los archivos Markdown originales en `outputs/godot_docs_full/pages` a JSONL  
  - Documenté el borrador de las tablas PostgreSQL `docs_chunks`, `api_mapping`, `label_prototypes` y la estrategia de índices  
  - Registré la separación de responsabilidades y el orden de inyección de AST Parser, Retriever, Validator y Qwen 3.6  
  - Hoja de ruta: [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/es/roadmaps/2026-06-21-initial-rag-classifier-architecture.md)  
- Registré como retrospectiva la conversación con Qwen sobre la dirección para implementar un convertidor Markdown → JSONL  
  - Concluí que, más allá de un simple convertidor CLI, se necesita carga web, ingreso de clave API, verificación de diferencias de conversión, validación de esquema y enrutamiento a múltiples tablas  
  - Señalé que un archivo Markdown puede mapearse simultáneamente a `docs_chunks`, `api_mapping` y `label_prototypes`  
  - Retrospectiva: [docs/retrospectives/2026-06-21.md](docs/es/retrospectives/2026-06-21.md)

### 20 de junio de 2026

- Decidimos reflexionar sobre criterios de defensa para evitar la recolección de datos maliciosos durante el proceso de recopilación  
  - Dado que el código o la documentación generados por IA pueden contener transformaciones de código ASCII, caracteres Unicode confusos, caracteres de control invisibles o cadenas ofuscadas, debemos pensar cómo detectarlos y normalizarlos en la fase de recolección  
  - Concluímos que, antes que simplemente acumular muchos datos de GitHub, es crucial establecer primero criterios para filtrar datos maliciosos, contaminados u ofuscados  
- Por problemas de condición, el trabajo podría retrasarse un poco durante un tiempo

### 18 de junio de 2026

- Ayer bebí alrededor de 1 litro de café en una cafetería y hoy me sentí muy mal, lo que me impidió programar adecuadamente  
- Eliminé por completo los entregables de chunking/post‑procesamiento de Godot RAG creados el 17 de junio, considerándolos como línea base  
  - Borré `docs_chunks.jsonl` v1, `docs_chunks_v2.jsonl` v2 y los entregables de catálogo/índice/mapeo de v3/v3.1  
  - También eliminé los scripts preliminares de chunking/post‑procesamiento/validación y el borrador inicial de chat/índice RAG  
  - Dejé `work/godot_rag/` vacío para no usar los entregables incorrectos como referencia  
- Registré la razón de la limpieza como retrospectiva  
  - Determiné que el problema fue haber empezado el chunking antes de analizar suficientemente la estructura de la documentación oficial  
  - El objetivo de basarse en toda la documentación oficial de Godot se desvió hacia “API clave MVP” elegidas arbitrariamente por el LLM y hacia direcciones de codificación rígida, contaminando el proceso  
  - Señalé que, sin mi instrucción, ChatGPT/Codex redujo el alcance arbitrariamente o asumió que había una respuesta antes de que el paso terminara, generando entregables adicionales  
  - Concluí que, cuando se mezclan los productos generados por LLM, candidatos regex, referencias oficiales y reglas aprobadas por el usuario, no pueden usarse como criterio para etiquetadores o clasificadores RAG  
- Volví a registrar las deficiencias de la arquitectura actual  
  - La capa de análisis estático es débil  
  - No hay validación basada en AST/parsers de GDScript  
  - El grafo de dependencias del proyecto Godot es insuficiente  
  - La validación de ejecución/sintaxis es limitada  
  - La taxonomía de etiquetas sigue siendo gruesa  
  - La distinción del provenance entre los productos del LLM y las respuestas verificadas es escasa  
  - El diseño para prevenir fugas y eliminar duplicados es deficiente  
- Reorienté la dirección del próximo trabajo hacia el análisis del origen `godot_docs_full`  
  - En lugar de volver a crear RAG o catálogos, primero analizaremos directamente `outputs/godot_docs_full/pages`  
  - Necesitamos verificar qué estructura Markdown tienen los documentos de referencia de clases, migraciones y tutoriales  
  - Según la estructura de la documentación oficial de Godot, debemos rediseñar qué unidad de chunk usar: por página, por sección o por miembro de API  
  - Concluí que, antes del chunking, debemos definir primero los criterios del informe de validación  
- Retrospectiva de desarrollo: [docs/retrospectives/2026-06-18-godot-rag-reset.md](docs/es/retrospectives/2026-06-18-godot-rag-reset.md)

### 17 de junio de 2026

- Reorganicé la dirección del modelo de codificación de Godot 4 desde el aprendizaje de Q&A simple a la perspectiva de aprendizaje de trayectoria de SWE‑agent
  - Determiné que con solo pequeñas instrucciones Q&A es difícil manejar solicitudes a nivel de proyecto como “Crea un mapa”.
  - Concluí que un agente de codificación real necesita una trayectoria que incluya exploración del repositorio, selección de archivos relevantes, modificación de código, pruebas/validación y generación de parche.
  - Registré palabras clave relacionadas como `Long-context repository-level software engineering agent training`, `SWE-agent trajectory training`.
  - Como casos de referencia, enumeré SWE‑agent trajectories, SWE‑smith, SWE‑Gym, CoderForge‑Preview, ACC, RepoBench/CrossCodeEval/RepoCoder, aiXcoder CoLT, godot‑dodo, wallstoneai dataset.
- Documenté todo el roadmap de desarrollo de Godot LLM con imágenes y texto
  - Organicé el flujo completo en las etapas `Datos → Chatbot RAG de 1ª fase → SFT → DPO → SWE Agent`.
  - Dividí desde la fase de preparación Stage 0 hasta la mejora continua Stage 6, registrando recolección/estructuración de datos, chatbot RAG de 1ª fase, etiquetado de datos, entrenamiento del modelo, desarrollo del SWE Agent y operación/re‑entrenamiento.
  - El punto clave es crear primero un chatbot RAG de 1ª fase como experto en la documentación de Godot, usarlo para etiquetar y procesar datos de GitHub, y luego expandir a entrenamiento del modelo y SWE Agent.
- Añadí una nota sobre la estructura de generación de datos basada en el juez RAG de Godot
  - En lugar de delegar la decisión final de la etiqueta al LLM, la etiqueta y la verificación son determinadas por una tubería del sistema.
  - El LLM solo asume roles de asistencia generativa, como código corregido, explicaciones, preguntas/respuestas SFT, respuestas negativas DPO y borradores de parche.
  - Documenté el flujo que parte de la base de datos de mapeo API, la base de datos vectorial de documentación oficial y la base de datos de prototipos de etiquetas, pasando por extracción de símbolos, búsqueda, puntuación de etiquetas y ensamblaje/validación de JSONL.
  - Clasifiqué los conjuntos de datos objetivo en ocho categorías: clasificación de versiones, mapeo API, corrección de migración, instrucción SFT, preferencia DPO, explorador de repositorios, generación de parches y verificación de metadatos.
- Registré en una nota separada el flujo MVP que parte del juez RAG de Godot hacia el modelo de codificación Qwen 3.6
  - Documenté el proceso desde la preparación del documento original `godot_docs_full.zip`, el chunking inicial con `chunk_docs.py`, el post‑procesamiento específico de Godot y la construcción de la infraestructura de búsqueda local.
  - Combino Vector DB, Keyword Index, Reranker, API Mapping DB y Label Prototype DB para que el sistema decida las etiquetas.
  - Después de estructurar los datos de GitHub, ejecuto el juez RAG y separo el rol del LLM a asistencia generativa (código corregido, explicaciones, muestras QA, etc.).
  - En el SFT inicial de Qwen 3.6, el objetivo es priorizar Godot 4, salida básica de GDScript y rechazo de la API de Godot 3; luego se continúa con DPO y expansión a SWE.
- Resolví el problema de reflejo del “grass” de GitHub ajustando la configuración de autor/email de Git
  - Cambié la configuración global de Git a `yyeongjin <appsky1888@gmail.com>`.
  - Detecté que los correos de autor/committer en el historial `main` estaban mezclados entre correo local, correo de Naver y noreply de GitHub.
  - Uniformé autor/committer del historial `main` a `yyeongjin <appsky1888@gmail.com>` y lo empujé al remoto.
  - Guardé el estado previo a la reescritura en la rama de respaldo local `backup/before-author-email-rewrite-2026-06-17`.
- Documentos registrados
  - Nota de investigación: [docs/research-notes/2026-06-17-swe-agent-trajectory-keywords.md](docs/es/research-notes/2026-06-17-swe-agent-trajectory-keywords.md)
  - Nota de investigación: [docs/research-notes/2026-06-17-godot-rag-labeler-data-generation.md](docs/es/research-notes/2026-06-17-godot-rag-labeler-data-generation.md)
  - Nota de investigación: [docs/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md](docs/es/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md)
  - Roadmap: [docs/roadmaps/2026-06-17-godot-llm-roadmap.md](docs/es/roadmaps/2026-06-17-godot-llm-roadmap.md)
  - Retrospectiva de desarrollo: [docs/retrospectives/2026-06-17-godot-rag-judge.md](docs/es/retrospectives/2026-06-17-godot-rag-judge.md)

### 14 de junio de 2026

- En el autobús hacia Seúl, volví a organizar mis dudas sobre el conjunto de datos/pipeline RAG de Godot 4
  - Antes pensaba en rastrear la documentación oficial de Godot, convertir proyectos de GitHub a formatos `md` y `jsonl`, y usar un chatbot RAG para determinar si era Godot 3 o 4.
  - Pero surgió la duda de si todo el contexto del proyecto y los fragmentos de documentación oficial encontrados podrían caber en el contexto de entrada del modelo de una sola vez.
- Reflexioné sobre los límites del contexto de entrada al crear un chatbot RAG
  - Un proyecto de GitHub incluye README, estructura de directorios, varios archivos `.gd`, archivos de escena y rutas de recursos.
  - Si a eso se añaden los documentos oficiales obtenidos mediante RAG, el input se vuelve muy grande; por eso, diseñar qué archivos y fragmentos seleccionar es más importante que simplemente acumular documentos.
- Analicé la forma del conjunto de datos de preguntas/respuestas
  - Una solicitud como “Crea un mapa” no siempre se resuelve con una sola pieza de código.
  - En la práctica se requieren varios pasos de razonamiento: comprender la estructura del proyecto, identificar los assets a usar, analizar el estilo de código existente, revisar la sintaxis de Godot 4 y decidir qué archivos modificar.
  - Por ello, me cuestioné si basta con incluir solo el código final en el dataset de instrucciones o si también se debe registrar el proceso de exploración y decisión.
- Consideré la posibilidad de que el peso de Python vuelva a dominar al procesar por chunks
  - Incluso si se pide “Haz un mapa con Godot 4”, el modelo podría volver a priorizar pesos pre‑entrenados centrados en Python al leer el proyecto y los documentos por chunks.
  - Sentí la necesidad de inyectar fuertemente el contexto de Godot 4 al inicio del prompt y filtrar más estrictamente en la fase de pre‑procesamiento para evitar que código de Godot 3 o respuestas al estilo Python se mezclen.
- Resumen del día
  - RAG o crawling por sí solos no son la solución; lo esencial es diseñar qué contexto leerá el modelo y cómo tomará decisiones a partir de una solicitud real.
  - Dividiremos el contexto del proyecto por archivo/rol/dependencia y, en los datos de instrucción, incluiremos no solo la respuesta final sino también, cuando sea necesario, el flujo de exploración y juicio.
  - Es necesario diseñar con mayor rigor los prompts, etiquetas, filtros y criterios de datos preferidos para que el contexto de Godot 4 no se diluya durante el razonamiento.
- Retrospectiva de desarrollo: [docs/retrospectives/2026-06-14.md](docs/es/retrospectives/2026-06-14.md)

### 12 de junio de 2026

- Decidí volver a escribir una retrospectiva de desarrollo después de mucho tiempo
  - Durante ese tiempo, el deseo de dejar solo registros perfectos me hizo posponer la escritura
  - Para dejar de forma significativa los intentos y reflexiones de los últimos aproximadamente 10 días, organicé la investigación y el diseño de arquitectura para crear un modelo de codificación especializado en Godot
- Realicé un experimento para reducir el costo de RunPod desplegando un modelo de la familia Qwen en mi PC local
  - Intenté ejecutar un modelo de 9 B en WSL con una RTX 3060
  - Sin embargo, los problemas de velocidad de conexión y latencia fueron graves, y antes de generar una respuesta real el proceso de razonamiento tardaba más de 5 min, por lo que suspendí el experimento local
- Investigué la forma de recopilar datasets para entrenar un modelo especializado en Godot
  - Verifiqué el dataset [`wallstoneai/godot-gdscript-dataset`](https://huggingface.co/datasets/wallstoneai/godot-gdscript-dataset) de Hugging Face como referencia
  - Analicé con Gemini cómo se había creado ese dataset
  - La clave consistía en combinar, a nivel de repositorio de GitHub, el [README.md](README.md), los archivos `.gd` y la estructura del proyecto en un solo texto, y usar el archivo de configuración `project.godot` y las diferencias de sintaxis de GDScript para clasificar versiones 3/4 de Godot
  - En particular, al aprovechar pistas por versión como `config_version`, `config/features`, `onready var`, `@onready`, `KinematicBody`, `CharacterBody3D`, se obtuvo la visión de que incluso lenguajes poco comunes sin archivos de dependencias basados en JSON pueden filtrarse por versión
- Vi un video de fine‑tuning sobre el lenguaje de programación clásico OPL para comprender el flujo de fine‑tuning
  - Referencia: https://www.youtube.com/watch?v=5wGD92ktQL4
  - Sin embargo, sentí que recopilar el dataset y convertirlo en un formato entrenable son problemas distintos
- Pregunté al coach de SSAFY cómo recopilar eficazmente datos de lenguajes poco comunes de una versión específica
  - Me respondieron que el dataset de Godot que había revisado se asemeja más a un dataset de código bruto que a un dataset de preguntas y respuestas para entrenamiento de asistentes
  - Para crear un producto tipo chatbot, es mejor generar pares pregunta/respuesta con un LLM y procesarlos como dataset de instrucciones, en lugar de usar los datos crudos tal cual
  - Sin este proceso, un pedido como “diseña un mapa” probablemente sería respondido con la solución centrada en Python que el modelo ya ha aprendido mucho
- Evalué como candidato de dataset de instrucciones [`ise-uiuc/Magicoder-Evol-Instruct-110K`](https://huggingface.co/datasets/ise-uiuc/Magicoder-Evol-Instruct-110K)
  - La mayor parte está escrita en Python, por lo que no es adecuada para usar directamente como datos de entrenamiento exclusivos de Godot 4
  - Me pregunté “¿Podría hacer que el modelo responda sobre Godot sin mencionar Godot?”, pero concluí que, dado el gran peso del modelo en Python, proporcionar explícitamente el contexto `Godot` en la pregunta aumenta la probabilidad de obtener la respuesta correcta
- Consulté a un senior de la universidad sobre RAG y la dirección del prompting
  - Me aconsejaron que, en lugar de inyectar todos los datos al modelo, sería más realista crear una estructura de búsqueda vectorial basada en documentos Markdown y guiar al modelo a buscar la información necesaria
  - Re‑indexar documentos masivos es costoso y lleva tiempo, por lo que en esta etapa una arquitectura basada en búsqueda/prompting puede ser más adecuada que el entrenamiento
- Diseñé la arquitectura inicial para crear un modelo de codificación especializado en Godot
  - Inicialmente pensé en una estructura simple: `recopilación de dataset → generación de dataset de preguntas/respuestas → entrenamiento del modelo`
  - Pero surgió el problema de que, para filtrar y generar datos correctos, era necesario comprender a fondo los cambios de Godot 3 a Godot 4
  - Temía que códigos de Godot 3, Python o APIs antiguas se mezclaran en los datos de respuesta, por lo que reconsideré la arquitectura
- Propuse una estructura que coloca un chatbot RAG basado en la documentación oficial al frente para la clasificación y conversión de versiones Godot 3/4
  - La idea es rastrear la documentación oficial de migración de Godot y la documentación de Godot 4, crear un chatbot RAG y usarlo para determinar si los datos recopilados pertenecen a Godot 3 o a Godot 4
  - Luego, solo los datos identificados como Godot 4 se procesarían como dataset de instrucciones
- Obtuve más ideas de ChatGPT sobre la dirección del entrenamiento SFT/DPO
  - En SFT se pueden crear tareas como clasificación Godot 3/4, conversión Godot 3 → 4, generación de código Godot 4, corrección de errores en Godot 4, rechazo/corrección de API de Godot 3, etc.
  - En DPO/Preference se puede construir datos de preferencia con `respuesta mala = respuesta con código Godot 3 mezclado`, `respuesta buena = respuesta pura de código Godot 4`
- Utilicé [`unclecode/crawl4ai`](https://github.com/unclecode/crawl4ai) para rastrear la documentación oficial de Godot
  - Documento inicial: https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.html
  - Rastreé y documenté casi 1 500 páginas, incluyendo la documentación oficial de Godot 4, la guía de migración de Godot 3 → 4, la referencia de clases de Godot 4 y los tutoriales de Godot 4
  - Aunque parecía mucho, representaba solo alrededor del 3 % del contexto total del modelo
- Pedí a un senior de la universidad más consejo sobre el cuello de botella de I/O de disco en la tubería de almacenamiento y entrenamiento de datos
  - Me recomendaron que, en lugar de hacer fine‑tuning en tiempo real, es mejor procesar la adquisición y el pre/post‑procesamiento de datos lo más cerca posible del tiempo real, y ejecutar el entrenamiento de forma batch
  - Decidimos considerar un procesamiento batch basado en métricas, ejecutando aprendizaje reforzado o fine‑tuning cuando el dataset supera cierto umbral
  - Como el costo de re‑indexado es estructuralmente difícil de eliminar, la estabilidad de la tubería de adquisición y procesamiento de datos es más importante que la latencia del entrenamiento
- Dirección general actual
  - Rastrear la documentación oficial y construir una base de conocimiento RAG basada en Godot 4
  - Recopilar proyectos de Godot en GitHub y combinar README, estructura del proyecto y archivos GDScript por repositorio
  - Filtrado inicial usando la configuración `project.godot` y las diferencias de sintaxis entre Godot 3/4
  - Usar el chatbot RAG para determinar si el contenido es Godot 3/4, si usa APIs antiguas y su idoneidad para Godot 4
  - Generar datos de instrucción/respuesta a partir de los datos filtrados como Godot 4
  - Entrenar el modelo de codificación Godot 4 con datos SFT y DPO/Preference
- Retrospectiva
  - En los últimos 10 días, al intentar dejar solo los resultados terminados, no logré registrar el proceso
  - Sin embargo, los experimentos fallidos, los puntos bloqueados y los cambios de criterio a mitad de camino son los registros que realmente guían la siguiente dirección
  - En adelante, en lugar de buscar solo resultados perfectos, mantendré un registro continuo de intentos y decisiones para seguir mejorando
- Retrospectiva de desarrollo: [docs/retrospectives/2026-06-12.md](docs/es/retrospectives/2026-06-12.md)

### 2 de junio de 2026

- Decidimos probar de nuevo el modelo asistente de trabajo de Godot [`bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit`](https://huggingface.co/bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit)
  - Sin embargo, dicho modelo carece de capacidad de interpretación de imágenes, por lo que se organizará para que Codex asuma el papel de asistente que verifica y interpreta directamente las imágenes de los recursos
  - Codex guardará en [assets/ASSET_LABELS.md](assets/ASSET_LABELS.md) la ruta del recurso, el tamaño en píxeles, el uso, si está duplicado y advertencias, todo en inglés
  - Se planea que Qwen, al seleccionar recursos en Godot, consulte la descripción documentada del recurso en lugar de abrir directamente el PNG
- Desde Qwen, investigamos candidatos de Reddit MCP a través de `web-search-mcp` y añadimos [`karanb192/reddit-mcp-buddy`](https://github.com/karanb192/reddit-mcp-buddy)
  - Se experimentará conectar el flujo de búsqueda/investigación de Reddit como MCP para encontrar más fácilmente casos de la comunidad o material de solución de problemas relacionados con Godot
- Revisamos el proyecto de referencia [`noonghunna/club-3090`](https://github.com/noonghunna/club-3090) para ejecutar el modelo localmente
  - Se evaluará si puede servir como guía para simplificar la configuración de ejecución del modelo en entornos GPU/servidor locales
- Como candidato para experimentos de fine‑tuning/entrenamiento, revisamos [`hiyouga/LLaMA-Factory`](https://github.com/hiyouga/LLaMA-Factory)
  - En el futuro, si se acumulan patrones de trabajo o casos de falla en Godot que requieran adaptación o ajuste del modelo, se probará esta herramienta
- `qwen2.5-coder` mostró respuestas diferentes según se ejecutara con vLLM o llama.cpp
  - En llama.cpp, la llamada a herramientas de Qwen Code no se conectó correctamente, generando textos como `<function=glob>`
  - En vLLM la posibilidad de llamadas a herramientas es mayor, pero en los experimentos actuales ninguno condujo a una corrección de código estable
  - La combinación actual de modelo/servicio carece de la capacidad de comprender y reparar el contexto completo del proyecto; sin embargo, se considerará como un desafío de fine‑tuning y alineación de entorno en lugar de abandonarlo
  - El objetivo es convertir a Qwen en un agente de codificación que no solo asista de forma limitada, sino que también realice correcciones de código reales
- Investigaremos más sobre AlphaEvolve, mencionado por el coach, y decidiremos si incorporarlo al flujo de experimentación/optimización del proyecto
- Reflexión de desarrollo: [docs/retrospectives/2026-06-02.md](docs/es/retrospectives/2026-06-02.md)

### 1 de junio de 2026

- Ejecutamos el proyecto Godot y verificamos el resultado de la generación del mapa
  - El trabajo práctico de hoy se centró en correr Godot y observar el estado del mapa
  - El modelo no pudo interpretar de forma fiable las imágenes y la salida visual, lo que dificultó juzgar mejoras al mapa
- Personalizamos el MCP de búsqueda web en un repositorio privado
  - Ajustamos `web-search-mcp` para que coincida con el flujo de búsqueda y la salida deseada
  - En herramientas distintas a Qwen Code, la usabilidad del MCP de búsqueda web resultó menos satisfactoria de lo esperado, generando frustración
- Pruebas comparativas entre Qwen Code, Codex y OpenCode
  - Qwen Code repite respuestas y reintenta planes con frecuencia
  - Codex y OpenCode muestran limitaciones al comprender el contexto de Godot y al interpretar imágenes
  - Algunas herramientas fallan al planificar y los sub‑agentes de investigación consultan el sistema de archivos, rompiendo el flujo
- Experimentos con modelo especializado en Godot
  - Modelo Hugging Face `bekoozkan/godot-gemma-4-e4b-it-GGUF` usado en RunPod
  - Referencia: https://huggingface.co/bekoozkan/godot-gemma-4-e4b-it-GGUF
  - Varios modelos tienden a proponer patrones de código de versiones anteriores de Godot; por eso se probó un modelo especializado
  - Sin embargo, este modelo especializado tiene pocos parámetros y comprensión de contexto limitada, por lo que no resultó tan estable como se esperaba
- Reflexión sobre el uso de herramientas de IA
  - Qwen Code parece que, sin un ajuste fino según la documentación, cualquier modelo seguirá presentando problemas repetitivos
  - El trabajo en Godot es difícil de considerar completado sin verificación visual en tiempo de ejecución
  - Dejé la impresión de que este campo no encaja bien conmigo
  - A partir de mañana, recopilaré los patrones de trabajo necesarios en Godot para intentar un fine‑tuning
- Reflexión de desarrollo: [docs/retrospectives/2026-06-01.md](docs/es/retrospectives/2026-06-01.md)
- Acta de reunión: [docs/meetings/2026-06-01.md](docs/es/meetings/2026-06-01.md)

</details>

<details>
<summary>mayo de 2026</summary>

### 29 de mayo de 2026

- Organización del entorno de automatización de Qwen Code
  - Sincronizamos el flujo de trabajo `.github` y la ruta de configuración `.qwen` del `qwen-code` original en la rama `test/ci-verify`
  - El directorio `.qwen` está ignorado, por lo que se incluye obligatoriamente con `git add -f .qwen`
  - Verificamos la configuración de GitHub Actions para revisión de PR de Qwen, triage de issues y bot de seguimiento
  - El guardia de repositorio exclusivo `QwenLM/qwen-code` se ajustó en el workflow de automatización de Qwen según el repositorio actual
- Resumen de la integración de la API de Qwen auto‑alojada en RunPod
  - Según los Secrets de GitHub Actions, se requieren `OPENAI_API_KEY`, `OPENAI_BASE_URL`, `OPENAI_MODEL`
  - `QWEN_CODE_BOT_TOKEN` y `CI_BOT_PAT` son para GitHub PAT, no claves de API del modelo
- Limpieza de CI
  - Eliminamos el chequeo SDK Python y el workflow de E2E Tests que asumen la estructura original de Qwen Code
  - Nuestro proyecto no tiene `packages/sdk-python`, `npm run build`, `npm run bundle` ni `test:e2e`, por lo que mantener el CI original provocaría fallos
  - `Idea World CI` se simplificó a `npm ci` + `npm run lint` adaptado al repositorio actual
  - En PR #3, tras pasar la última revisión de lint y la ejecución manual de la revisión de PR de Qwen, se completó el squash merge
- Investigación de MCP de búsqueda web
  - Revisamos `web-search-mcp`, que ofrece búsquedas en `bing`, `brave` y `duckduckgo`
  - Referencia: https://github.com/mrkrsl/web-search-mcp
  - Planeamos forkearlo más adelante para personalizar el formato de resultados y alinearlo con el flujo de Qwen Code
- Problemas detectados al usar el modelo Qwen 3.6
  - Interpretamos erróneamente la necesidad de sincronizar el flujo `.github` copiando algunos archivos de `.qwen`
  - Confirmamos que cuanto más simple es la sincronización de directorios, más importante es validar primero el diff entre origen y destino
  - La capacidad de encontrar resultados de búsqueda mejoró, pero la interpretación de esos resultados dentro del contexto de trabajo de código aún requiere validación adicional
- Después de las 2 p.m., una interrupción de internet desconectó el servidor Qwen de RunPod, deteniendo la verificación automática adicional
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
  - Corrección del bug de `fail_level` en reviewdog (`errors` → `error`)
  - Revisión de PR con CodeRabbit AI — todas las verificaciones aprobadas (5/5 ✅)
  - Integración con CodeFactor completada — evaluación automática de la puntuación del código (A~F)
- Integración de herramientas de IA: CodeRabbit + Qwen Code (autoalojado en RunPod)
- LLM: desarrollo con Qwen 3.6 35B (RunPod)
- Reflexión del desarrollo: [docs/retrospectives/2026-05-28.md](docs/es/retrospectives/2026-05-28.md)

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
