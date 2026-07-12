<!-- multilingual-docs: source=README.md lang=es hash=8d55b7fba3f3991face81fcc8e8688e7f229aa734777a993fdf3fc0472456ce0 -->

# Idea World Lab

[Coreano](README.md) | [English](README.en.md) | [日本語](README.ja.md) | [中文](README.zh.md) | [Português (BR)](README.pt-BR.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Русский](README.ru.md)

> Un laboratorio personal que experimenta y registra con Godot, recopilación de datos y creación de herramientas para crear `idea_world`.

## Dirección del repositorio

Al principio comenzó como un repositorio para crear juegos. Quería implementar en el juego escenas que me gustaría probar en la vida real, como una simulación de agricultura.

Ahora ese proceso se ha ampliado a comprender mejor Godot, y a crear herramientas que expliquen, corrijan y transformen el código de Godot. Finalmente, con esa experiencia y esas herramientas, quiero crear también mi `idea_world`.

Por eso este repositorio se asemeja a un `idea_world_lab`. No es simplemente un lugar donde se dejan pasar ideas, sino un espacio de trabajo donde se registran experimentos, retrospectivas, arquitectura, recopilación de datos, preparación de entrenamiento de modelos y direcciones de desarrollo de juegos necesarios para crear `idea_world`.

Sin embargo, no es un repositorio que pretenda verse como un producto terminado. Incluye experimentos fallidos y decisiones vacilantes, y sirve como un espacio para dejar constancia de cómo pienso y corrijo mis ideas.

## Naturaleza del proyecto

No queremos que este proyecto sea solo un ejemplo de RAG que simplemente copia la documentación de Godot. Recopilamos material basado en la documentación oficial, conservamos el texto original, separamos la función de tabla, emparejamos las fuentes, añadimos un validador y registramos el flujo de producción verificando fallos con un depurador.

Los documentos oficiales de Godot y los recursos externos dentro del repositorio siguen la licencia original y se notifican por separado. Las reflexiones, diagramas, capturas de pantalla, flujos de validación, el orden de las explicaciones y los registros de diseño de herramientas son trabajos creados directamente por nosotros.

Este proyecto no pretende monopolizar el concepto abstracto de RAG. Queremos aprender y compartir dentro del ecosistema de código abierto, pero dejando claramente la fuente y el contexto de los registros de fallos y los flujos de diseño que hemos experimentado.

Las licencias y las fuentes de los materiales externos se organizan por separado en [LICENSE](LICENSE) y [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Juego que originalmente quería crear

El juego que imaginé al principio era una simulación de agricultura familiar. Quería recrear la tranquilidad que sentí en Stardew Valley, la sensación de vivir calmadamente en una granja, y una vida que en la realidad es difícil de experimentar de inmediato, todo dentro del juego.

Ahora, en lugar de centrarme en la creación del juego en sí, estoy desarrollando primero el modelo y las herramientas de Godot que permitan crear ese juego de manera más eficaz. No es que la dirección se haya perdido, sino que se ha ampliado a trabajos de base necesarios para crear el juego.

## Intereses actuales

- Recopilación de la documentación oficial de Godot y conversión a JSONL
- Organización de la evidencia para la migración de Godot 3 → Godot 4
- Diseño de conjuntos de datos para explicación y conversión de código de Godot
- Experimentos con flujos de llamada de Retriever, Validator y LLM
- Creación de herramientas y modelos que puedan volver a conectarse con la producción de juegos en el futuro

## Flujo de desarrollo/automatización

- **LLM**: Experimento basado en Qwen 3.6 35B. Validando flujos de clasificación de documentación de Godot, explicación de código y generación de datos de migración
- **AI PR review**: Separado de la aplicación CodeRabbit GitHub App, importo el workflow de qwen-code y lo personalizo a mi gusto para experimentar el flujo de dejar comentarios en los PR
- **AI PR review API**: Inicialmente se detuvo por costos, pero se reintentó cambiando a la ruta que usa openai/gpt-oss-120b:free en el nivel gratuito de OpenRouter
- **Static CI**: GitHub Actions + ESLint
- **Puntuación de código**: Evaluación automática CodeFactor de A~F
- **Activos**: Revisión de activos gratuitos/CC0 como Sprout Lands, FarmLands, SpriteCook, Kenney, entre otros

## Desarrollo del diario

<details open>
<summary>Julio de 2026</summary>

### 12 de julio de 2026

- Desplegué la aplicación de diario de desarrollo multilingüe en Vercel en producción
- Enlace de despliegue: [https://ideaworldlab.vercel.app](https://ideaworldlab.vercel.app)
- Actualmente es el dominio predeterminado de Vercel y, más adelante, al conectar un dominio personalizado, se reemplazará el enlace oficial en el README
- Convertí la documentación oficial de Markdown a JSONL, aumentando la cantidad recopilada de 1230 a 1260 entradas
- El 11 introduje una canalización de traducción automática
- Retrospectiva: [docs/retrospectives/2026-07-12.md](docs/es/retrospectives/2026-07-12.md)
</details>

### 10 de julio de 2026

- Con el **Markdown → JSONL Converter** se incrementó la recolección de documentos oficiales JSONL de 1 180 a 1 230.
- El pipeline de traducción multilingüe se retrasó más de lo esperado, confirmando que la estabilización puede requerir tiempo adicional.
- Se probó el pipeline de sincronización de documentos multilingües en un repositorio privado, estableciendo los siguientes criterios.

#### Criterios de estructura de documentos
- El documento en coreano se toma como documento base.
- Los documentos en otros idiomas se ubican bajo la forma `docs/<lang>/...`.
- Las rutas que estaban directamente bajo `docs/` se consideran documentos base en coreano y se trasladan a `docs/ko/...`.
- Los códigos de idioma deben ser estándares (p. ej., `ja`, `zh`, `pt-BR`) y no códigos arbitrarios como `jp` o `ch`.
- El `README.md` en la raíz se mantiene como documento raíz.
- Las traducciones del README también se tratan como documentos raíz.
- Evitar que la modificación del `README.md` se propague erróneamente a archivos dentro de `docs/`.
- Evitar que carpetas de idioma existentes como `docs/en`, `docs/ja` se aniden (p. ej., `docs/ko/en`).
- En pruebas con archivos comprimidos, solo se extraen y aplican cambios a `README` y `docs`.

#### Criterios de enlaces y rutas
- Los enlaces internos en el README y dentro de `docs` se adaptan al idioma de destino. Por ejemplo, el enlace `docs/ko/...` en el README coreano se cambia a `docs/en/...` en el README en inglés.
- Las rutas relativas entre documentos dentro de `docs` también se actualizan según el idioma de destino.
- Mantener intactas las rutas de imágenes, enlaces a subdirectorios y rutas relativas durante la traducción/sincronización.
- Los enlaces de idioma en el README deben presentarse de forma que el usuario perciba que está cambiando o navegando al documento en ese idioma.

#### Criterios de sincronización automática
- Cuando se agrega un archivo en `docs/ko`, se crea el archivo correspondiente en los demás idiomas.
- Cuando se elimina un archivo en `docs/ko`, se elimina también en los demás idiomas.
- Cuando se modifica un archivo específico en `docs/ko`, solo los archivos correspondientes en los demás idiomas se marcan para regeneración.
- No se traduce todo desde cero en cada ejecución.
- Los archivos/idiomas que ya se tradujeron con éxito no se vuelven a traducir.
- Los resultados exitosos no se eliminan aunque haya fallos posteriores.
- Solo se eliminan los archivos fallidos y se vuelven a generar en la siguiente ejecución.
- Se omiten las carpetas de idioma que ya coinciden mediante comparación de número de archivos o archivos de versión simples.
- Los archivos de versión usan formas simples como `v1` o un número, en lugar de JSON/ hashes complejos.

#### Criterios de procesamiento de traducción
- Las traducciones se prueban con la API real.
- No se utilizan respuestas simuladas de éxito.
- Se determina el tamaño de los fragmentos (chunks) según los límites oficiales de contexto/salida del modelo.
- Se prioriza truncar la salida para que la traducción no supere `max_tokens` más que el contexto de entrada.
- Cada fragmento se verifica inmediatamente después de traducirlo.
- Las áreas que fallan en la verificación se colocan en una cola.
- Los fragmentos fallidos en la cola se subdividen aumentando la profundidad y se vuelven a traducir y verificar.
- Se evita la estrategia de verificar todo al final después de concatenar todos los fragmentos.

#### Criterios de verificación
- Comprobar que no quede texto en coreano en el resultado traducido.
- Verificar que no se hayan eliminado espacios en blanco.
- Confirmar que la estructura Markdown se conserve.
- Asegurarse de que los bloques de código, enlaces, imágenes y encabezados permanezcan intactos.
- No juzgar únicamente por la longitud en idiomas que tienden a ser más cortos, como el chino.
- Revisar manualmente el producto final para detectar anomalías respecto al original.

#### Criterios de registro de fallos
- Diferenciar causas de fallos como `HTTP 429`, `504`, `RemoteDisconnected`, `finish_reason=length`, respuestas vacías, etc.
- Registrar encabezados de respuesta, cuerpo, tiempo de ejecución, modelo, tamaño de entrada y consumo de tokens.
- Evitar que un solo fallo detenga todo el pipeline o elimine los resultados generados.
- Analizar la causa raíz si los fallos se repiten.

#### Criterios de uso de la API de NVIDIA
- El pipeline de traducción se prueba con la API de NVIDIA.
- `gpt-oss-120b` permite hasta 128 k de contexto de entrada, pero la política de NVIDIA limita la salida a aproximadamente 4 096 tokens.
- Aunque se pueda enviar gran cantidad de entrada, la salida puede truncarse; por ello, el límite práctico del fragmento es la restricción de 4 096 tokens de salida.
- Se intentan 40 llamadas por minuto; ante errores se aplican políticas de espera y reintento.

#### Criterios de codificación rígida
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
- Se registran claramente el nombre de la rama, URL de ejecución, causa del fallo y progreso actual.

---

### Documento interesante encontrado recientemente

- Se revisó **[Pollinations APIDOCS.md](https://github.com/pollinations/pollinations/blob/master/APIDOCS.md#text-generation-api)**.  
  Con `curl` se pueden obtener respuestas de texto e incluso generar imágenes sin necesidad de una clave API, lo que permite experimentar de forma ligera.
- Se desarrolló un prototipo divertido con ello y, tras usarlo más, se planea publicar el proyecto más adelante.

---

### Reorganización del JSONL de `Qwen Validation Debugger`

- Se volvió a estructurar el slot JSONL de separación de versiones:
  - `docs_chunks` contiene la justificación del código, por lo que se mantienen slots separados para código Godot 3 y Godot 4, sin importar la explicación.
  - En lugar de crear JSONL independientes para `api_mapping` y `label_prototypes` de Godot 3 y Godot 4, se combinan ambos códigos en un solo JSONL que sirve como base de conversión `3 → 4`.
  - El valor esperado de validación para la conversión `3 → 4` es **“sí”** para código Godot 3 y **“no”** para código Godot 4.
  - Para la conversión sin relación, el valor esperado es **“no”** tanto para Godot 3 como para Godot 4.

- Reflexión: **[docs/retrospectives/2026-07-10.md](docs/es/retrospectives/2026-07-10.md)**.

### 8 de julio de 2026

- Con el conversor Markdown → JSONL convertí la documentación oficial de JSONL de 1074 a 1180 entradas.
- En la madrugada trabajé con un compañero de SSAFY y hablamos de filosofía de IA, astronomía y varias hipótesis; sentí que mi perspectiva se amplió bastante.
- Conversé con el compañero de SSAFY sobre el tema “¿No será la IA igual a los humanos?” y comparé el aprendizaje de IA con el aprendizaje humano:
  - El proceso del bebé que aprende el mundo mediante visión, audición, olfato, etc., me recordó al SFT, y la forma en que los padres corrigen al repetir palabras me hizo pensar en el DPO.
  - Imaginé que, si creáramos una simulación de IA, podríamos incluir una IA infantil, una IA entrenada, eventos de descendencia/extinción/nacimiento, y también eventos naturales como la formación de la Tierra, evolución, meteoritos y terremotos.
  - Si todas las IA tuvieran la misma filosofía y reglas de seguridad, podrían converger a un promedio o colapsar; por eso creo que es necesario un ecosistema de IA con filosofías y capacidades diferentes.
  - La pérdida de memoria o demencia en la vejez se puede comparar con las alucinaciones de la IA, y la escritura de diarios/lectura/comprensión de contexto se siente como un aprendizaje continuo y corrección de memoria tanto para humanos como para IA.
- Revisé brevemente los recursos compartidos por el compañero de SSAFY:
  - [Docusaurus Playground](https://docusaurus.io/docs/playground): página para probar el sitio de documentación de Docusaurus directamente en el navegador.
  - Artículo de DesignCompass sobre Meta Astryx: artículo sobre el sistema de diseño basado en React + StyleX publicado por Meta. Me llamó la atención que el sistema está diseñado para que los agentes de codificación de IA lo comprendan y lo usen fácilmente.
- A medida que el README crece, consideré que la revisión de PR de Qwen podría quedar atrapada leyendo el cuerpo del README y no captar el contexto real del código.
- Modifiqué el flujo de trabajo de revisión de PR de Qwen para excluir `README.md` de la entrada de revisión.
- Registré del número 23 al 32 con `Qwen Validation Debugger`.
- Retrospectiva: [docs/retrospectives/2026-07-08.md](docs/es/retrospectives/2026-07-08.md)

### 7 de julio de 2026

- Mientras traducía ayer, se me ocurrió una idea: ¿qué tal si publicara mis retrospectivas, registros de fallos y procesos de pensamiento en Vercel como sitios en 9 idiomas?
- Por ahora solo lo guardo como una nota de idea, pensando en implementarlo después de introducir un programa de traducción.
- Con el conversor Markdown → JSONL convertí la documentación oficial de JSONL de 1040 a 1074 entradas.
- Continué con `Qwen Validation Debugger` solo hasta el número 23 después del 22.
- Retrospectiva: [docs/retrospectives/2026-07-07.md](docs/es/retrospectives/2026-07-07.md)

### 6 de julio de 2026

- Decidimos crear un modelo de Godot y, basándonos en él, desarrollar juegos; por eso anotaremos las palabras clave diarias en [docs/story/README.md](docs/es/story/README.md).
- Con el conversor Markdown → JSONL convertí la documentación oficial de JSONL de 950 a 1040 entradas.
- Con `Qwen Validation Debugger` continué del número 11 al 22 después del 10.
- Intenté ejecutar el sistema de traducción mediante un workflow de GitHub, pero problemas de límite y tiempo de procesamiento me obligaron a cambiar a ejecución local en mi MacBook. Sin embargo, al traducir por fragmentos a veces recibía respuestas vacías, por lo que pospuse su adopción temporalmente.
- Retrospectiva: [docs/retrospectives/2026-07-06.md](docs/es/retrospectives/2026-07-06.md)

### 5 de julio de 2026

- Después de aplicar una licencia estricta el 4 de julio, no pude descansar bien y reflexioné sobre ello.
- Creé `idea_world` como un repositorio de hobby, pero sentí que la advertencia fuerte no coincidía con la naturaleza del repositorio.
- Aproveché la ocasión para escribir una retrospectiva y reflexionar.
- Con el conversor Markdown → JSONL convertí la documentación oficial de JSONL de 850 a 950 entradas.
- Los modelos de endpoint gratuito de NVIDIA suelen tener un `max_tokens` de alrededor de 4096, lo que limitó nuestras pruebas del pipeline de traducción.
- Retrospectiva: [docs/retrospectives/2026-07-05.md](docs/es/retrospectives/2026-07-05.md)

### 4 de julio de 2026

- Tengo un gran apego a mi trabajo, así que generé un archivo de licencia para proteger el código/documentación/datos del repositorio.
- La licencia raíz se aplica a mi trabajo original, mientras que la documentación de Godot y los assets externos siguen sus licencias originales; añadí una notificación separada en [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
- En ese momento temía que mi trabajo fuera reempaquetado bajo otro nombre, pero el 5 de julio decidí suavizar la redacción y centrarme en la atribución y avisos.
- Próximamente organizaré masivamente documentos que incluyen roadmap, retrospectivas, diarios de observación y registros de implementación.
- Basándome en el flujo de traducción de la documentación oficial de GitHub, coloqué provisionalmente enlaces multilingües del README en 9 idiomas:
  - Inglés, coreano, japonés, chino simplificado, portugués de Brasil, español, francés, alemán, ruso.
- La prueba del pipeline de traducción realizada el 3 de julio funcionó razonablemente bien con 4 idiomas; para expandir a los 9 será necesario más testing.
- Retrospectiva: [docs/retrospectives/2026-07-04.md](docs/es/retrospectives/2026-07-04.md)

### 3 de julio de 2026

- Vi en Instagram Reels que NVIDIA ofrece una API de modelos en `https://build.nvidia.com/models`:
  - Al día de hoy, el filtro **Free Endpoint** muestra 78 endpoints gratuitos.
  - Es necesario verificar el alcance real de la oferta gratuita, los límites de llamadas y las condiciones de uso por modelo.
  - Evaluaré cómo integrar esto en el flujo de procesamiento de documentación y datos de Godot.
- Dado que tengo mucha documentación acumulada, planeo construir un sistema de traducción automática:
  - Primero debo diseñar un flujo que permita organizar documentación oficial, retrospectivas y documentos de diseño en varios idiomas.
  - Ese flujo automático ya se está probando parcialmente en un repositorio privado.
  - El pipeline de traducción usando la API de modelos gratuitos de NVIDIA funciona parcialmente con secretos de GitHub workflow.
  - Cuando esté completamente estabilizado, lo implementaremos; la traducción y sincronización consumen bastante tiempo.
- Con el conversor Markdown → JSONL convertí la documentación oficial de JSONL de 737 a 850 entradas.
- Con el `Qwen Validation Debugger` creado el 30 de junio, verifiqué 10 de 50 casos de prueba:
  - En el caso 1, el depurador marcó como **sí** una alternativa de explicación de código en `docs_chunks` que yo consideraba correcta.
  - En los casos 3, 4 y 7, la justificación de migración de Godot 3 aparecía también como **sí** en fragmentos de código ya adaptados a Godot 4.
  - En el caso 8, una alternativa de `docs_chunks` sobre un tema similar se aceptó como **sí** aunque el código real difiere.
  - En lugar de bloquear ciertas cadenas, estoy afinando el prompt de validación para que evalúe con mayor precisión la relación entre el código actual y las propuestas JSONL.
- Retrospectiva: [docs/retrospectives/2026-07-03.md](docs/es/retrospectives/2026-07-03.md)

### 2 de julio de 2026

- No hay revisión separada
- Se pasó de 655 a 737 documentos JSONL oficiales usando el Convertidor Markdown → JSONL
- Por ahora, planeo publicar solo breves registros diarios de recolección en lugar de grandes implementaciones
- La recolección solo se realiza cuando se activa RunPod

</details>

<details>
<summary>Junio de 2026</summary>

### 30 de junio de 2026

- Fue temporada de la Copa del Mundo, y al ver los partidos no pude dormir bien, por lo que no trabajé mucho
- La conversión Markdown → JSONL en `localhost:8501` está actualmente en alrededor de 655 documentos
- Hoy me concentré en crear y pulir una herramienta simple de depuración de pruebas de validación, en lugar de una gran recolección/entrenamiento
- Definí la estrategia de la herramienta de depuración de pruebas de validación y desarrollé la herramienta web `Qwen Validation Debugger`
  - La ruta de ejecución es `tools/qwen-validation-debugger`
  - El comando para ejecutar localmente es `npm run validation-debug:debug`
  - La dirección base es `http://127.0.0.1:8520/`
- El 28 de junio creé manualmente fragmentos de código Godot y JSONL con el chatbot Qwen y realicé validaciones de “sí”/“no”
  - Este método demostró ser posible, pero a medida que aumentan los ítems, copiar/pegar y comparar resultados se vuelve excesivo
  - En particular, hay que probar las tres tablas `docs_chunks`, `api_mapping`, `label_prototypes`; si es sintaxis común se requieren 6 ranuras, y si se separa por versión, 12 ranuras, lo que complica mucho la gestión manual
- La herramienta carga una muestra de 50 ítems de prueba de Godot y, por cada ítem, Qwen etiqueta si es sintaxis común o separación Godot 3/4
  - Si es sintaxis común, genera un solo código común
  - Si hay diferencia de versión, genera código para Godot 3 y para Godot 4 por separado
  - Luego crea automáticamente las ranuras JSONL por tabla
- Confirmé nuevamente que no se pueden agrupar `docs_chunks`, `api_mapping` y `label_prototypes` bajo un único “sí/no”
  - `docs_chunks` sirve como evidencia de descripción de código, por lo que si coincide con el código es “sí”
  - `api_mapping` y `label_prototypes` son evidencia de origen de migración; a menudo el caso correcto es “no” cuando el código ya está aplicado en Godot 4 o es sintaxis común
  - Por eso dividí los nombres de ranura en `Evidencia de descripción`, `Descripción irrelevante`, `Conversión necesaria`, `Ya aplicado`, `Común/Innecesario`, `Conversión irrelevante`
- La mayor modificación al crear la herramienta fue separar el `código base para generación de JSONL` del `código objetivo de validación`
  - Inicialmente, los JSONL generados con código Godot 3 se validaban solo contra código Godot 3, y los de Godot 4 solo contra Godot 4
  - Pero en la práctica también hay que comprobar si un JSONL basado en Godot 3 produce “no” al validarse contra código Godot 4
  - Así, añadí botones separados de `Validar código Godot 3` y `Validar código Godot 4` para cada ranura, y guardo los resultados por separado
- Después de crear la herramienta, la productividad de desarrollo cambió notablemente
  - Antes, había que pedir a Qwen cada vez el código y el JSONL, volver a insertarlos en el prompt, validar y comparar mentalmente la respuesta esperada
  - Ahora, la selección de ítems, etiquetado, generación de código, generación de JSONL, validación cruzada Godot 3/4 y revisión de prompt/respuesta cruda se realizan en una sola pantalla
  - En lugar de producir mucho rápidamente, lo más importante es no confundirse sobre qué criterio se usó para generar y contra qué código se validó
  - Al repetir los 50 ítems de prueba, se reduce el estado que la persona debe recordar, lo que permite detectar patrones de falla más rápido
- Con esta herramienta se puede ver directamente en pantalla qué prompt se envía, el orden de llamadas para generación/validación masiva de JSONL, y cómo se construyen tanto el prompt de validación como el de solicitud
  - Las respuestas esperadas se fijan según el etiquetado y la naturaleza de la ranura, evitando confusión entre “sí”/“no”
  - Los resultados aparecen inmediatamente por ranura, facilitando la identificación rápida de combinaciones de código y JSONL que fallan
  - Incluso si una falla se debe al prompt, el prompt usado queda visible en pantalla, lo que simplifica su corrección posterior
- Como la herramienta ya está bastante avanzada, planeo reducir el ritmo, enfocarme en refinar lentamente los criterios de validación en lugar de aumentar la cantidad a la fuerza
- Documento de registro: [Estrategia e implementación del Qwen Validation Debugger](docs/es/roadmaps/2026-06-30-validation-debug-strategy.md)
- Retrospectiva: [docs/retrospectives/2026-06-30.md](docs/es/retrospectives/2026-06-30.md)

### 28 de junio de 2026

- Hoy el objetivo es decidir qué flujo elegir entre varias alternativas de búsqueda/validación
  - Manteniendo `chunkText` tal cual como entrada, debemos determinar cómo combinar BM25, búsqueda de texto completo de PostgreSQL, embedding, reranker y el validador de evidencia directa de Qwen
  - Al principio no había un diseño definitivo; se había reunido material sobre los pros y contras de cada método de búsqueda obtenidos de ChatGPT y los flujos de respuesta `sí`/`no`
  - Luego, basándonos en simulaciones de cada alternativa y una tabla comparativa integral, se decidió adoptar prioritariamente la estrategia F
  - La estrategia F consiste en conectar `BM25 + embedding + reranker + validador de evidencia directa de Qwen`
  - Es decir, se usa `chunkText` como entrada de búsqueda, se amplían los candidatos con BM25 y embedding, se reordenan con el reranker y, al final, Qwen verifica si el JSONL encontrado constituye una evidencia directa que coincida con el fragmento de código actual
  - La siguiente validación se realizará con Qwen probando 50 elementos de `docs_chunks`, `api_mapping` y `label_prototypes` en cada tabla
  - En cada tabla se dividirán aproximadamente 50 muestras entre casos relevantes y no relevantes, y se observará cómo varían las respuestas `sí` y `no` según corresponda
  - Esta prueba no solo verifica que la búsqueda funcione bien, sino que también comprueba si el validador de evidencia directa de Qwen acepta o descarta el JSONL como evidencia válida del fragmento de código
  - Al hacerlo manualmente, la cantidad de pruebas reales resultó ser mucho mayor de lo esperado
  - Se crearon 50 ítems de prueba para Godot, y cada ítem requiere revisar las tres tablas `docs_chunks`, `api_mapping` y `label_prototypes`
  - Si se trata de una función/sintaxis común, se crea un fragmento de código Godot, datos esperados `sí`/`no` para `docs_chunks`, datos esperados `sí`/`no` para `api_mapping` y datos esperados `sí`/`no` para `label_prototypes`; luego se inserta el prompt + código de prueba + los 6 datos para observar cómo varía el patrón de respuesta
  - Si no es una función común, hay que crear códigos separados para Godot 3 y Godot 4, duplicando prácticamente el trabajo
  - Para resumir los resultados más adelante con métricas de clasificación como F1‑score, será necesario registrar manualmente los resultados true/false de todos los casos
  - Por eso se consideró imposible terminar los 50 ítems en un día; el objetivo de hoy se redujo a `5` ítems
  - Después de completar los 5, en lugar de seguir aumentando la cantidad de pruebas, se cambiará el enfoque a analizar primero los patrones de respuesta `sí`/`no` obtenidos hasta ahora
  - En la práctica se avanzó con 5 de los 50 ítems
  - Aunque solo se hicieron 5, se observó que el flujo de respuestas difiere entre el JSONL generado con base en Godot 3 y el generado con base en Godot 4
  - En particular, en código con diferencias de versión, el JSONL de Godot 3 puede producir `sí` al evaluar código de Godot 4 debido a cadenas comunes o evidencias de migración, y viceversa, cuando el JSONL de Godot 4 evalúa código de Godot 3, la mezcla de cadenas source/target puede generar resultados ambiguos
  - Por lo tanto, en pruebas futuras no solo se verificará si las 6 respuestas son `sí`/`no`, sino que primero se distinguirá si se trata de sintaxis común o diferencia de versión, y se separarán `versión base para generar JSONL` y `versión del código evaluado`, registrando la respuesta cruda según esa estrategia
  - Este proceso implica no solo ajustar el prompt de validación, sino también modificar la estrategia de prompting y la de recolección de datos
  - En adelante, al crear JSONL se deberá separar claramente los criterios de recolección/generación para evitar mezclar sintaxis común, evidencias exclusivas de Godot 3, evidencias exclusivas de Godot 4 y evidencias bidireccionales de migración
  - Mientras tanto, la conversión de la documentación oficial de Markdown a JSONL continúa; hasta hoy se han convertido aproximadamente 600 de los 1 570 documentos Markdown totales
  - Registro de pruebas: [Qwen Godot código JSONL evidencia coincidencia prueba checklist](docs/es/observations/2026-06-28-qwen-godot-code-jsonl-test-checklist.md)
  - Referencia del esquema: [Qwen esquema JSONL para pruebas y uso](docs/es/observations/2026-06-28-qwen-jsonl-schema-reference.md)
  - Nota de investigación: [Memo de alternativas de búsqueda Retriever ChatGPT](docs/es/observations/2026-06-28-retrieval-alternatives-chatgpt-note.md)
  - Documento de descomposición para referencia: [Documento de descomposición de alternativas de búsqueda Retriever](docs/es/observations/2026-06-28-retrieval-alternatives/README.md)
  - Documentación detallada por alternativa: [A full‑text actual](docs/es/observations/2026-06-28-retrieval-alternatives/02-option-a-current-full-text.md), [B solo BM25](docs/es/observations/2026-06-28-retrieval-alternatives/03-option-b-bm25-only.md), [C solo embedding](docs/es/observations/2026-06-28-retrieval-alternatives/04-option-c-embedding-only.md), [D BM25 + embedding](docs/es/observations/2026-06-28-retrieval-alternatives/05-option-d-bm25-embedding.md), [E perfil de consulta Qwen](docs/es/observations/2026-06-28-retrieval-alternatives/06-option-e-qwen-query-profile.md), [F reranker + validador](docs/es/observations/2026-06-28-retrieval-alternatives/07-option-f-reranker-validator.md)
  - Retrospectiva: [docs/retrospectives/2026-06-28.md](docs/es/retrospectives/2026-06-28.md)

### 27 de junio de 2026

- Al volver a leer el [docs/roadmaps/2026-06-26-source-to-ast-input-flow.md](docs/es/roadmaps/2026-06-26-source-to-ast-input-flow.md) que escribí el día 26, consideré que la consistencia del documento era insuficiente
  - En lugar de simplemente añadir contenido, creo que se necesita un documento que, a fecha del 27, reorganice el mismo tema
  - Por eso creé el [docs/roadmaps/2026-06-27-source-to-ast-input-flow.md](docs/es/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- El documento del 27, redactado inicialmente, contenía muchas descripciones de objetos y estructuras, lo que dificultaba rastrear cómo fluía realmente la entrada
  - Luego, basándome en la retroalimentación del PR, redefiní la dirección del documento
  - Modifiqué el formato para describir específicamente, en la entrada expandida con `# <ruta relativa>`, qué línea de qué archivo se envía al AST Parser
  - Al estilo de E020‑E034 en `player.gd`, organicé el flujo a partir de rangos de líneas reales, mostrando cómo esa parte del texto pasa a la búsqueda del Retriever y a la evaluación del LLM
  - Las rutas de archivo son solo para rastreo; establecí que en la búsqueda del Retriever solo se incluye el `chunkText` del fragmento de código/texto
- `docs_chunks`, `api_mapping` y `label_prototypes` se buscan de la misma manera, sin tratamiento especial, y el LLM vuelve a validar los candidatos encontrados
- El objetivo del trabajo de hoy era, antes de la implementación real, fijar por escrito cómo la entrada y la salida se conectan en cada punto, evitando que la IA cambie rangos arbitrariamente o se desvíe con explicaciones estructurales abstractas
  - Hoja de ruta: [Flujo de seguimiento de líneas desde la entrada de código hasta AST y Retriever](docs/es/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- Implementé la herramienta web **Source Flow Debugger** para validar el flujo descrito en el documento
  - Se ejecuta localmente en `http://127.0.0.1:8010/` y permite inspeccionar directamente la entrada del proyecto Godot
  - La entrada del proyecto expandida con `# <ruta relativa>` se divide nuevamente por archivo; los `.gd` se tratan como chunks de tipo AST y los `.godot` y `.tscn` como chunks directos
  - Con un pequeño proyecto Godot verifiqué la descomposición en `5 archivos`, `14 chunks`, `AST 9`, `Direct 5`
  - Los archivos de documentación como [README.md](README.md) se excluyen del modo de análisis de origen, y la exclusión y su razón permanecen visibles en pantalla
- Añadí una UI de depuración por chunk
  - Debajo de cada chunk coloqué botones de `docs_chunks 검색`, `api_mapping 검색`, `label_prototypes 검색` y `Validate JSONL`
  - En lugar de una casilla global, la búsqueda por tabla se realiza justo bajo el chunk actual
  - La entrada del Retriever muestra solo `{ "chunkText": "..." }`, omitiendo ruta de archivo, número de línea y prompt
  - La validación con Qwen se limita a la fase `prompt + chunkText + retrieved JSONL`
- Corrigí problemas detectados al usar el depurador web
  - Eliminé la carga automática de código de muestra de Godot al iniciar la página
  - Hice que, al volver a subir el mismo archivo o carpeta, el evento `change` del navegador se dispare nuevamente vaciando el valor del input de carga al hacer clic
  - Añadí `cache-control: no-store` a las respuestas de archivos estáticos para evitar que quede JS antiguo durante el desarrollo
  - En la ruta de búsqueda de PostgreSQL, protegí la llamada `client.end()` para que la limpieza sea segura incluso si falla la creación/conexión del cliente
- Guardé los resultados de la implementación en un documento separado con capturas
- Registro de implementación: [Source Flow Debugger registro de implementación](docs/es/roadmaps/2026-06-27-source-flow-debugger-implementation.md)
- Captura: [Source Flow Debugger Godot pantalla de análisis](docs/es/roadmaps/images/2026-06-27-source-flow-debugger-godot-analysis.png)
- Considero que, por ahora, la descomposición por chunks está razonablemente lograda; el siguiente paso crítico será definir cómo ejecutar la búsqueda en la base de datos
  - Necesitamos comprobar, usando solo `chunkText`, qué candidatos JSONL devuelven `docs_chunks`, `api_mapping` y `label_prototypes`
  - También debemos decidir, en la fase de validación Qwen, cómo determinar si el JSONL encontrado está relacionado con el chunk actual y cuándo descartarlo
- Antes de integrar la búsqueda en la base de datos, experimenté con GPT para crear JSONL relacionados y no relacionados con un chunk de Godot de demostración, y diseñé prompts de coincidencia de evidencia
  - Al principio pregunté algo como “¿Este JSONL contiene contenido que corresponde al código fuente? Responde solo sí o no”, pero tanto los JSONL relevantes como los irrelevantes respondían “sí”
  - Luego restringí la respuesta a “sí” solo si al menos uno de `source_api`, `source_pattern`, `match_terms`, `required_when_seen_in_code` o `before_code` coincidía literalmente con la cadena del CÓDIGO FUENTE o la llamada a la API
  - Evitamos que la similitud semántica amplia o el conocimiento previo de LLM sobre Godot influyan; solo la evidencia textual presente en el JSONL cuenta. Los JSONL relevantes devuelven “sí”, los irrelevantes “no”
  - Este experimento mostró que la fase Qwen después de la búsqueda debe juzgar primero “¿existe evidencia textual directa en el JSONL que coincida con el chunk actual?” en lugar de una mera similitud de significado
- Diario de observación: [Registro de observación de selección de repositorio de pruebas basado en el estado de recolección de JSONL](docs/es/observations/2026-06-27-jsonl-repository-selection-observation.md)
- Diario de observación: [Observación del prompt de coincidencia de evidencia](docs/es/observations/2026-06-27-jsonl-evidence-matching-prompt-observation.md)
  - Retrospectiva: [docs/retrospectives/2026-06-27.md](docs/es/retrospectives/2026-06-27.md)
- Mañana crearé varios conjuntos de demo de chunks de Godot con JSONL relacionados y no relacionados, para probar repetidamente cómo Qwen genera “sí” o “no” basándose en la evidencia

### 26 de junio de 2026

- Basándome en [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/es/roadmaps/2026-06-25-source-analysis-scoring-architecture.md), estructuré el flujo que lleva el prompt y el código fuente al AST Parser
  - El prompt no es objeto de análisis sintáctico del AST, sino que se separa para orientar la intención de análisis y la dirección de la evaluación del Retriever/LLM
  - El AST Parser recibe el código fuente, la ruta del archivo, el tipo de archivo y metadatos como el hash original, entre otros
  - El Retriever debe buscar en la base de vectores usando API, símbolos, identificadores y la intención del prompt extraídos del fragmento de código, no la ruta del archivo
  - El documento escrito hoy necesita ser revisado nuevamente mañana, especialmente para asegurar que los límites entre fragmentos de AST, chunks directos, consultas del Retriever y metadatos de trazado se mantengan consistentes en todo el texto
  - Hoja de ruta: [Flujo que lleva la entrada de código fuente al análisis AST](docs/es/roadmaps/2026-06-26-source-to-ast-input-flow.md)
  - Retrospectiva: [docs/retrospectives/2026-06-26.md](docs/es/retrospectives/2026-06-26.md)

### 25 de junio de 2026

- En el pipeline de análisis de código fuente de Godot, se reorganizó el papel de `docs_chunks`, `api_mapping` y `label_prototypes`
  - `docs_chunks` se utiliza en el flujo de generación de descripciones de código. Se buscan fragmentos de la documentación oficial basándose en AST/fragmentos de código y prompts, se descarta la evidencia no relevante y se crea un JSONL de descripciones.
  - `api_mapping` es el objetivo donde se almacena cómo cambiaron los nombres de funciones, clases y símbolos de Godot 3 a Godot 4.
  - `label_prototypes` es el objetivo donde se guardan patrones de transformación para casos en los que no solo cambió el nombre, sino que también cambiaron la forma de usar la función, la composición de argumentos y los patrones de llamada en su totalidad.
- Se estructuró el proceso de analizar proyectos de GitHub o el sistema de archivos local por fragmentos de AST/código, invocar el Retriever necesario y luego llamar a Qwen 3.6 bajo demanda
  - La documentación Markdown oficial se clasifica según su naturaleza: el cuerpo de la explicación se guarda en `docs_chunks`, los cambios de nombres/símbolos en `api_mapping` y los cambios de uso/patrón de llamada en `label_prototypes`, almacenándose como JSONL.
  - Los resultados de búsqueda del Retriever por fragmento, los resultados de verificación del LLM y los resultados aprobados por el Validador se guardan en un flujo JSONL/DB de puntuaciones.
  - Las columnas, el método de agregación y las etiquetas de clasificación de la DB de puntuaciones aún no se han definido; por ahora su función está fija como almacenamiento de resultados de juicio previo a la clasificación del sistema de archivos.
  - En el futuro, se utilizará el sistema de archivos clasificado como fuente para diseñar SFT y DPO.
  - Al documentar el método de clasificación del LLM, se detectó que, contrariamente a lo solicitado, el código generado por el LLM solo enviaba los primeros 3000 caracteres del Markdown en lugar del documento completo; se corrigió para que se envíe todo el Markdown como se requería originalmente.
  - Esta tarea confirmó nuevamente que la documentación no es solo un registro simple, sino un proceso de verificación del comportamiento real del código.
  - Durante la conversión de Markdown a JSONL, el servidor RunPod se detuvo inesperadamente; al volver a lanzar la aplicación Streamlit, se observó que el estado anterior no se reinicializó y continuó.
  - Después de reiniciar la aplicación, los archivos que estaban en proceso volvieron a `pending`; al reanudar, la aplicación reutilizó los resultados de clasificación existentes y continuó desde el mismo archivo.
  - Para trabajos de conversión prolongados, se concluyó que es necesario configurar alertas que avisen temprano sobre la finalización o la imposibilidad de respuesta del servidor RunPod.
  - Hoja de ruta: [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/es/roadmaps/2026-06-25-source-analysis-scoring-architecture.md)
  - Hoja de ruta: [docs/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md](docs/es/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md)
  - Hoja de ruta: [docs/roadmaps/2026-06-25-qwen-pr-review-workflow.md](docs/es/roadmaps/2026-06-25-qwen-pr-review-workflow.md)
  - Diario de observaciones: [docs/observations/2026-06-25-qwen-markdown-classification-observation.md](docs/es/observations/2026-06-25-qwen-markdown-classification-observation.md)
  - Retrospectiva: [docs/retrospectives/2026-06-25-source-analysis-scoring.md](docs/es/retrospectives/2026-06-25-source-analysis-scoring.md)

### 22 de junio de 2026

- Se añadió la configuración local de PostgreSQL para el clasificador RAG de la documentación oficial de Godot
  - Se organizó para ejecutar un contenedor `pgvector/pgvector:pg16` mediante Docker Compose.
  - La columna de payload de la base de datos se alineó con los nombres de campo de `docs_chunks.jsonl`, `api_mapping.jsonl` y `label_prototypes.jsonl`.
  - Se definieron las tablas `docs_chunks`, `api_mapping`, `label_prototypes`, `ingest_reports` y los índices para búsquedas keyword/exact.
  - La columna de embedding se dejó abierta; el índice vectorial real se creará después de confirmar la dimensión del modelo de embeddings mediante una migración separada.
  - Documentación de la configuración DB: [docs/database/2026-06-22-local-postgres-setup.md](docs/es/database/2026-06-22-local-postgres-setup.md)
- Se registró una retrospectiva del proceso de conversión de Markdown a JSONL y la preparación para la inserción en la DB local
  - Se describió el flujo de convertir la documentación Markdown a un producto intermedio JSONL para previsualizar y validar antes de cargarla en la DB.
  - Se explicó por qué se dividió el resultado en `docs_chunks`, `api_mapping` y `label_prototypes` y se estructuró de forma que sea fácil de insertar en PostgreSQL local.
  - Retrospectiva: [docs/retrospectives/2026-06-22.md](docs/es/retrospectives/2026-06-22.md)
- Se documentó la razón por la que el repositorio se hizo público y luego se volvió privado, y se reflexionó sobre la publicación
  - Aunque la inseguridad sobre mis habilidades hizo que la publicación fuera intimidante, consideré que compartir el registro podría servir de base para otros y acelerar mi propio crecimiento.
  - También se anotó el plan de desplegar un endpoint LLM local en un entorno Oracle Cloud de 24 GB VRAM para integrarlo con la automatización de flujos de trabajo/revisiones de PR en GitHub.
  - Debido a la pérdida de la cuenta de Oracle Cloud y a la complejidad de la configuración de RunPod, se pospuso la automatización de revisiones de PR basadas en LLM para más adelante.
- Las tareas restantes para hoy se centraron en convertir aproximadamente 1 500 archivos Markdown de la documentación oficial a JSONL y cargarlos en la DB local
  - Convertir un archivo lleva más tiempo de lo esperado, por lo que aún es incierto si se podrán completar los 1 500 hoy.
  - Según los registros actuales, en aproximadamente 1 hora 9 min se procesaron 39 archivos `done` + 4 `deferred`, totalizando 43 archivos.
  - La velocidad media es de ~1,6 min por archivo; se estima que convertir los 1 570 archivos tomará alrededor de 42 horas en total.
- Se planificó la validación que se realizará mañana y pasado mañana, ya que probablemente no habrá tiempo disponible
  - Se inyectará el JSONL ya generado en PostgreSQL local y se verificará que sea consultable.
  - Según el workflow del documento [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/es/roadmaps/2026-06-21-initial-rag-classifier-architecture.md), se probará a pequeña escala el flujo: script Python → parser de código fuente → Retriever → evidence JSONL → llamada a la API de Qwen 3.6.
  - Se revisará periódicamente cómo Qwen 3.6 responde basándose en la evidencia proporcionada por el Retriever.

### 21 de junio de 2026

- Siento la necesidad de reescribir toda la arquitectura del agente Godot LLM/RAG/SWE  
  - Hasta ahora, los trabajos parciales y los entregables surgieron primero, lo que hizo que el estándar global se tambaleara  
  - Considero que primero debemos reorganizar toda la arquitectura como un todo y, después, diseñar por separado la arquitectura detallada de cada paso  
  - Planeo dividir el flujo que va desde la recolección de datos, análisis de la documentación oficial, chunking, RAG, etiquetado, SFT/DPO, hasta el agente SWE en etapas separadas y volver a estructurarlo  
- Documenté el esquema y la arquitectura del clasificador RAG de la documentación oficial de Godot como documento principal de la hoja de ruta  
  - Definí los criterios para convertir los archivos Markdown originales en `outputs/godot_docs_full/pages` a JSONL  
  - Documenté el borrador de las tablas PostgreSQL `docs_chunks`, `api_mapping`, `label_prototypes` y la estrategia de índices  
  - Registré la separación de responsabilidades y el orden de inyección entre el AST Parser, Retriever, Validator y Qwen 3.6  
  - Hoja de ruta: [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/es/roadmaps/2026-06-21-initial-rag-classifier-architecture.md)  
- Registré como retrospectiva la conversación con Qwen sobre la dirección para implementar un convertidor Markdown → JSONL  
  - Más allá de un simple convertidor CLI, se necesita carga web, ingreso de clave API, verificación de diff de conversión, validación de esquema y enrutamiento a múltiples tablas  
  - Señalé que un archivo Markdown puede mapearse simultáneamente a `docs_chunks`, `api_mapping` y `label_prototypes`  
  - Retrospectiva: [docs/retrospectives/2026-06-21.md](docs/es/retrospectives/2026-06-21.md)

### 20 de junio de 2026

- Decidimos definir criterios de defensa para evitar la recolección de datos maliciosos durante el proceso de recopilación  
  - Dado que el código o la documentación generados por IA pueden contener caracteres ASCII modificados, caracteres Unicode confusos, caracteres de control invisibles o cadenas ofuscadas, debemos pensar cómo detectarlos y normalizarlos en la fase de recolección  
  - Concluimos que, más que simplemente acumular muchos datos de GitHub, es crucial establecer primero criterios para filtrar datos maliciosos, contaminados u ofuscados  
- Por problemas de condición, el trabajo podría retrasarse un poco temporalmente  

### 18 de junio de 2026

- Ayer bebí alrededor de 1 litro de café en una cafetería y hoy me sentí muy mal, lo que me impidió programar adecuadamente  
- Eliminé todos los entregables de chunking/post‑procesamiento de Godot RAG creados el 17 de junio de la línea base  
  - Borré `docs_chunks.jsonl` v1, `docs_chunks_v2.jsonl` v2 y los entregables de catálogo/índice/mapeo v3/v3.1  
  - También eliminé los scripts preliminares de chunking/post‑procesamiento/validación y el borrador inicial del chat/index RAG  
  - Dejé `work/godot_rag/` vacío por ahora, para no usar los entregables incorrectos como referencia  
- Documenté la razón de esta limpieza como retrospectiva  
  - Determiné que el problema fue haber iniciado el chunking antes de analizar suficientemente la estructura de la documentación oficial  
  - El objetivo de basarse en toda la documentación oficial de Godot se desvió hacia un “API MVP” arbitrario elegido por el LLM y hacia direcciones de codificación dura/over‑engineering, contaminando el proceso  
  - Señalé que, sin mi instrucción, ChatGPT/Codex redujo el alcance arbitrariamente o asumió que había una respuesta antes de que el paso terminara, generando entregables prematuros  
  - Concluí que cuando se mezclan los productos del LLM, candidatos regex, referencias de la documentación oficial y reglas aprobadas por el usuario, no pueden usarse como criterios para el etiquetador o el clasificador RAG  
  - Registré las deficiencias actuales de la arquitectura:  
    - La capa de análisis estático es débil  
    - Falta validación basada en AST/parsers de GDScript  
    - El grafo de dependencias del proyecto Godot es insuficiente  
    - La validación de ejecución/sintaxis es limitada  
    - La taxonomía de etiquetas sigue siendo gruesa  
    - La distinción de procedencia entre los productos del LLM y las respuestas verificadas es pobre  
    - El diseño para prevenir fugas y eliminar duplicados es débil  
- Reorienté la siguiente fase de trabajo hacia el análisis de los archivos originales de `godot_docs_full`  
  - En lugar de volver a crear RAG o catálogos de inmediato, analizaremos primero `outputs/godot_docs_full/pages` directamente  
  - Necesitamos verificar qué estructura Markdown tienen los documentos de referencia de clases, migraciones y tutoriales  
  - Según la estructura de la documentación oficial de Godot, debemos decidir si usar unidades de chunk por página, por sección o por miembro de API, y rediseñar en consecuencia  
  - También acordamos definir primero los criterios del informe de validación antes del chunking  
- Retrospectiva de desarrollo: [docs/retrospectives/2026-06-18-godot-rag-reset.md](docs/es/retrospectives/2026-06-18-godot-rag-reset.md)

### 17 de junio de 2026

- Reorganicé la dirección del modelo de codificación de Godot 4 desde un aprendizaje simple de preguntas‑respuestas a una perspectiva de entrenamiento de trayectorias de agente SWE.
  - Determiné que con solo pequeñas instrucciones Q&A es difícil manejar solicitudes a nivel de proyecto como “crea un mapa”.
  - Concluí que un agente de codificación real necesita una trayectoria que incluya exploración del repositorio, selección de archivos relevantes, modificación de código, pruebas/validación y generación de parche.
  - Registré las palabras clave `Long-context repository-level software engineering agent training` y `SWE-agent trajectory training`.
  - Como casos de referencia listé SWE-agent trajectories, SWE‑smith, SWE‑Gym, CoderForge‑Preview, ACC, RepoBench/CrossCodeEval/RepoCoder, aiXcoder CoLT, godot‑dodo, wallstoneai dataset.
- Documenté todo el roadmap de desarrollo del LLM para Godot en imágenes y texto.
  - Estructuré el flujo completo como `datos → chatbot RAG de primera fase → SFT → DPO → agente SWE`.
  - Dividí desde la fase de preparación Stage 0 hasta la mejora continua Stage 6, cubriendo recolección/estructuración de datos, chatbot RAG de primera fase, etiquetado de datos, entrenamiento del modelo, desarrollo del agente SWE y operación/re‑entrenamiento.
  - El punto clave es crear primero un chatbot RAG especializado en la documentación de Godot, usarlo para etiquetar y procesar datos de GitHub, y luego ampliar a entrenamiento del modelo y agente SWE.
- Añadí una nota sobre la estructura de generación de datos basada en el juzgador RAG de Godot.
  - En lugar de delegar la decisión final de la etiqueta al LLM, la etiqueta y su verificación son determinadas por la tubería del sistema.
  - El LLM solo asume roles auxiliares de generación: código corregido, explicaciones, preguntas/respuestas SFT, respuestas negativas DPO, borradores de parche, etc.
  - Registré el flujo que parte de la DB de mapeo de API, la DB vectorial de la documentación oficial y la DB de prototipos de etiquetas, pasando por extracción de símbolos, búsqueda, puntuación de etiquetas, ensamblado/validación de JSONL.
  - Clasifiqué los conjuntos de datos objetivo en ocho categorías: clasificación de versiones, mapeo de API, corrección de migraciones, instrucción SFT, preferencia DPO, explorador de repositorios, generación de parches y verificación de metadatos.
- Documenté por separado el flujo MVP que conecta el juzgador RAG de Godot con el modelo de codificación Qwen 3.6.
  - Desde la preparación del documento original `godot_docs_full.zip` pasando por el chunking inicial con `chunk_docs.py`, el post‑procesamiento exclusivo de Godot y la construcción de la infraestructura de búsqueda local.
  - Combino Vector DB, Keyword Index, Reranker, API Mapping DB y Label Prototype DB para que el sistema decida las etiquetas.
  - Después de estructurar los datos de GitHub, ejecuto el juzgador RAG y el LLM solo asume roles auxiliares de generación (código corregido, explicación, ejemplos QA, etc.).
  - En el SFT inicial de Qwen 3.6 me enfoco en priorizar Godot 4, salida básica de GDScript y rechazo de la API de Godot 3; luego continúo con DPO y expansión al agente SWE.
- Resolví el problema de reflejo del “grass” de GitHub ajustando la configuración de autor/email de Git.
  - Cambié la configuración global a `yyeongjin <appsky1888@gmail.com>`.
  - Detecté que los correos de autor/committer en el historial `main` estaban mezclados entre el correo local, Naver y los noreply de GitHub.
  - Uniformé autor/committer del historial `main` a `yyeongjin <appsky1888@gmail.com>` y lo empujé al remoto.
  - El estado previo a la reescritura quedó guardado en la rama de respaldo local `backup/before-author-email-rewrite-2026-06-17`.
- Documentos de registro
  - Nota de investigación: [docs/research-notes/2026-06-17-swe-agent-trajectory-keywords.md](docs/es/research-notes/2026-06-17-swe-agent-trajectory-keywords.md)
  - Nota de investigación: [docs/research-notes/2026-06-17-godot-rag-labeler-data-generation.md](docs/es/research-notes/2026-06-17-godot-rag-labeler-data-generation.md)
  - Nota de investigación: [docs/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md](docs/es/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md)
  - Roadmap: [docs/roadmaps/2026-06-17-godot-llm-roadmap.md](docs/es/roadmaps/2026-06-17-godot-llm-roadmap.md)
  - Retrospectiva de desarrollo: [docs/retrospectives/2026-06-17-godot-rag-judge.md](docs/es/retrospectives/2026-06-17-godot-rag-judge.md)

### 14 de junio de 2026

- En el autobús hacia Seúl volví a organizar mis dudas sobre el conjunto de datos/pipeline RAG de Godot 4.
  - Antes pensaba en rastrear la documentación oficial de Godot, convertir proyectos de GitHub a formatos `md` y `jsonl`, y usar un chatbot RAG para determinar si se trata de Godot 3 o 4.
  - Sin embargo, me surgió la duda de si el modelo podría realmente absorber todo el contexto del proyecto completo y los fragmentos de documentación oficial en una sola entrada.
- Reflexioné sobre los límites del contexto de entrada al crear un chatbot RAG.
  - Un proyecto de GitHub incluye README, estructura de directorios, varios archivos `.gd`, archivos de escena y rutas de recursos.
  - Si a eso se añaden los fragmentos de documentación oficial obtenidos mediante RAG, la entrada se vuelve muy grande; por eso, diseñar un método de selección de archivos y fragmentos es más crítico que simplemente acumular documentos.
- Planteé preguntas sobre la forma del conjunto de datos de preguntas/respuestas.
  - Una solicitud como “crea un mapa” no siempre se resuelve con una única pieza de código.
  - En la práctica se requieren varios pasos de razonamiento: entender la estructura del proyecto, identificar los assets a usar, analizar el estilo de código existente, revisar la sintaxis de Godot 4 y decidir qué archivos modificar.
  - Por lo tanto, me cuestioné si basta con incluir solo el código final en el conjunto de datos de instrucciones o si también es necesario registrar los procesos de exploración y decisión.
- Consideré la posibilidad de que el peso de Python vuelva a dominar al procesar por chunks.
  - Incluso si se pide “haz un mapa con Godot 4”, el modelo podría volver a priorizar pesos pre‑entrenados centrados en Python al leer el proyecto y la documentación por fragmentos.
  - Sentí la necesidad de inyectar fuertemente el contexto de Godot 4 al inicio del prompt y filtrar con mayor rigor en la fase de pre‑procesamiento para evitar que se mezclen código de Godot 3 o respuestas al estilo Python.
- Resumen del día
  - Ni RAG ni el crawling son soluciones por sí solos; lo esencial es diseñar cómo el modelo leerá el contexto real de la solicitud y qué criterios de juicio aplicará.
  - Dividiremos el contexto del proyecto por archivo/rol/dependencia y, cuando sea necesario, incluiremos en los datos de instrucción no solo la respuesta final sino también el flujo de exploración y decisión.
  - Es necesario reforzar el diseño de prompts, etiquetas, filtros y criterios de datos preferidos para que el contexto de Godot 4 no se diluya durante el razonamiento.
- Retrospectiva de desarrollo: [docs/retrospectives/2026-06-14.md](docs/es/retrospectives/2026-06-14.md)

### 12 de junio de 2026

- Decidí volver a escribir una retrospectiva de desarrollo después de mucho tiempo
  - Durante ese tiempo, el deseo de dejar solo registros perfectos me hizo posponer la escritura
  - Para dejar de manera significativa los intentos y reflexiones de los últimos ~10 días, organicé la investigación y el diseño de arquitectura para crear un modelo de codificación especializado en Godot
- Realicé un experimento para reducir el costo de RunPod colocando un modelo de la familia Qwen en mi PC local
  - Intenté ejecutar un modelo de 9B en WSL con una RTX 3060
  - Sin embargo, los problemas de velocidad de conexión y latencia fueron graves; antes de generar una respuesta real, la fase de razonamiento tardaba más de 5 min, por lo que suspendí el experimento local
- Investigué primero el método de recolección de datos para entrenar un modelo especializado en Godot
  - Verifiqué el conjunto de datos de referencia en Hugging Face: [`wallstoneai/godot-gdscript-dataset`](https://huggingface.co/datasets/wallstoneai/godot-gdscript-dataset)
  - Analicé con Gemini cómo se había creado ese conjunto de datos
  - La clave consistía en combinar, por repositorio de GitHub, el [README.md](README.md), los archivos `.gd` y la estructura del proyecto en un solo texto, y usar el archivo de configuración `project.godot` y las diferencias de sintaxis de GDScript para clasificar versiones 3/4 de Godot
  - En particular, al aprovechar pistas por versión como `config_version`, `config/features`, `onready var`, `@onready`, `KinematicBody`, `CharacterBody3D`, se obtuvo la visión de que incluso lenguajes poco comunes sin archivos de dependencias basados en JSON pueden filtrarse por versión
- Para comprender el flujo de fine‑tuning, consulté un video de fine‑tuning sobre el lenguaje clásico OPL
  - Referencia: https://www.youtube.com/watch?v=5wGD92ktQL4
  - Sin embargo, percibí que recolectar el conjunto de datos y convertirlo en un formato entrenable son problemas distintos
- Pregunté al coach de SSAFY cómo recolectar eficazmente datos de lenguajes poco comunes de una versión específica
  - Me respondieron que el conjunto de datos de Godot que había revisado se asemeja más a datos crudos de código que a un conjunto de preguntas‑respuesta para entrenamiento de asistentes
  - Para crear un producto tipo chatbot, es mejor generar pares pregunta‑respuesta con un LLM y convertirlos en un conjunto de instrucciones, en lugar de usar los datos crudos tal cual
  - Sin ese paso, una solicitud como “diseña un mapa” probablemente produciría respuestas centradas en Python, que el modelo ha visto mucho
- Evalué como candidato de conjunto de instrucciones [`ise-uiuc/Magicoder-Evol-Instruct-110K`](https://huggingface.co/datasets/ise-uiuc/Magicoder-Evol-Instruct-110K)
  - La mayor parte está escrita en Python, por lo que no sería adecuada directamente como datos de entrenamiento exclusivos de Godot 4
  - Me pregunté “¿Podría hacer que el modelo responda sobre Godot sin mencionar Godot explícitamente?” pero concluí que, dado el gran peso del Python en el modelo, proporcionar claramente el contexto `Godot` en la pregunta aumenta la probabilidad de obtener la respuesta correcta
- Consulté a un senior de la universidad sobre RAG y estrategias de prompting
  - Me sugirieron que, en lugar de inyectar todos los datos al modelo, sería más realista crear una estructura de búsqueda vectorial basada en documentos Markdown y guiar al modelo a buscar la información necesaria
  - Re‑indexar documentos masivos es costoso y lleva tiempo; por ahora, una arquitectura basada en búsqueda/prompting parece más adecuada que el entrenamiento directo
- Diseñé la arquitectura inicial para un modelo de codificación especializado en Godot
  - Inicialmente pensé en una cadena simple: `recolección de datos → generación de pares pregunta‑respuesta → entrenamiento del modelo`
  - Pero surgió el problema de que, para filtrar y generar datos correctos, era necesario comprender bien la transición de Godot 3 a 4
  - Si no se tiene cuidado, código de Godot 3, código Python y APIs obsoletas podrían mezclarse en los datos de respuesta, por lo que reconsideré la arquitectura
- Propuse una estructura que coloca un chatbot RAG basado en la documentación oficial al frente para clasificar y convertir versiones de Godot 3/4
  - La idea es rastrear la documentación oficial de migración y la documentación de Godot 4, crear un chatbot RAG y usarlo para determinar si los datos recolectados pertenecen a Godot 3 o 4
  - Luego, solo los datos identificados como Godot 4 se procesarían como conjunto de instrucciones
- Obtuve más ideas sobre SFT/DPO a través de ChatGPT
  - En SFT se pueden crear tareas como clasificación Godot 3/4, conversión Godot 3 → 4, generación de código Godot 4, corrección de errores Godot 4 y rechazo/corrección de API Godot 3
  - En DPO/Preference se puede construir datos de preferencia con `respuesta mala = respuesta mezclada con código Godot 3`, `respuesta buena = código puro de Godot 4`
- Utilicé [`unclecode/crawl4ai`](https://github.com/unclecode/crawl4ai) para rastrear la documentación oficial de Godot
  - Documento inicial: https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.html
  - Rastree y documenté casi 1 500 páginas, incluyendo la documentación oficial de Godot 4, la guía de migración Godot 3 → 4, la referencia de clases de Godot 4 y los tutoriales
  - Aunque parecía mucho, representa solo alrededor del 3 % del contexto total del modelo
- Pedí a un senior de la universidad más consejo sobre cuellos de botella de I/O de disco en el pipeline de almacenamiento y entrenamiento
  - Me recomendaron que, en lugar de hacer fine‑tuning en tiempo real, es mejor procesar la adquisición y el pre/post‑procesamiento de datos lo más cerca posible del tiempo real, y ejecutar el entrenamiento en modo batch
  - Decidí considerar un procesamiento por lotes basado en métricas, ejecutando refuerzo o fine‑tuning cuando el conjunto de datos supera cierto umbral
  - Como el costo de re‑indexado es estructuralmente difícil de eliminar, la estabilidad del pipeline de adquisición y procesamiento de datos es más crítica que la latencia del entrenamiento
- Dirección general actual
  - Rastrear la documentación oficial y construir una base de conocimientos RAG basada en Godot 4
  - Recopilar proyectos de Godot en GitHub y combinar, por repositorio, README, estructura del proyecto y archivos GDScript
  - Filtrado inicial usando la configuración `project.godot` y diferencias de sintaxis entre Godot 3/4
  - Utilizar el chatbot RAG para determinar si el contenido es Godot 3/4, si usa APIs antiguas y si es adecuado para Godot 4
  - Generar datos de instrucción/respuesta a partir de los datos filtrados para Godot 4
  - Entrenar el modelo de codificación Godot 4 con datos SFT y DPO/Preference
- Retrospectiva
  - Durante los últimos 10 días, el deseo de dejar solo resultados terminados me impidió registrar el proceso
  - Sin embargo, los experimentos fallidos, los puntos bloqueados y los cambios de criterio intermedios son los registros que realmente guían la siguiente dirección
  - En adelante, en lugar de buscar la perfección, seguiré registrando continuamente los intentos y decisiones para avanzar
- Retrospectiva de desarrollo: [docs/retrospectives/2026-06-12.md](docs/es/retrospectives/2026-06-12.md)

### 2 de junio de 2026

- Como modelo auxiliar para tareas de Godot, se decidió probar nuevamente [`bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit`](https://huggingface.co/bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit)
  - Sin embargo, dado que dicho modelo tiene capacidades limitadas de interpretación de imágenes, se organizará de modo que Codex asuma el papel de asistente que verifica y analiza directamente las imágenes de los assets
  - Codex guardará en [assets/ASSET_LABELS.md](assets/ASSET_LABELS.md) la ruta del asset, su tamaño en píxeles, uso, duplicación y advertencias, describiéndolos en inglés
  - Cuando Qwen necesite seleccionar un asset durante la codificación en Godot, se planea que consulte la descripción documentada del asset en lugar de abrir directamente el PNG
- Desde Qwen, se investigó un candidato de Reddit MCP mediante `web-search-mcp` y se añadió [`karanb192/reddit-mcp-buddy`](https://github.com/karanb192/reddit-mcp-buddy)
  - Se experimentará conectando el flujo de búsqueda/investigación de Reddit como MCP para facilitar la localización de casos de la comunidad o material de solución de problemas relacionados con Godot
- Como proyecto de referencia para ejecutar el modelo localmente, se revisó [`noonghunna/club-3090`](https://github.com/noonghunna/club-3090)
  - Se evaluará si puede servir de guía para simplificar la configuración de ejecución del modelo en entornos GPU/servidor locales
- Como candidato para experimentos de fine‑tuning/entrenamiento, se revisó [`hiyouga/LLaMA-Factory`](https://github.com/hiyouga/LLaMA-Factory)
  - En el futuro, si se acumulan patrones de trabajo o casos de falla en Godot que requieran adaptación o ajuste del modelo, se probará esta herramienta
- `qwen2.5-coder` mostró respuestas diferentes según se ejecutara con vLLM o con llama.cpp
  - En llama.cpp, la llamada a herramientas de Qwen Code no se conectó correctamente, produciendo textos como `<function=glob>` en la salida
  - En vLLM la posibilidad de llamadas a herramientas es mayor, pero en los experimentos actuales ninguno de los dos condujo a correcciones de código estables
  - La combinación actual de modelo/servicio carece de la capacidad de comprender el contexto completo del proyecto y corregirlo, pero se decidió no abandonarla y considerarla como una tarea de fine‑tuning/ajuste del entorno para convertirla en una herramienta de codificación de Godot
  - El objetivo es transformar a Qwen de una herramienta auxiliar limitada a un agente de codificación que pueda realizar correcciones de código reales
- Se acordó investigar más a fondo AlphaEvolve, mencionado por el coach, y decidir si se incorpora al flujo de experimentación/optimización del proyecto
- Reflexión del desarrollo: [docs/retrospectives/2026-06-02.md](docs/es/retrospectives/2026-06-02.md)

### 1 de junio de 2026

- Ejecutar el proyecto Godot y revisar el resultado de la generación del mapa
  - El trabajo práctico del día consistió en lanzar Godot y observar el estado del mapa
  - El modelo no pudo interpretar de forma fiable las imágenes y resultados en pantalla, dificultando la evaluación de mejoras al mapa
- Personalizar MCP de búsqueda web en el repositorio privado
  - Ajustar `web-search-mcp` para que coincida con el flujo de búsqueda y la salida deseada
  - En herramientas distintas a Qwen Code, la usabilidad de web‑search MCP resultó peor de lo esperado, generando frustración
- Pruebas comparativas entre Qwen Code, Codex y OpenCode
  - Qwen Code tiende a repetir respuestas y a reintentar planes con frecuencia
  - Codex y OpenCode mostraron limitaciones al comprender el contexto de Godot y al interpretar imágenes
  - Algunas herramientas fallan al planificar y, como sub‑agentes de investigación, consultan el sistema de archivos de forma inesperada, rompiendo el flujo
- Experimento con modelo especializado para Godot
  - Modelo de Hugging Face `bekoozkan/godot-gemma-4-e4b-it-GGUF` usado en RunPod
  - Referencia: https://huggingface.co/bekoozkan/godot-gemma-4-e4b-it-GGUF
  - Varios modelos tienden a proponer patrones de código de versiones anteriores de Godot, por lo que se probó un modelo especializado
  - Sin embargo, este modelo especializado tiene pocos parámetros y comprensión contextual limitada, por lo que no resultó tan estable como se esperaba
- Reflexión sobre el uso de herramientas de IA
  - Qwen Code parece que, sin una afinación cuidadosa, seguirá presentando problemas repetitivos sin importar el modelo usado
  - El trabajo en Godot es difícil de considerar completado sin validar la ejecución visual del resultado
  - Se percibe que este campo no encaja bien con mis habilidades
  - A partir de mañana, se decidirá recopilar los patrones de trabajo de Godot necesarios y probar fine‑tuning propio
- Reflexión del desarrollo: [docs/retrospectives/2026-06-01.md](docs/es/retrospectives/2026-06-01.md)
- Acta de la reunión: [docs/meetings/2026-06-01.md](docs/es/meetings/2026-06-01.md)

</details>

<details>
<summary>mayo de 2026</summary>

### 29 de mayo de 2026

- Organización del entorno de automatización de Qwen Code
  - Sincronizar los flujos de trabajo `.github` y la ruta de configuración `.qwen` del repositorio original `qwen-code` en la rama `test/ci-verify`
  - El directorio `.qwen` está ignorado, por lo que se incluye obligatoriamente con `git add -f .qwen`
  - Verificar la configuración de GitHub Actions relacionada con revisión de PR de Qwen, triage de issues y bot de seguimiento
  - Ajustar el guardia del repositorio exclusivo `QwenLM/qwen-code` en el workflow de automatización de Qwen según el repositorio actual
- Resumen de la integración de la API de Qwen en RunPod auto‑alojada
  - Según los Secrets de GitHub Actions, se requieren `OPENAI_API_KEY`, `OPENAI_BASE_URL`, `OPENAI_MODEL`
  - `QWEN_CODE_BOT_TOKEN` y `CI_BOT_PAT` no son claves de API del modelo, sino tokens PAT de GitHub
- Limpieza de CI
  - Eliminar el chequeo SDK Python y el workflow de E2E Tests que asumen la estructura original de Qwen Code
  - El proyecto actual no contiene `packages/sdk-python`, `npm run build`, `npm run bundle` ni `test:e2e`, por lo que mantener el CI original provocaría fallos
  - `Idea World CI` se simplifica para el repositorio actual, centrado en `npm ci` + `npm run lint`
  - En PR #3, tras pasar la última revisión de lint y ejecutar manualmente la revisión de PR de Qwen, se completó el squash merge
- Investigación del MCP de búsqueda web
  - Se revisó `web-search-mcp`, que ofrece búsquedas en `bing`, `brave` y `duckduckgo`
  - Referencia: https://github.com/mrkrsl/web-search-mcp
  - Se planea forkearlo más adelante y personalizar el formato de resultados y el flujo de Qwen Code
- Problemas detectados al usar el modelo Qwen 3.6
  - Se interpretó erróneamente que la sincronización del workflow `.github` podía lograrse copiando algunos archivos de `.qwen`
  - Se confirmó que, cuanto más simple sea la sincronización de directorios, mayor es la necesidad de validar primero las diferencias entre origen y destino
  - La capacidad de buscar resultados en la web mejoró, pero la interpretación de esos resultados dentro del contexto de trabajo de código aún requiere validación adicional
- Después de las 2 p.m., una interrupción de internet desconectó el servidor Qwen en RunPod, deteniendo la verificación automática adicional
- Reflexión del desarrollo: [docs/retrospectives/2026-05-29.md](docs/es/retrospectives/2026-05-29.md)

### 28 de mayo de 2026

- Creación del proyecto
- Organización del concepto del juego de agricultura
- Recolección y descarga de assets del juego (132 PNG)
  - Clonar repositorios de GitHub: GuardianofNature, FarmLands, Sproutville, OldTownFarm, claude-farmer
  - Fuente: Sprout Lands (Cup Nooble, CC0), SpriteCook (CC0), Kenney (CC0), CraftPix (Licencia gratuita)
  - Clasificación de assets: characters (26), tiles (19), objects (36), ui (31)
  - Todos disponibles para uso comercial
- Configuración de la canalización CI/CD: GitHub Actions + reviewdog + ESLint + actionlint
  - Migración de ESLint v9 a configuración plana (`.eslintrc.json` → `eslint.config.js`)
  - Corrección del bug `fail_level` de reviewdog (`errors` → `error`)
  - Revisión de PR con CodeRabbit AI — todas las verificaciones aprobadas (5/5 ✅)
  - Integración con CodeFactor completada — puntuación de código (A~F) evaluada automáticamente
- Integración de herramientas de IA: CodeRabbit + Qwen Code (autoalojado en RunPod)
- LLM: Qwen 3.6 35B (RunPod) utilizado para el desarrollo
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
