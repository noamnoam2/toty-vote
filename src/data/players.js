// שחקנים לפי קטגוריות
export const PLAYERS = {
  GK: [
    { id: "gk_eliasi", name: "אליאסי", img: "/assets/GK_ELIASI (1).png", category: "GK" },
    { id: "gk_gerafi", name: "גרפי", img: "/assets/GK_GERAFI.png", category: "GK" },
    { id: "gk_mishpati", name: "משפטי", img: "/assets/GK_MISHPATI.png", category: "GK" },
    { id: "gk_silva", name: "סילבה", img: "/assets/GK_SILVA.png", category: "GK" },
  ],
  DEF: [
    { id: "def_asante", name: "אסנטה", img: "/assets/DEF_ASANTE.png", category: "DEF" },
    { id: "def_baltaxa", name: "בלטקסה", img: "/assets/DEF_BALTAXA.png", category: "DEF" },
    { id: "def_ben_harush", name: "בן הרוש", img: "/assets/DEF_BEN HARUSH.png", category: "DEF" },
    { id: "def_blorian", name: "בלוריאן", img: "/assets/DEF_BLORIAN.png", category: "DEF" },
    { id: "def_cohen", name: "כהן", img: "/assets/DEF_COHEN.png", category: "DEF" },
    { id: "def_cornud", name: "קורנוד", img: "/assets/DEF_CORNUD.png", category: "DEF" },
    { id: "def_jaber", name: "ג'אבר", img: "/assets/DEF_JABER.png", category: "DEF" },
    { id: "def_lopes", name: "לופס", img: "/assets/DEF_LOPES.png", category: "DEF" },
    { id: "def_mayembo", name: "מאיימבו", img: "/assets/DEF_MAYEMBO.png", category: "DEF" },
    { id: "def_revivo", name: "רביבו", img: "/assets/DEF_REVIVO.png", category: "DEF" },
    { id: "def_seck", name: "סק", img: "/assets/DEF_SECK.png", category: "DEF" },
  ],
  MID: [
    { id: "mid_biton", name: "ביטון", img: "/assets/MID_BITON.png", category: "MID" },
    { id: "mid_dor_peretz", name: "דור פרץ", img: "/assets/MID_DOR PERETZ.png", category: "MID" },
    { id: "mid_hadida", name: "חדידה", img: "/assets/MID_HADIDA.png", category: "MID" },
    { id: "mid_kangwa", name: "קנגווה", img: "/assets/MID_KANGWA.png", category: "MID" },
    { id: "mid_micha", name: "מיכה", img: "/assets/MID_MICHA.png", category: "MID" },
    { id: "mid_palshuchenko", name: "פלשוצ'נקו", img: "/assets/MID_PALSHUCHENKO.png", category: "MID" },
    { id: "mid_peretz", name: "פרץ", img: "/assets/MID_PERETZ.png", category: "MID" },
    { id: "mid_shua", name: "שועה", img: "/assets/MID_SHUA.png", category: "MID" },
    { id: "mid_ventura", name: "ונטורה", img: "/assets/MID_VENTURA.png", category: "MID" },
  ],
  ATT: [
    { id: "att_atzili", name: "אצילי", img: "/assets/ATT_ATZILI.png", category: "ATT" },
    { id: "att_canaan", name: "כנען", img: "/assets/ATT_CANAAN.png", category: "ATT" },
    { id: "att_davida", name: "דוידה", img: "/assets/ATT_DAVIDA.png", category: "ATT" },
    { id: "att_haziza", name: "חזיזה", img: "/assets/ATT_HAZIZA.png", category: "ATT" },
    { id: "att_hugi", name: "חוגי", img: "/assets/ATT_HUGI.png", category: "ATT" },
    { id: "att_melamed", name: "מלמד", img: "/assets/ATT_MELAMED.png", category: "ATT" },
    { id: "att_muzi", name: "מוזי", img: "/assets/ATT_MUZI.png", category: "ATT" },
    { id: "att_turgeman", name: "תורג'מן", img: "/assets/ATT_TURGEMAN.png", category: "ATT" },
    { id: "att_turiel", name: "טוריאל", img: "/assets/ATT_TURIEL.png", category: "ATT" },
    { id: "att_zlatanovic", name: "זלטונוביץ'", img: "/assets/ATT_ZLATANOVIC.png", category: "ATT" },
  ],
};

// רשימה שטוחה של כל השחקנים
export const ALL_PLAYERS = [
  ...PLAYERS.GK,
  ...PLAYERS.DEF,
  ...PLAYERS.MID,
  ...PLAYERS.ATT,
];

// הגבלות
export const LIMITS = {
  GK: { min: 1, max: 1 },
  DEF: { min: 0, max: 5 },
  MID: { min: 0, max: 5 },
  ATT: { min: 0, max: 3 },
  TOTAL: 11,
};
