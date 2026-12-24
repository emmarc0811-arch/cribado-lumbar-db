# Arquitectura Modular Bilingüe (CA / ES) — Suite Clínica MSK ICS (`ics-msk-modular-v2`)

Esta carpeta (`data/`) contiene la base de datos clínica estratificada en **micro-JSONs bilingües** para **Suite Clínica de Cribratge Musculoesquelètic (ICS · APiC / CatSalut)**.

> **Fuente única oficial:** Esta carpeta `data/` (`v2.1.0`) es la única base modular oficial de la aplicación junto con los 24 PDFs oficiales de `pdfs/`. Los archivos monolíticos heredados de la raíz y la copia duplicada `data_modular_v2/` se retiraron para mantener el repositorio limpio (permanecen recuperables en el historial de Git).

---

## Estructura de carpetas

```text
data/
├── manifest.json                 # Índice maestro con rutas relativas y versiones
├── shared/
│   ├── branding_ics.json         # Paleta ICS, logotipos e identidad corporativa
│   └── cif_qualifiers.json       # Escalas CIF b/s/d (0..4) y ambiente e (-4..+4) + overrides por patología
├── lumbar/                       # Columna Lumbar v9.2.0
│   ├── meta_ui.json              # Metadatos, layout 2 vistas y Body Chart lumbar
│   ├── form_modules.json         # Módulos 1–7 con opciones bilingües neutras
│   ├── rules_catsalut.json       # Barems CatSalut 2022, prioridades P1–P8 y requisitos AP-AE
│   ├── education_recommendations.json  # Metáforas, historia natural y motor de consejos
│   ├── exercises_canal_salut.json      # 6 niveles Canal Salut + URLs de los 6 PDFs oficiales
│   ├── bibliography.json         # GPC (10) y evidencia científica (17)
│   ├── guides_visuals.json       # 27 guías "?" con SVGs animados + circuito Alt Empordà
│   └── demos.json                # 12 casos clínicos demo
└── shoulder/                     # Hombro · SDRMR / RCRSP v1.2.0
    ├── meta_ui.json              # Metadatos, layout 2 vistas y Body Chart EESS
    ├── form_modules.json         # Módulos 1–7 (incl. guía 24h STAR bilingüe y clústers)
    ├── rules_rcrsp.json          # Barems, prioridades P1–P8 (incl. Finestra CS EVA ≥7) y Choosing Wisely
    ├── education_recommendations.json  # 6 metáforas (incl. Burkhart/Pirámide) y 13 recomendaciones
    ├── exercises_star.json       # Prescriptor STAR-Shoulder + dosificación segura CA/ES
    ├── bibliography.json         # GPC y evidencia ordenada cronológicamente
    ├── guides_visuals.json       # 11 guías SVG animadas + keyframes + circuito Alt Empordà
    └── demos.json                # 6 casos clínicos demo
```

---

## Convención bilingüe sin duplicación

1. **Textos traducibles (`BiText`):** cualquier cadena con traducción propia se guarda una sola vez como:
   ```json
   {
     "ca": "Text en català normatiu",
     "es": "Texto en castellano"
   }
   ```
   Los campos invariantes (`id`, `code`, `trigger`, `color`, `url`, `value`, `year`, `local_pdf_filename`, etc.) permanecen como valores simples.

2. **Listas de opciones clínicas (`BiOption[]`):** dentro de `clinical_modules`, cada opción mantiene un identificador neutro estable (`id`), clave canónica de motor (`key`) y sus etiquetas visibles (`ca`, `es`):
   ```json
   {
     "id": "subagut_6_12_setmanes",
     "key": "Subagut (6-12 setmanes) / Subagudo (6-12 semanas)",
     "ca": "Subagut (6-12 setmanes)",
     "es": "Subagudo (6-12 semanas)"
   }
   ```
   Esto permite actualizar los textos visibles en catalán o castellano desde un único archivo sin duplicar JSONs ni romper las reglas del motor ni el cambio de idioma en caliente (`CA | ES`).

---

## Cómo añadir una nueva patología (ej. `cervical/` o `lower_limb/`)

1. Crear una carpeta `data/<region>/` replicando los mismos 8 archivos pequeños (`meta_ui.json`, `form_modules.json`, `rules_*.json`, `education_recommendations.json`, `exercises_*.json`, `bibliography.json`, `guides_visuals.json`, `demos.json`).
2. Reutilizar automáticamente `shared/branding_ics.json` y `shared/cif_qualifiers.json`.
3. Registrar la nueva clave bajo `"pathologies"` en `data/manifest.json`.
