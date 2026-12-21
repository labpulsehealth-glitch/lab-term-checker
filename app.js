const TERMS = [
  {
    id: "LAB-001",
    category: "Clinical Chemistry",
    en_term: "Fasting Blood Glucose",
    en_aliases: ["FBG", "fasting plasma glucose", "FPG"],
    zh_term: "空腹血糖",
    ja_term: "空腹時血糖",
    code_system: "LOINC",
    code: "1558-6",
    specimen: "Serum/Plasma",
    expected_units: ["mg/dL", "mmol/L"],
    alt_units: ["g/L"],
    conversion_note: "mmol/L × 18.018 ≈ mg/dL (US/Japan commonly use mg/dL; China/WHO commonly use mmol/L).",
    risk_level: "HIGH",
    ambiguity_flags: ["UNIT_CONVERSION_RISK", "SPECIMEN_MATTER"],
    reviewer_note: "Whole blood glucose reads ~10–15% lower than plasma/serum. Verify specimen type before comparing thresholds across countries."
  },
  {
    id: "LAB-002",
    category: "Renal Function",
    en_term: "Serum Creatinine",
    en_aliases: ["SCr", "creatinine"],
    zh_term: "血清肌酐",
    ja_term: "血清クレアチニン",
    code_system: "LOINC",
    code: "2160-0",
    specimen: "Serum/Plasma",
    expected_units: ["mg/dL", "μmol/L"],
    alt_units: ["mmol/L"],
    conversion_note: "mg/dL × 88.42 ≈ μmol/L (China commonly uses μmol/L; US/Japan commonly use mg/dL).",
    risk_level: "HIGH",
    ambiguity_flags: ["UNIT_CONVERSION_RISK"],
    reviewer_note: "Flag any report listing creatinine without explicit units, as 1.2 mg/dL vs 106 μmol/L causes severe misinterpretation."
  },
  {
    id: "LAB-003",
    category: "Renal Function",
    en_term: "Creatinine Clearance",
    en_aliases: ["CrCl", "24h creatinine clearance"],
    zh_term: "肌酐清除率",
    ja_term: "クレアチニンクリアランス",
    code_system: "LOINC",
    code: "2164-2",
    specimen: "24h Urine + Serum",
    expected_units: ["mL/min", "mL/min/1.73 m2"],
    alt_units: ["L/day"],
    conversion_note: "Verify whether value is BSA-indexed (per 1.73 m²) or unindexed (mL/min).",
    risk_level: "MEDIUM",
    ambiguity_flags: ["METHOD_DEPENDENCY", "BSA_INDEXING"],
    reviewer_note: "Do not conflate measured 24-hour CrCl with estimated GFR (eGFR) calculated via CKD-EPI or MDRD."
  },
  {
    id: "LAB-004",
    category: "Hematology",
    en_term: "Hemoglobin",
    en_aliases: ["Hb", "Hgb"],
    zh_term: "血红蛋白",
    ja_term: "ヘモグロビン",
    code_system: "LOINC",
    code: "718-7",
    specimen: "Whole Blood (EDTA)",
    expected_units: ["g/dL", "g/L"],
    alt_units: ["mmol/L"],
    conversion_note: "g/dL × 10 = g/L (e.g., 12.0 g/dL = 120 g/L). Some regions use mmol/L (g/dL × 0.6206).",
    risk_level: "HIGH",
    ambiguity_flags: ["UNIT_CONVERSION_RISK", "ORDER_OF_MAGNITUDE"],
    reviewer_note: "China predominantly reports g/L while Japan and the US predominantly report g/dL. A 10× factor error is common."
  },
  {
    id: "LAB-005",
    category: "Hematology",
    en_term: "White Blood Cell Count",
    en_aliases: ["WBC", "leukocyte count"],
    zh_term: "白细胞计数",
    ja_term: "白血球数",
    code_system: "LOINC",
    code: "6690-2",
    specimen: "Whole Blood (EDTA)",
    expected_units: ["10^9/L", "10^3/μL"],
    alt_units: ["/μL", "/mm3"],
    conversion_note: "10^9/L and 10^3/μL are numerically identical (1:1). /μL requires dividing by 1,000.",
    risk_level: "MEDIUM",
    ambiguity_flags: ["UNIT_NOTATION_MISMATCH"],
    reviewer_note: "Manual literal translation often drops superscripts (turning 10^9/L into 109/L). Always validate superscript integrity."
  },
  {
    id: "LAB-006",
    category: "Diabetes Monitoring",
    en_term: "Glycated Hemoglobin",
    en_aliases: ["HbA1c", "A1C"],
    zh_term: "糖化血红蛋白",
    ja_term: "HbA1c（グリコヘモグロビン）",
    code_system: "LOINC",
    code: "4548-4",
    specimen: "Whole Blood",
    expected_units: ["%", "mmol/mol"],
    alt_units: [],
    conversion_note: "IFCC (mmol/mol) vs NGSP (%). Formula: IFCC = (NGSP − 2.15) × 10.929.",
    risk_level: "HIGH",
    ambiguity_flags: ["UNIT_CONVERSION_RISK", "STANDARDIZATION_SCHEME"],
    reviewer_note: "Historical Japanese documents may reference JDS units instead of NGSP. Confirm calibration standard."
  },
  {
    id: "LAB-007",
    category: "Molecular Diagnostics",
    en_term: "Reverse Transcription PCR",
    en_aliases: ["RT-PCR", "rRT-PCR", "qRT-PCR"],
    zh_term: "逆转录聚合酶链反应",
    ja_term: "逆転写PCR",
    code_system: "LOINC",
    code: "94500-6",
    specimen: "Nasopharyngeal Swab / Sputum",
    expected_units: ["Ct value", "Qualitative (Pos/Neg)", "copies/mL"],
    alt_units: ["IU/mL"],
    conversion_note: "Ct values are NOT standardized across different kits/thermal cyclers.",
    risk_level: "MEDIUM",
    ambiguity_flags: ["ASSAY_NON_STANDARDIZED", "SPECIMEN_REQUIRED"],
    reviewer_note: "Flag notices that quote a raw Ct cutoff without naming the target gene or reagent kit."
  },
  {
    id: "LAB-008",
    category: "Lipid Panel",
    en_term: "Total Cholesterol",
    en_aliases: ["TC", "cholesterol"],
    zh_term: "总胆固醇",
    ja_term: "総コレステロール",
    code_system: "LOINC",
    code: "2093-3",
    specimen: "Serum/Plasma",
    expected_units: ["mg/dL", "mmol/L"],
    alt_units: [],
    conversion_note: "mmol/L × 38.67 ≈ mg/dL.",
    risk_level: "HIGH",
    ambiguity_flags: ["UNIT_CONVERSION_RISK"],
    reviewer_note: "Do not confuse with LDL-C or HDL-C when shorthand 'cholesterol' appears in translated summaries."
  },
  {
    id: "LAB-009",
    category: "Infectious Disease",
    en_term: "Rapid Antigen Test",
    en_aliases: ["RAT", "Ag-RDT", "lateral flow assay"],
    zh_term: "快速抗原检测",
    ja_term: "抗原定性検査",
    code_system: "LOINC",
    code: "94558-4",
    specimen: "Nasal / Nasopharyngeal Swab",
    expected_units: ["Qualitative (Pos/Neg)"],
    alt_units: ["COI", "ng/mL"],
    conversion_note: "Distinguish qualitative lateral flow (定性) from quantitative chemiluminescence antigen tests (定量).",
    risk_level: "MEDIUM",
    ambiguity_flags: ["METHOD_DEPENDENCY", "FALSE_EQUIVALENCE"],
    reviewer_note: "Japanese notices separate 抗原定性 (qualitative) from 抗原定量 (quantitative)."
  },
  {
    id: "LAB-010",
    category: "Histopathology",
    en_term: "Formalin-Fixed Paraffin-Embedded",
    en_aliases: ["FFPE", "formalin fixed"],
    zh_term: "福尔马林固定石蜡包埋",
    ja_term: "ホルマリン固定パラフィン包埋",
    code_system: "LOINC",
    code: "33747-0",
    specimen: "Tissue Block",
    expected_units: ["% concentration", "hours"],
    alt_units: ["days"],
    conversion_note: "10% neutral buffered formalin is ~3.7–4.0% formaldehyde w/v.",
    risk_level: "LOW",
    ambiguity_flags: ["CONCENTRATION_TERMINOLOGY"],
    reviewer_note: "Translators sometimes render '10% formalin' as '10% formaldehyde', which is 2.5× too concentrated."
  }
];

const SAMPLE_NOTICE =
  "Summary: Creatinine Clearance was 95 mL/min, Fasting Blood Glucose was 5.4 mmol/L, " +
  "Hemoglobin was 12.0 g/L, and 血清肌酐 was 1.2 mg/dL. Tissue blocks used FFPE and RT-PCR was noted.";

const UNIT_PATTERN =
  /(\d+(?:\.\d+)?)\s*(mg\/dL|mmol\/L|μmol\/L|umol\/L|g\/dL|g\/L|mmol\/mol|10\^9\/L|10\^3\/μL|10\^3\/uL|\/μL|\/uL|mL\/min(?:\/1\.73\s*m2)?|%)/gi;

const inputEl = document.getElementById("inputText");
const resultsEl = document.getElementById("results");
const matchCountEl = document.getElementById("matchCount");
const checkBtn = document.getElementById("checkBtn");
const sampleBtn = document.getElementById("sampleBtn");
const clearBtn = document.getElementById("clearBtn");
const exportBtn = document.getElementById("exportBtn");

let lastMatches = [];

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function csvCell(value) {
  const str = String(value ?? "").replace(/"/g, '""');
  return `"${str}"`;
}

function normalizeUnit(unit) {
  return unit
    .toLowerCase()
    .replace(/\s+/g, "")
    .replace(/umol\/l/g, "μmol/l")
    .replace(/10\^3\/ul/g, "10^3/μl")
    .replace(/\/ul/g, "/μl");
}

function extractUnits(text) {
  const found = [];
  for (const match of text.matchAll(UNIT_PATTERN)) {
    found.push({
      raw: match[0].trim(),
      value: Number(match[1]),
      unit: normalizeUnit(match[2])
    });
  }
  return found;
}

function detectUnitMismatch(term, text, matchStart, matchEnd) {
  const windowStart = Math.max(0, matchStart - 45);
  const windowEnd = Math.min(text.length, matchEnd + 45);
  const localText = text.slice(windowStart, windowEnd);
  const units = extractUnits(localText);
  const flags = [];

  if (term.id === "LAB-010" && /10\s*%\s*formaldehyde/i.test(text)) {
    flags.push("FORMALDEHYDE_CONCENTRATION_TRAP (10% formaldehyde ≈ 2.5× routine NBF)");
  }

  if (!units.length) {
    return { status: "No numeric unit nearby", flags };
  }

  const expectedSet = new Set((term.expected_units || []).map(normalizeUnit));
  const altSet = new Set((term.alt_units || []).map(normalizeUnit));

  for (const u of units) {
    if (altSet.has(u.unit)) {
      flags.push(`ALT_UNIT (${u.raw})`);
    } else if (expectedSet.size && !expectedSet.has(u.unit)) {
      flags.push(`UNEXPECTED_UNIT (${u.raw})`);
    }

    if (term.id === "LAB-004") {
      if (u.unit === "g/l" && u.value < 30) {
        flags.push(`SCALE_ALERT (${u.raw} looks like g/dL value written with g/L)`);
      }
      if (u.unit === "g/dl" && u.value >= 30) {
        flags.push(`SCALE_ALERT (${u.raw} looks like g/L value written with g/dL)`);
      }
    }

    if (term.id === "LAB-002") {
      if (u.unit === "μmol/l" && u.value < 15) {
        flags.push(`SCALE_ALERT (${u.raw} looks like mg/dL value written with μmol/L)`);
      }
      if (u.unit === "mg/dl" && u.value >= 25) {
        flags.push(`SCALE_ALERT (${u.raw} looks like μmol/L value written with mg/dL)`);
      }
    }

    if (term.id === "LAB-001") {
      if (u.unit === "mmol/l" && u.value >= 30) {
        flags.push(`SCALE_ALERT (${u.raw} looks like mg/dL value written with mmol/L)`);
      }
      if (u.unit === "mg/dl" && u.value < 20) {
        flags.push(`SCALE_ALERT (${u.raw} looks like mmol/L value written with mg/dL)`);
      }
    }
  }

  return {
    status: flags.length ? "MISMATCH_FLAGGED" : `Checked (${units.map((u) => u.raw).join(", ")})`,
    flags
  };
}

function isAsciiWord(str) {
  return /^[a-z0-9\s-]+$/i.test(str);
}

function buildCandidates() {
  const candidates = [];
  for (const term of TERMS) {
    const entries = [
      { label: `en_term: "${term.en_term}"`, phrase: term.en_term },
      ...(term.en_aliases || []).map((a) => ({ label: `alias: "${a}"`, phrase: a })),
      { label: `zh_term: "${term.zh_term}"`, phrase: term.zh_term },
      { label: `ja_term: "${term.ja_term}"`, phrase: term.ja_term }
    ];

    for (const entry of entries) {
      if (!entry.phrase) continue;
      candidates.push({
        term,
        label: entry.label,
        phrase: entry.phrase,
        lower: entry.phrase.toLowerCase(),
        isAscii: isAsciiWord(entry.phrase)
      });
    }
  }

  return candidates.sort((a, b) => b.phrase.length - a.phrase.length);
}

const CANDIDATES = buildCandidates();

function spansOverlap(aStart, aEnd, claimedSpans) {
  return claimedSpans.some(([s, e]) => aStart < e && aEnd > s);
}

function findMatches(text) {
  const lower = text.toLowerCase();
  const claimedSpans = [];
  const matchedTermIds = new Set();
  const results = [];

  for (const cand of CANDIDATES) {
    if (matchedTermIds.has(cand.term.id)) continue;

    let searchFrom = 0;
    while (searchFrom < lower.length) {
      const idx = lower.indexOf(cand.lower, searchFrom);
      if (idx === -1) break;

      const end = idx + cand.lower.length;
      const beforeOk = !cand.isAscii || idx === 0 || !/[a-z0-9]/i.test(text[idx - 1]);
      const afterOk = !cand.isAscii || end === text.length || !/[a-z0-9]/i.test(text[end]);

      if (beforeOk && afterOk && !spansOverlap(idx, end, claimedSpans)) {
        claimedSpans.push([idx, end]);
        matchedTermIds.add(cand.term.id);

        const unitCheck = detectUnitMismatch(cand.term, text, idx, end);
        const effectiveRisk = unitCheck.flags.length ? "HIGH" : cand.term.risk_level;

        results.push({
          ...cand.term,
          effective_risk: effectiveRisk,
          matched_by: cand.label,
          unit_check_status: unitCheck.status,
          unit_mismatch_flags: unitCheck.flags
        });
        break;
      }
      searchFrom = idx + 1;
    }
  }

  return results;
}

function renderMatches(matches) {
  lastMatches = matches;
  matchCountEl.textContent = `${matches.length} ${matches.length === 1 ? "match" : "matches"}`;
  exportBtn.disabled = matches.length === 0;

  if (!matches.length) {
    resultsEl.innerHTML = `<p class="empty-state">No known terms matched in that snippet. Try <strong>Load Sample Notice</strong>.</p>`;
    return;
  }

  resultsEl.innerHTML = matches
    .map((item) => {
      const unitFlagHtml = item.unit_mismatch_flags.length
        ? `<p><strong>Unit Alert:</strong> ${escapeHtml(item.unit_mismatch_flags.join(" | "))}</p>`
        : `<p><strong>Unit Check:</strong> ${escapeHtml(item.unit_check_status)}</p>`;

      return `
        <article class="match-card ${escapeHtml(item.effective_risk)}">
          <div class="match-top">
            <strong>${escapeHtml(item.id)} · ${escapeHtml(item.en_term)}</strong>
            <span class="badge ${escapeHtml(item.effective_risk)}">${escapeHtml(item.effective_risk)} RISK</span>
          </div>
          <div class="meta-grid">
            <div><strong>Matched By:</strong> ${escapeHtml(item.matched_by)}</div>
            <div><strong>ZH:</strong> ${escapeHtml(item.zh_term)}</div>
            <div><strong>JA:</strong> ${escapeHtml(item.ja_term)}</div>
            <div><strong>Code:</strong> ${escapeHtml(item.code_system)} ${escapeHtml(item.code)}</div>
            <div><strong>Units:</strong> ${escapeHtml(item.expected_units.join(", "))}</div>
          </div>
          ${unitFlagHtml}
          <p><strong>Conversion:</strong> ${escapeHtml(item.conversion_note)}</p>
          <p><strong>Reviewer Note:</strong> ${escapeHtml(item.reviewer_note)}</p>
        </article>
      `;
    })
    .join("");
}

function exportCsv() {
  if (!lastMatches.length) return;

  const headers = [
    "id",
    "category",
    "en_term",
    "matched_by",
    "zh_term",
    "ja_term",
    "code_system",
    "code",
    "base_risk_level",
    "effective_risk_level",
    "unit_check_status",
    "unit_mismatch_flags",
    "expected_units",
    "ambiguity_flags",
    "conversion_note",
    "reviewer_note"
  ];

  const rows = lastMatches.map((item) =>
    [
      item.id,
      item.category,
      item.en_term,
      item.matched_by,
      item.zh_term,
      item.ja_term,
      item.code_system,
      item.code,
      item.risk_level,
      item.effective_risk,
      item.unit_check_status,
      item.unit_mismatch_flags.join(" | "),
      item.expected_units.join(" | "),
      item.ambiguity_flags.join(" | "),
      item.conversion_note,
      item.reviewer_note
    ]
      .map(csvCell)
      .join(",")
  );

  const csv = [headers.join(","), ...rows].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "lab-terminology-qa.csv";
  link.click();

  URL.revokeObjectURL(url);
}

checkBtn.addEventListener("click", () => {
  renderMatches(findMatches(inputEl.value));
});

sampleBtn.addEventListener("click", () => {
  inputEl.value = SAMPLE_NOTICE;
  renderMatches(findMatches(SAMPLE_NOTICE));
});

clearBtn.addEventListener("click", () => {
  inputEl.value = "";
  lastMatches = [];
  exportBtn.disabled = true;
  matchCountEl.textContent = "0 matches";
  resultsEl.innerHTML = `<p class="empty-state">Cleared. Paste text or click <strong>Load Sample Notice</strong>.</p>`;
});

exportBtn.addEventListener("click", exportCsv);
