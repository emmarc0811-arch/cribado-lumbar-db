# Cribado Clínico y Estratificación de Complejidad en Dolor Lumbar (CatSalut / APiC)

Base de datos clínica estructurada y motor de reglas de soporte a la decisión para **Atención Primaria y Comunitaria (APiC)** y **Fisioterapia Musculoesquelética**, alineada con el **Pla de Rehabilitació de Catalunya 2022**, el **Pla Funcional FisioAPiC** y el **Protocol d'Incapacitat Temporal (IT)**.

> **Aviso clínico:** Herramienta de soporte estructurado a la decisión clínica. Ninguna prueba, bandera roja, escala o clúster debe interpretarse de forma aislada ni sustituir el juicio clínico profesional.

---

## Estructura del Repositorio

```text
├── README.md                                       # Documentación clínica y técnica del repositorio
├── PROMPT_ANTIGRAVITY.md                           # Prompt maestro listo para generar la app en Antigravity
└── data/
    ├── formulario_medico_lumbar_catsalut_v3.json   # Formulario médico (7 pasos), SBST, RMDQ, CIM-10, CIF, motor CatSalut 2022 y plantilla eCAP
    └── guia_lumbar_database-v2.json                # Base de conocimiento ampliada, epidemiología, protocolos de imagen y 26 referencias bibliográficas
```

---

## Arquitectura Clínica del Formulario (`formulario_medico_lumbar_catsalut_v3.json`)

El flujo sigue una secuencia determinista de **7 pasos** diseñada para consulta de Medicina Familiar y Comunitaria (MF) y valoración compartida con Fisioterapia de Atención Primaria (FisioAPiC):

1. **Paso 1 — Contexto Basal, Situación Laboral y Anamnesis (ALÍCIA):** Edad (disparadores automáticos `>50`, `<45`, `>48`, `>65/75`), situación de IT, recurrencia anual, EVA (0–10), regla ALÍCIA y factores de riesgo modificables.
2. **Paso 2 — Puerta de Seguridad (Banderas Rojas):** Cribado bloqueante de Síndrome de Cauda Equina (`G83.4`), neoplasia (`C79.51`), infección vertebral (`M46.47`), fractura (`S32.0`/`M80.08`) y causas vasculares/viscerales (`I71.4`/`N20.0`). Cualquier ítem `CRITICAL` o `>= 2` ítems `HIGH` en un mismo bloque detiene la vía mecánica y activa derivación urgente.
3. **Paso 3 — Cribado Neurológico y Estenosis:** Regla de Hancock (4 ítems; `>= 3/4` confirma radiculopatía), pruebas neurodinámicas (Lasègue `<60°` como criterio de exclusión FisioAPiC grupal, Lasègue cruzado, Slump, FNST) y Regla de Cook para estenosis espinal (`>= 4/5`).
4. **Paso 4 — Dolor Inflamatorio Sistémico vs. Local:** Criterios ASAS (`>= 4/5` en dolor `>3 meses` -> `M45.9` y derivación a Reumatología) y cribado de inflamación local ("Sopa Química": Modic Tipo 1 y fisura anular HIZ).
5. **Paso 5 — Filtro *Gatekeeper* Biopsicosocial y Escalas Estandarizadas:**
   * Microcribado verbal rápido (Banderas Amarillas, Azules, Negras, Naranjas y Rosas).
   * **STarT Back Screening Tool (SBST):** 9 ítems literales (total 0–9, subescala psicosocial 0–5 -> Riesgo Bajo, Medio o Alto).
   * **Roland-Morris (RMDQ):** 24 ítems literales con vinculación directa (`linked_icf`) a códigos CIF y bandas de discapacidad (`0-8`, `9-16`, `17-24`; MCID `2-3` puntos).
   * **EuroQol-5D:** Registro basal obligatorio del Pla Funcional FisioAPiC.
6. **Paso 6 — Exploración Física, Diagnóstico Diferencial y Fenotipado (BACPAP):** Inspección/palpación, Test de Schöber modificado, prueba de autonomía para estirarse/levantarse del suelo (idoneidad grupal FisioAPiC), diferencial Cadera vs. ASI (FABER, FADIR, Fortin, Clúster de Laslett), subclasificación mecánica (Kemp, Batería de Luomajoki) y fenotipo BACPAP (nociceptivo, neuropático, nociplástico, mixto).
7. **Paso 7 — Codificación Integrada (CIM-10 + CIF) y Acuerdo Activo:** Selección de diagnóstico CIM-10 (19 códigos estructurados), matriz funcional CIF (`b`, `s`, `d`, `e` con calificadores `0..4` y `-4..+4` en factores ambientales) y registro de toma de decisiones compartida.

---

## Motor de Complejidad Resultante (CatSalut 2022 + FisioAPiC)

El motor `catsalut_2022_complexity_and_routing_engine` evalúa las reglas por orden estricto de prioridad (1 a 7) cruzando **CIM-10 + CIF + SBST + RMDQ + Banderas**:

| Prioridad | Nivel (`level_code`) | Circuito Asistencial Resultante |
| :---: | :--- | :--- |
| **1** | `URGENT_CRITICAL` | Derivación hospitalaria urgente + RM/imagen `<24-48h`. FisioAPiC contraindicado. |
| **2** | `SPECIALIZED_ETIOLOGIC` | Derivación especializada (Reumatología ASAS+, Urología/MI o Cirugía Vascular). |
| **3** | `HIGH_OR_VERY_HIGH_COMPLEXITY` | Servei de Rehabilitació (SR) Hospitalario / Raquis (estructural) o Circuito Multidisciplinar / RBEC / Salud Mental (biopsicosocial/laboral). |
| **4** | `MEDIUM_COMPLEXITY` | Servei de Rehabilitació Ambulatori (SR) para fisioterapia individual especializada. |
| **5** | `LOW_COMPLEXITY_FISIOAPIC_IT` | Derivación preferente FisioAPiC (`<7 días`) — Agenda Protocolo IT individual (`30 min`). |
| **6** | `LOW_COMPLEXITY_FISIOAPIC_GROUP` | Programa Grupal Columna FisioAPiC (6–8 sesiones) o visita individual `9R` vía interconsulta eCAP `9E` (`FIS01`). |
| **7** | `LOW_COMPLEXITY_AP_SELF_MANAGEMENT` | Autogestión guiada en AP (educación Metáfora del Vaso, mantenerse activo Grado A, sin pruebas de imagen de rutina). |

---

## Uso y Despliegue en Antigravity

1. Sube este repositorio a GitHub manteniendo la carpeta `/data`.
2. Abre tu proyecto en **Antigravity** y conecta este repositorio (o referencia los enlaces *Raw* de ambos JSON en `/data`).
3. Copia y pega el contenido íntegro de `PROMPT_ANTIGRAVITY.md` en el chat de Antigravity para generar la aplicación web en React + Tailwind CSS con motor lógico, visualización CIF, resumen para eCAP y exportación a PDF.

---

## Privacidad y Protección de Datos (RGPD)

La aplicación cliente generada a partir de esta base de datos está diseñada para operar **sin almacenamiento persistente de datos identificativos del paciente (cero PII en servidor)**. Los resultados deben copiarse manualmente al evolutivo de la historia clínica electrónica (**eCAP**) o imprimirse/exportarse localmente al finalizar la consulta.
