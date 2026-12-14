// Auto-generated Shoulder Clinical Guides, Animated SVGs & Demo Cases (Bilingual CA / ES)
// Upload `shoulder_guides_visuals_v1.json` to GitHub (`cribado-lumbar-db/main/`) for remote live updates.

export type BilingualText = {
  ca: string;
  es: string;
};

export interface ShoulderClinicalGuide {
  id: string;
  title: BilingualText;
  category: BilingualText;
  howTo: BilingualText;
  positiveVsFalse: BilingualText;
  cutoffs: BilingualText;
  clinicalImpact: BilingualText;
  visual: {
    caption: BilingualText;
    svg: string;
  };
}

export interface ShoulderDemoCase {
  id: string;
  label: BilingualText;
  patch: Record<string, unknown>;
}

export interface ShoulderGuidesPack {
  metadata: {
    id: string;
    version: string;
    last_updated: string;
    region: string;
    languages: string[];
    github_raw_url: string;
  };
  css_keyframes: string;
  clinical_guides: ShoulderClinicalGuide[];
  demo_cases: ShoulderDemoCase[];
  alt_emporda_shoulder_extra: {
    title: BilingualText;
    ecapCodes: Array<{ dest: BilingualText; code: string; criteria: BilingualText }>;
    antiNoceboPairs: Array<{ avoid: BilingualText; use: BilingualText }>;
  };
}

export const SHOULDER_GUIDES_GITHUB_RAW_URL =
  'https://raw.githubusercontent.com/emmarc0811-arch/cribado-lumbar-db/main/shoulder_guides_visuals_v1.json';

export const SHOULDER_GUIDES_LOCAL_FALLBACK: ShoulderGuidesPack = {
  "metadata": {
    "id": "SHOULDER_GUIDES_VISUALS_V1",
    "version": "1.0.0",
    "last_updated": "2026-12-14",
    "region": "shoulder",
    "languages": [
      "ca",
      "es"
    ],
    "github_raw_url": "https://raw.githubusercontent.com/emmarc0811-arch/cribado-lumbar-db/main/shoulder_guides_visuals_v1.json"
  },
  "css_keyframes": "/* Animated Clinical SVG Keyframes — Shoulder RCRSP Pack (100% offline) */\n.cl-visual-box.is-paused * { animation-play-state: paused !important; }\n@keyframes shPulseGlow { 0%, 100% { opacity: 0.45; } 50% { opacity: 1; } }\n.anim-sh-pulse { animation: shPulseGlow 2s ease-in-out infinite; }\n@keyframes shFlow { from { stroke-dashoffset: 24; } to { stroke-dashoffset: 0; } }\n.anim-sh-flow { animation: shFlow 1.2s linear infinite; }\n@keyframes shArcRaise { 0%, 15% { transform: rotate(15deg); } 50%, 70% { transform: rotate(-95deg); } 100% { transform: rotate(15deg); } }\n.anim-sh-arc { animation: shArcRaise 3.8s ease-in-out infinite; }\n@keyframes shDropArm { 0%, 20% { transform: rotate(-95deg); } 48% { transform: rotate(-55deg); } 65%, 85% { transform: rotate(10deg); } 100% { transform: rotate(-95deg); } }\n.anim-sh-drop { animation: shDropArm 3.4s cubic-bezier(0.55, 0.06, 0.68, 0.19) infinite; }\n@keyframes shErRotate { 0%, 20% { transform: rotate(0deg); } 55%, 75% { transform: rotate(48deg); } 100% { transform: rotate(0deg); } }\n.anim-sh-er { animation: shErRotate 3.4s ease-in-out infinite; }\n@keyframes shErBlocked { 0%, 20% { transform: rotate(0deg); } 55%, 75% { transform: rotate(14deg); } 100% { transform: rotate(0deg); } }\n.anim-sh-er-blocked { animation: shErBlocked 3.4s ease-in-out infinite; }\n@keyframes shSpurling { 0%, 20% { transform: rotate(0deg) translateY(0px); } 55%, 75% { transform: rotate(16deg) translateY(4px); } 100% { transform: rotate(0deg) translateY(0px); } }\n.anim-sh-spurling { animation: shSpurling 3.2s ease-in-out infinite; }\n@keyframes shCrossArm { 0%, 20% { transform: translateX(0px); } 55%, 75% { transform: translateX(-28px); } 100% { transform: translateX(0px); } }\n.anim-sh-cross { animation: shCrossArm 3s ease-in-out infinite; }\n@keyframes shApprehension { 0%, 20% { transform: rotate(0deg); } 55%, 75% { transform: rotate(-28deg); } 100% { transform: rotate(0deg); } }\n.anim-sh-appreh { animation: shApprehension 3.2s ease-in-out infinite; }\n",
  "clinical_guides": [
    {
      "id": "sh_red_flags",
      "title": {
        "ca": "Banderes Vermelles d'Espatlla — Porta de Seguretat",
        "es": "Banderas Rojas de Hombro — Puerta de Seguridad"
      },
      "category": {
        "ca": "Nivell 1 · Seguretat Urgent i Via Ràpida",
        "es": "Nivel 1 · Seguridad Urgente y Vía Rápida"
      },
      "howTo": {
        "ca": "Descartar activament 5 blocs: (1) Infecció/artritis sèptica (febre >38°C, calor, eritema), (2) Luxació no reduïda (trauma/epilèpsia/descàrrega) o luxació esternoclavicular posterior (dispnea/disfàgia), (3) Ruptura traumàtica aguda de maneguet (caiguda + pèrdua sobtada d'abducció o luxació en >40a amb debilitat RE), pectoral major o bíceps distal, (4) Massa òssia/parts toves o càncer + dolor nocturn no mecànic, (5) Dolor cardiopulmonar atípic o Arteritis de Cèl·lules Gegants (>50a).",
        "es": "Descartar activamente 5 bloques: (1) Infección/artritis séptica (fiebre >38°C, calor, eritema), (2) Luxación no reducida (trauma/epilepsia/descarga) o luxación esternoclavicular posterior (disnea/disfagia), (3) Rotura traumática aguda de manguito (caída + pérdida súbita de abducción o luxación en >40a con debilidad RE), pectoral mayor o bíceps distal, (4) Masa ósea/partes blandas o cáncer + dolor nocturno no mecánico, (5) Dolor cardiopulmonar atípico o Arteritis de Células Gigantes (>50a)."
      },
      "positiveVsFalse": {
        "ca": "Veritable positiu: pèrdua sobtada de força després de trauma agut o febre/tumefacció real. Fals positiu freqüent: dolor nocturn en recolzar-se sobre l'espatlla (propi de SDRMR/capsulitis) sense síndrome constitucional; ruptura proximal de bíceps (Signe de Popeye), que és de maneig conservador.",
        "es": "Verdadero positivo: pérdida súbita de fuerza tras trauma agudo o fiebre/tumefacción real. Falso positivo frecuente: dolor nocturno al apoyarse sobre el hombro (propio de RCRSP/capsulitis) sin síndrome constitucional; rotura proximal de bíceps (Signo de Popeye), que es de manejo conservador."
      },
      "cutoffs": {
        "ca": "Urgències el mateix dia: infecció, luxació no reduïda, EC posterior, cardiopulmonar o ACG. Via Ràpida COT (≤1 setm): ruptura traumàtica aguda de maneguet/pectoral/bíceps distal o fractura Rx. Via Ràpida Oncologia (≤2 setm): massa inexplicable o sospita tumoral.",
        "es": "Urgencias el mismo día: infección, luxación no reducida, EC posterior, cardiopulmonar o ACG. Vía Rápida COT (≤1 sem): rotura traumática aguda de manguito/pectoral/bíceps distal o fractura Rx. Vía Rápida Oncología (≤2 sem): masa inexplicable o sospecha tumoral."
      },
      "clinicalImpact": {
        "ca": "Redirecció immediata a Urgències o Via Ràpida COT/Oncologia. Contraindica FisioAPiC i exercici domiciliari fins a descartar lesió greu.",
        "es": "Redirección inmediata a Urgencias o Vía Rápida COT/Oncología. Contraindica FisioAPiC y ejercicio domiciliario hasta descartar lesión grave."
      },
      "visual": {
        "caption": {
          "ca": "Porta de seguretat d'espatlla: Urgències mateix dia vs. Via Ràpida COT (≤1s) / Oncologia (≤2s)",
          "es": "Puerta de seguridad de hombro: Urgencias mismo día vs. Vía Rápida COT (≤1s) / Oncología (≤2s)"
        },
        "svg": "<svg viewBox=\"0 0 360 190\" class=\"cl-anim-svg\" role=\"img\" aria-label=\"Banderas Rojas de Hombro\">\n  <rect x=\"0\" y=\"0\" width=\"360\" height=\"190\" rx=\"10\" fill=\"#FEF2F2\"/>\n  <text x=\"14\" y=\"21\" font-size=\"11\" font-weight=\"800\" fill=\"#991B1B\">Porta de Seguretat Espatlla · 5 Blocs</text>\n  <circle cx=\"48\" cy=\"104\" r=\"30\" fill=\"#DC2626\" class=\"anim-sh-pulse\"/>\n  <text x=\"48\" y=\"99\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#FFFFFF\">URGENT</text>\n  <text x=\"48\" y=\"113\" text-anchor=\"middle\" font-size=\"8.5\" font-weight=\"700\" fill=\"#FEE2E2\">&lt;24h / 1-2s</text>\n  <g font-size=\"9.2\" font-weight=\"700\">\n    <rect x=\"92\" y=\"32\" width=\"254\" height=\"26\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#FCA5A5\"/>\n    <text x=\"100\" y=\"49\" fill=\"#991B1B\">1. Infecció / Artritis sèptica (Urgències &lt;24h)</text>\n    <rect x=\"92\" y=\"63\" width=\"254\" height=\"26\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#FCA5A5\"/>\n    <text x=\"100\" y=\"80\" fill=\"#991B1B\">2. Luxació no reduïda / EC post. (Urgències)</text>\n    <rect x=\"92\" y=\"94\" width=\"254\" height=\"26\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#FDBA74\"/>\n    <text x=\"100\" y=\"111\" fill=\"#9A3412\">3. Ruptura traumàtica aguda (Via Ràpida COT ≤1s)</text>\n    <rect x=\"92\" y=\"125\" width=\"254\" height=\"26\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#FDBA74\"/>\n    <text x=\"100\" y=\"142\" fill=\"#9A3412\">4. Massa / sospita tumoral (Via Ràpida ≤2s)</text>\n    <rect x=\"92\" y=\"156\" width=\"254\" height=\"26\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#FCA5A5\"/>\n    <text x=\"100\" y=\"173\" fill=\"#991B1B\">5. Cardiopulmonar / ACG &gt;50a (Urgències)</text>\n  </g>\n</svg>"
      }
    },
    {
      "id": "sh_cervical_screen",
      "title": {
        "ca": "Cribratge Cervical (Coll vs. Espatlla) i Test de Spurling",
        "es": "Cribado Cervical (Cuello vs. Hombro) y Test de Spurling"
      },
      "category": {
        "ca": "Nivell 1 · Diferenciació Coll vs. Espatlla",
        "es": "Nivel 1 · Diferenciación Cuello vs. Hombro"
      },
      "howTo": {
        "ca": "1) Preguntar si el dolor baixa per sota del colze o hi ha parestèsies a l'avantbraç/mà. 2) Demanar mobilitat cervical activa (flexió, extensió, rotacions). 3) Test de Spurling: extensió + inclinació lateral cap al costat afectat + compressió axial suau sobre el vèrtex cranial.",
        "es": "1) Preguntar si el dolor baja por debajo del codo o hay parestesias en antebrazo/mano. 2) Pedir movilidad cervical activa (flexión, extensión, rotaciones). 3) Test de Spurling: extensión + inclinación lateral hacia el lado afecto + compresión axial suave sobre el vértex craneal."
      },
      "positiveVsFalse": {
        "ca": "Positiu veritable: el moviment cervical o Spurling reprodueix el dolor principal de l'espatlla o irradia distalment al colze/mà (arrel C5–C8). Fals positiu: lleugera tirantor cervical local contralateral per tensió muscular de trapezi sense reproduir el dolor d'espatlla.",
        "es": "Positivo verdadero: el movimiento cervical o Spurling reproduce el dolor principal del hombro o irradia distalmente al codo/mano (raíz C5–C8). Falso positivo: ligera tirantez cervical local contralateral por tensión de trapecio sin reproducir el dolor de hombro."
      },
      "cutoffs": {
        "ca": "Spurling té alta especificitat (Sp 89–100%). Clúster de Wainner (Spurling + Distracció + Rotació cervical <60° + ULNT1): ≥3/4 confirma radiculopatia cervical (+LR 6.1).",
        "es": "Spurling tiene alta especificidad (Sp 89–100%). Clúster de Wainner (Spurling + Distracción + Rotación cervical <60° + ULNT1): ≥3/4 confirma radiculopatía cervical (+LR 6.1)."
      },
      "clinicalImpact": {
        "ca": "Si és positiu, redirigeix el pacient a la Via Clínica de Columna Cervical abans de tractar l'espatlla com a patologia primària.",
        "es": "Si es positivo, redirige al paciente a la Vía Clínica de Columna Cervical antes de tratar el hombro como patología primaria."
      },
      "visual": {
        "caption": {
          "ca": "Test de Spurling (inclinació + compressió axial) i alerta d'irradiació distal al colze",
          "es": "Test de Spurling (inclinación + compresión axial) y alerta de irradiación distal al codo"
        },
        "svg": "<svg viewBox=\"0 0 360 190\" class=\"cl-anim-svg\" role=\"img\" aria-label=\"Cribado Cervical y Test de Spurling\">\n  <rect x=\"0\" y=\"0\" width=\"360\" height=\"190\" rx=\"10\" fill=\"#F8FBFE\"/>\n  <text x=\"14\" y=\"20\" font-size=\"11\" font-weight=\"800\" fill=\"#003B5C\">Cribratge Cervical (Coll vs. Espatlla)</text>\n  <rect x=\"52\" y=\"96\" width=\"68\" height=\"68\" rx=\"14\" fill=\"#DBEAFE\" stroke=\"#003B5C\" stroke-width=\"2\"/>\n  <g class=\"anim-sh-spurling\" style=\"transform-origin:86px 96px;\">\n    <circle cx=\"86\" cy=\"64\" r=\"18\" fill=\"#E2E8F0\" stroke=\"#003B5C\" stroke-width=\"2.2\"/>\n    <line x1=\"86\" y1=\"24\" x2=\"86\" y2=\"42\" stroke=\"#DC2626\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n    <polygon points=\"86,47 80,38 92,38\" fill=\"#DC2626\"/>\n  </g>\n  <path d=\"M 118 104 L 146 132 L 154 172\" fill=\"none\" stroke=\"#0066A1\" stroke-width=\"9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n  <path d=\"M 96 86 Q 124 102 154 170\" fill=\"none\" stroke=\"#EF4444\" stroke-width=\"2.8\" stroke-dasharray=\"5 3\" class=\"anim-sh-flow\"/>\n  <line x1=\"126\" y1=\"136\" x2=\"164\" y2=\"136\" stroke=\"#B45309\" stroke-width=\"1.8\" stroke-dasharray=\"3 2\"/>\n  <text x=\"128\" y=\"132\" font-size=\"8.2\" font-weight=\"800\" fill=\"#B45309\">Colze</text>\n  <rect x=\"184\" y=\"38\" width=\"162\" height=\"132\" rx=\"8\" fill=\"#FFF7ED\" stroke=\"#FDBA74\"/>\n  <text x=\"192\" y=\"57\" font-size=\"9.5\" font-weight=\"800\" fill=\"#9A3412\">Criteris Via Cervical:</text>\n  <text x=\"192\" y=\"76\" font-size=\"8.8\" fill=\"#1E293B\">• Coll reprodueix dolor</text>\n  <text x=\"192\" y=\"94\" font-size=\"8.8\" fill=\"#1E293B\">• Dolor distal al colze</text>\n  <text x=\"192\" y=\"112\" font-size=\"8.8\" fill=\"#1E293B\">• Parestèsies mà (C5-T1)</text>\n  <text x=\"192\" y=\"130\" font-size=\"8.8\" fill=\"#1E293B\">• Spurling + (Sp 89-100%)</text>\n  <text x=\"192\" y=\"156\" font-size=\"9\" font-weight=\"800\" fill=\"#EA580C\">→ Seguir Via Cervical</text>\n</svg>"
      }
    },
    {
      "id": "sh_passive_er",
      "title": {
        "ca": "Rotació Externa Passiva (0° ABD) i Antepulsió 100°",
        "es": "Rotación Externa Pasiva (0° ABD) y Antepulsión 100°"
      },
      "category": {
        "ca": "Nivell 1 · Discriminador Clau (Rigidesa vs. SDRMR)",
        "es": "Nivel 1 · Discriminador Clave (Rigidez vs. RCRSP)"
      },
      "howTo": {
        "ca": "Colzes enganxats al tronc a 90° de flexió (0° d'abducció). Portar passivament tots dos avantbraços cap enfora comparant l'angle bilateral. Comprovar també l'antepulsió activa (talls protocol AP-AE: >100° vs. <100°).",
        "es": "Codos pegados al tronco a 90° de flexión (0° de abducción). Llevar pasivamente ambos antebrazos hacia fuera comparando el ángulo bilateral. Comprobar también la antepulsión activa (cortes protocolo AP-AE: >100° vs. <100°)."
      },
      "positiveVsFalse": {
        "ca": "Restricció passiva real (topall ferm capsular/ossi ≥50% respecte al costat sa) diferencia Capsulitis Adhesiva (40–65a) o Artrosi GH (>60a) d'un SDRMR. Fals positiu: defensa muscular antàlgica en fase aguda (revalorar en supí amb l'espatlla relaxada).",
        "es": "Restricción pasiva real (tope firme capsular/óseo ≥50% respecto al lado sano) diferencia Capsulitis Adhesiva (40–65a) o Artrosis GH (>60a) de un RCRSP. Falso positivo: defensa muscular antiálgica en fase aguda (reevaluar en supino con el hombro relajado)."
      },
      "cutoffs": {
        "ca": "RE passiva conservada (<50% pèrdua) + antepulsión >100° = descarta capsulitis/artrosi avançada (apte AP/FisioAPiC). RE passiva reduïda ≥50% o antepulsión <100° = demanar Rx simple AP vertadera + Axil·lar i derivar a Servei de Rehabilitació (SR).",
        "es": "RE pasiva conservada (<50% pérdida) + antepulsión >100° = descarta capsulitis/artrosis avanzada (apto AP/FisioAPiC). RE pasiva reducida ≥50% o antepulsión <100° = pedir Rx simple AP verdadera + Axilar y derivar a Servei de Rehabilitació (SR)."
      },
      "clinicalImpact": {
        "ca": "És la prova individual més decisiva de l'algoritme BESS/BOA per separar espatlla rígida (Rx + SR) de dolor subacromial/SDRMR (FisioAPiC sense imatge).",
        "es": "Es la prueba individual más decisiva del algoritmo BESS/BOA para separar hombro rígido (Rx + SR) de dolor subacromial/RCRSP (FisioAPiC sin imagen)."
      },
      "visual": {
        "caption": {
          "ca": "Comparativa bilateral RE passiva a 0°: conservada (verd) vs. bloqueig ≥50% (capsulitis/artrosi)",
          "es": "Comparativa bilateral RE pasiva a 0°: conservada (verde) vs. bloqueo ≥50% (capsulitis/artrosis)"
        },
        "svg": "<svg viewBox=\"0 0 360 190\" class=\"cl-anim-svg\" role=\"img\" aria-label=\"Rotacion Externa Pasiva comparativa\">\n  <rect x=\"0\" y=\"0\" width=\"360\" height=\"190\" rx=\"10\" fill=\"#F8FBFE\"/>\n  <text x=\"14\" y=\"20\" font-size=\"11\" font-weight=\"800\" fill=\"#003B5C\">Rotació Externa Passiva (0° ABD) — Vista Superior</text>\n  <ellipse cx=\"105\" cy=\"96\" rx=\"44\" ry=\"22\" fill=\"#DBEAFE\" stroke=\"#003B5C\" stroke-width=\"2\"/>\n  <circle cx=\"105\" cy=\"92\" r=\"14\" fill=\"#E2E8F0\" stroke=\"#003B5C\" stroke-width=\"2\"/>\n  <g class=\"anim-sh-er\" style=\"transform-origin:62px 98px;\">\n    <line x1=\"62\" y1=\"98\" x2=\"62\" y2=\"152\" stroke=\"#15803D\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n  </g>\n  <g class=\"anim-sh-er-blocked\" style=\"transform-origin:148px 98px;\">\n    <line x1=\"148\" y1=\"98\" x2=\"148\" y2=\"152\" stroke=\"#DC2626\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n  </g>\n  <text x=\"34\" y=\"172\" font-size=\"8.8\" font-weight=\"800\" fill=\"#15803D\">Costat sa (~60°)</text>\n  <text x=\"122\" y=\"172\" font-size=\"8.8\" font-weight=\"800\" fill=\"#DC2626\">Bloqueig ≥50%</text>\n  <rect x=\"192\" y=\"38\" width=\"154\" height=\"62\" rx=\"8\" fill=\"#ECFDF5\" stroke=\"#10B981\"/>\n  <text x=\"200\" y=\"56\" font-size=\"9.2\" font-weight=\"800\" fill=\"#047857\">✓ RE Passiva normal:</text>\n  <text x=\"200\" y=\"72\" font-size=\"8.5\" fill=\"#065F46\">Descarta capsulitis i</text>\n  <text x=\"200\" y=\"86\" font-size=\"8.5\" fill=\"#065F46\">artrosi GH → SDRMR</text>\n  <rect x=\"192\" y=\"108\" width=\"154\" height=\"64\" rx=\"8\" fill=\"#FEF2F2\" stroke=\"#FCA5A5\"/>\n  <text x=\"200\" y=\"126\" font-size=\"9.2\" font-weight=\"800\" fill=\"#B91C1C\">⚠ Pèrdua ≥50% RE:</text>\n  <text x=\"200\" y=\"142\" font-size=\"8.5\" fill=\"#991B1B\">Capsulitis vs. Artrosi GH</text>\n  <text x=\"200\" y=\"156\" font-size=\"8.5\" font-weight=\"700\" fill=\"#991B1B\">→ Rx AP+Axil·lar + SR</text>\n</svg>"
      }
    },
    {
      "id": "sh_michener",
      "title": {
        "ca": "Clúster de Michener (5 Proves) — Dolor Subacromial / SDRMR",
        "es": "Clúster de Michener (5 Pruebas) — Dolor Subacromial / RCRSP"
      },
      "category": {
        "ca": "Nivell 2 · Clúster Diagnòstic SDRMR",
        "es": "Nivel 2 · Clúster Diagnóstico RCRSP"
      },
      "howTo": {
        "ca": "Combinar 5 proves: (1) Hawkins-Kennedy (flexió 90° + rotació interna forçada), (2) Neer (elevació passiva màxima en rotació interna fixant escàpula), (3) Arc Dolorós (dolor actiu entre 60° i 120° d'abducció), (4) Jobe / Empty-Full Can (abducció 90° en pla escapular 30°), (5) Dolor o debilitat en Rotació Externa resistida.",
        "es": "Combinar 5 pruebas: (1) Hawkins-Kennedy (flexión 90° + rotación interna forzada), (2) Neer (elevación pasiva máxima en rotación interna fijando escápula), (3) Arco Doloroso (dolor activo entre 60° y 120° de abducción), (4) Jobe / Empty-Full Can (abducción 90° en plano escapular 30°), (5) Dolor o debilidad en Rotación Externa resistida."
      },
      "positiveVsFalse": {
        "ca": "Cap prova aïllada és diagnòstica: Hawkins i Neer són molt sensibles per descartar si són negatius (SnNout), mentre que l'Arc Dolorós és específic per confirmar (SpPin). Evitar etiquetes nocebo ('pinçament/os frega tendó') en explicar el resultat.",
        "es": "Ninguna prueba aislada es diagnóstica: Hawkins y Neer son muy sensibles para descartar si son negativos (SnNout), mientras que el Arco Doloroso es específico para confirmar (SpPin). Evitar etiquetas nocebo ('pinzamiento/hueso roza tendón') al explicar el resultado."
      },
      "cutoffs": {
        "ca": "≥3 de 5 proves positives confirma SDRMR (Sensibilitat 75%, Especificitat 74%, +LR 2.93). <3 de 5 redueix la probabilitat (-LR 0.34). Recomanació Grau B (JOSPT 2025).",
        "es": "≥3 de 5 pruebas positivas confirma RCRSP (Sensibilidad 75%, Especificidad 74%, +LR 2.93). <3 de 5 reduce la probabilidad (-LR 0.34). Recomendación Grado B (JOSPT 2025)."
      },
      "clinicalImpact": {
        "ca": "Confirma Dolor d'Espatlla Relacionat amb el Maneguet (M75.4 / M75.1) -> 1a línia: Educació + Exercici progressiu 12 setmanes (FisioAPiC) sense Eco/RM inicial.",
        "es": "Confirma Dolor de Hombro Relacionado con el Manguito (M75.4 / M75.1) -> 1ª línea: Educación + Ejercicio progresivo 12 semanas (FisioAPiC) sin Eco/RM inicial."
      },
      "visual": {
        "caption": {
          "ca": "Animació de l'Arc Dolorós (60°–120°) i les 5 proves del Clúster de Michener (≥3/5)",
          "es": "Animación del Arco Doloroso (60°–120°) y las 5 pruebas del Clúster de Michener (≥3/5)"
        },
        "svg": "<svg viewBox=\"0 0 360 190\" class=\"cl-anim-svg\" role=\"img\" aria-label=\"Cluster de Michener y Arco Doloroso\">\n  <rect x=\"0\" y=\"0\" width=\"360\" height=\"190\" rx=\"10\" fill=\"#F8FBFE\"/>\n  <text x=\"14\" y=\"20\" font-size=\"11\" font-weight=\"800\" fill=\"#003B5C\">Clúster de Michener (≥3/5) · Arc Dolorós</text>\n  <path d=\"M 88 94 L 146 66 A 64 64 0 0 1 146 122 Z\" fill=\"#FDE68A\" opacity=\"0.7\"/>\n  <text x=\"136\" y=\"98\" font-size=\"9\" font-weight=\"800\" fill=\"#B45309\">60°–120°</text>\n  <circle cx=\"72\" cy=\"54\" r=\"12\" fill=\"#E2E8F0\" stroke=\"#003B5C\" stroke-width=\"2\"/>\n  <rect x=\"58\" y=\"68\" width=\"28\" height=\"72\" rx=\"10\" fill=\"#DBEAFE\" stroke=\"#003B5C\" stroke-width=\"2\"/>\n  <g class=\"anim-sh-arc\" style=\"transform-origin:84px 86px;\">\n    <line x1=\"84\" y1=\"86\" x2=\"84\" y2=\"148\" stroke=\"#0066A1\" stroke-width=\"9\" stroke-linecap=\"round\"/>\n  </g>\n  <rect x=\"184\" y=\"34\" width=\"162\" height=\"140\" rx=\"8\" fill=\"#EFF6FF\" stroke=\"#BFDBFE\"/>\n  <text x=\"192\" y=\"52\" font-size=\"9.5\" font-weight=\"800\" fill=\"#1D4ED8\">5 Proves Michener:</text>\n  <text x=\"192\" y=\"70\" font-size=\"8.8\" fill=\"#1E293B\">1. Hawkins-Kennedy (Sn)</text>\n  <text x=\"192\" y=\"86\" font-size=\"8.8\" fill=\"#1E293B\">2. Signe de Neer (Sn)</text>\n  <text x=\"192\" y=\"102\" font-size=\"8.8\" fill=\"#1E293B\">3. Arc Dolorós 60°-120°</text>\n  <text x=\"192\" y=\"118\" font-size=\"8.8\" fill=\"#1E293B\">4. Jobe (Empty/Full Can)</text>\n  <text x=\"192\" y=\"134\" font-size=\"8.8\" fill=\"#1E293B\">5. Rotació Externa resist.</text>\n  <text x=\"192\" y=\"158\" font-size=\"9.2\" font-weight=\"800\" fill=\"#047857\">≥3/5 → SDRMR (+LR 2.93)</text>\n</svg>"
      }
    },
    {
      "id": "sh_park_lag",
      "title": {
        "ca": "Clúster de Park (3/3), Drop-Arm i Lag Signs — Ruptura Completa",
        "es": "Clúster de Park (3/3), Drop-Arm y Lag Signs — Rotura Completa"
      },
      "category": {
        "ca": "Nivell 2 · Integritat del Maneguet",
        "es": "Nivel 2 · Integridad del Manguito"
      },
      "howTo": {
        "ca": "Clúster de Park: (1) Arc dolorós positiu, (2) Drop-Arm Test (elevar passivament a 90–120° i demanar baixar a poc a poc; positiu si el braç cau sobtadament), (3) Debilitat en Rotació Externa resistida a 0°. Afegir ERLS (External Rotation Lag Sign: el braç cau cap endins en deixar anar la RE passiva).",
        "es": "Clúster de Park: (1) Arco doloroso positivo, (2) Drop-Arm Test (elevar pasivamente a 90–120° y pedir bajar despacio; positivo si el brazo cae súbitamente), (3) Debilidad en Rotación Externa resistida a 0°. Añadir ERLS (External Rotation Lag Sign: el brazo cae hacia dentro al soltar la RE pasiva)."
      },
      "positiveVsFalse": {
        "ca": "Positiu veritable: caiguda incontrolada del braç o pèrdua real de posició en ERLS (especificitat 88–98%). Recordar que en dolor agut la inhibició reflexa pot simular debilitat; valorar sempre si hi ha hagut traumatisme agut.",
        "es": "Positivo verdadero: caída incontrolada del brazo o pérdida real de posición en ERLS (especificidad 88–98%). Recordar que en dolor agudo la inhibición refleja puede simular debilidad; valorar siempre si hubo traumatismo agudo."
      },
      "cutoffs": {
        "ca": "3/3 positius a Park: +LR 15.57 (91% de probabilitat post-test de ruptura d'espessor complet). Drop-Arm o ERLS positiu justifica imatge (Ecografia) en context adient.",
        "es": "3/3 positivos en Park: +LR 15.57 (91% de probabilidad post-test de rotura de espesor completo). Drop-Arm o ERLS positivo justifica imagen (Ecografía) en contexto adecuado."
      },
      "clinicalImpact": {
        "ca": "Si és postraumàtic agut (<65a o >40a post-luxació) -> Via Ràpida COT (≤1 setm). Si és degeneratiu atraumàtic -> Evidència forta (AAOS) que 12 setmanes de fisioteràpia equivalen a cirurgia en ruptures petites-mitjanes.",
        "es": "Si es postraumático agudo (<65a o >40a post-luxación) -> Vía Rápida COT (≤1 sem). Si es degenerativo atraumático -> Evidencia fuerte (AAOS) de que 12 semanas de fisioterapia equivalen a cirugía en roturas pequeñas-medianas."
      },
      "visual": {
        "caption": {
          "ca": "Signe de caiguda del braç (Drop-Arm) + debilitat RE = Clúster de Park (+LR 15,57)",
          "es": "Signo de caída del brazo (Drop-Arm) + debilidad RE = Clúster de Park (+LR 15,57)"
        },
        "svg": "<svg viewBox=\"0 0 360 190\" class=\"cl-anim-svg\" role=\"img\" aria-label=\"Cluster de Park y Drop Arm Test\">\n  <rect x=\"0\" y=\"0\" width=\"360\" height=\"190\" rx=\"10\" fill=\"#F8FBFE\"/>\n  <text x=\"14\" y=\"20\" font-size=\"11\" font-weight=\"800\" fill=\"#003B5C\">Clúster de Park (3/3) &amp; Drop-Arm Test</text>\n  <circle cx=\"72\" cy=\"54\" r=\"12\" fill=\"#E2E8F0\" stroke=\"#003B5C\" stroke-width=\"2\"/>\n  <rect x=\"58\" y=\"68\" width=\"28\" height=\"72\" rx=\"10\" fill=\"#DBEAFE\" stroke=\"#003B5C\" stroke-width=\"2\"/>\n  <g class=\"anim-sh-drop\" style=\"transform-origin:84px 86px;\">\n    <line x1=\"84\" y1=\"86\" x2=\"84\" y2=\"148\" stroke=\"#DC2626\" stroke-width=\"9\" stroke-linecap=\"round\"/>\n  </g>\n  <path d=\"M 142 74 A 56 56 0 0 1 118 142\" fill=\"none\" stroke=\"#DC2626\" stroke-width=\"2.2\" stroke-dasharray=\"4 3\"/>\n  <text x=\"122\" y=\"156\" font-size=\"8.5\" font-weight=\"800\" fill=\"#B91C1C\">Caiguda sobtada</text>\n  <rect x=\"176\" y=\"34\" width=\"170\" height=\"140\" rx=\"8\" fill=\"#FEF2F2\" stroke=\"#FCA5A5\"/>\n  <text x=\"184\" y=\"52\" font-size=\"9.5\" font-weight=\"800\" fill=\"#991B1B\">3 Criteris de Park:</text>\n  <text x=\"184\" y=\"72\" font-size=\"8.8\" fill=\"#1E293B\">1. Arc dolorós positiu</text>\n  <text x=\"184\" y=\"90\" font-size=\"8.8\" fill=\"#1E293B\">2. Drop-Arm + (Sp 88-98%)</text>\n  <text x=\"184\" y=\"108\" font-size=\"8.8\" fill=\"#1E293B\">3. Debilitat RE a 0° (Sp 87%)</text>\n  <text x=\"184\" y=\"132\" font-size=\"9\" font-weight=\"800\" fill=\"#B91C1C\">3/3 → +LR 15.57 (91% prob.)</text>\n  <text x=\"184\" y=\"154\" font-size=\"8.5\" fill=\"#7F1D1D\">Trauma agut → COT ≤1 setm</text>\n</svg>"
      }
    },
    {
      "id": "sh_ac_biceps_sub",
      "title": {
        "ca": "Subescapular, Articulació AC (Cross-Arm) i Bíceps (Rosas)",
        "es": "Subescapular, Articulación AC (Cross-Arm) y Bíceps (Rosas)"
      },
      "category": {
        "ca": "Nivell 2 · Diagnòstic Diferencial Anterior",
        "es": "Nivel 2 · Diagnóstico Diferencial Anterior"
      },
      "howTo": {
        "ca": "AC: palpació selectiva + Cross-Arm Adduction (flexió 90° i adducció horitzontal creuada cap a l'espatlla contrària). Subescapular: Bear-Hug (mà sobre espatlla contrària resistint aixecament), Belly-Press o Lift-Off. Bíceps (Rosas): Uppercut Test + palpació corredora bicipital (o Speed/Yergason).",
        "es": "AC: palpación selectiva + Cross-Arm Adduction (flexión 90° y aducción horizontal cruzada hacia el hombro contrario). Subescapular: Bear-Hug (mano sobre hombro contrario resistiendo levantamiento), Belly-Press o Lift-Off. Bíceps (Rosas): Uppercut Test + palpación corredera bicipital (o Speed/Yergason)."
      },
      "positiveVsFalse": {
        "ca": "Cross-Arm positiu per a AC ha de provocar dolor puntual a la part superior (articulació AC), no dolor profund posterior (càpsula posterior). En bíceps, el clúster Uppercut + palpació supera Speed/Yergason aïllats.",
        "es": "Cross-Arm positivo para AC debe provocar dolor puntual en la cima del hombro (articulación AC), no dolor profundo posterior (cápsula posterior). En bíceps, el clúster Uppercut + palpación supera a Speed/Yergason aislados."
      },
      "cutoffs": {
        "ca": "Cross-Arm Adduction: +LR 3.67 per patologia AC. Clúster Bíceps de Rosas (Uppercut + palpació): Sensibilitat 88.3%, Especificitat 93.3%. O'Brien + Anterior Slide combinats per sospita SLAP.",
        "es": "Cross-Arm Adduction: +LR 3.67 para patología AC. Clúster Bíceps de Rosas (Uppercut + palpación): Sensibilidad 88.3%, Especificidad 93.3%. O'Brien + Anterior Slide combinados para sospecha SLAP."
      },
      "clinicalImpact": {
        "ca": "La patologia AC lleu i la tendinopatia bicipital són de maneig conservador (AP/FisioAPiC). Les lesions SLAP en joves esportistes que fracassen als 3–6 mesos de fisio es deriven a COT.",
        "es": "La patología AC leve y la tendinopatía bicipital son de manejo conservador (AP/FisioAPiC). Las lesiones SLAP en jóvenes deportistas que fracasan a los 3–6 meses de fisio se derivan a COT."
      },
      "visual": {
        "caption": {
          "ca": "Adducció creuada (Cross-Arm) per a articulació AC, Bear-Hug (subescapular) i Rosas (bíceps)",
          "es": "Aducción cruzada (Cross-Arm) para articulación AC, Bear-Hug (subescapular) y Rosas (bíceps)"
        },
        "svg": "<svg viewBox=\"0 0 360 190\" class=\"cl-anim-svg\" role=\"img\" aria-label=\"Cross Arm AC Subescapular y Biceps\">\n  <rect x=\"0\" y=\"0\" width=\"360\" height=\"190\" rx=\"10\" fill=\"#F8FBFE\"/>\n  <text x=\"14\" y=\"20\" font-size=\"11\" font-weight=\"800\" fill=\"#003B5C\">AC (Cross-Arm), Subescapular i Bíceps</text>\n  <circle cx=\"88\" cy=\"52\" r=\"13\" fill=\"#E2E8F0\" stroke=\"#003B5C\" stroke-width=\"2\"/>\n  <rect x=\"54\" y=\"68\" width=\"68\" height=\"78\" rx=\"12\" fill=\"#DBEAFE\" stroke=\"#003B5C\" stroke-width=\"2\"/>\n  <circle cx=\"116\" cy=\"72\" r=\"6\" fill=\"#DC2626\" class=\"anim-sh-pulse\"/>\n  <g class=\"anim-sh-cross\">\n    <line x1=\"118\" y1=\"88\" x2=\"72\" y2=\"82\" stroke=\"#0066A1\" stroke-width=\"9\" stroke-linecap=\"round\"/>\n  </g>\n  <text x=\"38\" y=\"164\" font-size=\"8.5\" font-weight=\"800\" fill=\"#003B5C\">Dolor puntual AC</text>\n  <g font-size=\"8.8\" font-weight=\"700\">\n    <rect x=\"164\" y=\"34\" width=\"182\" height=\"42\" rx=\"7\" fill=\"#FEF2F2\" stroke=\"#FCA5A5\"/>\n    <text x=\"172\" y=\"51\" fill=\"#991B1B\">AC: Cross-Arm (+LR 3.67)</text>\n    <text x=\"172\" y=\"66\" font-weight=\"600\" fill=\"#7F1D1D\">Palpació AC + arc alt 160-180°</text>\n    <rect x=\"164\" y=\"82\" width=\"182\" height=\"42\" rx=\"7\" fill=\"#EFF6FF\" stroke=\"#BFDBFE\"/>\n    <text x=\"172\" y=\"99\" fill=\"#1D4ED8\">Subescapular: Bear-Hug</text>\n    <text x=\"172\" y=\"114\" font-weight=\"600\" fill=\"#1E3A8A\">Belly-Press / Lift-Off / RI resist.</text>\n    <rect x=\"164\" y=\"130\" width=\"182\" height=\"42\" rx=\"7\" fill=\"#ECFDF5\" stroke=\"#A7F3D0\"/>\n    <text x=\"172\" y=\"147\" fill=\"#047857\">Bíceps (Rosas): Uppercut +</text>\n    <text x=\"172\" y=\"162\" font-weight=\"600\" fill=\"#065F46\">Palpació corredora (Sp 93%)</text>\n  </g>\n</svg>"
      }
    },
    {
      "id": "sh_instability",
      "title": {
        "ca": "Inestabilitat Glenohumeral (Aprehensió/Recol·locació i Jerk/Kim)",
        "es": "Inestabilidad Glenohumeral (Aprehensión/Recolocación y Jerk/Kim)"
      },
      "category": {
        "ca": "Nivell 2 · Diferencial (10–35/40 anys)",
        "es": "Nivel 2 · Diferencial (10–35/40 años)"
      },
      "howTo": {
        "ca": "Anterior: pacient en supí, abducció 90° + rotació externa progressiva (Aprehensió); si apareix sensació que l'espatlla surt, aplicar pressió anteroposterior sobre el cap humeral (Recol·locació: alleuja l'aprehensió). Posterior: Jerk Test i Kim Test. Atraumàtica: cribrar hiperlaxitud (Beighton ≥4–5/9 i Sulcus Sign >2 cm).",
        "es": "Anterior: paciente en supino, abducción 90° + rotación externa progresiva (Aprehensión); si aparece sensación de que el hombro se sale, aplicar presión anteroposterior sobre la cabeza humeral (Recolocación: alivia la aprehensión). Posterior: Jerk Test y Kim Test. Atraumática: cribar hiperlaxitud (Beighton ≥4–5/9 y Sulcus Sign >2 cm)."
      },
      "positiveVsFalse": {
        "ca": "CRITERI CLAU: només és positiu si provoca APREHENSIÓ (por/sensació de luxació imminent), NO únicament dolor (el dolor aïllat pot ser un pinçament intern o SDRMR).",
        "es": "CRITERIO CLAVE: solo es positivo si provoca APREHENSIÓN (miedo/sensación de luxación inminente), NO únicamente dolor (el dolor aislado puede ser pinzamiento interno o RCRSP)."
      },
      "cutoffs": {
        "ca": "Aprehensió + Recol·locació: Especificitat 96–99%, +LR >10. Jerk + Kim combinats: Sensibilitat 97% per a inestabilitat posterior.",
        "es": "Aprehensión + Recolocación: Especificidad 96–99%, +LR >10. Jerk + Kim combinados: Sensibilidad 97% para inestabilidad posterior."
      },
      "clinicalImpact": {
        "ca": "Inestabilitat traumàtica recurrent -> derivar a COT. Inestabilitat atraumàtica -> fisioteràpia 1a línia (50–80% d'èxit, fins a 6 mesos), NO demanar RM a AP; derivar abans només si visites repetides a Urgències, subluxació persistent, absència escolar >20% o IT >3 mesos.",
        "es": "Inestabilidad traumática recurrente -> derivar a COT. Inestabilidad atraumática -> fisioterapia 1ª línea (50–80% de éxito, hasta 6 meses), NO pedir RM en AP; derivar antes solo si visitas repetidas a Urgencias, subluxación persistente, ausencia escolar >20% o IT >3 meses."
      },
      "visual": {
        "caption": {
          "ca": "Parell Aprehensió + Recol·locació (90° ABD + RE): positiu només si hi ha aprehensió real",
          "es": "Par Aprehensión + Recolocación (90° ABD + RE): positivo solo si hay aprehensión real"
        },
        "svg": "<svg viewBox=\"0 0 360 190\" class=\"cl-anim-svg\" role=\"img\" aria-label=\"Test de Aprehension y Recolocacion\">\n  <rect x=\"0\" y=\"0\" width=\"360\" height=\"190\" rx=\"10\" fill=\"#F8FBFE\"/>\n  <text x=\"14\" y=\"20\" font-size=\"11\" font-weight=\"800\" fill=\"#003B5C\">Inestabilitat · Aprehensió + Recol·locació</text>\n  <rect x=\"20\" y=\"134\" width=\"136\" height=\"10\" rx=\"3\" fill=\"#CBDCEB\"/>\n  <circle cx=\"48\" cy=\"118\" r=\"12\" fill=\"#E2E8F0\" stroke=\"#003B5C\" stroke-width=\"2\"/>\n  <rect x=\"64\" y=\"112\" width=\"70\" height=\"20\" rx=\"8\" fill=\"#DBEAFE\" stroke=\"#003B5C\" stroke-width=\"2\"/>\n  <g class=\"anim-sh-appreh\" style=\"transform-origin:92px 116px;\">\n    <polyline points=\"92,116 92,72 132,72\" fill=\"none\" stroke=\"#0066A1\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n  </g>\n  <circle cx=\"92\" cy=\"112\" r=\"6\" fill=\"#0F766E\" class=\"anim-sh-pulse\"/>\n  <text x=\"18\" y=\"162\" font-size=\"8.5\" font-weight=\"800\" fill=\"#0F766E\">Pressió A-P alleuja aprehensió</text>\n  <rect x=\"172\" y=\"36\" width=\"174\" height=\"136\" rx=\"8\" fill=\"#EFF6FF\" stroke=\"#BFDBFE\"/>\n  <text x=\"180\" y=\"54\" font-size=\"9.5\" font-weight=\"800\" fill=\"#1D4ED8\">Regla Clínica (10–35a):</text>\n  <text x=\"180\" y=\"74\" font-size=\"8.6\" fill=\"#1E293B\">• Positiu = APREHENSIÓ</text>\n  <text x=\"180\" y=\"90\" font-size=\"8.6\" fill=\"#1E293B\">  (no només dolor) · Sp 99%</text>\n  <text x=\"180\" y=\"112\" font-size=\"8.6\" font-weight=\"700\" fill=\"#B91C1C\">• Traumàtica → COT</text>\n  <text x=\"180\" y=\"130\" font-size=\"8.6\" font-weight=\"700\" fill=\"#047857\">• Atraumàtica → Fisio (6m)</text>\n  <text x=\"180\" y=\"148\" font-size=\"8.2\" fill=\"#475569\">  Sense RM rutinària a AP</text>\n</svg>"
      }
    },
    {
      "id": "sh_star_window",
      "title": {
        "ca": "Irritabilitat Tissular (STAR-Shoulder) i Finestra Terapèutica CS",
        "es": "Irritabilidad Tisular (STAR-Shoulder) y Ventana Terapéutica CS"
      },
      "category": {
        "ca": "Nivell 1 i 3 · Dosificació i Escaló Mèdic AP",
        "es": "Nivel 1 y 3 · Dosificación y Escalón Médico AP"
      },
      "howTo": {
        "ca": "Classificar en Alta (EVA ≥7, dolor nocturn constant, AROM < PROM), Moderada (EVA 4–6, dolor nocturn intermitent, dolor al final del rang) o Baixa (EVA ≤3, sense dolor nocturn, AROM = PROM). En subagut atraumàtic amb EVA ≥7 sense bloqueig capsular ni infiltració prèvia: optimitzar analgèsia + valorar 1 infiltració única de corticosteroide (màx. 2 en total) a AP.",
        "es": "Clasificar en Alta (EVA ≥7, dolor nocturno constante, AROM < PROM), Moderada (EVA 4–6, dolor nocturno intermitente, dolor al final del rango) o Baja (EVA ≤3, sin dolor nocturno, AROM = PROM). En subagudo atraumático con EVA ≥7 sin bloqueo capsular ni infiltración previa: optimizar analgesia + valorar 1 infiltración única de corticosteroide (máx. 2 en total) en AP."
      },
      "positiveVsFalse": {
        "ca": "La infiltració NO és el tractament definitiu, sinó una finestra terapèutica per rebaixar el dolor i poder executar el programa d'exercicis FisioAPiC. Evitar ≥3 infiltracions pel risc de dany sobre el col·lagen tendinós.",
        "es": "La infiltración NO es el tratamiento definitivo, sino una ventana terapéutica para rebajar el dolor y poder ejecutar el programa de ejercicios FisioAPiC. Evitar ≥3 infiltraciones por riesgo de daño sobre el colágeno tendinoso."
      },
      "cutoffs": {
        "ca": "EVA ≤6 -> FisioAPiC directe. EVA ≥7 sense infiltració prèvia -> Finestra Terapèutica AP + Reavaluació a les 6 setmanes. Si persisteix EVA ≥7 o SPADI >60% després d'infiltració i 6 setm -> Servei de Rehabilitació (SR).",
        "es": "EVA ≤6 -> FisioAPiC directo. EVA ≥7 sin infiltración previa -> Ventana Terapéutica AP + Reevaluación a las 6 semanas. Si persiste EVA ≥7 o SPADI >60% tras infiltración y 6 sem -> Servei de Rehabilitació (SR)."
      },
      "clinicalImpact": {
        "ca": "Evita derivacions prematures a RHB i garanteix que el pacient aprofiti la finestra analgèsica per guanyar capacitat de càrrega.",
        "es": "Evita derivaciones prematuras a RHB y garantiza que el paciente aproveche la ventana analgésica para ganar capacidad de carga."
      },
      "visual": {
        "caption": {
          "ca": "Escalera clínica d'irritabilitat: EVA ≥7 a AP (Finestra CS) → Reavaluació 6s → FisioAPiC / SR",
          "es": "Escalera clínica de irritabilidad: EVA ≥7 en AP (Ventana CS) → Reevaluación 6s → FisioAPiC / SR"
        },
        "svg": "<svg viewBox=\"0 0 360 190\" class=\"cl-anim-svg\" role=\"img\" aria-label=\"Irritabilidad STAR-Shoulder y Ventana Terapeutica\">\n  <rect x=\"0\" y=\"0\" width=\"360\" height=\"190\" rx=\"10\" fill=\"#F8FBFE\"/>\n  <text x=\"14\" y=\"20\" font-size=\"11\" font-weight=\"800\" fill=\"#003B5C\">STAR-Shoulder &amp; Finestra Terapèutica AP</text>\n  <rect x=\"16\" y=\"34\" width=\"104\" height=\"82\" rx=\"8\" fill=\"#FEF2F2\" stroke=\"#DC2626\"/>\n  <text x=\"68\" y=\"52\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#991B1B\">ALTA (EVA ≥7)</text>\n  <text x=\"68\" y=\"68\" text-anchor=\"middle\" font-size=\"8.2\" fill=\"#7F1D1D\">Dolor nocturn cte.</text>\n  <text x=\"68\" y=\"82\" text-anchor=\"middle\" font-size=\"8.2\" fill=\"#7F1D1D\">AROM &lt; PROM</text>\n  <text x=\"68\" y=\"102\" text-anchor=\"middle\" font-size=\"8.2\" font-weight=\"800\" fill=\"#B91C1C\">Isomètrics + Taula</text>\n  <rect x=\"128\" y=\"34\" width=\"104\" height=\"82\" rx=\"8\" fill=\"#FFFBEB\" stroke=\"#F59E0B\"/>\n  <text x=\"180\" y=\"52\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#B45309\">MODERADA (4-6)</text>\n  <text x=\"180\" y=\"68\" text-anchor=\"middle\" font-size=\"8.2\" fill=\"#78350F\">Nocturn intermitent</text>\n  <text x=\"180\" y=\"82\" text-anchor=\"middle\" font-size=\"8.2\" fill=\"#78350F\">AROM ≈ PROM</text>\n  <text x=\"180\" y=\"102\" text-anchor=\"middle\" font-size=\"8.2\" font-weight=\"800\" fill=\"#B45309\">Banda 0° + Escàpula</text>\n  <rect x=\"240\" y=\"34\" width=\"104\" height=\"82\" rx=\"8\" fill=\"#ECFDF5\" stroke=\"#10B981\"/>\n  <text x=\"292\" y=\"52\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#047857\">BAIXA (≤3)</text>\n  <text x=\"292\" y=\"68\" text-anchor=\"middle\" font-size=\"8.2\" fill=\"#065F46\">Sense dolor nocturn</text>\n  <text x=\"292\" y=\"82\" text-anchor=\"middle\" font-size=\"8.2\" fill=\"#065F46\">AROM = PROM</text>\n  <text x=\"292\" y=\"102\" text-anchor=\"middle\" font-size=\"8.2\" font-weight=\"800\" fill=\"#047857\">Força 90° + Overhead</text>\n  <rect x=\"16\" y=\"126\" width=\"328\" height=\"48\" rx=\"8\" fill=\"#E0F2FE\" stroke=\"#0284C7\" class=\"anim-sh-pulse\"/>\n  <text x=\"180\" y=\"144\" text-anchor=\"middle\" font-size=\"9.2\" font-weight=\"800\" fill=\"#0369A1\">Subagut EVA ≥7 sense bloqueig capsular ni infiltració:</text>\n  <text x=\"180\" y=\"161\" text-anchor=\"middle\" font-size=\"8.6\" fill=\"#0C4A6E\">Analgèsia + 1 Infiltració CS a AP → Exercici FisioAPiC → Reavaluar 6s (SR només si fracàs)</text>\n</svg>"
      }
    },
    {
      "id": "sh_traffic_light_tendon",
      "title": {
        "ca": "Regla del Semàfor (24–48h) i Biologia del Tendó (48–72h)",
        "es": "Regla del Semáforo (24–48h) y Biología del Tendón (48–72h)"
      },
      "category": {
        "ca": "Nivell 3 · Monitorització de Càrrega i Tendó",
        "es": "Nivel 3 · Monitorización de Carga y Tendón"
      },
      "howTo": {
        "ca": "Ensenyar al pacient a autorregular l'exercici amb el Semàfor: Verd (0–3/10: segur continuar), Groc (4–5/10: acceptable si retorna al basal en 24–48h sense empitjorar el dolor nocturn), Vermell (>5/10: parar i reduir càrrega). Espaiar les sessions de força intensa 48–72h per respectar la síntesi compensatòria de col·lagen.",
        "es": "Enseñar al paciente a autorregular el ejercicio con el Semáforo: Verde (0–3/10: seguro continuar), Amarillo (4–5/10: aceptable si retorna al basal en 24–48h sin empeorar el dolor nocturno), Rojo (>5/10: parar y reducir carga). Espaciar las sesiones de fuerza intensa 48–72h para respetar la síntesis compensatoria de colágeno."
      },
      "positiveVsFalse": {
        "ca": "Fer exercici amb una molèstia tolerable (≤4–5/10 que cedeix en 24–48h) és segur i eficaç (Tran et al., 2025). En canvi, el repòs absolut o portar cabestrell encongeix la tolerància del tendó.",
        "es": "Hacer ejercicio con una molestia tolerable (≤4–5/10 que cede en 24–48h) es seguro y eficaz (Tran et al., 2025). En cambio, el reposo absoluto o llevar cabestrillo encoge la tolerancia del tendón."
      },
      "cutoffs": {
        "ca": "Cicle mínim d'adaptació tendinosa: 12 setmanes de constància. Descans entre càrregues altes: 48–72 hores. Retorn a nivell basal: <24–48 hores.",
        "es": "Ciclo mínimo de adaptación tendinosa: 12 semanas de constancia. Descanso entre cargas altas: 48–72 horas. Retorno a nivel basal: <24–48 horas."
      },
      "clinicalImpact": {
        "ca": "Redueix la por al moviment (TSK-11), augmenta l'autoeficàcia (PSEQ) i millora l'adherència domiciliària.",
        "es": "Reduce el miedo al movimiento (TSK-11), aumenta la autoeficacia (PSEQ) y mejora la adherencia domiciliaria."
      },
      "visual": {
        "caption": {
          "ca": "Semàfor de càrrega 24–48h i cicle biològic de síntesi de col·lagen (48–72h)",
          "es": "Semáforo de carga 24–48h y ciclo biológico de síntesis de colágeno (48–72h)"
        },
        "svg": "<svg viewBox=\"0 0 360 190\" class=\"cl-anim-svg\" role=\"img\" aria-label=\"Regla del Semaforo 24-48h y Biologia Tendon\">\n  <rect x=\"0\" y=\"0\" width=\"360\" height=\"190\" rx=\"10\" fill=\"#F8FBFE\"/>\n  <text x=\"14\" y=\"20\" font-size=\"11\" font-weight=\"800\" fill=\"#003B5C\">Semàfor de Càrrega (24–48h) &amp; Tendó (48–72h)</text>\n  <rect x=\"18\" y=\"34\" width=\"324\" height=\"34\" rx=\"8\" fill=\"#ECFDF5\" stroke=\"#15803D\"/>\n  <circle cx=\"38\" cy=\"51\" r=\"9\" fill=\"#15803D\"/>\n  <text x=\"56\" y=\"55\" font-size=\"9.5\" font-weight=\"800\" fill=\"#166534\">VERD (0–3/10): Segur continuar · sense risc tendinós</text>\n  <rect x=\"18\" y=\"75\" width=\"324\" height=\"34\" rx=\"8\" fill=\"#FFFBEB\" stroke=\"#B45309\" class=\"anim-sh-pulse\"/>\n  <circle cx=\"38\" cy=\"92\" r=\"9\" fill=\"#F59E0B\"/>\n  <text x=\"56\" y=\"96\" font-size=\"9.5\" font-weight=\"800\" fill=\"#92400E\">GROC (4–5/10): Acceptable si cedeix en 24–48h (no nocturn)</text>\n  <rect x=\"18\" y=\"116\" width=\"324\" height=\"34\" rx=\"8\" fill=\"#FEF2F2\" stroke=\"#DC2626\"/>\n  <circle cx=\"38\" cy=\"133\" r=\"9\" fill=\"#DC2626\"/>\n  <text x=\"56\" y=\"137\" font-size=\"9.5\" font-weight=\"800\" fill=\"#991B1B\">VERMELL (&gt;5/10): Parar, descansar i reduir càrrega/rang</text>\n  <text x=\"180\" y=\"172\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"800\" fill=\"#0066A1\">Biologia del tendó: espaiar força alta 48–72h · constància 12 setmanes</text>\n</svg>"
      }
    },
    {
      "id": "sh_proms_kuijpers",
      "title": {
        "ca": "Regla de Kuijpers i Escales PROMs (SPADI, PSEQ, TSK-11, PainDETECT)",
        "es": "Regla de Kuijpers y Escalas PROMs (SPADI, PSEQ, TSK-11, PainDETECT)"
      },
      "category": {
        "ca": "Nivell 3 · Pronòstic i Biopsicosocial",
        "es": "Nivel 3 · Pronóstico y Biopsicosocial"
      },
      "howTo": {
        "ca": "Avaluar SPADI (0–100% dolor i discapacitat), Autoeficàcia PSEQ (0–60), Kinesiofòbia TSK-11 (11–44), Catastrofisme PCS (0–52) i PainDETECT. Comprovar Kuijpers: alta intensitat basal (EVA ≥7) + treball repetitiu overhead + inici gradual/durada >3m + dolor cervical/queixes psicològiques.",
        "es": "Evaluar SPADI (0–100% dolor y discapacidad), Autoeficacia PSEQ (0–60), Kinesiofobia TSK-11 (11–44), Catastrofismo PCS (0–52) y PainDETECT. Comprobar Kuijpers: alta intensidad basal (EVA ≥7) + trabajo repetitivo overhead + inicio gradual/duración >3m + dolor cervical/quejas psicológicas."
      },
      "positiveVsFalse": {
        "ca": "Segons Cook et al. (2026), la PSEQ, el PCS i el TSK-11 correlacionen molt més fortament amb la discapacitat (SPADI) que la força aïllada mesurada amb dinamòmetre.",
        "es": "Según Cook et al. (2026), la PSEQ, el PCS y el TSK-11 correlacionan mucho más fuertemente con la discapacidad (SPADI) que la fuerza aislada medida con dinamómetro."
      },
      "cutoffs": {
        "ca": "SPADI MCID: canvi de 8–13 pts (18 pts sòlid). PSEQ <20–30 = baixa autoeficàcia. TSK-11 ≥27 = kinesiofòbia elevada. PCS ≥30 = catastrofisme rellevant. PainDETECT >19 = sensibilització central/neuropàtic.",
        "es": "SPADI MCID: cambio de 8–13 pts (18 pts sólido). PSEQ <20–30 = baja autoeficacia. TSK-11 ≥27 = kinesiofobia elevada. PCS ≥30 = catastrofismo relevante. PainDETECT >19 = sensibilización central/neuropático."
      },
      "clinicalImpact": {
        "ca": "REGLA ANTI-CIRURGIA: si fracassa la fisioteràpia a les 6–12 setmanes però hi ha PainDETECT >19, TSK-11 ≥27 o PCS ≥30, derivar a Circuit Multidisciplinari (RBEC/Psicologia), NO a cirurgia.",
        "es": "REGLA ANTI-CIRUGÍA: si fracasa la fisioterapia a las 6–12 semanas pero hay PainDETECT >19, TSK-11 ≥27 o PCS ≥30, derivar a Circuito Multidisciplinar (RBEC/Psicología), NO a cirugía."
      },
      "visual": {
        "caption": {
          "ca": "Llindars clau de SPADI (MCID), PSEQ, TSK-11, PCS i regla anti-cirurgia (PainDETECT >19)",
          "es": "Umbrales clave de SPADI (MCID), PSEQ, TSK-11, PCS y regla anti-cirugía (PainDETECT >19)"
        },
        "svg": "<svg viewBox=\"0 0 360 190\" class=\"cl-anim-svg\" role=\"img\" aria-label=\"PROMs SPADI PSEQ TSK-11 y PainDETECT\">\n  <rect x=\"0\" y=\"0\" width=\"360\" height=\"190\" rx=\"10\" fill=\"#F8FBFE\"/>\n  <text x=\"14\" y=\"20\" font-size=\"11\" font-weight=\"800\" fill=\"#003B5C\">PROMs, Kuijpers i Regla Anti-Cirurgia</text>\n  <rect x=\"16\" y=\"34\" width=\"158\" height=\"58\" rx=\"8\" fill=\"#EFF6FF\" stroke=\"#3B82F6\"/>\n  <text x=\"24\" y=\"52\" font-size=\"9.5\" font-weight=\"800\" fill=\"#1D4ED8\">SPADI (0–100%)</text>\n  <text x=\"24\" y=\"68\" font-size=\"8.5\" fill=\"#1E293B\">MCID: 8–13 pts (18 sòlid)</text>\n  <text x=\"24\" y=\"82\" font-size=\"8.5\" fill=\"#1E293B\">&gt;60% refractari → SR</text>\n  <rect x=\"186\" y=\"34\" width=\"158\" height=\"58\" rx=\"8\" fill=\"#ECFDF5\" stroke=\"#10B981\"/>\n  <text x=\"194\" y=\"52\" font-size=\"9.5\" font-weight=\"800\" fill=\"#047857\">PSEQ · TSK-11 · PCS</text>\n  <text x=\"194\" y=\"68\" font-size=\"8.5\" fill=\"#065F46\">PSEQ &lt;30 · TSK-11 ≥27</text>\n  <text x=\"194\" y=\"82\" font-size=\"8.5\" fill=\"#065F46\">PCS ≥30 → Exposició taula</text>\n  <rect x=\"16\" y=\"102\" width=\"328\" height=\"72\" rx=\"8\" fill=\"#FEF2F2\" stroke=\"#DC2626\" class=\"anim-sh-pulse\"/>\n  <text x=\"26\" y=\"122\" font-size=\"9.5\" font-weight=\"800\" fill=\"#991B1B\">⚠ PainDETECT &gt;19 o Banderes Grogues / Negres elevades:</text>\n  <text x=\"26\" y=\"140\" font-size=\"8.8\" fill=\"#7F1D1D\">El fracàs conservador a 6–12 setmanes NO indica cirurgia.</text>\n  <text x=\"26\" y=\"158\" font-size=\"9\" font-weight=\"800\" fill=\"#991B1B\">→ Circuit Multidisciplinari (RBEC / Salut Mental / U. Dolor)</text>\n</svg>"
      }
    },
    {
      "id": "sh_burkhart_pyramid",
      "title": {
        "ca": "Pont Penjant de Burkhart, Choosing Wisely i Piràmide Terapèutica",
        "es": "Puente Colgante de Burkhart, Choosing Wisely y Pirámide Terapéutica"
      },
      "category": {
        "ca": "Educació al Pacient i Ús Racional d'Imatge",
        "es": "Educación al Paciente y Uso Racional de Imagen"
      },
      "howTo": {
        "ca": "Mostrar al pacient: (1) Pont de Burkhart: el cable rotador transfereix força al voltant d'una ruptura petita/mitjana; (2) Piràmide TOTS (educació + exercici 12s + hàbits), ALGUNS (analgèsia/infiltració màx 1–2/teràpia manual), POCS (cirurgia); (3) Choosing Wisely: no demanar Eco/RM en les primeres 12 setmanes en SDRMR atraumàtic.",
        "es": "Mostrar al paciente: (1) Puente de Burkhart: el cable rotador transfiere fuerza alrededor de una rotura pequeña/mediana; (2) Pirámide TODOS (educación + ejercicio 12s + hábitos), ALGUNOS (analgesia/infiltración máx 1–2/terapia manual), POCOS (cirugía); (3) Choosing Wisely: no pedir Eco/RM en las primeras 12 semanas en RCRSP atraumático."
      },
      "positiveVsFalse": {
        "ca": "Desactiva l'efecte nocebo d'imatge ('arrugues internes' en >65 anys asimptomàtics) i evita cascades quirúrgiques innecessàries.",
        "es": "Desactiva el efecto nocebo de imagen ('arrugas internas' en >65 años asintomáticos) y evita cascadas quirúrgicas innecesarias."
      },
      "cutoffs": {
        "ca": "Imatge (Grau F, JOSPT 2025): NO Eco/RM <12 setmanes sense alarma. Rx AP+Axil·lar només si trauma o rigidesa >40–60a. Ecografia diagnòstica (preferida a RM) només després de fracàs real de 12 setmanes d'exercici.",
        "es": "Imagen (Grado F, JOSPT 2025): NO Eco/RM <12 semanas sin alarma. Rx AP+Axilar solo si trauma o rigidez >40–60a. Ecografía diagnóstica (preferida a RM) solo tras fracaso real de 12 semanas de ejercicio."
      },
      "clinicalImpact": {
        "ca": "65–80% dels pacients milloren amb 1a línia conservadora. Evidència forta (AAOS 2025) d'equivalència entre fisioteràpia i cirurgia en ruptures petites-mitjanes.",
        "es": "65–80% de los pacientes mejoran con 1ª línea conservadora. Evidencia fuerte (AAOS 2025) de equivalencia entre fisioterapia y cirugía en roturas pequeñas-medianas."
      },
      "visual": {
        "caption": {
          "ca": "Piràmide Terapèutica (TOTS / ALGUNS / POCS) i Pont Penjant de Burkhart",
          "es": "Pirámide Terapéutica (TODOS / ALGUNOS / POCOS) y Puente Colgante de Burkhart"
        },
        "svg": "<svg viewBox=\"0 0 360 190\" class=\"cl-anim-svg\" role=\"img\" aria-label=\"Piramide Terapeutica y Puente de Burkhart\">\n  <rect x=\"0\" y=\"0\" width=\"360\" height=\"190\" rx=\"10\" fill=\"#F8FBFE\"/>\n  <text x=\"14\" y=\"20\" font-size=\"11\" font-weight=\"800\" fill=\"#003B5C\">Piràmide Terapèutica &amp; Pont de Burkhart</text>\n  <polygon points=\"105,34 142,76 68,76\" fill=\"#DC2626\"/>\n  <text x=\"105\" y=\"66\" text-anchor=\"middle\" font-size=\"8.5\" font-weight=\"800\" fill=\"#FFFFFF\">POCS</text>\n  <polygon points=\"65,80 145,80 166,120 44,120\" fill=\"#F59E0B\"/>\n  <text x=\"105\" y=\"104\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"800\" fill=\"#FFFFFF\">ALGUNS (Infilt. / TM)</text>\n  <polygon points=\"40,124 170,124 192,168 18,168\" fill=\"#15803D\"/>\n  <text x=\"105\" y=\"150\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\" fill=\"#FFFFFF\">TOTS: Educació + Exercici 12s</text>\n  <rect x=\"200\" y=\"36\" width=\"146\" height=\"132\" rx=\"8\" fill=\"#EFF6FF\" stroke=\"#BFDBFE\"/>\n  <text x=\"208\" y=\"54\" font-size=\"9.2\" font-weight=\"800\" fill=\"#003B5C\">Pont de Burkhart:</text>\n  <path d=\"M 214 96 Q 273 56 332 96\" fill=\"none\" stroke=\"#0066A1\" stroke-width=\"5\" stroke-linecap=\"round\"/>\n  <line x1=\"214\" y1=\"96\" x2=\"214\" y2=\"118\" stroke=\"#003B5C\" stroke-width=\"4\"/>\n  <line x1=\"332\" y1=\"96\" x2=\"332\" y2=\"118\" stroke=\"#003B5C\" stroke-width=\"4\"/>\n  <circle cx=\"273\" cy=\"96\" r=\"7\" fill=\"#F59E0B\" class=\"anim-sh-pulse\"/>\n  <text x=\"208\" y=\"136\" font-size=\"8.2\" fill=\"#1E293B\">El cable rotador transfereix</text>\n  <text x=\"208\" y=\"149\" font-size=\"8.2\" fill=\"#1E293B\">la càrrega sense col·lapsar.</text>\n  <text x=\"208\" y=\"162\" font-size=\"8.2\" font-weight=\"800\" fill=\"#047857\">No Eco/RM &lt;12 setm.</text>\n</svg>"
      }
    }
  ],
  "demo_cases": [
    {
      "id": "sh_fisioapic_rcrsp",
      "label": {
        "ca": "1. SDRMR subagut (EVA 5, Michener 4/5) → FisioAPiC (Verd)",
        "es": "1. RCRSP subagudo (EVA 5, Michener 4/5) → FisioAPiC (Verde)"
      },
      "patch": {
        "age": 48,
        "sex": "Mujer",
        "dominant_hand": "Derecha",
        "affected_side": "Derecho",
        "work_status": "Activo sin IT",
        "repetitive_overhead_work": true,
        "alicia_tiempo": "Subagudo (6-12 semanas)",
        "alicia_inicio": "Sobrecarga reciente o gesto repetitivo overhead",
        "alicia_localizacion": [
          "Región anterolateral / deltoidea proximal (patrón clásico RCRSP)"
        ],
        "alicia_eva": 5,
        "night_rest_pain": "Dolor nocturno intermitente al apoyarse sobre el lado afecto",
        "redFlagsReviewedNormal": true,
        "rom_flexion_active": "Completa con dolor / arco doloroso (>100°)",
        "rom_passive_er": "Conservada y simétrica (descarta capsulitis/artrosis)",
        "rom_arom_vs_prom": "AROM ≈ PROM con dolor solo al final del rango (Moderada)",
        "mich_hawkins": true,
        "mich_neer": true,
        "mich_painful_arc": true,
        "mich_jobe": true,
        "prior_treatment_step": "Sin tratamiento previo / Inicio en AP",
        "ex_barthel_ge80": "Sí (Barthel ≥ 80)",
        "spadi_score": 44,
        "eq5d_vas": 72,
        "sdm_compromiso_activo": true
      }
    },
    {
      "id": "sh_ventana_eva7",
      "label": {
        "ca": "2. SDRMR subagut EVA 7 sense infiltració → Finestra CS a AP (Blau)",
        "es": "2. RCRSP subagudo EVA 7 sin infiltración → Ventana CS en AP (Azul)"
      },
      "patch": {
        "age": 53,
        "sex": "Hombre",
        "dominant_hand": "Derecha",
        "affected_side": "Derecho",
        "work_status": "En Incapacidad Temporal (IT) por dolor de hombro",
        "repetitive_overhead_work": true,
        "alicia_tiempo": "Subagudo (6-12 semanas)",
        "alicia_inicio": "Insidioso / progresivo sin trauma claro",
        "alicia_localizacion": [
          "Región anterolateral / deltoidea proximal (patrón clásico RCRSP)"
        ],
        "alicia_eva": 7,
        "night_rest_pain": "Dolor nocturno y en reposo constante / despierta cada noche",
        "redFlagsReviewedNormal": true,
        "rom_flexion_active": "Limitada por dolor (100°-140°)",
        "rom_passive_er": "Conservada y simétrica (descarta capsulitis/artrosis)",
        "rom_arom_vs_prom": "AROM significativamente menor que PROM / dolor antes del fin de rango (Alta)",
        "mich_hawkins": true,
        "mich_painful_arc": true,
        "mich_er_resisted": true,
        "prior_treatment_step": "Sin tratamiento previo / Inicio en AP",
        "corticoid_injections_count": "0",
        "ex_barthel_ge80": "Sí (Barthel ≥ 80)",
        "spadi_score": 64,
        "eq5d_vas": 65,
        "sdm_compromiso_activo": true
      }
    },
    {
      "id": "sh_capsulitis_sr",
      "label": {
        "ca": "3. Capsulitis Adhesiva (RE passiva ≥50% pèrdua, DM) → SR + Rx",
        "es": "3. Capsulitis Adhesiva (RE pasiva ≥50% pérdida, DM) → SR + Rx"
      },
      "patch": {
        "age": 55,
        "sex": "Mujer",
        "dominant_hand": "Derecha",
        "affected_side": "Izquierdo",
        "work_status": "Activo sin IT",
        "alicia_tiempo": "Crónico (>12 semanas)",
        "alicia_inicio": "Insidioso / progresivo sin trauma claro",
        "alicia_localizacion": [
          "Dolor profundo articular / axilar difuso"
        ],
        "alicia_eva": 7,
        "night_rest_pain": "Dolor nocturno y en reposo constante / despierta cada noche",
        "modifiable_risk_factors": [
          "Diabetes mellitus (glicación colágeno / riesgo capsulitis y tendinopatía)"
        ],
        "redFlagsReviewedNormal": true,
        "rom_flexion_active": "Severamente limitada (<100°)",
        "rom_passive_er": "Restricción marcada ≥50% (orienta a Capsulitis Adhesiva o Artrosis GH)",
        "dif_capsulitis": true,
        "ex_barthel_ge80": "Sí (Barthel ≥ 80)",
        "spadi_score": 70,
        "eq5d_vas": 55
      }
    },
    {
      "id": "sh_trauma_park_cot",
      "label": {
        "ca": "4. Ruptura Traumàtica Aguda (Park 3/3, Drop-Arm+) → Via Ràpida COT",
        "es": "4. Rotura Traumática Aguda (Park 3/3, Drop-Arm+) → Vía Rápida COT"
      },
      "patch": {
        "age": 58,
        "sex": "Hombre",
        "dominant_hand": "Derecha",
        "affected_side": "Derecho",
        "work_status": "En Incapacidad Temporal (IT) por dolor de hombro",
        "alicia_tiempo": "Agudo (<6 semanas)",
        "alicia_inicio": "Traumatismo agudo / caída sobre brazo o muñón del hombro",
        "alicia_eva": 8,
        "rf_sh_acute_tear": true,
        "park_painful_arc": true,
        "park_drop_arm": true,
        "park_er_weakness": true,
        "lag_erls": true
      }
    },
    {
      "id": "sh_cervical_redirect",
      "label": {
        "ca": "5. Dolor irradiat distal al colze + Spurling+ → Via Cervical",
        "es": "5. Dolor irradiado distal al codo + Spurling+ → Vía Cervical"
      },
      "patch": {
        "age": 44,
        "sex": "Mujer",
        "affected_side": "Izquierdo",
        "alicia_tiempo": "Subagudo (6-12 semanas)",
        "alicia_localizacion": [
          "Irradiado distal al codo / antebrazo / mano (alerta cervical)"
        ],
        "alicia_eva": 6,
        "redFlagsReviewedNormal": true,
        "cerv_reproduces_pain": true,
        "cerv_distal_elbow": true,
        "cerv_spurling_neuro": true
      }
    },
    {
      "id": "sh_multi_paindetect",
      "label": {
        "ca": "6. Fracàs 12s amb PainDETECT >19 i TSK-11 alt → Multidisciplinari (NO cirurgia)",
        "es": "6. Fracaso 12s con PainDETECT >19 y TSK-11 alto → Multidisciplinar (NO cirugía)"
      },
      "patch": {
        "age": 51,
        "sex": "Mujer",
        "affected_side": "Derecho",
        "work_status": "En Incapacidad Temporal (IT) por dolor de hombro",
        "alicia_tiempo": "Crónico (>12 semanas)",
        "alicia_eva": 7,
        "redFlagsReviewedNormal": true,
        "rom_passive_er": "Conservada y simétrica (descarta capsulitis/artrosis)",
        "prior_treatment_step": "Fracaso tras ciclo completo (≥12 sem) de fisioterapia activa + manejo médico",
        "failed_12w_physio": true,
        "paindetect_gt19": true,
        "spadi_score": 72,
        "pseq_score": 18,
        "tsk11_score": 34,
        "pcs_score": 36
      }
    }
  ],
  "alt_emporda_shoulder_extra": {
    "title": {
      "ca": "Pla de Coordinació AP–AE Espatlla (Alt Empordà · CatSalut · BESS/BOA)",
      "es": "Plan de Coordinación AP–AE Hombro (Alt Empordà · CatSalut · BESS/BOA)"
    },
    "ecapCodes": [
      {
        "dest": {
          "ca": "FisioAPiC Espatlla",
          "es": "FisioAPiC Hombro"
        },
        "code": "9E · FISIO · FIS01",
        "criteria": {
          "ca": "SDRMR atraumàtic (M75.4/M75.1), EVA ≤6, RE passiva conservada (<50% pèrdua), antepulsió >100°, Barthel ≥80, EQ-VAS ≥60 i compromís actiu. Sense Eco/RM <12 setmanes.",
          "es": "RCRSP atraumático (M75.4/M75.1), EVA ≤6, RE pasiva conservada (<50% pérdida), antepulsión >100°, Barthel ≥80, EQ-VAS ≥60 y compromiso activo. Sin Eco/RM <12 semanas."
        }
      },
      {
        "dest": {
          "ca": "AP · Finestra Terapèutica CS",
          "es": "AP · Ventana Terapéutica CS"
        },
        "code": "EAP + 9E (Reavaluar 6s)",
        "criteria": {
          "ca": "Subagut/crònic atraumàtic amb EVA ≥7 o dolor nocturn constant SENSE bloqueig capsular ni infiltració prèvia: analgèsia curta + 1 infiltració CS a AP (màx. 2) per permetre exercici i reavaluar a 6 setmanes abans de SR.",
          "es": "Subagudo/crónico atraumático con EVA ≥7 o dolor nocturno constante SIN bloqueo capsular ni infiltración previa: analgesia corta + 1 infiltración CS en AP (máx. 2) para permitir ejercicio y reevaluar a 6 semanas antes de SR."
        }
      },
      {
        "dest": {
          "ca": "Servei de Rehabilitació (SR)",
          "es": "Servei de Rehabilitació (SR)"
        },
        "code": "OC AD00001",
        "criteria": {
          "ca": "Fracàs de finestra CS a 6s (persisteix EVA ≥7 / SPADI >60%), capsulitis adhesiva / RE passiva ≥50% pèrdua / antepulsió <100° (+ Rx), calcificant refractària (ESWT/barbotatge), Barthel <80, CIF d ≥3 o fracàs FisioAPiC.",
          "es": "Fracaso de ventana CS a 6s (persiste EVA ≥7 / SPADI >60%), capsulitis adhesiva / RE pasiva ≥50% pérdida / antepulsión <100° (+ Rx), calcificante refractaria (ESWT/barbotaje), Barthel <80, CIF d ≥3 o fracaso FisioAPiC."
        }
      },
      {
        "dest": {
          "ca": "COT / Unitat d'Espatlla",
          "es": "COT / Unidad de Hombro"
        },
        "code": "OC AD00001 / Via Ràpida",
        "criteria": {
          "ca": "Via Ràpida ≤1s: ruptura traumàtica aguda (Park 3/3 / Drop-Arm+ / luxació >40a). Ordinària: fracàs després de ≥12 setmanes de fisio activa (Rx AP+Axil·lar + Ecografia diagnòstica, Grau F) o inestabilitat traumàtica recurrent.",
          "es": "Vía Rápida ≤1s: rotura traumática aguda (Park 3/3 / Drop-Arm+ / luxación >40a). Ordinaria: fracaso tras ≥12 semanas de fisio activa (Rx AP+Axilar + Ecografía diagnóstica, Grado F) o inestabilidad traumática recurrente."
        }
      },
      {
        "dest": {
          "ca": "Circuit Multidisciplinari",
          "es": "Circuito Multidisciplinar"
        },
        "code": "RBEC / Salut Mental / U. Dolor",
        "criteria": {
          "ca": "Fracàs conservador associat a PainDETECT >19, TSK-11 ≥27, PCS ≥30, PSEQ <20–30 o conflicte laboral/litigi actiu. NO derivar a cirurgia.",
          "es": "Fracaso conservador asociado a PainDETECT >19, TSK-11 ≥27, PCS ≥30, PSEQ <20–30 o conflicto laboral/litigio activo. NO derivar a cirugía."
        }
      }
    ],
    "antiNoceboPairs": [
      {
        "avoid": {
          "ca": "«Té l'os fregant i tallant el tendó (pinçament sever).»",
          "es": "«Tiene el hueso rozando y cortando el tendón (pinzamiento severo).»"
        },
        "use": {
          "ca": "«El tendó està sensibilitzat i temporalment irritable; amb càrrega gradual recupera la seva capacitat.»",
          "es": "«El tendón está sensibilizado y temporalmente irritable; con carga gradual recupera su capacidad.»"
        }
      },
      {
        "avoid": {
          "ca": "«No mogui el braç i porti cabestrell perquè no s'acabi de trencar.»",
          "es": "«No mueva el brazo y lleve cabestrillo para que no se acabe de romper.»"
        },
        "use": {
          "ca": "«Eviti el repòs absolut; mantingui el braç actiu en plans còmodes (colzes a prop del cos) i progressi a poc a poc.»",
          "es": "«Evite el reposo absoluto; mantenga el brazo activo en planos cómodos (codos cerca del cuerpo) y progrese poco a poco.»"
        }
      },
      {
        "avoid": {
          "ca": "«A la ressonància surt desgast / ruptura parcial; només s'arregla operant.»",
          "es": "«En la resonancia sale desgaste / rotura parcial; solo se arregla operando.»"
        },
        "use": {
          "ca": "«Són 'arrugues internes' habituals sense dolor; 12 setmanes d'exercici obtenen resultats equivalents a la cirurgia en ruptures petites-mitjanes.»",
          "es": "«Son 'arrugas internas' habituales sin dolor; 12 semanas de ejercicio obtienen resultados equivalentes a la cirugía en roturas pequeñas-medianas.»"
        }
      }
    ]
  }
};

export async function loadShoulderGuidesPack(): Promise<{
  pack: ShoulderGuidesPack;
  source: 'github-raw' | 'local-fallback';
}> {
  try {
    const res = await fetch(`${SHOULDER_GUIDES_GITHUB_RAW_URL}?t=${Date.now()}`, {
      cache: 'no-store',
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const remote = (await res.json()) as ShoulderGuidesPack;
    if (remote && Array.isArray(remote.clinical_guides) && remote.clinical_guides.length > 0) {
      return { pack: remote, source: 'github-raw' };
    }
  } catch {
    // Fallback offline silencioso
  }
  return { pack: SHOULDER_GUIDES_LOCAL_FALLBACK, source: 'local-fallback' };
}
