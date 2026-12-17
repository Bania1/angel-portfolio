---
title: "El principio 90/10 en la generación de casos de uso con IA"
description: "Nota técnica sobre el diseño del AI Data Use Case Accelerator: dejar que la IA redacte ~90% de los artefactos técnicos manteniendo el 10% crítico bajo revisión de ingeniería humana."
pubDate: 2026-11-12
lang: "es"
category: "IA aplicada"
readingTime: "4 min"
draft: false
---

Convertir un problema de negocio en bruto y un conjunto de datos desordenado en una propuesta técnica estructurada suele llevar días de reuniones, modelado manual, pipelines repetitivos y documentación. Durante la **Hackathon Atmira** (`github.com/alarico97/Hackathon-Atmira`) construimos el **AI Data Use Case Accelerator** en Python alrededor de una regla simple: **90% generación con IA, 10% revisión de ingeniería humana**.

## Por qué la generación 100% autónoma falla en ingeniería

Intentar automatizar el 100% de una arquitectura de datos e IA sin puntos de control humanos suele producir propuestas frágiles: texto que parece plausible pero rompe en silencio supuestos del esquema o pasa por alto restricciones operativas.

El reparto 90/10 invierte el cuello de botella:

- **~90% del trabajo pesado con IA:** redactar estructura consistente, código base, diagramas y documentación en minutos en lugar de días.
- **10% de revisión humana de alto impacto:** validar compromisos de dominio, límites de seguridad y prioridades de negocio.

## Ocho artefactos deterministas por caso de uso

En lugar de una única respuesta libre de chat, cada ejecución produce **8 artefactos estandarizados** por caso:

1. **Requisitos MoSCoW** para alinear el alcance desde el principio.
2. **Modelo de datos** que define entidades y relaciones.
3. **Estructura del pipeline de datos**.
4. **Código de implementación** en Python.
5. **Tests automatizados** que cubren los comportamientos esperados.
6. **Diagramas Mermaid** para comunicar el sistema con claridad.
7. **Documentación técnica** lista para compartir.
8. **Validación automatizada** que verifica la completitud estructural antes de la entrega.

## Conclusión

La mayor ganancia de productividad no viene de sustituir el criterio de ingeniería, sino de eliminar el impuesto de la página en blanco para que los ingenieros dediquen su tiempo a revisar arquitectura en lugar de formatear entregables repetitivos.
