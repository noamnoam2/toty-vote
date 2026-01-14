// מערכים בכדורגל
export const FORMATIONS = {
  "4-4-2": {
    name: "4-4-2",
    description: "4 הגנה, 4 קישור, 2 התקפה",
    limits: {
      GK: 1,
      DEF: 4,
      MID: 4,
      ATT: 2,
    },
  },
  "4-3-3": {
    name: "4-3-3",
    description: "4 הגנה, 3 קישור, 3 התקפה",
    limits: {
      GK: 1,
      DEF: 4,
      MID: 3,
      ATT: 3,
    },
  },
  "4-2-3-1": {
    name: "4-2-3-1",
    description: "4 הגנה, 2 קישור, 3 קישור התקפי, 1 התקפה",
    limits: {
      GK: 1,
      DEF: 4,
      MID: 5, // 2 + 3
      ATT: 1,
    },
  },
  "4-1-4-1": {
    name: "4-1-4-1",
    description: "4 הגנה, 1 קישור הגנתי, 4 קישור, 1 התקפה",
    limits: {
      GK: 1,
      DEF: 4,
      MID: 5, // 1 + 4
      ATT: 1,
    },
  },
  "4-5-1": {
    name: "4-5-1",
    description: "4 הגנה, 5 קישור, 1 התקפה",
    limits: {
      GK: 1,
      DEF: 4,
      MID: 5,
      ATT: 1,
    },
  },
  "3-5-2": {
    name: "3-5-2",
    description: "3 הגנה, 5 קישור, 2 התקפה",
    limits: {
      GK: 1,
      DEF: 3,
      MID: 5,
      ATT: 2,
    },
  },
  "3-4-3": {
    name: "3-4-3",
    description: "3 הגנה, 4 קישור, 3 התקפה",
    limits: {
      GK: 1,
      DEF: 3,
      MID: 4,
      ATT: 3,
    },
  },
  "5-3-2": {
    name: "5-3-2",
    description: "5 הגנה, 3 קישור, 2 התקפה",
    limits: {
      GK: 1,
      DEF: 5,
      MID: 3,
      ATT: 2,
    },
  },
  "5-4-1": {
    name: "5-4-1",
    description: "5 הגנה, 4 קישור, 1 התקפה",
    limits: {
      GK: 1,
      DEF: 5,
      MID: 4,
      ATT: 1,
    },
  },
};

// רשימת כל המערכים
export const FORMATION_LIST = Object.keys(FORMATIONS);
