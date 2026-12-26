/* Port’s Ferry integrated terrain V29, generated from source modules. */
(()=>{
"use strict";
try{
const __m_documentary_registry=(()=>{
const documentaryRegistry={"pilot_cowpens_pat-051": "ind_cowpens_william_farr", "dec25_review_christopher_brandon": "ind_cowpens_christopher_brandon", "pilot_cowpens_pat-129": "ind_cowpens_thomas_farrow", "dec25_review_john_farrow": "ind_cowpens_john_farrow", "pilot_cowpens_pat-091": "ind_cowpens_robert_long", "pilot_cowpens_pat-090": "ind_cowpens_golding_tinsley", "dec25_review_james_tinsley": "ind_cowpens_james_tinsley", "dec25_review_otterson": "ind_cowpens_samuel_otterson", "dec25_review_watkins": "ind_cowpens_gassaway_watkins", "pilot_cowpens_pat-047": "ind_cowpens_benjamin_brooks", "pilot_cowpens_pat-040": "ind_cowpens_robert_kirkwood", "pilot_cowpens_pat-046": "ind_cowpens_edward_giles", "dec25_review_robert_jackson": "ind_cowpens_robert_jackson"};
const documentaryExpectedNames={"ind_cowpens_william_farr": "William Farr", "ind_cowpens_christopher_brandon": "Christopher Brandon", "ind_cowpens_thomas_farrow": "Thomas Farrow", "ind_cowpens_john_farrow": "John Farrow", "ind_cowpens_robert_long": "Robert Long", "ind_cowpens_golding_tinsley": "Golding Tinsley", "ind_cowpens_james_tinsley": "James Tinsley", "ind_cowpens_samuel_otterson": "Samuel Otterson", "ind_cowpens_gassaway_watkins": "Gassaway Watkins", "ind_cowpens_benjamin_brooks": "Benjamin Brooks", "ind_cowpens_robert_kirkwood": "Robert Kirkwood", "ind_cowpens_edward_giles": "Edward Giles", "ind_cowpens_robert_jackson": "Robert Jackson"};

return {documentaryRegistry, documentaryExpectedNames};
})();
const __m_cowpens_dec25_review=(()=>{
// Documentary source-review records. No map placements.
const overlayReview={
  "ind_032": {
    "notes": "John Howard, lieutenant colonel commandant of light infantry; exact placement unknown.",
    "sources": [
      {
        "label": " original Skipwith f04 Giles by order Morgan 19 Jan1781, PDF3",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith#page=3"
      },
      {
        "label": "Myers 1881 printed p9 PDF13, same roster transmission; not independent",
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/54/One_hundred_years_ago._The_story_of_the_battle_of_Cowpens_%28IA_onehundredyearsa00myer%29.pdf#page=13"
      },
      {
        "label": " official transcript (errors; compare manuscript)",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith&filename=0&type=additional"
      },
      {
        "label": "UMiss catalog with rights statement",
        "url": "https://egrove.olemiss.edu/skipwith/1/"
      }
    ]
  },
  "ind_033": {
    "notes": "Lt Col William Washington, Virginia, Third Regiment Light Dragoons; no separate personal position.",
    "sources": [
      {
        "label": " original Skipwith f04 Giles by order Morgan 19 Jan1781, PDF3",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith#page=3"
      },
      {
        "label": "Myers 1881 printed p9 PDF13, same roster transmission; not independent",
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/54/One_hundred_years_ago._The_story_of_the_battle_of_Cowpens_%28IA_onehundredyearsa00myer%29.pdf#page=13"
      },
      {
        "label": " official transcript (errors; compare manuscript)",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith&filename=0&type=additional"
      },
      {
        "label": "UMiss catalog with rights statement",
        "url": "https://egrove.olemiss.edu/skipwith/1/"
      }
    ]
  },
  "ind_060": {
    "notes": "Major Triplett, Virginia militia. Original does not name Francis; no relation to Major John James.",
    "sources": [
      {
        "label": " original Skipwith f04 Giles by order Morgan 19 Jan1781, PDF2",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith#page=2"
      },
      {
        "label": "Myers 1881 printed p9 PDF13, same roster transmission; not independent",
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/54/One_hundred_years_ago._The_story_of_the_battle_of_Cowpens_%28IA_onehundredyearsa00myer%29.pdf#page=13"
      },
      {
        "label": " official transcript (errors; compare manuscript)",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith&filename=0&type=additional"
      },
      {
        "label": "UMiss catalog with rights statement",
        "url": "https://egrove.olemiss.edu/skipwith/1/"
      }
    ]
  },
  "ind_034": {
    "notes": "Colonel Pickens; officers’ names/ranks not collected due recent arrival; not evidence of absence.",
    "sources": [
      {
        "label": " original Skipwith f04 Giles by order Morgan 19 Jan1781, PDF2",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith#page=2"
      },
      {
        "label": "Myers 1881 printed p9 PDF13, same roster transmission; not independent",
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/54/One_hundred_years_ago._The_story_of_the_battle_of_Cowpens_%28IA_onehundredyearsa00myer%29.pdf#page=13"
      },
      {
        "label": " official transcript (errors; compare manuscript)",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith&filename=0&type=additional"
      },
      {
        "label": "UMiss catalog with rights statement",
        "url": "https://egrove.olemiss.edu/skipwith/1/"
      }
    ]
  }
};
const existingReview={
  "pilot_cowpens_pat-047": {
    "notes": "Benjamin Brooks (Brookes variant), captain and major of brigade; office is not substantive rank.",
    "sources": [
      {
        "label": " original Skipwith f04 Giles by order Morgan 19 Jan1781, PDF3",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith#page=3"
      },
      {
        "label": "Myers 1881 printed p9 PDF13, same roster transmission; not independent",
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/54/One_hundred_years_ago._The_story_of_the_battle_of_Cowpens_%28IA_onehundredyearsa00myer%29.pdf#page=13"
      },
      {
        "label": " official transcript (errors; compare manuscript)",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith&filename=0&type=additional"
      },
      {
        "label": "UMiss catalog with rights statement",
        "url": "https://egrove.olemiss.edu/skipwith/1/"
      }
    ]
  },
  "pilot_cowpens_pat-040": {
    "notes": "Captain Robert Kirkwood Delaware, not Myers Sherwood. Journal corroborates Cowpens, not precise position.",
    "sources": [
      {
        "label": " original Skipwith f04 Giles by order Morgan 19 Jan1781, PDF3",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith#page=3"
      },
      {
        "label": "Myers 1881 printed p9 PDF13, same roster transmission; not independent",
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/54/One_hundred_years_ago._The_story_of_the_battle_of_Cowpens_%28IA_onehundredyearsa00myer%29.pdf#page=13"
      },
      {
        "label": " official transcript (errors; compare manuscript)",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith&filename=0&type=additional"
      },
      {
        "label": "UMiss catalog with rights statement",
        "url": "https://egrove.olemiss.edu/skipwith/1/"
      }
    ]
  },
  "pilot_cowpens_pat-045": {
    "notes": "Captain Anderson Maryland; do not merge with Richard Anderson SC or Lieutenant Anderson Delaware.",
    "sources": [
      {
        "label": " original Skipwith f04 Giles by order Morgan 19 Jan1781, PDF3",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith#page=3"
      },
      {
        "label": "Myers 1881 printed p9 PDF13, same roster transmission; not independent",
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/54/One_hundred_years_ago._The_story_of_the_battle_of_Cowpens_%28IA_onehundredyearsa00myer%29.pdf#page=13"
      },
      {
        "label": " official transcript (errors; compare manuscript)",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith&filename=0&type=additional"
      },
      {
        "label": "UMiss catalog with rights statement",
        "url": "https://egrove.olemiss.edu/skipwith/1/"
      }
    ]
  },
  "pilot_cowpens_pat-041": {
    "notes": "Captain Dobson Maryland, possible Henry Dobson unconfirmed.",
    "sources": [
      {
        "label": " original Skipwith f04 Giles by order Morgan 19 Jan1781, PDF3",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith#page=3"
      },
      {
        "label": "Myers 1881 printed p9 PDF13, same roster transmission; not independent",
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/54/One_hundred_years_ago._The_story_of_the_battle_of_Cowpens_%28IA_onehundredyearsa00myer%29.pdf#page=13"
      },
      {
        "label": " official transcript (errors; compare manuscript)",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith&filename=0&type=additional"
      },
      {
        "label": "UMiss catalog with rights statement",
        "url": "https://egrove.olemiss.edu/skipwith/1/"
      }
    ]
  },
  "pilot_cowpens_pat-136": {
    "notes": "Captain Barrett Virginia ditto; William candidate only, later plaque NC.",
    "sources": [
      {
        "label": " original Skipwith f04 Giles by order Morgan 19 Jan1781, PDF3",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith#page=3"
      },
      {
        "label": "Myers 1881 printed p9 PDF13, same roster transmission; not independent",
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/54/One_hundred_years_ago._The_story_of_the_battle_of_Cowpens_%28IA_onehundredyearsa00myer%29.pdf#page=13"
      },
      {
        "label": " official transcript (errors; compare manuscript)",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith&filename=0&type=additional"
      },
      {
        "label": "UMiss catalog with rights statement",
        "url": "https://egrove.olemiss.edu/skipwith/1/"
      }
    ]
  },
  "pilot_cowpens_pat-070": {
    "notes": "Lieutenant Bell Virginia; Henry candidate only.",
    "sources": [
      {
        "label": " original Skipwith f04 Giles by order Morgan 19 Jan1781, PDF3",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith#page=3"
      },
      {
        "label": "Myers 1881 printed p9 PDF13, same roster transmission; not independent",
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/54/One_hundred_years_ago._The_story_of_the_battle_of_Cowpens_%28IA_onehundredyearsa00myer%29.pdf#page=13"
      },
      {
        "label": " official transcript (errors; compare manuscript)",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith&filename=0&type=additional"
      },
      {
        "label": "UMiss catalog with rights statement",
        "url": "https://egrove.olemiss.edu/skipwith/1/"
      }
    ]
  },
  "dec25_simons": {
    "notes": "Cornet Simons, S Carolina; official transcript omits rank and initial; Myers Simmons; later lieutenant/adjutant rank date-qualified, not Shadrach.",
    "sources": [
      {
        "label": " original Skipwith f04 Giles by order Morgan 19 Jan1781, PDF3",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith#page=3"
      },
      {
        "label": "Myers 1881 printed p9 PDF13, same roster transmission; not independent",
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/54/One_hundred_years_ago._The_story_of_the_battle_of_Cowpens_%28IA_onehundredyearsa00myer%29.pdf#page=13"
      },
      {
        "label": " official transcript (errors; compare manuscript)",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith&filename=0&type=additional"
      },
      {
        "label": "UMiss catalog with rights statement",
        "url": "https://egrove.olemiss.edu/skipwith/1/"
      }
    ]
  },
  "pilot_cowpens_pat-046": {
    "notes": "Edward Giles Major and acting ADC, Maryland State Regiment; Edw/Edwd Giles ADC signature, not transcript garble; later brevet date-specific, not Hugh.",
    "sources": [
      {
        "label": " original Skipwith f04 Giles by order Morgan 19 Jan1781, PDF2",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith#page=2"
      },
      {
        "label": "Myers 1881 printed p9 PDF13, same roster transmission; not independent",
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/54/One_hundred_years_ago._The_story_of_the_battle_of_Cowpens_%28IA_onehundredyearsa00myer%29.pdf#page=13"
      },
      {
        "label": " official transcript (errors; compare manuscript)",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith&filename=0&type=additional"
      },
      {
        "label": "UMiss catalog with rights statement",
        "url": "https://egrove.olemiss.edu/skipwith/1/"
      }
    ]
  },
  "pilot_cowpens_pat-033": {
    "notes": "Capt Buchannan Virginia militia, possible Patrick (Neel), Myers Backus/Baucus; no automatic merge with James.",
    "sources": [
      {
        "label": " original Skipwith f04 Giles by order Morgan 19 Jan1781, PDF2",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith#page=2"
      },
      {
        "label": "Myers 1881 printed p9 PDF13, same roster transmission; not independent",
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/54/One_hundred_years_ago._The_story_of_the_battle_of_Cowpens_%28IA_onehundredyearsa00myer%29.pdf#page=13"
      },
      {
        "label": " official transcript (errors; compare manuscript)",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith&filename=0&type=additional"
      },
      {
        "label": "UMiss catalog with rights statement",
        "url": "https://egrove.olemiss.edu/skipwith/1/"
      }
    ]
  },
  "pilot_cowpens_pat-043": {
    "notes": "Captain Gilmore Virginia militia; James candidate only.",
    "sources": [
      {
        "label": " original Skipwith f04 Giles by order Morgan 19 Jan1781, PDF2",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith#page=2"
      },
      {
        "label": "Myers 1881 printed p9 PDF13, same roster transmission; not independent",
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/54/One_hundred_years_ago._The_story_of_the_battle_of_Cowpens_%28IA_onehundredyearsa00myer%29.pdf#page=13"
      },
      {
        "label": " official transcript (errors; compare manuscript)",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith&filename=0&type=additional"
      },
      {
        "label": "UMiss catalog with rights statement",
        "url": "https://egrove.olemiss.edu/skipwith/1/"
      }
    ]
  },
  "pilot_cowpens_pat-048": {
    "notes": "Baron de Glasbeeck volunteer in Morgan’s family/staff; variants Glasbuch/Glabuck. March brevet not battle-day rank.",
    "sources": [
      {
        "label": " original Skipwith f04 Giles by order Morgan 19 Jan1781, PDF2",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith#page=2"
      },
      {
        "label": "Myers 1881 printed p9 PDF13, same roster transmission; not independent",
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/54/One_hundred_years_ago._The_story_of_the_battle_of_Cowpens_%28IA_onehundredyearsa00myer%29.pdf#page=13"
      },
      {
        "label": " official transcript (errors; compare manuscript)",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith&filename=0&type=additional"
      },
      {
        "label": "UMiss catalog with rights statement",
        "url": "https://egrove.olemiss.edu/skipwith/1/"
      }
    ]
  },
  "pilot_cowpens_pat-051": {
    "notes": "W21094 McJunkin firsthand plus Young and Christopher Brandon; Lt Col Brandon regiment, distinguish Massachusetts S34837; no personal location",
    "sources": [
      {
        "label": "Revolutionary War pension W21094 · transcript PDF 2",
        "url": "https://revwarapps.org/w21094.pdf#page=2"
      },
      {
        "label": "Revolutionary War pension W21094 · transcript PDF 3",
        "url": "https://revwarapps.org/w21094.pdf#page=3"
      }
    ]
  },
  "pilot_cowpens_pat-129": {
    "notes": "S17946 self reports acting command as first lieutenant former Capt John Ford’s company; John Farrow affidavit both present, no formal commission or proven kin",
    "sources": [
      {
        "label": "Revolutionary War pension S17946 · transcript PDF 1",
        "url": "https://revwarapps.org/s17946.pdf#page=1"
      },
      {
        "label": "Revolutionary War pension S17946 · transcript PDF 2",
        "url": "https://revwarapps.org/s17946.pdf#page=2"
      },
      {
        "label": "Revolutionary War pension S17946 · transcript PDF 3",
        "url": "https://revwarapps.org/s17946.pdf#page=3"
      }
    ],
    "status": "Source-attributed retrospective participant; exact command rank and place qualified",
    "category": "attributed",
    "role": "First lieutenant; acting company command per pension account"
  },
  "pilot_cowpens_pat-090": {
    "notes": "S18246 own and Long place Golding under Hayes; Jones vs Williams company conflict. Golding identifies brother James PDF1 p6; James affidavit PDF3 p9 identifies brother and commanded Golding late war, not at Cowpens.",
    "sources": [
      {
        "label": "Revolutionary War pension S18246 · transcript PDF 1",
        "url": "https://revwarapps.org/s18246.pdf#page=1"
      },
      {
        "label": "Revolutionary War pension S18246 · transcript PDF 3",
        "url": "https://revwarapps.org/s18246.pdf#page=3"
      },
      {
        "label": "Revolutionary War pension S18246 · transcript PDF 4",
        "url": "https://revwarapps.org/s18246.pdf#page=4"
      },
      {
        "label": "Revolutionary War pension S21426 · transcript PDF 4",
        "url": "https://revwarapps.org/s21426.pdf#page=4"
      }
    ]
  },
  "pilot_cowpens_pat-091": {
    "notes": "Long S7157 self 1832/1833 names Cowpens Samuel Ewing/Hayes Little River; Golding PDF5 corroborates. Entrekin and Dillard corroborate, company conflict. No placement.",
    "sources": [
      {
        "label": "Revolutionary War pension S7157 · transcript PDF 2",
        "url": "https://www.revwarapps.org/s7157.pdf#page=2"
      },
      {
        "label": "Revolutionary War pension S7157 · transcript PDF 3",
        "url": "https://www.revwarapps.org/s7157.pdf#page=3"
      },
      {
        "label": "Revolutionary War pension S7157 · transcript PDF 4",
        "url": "https://www.revwarapps.org/s7157.pdf#page=4"
      },
      {
        "label": "Revolutionary War pension S7157 · transcript PDF 5",
        "url": "https://www.revwarapps.org/s7157.pdf#page=5"
      }
    ]
  },
  "pilot_cowpens_pow_lead_20": {
    "notes": "Benjamin Bushel (Bushel/Bussel), one of four privates rows 29–32 with Rebels dated 17 January 1781 in later Hovenden muster. Original and transcription same source. No canonical identity, personal combat status or exact capture location.",
    "sources": [
      {
        "label": " LAC RG8 C-Series vol1884 f5 reel C-4221 frame00330, Hovenden troop 25Oct–24Dec1781 rows29–32",
        "url": "https://data2.archives.ca/microform/data2/dm13/d13/006003/c-4221/pdf/c-4221-00330.pdf"
      },
      {
        "label": "Loyalist Institute same-source transcript",
        "url": "https://www.royalprovincial.com/military/musters/britlegn/blhove1.htm"
      }
    ],
    "status": "CANDIDATE · original later muster inspected; 17 Jan 1781 prisoner bracket; exact capture location and identity unconfirmed",
    "replace": true,
    "category": "derivative",
    "role": "Private · Hovenden troop (later muster association)",
    "provenance": "Contemporary later muster inspected · capture-date candidate, not a verified battle-day identity"
  },
  "pilot_cowpens_pow_lead_21": {
    "notes": "John Harol (Harol least legible, earlier Mable), one of four privates rows 29–32 with Rebels dated 17 January 1781 in later Hovenden muster. Original and transcription same source. No canonical identity, personal combat status or exact capture location.",
    "sources": [
      {
        "label": " LAC RG8 C-Series vol1884 f5 reel C-4221 frame00330, Hovenden troop 25Oct–24Dec1781 rows29–32",
        "url": "https://data2.archives.ca/microform/data2/dm13/d13/006003/c-4221/pdf/c-4221-00330.pdf"
      },
      {
        "label": "Loyalist Institute same-source transcript",
        "url": "https://www.royalprovincial.com/military/musters/britlegn/blhove1.htm"
      }
    ],
    "status": "CANDIDATE · original later muster inspected; 17 Jan 1781 prisoner bracket; exact capture location and identity unconfirmed",
    "replace": true,
    "category": "derivative",
    "role": "Private · Hovenden troop (later muster association)",
    "provenance": "Contemporary later muster inspected · capture-date candidate, not a verified battle-day identity"
  },
  "pilot_cowpens_pow_lead_22": {
    "notes": "Samuel Franklin (reading independently consistent), one of four privates rows 29–32 with Rebels dated 17 January 1781 in later Hovenden muster. Original and transcription same source. No canonical identity, personal combat status or exact capture location.",
    "sources": [
      {
        "label": " LAC RG8 C-Series vol1884 f5 reel C-4221 frame00330, Hovenden troop 25Oct–24Dec1781 rows29–32",
        "url": "https://data2.archives.ca/microform/data2/dm13/d13/006003/c-4221/pdf/c-4221-00330.pdf"
      },
      {
        "label": "Loyalist Institute same-source transcript",
        "url": "https://www.royalprovincial.com/military/musters/britlegn/blhove1.htm"
      }
    ],
    "status": "CANDIDATE · original later muster inspected; 17 Jan 1781 prisoner bracket; exact capture location and identity unconfirmed",
    "replace": true,
    "category": "derivative",
    "role": "Private · Hovenden troop (later muster association)",
    "provenance": "Contemporary later muster inspected · capture-date candidate, not a verified battle-day identity"
  },
  "pilot_cowpens_pow_lead_23": {
    "notes": "James Roberson (Roberson/Robertson), one of four privates rows 29–32 with Rebels dated 17 January 1781 in later Hovenden muster. Original and transcription same source. No canonical identity, personal combat status or exact capture location.",
    "sources": [
      {
        "label": " LAC RG8 C-Series vol1884 f5 reel C-4221 frame00330, Hovenden troop 25Oct–24Dec1781 rows29–32",
        "url": "https://data2.archives.ca/microform/data2/dm13/d13/006003/c-4221/pdf/c-4221-00330.pdf"
      },
      {
        "label": "Loyalist Institute same-source transcript",
        "url": "https://www.royalprovincial.com/military/musters/britlegn/blhove1.htm"
      }
    ],
    "status": "CANDIDATE · original later muster inspected; 17 Jan 1781 prisoner bracket; exact capture location and identity unconfirmed",
    "replace": true,
    "category": "derivative",
    "role": "Private · Hovenden troop (later muster association)",
    "provenance": "Contemporary later muster inspected · capture-date candidate, not a verified battle-day identity"
  }
};
const newReviewRecords=[
  {
    "id": "dec25_review_lt_ewing_md",
    "name": "Lieutenant Ewing (Maryland)",
    "category": "attributed",
    "status": "Contemporary source role documented; identity qualified",
    "role": "Source-recorded historical role",
    "notes": "Light Infantry, Lieutenant; not Captain Ewing or James Ewing SC or Hayes Ewing",
    "sources": [
      {
        "label": " original Skipwith f04 Giles by order Morgan 19 Jan1781, PDF3",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith#page=3"
      },
      {
        "label": "Myers 1881 printed p9 PDF13, same roster transmission; not independent",
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/54/One_hundred_years_ago._The_story_of_the_battle_of_Cowpens_%28IA_onehundredyearsa00myer%29.pdf#page=13"
      },
      {
        "label": " official transcript (errors; compare manuscript)",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith&filename=0&type=additional"
      },
      {
        "label": "UMiss catalog with rights statement",
        "url": "https://egrove.olemiss.edu/skipwith/1/"
      }
    ],
    "previous": [
      "pilot_cowpens_pat-044",
      "pilot_cowpens_pat-092",
      "pilot_cowpens_pat-133"
    ],
    "kind": "Documentary person / role record",
    "provenance": "25 December source review · documentary evidence, not a live database entry"
  },
  {
    "id": "dec25_review_watkins",
    "name": "Gassaway Watkins",
    "category": "attributed",
    "status": "Contemporary source role documented; identity qualified",
    "role": "Source-recorded historical role",
    "notes": "Lt Watkins MD; W15857 own declaration names Cowpens and Seventh MD lieutenant, MSA full-name corroboration; 1790 candidate not original entry",
    "sources": [
      {
        "label": " original Skipwith f04 Giles by order Morgan 19 Jan1781, PDF3",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith#page=3"
      },
      {
        "label": "Myers 1881 printed p9 PDF13, same roster transmission; not independent",
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/54/One_hundred_years_ago._The_story_of_the_battle_of_Cowpens_%28IA_onehundredyearsa00myer%29.pdf#page=13"
      },
      {
        "label": " official transcript (errors; compare manuscript)",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith&filename=0&type=additional"
      },
      {
        "label": "UMiss catalog with rights statement",
        "url": "https://egrove.olemiss.edu/skipwith/1/"
      },
      {
        "label": "Revolutionary War pension W15857 · transcript PDF 1",
        "url": "https://revwarapps.org/w15857.pdf#page=1"
      },
      {
        "label": "MSA SC3520-16779 Gassaway Watkins",
        "url": "https://msa.maryland.gov/megafile/msa/speccol/sc3500/sc3520/016700/016779/html/16779bio.html"
      }
    ],
    "previous": [],
    "kind": "Documentary person / role record",
    "provenance": "25 December source review · documentary evidence, not a live database entry"
  },
  {
    "id": "dec25_review_hanson",
    "name": "Lieutenant Hanson (Maryland)",
    "category": "attributed",
    "status": "Contemporary source role documented; identity qualified",
    "role": "Source-recorded historical role",
    "notes": "Light Infantry Lieutenant; Samuel Hanson candidate only",
    "sources": [
      {
        "label": " original Skipwith f04 Giles by order Morgan 19 Jan1781, PDF3",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith#page=3"
      },
      {
        "label": "Myers 1881 printed p9 PDF13, same roster transmission; not independent",
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/54/One_hundred_years_ago._The_story_of_the_battle_of_Cowpens_%28IA_onehundredyearsa00myer%29.pdf#page=13"
      },
      {
        "label": " official transcript (errors; compare manuscript)",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith&filename=0&type=additional"
      },
      {
        "label": "UMiss catalog with rights statement",
        "url": "https://egrove.olemiss.edu/skipwith/1/"
      }
    ],
    "previous": [],
    "kind": "Documentary person / role record",
    "provenance": "25 December source review · documentary evidence, not a live database entry"
  },
  {
    "id": "dec25_review_barnes",
    "name": "Lieutenant Barnes (Virginia)",
    "category": "attributed",
    "status": "Contemporary source role documented; identity qualified",
    "role": "Source-recorded historical role",
    "notes": "Virginia not Maryland as Myers ditto; first name unknown",
    "sources": [
      {
        "label": " original Skipwith f04 Giles by order Morgan 19 Jan1781, PDF3",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith#page=3"
      },
      {
        "label": "Myers 1881 printed p9 PDF13, same roster transmission; not independent",
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/54/One_hundred_years_ago._The_story_of_the_battle_of_Cowpens_%28IA_onehundredyearsa00myer%29.pdf#page=13"
      },
      {
        "label": " official transcript (errors; compare manuscript)",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith&filename=0&type=additional"
      },
      {
        "label": "UMiss catalog with rights statement",
        "url": "https://egrove.olemiss.edu/skipwith/1/"
      }
    ],
    "previous": [],
    "kind": "Documentary person / role record",
    "provenance": "25 December source review · documentary evidence, not a live database entry"
  },
  {
    "id": "dec25_review_miller",
    "name": "Lieutenant Miller (Virginia)",
    "category": "attributed",
    "status": "Contemporary source role documented; identity qualified",
    "role": "Source-recorded historical role",
    "notes": "Original Virginia ditto; no unrelated prisoner merge",
    "sources": [
      {
        "label": " original Skipwith f04 Giles by order Morgan 19 Jan1781, PDF3",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith#page=3"
      },
      {
        "label": "Myers 1881 printed p9 PDF13, same roster transmission; not independent",
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/54/One_hundred_years_ago._The_story_of_the_battle_of_Cowpens_%28IA_onehundredyearsa00myer%29.pdf#page=13"
      },
      {
        "label": " official transcript (errors; compare manuscript)",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith&filename=0&type=additional"
      },
      {
        "label": "UMiss catalog with rights statement",
        "url": "https://egrove.olemiss.edu/skipwith/1/"
      }
    ],
    "previous": [],
    "kind": "Documentary person / role record",
    "provenance": "25 December source review · documentary evidence, not a live database entry"
  },
  {
    "id": "dec25_review_king",
    "name": "Ensign King (Virginia)",
    "category": "attributed",
    "status": "Contemporary source role documented; identity qualified",
    "role": "Source-recorded historical role",
    "notes": "rank Ensign and Virginia as original, Myers differs",
    "sources": [
      {
        "label": " original Skipwith f04 Giles by order Morgan 19 Jan1781, PDF3",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith#page=3"
      },
      {
        "label": "Myers 1881 printed p9 PDF13, same roster transmission; not independent",
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/54/One_hundred_years_ago._The_story_of_the_battle_of_Cowpens_%28IA_onehundredyearsa00myer%29.pdf#page=13"
      },
      {
        "label": " official transcript (errors; compare manuscript)",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith&filename=0&type=additional"
      },
      {
        "label": "UMiss catalog with rights statement",
        "url": "https://egrove.olemiss.edu/skipwith/1/"
      }
    ],
    "previous": [],
    "kind": "Documentary person / role record",
    "provenance": "25 December source review · documentary evidence, not a live database entry"
  },
  {
    "id": "dec25_review_dyer",
    "name": "Ensign Dyer (Maryland)",
    "category": "attributed",
    "status": "Contemporary source role documented; identity qualified",
    "role": "Source-recorded historical role",
    "notes": "Walter Dyer commemorative candidate only",
    "sources": [
      {
        "label": " original Skipwith f04 Giles by order Morgan 19 Jan1781, PDF3",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith#page=3"
      },
      {
        "label": "Myers 1881 printed p9 PDF13, same roster transmission; not independent",
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/54/One_hundred_years_ago._The_story_of_the_battle_of_Cowpens_%28IA_onehundredyearsa00myer%29.pdf#page=13"
      },
      {
        "label": " official transcript (errors; compare manuscript)",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith&filename=0&type=additional"
      },
      {
        "label": "UMiss catalog with rights statement",
        "url": "https://egrove.olemiss.edu/skipwith/1/"
      }
    ],
    "previous": [],
    "kind": "Documentary person / role record",
    "provenance": "25 December source review · documentary evidence, not a live database entry"
  },
  {
    "id": "dec25_review_smith",
    "name": "Ensign Smith (Maryland)",
    "category": "attributed",
    "status": "Contemporary source role documented; identity qualified",
    "role": "Source-recorded historical role",
    "notes": "Original Ensign, no secure first name",
    "sources": [
      {
        "label": " original Skipwith f04 Giles by order Morgan 19 Jan1781, PDF3",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith#page=3"
      },
      {
        "label": "Myers 1881 printed p9 PDF13, same roster transmission; not independent",
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/54/One_hundred_years_ago._The_story_of_the_battle_of_Cowpens_%28IA_onehundredyearsa00myer%29.pdf#page=13"
      },
      {
        "label": " official transcript (errors; compare manuscript)",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith&filename=0&type=additional"
      },
      {
        "label": "UMiss catalog with rights statement",
        "url": "https://egrove.olemiss.edu/skipwith/1/"
      }
    ],
    "previous": [],
    "kind": "Documentary person / role record",
    "provenance": "25 December source review · documentary evidence, not a live database entry"
  },
  {
    "id": "dec25_review_lt_anderson_de",
    "name": "Lieutenant Anderson (Delaware)",
    "category": "attributed",
    "status": "Contemporary source role documented; identity qualified",
    "role": "Source-recorded historical role",
    "notes": "row omitted Myers; distinct Captain Anderson MD and Mr Andrews; Thomas candidate only",
    "sources": [
      {
        "label": " original Skipwith f04 Giles by order Morgan 19 Jan1781, PDF3",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith#page=3"
      },
      {
        "label": "Myers 1881 printed p9 PDF13, same roster transmission; not independent",
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/54/One_hundred_years_ago._The_story_of_the_battle_of_Cowpens_%28IA_onehundredyearsa00myer%29.pdf#page=13"
      },
      {
        "label": " official transcript (errors; compare manuscript)",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith&filename=0&type=additional"
      },
      {
        "label": "UMiss catalog with rights statement",
        "url": "https://egrove.olemiss.edu/skipwith/1/"
      }
    ],
    "previous": [
      "pilot_cowpens_pat-065"
    ],
    "kind": "Documentary person / role record",
    "provenance": "25 December source review · documentary evidence, not a live database entry"
  },
  {
    "id": "dec25_review_call_cole",
    "name": "Major Richard Call / Cole (Virginia)",
    "category": "attributed",
    "status": "Contemporary source role documented; identity qualified",
    "role": "Source-recorded historical role",
    "notes": "Third Light Dragoons; handwriting ambiguous, transcript Cole, Myers Call; James Call not confirmed",
    "sources": [
      {
        "label": " original Skipwith f04 Giles by order Morgan 19 Jan1781, PDF3",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith#page=3"
      },
      {
        "label": "Myers 1881 printed p9 PDF13, same roster transmission; not independent",
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/54/One_hundred_years_ago._The_story_of_the_battle_of_Cowpens_%28IA_onehundredyearsa00myer%29.pdf#page=13"
      },
      {
        "label": " official transcript (errors; compare manuscript)",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith&filename=0&type=additional"
      },
      {
        "label": "UMiss catalog with rights statement",
        "url": "https://egrove.olemiss.edu/skipwith/1/"
      }
    ],
    "previous": [
      "pilot_cowpens_pat-137"
    ],
    "kind": "Documentary person / role record",
    "provenance": "25 December source review · documentary evidence, not a live database entry"
  },
  {
    "id": "dec25_review_capt_tate",
    "name": "Captain Tate (Virginia)",
    "category": "attributed",
    "status": "Contemporary source role documented; identity qualified",
    "role": "Source-recorded historical role",
    "notes": "Virginia militia, neither E nor J Tate merge established",
    "sources": [
      {
        "label": " original Skipwith f04 Giles by order Morgan 19 Jan1781, PDF2",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith#page=2"
      },
      {
        "label": "Myers 1881 printed p9 PDF13, same roster transmission; not independent",
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/54/One_hundred_years_ago._The_story_of_the_battle_of_Cowpens_%28IA_onehundredyearsa00myer%29.pdf#page=13"
      },
      {
        "label": " official transcript (errors; compare manuscript)",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith&filename=0&type=additional"
      },
      {
        "label": "UMiss catalog with rights statement",
        "url": "https://egrove.olemiss.edu/skipwith/1/"
      }
    ],
    "previous": [
      "pilot_cowpens_pat-031",
      "pilot_cowpens_pat-032"
    ],
    "kind": "Documentary person / role record",
    "provenance": "25 December source review · documentary evidence, not a live database entry"
  },
  {
    "id": "dec25_review_ens_combs",
    "name": "Ensign Combs (Virginia)",
    "category": "attributed",
    "status": "Contemporary source role documented; identity qualified",
    "role": "Source-recorded historical role",
    "notes": "Ensign, Martin R6965 Captain John Combs distinct possible identity",
    "sources": [
      {
        "label": " original Skipwith f04 Giles by order Morgan 19 Jan1781, PDF2",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith#page=2"
      },
      {
        "label": "Myers 1881 printed p9 PDF13, same roster transmission; not independent",
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/54/One_hundred_years_ago._The_story_of_the_battle_of_Cowpens_%28IA_onehundredyearsa00myer%29.pdf#page=13"
      },
      {
        "label": " official transcript (errors; compare manuscript)",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith&filename=0&type=additional"
      },
      {
        "label": "UMiss catalog with rights statement",
        "url": "https://egrove.olemiss.edu/skipwith/1/"
      }
    ],
    "previous": [
      "pilot_cowpens_pat-042"
    ],
    "kind": "Documentary person / role record",
    "provenance": "25 December source review · documentary evidence, not a live database entry"
  },
  {
    "id": "dec25_review_mccorkle",
    "name": "Ensign McCorkle (Virginia)",
    "category": "attributed",
    "status": "Contemporary source role documented; identity qualified",
    "role": "Source-recorded historical role",
    "notes": "Myers McCorkill, no first name",
    "sources": [
      {
        "label": " original Skipwith f04 Giles by order Morgan 19 Jan1781, PDF2",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith#page=2"
      },
      {
        "label": "Myers 1881 printed p9 PDF13, same roster transmission; not independent",
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/54/One_hundred_years_ago._The_story_of_the_battle_of_Cowpens_%28IA_onehundredyearsa00myer%29.pdf#page=13"
      },
      {
        "label": " official transcript (errors; compare manuscript)",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith&filename=0&type=additional"
      },
      {
        "label": "UMiss catalog with rights statement",
        "url": "https://egrove.olemiss.edu/skipwith/1/"
      }
    ],
    "previous": [],
    "kind": "Documentary person / role record",
    "provenance": "25 December source review · documentary evidence, not a live database entry"
  },
  {
    "id": "dec25_review_ens_wilson",
    "name": "Ensign Wilson (Virginia)",
    "category": "attributed",
    "status": "Contemporary source role documented; identity qualified",
    "role": "Source-recorded historical role",
    "notes": "not Captain William Wilson NC",
    "sources": [
      {
        "label": " original Skipwith f04 Giles by order Morgan 19 Jan1781, PDF2",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith#page=2"
      },
      {
        "label": "Myers 1881 printed p9 PDF13, same roster transmission; not independent",
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/54/One_hundred_years_ago._The_story_of_the_battle_of_Cowpens_%28IA_onehundredyearsa00myer%29.pdf#page=13"
      },
      {
        "label": " official transcript (errors; compare manuscript)",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith&filename=0&type=additional"
      },
      {
        "label": "UMiss catalog with rights statement",
        "url": "https://egrove.olemiss.edu/skipwith/1/"
      }
    ],
    "previous": [
      "pilot_cowpens_pat-095"
    ],
    "kind": "Documentary person / role record",
    "provenance": "25 December source review · documentary evidence, not a live database entry"
  },
  {
    "id": "dec25_review_andrews",
    "name": "Mr Andrews",
    "category": "attributed",
    "status": "Contemporary source role documented; identity qualified",
    "role": "Source-recorded historical role",
    "notes": "Volunteer with Washington regiment; no rank/first name, distinct Anderson",
    "sources": [
      {
        "label": " original Skipwith f04 Giles by order Morgan 19 Jan1781, PDF2",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith#page=2"
      },
      {
        "label": "Myers 1881 printed p9 PDF13, same roster transmission; not independent",
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/54/One_hundred_years_ago._The_story_of_the_battle_of_Cowpens_%28IA_onehundredyearsa00myer%29.pdf#page=13"
      },
      {
        "label": " official transcript (errors; compare manuscript)",
        "url": "https://egrove.olemiss.edu/cgi/viewcontent.cgi?article=1000&context=skipwith&filename=0&type=additional"
      },
      {
        "label": "UMiss catalog with rights statement",
        "url": "https://egrove.olemiss.edu/skipwith/1/"
      }
    ],
    "previous": [],
    "kind": "Documentary person / role record",
    "provenance": "25 December source review · documentary evidence, not a live database entry"
  },
  {
    "id": "dec25_review_robert_jackson",
    "name": "Robert Jackson",
    "category": "support",
    "status": "Documented postbattle medical support",
    "role": "Documented postbattle medical support",
    "notes": "Surgeon's mate 1/71, Jan18 letter requesting medical aid. No confirmed fighting location.",
    "sources": [
      {
        "label": "Myers 1881, printed p. 9 / PDF 13 · Robert Jackson to Daniel Morgan, 18 January 1781 (separate letter)",
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/54/One_hundred_years_ago._The_story_of_the_battle_of_Cowpens_%28IA_onehundredyearsa00myer%29.pdf#page=13"
      }
    ],
    "previous": [],
    "kind": "Documentary person / role record",
    "provenance": "25 December source review · documentary evidence, not a live database entry"
  },
  {
    "id": "dec25_review_christopher_brandon",
    "name": "Christopher Brandon",
    "category": "attributed",
    "status": "Source-attributed retrospective participant",
    "role": "Source-attributed retrospective participant",
    "notes": "S9288 prisoner escort after battle, Young and McJunkin separately/jointly attest attendance; repeated witnesses not distinct; Jolly→Hughes company succession, no surname kin.",
    "sources": [
      {
        "label": "Revolutionary War pension S9288 · transcript PDF 1",
        "url": "https://revwarapps.org/s9288.pdf#page=1"
      },
      {
        "label": "Revolutionary War pension S9288 · transcript PDF 2",
        "url": "https://revwarapps.org/s9288.pdf#page=2"
      },
      {
        "label": "Revolutionary War pension S9288 · transcript PDF 3",
        "url": "https://revwarapps.org/s9288.pdf#page=3"
      }
    ],
    "previous": [],
    "kind": "Documentary person / role record",
    "provenance": "25 December source review · documentary evidence, not a live database entry"
  },
  {
    "id": "dec25_review_john_farrow",
    "name": "John Farrow",
    "category": "attributed",
    "status": "Source-attributed retrospective participant",
    "role": "Source-attributed retrospective participant",
    "notes": "Self and Thomas Farrow attest Cowpens; Thomas company, no confirmed kin.",
    "sources": [
      {
        "label": "Revolutionary War pension S21193 · transcript PDF 2",
        "url": "https://revwarapps.org/s21193.pdf#page=2"
      },
      {
        "label": "Revolutionary War pension S21193 · transcript PDF 3",
        "url": "https://revwarapps.org/s21193.pdf#page=3"
      },
      {
        "label": "Revolutionary War pension S17946 · transcript PDF 3",
        "url": "https://revwarapps.org/s17946.pdf#page=3"
      }
    ],
    "previous": [],
    "kind": "Documentary person / role record",
    "provenance": "25 December source review · documentary evidence, not a live database entry"
  },
  {
    "id": "dec25_review_james_tinsley",
    "name": "James Tinsley",
    "category": "attributed",
    "status": "Source-attributed retrospective participant",
    "role": "Source-attributed retrospective participant",
    "notes": "Long PDF4 p27 both at Cowpens Hayes regiment; Daniel Williams company as private. Own later acting captain after brother Isaac died 1782, not Cowpens; Golding sibling mutually attested and commanded late war, not Cowpens.",
    "sources": [
      {
        "label": "Revolutionary War pension S21426 · transcript PDF 1",
        "url": "https://revwarapps.org/s21426.pdf#page=1"
      },
      {
        "label": "Revolutionary War pension S21426 · transcript PDF 4",
        "url": "https://revwarapps.org/s21426.pdf#page=4"
      },
      {
        "label": "Revolutionary War pension S18246 · transcript PDF 1",
        "url": "https://revwarapps.org/s18246.pdf#page=1"
      },
      {
        "label": "Revolutionary War pension S18246 · transcript PDF 3",
        "url": "https://revwarapps.org/s18246.pdf#page=3"
      }
    ],
    "previous": [],
    "kind": "Documentary person / role record",
    "provenance": "25 December source review · documentary evidence, not a live database entry"
  },
  {
    "id": "dec25_review_otterson",
    "name": "Samuel Otterson",
    "category": "support",
    "status": "Postbattle arrival; excluded from fighting attendance",
    "role": "Postbattle arrival; excluded from fighting attendance",
    "notes": "S25344 PDF3 expressly arrived after fighting.",
    "sources": [
      {
        "label": "Revolutionary War pension S25344 · transcript PDF 3",
        "url": "https://revwarapps.org/s25344.pdf#page=3"
      }
    ],
    "previous": [],
    "kind": "Documentary person / role record",
    "provenance": "25 December source review · documentary evidence, not a live database entry"
  },
  {
    "id": "dec25_review_british_muster_scope",
    "name": "British Legion prisoner muster: date scope",
    "category": "hold",
    "status": "Mixed date groups, undetermined individual identities",
    "role": "Mixed date groups, undetermined individual identities",
    "notes": "Folios 3/4 mixed dates; separate f5 rows29–32 Jan17 prisoner group; not exact battle locations.",
    "sources": [
      {
        "label": " f3 frame00326 mixed dates",
        "url": "https://data2.archives.ca/microform/data2/dm13/d13/006003/c-4221/pdf/c-4221-00326.pdf"
      },
      {
        "label": " f4 frame00328 mixed dates",
        "url": "https://data2.archives.ca/microform/data2/dm13/d13/006003/c-4221/pdf/c-4221-00328.pdf"
      },
      {
        "label": " LAC RG8 C-Series vol1884 f5 reel C-4221 frame00330, Hovenden troop 25Oct–24Dec1781 rows29–32",
        "url": "https://data2.archives.ca/microform/data2/dm13/d13/006003/c-4221/pdf/c-4221-00330.pdf"
      }
    ],
    "previous": [],
    "kind": "Documentary person / role record",
    "provenance": "25 December source review · documentary evidence, not a live database entry"
  }
];

return {overlayReview, existingReview, newReviewRecords};
})();
const __m_card_placement=(()=>{
// Screen-space labels only; these coordinates never enter historical evidence.
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function labelRect(x,y,rw,rh){return {left:x-rw/2,right:x+rw/2,top:y-rh/2,bottom:y+rh/2}}
function rectsOverlap(a,b,gap=4){return a.left<b.right+gap&&a.right>b.left-gap&&a.top<b.bottom+gap&&a.bottom>b.top-gap}
function chooseCardPlacement(preferred,w,h,rw,rh,occupied){
 const inset=4,minX=rw/2+inset,maxX=Math.max(minX,w-rw/2-inset),minY=rh/2+inset,maxY=Math.max(minY,h-rh/2-inset);
 const x=clamp(preferred.x,minX,maxX),y=clamp(preferred.y,minY,maxY);
 const candidates=[[x,y]];
 for(const [dx,dy] of [[0,-30],[0,30],[-40,0],[40,0],[-50,-30],[50,-30],[-50,30],[50,30],[0,-62],[0,62],[-85,0],[85,0],[-88,-45],[88,-45],[-88,45],[88,45]]){
  candidates.push([clamp(x+dx,minX,maxX),clamp(y+dy,minY,maxY)]);
 }
 const valid=([cx,cy])=>!occupied.some(o=>rectsOverlap(labelRect(cx,cy,rw,rh),o));
 let pt=candidates.find(valid);
 if(!pt){
  // Search actual viewport, not a geographic centroid. Choose nearest available clear label slot.
  const grid=[];
  for(let cy=minY;cy<=maxY;cy+=12)for(let cx=minX;cx<=maxX;cx+=16)grid.push([cx,cy]);
  for(const cy of [minY,maxY,y])for(const cx of [minX,maxX,x])grid.push([cx,cy]);
  grid.sort((a,b)=>Math.hypot(a[0]-x,a[1]-y)-Math.hypot(b[0]-x,b[1]-y));pt=grid.find(valid);
 }
 if(!pt){
  // Tiny viewport fallback minimizes control/label occlusion explicitly.
  let best=Infinity;
  for(const q of candidates){const a=labelRect(q[0],q[1],rw,rh),overlap=occupied.reduce((sum,b)=>sum+Math.max(0,Math.min(a.right,b.right)-Math.max(a.left,b.left))*Math.max(0,Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)),0);if(overlap<best){best=overlap;pt=q}}
 }
 pt=pt??[x,y];
 return {x:pt[0],y:pt[1],rect:labelRect(pt[0],pt[1],rw,rh),clear:valid(pt)};
}

return {labelRect, rectsOverlap, chooseCardPlacement};
})();
const __m_unit_first_data=(()=>{
/* Source-local coordinates derived from independent inspection of Moncure's published symbols.
 * No geographic positions, scale, formation footprint, individual position, or interpolated path.
 * Separate actual organizations from temporary commands and tactical roles.
 */
const report='https://www.robertaford.com/morgans-report';
const moncure='https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf';
const org=(name,side,short,note,people=[],children=[])=>({name,side,short,note,people,children,kind:'Historical organization'});
const group=(name,side,short,note,people=[],children=[])=>({...org(name,side,short,note,people,children),kind:'Temporary field command'});
const role=(name,side,short,note)=>({...org(name,side,short,note),kind:'Tactical role'});
const units={
 washington:group('Washington’s cavalry command','patriot','W','Moncure’s cavalry group is a composite field command; the commander’s name is a formation label, not individual placement.',[['ind_033','Command'],['ind_062','Temporary attachment reported, Jan 16 · Jolly’s SC Mounted Militia']],['third_dragoons']),
 morgan:group('Morgan’s detached corps','patriot','M','Dated composite field command, not a permanent regiment; unit membership is not inferred.'),
 tarleton:group('Tarleton’s detached corps','british','T','Dated composite command, not a formal regiment.'),
 third_dragoons:org('3rd Continental Light Dragoons','patriot','3LD','Morgan’s January 19 report identifies Washington’s 3rd Regiment of Dragoons. No independent formation position distinct from the composite Washington label.',[['ind_033','Regimental commander']]),
 howard:group('Howard’s light infantry command','patriot','H','Morgan’s January 19 report identifies Howard’s light infantry; this mixed command must not be treated as a formal regiment.',[['ind_032','Command']]),
 pickens:group('Pickens’s militia command','patriot','P','Morgan’s report names NC, SC and GA volunteers under Pickens; constituent membership details remain under review.',[['ind_034','Command'],['ind_071','Reported service association; exact membership held']]),
 mcdowell:group('Major McDowell’s North Carolina volunteers','patriot','NC','Morgan’s January 19 report identifies the command; given name unresolved.'),
 cunningham:group('Major Cunningham’s Georgia volunteers','patriot','GA','Morgan’s January 19 report identifies the command; distinct from McCall’s South Carolina State Troops.'),
 mccall:org('McCall’s South Carolina State Troops','patriot','SC','Source association retained; no independently labelled formation position in these diagrams.'),
 triplett:group('Triplett’s Virginia militia','patriot','T','Morgan’s report names Triplett; exact component footprint and permanent organization not established.'),
 skirmish:role('Forward skirmish line','patriot','S','The line is a tactical role, not a canonical unit; no verified named constituent placement.'),
 legion:org('British Legion','british','BL','A single historical organization with cavalry and infantry elements. Source Map 8 depicts two separately labelled cavalry blocks (not separate formal units), and an infantry element.',[],['legion_a','legion_b','legion_i']),
 legion_a:group('British Legion cavalry · A','british','BL-C A','First separately labelled Map 8 symbol; not a second regiment.'),
 legion_b:group('British Legion cavalry · B','british','BL-C B','Second separately labelled Map 8 symbol; not a second regiment.'),
 legion_i:group('British Legion infantry element','british','BL-I','Separately labelled Map 8 symbol, a component of the Legion.'),
 seventh:org('7th Regiment of Foot (Royal Fusiliers)','british','7th','Named in Morgan’s report; independent reviewer located only the labelled symbol, not the adjacent unlabeled block.'),
 seventeenth:org('17th Regiment of Light Dragoons','british','17LD','Labelled in Moncure Map 8; independent historic organization, no later source-labelled positions.'),
 seventyfirst:org('1st Battalion, 71st Regiment of Foot','british','71st','Historical battalion; source symbol labelled 71st Highlanders. No later source-labelled position.'),
 light:role('British light infantry formation','british','LI','Map 8 labels a tactical formation, not a formal regiment.')
};
// Distinguish a source/fixture formation key from the existing live registry ID.
// A formal candidate cannot silently inherit a legacy composite record.
const registry={
 washington:{legacy:'unit_washington_cavalry',note:'Legacy composite/organization ambiguity; do not migrate silently.'},
 third_dragoons:{legacy:null,note:'Formal historical organization candidate; existing legacy Washington record needs reconciliation.'},
 howard:{legacy:'unit_howard_continentals',note:'Mixed field command, not canonical regiment.'},
 pickens:{legacy:'unit_pickens_militia',note:'Composite volunteer command.'},
 morgan:{legacy:'unit_morgan_detachment',note:'Dated field command.'},
 tarleton:{legacy:'unit_tarleton_force',note:'Dated field command.'},
 skirmish:{legacy:'unit_twiggs_skirmishers',note:'Legacy role/commander attribution unresolved.'},
 seventh:{legacy:'unit_7th_regiment',note:'Existing named historical organization.'},
 seventyfirst:{legacy:'unit_71st_highlanders',note:'Existing historical organization; battalion qualified.'},
 legion:{legacy:'unit_british_legion',note:'Existing organization; distinct formation elements not new regiments.'},
 seventeenth:{legacy:null,note:'Moncure source-labelled historical unit candidate; no verified registry ID.'}
};
const parent={legion_a:'legion',legion_b:'legion',legion_i:'legion',third_dragoons:'washington'};
const frame=(fig,pdf,page,title,placement)=>({fig,pdf,page,title,placement});
const frames=[
frame(8,56,49,'Initial dispositions',{washington:[.531,.157],howard:[.288,.455],pickens:[.281,.524],skirmish:[.299,.572],legion_a:[.115,.687],seventh:[.186,.686],legion_i:[.379,.685],light:[.446,.685],seventeenth:[.512,.684],legion_b:[.386,.804],seventyfirst:[.439,.871]}),
frame(9,60,53,'British advance',{washington:[.517,.164],howard:[.280,.466],pickens:[.275,.530],skirmish:[.281,.569]}),
frame(10,61,54,'Skirmish line withdraws',{washington:[.529,.163],howard:[.274,.460],pickens:[.285,.522]}),
frame(11,62,55,'British attack and militia withdrawal',{washington:[.524,.170],howard:[.271,.467]}),
frame(12,64,57,'Continental withdrawal and British attack',{washington:[.529,.340],howard:[.342,.333],pickens:[.490,.265]}),
frame(13,66,59,'Continentals’ counterattack',{washington:[.525,.340],pickens:[.490,.267]}),
frame(14,68,61,'Envelopment and destruction',{})
];
function placementStatus(id,frame) {
 if(frame.placement[id]) return 'Source-labelled formation';
 if(id==='third_dragoons'&&frame.placement.washington)return 'Within command · own position unplaced';
 if(id==='legion'&&frame.placement.legion_a)return 'Source-labelled elements · no single combined position';
 return 'No labelled position in this frame';
}
function sourceToSchematic([x,y]){return [12+(x-.10)/.45*75,8+(y-.12)/.77*79]}

return {report, moncure, units, registry, parent, frames, placementStatus, sourceToSchematic};
})();
const __m_source_scene=(()=>{
// Source-relative symbol and directional annotation readings independently checked against Moncure maps 8–14.
// Anonymous symbols are state-local only. Dashed marks are former positions, not current placements.
const {frames, units, sourceToSchematic}=__m_unit_first_data;
const a=(british=[],patriot=[],former=[],arrows=[])=>({british,patriot,former,arrows});
const geometry=[
a([[166,629]],[],[],[[243,676,193,661],[345,892,274,819]]),
a([[63,558],[105,558],[160,558],[218,558],[257,558],[295,558],[136,694],[180,742]],[],[],[[74,617,73,576],[112,613,111,576],[167,622,163,579],[227,619,214,578],[264,615,253,581],[303,613,281,578],[211,712,156,681],[250,789,204,747]]),
a([[77,540],[110,541],[155,544],[200,545],[231,546],[261,546],[89,626],[133,678]],[],[],[[90,514,90,493,'patriot'],[115,515,115,493,'patriot'],[145,517,145,495,'patriot'],[173,519,173,494,'patriot'],[199,519,199,497,'patriot'],[224,519,224,497,'patriot'],[248,520,248,500,'patriot'],[77,581,77,557],[109,584,109,558],[153,585,153,558],[199,586,199,557],[231,586,231,559],[267,588,265,560],[204,746,150,699]]),
a([[74,509],[106,513],[150,519],[195,525],[227,529],[259,548],[82,620],[125,674]],[],[],[[69,548,71,524],[104,550,104,526],[149,557,149,533],[193,564,192,538],[223,568,221,540],[250,533,244,443]]),
a([[47,372],[92,312],[119,325],[167,345],[216,360],[253,371]],[[155,290],[202,303],[248,320]],[[80,503],[122,508],[160,514],[204,520],[243,526],[86,626],[129,678]],[[31,583,32,400],[77,594,99,336],[100,474,116,363],[130,492,143,380],[164,497,172,403],[207,497,207,406],[235,501,239,410]]),
a([[48,374],[109,316],[136,342],[172,354],[213,367],[247,377]],[[156,290],[205,307],[251,328]],[],[[148,301,145,324,'patriot'],[197,322,187,339,'patriot'],[249,335,239,357,'patriot']]),
a([[110,416],[132,386],[169,386],[199,404],[182,436],[215,793]],[[117,360],[176,360],[225,392]],[],[]) // Complex curved arrow remains source-only; uncertain path omitted.
];
const sceneTransform=(x,y)=>sourceToSchematic([x/590,y/917]);
function sourceScene(i){
 const f=frames[i],g=geometry[i];
 return {
  ...f, named:Object.entries(f.placement).map(([id,xy])=>({id,side:units[id].side,kind:units[id].kind,point:sourceToSchematic(xy)})),
  anonymous:['british','patriot'].flatMap(side=>g[side].map((p,j)=>({id:`anonymous-${i}-${side}-${j}`,side,point:sceneTransform(...p),sourceState:i}))),
  former:g.former.map((p,j)=>({id:`former-${i}-${j}`,point:sceneTransform(...p),side:'british'})),
  arrows:g.arrows.map(([x,y,x2,y2,side='british'],id)=>({id,from:sceneTransform(x,y),to:sceneTransform(x2,y2),side}))
 }
}

return {geometry, sceneTransform, sourceScene};
})();
const __m_cowpens_roster_evidence=(()=>{
// Live linked records independently enumerated by factchecker; these are source-linked leads,
// not uniformly verified battle participants, and imply no personal geographic position.
const b='Live Babits (1998) citation; direct text not yet reviewed in this audit';
const m='Morgan’s January 19, 1781 report (transcription)';
const o='Moncure (1996), p.52/PDF93';
const p='Moncure (1996), p.76/PDF83';
const links={
 M:'https://www.robertaford.com/morgans-report',O:'https://www.npshistory.com/publications/cowp/moncure.pdf#page=93',P:'https://www.npshistory.com/publications/cowp/moncure.pdf#page=83'
};
const make=(n,name,aff,legacy,status,note,source,link='')=>({id:'ind_'+n,name,aff,legacy,status,note,source,link});
const evidence=[
make('031','Daniel Morgan','Continental Army','unit_morgan_detachment','Documented commander','Overall detached corps commander; no independent labelled position.',m,links.M),
make('032','John Eager Howard','Continental Army','unit_howard_continentals','Documented commander','Light infantry command; formation association, not individual placement.',m,links.M),
make('033','William Washington','Continental Army','unit_washington_cavalry','Documented commander','3rd Dragoons commander, composite cavalry command.',m,links.M),
make('034','Andrew Pickens','Patriot Militia','unit_pickens_militia','Documented commander','NC/SC/GA volunteer command.',m,links.M),
make('035','Robert Twiggs','Patriot Militia','unit_twiggs_skirmishers','Identity HOLD','Identity unresolved; no confirmed pension.',b),
make('036','Banastre Tarleton','British Regular','unit_tarleton_force','Documented commander','Overall British detached corps commander; no independently labelled position.',m,links.M),
make('037','Archibald McArthur','British Regular','unit_71st_highlanders','Attributed; review pending','71st field command attribution; individual position not established.',b+'; '+p,links.P),
make('038','Elijah Clarke','Patriot Militia','unit_pickens_militia','Not present · related registry record','New Georgia Encyclopedia identifies Clarke as recovering from wounds and absent from Cowpens. Existing database linkage is retained for transparency only; excluded from participant claims.','New Georgia Encyclopedia, Elijah Clarke','https://www.georgiaencyclopedia.org/articles/history-archaeology/elijah-clarke-1742-1799/'),
make('054','Joseph Hayes','Patriot Militia','unit_hayes_sc','Formal identity HOLD','Battalion commander attribution; formal unit identity pending.',b+' pp.73–76'),
make('055','Joseph McDowell','Patriot Militia','unit_mcdowell_nc','Identity HOLD','Charles vs. Joseph McDowell; source report names surname only.',m+'; '+o,links.O),
make('056','Thomas Brandon','Patriot Militia','unit_brandon_sc','Unit identity HOLD','SC militia commander; Fair Forest vs. Little River discrepancy.',m+'; '+b+' pp.75–77',links.M),
make('057','Samuel Hammond','Patriot Militia','unit_hayes_sc','Correction pending','Firsthand pension supports McCall SC State Troops rifle detachment, not Hayes.', 'Moncure pension transcription PDF101','https://www.npshistory.com/publications/cowp/moncure.pdf#page=101'),
make('058','John Thomas Jr.','Patriot Militia','unit_hayes_sc','Registry correction pending','Spartan Regiment colonel attribution; DOB/affiliation discrepancy pending.',m+'; '+b+' pp.73–76',links.M),
make('059','Benjamin Roebuck','Patriot Militia','unit_hayes_sc','Membership HOLD','Spartan command attribution, exact membership pending.',b+' p.76'),
make('060','Francis Triplett','Patriot Militia','unit_triplett_va','Commander attribution; registry identity HOLD','Source names a Virginia militia commander; the live individual ID has a possible church-record identity collision. No independent labelled formation or resolved identity merge.',m,links.M),
make('061','Thomas Inman','British Regular','unit_7th_regiment','Identity HOLD','Commander conflict; no IND_UNIT association.',b+' p.85'),
make('062','Thomas Young','Patriot Militia','unit_washington_cavalry','Reported temporary attachment','Major Benjamin Jolly SC mounted militia; attached to Washington, not regular 3rd Dragoons.','NPS biography and pension','https://www.nps.gov/articles/000/thomas-young.htm'),
make('063','Richard Anderson','Patriot Militia','unit_brandon_sc','Identity / unit HOLD','Likely Maryland captain vs. existing Brandon attribution; do not merge.',b+' p.76','https://assets.booklocker.com/pdfs/1965s.pdf#page=7'),
make('064','William Cunningham (Patriot)','Patriot Militia','unit_mcdowell_nc','Identity HOLD','John Cunningham discrepancy; no IND_UNIT association.',o,links.O),
make('070','Henry Connelly','Patriot Militia','unit_mcdowell_nc','Unit / position HOLD','Claimed NC Continentals; no dated IND_UNIT association.',b+' p.248 n.27'),
make('071','Joseph McJunkin','Patriot Militia','unit_pickens_militia','Reported service association','Exact membership and phase placement held; retrospective date discrepancy.',b+' nn.71/87; published memoir p.36','https://revwarapps.org/s18118.pdf#page=3'),
make('072','Dennis Feaster','Patriot Militia',null,'Pension lead pending','Absent from BATTLE_PARTICIPANTS/IND_UNIT. Presence unverified.',b+' ch.9; M804 roll 1833'),
make('073','Samuel Hand','Patriot Militia',null,'Self-reported presence','Pension mentions Brandon affiliation; precise battle formation unknown. No BP/IU link.','Pension W10, PDF2','https://revwarapps.org/w10.pdf#page=2'),
make('074','William Young','Patriot Militia',null,'Pension lead pending','Absent from BATTLE_PARTICIPANTS/IND_UNIT. Presence unverified.',b+' ch.5 n.36; roll 2666'),
make('075','Richard Crabtree','Patriot Militia',null,'Self-reported presence','Pension says Capt. Joseph McDowell horsemen; exact formation not established. No BP/IU link.','Pension W8642, PDF2','https://revwarapps.org/w8642.pdf#page=2'),
make('076','Drury Ham','Virginia militia (self-report; prior NC assignment disputed)',null,'Self-reported presence','Pension W27678, sworn October 28, 1833 in Kentucky, reports fighting at Cowpens with Virginia volunteers under Captain Alexander Hanley and Major Campbell. No BP/IU entry or exact formation placement.','Pension W27678, PDF1','https://revwarapps.org/w27678.pdf#page=1'),
make('077','William Lilly','Virginia militia (self-report; credibility HOLD)',null,'Rejected pension · attributed lead','Derivative transcript of rejected pension R6343 records an October 19, 1833 claim of service at Cowpens under Handley/Hanley and Major Campbell. Age contradicted by Alexander Donley (p. 13); original PDF not available in this audit. Not independently verified presence, unit or exact position. No BP/IU entry.','Pension R6343, derivative transcript (Will Graves); original image pending','https://www.werelate.org/wiki/Person%3AWilliam_Lilly_%2824%29'),
make('078','Samuel Sexton','Patriot Militia','unit_brandon_sc','Identity / unit HOLD','Captain attribution, exact regiment/identity pending.',b+' nn.42/77; roll 994'),
make('079','James Irby','Patriot Militia','unit_brandon_sc','Identity / unit HOLD','Captain attribution, exact regiment/identity pending.',b+' nn.42/77'),
make('080','James Ewing','Patriot Militia','unit_brandon_sc','Identity / unit HOLD','Captain attribution, exact regiment/identity pending.',b+' nn.42/77')
];
const evidenceBy=Object.fromEntries(evidence.map(x=>[x.id,x]));

return {evidence, evidenceBy};
})();
const __m_unit_all_roster=(()=>{
// Unit-linked roster UI is not a set of individual battlefield coordinates.
// One canonical display grouping for every named person, while source records retain all affiliations.
const {units, frames, sourceToSchematic}=__m_unit_first_data;
const {evidence}=__m_cowpens_roster_evidence;
const linked=[
 {id:'ind_033',unit:'washington',relation:'Command'},
 {id:'ind_062',unit:'washington',relation:'Temporary attachment reported'},
 {id:'ind_032',unit:'howard',relation:'Command'},
 {id:'ind_034',unit:'pickens',relation:'Command'},
 {id:'ind_071',unit:null,relation:'Reported Pickens association; exact membership held'}
];
const namedRoster=evidence.map(e=>linked.find(p=>p.id===e.id)??{id:e.id,unit:null,relation:e.status});
function rosterProjection(phase){
 const f=frames[phase],groups={},unplaced=[];
 for(const p of namedRoster){if(p.unit&&f.placement[p.unit]) (groups[p.unit]??=[]).push(p);else unplaced.push({...p,reason:p.unit?'Formation unlabelled in this source state':'Formation membership/placement held'})}
 return {groups,unplaced};
}
const intersects=(a,b,gap=4)=>a.x<b.x+b.w+gap&&a.x+a.w+gap>b.x&&a.y<b.y+b.h+gap&&a.y+a.h+gap>b.y;
function layoutCards(phase,width,height,sizes,iconWidth=50,iconHeight=22,extraObstacles=[]){
 const anchors=Object.fromEntries(Object.entries(frames[phase].placement).map(([id,pt])=>[id,sourceToSchematic(pt).map((v,i)=>v*(i?height:width)/100)]));
 const occupied=[...Object.values(anchors).map(([x,y])=>({x:x-iconWidth/2,y:y-iconHeight/2,w:iconWidth,h:iconHeight})),...extraObstacles],placed={},docked=[];
 for(const [id,{w,h}] of Object.entries(sizes)){
   if(!anchors[id]){docked.push(id);continue} const [x,y]=anchors[id],gap=10;
   const options=[
    {x:x+iconWidth/2+gap,y:y-h/2},{x:x-iconWidth/2-gap-w,y:y-h/2},
    {x:x-w/2,y:y-iconHeight/2-gap-h},{x:x-w/2,y:y+iconHeight/2+gap},
    {x:x-iconWidth/2-gap-w,y:y-h-gap},{x:x+iconWidth/2+gap,y:y+gap},
    {x:x+iconWidth/2+gap,y:y-h-gap},{x:x-iconWidth/2-gap-w,y:y+gap}
   ].map(q=>({...q,w,h})).sort((a,b)=>dist(a)-dist(b));
   function dist(q){return Math.hypot(q.x+w/2-x,q.y+h/2-y)}
   const box=options.find(b=>b.x>=3&&b.y>=3&&b.x+b.w<=width-3&&b.y+b.h<=height-3&&!occupied.some(a=>intersects(a,b)));
   if(box){placed[id]={...box,anchor:[x,y]};occupied.push(box)}else docked.push(id)
 }
 return {placed,docked,occupied};
}

return {namedRoster, rosterProjection, layoutCards};
})();
const __m_tabletop_hierarchy=(()=>{
// Independently reviewed Babits user-authorized scan. Overlay only; no live registry changes.
const {rosterProjection}=__m_unit_all_roster;
const {frames}=__m_unit_first_data;
const babits='https://iucat.iu.edu/iun/4615366';
const hierarchy=[
 {id:'spartanburg_thomas',name:'Spartanburg — Thomas battalion',people:['ind_058'],citation:'Babits, pp.38–40 (PDF60–62); Map 8, p.74 (continuation PDF26)'},
 {id:'spartanburg_roebuck',name:'Spartanburg — Roebuck battalion',people:['ind_059'],citation:'Babits, pp.38–40 (PDF60–62); Map 8, p.74 (continuation PDF26)'},
 {id:'little_river',name:'Little River Regiment',people:['ind_054','ind_078','ind_080'],citation:'Babits, pp.38–40 (PDF60–62)'},
 {id:'fair_forest',name:'Fair Forest Regiment',people:['ind_056'],citation:'Babits, p.40 nn.80–85 (PDF62)'},
 {id:'brigade_staff',name:'Brigade staff',people:['ind_071'],citation:'Babits, p.40 nn.80–85 (PDF62)'}
];
const overrides={
 ind_058:{status:'Source-attributed commander',note:'Babits identifies John Thomas Jr., Spartanburg Regiment; existing DOB/affiliation correction pending.',source:'Babits pp.38–40 (PDF60–62)'},
 ind_059:{status:'Source-attributed command',note:'Babits identifies Benjamin Roebuck, Spartanburg second-in-command; Map 8 depicts Roebuck and Thomas as distinct formation labels. This is roster grouping, not independent current placement.',source:'Babits pp.38–40 (PDF60–62)'},
 ind_054:{status:'Source-attributed command',note:'Babits names Joseph Hayes, Little River Regiment; no independent location inferred.',source:'Babits pp.38–40 (PDF60–62)'},
 ind_078:{status:'Source-attributed company',note:'Babits assigns Samuel Sexton’s company to Hayes’s Battalion, not Brandon; prior registry record retained pending correction.',source:'Babits pp.31–32,38–40 (PDF53–54,60–62)'},
 ind_080:{status:'Source-attributed company',note:'Babits names James Ewing under Hayes, not Brandon; prior registry record retained pending correction.',source:'Babits pp.38–40 (PDF60–62)'},
 ind_056:{status:'Source-attributed command',note:'Babits names Thomas Brandon, Fair Forest Regiment, not Little River. No independent location inferred.',source:'Babits pp.38–40 (PDF60–62)'},
 ind_071:{status:'Source-attributed service association',note:'Babits names Joseph McJunkin as brigade major in discussion of Fair Forest; retrospective pension date discrepancy remains.',source:'Babits p.40 nn.80–85 (PDF62)'},
 ind_079:{status:'Identity HOLD',note:'Babits uses conflicting given names James/John Irby; endnote 79 p.173 cites John Irby pension (January 22, 1833, M804 roll 1394). ind_079 remains unassigned pending original-image identity reconciliation.',source:'Babits pp.32,39 (PDF54,61)'},
 ind_055:{status:'Source-attributed; command conflict',note:'Babits identifies Joseph McDowell of Quaker Meadows as overall NC militia commander, with Majors Charles McDowell and David McKissick coordinating companies; Moncure alternative remains conflict.',source:'Babits pp.34–35 (PDF56–57)'},
 ind_057:{status:'Source-attributed; registry correction',note:'Babits identifies Samuel Hammond with SC State Troops riflemen skirmisher left wing, not Hayes. No independent placement asserted.',source:'Babits p.28 (PDF50)'},
 ind_070:{status:'Source-attributed; registry correction',note:'Babits identifies Henry Connelly as commander of small NC State Troops, not militia or Continental organization.',source:'Babits p.28 (PDF50)',primarySources:[{label:'Henry Connelly pension W8188, PDF p.2 (self-reported; no exact position)',url:'https://revwarapps.org/w8188.pdf#page=2'}]},
 ind_063:{status:'Identity HOLD',note:'Babits identifies Captain Richard Anderson of 1st Maryland Company under Howard, but existing ind_063 Brandon association may identify a distinct person; do not merge with Robert Anderson.',source:'Babits pp.27,40 (PDF49,62)'},
 ind_064:{status:'Identity HOLD',note:'Georgia Major Cunningham given name disputed; no confirmed William Cunningham identity or placement.',source:'Babits p.40 (PDF62)'},
 ind_062:{status:'Reported temporary attachment',note:'Thomas Young was Jolly’s SC mounted militia temporarily attached to Washington; not regular 3rd Dragoons. Babits describes composite cavalry including 1st/3rd CLD remnants and state horse and volunteers.',source:'Babits pp.41–42 (PDF63–64); NPS biography and pension'}
};
function tabletopProjection(phase){
 const p=rosterProjection(phase);
 if(frames[phase].placement.pickens){
  for(const group of hierarchy) for(const id of group.people){
   const pos=p.unplaced.findIndex(r=>r.id===id);
   if(pos>=0){const [record]=p.unplaced.splice(pos,1);(p.groups.pickens??=[]).push({...record,unit:'pickens',relation:group.name+'; source-attributed roster association',subgroup:group.id})}
  }
 }
 return p;
}

return {babits, hierarchy, overrides, tabletopProjection};
})();
const __m_british_roster_overlay=(()=>{
// Five source-reviewed private candidate records. No live registry merge/ID or personal coordinate.
// NPS Cowpens Audio Tour Stop 9 independently checked; source-linked roster associations only.
// Existing ind_037 is enriched, not duplicated. Original 30 records are preserved unchanged.
const {evidence, evidenceBy}=__m_cowpens_roster_evidence;
const {tabletopProjection}=__m_tabletop_hierarchy;
const {frames}=__m_unit_first_data;
const nps='https://www.nps.gov/places/tarleton-s-british-army.htm';
const tarleton='https://www.banastretarleton.org/campaigns/campaigns4.html';
const mackenzie='https://www.losthistory.net/bansite/src/strictures2.html';
const chesney='https://irma.nps.gov/DataStore/FileSource/Get/2188493?filename=Graves2002_CanadianSources.pdf#page=91';
const make=(id,name,association,registryGroup,note,source,formation=null,primarySources=[])=>({id,name,aff:'British / Loyalist force',legacy:null,registryGroup,status:'Source-attributed candidate; not live registry',note,source:source+'; NPS Cowpens Audio Tour Stop 9',link:nps,association,formation,primarySources,privateCandidate:true});
const proposedEvidence=[
 make('pilot_cowpens_newmarsh','Major Timothy Newmarsh','7th Foot contingent','unit_7th_regiment','Named commander of the 7th Foot element. Source-labelled formation association only, not personal location or entire regiment.','Mackenzie, Strictures (1787), p.97','seventh',[{label:'Mackenzie, Strictures (1787), p.97',url:mackenzie}]),
 make('pilot_cowpens_rousselet','Captain Rousselet (given name disputed)','British Legion infantry','british_legion_infantry','NPS attributes Captain George Rousselet to Legion infantry; other company records identify John Rousselet. Overall command not independently established. This documentary association is not a personal location or resolved identity.','NPS names George Rousselet; given name and command are disputed. Tarleton describes Legion infantry but is not cited as naming Rousselet.','legion_i',[{label:'Tarleton, Campaigns (1787), pp.214–218 — unit context only',url:tarleton}]),
 make('pilot_cowpens_nettles','Lieutenant Henry Nettles','17th Light Dragoons detachment','british_17th_detachment','Named commander of the 17th mounted detachment assigned to the Legion; parent regiment not a complete present formation.','Mackenzie, Strictures (1787), note 19','seventeenth',[{label:'Mackenzie, Strictures (1787), note 19',url:mackenzie}]),
 make('pilot_cowpens_ogilvie','Captain David Ogilvie','Part of British Legion cavalry','british_legion_cavalry_held','Commanded part of the Legion cavalry. Moncure source blocks A and B cannot be assigned to him individually; reserve only.','Tarleton, Campaigns (1787), pp.215–218',null,[{label:'Tarleton, Campaigns (1787), pp.215–218',url:tarleton}]),
 make('pilot_cowpens_chesney','Alexander Chesney','Local Loyalist guides/scouts','british_local_guides','NPS credits Chesney and local Loyalists as scouts and guides; no specific current source-labelled formation or personal position. Reserve only.','Chesney, Journal, pp.20–22; NPS historical interpretation',null,[{label:'Chesney, Journal, pp.20–22 (transcription)',url:chesney}])
];
const britishOverrides={ind_037:{...evidenceBy.ind_037,status:'Historically attributed command; partial battalion',note:'NPS identifies Major Archibald MacArthur as commander of part of 1st Battalion, 71st, not the full battalion. Existing ind_037 retained; current labelled formation association only. No personal location.',source:'Mackenzie, Strictures (1787), pp.108–109; NPS Cowpens Audio Tour Stop 9',link:nps,primarySources:[{label:'Mackenzie, Strictures (1787), pp.108–109',url:mackenzie}]}};
const allEvidence=[...evidence,...proposedEvidence];
const allEvidenceBy=Object.fromEntries(allEvidence.map(e=>[e.id,e]));
function britishProjection(phase){
 const p=tabletopProjection(phase),f=frames[phase].placement;
 for(const record of proposedEvidence){
  const r={id:record.id,unit:record.formation,relation:record.association+' · source-qualified candidate'};
  if(record.formation&&f[record.formation])(p.groups[record.formation]??=[]).push(r);else p.unplaced.push({...r,reason:'No current source-labelled formation association'});
 }
 if(f.seventyfirst){const i=p.unplaced.findIndex(r=>r.id==='ind_037');if(i>=0){const [r]=p.unplaced.splice(i,1);(p.groups.seventyfirst??=[]).push({...r,unit:'seventyfirst',relation:'Command of part of 1/71st; source-attributed'})}}
 return p;
}

return {nps, proposedEvidence, britishOverrides, allEvidence, allEvidenceBy, britishProjection};
})();
const __m_board_model=(()=>{
const {frames}=__m_unit_first_data;
const {britishProjection:tabletopProjection, allEvidence}=__m_british_roster_overlay;
// One permanent source/roster identity per record. Reserve slot IDs stay constant; the actual
// interactive token moves into a current source-supported formation only if explicitly linked.
const rosterIds=allEvidence.map(p=>p.id);
const namedIds=[...new Set(frames.flatMap(f=>Object.keys(f.placement)))];
function boardState(phase){
 const p=tabletopProjection(phase),active=new Set(Object.keys(frames[phase].placement));
 const linked=new Map(Object.entries(p.groups).flatMap(([unit,records])=>records.map(r=>[r.id,{unit,subgroup:r.subgroup??null}])));
 const slots=rosterIds.map(id=>({id,destination:linked.get(id)?.unit??'reserve',subgroup:linked.get(id)?.subgroup??null,slot:'reserve-'+id}));
 return {slots,active:[...active],inactive:namedIds.filter(id=>!active.has(id)),projection:p};
}

return {rosterIds, namedIds, boardState};
})();
const __m_formation_continuity=(()=>{
// Persistent documentary identities and phase observations are separate.
// Every location below is a printed source diagram label, not historic geospatial evidence.
const {sourceScene}=__m_source_scene;
const {units, frames, moncure}=__m_unit_first_data;
const {namedIds}=__m_board_model;
const report='https://teachingamericanhistory.org/library/document/letter-to-nathanael-greene/';
const tarleton='https://www.losthistory.net/bansite/campaigns/campaigns4.html';
const reportRef={label:'Morgan to Greene, 19 January 1781',url:report};
const tarletonRef={label:'Tarleton, History of the Campaigns (1787), pp. 215–218',url:tarleton};
const loc=(p,page,label)=>({label:'Moncure, p. '+p+' · '+label,url:moncure+'#page='+page});
const infantry=new Set(['seventh','legion_i','light','seventyfirst']);
const persistentFormationIds=Object.freeze([...namedIds]);

function formationRecord(id,phase){
 if(!persistentFormationIds.includes(id)||!Number.isInteger(phase)||phase<0||phase>=frames.length)return null;
 const scene=sourceScene(phase),current=scene.named.find(n=>n.id===id);
 let last=null;
 for(let i=0;i<=phase;i++){const s=sourceScene(i),n=s.named.find(x=>x.id===id);if(n)last={...n,lastPhase:i,lastFig:s.fig,pdf:s.pdf}}
 let status=current?'current':last?'earlier':'not-depicted',label=current?'Shown':'Location unknown',detail=current?'This publication labels the formation in this source state; no historical geographic position is asserted.':last?'This formation has no named location in the present diagram. Earlier source geometry is not a current position or evidence of departure.':'This formation has not yet received a label in this source sequence; this does not establish absence.';
 let evidence=[];
 if(!current&&id==='skirmish'&&phase>=2){status='role-ended';label='Withdrawn role';detail='The forward riflemen withdrew to supporting militia in the published sequence. The diagram no longer labels a separate position for this temporary role, which was not a regiment; individual locations and outcomes are not established.';evidence=[reportRef,loc(52,59,'Withdrawal of forward riflemen')]}
 if(!current&&id==='pickens'&&phase===3){detail='Morgan reports the militia withdrawal. This phase does not give Pickens a named position; do not transfer his identity to anonymous symbols.';evidence=[reportRef]}
 if(!current&&id==='howard'&&phase===5){detail='Howard’s re-formation and counterattack are documented, but this map does not label his command. Anonymous graphics cannot supply a verified named location.';evidence=[reportRef,loc('58–60',65,'Continental counterattack')]}
 if(!current&&id==='seventyfirst'&&phase===4){detail='Moncure’s narrative places the 71st battalion in the engagement, but the diagram does not establish a named formation position.';evidence=[loc(56,63,'71st battalion participation'),reportRef]}
 if(!current&&phase===6&&units[id].side==='british'){
  if(id==='seventyfirst'){detail='Accounts report surrender of battalion elements; the reported recipient and exact location are disputed. No unit-wide or individual outcome is inferred.';evidence=[loc(62,69,'British surrender'),loc(127,131,'Howard retrospective'),loc('125–126',129,'Pickens 1811 letter')]}
  else if(id==='seventeenth'){detail='Roderick Mackenzie reports a detachment of the 17th Light Dragoons in the late mounted action. The detachment identity, exact location and overall unit outcome are not established.';evidence=[loc(153,157,'Mackenzie, Letter X'),tarletonRef]}
  else{detail=(infantry.has(id)?'British infantry surrender or dispersal is described collectively.':'Some British cavalry dispersed or escaped in the accounts.')+' No exact outcome for this source-labelled element or individual is established.';evidence=[reportRef,tarletonRef]}
 }
 return {id,side:units[id].side,kind:units[id].kind,status,label,detail,sourceFig:scene.fig,current:current??null,last,showPrior:status==='earlier',evidence};
}
function formationContinuity(phase){return persistentFormationIds.map(id=>formationRecord(id,phase))}
function formationSummary(phase){
 const rows=formationContinuity(phase);return {total:rows.length,current:rows.filter(r=>r.status==='current').length,earlier:rows.filter(r=>r.status==='earlier').length,roleEnded:rows.filter(r=>r.status==='role-ended').length,notDepicted:rows.filter(r=>r.status==='not-depicted').length};
}
// Source observations dissolve, never interpolate as a geographic route.
// Distinct anonymous marks remain state-local even between adjacent maps.
function transitionPlan(previous,next,interrupted=false){
 if(previous==null||previous===next)return {kind:'none',duration:0,observations:[]};
 // A fresh source change may dissolve against exactly one settled previous diagram.
 // If a person selects another phase mid-fade, settle immediately; never stack snapshots.
 const mode=interrupted?'settle':'dissolve';
 const observations=persistentFormationIds.map(id=>{const from=formationRecord(id,previous),to=formationRecord(id,next);return {id,from:from.status,to:to.status,mode,path:null}});
 return {kind:interrupted?'source-settle':'source-dissolve',duration:interrupted?0:1050,observations};
}

return {persistentFormationIds, formationRecord, formationContinuity, formationSummary, transitionPlan};
})();
const __m_commander_map=(()=>{
// Battlefield command labels: layout anchors in the printed source diagram, never personal coordinates.
const commandSources={
 morgan:{label:'John Eager Howard’s recollection, Moncure, Appendix C, pp. 127–128',url:'https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=131'},
 tarleton:{label:'Daniel Morgan to Nathanael Greene, 19 January 1781',url:'https://teachingamericanhistory.org/library/document/letter-to-nathanael-greene/'}
};
const profiles=[
 {id:'ind_031',name:'Morgan',full:'Daniel Morgan',side:'patriot',portrait:'morgan_peale.png'},
 {id:'ind_036',name:'Tarleton',full:'Banastre Tarleton',side:'british',portrait:'tarleton_smith.jpg'}
];
function commandLabel(phase,scene,id){
 const profile=profiles.find(p=>p.id===id);if(!profile)return null;
 let anchor=null,confidence='Individual position unknown',caption='Location unknown',detail='The commander is documented at Cowpens. The label identifies his side, not his actual location in this phase.',source=commandSources[id==='ind_031'?'morgan':'tarleton'];
 if(id==='ind_031'&&phase<=2){anchor=scene.named.find(m=>m.id==='pickens');if(anchor){confidence='Approximate · retrospective';caption='Militia assoc. · approx.';detail='Howard later recalled Morgan was principally with the militia. The label is associated with the militia depiction, not a specific spot or movement during this phase.'}}
 if(id==='ind_031'&&phase===4){anchor=scene.named.find(m=>m.id==='howard');if(anchor){confidence='Approximate · retrospective';caption='Howard encounter · approx.';detail='Howard recalled an encounter with Morgan during the withdrawal and re-formation. The label is associated with Howard’s depicted formation, not the exact meeting place or a route.'}}
 if(id==='ind_036'&&phase===0){const rear=scene.named.filter(m=>m.side==='british'&&m.point[1]>70);anchor=rear.length?{point:rear.reduce((p,m)=>[p[0]+m.point[0]/rear.length,p[1]+m.point[1]/rear.length],[0,0])}:null;if(anchor){confidence='Approximate · contemporary report';caption='Rear cavalry assoc. · approx.';detail='Morgan’s 19 January report places Tarleton with his cavalry behind the British line in the opening disposition. The label is associated with the rear cavalry depiction, not a precise personal location or identified squadron.'}}
 // No source-relative anchor when the individual has no attested association; place label in a fixed on-map margin.
 const point=anchor?.point??null;
 return {...profile,mode:anchor?'approximate':'command-only',caption,confidence,detail,source,layoutPoint:point};
}
function commandsForPhase(phase,scene){return profiles.map(({id})=>commandLabel(phase,scene,id))}

return {commandSources, commandLabel, commandsForPhase};
})();
const __m_historical_presentation=(()=>{
// Presentation layer: maps and roster links remain untouched.
const phasePresentation=[
{title:'Opening dispositions',short:'Morgan’s detached force awaits Tarleton’s approach.',detail:'Morgan’s 19 January report identifies Howard’s light infantry, Triplett’s Virginia militia, Washington’s 3rd Dragoons, Pickens’s volunteers from North Carolina, South Carolina and Georgia, and forward parties commanded by McDowell (North Carolina) and Cunningham (Georgia). Babits pp. 81–83, Map 9, reconstructs additional named militia groups.',limit:'Broad disposition: high confidence. Exact composition, visibility, time and personal locations remain uncertain.',pages:'81–83'},
{title:'British advance',short:'Tarleton’s advance reaches the American forward riflemen.',detail:'Morgan’s report identifies McDowell and Cunningham among the forward parties. Babits pp. 82–85, Map 10, compares the British deployment accounts and Hanger’s later commentary.',limit:'Broad advance: high confidence. Timing and order of initial shots, exact positions, and the identities of unlabeled symbols remain uncertain.',pages:'82–85'},
{title:'Forward riflemen withdraw',short:'McDowell and Cunningham’s forward parties fall back to supporting troops.',detail:'Morgan’s 19 January report describes withdrawal of the named parties. Babits pp. 84–87, Map 10, discusses additional groups and describes different withdrawal accounts. The generic forward-riflemen symbol is Moncure’s temporary role, not a formal regiment or a unit specifically attributable to Twiggs.',limit:'Withdrawal: high confidence. Exact component identities, endpoints, personal locations and routes are not established.',pages:'84–87'},
{title:'Militia engagement and withdrawal',short:'Pickens’s militia falls back; mounted action accompanies the withdrawal.',detail:'Morgan and Tarleton describe militia engagement and withdrawal. Babits Maps 11–13 (pp. 90, 91, 96) depict McDowell, Roebuck, Thomas, Hayes, Brandon and Hammond in the militia reconstruction. The labels are retained as Babits’s interpretation, separate from Moncure’s map placement.',limit:'Broad event: high confidence. Volley sequence, unit identity across diagrams, precise timing and location remain uncertain. Mounted accounts differ.',pages:'87–99'},
{title:'Continental withdrawal and re-formation',short:'Howard’s infantry gives ground, then reforms.',detail:'Morgan describes an orderly retirement and re-formation; Howard later recalled Morgan rode to him during the withdrawal and went forward to select a place to reform near Washington’s cavalry (Moncure Appendix C, pp. 127–128). This is an attributed encounter, not a mapped headquarters or route. Tarleton, pp. 215–217, offers a different interpretation of the American withdrawal. Babits pp. 100–116 reconstructs the action. Map 17 (p. 116) labels Wallace, Taylor, Buchanan, Anderson, Mangers, Kirkwood, Dobson, Combs, J. Tate, Gilmore and N.C. militia, among others. These are source labels, not positions transferred to Moncure. Map 16 contrasts intended and executed interpretations, not two consecutive observed positions. Martin’s pension and Kirkwood’s journal offer individual-source associations; neither establishes an exact map position.',limit:'Broad withdrawal and re-formation: high confidence. Exact order, identities, distances, times and positions remain unverified.',pages:'100–116'},
{title:'American counterattack',short:'Howard’s renewed infantry action and Washington’s mounted response reverse the battle.',detail:'Morgan and Tarleton record the reversal; Babits pp. 117–120, Map 18, offers a reconstruction that includes returning Pickens militia. The source diagrams differ and are not synchronized.',limit:'Broad reversal: high confidence. Exact sequence, synchronization, intent and individual locations remain uncertain.',pages:'117–120'},
{title:'British defeat and aftermath',short:'British infantry surrenders or disperses; mounted actions continue.',detail:'Morgan and Tarleton describe the defeat from different perspectives. Babits pp. 121–122 discusses surrender and aftermath; his separate cavalry chapter addresses later mounted episodes.',limit:'Broad outcome: high confidence. Exact surrender time, personal locations and individual actions remain uncertain; absence from later depictions is not evidence of departure or death.',pages:'121–122'}
];
const commanders=[{id:'ind_031',name:'Morgan',full:'Daniel Morgan',side:'American',role:'Overall detached corps commander',confidence:'Documented command · high confidence',location:'Exact headquarters and individual location not recorded.'},{id:'ind_036',name:'Tarleton',full:'Banastre Tarleton',side:'British',role:'Overall British detached corps commander',confidence:'Documented command · high confidence',location:'Exact headquarters and individual location not recorded.'}];
const nameFor=(id,units)=>id==='skirmish'?'Forward riflemen (temporary role)':units[id]?.name??id;
const noteFor=(id,units)=>id==='skirmish'?'Moncure’s generic forward-riflemen symbol is a temporary role, not a formal unit or specifically Twiggs’s formation. Morgan’s 19 January report names McDowell and Cunningham; Babits provides additional named-group interpretation. No source-specific unit or person location is inferred.':units[id]?.note??'';
function earlierCount(projection,scene){return projection.markers.filter(m=>m.ghost).length+scene.former.length}
const showEarlierMarker=(isEarlier,visible)=>!isEarlier||visible;
const placementLabel=(state,units)=>state.kind==='current'?'Shown in this depiction · '+nameFor(state.unit,units):state.kind==='last'?'Earlier depiction · '+nameFor(state.unit,units)+' (not current)':'No formation location shown in this depiction';
const phaseCitation={label:'Lawrence E. Babits, A Devil of a Whipping (1998), recovered printed pp. 81–122 / PDF 1–42',url:'https://iucat.iu.edu/iun/4615366'};

const morg={label:'Morgan to Greene, 19 January 1781',url:'https://www.robertaford.com/morgans-report'};
const mon=(page,printed,label)=>({label:'Moncure, Appendix C · p. '+printed+' · '+label,url:'https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page='+page});
const rev=(file,page,label)=>({label,url:'https://revwarapps.org/'+file+'.pdf#page='+page});
const a=(id,role,source)=>({id,role,source});
const commandAssociations={
 morgan:[a('pilot_cowpens_pat-046','Staff association: Major Edward Giles, identified as aide in congressional record; not Hugh Giles',morg),a('pilot_cowpens_pat-047','Staff association: Brookes',morg),a('pilot_cowpens_pat-048','Volunteer association; identity qualified',morg)],
 pickens:[a('pilot_cowpens_pat-030','James Jackson: brigade major, as recalled by Pickens in 1811; reported McArthur’s surrender',mon(129,'125–126','Pickens recollection'))],
 washington:[a('pilot_cowpens_pat-028','Hammond reports McCall’s mounted men attached to Washington; not Cunningham’s Georgia command',mon(100,'96','Hammond account')),a('dec25_everhart','Attributed sergeant, Washington’s regiment; wounded/captured, exact role/phase not fixed',rev('s25068',1,'Everhart pension and Simons certificate')),a('dec25_simons','Attributed officer witness, Washington’s regiment; rank wording differs',rev('s25068',1,'Simons certificate / Washington letter'))],
 howard:[a('dec25_morris','Wounded soldier serving in Morgan’s light infantry; no exact company or phase assignment', {label:'Maryland State Archives S990-5-73, 1791 Pindell certificate',url:'https://msa.maryland.gov/megafile/msa/stagser/s900/s990/000000/000005/000000/000073/pdf/mdsa_s990_5_73.pdf#page=1'}),a('dec25_pindell','Acting surgeon to light infantry; treatment association, not combat placement',{label:'Maryland State Archives S990-5-73, 1791 Pindell certificate',url:'https://msa.maryland.gov/megafile/msa/stagser/s900/s990/000000/000005/000000/000073/pdf/mdsa_s990_5_73.pdf#page=1'})]
};
const commanderGroup={ind_031:'morgan',ind_034:'pickens',ind_033:'washington',ind_032:'howard'};
const howardMorganEncounter=mon(131,'127–128','Howard later recollection of Morgan encounter during withdrawal');

const individualSourceNotes={
 'pilot_cowpens_pat-046':{text:'Congressional journal for 9 March 1781 identifies Major Edward Giles as an aide (Journal of the Continental Congress, vol. 19, pp. 246–247). The transcript supports the aide/volunteer name identification; original page typography not independently reviewed. Do not merge this record with Hugh Giles or assert a particular brevet rank or precise location.',sources:[{label:'Journals of the Continental Congress, vol. 19, 9 March 1781, pp. 246–247 / PDF 258–259 (Library of Congress)',url:'https://tile.loc.gov/storage-services/service/ll/llscd/lljc019/lljc019.pdf#page=259'}]},
 'pilot_cowpens_pat-132':{text:'Benjamin Martin’s R6965 PDF 2 self-reports first sergeant service under Francis Triplett, then Capt. John Combs, whom he reports killed at Cowpens; Capt. Dobson and Lt. Ewen described nearby. No exact location or identity merge. PDF 3 records $77/year veteran pension; the R-prefix does not establish rejected service.',sources:[rev('r6965',2,'Benjamin Martin R6965, PDF 2 – pension declaration'),rev('r6965',3,'Benjamin Martin R6965, PDF 3 – pension reference')]},
 'pilot_cowpens_pat-042':{text:'Benjamin Martin R6965 PDF 2 reports service under Capt. John Combs and that Combs was killed at Cowpens. The testimony is attributed; surname-only earlier record is not automatically merged, and no precise position or death site is known.',sources:[rev('r6965',2,'Benjamin Martin R6965, PDF 2 – attributed Combs account')]},
 'pilot_cowpens_pat-041':{text:'Benjamin Martin R6965 PDF 2 places Capt. Dobson in his recollection of Cowpens. No exact position or unique identity inferred.',sources:[rev('r6965',2,'Benjamin Martin R6965, PDF 2 – attributed Dobson account')]},
 'pilot_cowpens_pat-040':{text:'Kirkwood’s journal entries of January 16–17 describe the march to Cowpens and British defeat. Babits Map 17 p. 116 names Kirkwood; journal establishes battle association, not exact company location or phase track.',sources:[{label:'Robert Kirkwood journal, Jan. 16–17 1781 (American Battlefield Trust transcription)',url:'https://www.battlefields.org/learn/primary-sources/robert-kirkwood-determination-fighting-british-army'}]}
};

return {phasePresentation, commanders, nameFor, noteFor, earlierCount, showEarlierMarker, placementLabel, phaseCitation, commandAssociations, commanderGroup, howardMorganEncounter, individualSourceNotes};
})();
const __m_history_content=(()=>{
// Source-reviewed documentary content. No coordinate assertions.
const historyPhases=[
  {
    "figure": 8,
    "headline": "Initial dispositions",
    "summary": "Morgan’s force waits in successive lines; Tarleton approaches.",
    "short": "Morgan’s force waits in successive lines; Tarleton approaches.",
    "notes": "Accounts establish successive American infantry dispositions and mounted reserve; dawn arrangements differ from previous evening plans. British formations are described in their own account. Babits distinguishes militia and main-line components and reconstructs flank arrangements from recollections. Confidence: High: broad disposition; moderate: Babits reconstructed named arrangement; low: exact personal locations. · Use source-named diagram endpoints only; textual directional claims belong in attributed interpretation, not geometry. Unlabeled symbols remain unassigned; no individual location inferred from roster. Verified visible source labels (including former-position labels, not all current): Washington; Howard; Pickens; Skirmish line; Legion cavalry (two separately depicted symbols); 7th Fusiliers; Legion infantry; Light infantry; 17th Light Dragoons; 71st Highlanders.",
    "conflicts": "Morgan report, Hammond sketches, and Babits reconstruct different flank arrangements; do not combine as if simultaneous. British departure time disputed. · Babits authorized scans front matter–80 and 123–end, gap 81–122. Do not claim direct verification of missing infantry battle chapters. Printed folio vs PDF index distinguished; ranges map to first relevant scan PDF page.",
    "sources": [
      {
        "label": "John Moncure, The Cowpens Staff Ride and Battlefield Tour (1996) · Printed 46–51 · PDF 56 · secondary military-history reconstruction · Map 8 and explanatory text depict initial disposition; note variant placements documented in text.",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=56"
      },
      {
        "label": "Daniel Morgan to Nathanael Greene, January 19, 1781 · Printed report transcription · near-contemporary commander report · Howard and Triplett at rising ground; Washington behind; Pickens commands militia, McDowell and Cunningham advance.",
        "url": "https://www.robertaford.com/morgans-report"
      },
      {
        "label": "Banastre Tarleton, A History of the Campaigns of 1780 and 1781 (1787) · Printed 214–216 · participant retrospective · British light infantry on right, Legion infantry center, 7th on left, 71st reserve rear left.",
        "url": "https://losthistory.net/bansite/campaigns/campaigns4.html"
      },
      {
        "label": "Roderick Mackenzie, Strictures on Lieutenant-Colonel Tarleton’s History (1787) · Printed 96–98 · participant retrospective · Mackenzie portrays formation and arrival differently, naming Newmarsh; departure at two rather than Tarleton’s three.",
        "url": "https://www.losthistory.net/bansite/src/strictures2.html"
      },
      {
        "label": "Lawrence E. Babits, A Devil of a Whipping: The Battle of Cowpens (1998) · Printed 67–76 · PDF 19 · secondary historical reconstruction; authorized scan · Hammond map orientation and differing evening/dawn arrangement; Hayes on road, Roebuck and Thomas west, Brandon east; named forward detachments.",
        "url": "https://iucat.iu.edu/iun/4615366"
      },
      {
        "label": "Lawrence E. Babits, A Devil of a Whipping: The Battle of Cowpens (1998) · Printed 76–79 · PDF 28 · secondary historical reconstruction; authorized scan · Main-line companies, Triplett left of Howard, and Washington mounted reserve behind main line; proposed cavalry order reconstructed.",
        "url": "https://iucat.iu.edu/iun/4615366"
      },
      {
        "label": "U.S. Army War College Historical Section, Historical Statements Concerning the Battle of Kings Mountain and the Battle of the Cowpens, H. Doc. 328 (1928), formation map no. 2, PDF 92. Alternate historical interpretation; not registered to Moncure.",
        "url": "https://www.govinfo.gov/content/pkg/SERIALSET-08894_00_00/pdf/SERIALSET-08894_00_00.pdf#page=92"
      },
      {
        "label": "Landers 1928 report, archived user research copy; separate source context only",
        "url": "https://www.govinfo.gov/content/pkg/SERIALSET-08894_00_00/pdf/SERIALSET-08894_00_00.pdf"
      },
      {
        "label": "Babits, Map 8, Hayes Battalion Movements, printed p.74, PDF p.26, authorized scan. Separate source diagram; not overlaid on Moncure.",
        "url": "https://iucat.iu.edu/iun/4615366"
      }
    ],
    "movementClasses": [
      {
        "kind": "source_named_endpoint",
        "detail": "Washington, Howard, Pickens · Only where the Moncure map labels the component; exact initial company positions not implied."
      },
      {
        "kind": "source_named_endpoint",
        "detail": "7th Fusiliers, British Legion infantry, light infantry, 71st Highlanders, 17th Light Dragoons, Legion cavalry (two separate symbols) · Moncure Map8 explicitly labels these formations; no cross-stage identity without subsequent labels; Tarleton pp215–216 provides independent broad formation descriptions."
      },
      {
        "kind": "textual_direction_only",
        "detail": "Hayes, Roebuck, Thomas, Brandon, Combs, Kirkwood, Dobson · Babits pp74–78; separate source-specific reconstruction, pending cartographic alignment."
      }
    ]
  },
  {
    "figure": 9,
    "headline": "British advance",
    "summary": "British infantry advances toward the American forward detachments.",
    "short": "British infantry advances toward the American forward detachments.",
    "notes": "The accounts agree on an initial British advance and contact with the forward American line. Morgan names McDowell and Cunningham among the advanced troops. Babits reconstructs the forward arrangement and artillery-induced repositioning of Washington’s cavalry. Confidence: High: advance/contact; moderate: named forward detachments; low: exact order of first shots. · Use source-named diagram endpoints only; textual directional claims belong in attributed interpretation, not geometry. Unlabeled symbols remain unassigned; no individual location inferred from roster. Verified visible source labels (including former-position labels, not all current): Washington; Howard; Pickens; Skirmish line.",
    "conflicts": "Participant testimony differs whether artillery or rifle fire opened the action. Babits infantry pp81–122 unavailable. · Babits authorized scans front matter–80 and 123–end, gap 81–122. Do not claim direct verification of missing infantry battle chapters. Printed folio vs PDF index distinguished; ranges map to first relevant scan PDF page.",
    "sources": [
      {
        "label": "John Moncure, The Cowpens Staff Ride and Battlefield Tour (1996) · Printed 52–53 · PDF 60 · secondary military-history reconstruction · Map 9 shows advance; text acknowledges conflicting opening-fire testimony.",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=60"
      },
      {
        "label": "Daniel Morgan to Nathanael Greene, January 19, 1781 · Printed report transcription · near-contemporary commander report · McDowell and Cunningham engage before retiring to regiments.",
        "url": "https://www.robertaford.com/morgans-report"
      },
      {
        "label": "Banastre Tarleton, A History of the Campaigns of 1780 and 1781 (1787) · Printed 215–216 · participant retrospective · British advance and arrangement of regiments.",
        "url": "https://losthistory.net/bansite/campaigns/campaigns4.html"
      },
      {
        "label": "Roderick Mackenzie, Strictures on Lieutenant-Colonel Tarleton’s History (1787) · Printed 97–98 · participant retrospective · Advance before full British formation and reserve arrival; competing explanation.",
        "url": "https://www.losthistory.net/bansite/src/strictures2.html"
      },
      {
        "label": "Lawrence E. Babits, A Devil of a Whipping: The Battle of Cowpens (1998) · Printed 72–76, 78 · PDF 24 · secondary historical reconstruction; authorized scan · Named American skirmish elements; mounted reserve moved after artillery fire; full combat chapter not present.",
        "url": "https://iucat.iu.edu/iun/4615366"
      }
    ],
    "movementClasses": [
      {
        "kind": "textual_direction_only",
        "detail": "McDowell and Cunningham forward elements · Morgan official account plus Babits initial disposition; no anonymous symbol identification."
      },
      {
        "kind": "textual_direction_only",
        "detail": "Washington reserve shift · Babits pp78,125; actual location/phase match needs a separately aligned map."
      }
    ]
  },
  {
    "figure": 10,
    "headline": "Skirmish line withdraws",
    "summary": "Forward American detachments retire toward the militia line.",
    "short": "Forward American detachments retire toward the militia line.",
    "notes": "Morgan describes withdrawal of named forward detachments after initial contact. Babits reconstructs Hayes’s temporary forward movement and separate openings used by McDowell and Hammond, supporting a more complex withdrawal than a single group movement. Confidence: High: withdrawal; moderate: attributed Babits arrangement. · Use source-named diagram endpoints only; textual directional claims belong in attributed interpretation, not geometry. Unlabeled symbols remain unassigned; no individual location inferred from roster. Verified visible source labels (including former-position labels, not all current): Washington; Howard; Pickens; Skirmish line.",
    "conflicts": "Forward groups should not be collapsed into Hayes or McCall as a single unit; no match to anonymous icon proven. · Babits authorized scans front matter–80 and 123–end, gap 81–122. Do not claim direct verification of missing infantry battle chapters. Printed folio vs PDF index distinguished; ranges map to first relevant scan PDF page.",
    "sources": [
      {
        "label": "John Moncure, The Cowpens Staff Ride and Battlefield Tour (1996) · Printed 54 · PDF 61 · secondary military-history reconstruction · Map 10 depicts skirmisher withdrawal.",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=61"
      },
      {
        "label": "Daniel Morgan to Nathanael Greene, January 19, 1781 · Printed report transcription · near-contemporary commander report · McDowell and Cunningham retire to their regiments.",
        "url": "https://www.robertaford.com/morgans-report"
      },
      {
        "label": "Banastre Tarleton, A History of the Campaigns of 1780 and 1781 (1787) · Printed 216 · participant retrospective · British account describes advance dislodging American militia.",
        "url": "https://losthistory.net/bansite/campaigns/campaigns4.html"
      },
      {
        "label": "Lawrence E. Babits, A Devil of a Whipping: The Battle of Cowpens (1998) · Printed 73–76 · PDF 25 · secondary historical reconstruction; authorized scan · Long’s recollection and Babits Map 8 Hayes Battalion Movements p74; McDowell and Hammond passages reconstructed.",
        "url": "https://iucat.iu.edu/iun/4615366"
      }
    ],
    "movementClasses": [
      {
        "kind": "source_named_endpoint",
        "detail": "Hayes battalion · Babits Map 8 p74 only; not automatically Moncure."
      },
      {
        "kind": "textual_direction_only",
        "detail": "McDowell, Hammond/McCall, Cunningham · Separate named forward elements, source-specific directions; no exact endpoint."
      }
    ]
  },
  {
    "figure": 11,
    "headline": "British attack and militia withdrawal",
    "summary": "Pickens’s militia falls back; mounted action accompanies withdrawal.",
    "short": "Pickens’s militia falls back; mounted action accompanies withdrawal.",
    "notes": "Morgan states that Pickens’s militia discharged and fell back as ordered; British attack on American-left riflemen was checked by Washington. Babits distinguishes the British 17th Light Dragoons on one flank and Ogilvie’s Legion dragoons on the other; cavalry chronology only partially coincides with infantry stages. Confidence: High: militia withdrawal and cavalry response; moderate: Babits unit identification; low: precise sequence across both flanks. · Use source-named diagram endpoints only; textual directional claims belong in attributed interpretation, not geometry. Unlabeled symbols remain unassigned; no individual location inferred from roster. Verified visible source labels (including former-position labels, not all current): Washington; Howard; Pickens.",
    "conflicts": "Tarleton identifies British right attacking American left; Mackenzie describes Ogilvie attacking American right. Babits reconciles these as two distinct cavalry encounters, not one merged event. · Babits authorized scans front matter–80 and 123–end, gap 81–122. Do not claim direct verification of missing infantry battle chapters. Printed folio vs PDF index distinguished; ranges map to first relevant scan PDF page.",
    "sources": [
      {
        "label": "John Moncure, The Cowpens Staff Ride and Battlefield Tour (1996) · Printed 55–56 · PDF 62 · secondary military-history reconstruction · Map 11 and explanatory p56 describe withdrawal and mounted clash.",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=62"
      },
      {
        "label": "Daniel Morgan to Nathanael Greene, January 19, 1781 · Printed report transcription · near-contemporary commander report · Militia retires, Washington defeats cavalry attacking riflemen on American left.",
        "url": "https://www.robertaford.com/morgans-report"
      },
      {
        "label": "Banastre Tarleton, A History of the Campaigns of 1780 and 1781 (1787) · Printed 216–217 · participant retrospective · British right cavalry directed against enemy left; reserve infantry called up.",
        "url": "https://losthistory.net/bansite/campaigns/campaigns4.html"
      },
      {
        "label": "Roderick Mackenzie, Strictures on Lieutenant-Colonel Tarleton’s History (1787) · Printed 98–99 · participant retrospective · Ogilvie against American right, reserve timing disputed.",
        "url": "https://www.losthistory.net/bansite/src/strictures2.html"
      },
      {
        "label": "Lawrence E. Babits, A Devil of a Whipping: The Battle of Cowpens (1998) · Printed 77–78 · PDF 29 · secondary historical reconstruction; authorized scan · Main line’s openings and militia withdrawal reconstructed.",
        "url": "https://iucat.iu.edu/iun/4615366"
      },
      {
        "label": "Lawrence E. Babits, A Devil of a Whipping: The Battle of Cowpens (1998) · Printed 124–126 · PDF 2 · secondary historical reconstruction; authorized scan · Later cavalry chapter distinguishes 17th/Nettles from Ogilvie’s Legion and two encounters.",
        "url": "https://iucat.iu.edu/iun/4615366"
      }
    ],
    "movementClasses": [
      {
        "kind": "source_named_endpoint",
        "detail": "Pickens · Use Moncure named position only when present; former footprint is not continuing location."
      },
      {
        "kind": "textual_direction_only",
        "detail": "17th/Nettles, Washington, Ogilvie · Babits pp125–126 separate events; map geometry and stage boundaries remain pending."
      }
    ]
  },
  {
    "figure": 12,
    "headline": "Continental withdrawal and British attack",
    "summary": "Howard’s infantry gives ground and reforms; British infantry advances.",
    "short": "Howard’s infantry gives ground and reforms; British infantry advances.",
    "notes": "Competing commanders describe American withdrawal and British advance. Morgan justifies a short orderly retirement, Tarleton reads the initial movement as giving ground before rapid British pressure, and Mackenzie emphasizes disorder among British troops. Moncure discusses the disputed misunderstood order and the re-formation. Confidence: High: withdrawal and reformation; moderate: general reconstruction; exact distances and order uncertain. · Use source-named diagram endpoints only; textual directional claims belong in attributed interpretation, not geometry. Unlabeled symbols remain unassigned; no individual location inferred from roster. Verified visible source labels (including former-position labels, not all current): Pickens; Howard; Washington.",
    "conflicts": "Morgan 50 paces vs Moncure reconstruction 80–100 yards; timing and disputed order not established. Babits pp81–122 absent; p126 describes overlapping cavalry action, not independent proof of infantry path. · Babits authorized scans front matter–80 and 123–end, gap 81–122. Do not claim direct verification of missing infantry battle chapters. Printed folio vs PDF index distinguished; ranges map to first relevant scan PDF page.",
    "sources": [
      {
        "label": "John Moncure, The Cowpens Staff Ride and Battlefield Tour (1996) · Printed 57–58 · PDF 64 · secondary military-history reconstruction · Map 12 & text describe withdrawal; Howard/Wallace order interpretation.",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=64"
      },
      {
        "label": "Daniel Morgan to Nathanael Greene, January 19, 1781 · Printed report transcription · near-contemporary commander report · Americans retired about fifty paces in order and turned on the advancing British.",
        "url": "https://www.robertaford.com/morgans-report"
      },
      {
        "label": "Banastre Tarleton, A History of the Campaigns of 1780 and 1781 (1787) · Printed 217 · participant retrospective · Infantry movement and American withdrawal; British advance.",
        "url": "https://losthistory.net/bansite/campaigns/campaigns4.html"
      },
      {
        "label": "Roderick Mackenzie, Strictures on Lieutenant-Colonel Tarleton’s History (1787) · Printed 99–100 · participant retrospective · Washington covers rear of retreating American forces; British infantry disordered.",
        "url": "https://www.losthistory.net/bansite/src/strictures2.html"
      },
      {
        "label": "Lawrence E. Babits, A Devil of a Whipping: The Battle of Cowpens (1998) · Printed 126–127 · PDF 4 · secondary historical reconstruction; authorized scan · Second mounted clash with Ogilvie during the Continental withdrawal; Washington responds before counterattack.",
        "url": "https://iucat.iu.edu/iun/4615366"
      }
    ],
    "movementClasses": [
      {
        "kind": "source_named_endpoint",
        "detail": "Howard · Moncure named positions only; interpolate between documented anchors with attribution."
      },
      {
        "kind": "textual_direction_only",
        "detail": "71st / Ogilvie · Babits and Tarleton indicate action relative to American right; no anonymous icon assignment."
      },
      {
        "kind": "conflict/hold",
        "detail": "Wallace, precise individual retreat path · No inspected Babits infantry chapter; competing reconstructions and no individual geometry."
      }
    ]
  },
  {
    "figure": 13,
    "headline": "Continentals’ counterattack",
    "summary": "Howard’s renewed infantry action coincides with Washington’s mounted counterattack.",
    "short": "Howard’s renewed infantry action coincides with Washington’s mounted counterattack.",
    "notes": "Morgan and Tarleton agree the American force turned against the advancing British infantry. Babits’s cavalry chapter separately aligns mounted counteraction very closely to Howard’s infantry counterattack; Pickens’s returning militia also contributed, but synchronization is not an independently timed sequence. Confidence: High: combined counterattack; moderate: reconstructed mounted movement; low: exact order/geometry or intent. · Use source-named diagram endpoints only; textual directional claims belong in attributed interpretation, not geometry. Unlabeled symbols remain unassigned; no individual location inferred from roster. Verified visible source labels (including former-position labels, not all current): Pickens; Washington.",
    "conflicts": "No proof of a pre-planned synchronized double envelopment; source accounts and later maps differ. Babits cavalry Map 19 is a distinct reconstruction. · Babits authorized scans front matter–80 and 123–end, gap 81–122. Do not claim direct verification of missing infantry battle chapters. Printed folio vs PDF index distinguished; ranges map to first relevant scan PDF page.",
    "sources": [
      {
        "label": "John Moncure, The Cowpens Staff Ride and Battlefield Tour (1996) · Printed 59–60 · PDF 66 · secondary military-history reconstruction · Map 13 and text describe Continental counterattack and returning militia.",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=66"
      },
      {
        "label": "Daniel Morgan to Nathanael Greene, January 19, 1781 · Printed report transcription · near-contemporary commander report · Howard counterattacks with bayonets; Washington’s cavalry contributes.",
        "url": "https://www.robertaford.com/morgans-report"
      },
      {
        "label": "Banastre Tarleton, A History of the Campaigns of 1780 and 1781 (1787) · Printed 217 · participant retrospective · American renewed fire and British confusion.",
        "url": "https://losthistory.net/bansite/campaigns/campaigns4.html"
      },
      {
        "label": "Roderick Mackenzie, Strictures on Lieutenant-Colonel Tarleton’s History (1787) · Printed 99–100 · participant retrospective · British advance loses regularity; American return fire and charge.",
        "url": "https://www.losthistory.net/bansite/src/strictures2.html"
      },
      {
        "label": "Lawrence E. Babits, A Devil of a Whipping: The Battle of Cowpens (1998) · Printed 127–128 · PDF 5 · secondary historical reconstruction; authorized scan · Washington’s third charge, Howard’s later recollection and Map 19 Cavalry Movements in the Counterattack.",
        "url": "https://iucat.iu.edu/iun/4615366"
      },
      {
        "label": "Babits, Map 19, Cavalry Movements in the Counterattack, printed p.128, PDF p.6. Separate source diagram; not overlaid on Moncure.",
        "url": "https://iucat.iu.edu/iun/4615366"
      }
    ],
    "movementClasses": [
      {
        "kind": "source_named_endpoint",
        "detail": "Washington and Pickens · Map 13 source labels, where individually present."
      },
      {
        "kind": "source_named_endpoint",
        "detail": "Washington cavalry counterattack · Babits Map 19 p128 only, mapped separately pending alignment."
      },
      {
        "kind": "textual_direction_only",
        "detail": "Howard, 71st, Legion infantry · Babits text and commanders support broad event; no new Moncure anonymous mapping."
      }
    ]
  },
  {
    "figure": 14,
    "headline": "Envelopment and destruction",
    "summary": "British infantry surrenders or disperses; mounted fighting continues.",
    "short": "British infantry surrenders or disperses; mounted fighting continues.",
    "notes": "Accounts concur on British defeat and capture of artillery; mounted actions, retreat, and pursuit extended beyond infantry surrender. Babits records disputed final cavalry clash and famous Washington encounter separately from post-battle pursuit. Confidence: High: broad battle result; moderate: source-attributed mounted actions; low: duel identity or exact location. · Use source-named diagram endpoints only; textual directional claims belong in attributed interpretation, not geometry. Unlabeled symbols remain unassigned; no individual location inferred from roster. Verified visible source labels (including former-position labels, not all current): none.",
    "conflicts": "Tarleton claims success in last charge; Mackenzie disputes this; Howard uncertain whether third officer was Tarleton. No painted scene constitutes exact geolocation; post-battle pursuit not condensed into battlefield phase. · Babits authorized scans front matter–80 and 123–end, gap 81–122. Do not claim direct verification of missing infantry battle chapters. Printed folio vs PDF index distinguished; ranges map to first relevant scan PDF page.",
    "sources": [
      {
        "label": "John Moncure, The Cowpens Staff Ride and Battlefield Tour (1996) · Printed 61–62 · PDF 68 · secondary military-history reconstruction · Map 14 has original title Envelopment and destruction; text addresses conflicting last-charge accounts.",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=68"
      },
      {
        "label": "Daniel Morgan to Nathanael Greene, January 19, 1781 · Printed report transcription · near-contemporary commander report · British infantry defeated and artillery acquired; post-battle mounted pursuit reported.",
        "url": "https://www.robertaford.com/morgans-report"
      },
      {
        "label": "Banastre Tarleton, A History of the Campaigns of 1780 and 1781 (1787) · Printed 217–218 · participant retrospective · Final cavalry effort, retreat and baggage episode.",
        "url": "https://losthistory.net/bansite/campaigns/campaigns4.html"
      },
      {
        "label": "Roderick Mackenzie, Strictures on Lieutenant-Colonel Tarleton’s History (1787) · Printed 100–102 · participant retrospective · Last charge repulsed per Mackenzie; Fraser’s baggage guard separately escapes.",
        "url": "https://www.losthistory.net/bansite/src/strictures2.html"
      },
      {
        "label": "Lawrence E. Babits, A Devil of a Whipping: The Battle of Cowpens (1998) · Printed 123, 129–134 · PDF 1 · secondary historical reconstruction; authorized scan · Infantry dispersal, disputed final charge and duel, and subsequent pursuit/baggage episode.",
        "url": "https://iucat.iu.edu/iun/4615366"
      }
    ],
    "movementClasses": [
      {
        "kind": "textual_direction_only",
        "detail": "Washington and Pickens · Moncure Map14 contains no named formation labels in inspected source; textual sources attest involvement, no named diagram endpoint or carry-forward position."
      },
      {
        "kind": "conflict/hold",
        "detail": "Tarleton–Washington duel · Babits pp129–131 and Howard uncertainty; no coordinate, no exact opponent identity."
      },
      {
        "kind": "textual_direction_only",
        "detail": "Washington/Kirkwood/Pickens post-battle pursuit · Babits pp132–134; separate campaign timeline record, not phase 7 animation."
      }
    ]
  }
];
const orderOfBattle=[
  {
    "id": "oob_pat_morgan",
    "name": "Morgan detached corps",
    "side": "patriot",
    "kind": "temporary field command",
    "parent": null,
    "role": "Daniel Morgan",
    "status": "SOURCE_ATTRIBUTED_ONLY; see limitations",
    "notes": "PASS command; no personal pin. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Morgan to Greene, 19 Jan 1781, pp. 122–125; PDF 126–129",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=126"
      }
    ]
  },
  {
    "id": "oob_pat_howard",
    "name": "Howard composite light infantry",
    "side": "patriot",
    "kind": "temporary field command",
    "parent": "Morgan detached corps",
    "role": "John Eager Howard",
    "status": "SOURCE_ATTRIBUTED_ONLY; see limitations",
    "notes": "Mixed regular and attached militia; not a permanent regiment. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Morgan to Greene, 19 Jan 1781, pp. 122–125; PDF 126–129",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=126"
      },
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, John Eager Howard later accounts A/B, pp. 126–131; PDF 130–135",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=130"
      }
    ]
  },
  {
    "id": "oob_pat_maryland_light",
    "name": "Maryland picked companies",
    "side": "patriot",
    "kind": "historical contingent",
    "parent": "Howard composite light infantry",
    "role": "Howard",
    "status": "SOURCE_ATTRIBUTED_ONLY; see limitations",
    "notes": "Selected from two reorganized Maryland regiments. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, John Eager Howard later accounts A/B, pp. 126–131; PDF 130–135",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=130"
      }
    ]
  },
  {
    "id": "oob_pat_delaware_kirkwood",
    "name": "Kirkwood Delaware company",
    "side": "patriot",
    "kind": "historical company",
    "parent": "Howard composite light infantry",
    "role": "Captain Kirkwood",
    "status": "SOURCE_ATTRIBUTED_ONLY; see limitations",
    "notes": "Source attributed; not a separate company from map label Kirkwood. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Sergeant Major William Seymour journal, pp. 141–142; PDF 145–146",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=145"
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 17, printed p. 116; ADE reader p. 129 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "oob_pat_wallace_regulars",
    "name": "Wallace Virginia regulars",
    "side": "patriot",
    "kind": "historical company",
    "parent": "Howard composite light infantry",
    "role": "Captain Wallace",
    "status": "SOURCE_ATTRIBUTED_ONLY; see limitations",
    "notes": "Distinct from Triplett militia. Babits explicitly Captain Andrew Wallace. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, John Eager Howard later accounts A/B, pp. 126–131; PDF 130–135",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=130"
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 16, printed p. 110; ADE reader p. 123 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 76, consulted edition scan PDF 28; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "oob_pat_triplett",
    "name": "Triplett Virginia militia",
    "side": "patriot",
    "kind": "temporary militia command",
    "parent": "Howard composite light infantry",
    "role": "Francis Triplett",
    "status": "SOURCE_ATTRIBUTED_ONLY; see limitations",
    "notes": "Source supported command surname; ID HOLD; Howard left vs Hammond plan right. Babits names Combs, James Tate, Gilmore with Burke County group probable. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Morgan to Greene, 19 Jan 1781, pp. 122–125; PDF 126–129",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=126"
      },
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, John Eager Howard later accounts A/B, pp. 126–131; PDF 130–135",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=130"
      },
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Virginia private John Thomas account, p. 145; PDF 149",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=149"
      },
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Samuel Hammond recollected/reconstructed order, pp. 131–133; PDF 135–137",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=135"
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 77, consulted edition scan PDF 29; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "oob_pat_tate_va",
    "name": "Tate Augusta Virginia riflemen",
    "side": "patriot",
    "kind": "company candidate",
    "parent": "Howard composite light infantry",
    "role": "Captain Tate",
    "status": "SOURCE_ATTRIBUTED_ONLY; see limitations",
    "notes": "E. Tate and J. Tate labels not automatically same identity. Babits names possible temporary battalion commander Captain Edmund Tate (Tait), not Edward. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Morgan to Greene, 19 Jan 1781, pp. 122–125; PDF 126–129",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=126"
      },
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, John Eager Howard later accounts A/B, pp. 126–131; PDF 130–135",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=130"
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 15, printed p. 108; ADE reader p. 123 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 76, consulted edition scan PDF 28; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "oob_pat_buchanan_va",
    "name": "Buchanan Virginia militia",
    "side": "patriot",
    "kind": "company candidate",
    "parent": "Howard composite light infantry",
    "role": "Captain Patrick Buchanan",
    "status": "SOURCE_ATTRIBUTED_ONLY; see limitations",
    "notes": "Neel names Patrick; map label co-reference tentative. Babits identifies Captain Patrick Buchanan Augusta riflemen. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Morgan to Greene, 19 Jan 1781, pp. 122–125; PDF 126–129",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=126"
      },
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, William Neel memoir, pp. 144–145; PDF 148–149",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=148"
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 17, printed p. 116; ADE reader p. 129 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 76, consulted edition scan PDF 28; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "oob_pat_pickens",
    "name": "Pickens volunteer militia",
    "side": "patriot",
    "kind": "temporary field command",
    "parent": "Morgan detached corps",
    "role": "Andrew Pickens",
    "status": "SOURCE_ATTRIBUTED_ONLY; see limitations",
    "notes": "NC SC GA volunteers. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Morgan to Greene, 19 Jan 1781, pp. 122–125; PDF 126–129",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=126"
      },
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Joseph McJunkin memoir, pp. 133–135; PDF 137–139",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=137"
      }
    ]
  },
  {
    "id": "oob_pat_mcdowell",
    "name": "McDowell NC volunteers",
    "side": "patriot",
    "kind": "temporary field command",
    "parent": "Pickens volunteer militia",
    "role": "Major McDowell",
    "status": "SOURCE_ATTRIBUTED_ONLY; see limitations",
    "notes": "Joseph attribution stronger, live identity HOLD; other NC leaders not assigned to exact formations. Babits groups NC companies by county; not fixed map coordinates. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Morgan to Greene, 19 Jan 1781, pp. 122–125; PDF 126–129",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=126"
      },
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, John Baldwin pension excerpt, p. 144; PDF 148",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=148"
      },
      {
        "label": "Richard Crabtree. Revolutionary War pension file W8642, NARA RG 15/M804. Transcription, Southern Campaigns American Revolution Pension Statements and Rosters. · 2 Aug 1834 declaration, PDF 2",
        "url": "https://revwarapps.org/w8642.pdf"
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 8, printed p. 74; ADE reader p. 90 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 12, printed p. 91; ADE reader p. 106 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 15, printed p. 108; ADE reader p. 123 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      },
      {
        "label": "National Park Service. Southern War podcast transcript. · Cowpens ranger descriptions of unit commanders",
        "url": "https://www.nps.gov/podcasts/southern-war.htm?sortby=date-asc"
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 72, consulted edition scan PDF 24; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 73, consulted edition scan PDF 25; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 76, consulted edition scan PDF 28; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "oob_pat_cunningham",
    "name": "Cunningham Georgia volunteers",
    "side": "patriot",
    "kind": "temporary field command",
    "parent": "Pickens volunteer militia",
    "role": "Major Cunningham",
    "status": "SOURCE_ATTRIBUTED_ONLY; see limitations",
    "notes": "First name HOLD, legacy Cunningham/McCall conflation. Babits three Georgia companies, identity first name remains unresolved. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Morgan to Greene, 19 Jan 1781, pp. 122–125; PDF 126–129",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=126"
      },
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Samuel Hammond recollected/reconstructed order, pp. 131–133; PDF 135–137",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=135"
      },
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Joseph McJunkin memoir, pp. 133–135; PDF 137–139",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=137"
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 72, consulted edition scan PDF 24; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 73, consulted edition scan PDF 25; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "oob_pat_hayes_little_river",
    "name": "Hayes Little River Regiment element",
    "side": "patriot",
    "kind": "historical militia element",
    "parent": "Pickens volunteer militia",
    "role": "Joseph Hayes",
    "status": "SOURCE_ATTRIBUTED_ONLY; see limitations",
    "notes": "Not purely a skirmisher battalion. Babits places Ewing/Harris/Sexton/Irby by inferred seniority; Dillard second platoon attributed. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "James Dillard. Revolutionary War pension file S6797, NARA RG 15/M804. Transcription, Southern Campaigns American Revolution Pension Statements and Rosters. · declaration PDF 2; Tinsley affidavit PDF 3; Long PDF 3–4",
        "url": "https://revwarapps.org/s6797.pdf"
      },
      {
        "label": "Golding Tinsley. Revolutionary War pension file S18246, NARA RG 15/M804. Transcription, Southern Campaigns American Revolution Pension Statements and Rosters. · 25 Sep 1832 declaration PDF1; amended declaration PDF4; Long affidavits PDF4–5",
        "url": "https://revwarapps.org/s18246.pdf"
      },
      {
        "label": "Samuel Hammond. Revolutionary War pension file S21807, NARA RG 15/M804. Transcription, Southern Campaigns American Revolution Pension Statements and Rosters. · declaration 31 Oct 1832, PDF 3 (file p. 9), affidavit Robert Long 10 May 1833 PDF 8–9",
        "url": "https://revwarapps.org/s21807.pdf"
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 8, printed p. 74; ADE reader p. 90 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 12, printed p. 91; ADE reader p. 106 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      },
      {
        "label": "National Park Service. Southern War podcast transcript. · Cowpens ranger descriptions of unit commanders",
        "url": "https://www.nps.gov/podcasts/southern-war.htm?sortby=date-asc"
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 73, consulted edition scan PDF 25; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 75, consulted edition scan PDF 27; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "oob_pat_thomas_spartan",
    "name": "Thomas Spartan Regiment detachment",
    "side": "patriot",
    "kind": "historical militia element",
    "parent": "Pickens volunteer militia",
    "role": "John Thomas",
    "status": "SOURCE_ATTRIBUTED_ONLY; see limitations",
    "notes": "Jr identity merge HOLD. Babits names Barry, Collins, Farrow, Files companies. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Morgan to Greene, 19 Jan 1781, pp. 122–125; PDF 126–129",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=126"
      },
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Joseph McJunkin memoir, pp. 133–135; PDF 137–139",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=137"
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 8, printed p. 74; ADE reader p. 90 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 12, printed p. 91; ADE reader p. 106 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      },
      {
        "label": "National Park Service. Southern War podcast transcript. · Cowpens ranger descriptions of unit commanders",
        "url": "https://www.nps.gov/podcasts/southern-war.htm?sortby=date-asc"
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 75, consulted edition scan PDF 27; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 76, consulted edition scan PDF 28; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "oob_pat_roebuck_spartan",
    "name": "Roebuck Spartan Regiment detachment",
    "side": "patriot",
    "kind": "historical militia element",
    "parent": "Pickens volunteer militia",
    "role": "Benjamin Roebuck",
    "status": "SOURCE_ATTRIBUTED_ONLY; see limitations",
    "notes": "Not Hayes. Babits names Tramell, George Roebuck, Major Parson. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Joseph McJunkin memoir, pp. 133–135; PDF 137–139",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=137"
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 8, printed p. 74; ADE reader p. 90 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 12, printed p. 91; ADE reader p. 106 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      },
      {
        "label": "National Park Service. Southern War podcast transcript. · Cowpens ranger descriptions of unit commanders",
        "url": "https://www.nps.gov/podcasts/southern-war.htm?sortby=date-asc"
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 75, consulted edition scan PDF 27; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "oob_pat_brandon_fair_forest",
    "name": "Brandon Fair Forest / Second Spartan",
    "side": "patriot",
    "kind": "historical militia element",
    "parent": "Pickens volunteer militia",
    "role": "Thomas Brandon",
    "status": "SOURCE_ATTRIBUTED_ONLY; see limitations",
    "notes": "Not Little River. Babits explicitly calls arrangement subjective; includes Anderson, Montgomery, Thompson, Grant and Hughes/Jolly. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Morgan to Greene, 19 Jan 1781, pp. 122–125; PDF 126–129",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=126"
      },
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Joseph McJunkin memoir, pp. 133–135; PDF 137–139",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=137"
      },
      {
        "label": "Samuel Hand. Revolutionary War pension file W10, NARA RG 15/M804. Transcription, Southern Campaigns American Revolution Pension Statements and Rosters. · 6 Oct 1832 declaration, PDF 1–2",
        "url": "https://revwarapps.org/w10.pdf"
      },
      {
        "label": "Joseph McJunkin. Revolutionary War pension file S18118, NARA RG 15/M804. Transcription, Southern Campaigns American Revolution Pension Statements and Rosters. · 23 Dec 1833 declaration PDF 2; Young affidavit July 1834 PDF 7–8; earlier voucher PDF 10",
        "url": "https://revwarapps.org/s18118.pdf"
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 8, printed p. 74; ADE reader p. 90 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 12, printed p. 91; ADE reader p. 106 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      },
      {
        "label": "National Park Service. Southern War podcast transcript. · Cowpens ranger descriptions of unit commanders",
        "url": "https://www.nps.gov/podcasts/southern-war.htm?sortby=date-asc"
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 75, consulted edition scan PDF 27; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "oob_pat_mccall",
    "name": "McCall SC State Troops",
    "side": "patriot",
    "kind": "historical parent organization",
    "parent": "Morgan detached corps",
    "role": "James McCall",
    "status": "SOURCE_ATTRIBUTED_ONLY; see limitations",
    "notes": "Mounted and rifle elements distinct; parent organizational relationship, not visual marker. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Samuel Hammond. Revolutionary War pension file S21807, NARA RG 15/M804. Transcription, Southern Campaigns American Revolution Pension Statements and Rosters. · declaration 31 Oct 1832, PDF 3 (file p. 9), affidavit Robert Long 10 May 1833 PDF 8–9",
        "url": "https://revwarapps.org/s21807.pdf"
      },
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Samuel Hammond recollected/reconstructed order, pp. 131–133; PDF 135–137",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=135"
      }
    ]
  },
  {
    "id": "oob_pat_hammond_rifle",
    "name": "Hammond rifle detachment",
    "side": "patriot",
    "kind": "temporary field element",
    "parent": "McCall SC State Troops",
    "role": "Samuel Hammond",
    "status": "SOURCE_ATTRIBUTED_ONLY; see limitations",
    "notes": "Associated Pickens forward force; parent McCall, not Hayes. Babits notes Pickens/Beal companies; field attachment to Pickens while organizational parent McCall. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Samuel Hammond. Revolutionary War pension file S21807, NARA RG 15/M804. Transcription, Southern Campaigns American Revolution Pension Statements and Rosters. · declaration 31 Oct 1832, PDF 3 (file p. 9), affidavit Robert Long 10 May 1833 PDF 8–9",
        "url": "https://revwarapps.org/s21807.pdf"
      },
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Samuel Hammond recollected/reconstructed order, pp. 131–133; PDF 135–137",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=135"
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 8, printed p. 74; ADE reader p. 90 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 12, printed p. 91; ADE reader p. 106 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · map 14, printed p. 102, authorized ADE prior review; B13 only partially seen · No direct link verified",
        "url": ""
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 72, consulted edition scan PDF 24; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 73, consulted edition scan PDF 25; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 75, consulted edition scan PDF 27; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "oob_pat_mccall_mounted",
    "name": "McCall mounted component",
    "side": "patriot",
    "kind": "temporary field element",
    "parent": "McCall SC State Troops",
    "role": "James McCall",
    "status": "SOURCE_ATTRIBUTED_ONLY; see limitations",
    "notes": "Field attachment Washington; avoid double count. Strength conflicts. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Samuel Hammond. Revolutionary War pension file S21807, NARA RG 15/M804. Transcription, Southern Campaigns American Revolution Pension Statements and Rosters. · declaration 31 Oct 1832, PDF 3 (file p. 9), affidavit Robert Long 10 May 1833 PDF 8–9",
        "url": "https://revwarapps.org/s21807.pdf"
      },
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Samuel Hammond recollected/reconstructed order, pp. 131–133; PDF 135–137",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=135"
      },
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Joseph McJunkin memoir, pp. 133–135; PDF 137–139",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=137"
      }
    ]
  },
  {
    "id": "oob_pat_washington",
    "name": "Washington composite mounted command",
    "side": "patriot",
    "kind": "temporary field command",
    "parent": "Morgan detached corps",
    "role": "William Washington",
    "status": "SOURCE_ATTRIBUTED_ONLY; see limitations",
    "notes": "Legacy composite vs formal 3rd regiment. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Morgan to Greene, 19 Jan 1781, pp. 122–125; PDF 126–129",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=126"
      },
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Samuel Hammond recollected/reconstructed order, pp. 131–133; PDF 135–137",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=135"
      },
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Cornet James Simmons 1803 statement supporting Lawrence Everhart, pp. 143–144; PDF 147–148",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=147"
      },
      {
        "label": "Samuel Hammond. Revolutionary War pension file S21807, NARA RG 15/M804. Transcription, Southern Campaigns American Revolution Pension Statements and Rosters. · declaration 31 Oct 1832, PDF 3 (file p. 9), affidavit Robert Long 10 May 1833 PDF 8–9",
        "url": "https://revwarapps.org/s21807.pdf"
      },
      {
        "label": "Thomas Young. Revolutionary War pension file S10309, NARA RG 15/M804. Transcription, Southern Campaigns American Revolution Pension Statements and Rosters. · PDF pp. 1–4; declaration 17 Apr 1838 and earlier affidavits",
        "url": "https://revwarapps.org/s10309.pdf"
      }
    ]
  },
  {
    "id": "oob_pat_third_dragoons",
    "name": "3rd Continental Light Dragoons",
    "side": "patriot",
    "kind": "historical regiment component",
    "parent": "Washington composite mounted command",
    "role": "William Washington",
    "status": "SOURCE_ATTRIBUTED_ONLY; see limitations",
    "notes": "No distinct Moncure separate position. Babits company/troop names Parsons, Churchill Jones, Barrett, Major James Call. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Morgan to Greene, 19 Jan 1781, pp. 122–125; PDF 126–129",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=126"
      },
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Cornet James Simmons 1803 statement supporting Lawrence Everhart, pp. 143–144; PDF 147–148",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=147"
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 78, consulted edition scan PDF 30; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "oob_pat_jolly_mounted",
    "name": "Jolly temporarily attached SC mounted militia",
    "side": "patriot",
    "kind": "temporary field element",
    "parent": "Washington composite mounted command",
    "role": "Benjamin Jolly",
    "status": "SOURCE_ATTRIBUTED_ONLY; see limitations",
    "notes": "Organizational relation Brandon, attachment Washington; no duplication. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Thomas Young. Revolutionary War pension file S10309, NARA RG 15/M804. Transcription, Southern Campaigns American Revolution Pension Statements and Rosters. · PDF pp. 1–4; declaration 17 Apr 1838 and earlier affidavits",
        "url": "https://revwarapps.org/s10309.pdf"
      },
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Thomas Young reminiscences, pp. 135–138; PDF 139–142",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=139"
      },
      {
        "label": "National Park Service. Thomas Young. · Cowpens section, cites memoir xx",
        "url": "https://www.nps.gov/articles/000/thomas-young.htm"
      }
    ]
  },
  {
    "id": "oob_pat_connally_nc",
    "name": "Connally / Connelly NC company",
    "side": "patriot",
    "kind": "temporary field element",
    "parent": "Howard composite light infantry",
    "role": "Henry Connally",
    "status": "SOURCE_ATTRIBUTED_ONLY; see limitations",
    "notes": "Self-reported at extreme right, formal membership HOLD; no map location. Babits identifies NC State Troops, associated Howard; neither NC militia nor NC Continental. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Henry Connally veteran account, pp. 138–139; PDF 142–143",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=142"
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 76, consulted edition scan PDF 28; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "oob_pat_skirmish",
    "name": "Forward skirmish line",
    "side": "patriot",
    "kind": "tactical role",
    "parent": "Pickens volunteer militia",
    "role": "Commander unestablished",
    "status": "SOURCE_ATTRIBUTED_ONLY; see limitations",
    "notes": "Not unit, Twiggs identity HOLD. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Morgan to Greene, 19 Jan 1781, pp. 122–125; PDF 126–129",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=126"
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · map 9, printed p. 83, authorized ADE prior review; B13 only partially seen · No direct link verified",
        "url": ""
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · map 10, printed p. 85, authorized ADE prior review; B13 only partially seen · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "oob_pat_hayes_ewing",
    "name": "Ewing company / consolidated Dillard platoon",
    "side": "patriot",
    "kind": "source-attributed subordinate formation",
    "parent": "Hayes Little River Regiment element",
    "role": "Captain Ewing",
    "status": "SOURCE_ATTRIBUTED_ONLY; identity, exact placement and independent verification HOLD",
    "notes": "First name James vs Samuel HOLD; Dillard platoon reconstruction only. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 75, consulted edition scan PDF 27; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "oob_pat_hayes_harris",
    "name": "William Harris company",
    "side": "patriot",
    "kind": "source-attributed subordinate formation",
    "parent": "Hayes Little River Regiment element",
    "role": "Captain William Harris",
    "status": "SOURCE_ATTRIBUTED_ONLY; identity, exact placement and independent verification HOLD",
    "notes": "Arrangement inferred from seniority. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 75, consulted edition scan PDF 27; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "oob_pat_hayes_sexton",
    "name": "Samuel Sexton company",
    "side": "patriot",
    "kind": "source-attributed subordinate formation",
    "parent": "Hayes Little River Regiment element",
    "role": "Captain Samuel Sexton",
    "status": "SOURCE_ATTRIBUTED_ONLY; identity, exact placement and independent verification HOLD",
    "notes": "Arrangement inferred. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 75, consulted edition scan PDF 27; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "oob_pat_hayes_irby",
    "name": "Irby company",
    "side": "patriot",
    "kind": "source-attributed subordinate formation",
    "parent": "Hayes Little River Regiment element",
    "role": "Captain Irby",
    "status": "SOURCE_ATTRIBUTED_ONLY; identity, exact placement and independent verification HOLD",
    "notes": "James vs John HOLD. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 75, consulted edition scan PDF 27; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "oob_pat_brandon_anderson",
    "name": "Robert Anderson company",
    "side": "patriot",
    "kind": "source-attributed subordinate formation",
    "parent": "Brandon Fair Forest / Second Spartan",
    "role": "Captain Robert Anderson",
    "status": "SOURCE_ATTRIBUTED_ONLY; identity, exact placement and independent verification HOLD",
    "notes": "Arrangement subjective. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 75, consulted edition scan PDF 27; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "oob_pat_brandon_montgomery",
    "name": "Robert Montgomery company",
    "side": "patriot",
    "kind": "source-attributed subordinate formation",
    "parent": "Brandon Fair Forest / Second Spartan",
    "role": "Captain Robert Montgomery",
    "status": "SOURCE_ATTRIBUTED_ONLY; identity, exact placement and independent verification HOLD",
    "notes": "Arrangement subjective. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 75, consulted edition scan PDF 27; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "oob_pat_brandon_thompson",
    "name": "John Thompson company",
    "side": "patriot",
    "kind": "source-attributed subordinate formation",
    "parent": "Brandon Fair Forest / Second Spartan",
    "role": "Captain John Thompson",
    "status": "SOURCE_ATTRIBUTED_ONLY; identity, exact placement and independent verification HOLD",
    "notes": "Arrangement subjective. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 75, consulted edition scan PDF 27; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "oob_pat_brandon_grant",
    "name": "William Grant Sr. company",
    "side": "patriot",
    "kind": "source-attributed subordinate formation",
    "parent": "Brandon Fair Forest / Second Spartan",
    "role": "Captain William Grant Sr.",
    "status": "SOURCE_ATTRIBUTED_ONLY; identity, exact placement and independent verification HOLD",
    "notes": "Arrangement subjective. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 75, consulted edition scan PDF 27; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "oob_pat_brandon_jolly_hughes",
    "name": "Jolly company, acting command Hughes",
    "side": "patriot",
    "kind": "source-attributed subordinate formation",
    "parent": "Brandon Fair Forest / Second Spartan",
    "role": "Lt Joseph Hughes",
    "status": "SOURCE_ATTRIBUTED_ONLY; identity, exact placement and independent verification HOLD",
    "notes": "Not the same as Jolly mounted attachment; exact field membership overlap unknown. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 75, consulted edition scan PDF 27; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "oob_pat_moffet_company",
    "name": "Chester and Fairfield company",
    "side": "patriot",
    "kind": "source-attributed subordinate formation",
    "parent": "Pickens volunteer militia",
    "role": "John Moffet",
    "status": "SOURCE_ATTRIBUTED_ONLY; identity, exact placement and independent verification HOLD",
    "notes": "Placed adjacent to Brandon; formal parent affiliation not proved. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 75, consulted edition scan PDF 27; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "oob_pat_roebuck_tramell",
    "name": "Tramell company",
    "side": "patriot",
    "kind": "source-attributed subordinate formation",
    "parent": "Roebuck Spartan Regiment detachment",
    "role": "Captain Dennis Tramell",
    "status": "SOURCE_ATTRIBUTED_ONLY; identity, exact placement and independent verification HOLD",
    "notes": "Source-attributed only. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 75, consulted edition scan PDF 27; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "oob_pat_roebuck_george",
    "name": "George Roebuck company",
    "side": "patriot",
    "kind": "source-attributed subordinate formation",
    "parent": "Roebuck Spartan Regiment detachment",
    "role": "Captain George Roebuck",
    "status": "SOURCE_ATTRIBUTED_ONLY; identity, exact placement and independent verification HOLD",
    "notes": "Source-attributed only. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 75, consulted edition scan PDF 27; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "oob_pat_roebuck_parson",
    "name": "Major Parson company",
    "side": "patriot",
    "kind": "source-attributed subordinate formation",
    "parent": "Roebuck Spartan Regiment detachment",
    "role": "Captain Major Parson",
    "status": "SOURCE_ATTRIBUTED_ONLY; identity, exact placement and independent verification HOLD",
    "notes": "Major is name label. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 75, consulted edition scan PDF 27; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "oob_pat_thomas_barry",
    "name": "Andrew Barry company",
    "side": "patriot",
    "kind": "source-attributed subordinate formation",
    "parent": "Thomas Spartan Regiment detachment",
    "role": "Captain Andrew Barry",
    "status": "SOURCE_ATTRIBUTED_ONLY; identity, exact placement and independent verification HOLD",
    "notes": "Source-attributed only. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 76, consulted edition scan PDF 28; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "oob_pat_thomas_collins",
    "name": "John Collins company",
    "side": "patriot",
    "kind": "source-attributed subordinate formation",
    "parent": "Thomas Spartan Regiment detachment",
    "role": "Captain John Collins",
    "status": "SOURCE_ATTRIBUTED_ONLY; identity, exact placement and independent verification HOLD",
    "notes": "Distinct private James Collins. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 76, consulted edition scan PDF 28; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "oob_pat_thomas_farrow",
    "name": "Thomas Farrow company",
    "side": "patriot",
    "kind": "source-attributed subordinate formation",
    "parent": "Thomas Spartan Regiment detachment",
    "role": "Captain Thomas Farrow",
    "status": "SOURCE_ATTRIBUTED_ONLY; identity, exact placement and independent verification HOLD",
    "notes": "Source-attributed only. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 76, consulted edition scan PDF 28; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "oob_pat_thomas_files",
    "name": "John Files Sr. company",
    "side": "patriot",
    "kind": "source-attributed subordinate formation",
    "parent": "Thomas Spartan Regiment detachment",
    "role": "Captain John Files Sr.",
    "status": "SOURCE_ATTRIBUTED_ONLY; identity, exact placement and independent verification HOLD",
    "notes": "Source-attributed only. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 76, consulted edition scan PDF 28; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "oob_pat_hammond_pickens",
    "name": "Joseph Pickens company",
    "side": "patriot",
    "kind": "source-attributed subordinate formation",
    "parent": "Hammond rifle detachment",
    "role": "Captain Joseph Pickens",
    "status": "SOURCE_ATTRIBUTED_ONLY; identity, exact placement and independent verification HOLD",
    "notes": "Distinct Andrew; formation relationship attributed. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 73, consulted edition scan PDF 25; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "oob_pat_hammond_beal",
    "name": "Beal company",
    "side": "patriot",
    "kind": "source-attributed subordinate formation",
    "parent": "Hammond rifle detachment",
    "role": "Captain Beal",
    "status": "SOURCE_ATTRIBUTED_ONLY; identity, exact placement and independent verification HOLD",
    "notes": "Surname only. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 73, consulted edition scan PDF 25; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "oob_pat_lawson_va",
    "name": "John Lawson Virginia State Troops",
    "side": "patriot",
    "kind": "source-attributed subordinate formation",
    "parent": "Howard composite light infantry",
    "role": "Captain John Lawson",
    "status": "SOURCE_ATTRIBUTED_ONLY; identity, exact placement and independent verification HOLD",
    "notes": "Babits temporary associated group, not Continental or SC. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 76, consulted edition scan PDF 28; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "oob_pat_anderson_md",
    "name": "Richard Anderson Continental company",
    "side": "patriot",
    "kind": "source-attributed subordinate formation",
    "parent": "Howard composite light infantry",
    "role": "Captain Richard Anderson",
    "status": "SOURCE_ATTRIBUTED_ONLY; identity, exact placement and independent verification HOLD",
    "notes": "Existing person identity HOLD. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 77, consulted edition scan PDF 29; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "oob_pat_mangers_md",
    "name": "Nicholas Mangers Continental company",
    "side": "patriot",
    "kind": "source-attributed subordinate formation",
    "parent": "Howard composite light infantry",
    "role": "Lieutenant Nicholas Mangers",
    "status": "SOURCE_ATTRIBUTED_ONLY; identity, exact placement and independent verification HOLD",
    "notes": "Map label co-reference, no extra marker duplicate. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 77, consulted edition scan PDF 29; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "oob_pat_dobson_cont",
    "name": "Henry Dobson Continental company",
    "side": "patriot",
    "kind": "source-attributed subordinate formation",
    "parent": "Howard composite light infantry",
    "role": "Captain Henry Dobson",
    "status": "SOURCE_ATTRIBUTED_ONLY; identity, exact placement and independent verification HOLD",
    "notes": "Map label co-reference. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 77, consulted edition scan PDF 29; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "oob_pat_combs_va",
    "name": "John Combs militia company",
    "side": "patriot",
    "kind": "source-attributed subordinate formation",
    "parent": "Triplett Virginia militia",
    "role": "Captain John Combs",
    "status": "SOURCE_ATTRIBUTED_ONLY; identity, exact placement and independent verification HOLD",
    "notes": "Source-attributed only. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 77, consulted edition scan PDF 29; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "oob_pat_james_tate_va",
    "name": "James Tate militia company",
    "side": "patriot",
    "kind": "source-attributed subordinate formation",
    "parent": "Triplett Virginia militia",
    "role": "Captain James Tate",
    "status": "SOURCE_ATTRIBUTED_ONLY; identity, exact placement and independent verification HOLD",
    "notes": "Distinct from Edmund Tate. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 77, consulted edition scan PDF 29; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "oob_pat_gilmore_va",
    "name": "James Gilmore militia company",
    "side": "patriot",
    "kind": "source-attributed subordinate formation",
    "parent": "Triplett Virginia militia",
    "role": "Captain James Gilmore",
    "status": "SOURCE_ATTRIBUTED_ONLY; identity, exact placement and independent verification HOLD",
    "notes": "Source attributed. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 77, consulted edition scan PDF 29; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "oob_pat_beatty_burke",
    "name": "Burke County militia with Triplett",
    "side": "patriot",
    "kind": "source-attributed subordinate formation",
    "parent": "Triplett Virginia militia",
    "role": "Beatty (possible)",
    "status": "SOURCE_ATTRIBUTED_ONLY; identity, exact placement and independent verification HOLD",
    "notes": "Commander explicitly probable, not established. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 77, consulted edition scan PDF 29; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "oob_pat_parsons_dragoon",
    "name": "William Parsons troop",
    "side": "patriot",
    "kind": "source-attributed subordinate formation",
    "parent": "3rd Continental Light Dragoons",
    "role": "Captain William Parsons",
    "status": "SOURCE_ATTRIBUTED_ONLY; identity, exact placement and independent verification HOLD",
    "notes": "Position inferred by seniority. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 78, consulted edition scan PDF 30; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "oob_pat_jones_dragoon",
    "name": "Churchill Jones troop",
    "side": "patriot",
    "kind": "source-attributed subordinate formation",
    "parent": "3rd Continental Light Dragoons",
    "role": "Captain Churchill Jones",
    "status": "SOURCE_ATTRIBUTED_ONLY; identity, exact placement and independent verification HOLD",
    "notes": "Position inferred by seniority. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 78, consulted edition scan PDF 30; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "oob_pat_barrett_call_dragoon",
    "name": "Barrett / James Call troop attribution",
    "side": "patriot",
    "kind": "source-attributed subordinate formation",
    "parent": "3rd Continental Light Dragoons",
    "role": "Captain William Barrett; Major James Call",
    "status": "SOURCE_ATTRIBUTED_ONLY; identity, exact placement and independent verification HOLD",
    "notes": "Babits wording groups these in third troop; don't split without corroboration. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 78, consulted edition scan PDF 30; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "oob_pat_picket_cont",
    "name": "Continental dragoon picket",
    "side": "patriot",
    "kind": "source-attributed subordinate formation",
    "parent": "Washington composite mounted command",
    "role": "Lieutenant Leonard Anderson",
    "status": "SOURCE_ATTRIBUTED_ONLY; identity, exact placement and independent verification HOLD",
    "notes": "Early picket role, temporary. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 72, consulted edition scan PDF 24; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "oob_pat_picket_ga",
    "name": "Georgia militia picket",
    "side": "patriot",
    "kind": "source-attributed subordinate formation",
    "parent": "Pickens volunteer militia",
    "role": "Captain Joshua Inman",
    "status": "SOURCE_ATTRIBUTED_ONLY; identity, exact placement and independent verification HOLD",
    "notes": "Early picket role, temporary. · Source-attributed provisional; no independent formation geometry shown.",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 72, consulted edition scan PDF 24; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "oob_british_detachment",
    "name": "Tarleton's detached corps",
    "side": "british",
    "kind": "Overall command",
    "parent": "Cornwallis’s army (detached corps, not whole army)",
    "role": "Banastre Tarleton",
    "status": "PASS",
    "notes": "Not Cornwallis's whole army; force estimates differ.",
    "sources": [
      {
        "label": "Banastre Tarleton, A History of the Campaigns of 1780 and 1781, in the Southern Provinces of North America (London: T. Cadell, 1787), 211–223. · Specific reference: T 214–218",
        "url": "https://losthistory.net/bansite/campaigns/campaigns4.html"
      },
      {
        "label": "Roderick Mackenzie, Strictures on Lieutenant-Colonel Tarleton’s History (London: printed for the author, 1787), ii, 79–118. · Specific reference: K 96–103",
        "url": "https://www.losthistory.net/bansite/src/strictures2.html"
      },
      {
        "label": "Daniel Morgan to Nathanael Greene, January 19, 1781. · Specific reference: Mo",
        "url": "https://teachingamericanhistory.org/library/document/letter-to-nathanael-greene/"
      }
    ]
  },
  {
    "id": "oob_british_legion_infantry",
    "name": "British Legion infantry",
    "side": "british",
    "kind": "Provincial regular infantry",
    "parent": "Tarleton’s detached corps",
    "role": "HOLD Commander first name",
    "status": "PASS formation; HOLD commander",
    "notes": "NPS calls Captain George Rousselet; other records use John Rousselet (company rather than verified overall command).",
    "sources": [
      {
        "label": "Banastre Tarleton, A History of the Campaigns of 1780 and 1781, in the Southern Provinces of North America (London: T. Cadell, 1787), 211–223. · Specific reference: T 214–217",
        "url": "https://losthistory.net/bansite/campaigns/campaigns4.html"
      },
      {
        "label": "Roderick Mackenzie, Strictures on Lieutenant-Colonel Tarleton’s History (London: printed for the author, 1787), ii, 79–118. · Specific reference: K 96–100,113",
        "url": "https://www.losthistory.net/bansite/src/strictures2.html"
      },
      {
        "label": "National Park Service, Cowpens Audio Tour Stop 9: The British Army at Cowpens, September 30, 2026. · Specific reference: N",
        "url": "https://www.nps.gov/places/tarleton-s-british-army.htm"
      }
    ]
  },
  {
    "id": "oob_british_legion_cavalry",
    "name": "British Legion cavalry",
    "side": "british",
    "kind": "Provincial mounted element",
    "parent": "Tarleton’s detached corps",
    "role": "Captain David Ogilvie, part only",
    "status": "PASS",
    "notes": "Troop count, charge flank and timing vary. No exact troop attribution beyond Ogilvie.",
    "sources": [
      {
        "label": "Banastre Tarleton, A History of the Campaigns of 1780 and 1781, in the Southern Provinces of North America (London: T. Cadell, 1787), 211–223. · Specific reference: T 215–218",
        "url": "https://losthistory.net/bansite/campaigns/campaigns4.html"
      },
      {
        "label": "Roderick Mackenzie, Strictures on Lieutenant-Colonel Tarleton’s History (London: printed for the author, 1787), ii, 79–118. · Specific reference: K 98–101",
        "url": "https://www.losthistory.net/bansite/src/strictures2.html"
      }
    ]
  },
  {
    "id": "oob_7th_foot",
    "name": "7th Foot, Royal Fusiliers",
    "side": "british",
    "kind": "Regular infantry",
    "parent": "Tarleton’s detached corps",
    "role": "Major Timothy Newmarsh",
    "status": "PASS",
    "notes": "Do not use Thomas Inman as regiment commander.",
    "sources": [
      {
        "label": "Roderick Mackenzie, Strictures on Lieutenant-Colonel Tarleton’s History (London: printed for the author, 1787), ii, 79–118. · Specific reference: K 97,107–108,110 n14",
        "url": "https://www.losthistory.net/bansite/src/strictures2.html"
      },
      {
        "label": "National Park Service, Cowpens Audio Tour Stop 9: The British Army at Cowpens, September 30, 2026. · Specific reference: N",
        "url": "https://www.nps.gov/places/tarleton-s-british-army.htm"
      },
      {
        "label": "John Moncure, The Cowpens Staff Ride and Battlefield Tour (1996), Appendix A, 91 (PDF 95). · Specific reference: O",
        "url": "https://www.armyupress.army.mil/Portals/7/educational-services/staff-rides/StaffRideHB_Cowpens.pdf#page=95"
      }
    ]
  },
  {
    "id": "oob_71st_1st",
    "name": "71st Foot, Fraser's Highlanders, 1st Battalion element",
    "side": "british",
    "kind": "Regular infantry",
    "parent": "Tarleton’s detached corps",
    "role": "Major Archibald McArthur/MacArthur",
    "status": "PASS",
    "notes": "Do not infer entire 71st or exact headcount; separate light companies.",
    "sources": [
      {
        "label": "Banastre Tarleton, A History of the Campaigns of 1780 and 1781, in the Southern Provinces of North America (London: T. Cadell, 1787), 211–223. · Specific reference: T 215–217",
        "url": "https://losthistory.net/bansite/campaigns/campaigns4.html"
      },
      {
        "label": "Roderick Mackenzie, Strictures on Lieutenant-Colonel Tarleton’s History (London: printed for the author, 1787), ii, 79–118. · Specific reference: K 97–100,107–109",
        "url": "https://www.losthistory.net/bansite/src/strictures2.html"
      },
      {
        "label": "Alexander Chesney, Journal of Alexander Chesney, Adjutant to Maj. Patrick Ferguson, ed. Bobby G. Moss (2002), 37–39; compare John Moncure, The Cowpens Staff Ride and Battlefield Tour (Fort Leavenworth, KS: Combat Studies Institute, 1996), 154–155 (PDF 158–159). · Specific reference: C 37–39",
        "url": "https://www.losthistory.net/battleofcamden/chesney_txt.htm"
      },
      {
        "label": "National Park Service, Cowpens Audio Tour Stop 9: The British Army at Cowpens, September 30, 2026. · Specific reference: N",
        "url": "https://www.nps.gov/places/tarleton-s-british-army.htm"
      }
    ]
  },
  {
    "id": "oob_converged_light",
    "name": "Light infantry composite",
    "side": "british",
    "kind": "Mixed regular and provincial companies",
    "parent": "Tarleton’s detached corps",
    "role": "Unknown composite commander",
    "status": "PASS coarse; HOLD exact company count",
    "notes": "T says three companies; K and N distinguish 16th, light companies of both 71st battalions, and PWAR. No forced reconciliation.",
    "sources": [
      {
        "label": "Banastre Tarleton, A History of the Campaigns of 1780 and 1781, in the Southern Provinces of North America (London: T. Cadell, 1787), 211–223. · Specific reference: T 214–216",
        "url": "https://losthistory.net/bansite/campaigns/campaigns4.html"
      },
      {
        "label": "Roderick Mackenzie, Strictures on Lieutenant-Colonel Tarleton’s History (London: printed for the author, 1787), ii, 79–118. · Specific reference: K 112",
        "url": "https://www.losthistory.net/bansite/src/strictures2.html"
      },
      {
        "label": "National Park Service, Cowpens Audio Tour Stop 9: The British Army at Cowpens, September 30, 2026. · Specific reference: N",
        "url": "https://www.nps.gov/places/tarleton-s-british-army.htm"
      }
    ]
  },
  {
    "id": "oob_16th_light",
    "name": "16th Regiment light infantry detachment",
    "side": "british",
    "kind": "Regular infantry",
    "parent": "Converged light infantry (16th Regiment parent)",
    "role": "Unknown",
    "status": "PASS formation",
    "notes": "No verified personal roster.",
    "sources": [
      {
        "label": "Roderick Mackenzie, Strictures on Lieutenant-Colonel Tarleton’s History (London: printed for the author, 1787), ii, 79–118. · Specific reference: K 112",
        "url": "https://www.losthistory.net/bansite/src/strictures2.html"
      },
      {
        "label": "National Park Service, Cowpens Audio Tour Stop 9: The British Army at Cowpens, September 30, 2026. · Specific reference: N",
        "url": "https://www.nps.gov/places/tarleton-s-british-army.htm"
      }
    ]
  },
  {
    "id": "oob_71st_light1",
    "name": "1st Battalion 71st light company",
    "side": "british",
    "kind": "Regular infantry",
    "parent": "Converged light infantry (1/71st parent)",
    "role": "Unknown",
    "status": "PASS formation",
    "notes": "Not double-count 1st Battalion main body.",
    "sources": [
      {
        "label": "Roderick Mackenzie, Strictures on Lieutenant-Colonel Tarleton’s History (London: printed for the author, 1787), ii, 79–118. · Specific reference: K 111 n15,112",
        "url": "https://www.losthistory.net/bansite/src/strictures2.html"
      },
      {
        "label": "National Park Service, Cowpens Audio Tour Stop 9: The British Army at Cowpens, September 30, 2026. · Specific reference: N",
        "url": "https://www.nps.gov/places/tarleton-s-british-army.htm"
      }
    ]
  },
  {
    "id": "oob_71st_light2",
    "name": "2nd Battalion 71st light company",
    "side": "british",
    "kind": "Regular infantry",
    "parent": "Converged light infantry (2/71st parent)",
    "role": "Unknown",
    "status": "PASS formation",
    "notes": "Not whole 2nd Battalion.",
    "sources": [
      {
        "label": "Roderick Mackenzie, Strictures on Lieutenant-Colonel Tarleton’s History (London: printed for the author, 1787), ii, 79–118. · Specific reference: K 111 n15,112",
        "url": "https://www.losthistory.net/bansite/src/strictures2.html"
      },
      {
        "label": "National Park Service, Cowpens Audio Tour Stop 9: The British Army at Cowpens, September 30, 2026. · Specific reference: N",
        "url": "https://www.nps.gov/places/tarleton-s-british-army.htm"
      }
    ]
  },
  {
    "id": "oob_pwar_light",
    "name": "Prince of Wales's American Regiment light company",
    "side": "british",
    "kind": "Provincial infantry",
    "parent": "Converged light infantry (Prince of Wales’s American Regiment parent)",
    "role": "Lieutenant Lindsay; given name HOLD",
    "status": "PASS formation and officer surname",
    "notes": "Original unit rolls needed for full identity.",
    "sources": [
      {
        "label": "Roderick Mackenzie, Strictures on Lieutenant-Colonel Tarleton’s History (London: printed for the author, 1787), ii, 79–118. · Specific reference: K 112 n18",
        "url": "https://www.losthistory.net/bansite/src/strictures2.html"
      },
      {
        "label": "National Park Service, Cowpens Audio Tour Stop 9: The British Army at Cowpens, September 30, 2026. · Specific reference: N",
        "url": "https://www.nps.gov/places/tarleton-s-british-army.htm"
      }
    ]
  },
  {
    "id": "oob_17th_dragoons",
    "name": "17th Light Dragoons detachment",
    "side": "british",
    "kind": "Regular cavalry",
    "parent": "Tarleton’s detached corps",
    "role": "Lieutenant Nettles (Henry in NPS)",
    "status": "PASS",
    "notes": "Not full 17th; no exact personal position.",
    "sources": [
      {
        "label": "Roderick Mackenzie, Strictures on Lieutenant-Colonel Tarleton’s History (London: printed for the author, 1787), ii, 79–118. · Specific reference: K 101,113 n19",
        "url": "https://www.losthistory.net/bansite/src/strictures2.html"
      },
      {
        "label": "National Park Service, Cowpens Audio Tour Stop 9: The British Army at Cowpens, September 30, 2026. · Specific reference: N",
        "url": "https://www.nps.gov/places/tarleton-s-british-army.htm"
      }
    ]
  },
  {
    "id": "oob_royal_artillery",
    "name": "Royal Artillery detachment",
    "side": "british",
    "kind": "Regular artillery",
    "parent": "Tarleton’s detached corps",
    "role": "Unknown",
    "status": "PASS formation",
    "notes": "Do not assign exact crew or coordinates.",
    "sources": [
      {
        "label": "Banastre Tarleton, A History of the Campaigns of 1780 and 1781, in the Southern Provinces of North America (London: T. Cadell, 1787), 211–223. · Specific reference: T 215–218",
        "url": "https://losthistory.net/bansite/campaigns/campaigns4.html"
      },
      {
        "label": "Roderick Mackenzie, Strictures on Lieutenant-Colonel Tarleton’s History (London: printed for the author, 1787), ii, 79–118. · Specific reference: K 96,100,113",
        "url": "https://www.losthistory.net/bansite/src/strictures2.html"
      },
      {
        "label": "National Park Service, Cowpens Audio Tour Stop 9: The British Army at Cowpens, September 30, 2026. · Specific reference: N",
        "url": "https://www.nps.gov/places/tarleton-s-british-army.htm"
      }
    ]
  },
  {
    "id": "oob_local_guides",
    "name": "Local Loyalist guides/scouts",
    "side": "british",
    "kind": "Local support",
    "parent": "Tarleton’s detached corps (local support)",
    "role": "Alexander Chesney",
    "status": "PASS person/role; HOLD group size and combat identity",
    "notes": "NPS approximate count is not nominal roster; separate from formed militia.",
    "sources": [
      {
        "label": "Alexander Chesney, Journal of Alexander Chesney, Adjutant to Maj. Patrick Ferguson, ed. Bobby G. Moss (2002), 37–39; compare John Moncure, The Cowpens Staff Ride and Battlefield Tour (Fort Leavenworth, KS: Combat Studies Institute, 1996), 154–155 (PDF 158–159). · Specific reference: C 37–39",
        "url": "https://www.losthistory.net/battleofcamden/chesney_txt.htm"
      },
      {
        "label": "National Park Service, Cowpens Audio Tour Stop 9: The British Army at Cowpens, September 30, 2026. · Specific reference: N",
        "url": "https://www.nps.gov/places/tarleton-s-british-army.htm"
      }
    ]
  },
  {
    "id": "oob_baggage_guard",
    "name": "Baggage-guard detachment",
    "side": "british",
    "kind": "Composite support",
    "parent": "Tarleton’s baggage guard (off battlefield)",
    "role": "Lt Fraser, 71st, surname only",
    "status": "Attributed; OFF FIELD",
    "notes": "Mackenzie claims separate withdrawal; Tarleton and Cornwallis narrate differently. Keep off battlefield map.",
    "sources": [
      {
        "label": "Roderick Mackenzie, Strictures on Lieutenant-Colonel Tarleton’s History (London: printed for the author, 1787), ii, 79–118. · Specific reference: K 102",
        "url": "https://www.losthistory.net/bansite/src/strictures2.html"
      }
    ]
  }
];
const weather={
  "headline": "Cold at dawn",
  "summary": "Three participant accounts remember cold conditions; one remembered weather tending to rain. Exact temperature, sky cover, fog, and actual precipitation are not established.",
  "observations": [
    {
      "witness": "Thomas Young · 1781-01-17",
      "type": "Eyewitness retrospective memoir; visually checked printed page · battle weather · PASS",
      "claim": "Bitterly cold; soldiers tried to warm their hands.",
      "notes": "Recorded decades later. No degree reading, sky cover or precipitation observation; no claim of frost.",
      "sources": [
        {
          "label": "Thomas Young, “Memoir of Major Thomas Young, a Revolutionary Patriot of South Carolina,” The Orion 3 (October–November 1843), excerpt in John Moncure, The Cowpens Staff Ride and Battlefield Tour (Fort Leavenworth, KS: Combat Studies Institute, 1996), 136, app. C, no. 6. · Moncure printed 136, PDF 140; note 13 printed 158/PDF 161 cites Young 88, 100–102; original Orion folio not independently inspected.",
          "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=140"
        }
      ]
    },
    {
      "witness": "Henry Connelly · 1781-01-17",
      "type": "Eyewitness retrospective sworn declaration; two independent transcriptions of same witness · battle weather · PASS",
      "claim": "Cold; rain threatened in one participant's recollection.",
      "notes": "Likely rain threatening, not confirmed precipitation, cloud ceiling or quantified humidity.",
      "sources": [
        {
          "label": "Henry Connelly, pension declaration, August 15, 1833, W8188, Revolutionary War Pension and Bounty-Land-Warrant Application Files, National Archives, RG 15, M804, roll 627; transcribed and annotated Will Graves, rev. July 2, 2024, 2; also Moncure, 138. · Graves transcript PDF 2; Moncure printed 138/PDF142 spells Connally and 'rainey'; note 14 PDF161 gives August 1, 1833, whereas Graves transcript states August 15. Original manuscript not inspected.",
          "url": "https://revwarapps.org/w8188.pdf#page=2"
        }
      ]
    },
    {
      "witness": "William Neel · 1781-01-17",
      "type": "Eyewitness retrospective supplementary pension declaration · battle weather · PASS",
      "claim": "Cold morning; parade before daylight.",
      "notes": "No thermometer, actual sunrise observation, frost, cloud or precipitation data.",
      "sources": [
        {
          "label": "William Neel, supplementary pension statement, certified March 19, 1836, S15945, Revolutionary War Pension and Bounty-Land-Warrant Application Files, National Archives, RG 15, M804, roll 1804; transcribed C. Leon Harris, rev. September 13, 2012, 2; also Moncure, 144. · Harris transcript PDF 2; Moncure printed 144/PDF148 (visual), note 20 printed 158/PDF161.",
          "url": "https://revwarapps.org/s15945.pdf#page=2"
        }
      ]
    },
    {
      "witness": "Moncure · 1781-01-17",
      "type": "Secondary conflicting interpretations · disputed battle sky · HOLD",
      "claim": "Sky condition uncertain; modern reconstructions disagree.",
      "notes": "Do not render sunny, overcast, fog or actual precipitation as known. Rain threatened as attributed only. NPS glossary does not cite firsthand clear sky evidence. Babits pp79–80 hypothesize mist or low cloud, not a direct observation.",
      "sources": [
        {
          "label": "Moncure, The Cowpens Staff Ride and Battlefield Tour, 51, 63, 67 n.28; National Park Service, “Battle of Cowpens,” accessed December 24, 2026. · Moncure printed 51/PDF58, 63/PDF70, 67 n28/PDF73; https://www.nps.gov/articles/000/battle-of-cowpens.htm (paragraph beginning 'Dawn at the Cowpens').",
          "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=73"
        }
      ]
    },
    {
      "witness": "Charles Cornwallis to Lord Rawdon · 1781-01-12",
      "type": "Contemporaneous dated military correspondence · prebattle regional hydrology · PASS",
      "claim": "Rains impeded campaigns and high Broad River water made even canoe crossing difficult.",
      "notes": "Report refers to Jan12, not measured water level or event-day rain.",
      "sources": [
        {
          "label": "Charles Cornwallis to Lord Rawdon, January 12, 1781, in Moncure, The Cowpens Staff Ride and Battlefield Tour, 180, app. D, letter 4. · Printed 180/PDF182, visually checked.",
          "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=182"
        }
      ]
    },
    {
      "witness": "Charles Cornwallis to Banastre Tarleton · 1781-01-14",
      "type": "Contemporaneous report, hearsay about river level · prebattle regional hydrology · PASS",
      "claim": "By Jan14 Cornwallis had heard Broad River had fallen markedly.",
      "notes": "High Jan12 does not prove same condition Jan17; reported decline does not prove low or fordable then.",
      "sources": [
        {
          "label": "Charles Cornwallis to Banastre Tarleton, Bull Run, January 14, 1781, in Moncure, The Cowpens Staff Ride and Battlefield Tour, 178; also Banastre Tarleton, A History of the Campaigns of 1780 and 1781 in the Southern Provinces of North America (London: T. Cadell, 1787), 248–49. · Moncure 178/PDF180 has apparent year typo 1780, visually checked; Tarleton's publication dates Jan14 1781 p248–49 https://losthistory.net/bansite/campaigns/campaigns4n.html.",
          "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=180"
        }
      ]
    },
    {
      "witness": "Banastre Tarleton to Charles Cornwallis · 1781-01-16",
      "type": "Contemporaneous dispatch from commanding participant · prebattle regional hydrology · PASS",
      "claim": "Tarleton reported delays from the waters.",
      "notes": "Does not establish weather on battle morning.",
      "sources": [
        {
          "label": "Banastre Tarleton to Charles Cornwallis, Pacolet, January 16, 1781, in Moncure, The Cowpens Staff Ride and Battlefield Tour, 179, app. D, letter 15. · Printed 179/PDF181.",
          "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=181"
        }
      ]
    },
    {
      "witness": "Charles Cornwallis to Henry Clinton · 1781-01-18",
      "type": "Contemporaneous near-event command correspondence, not eyewitness to field · campaign regional hydrology · PASS",
      "claim": "Cornwallis reported heavy rains swelling rivers and creeks had impeded the campaign; crossing Broad dangerous with close enemy.",
      "notes": "Does not provide measured river stage, exact precipitation at Cowpens Jan17 or temperature.",
      "sources": [
        {
          "label": "Charles Cornwallis to Henry Clinton, Camp on Turkey Creek, Broad River, January 18, 1781, in Moncure, The Cowpens Staff Ride and Battlefield Tour, 181; also Tarleton, A History of the Campaigns, 250. · Moncure printed 181/PDF183 visually checked; Tarleton printed 250 https://losthistory.net/bansite/campaigns/campaigns4n.html.",
          "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=183"
        }
      ]
    },
    {
      "witness": "William Neel · after 1781-01-17",
      "type": "Eyewitness retrospective pension declaration · postbattle regional hydrology · PASS",
      "claim": "Neel recalled high water, cold rain and want of provisions following battle.",
      "notes": "High waters/cold rains describe later march, cannot make battle-day rainfall claim.",
      "sources": [
        {
          "label": "William Neel, pension declaration, October 29, 1832, S15945, transcribed Harris, 1–2. · Declaration PDF1; supplementary statement certified March19,1836 PDF2.",
          "url": "https://revwarapps.org/s15945.pdf#page=1"
        }
      ]
    },
    {
      "witness": "William Beatty · 1781-01-10",
      "type": "Contemporaneous journal reprinted · prebattle regional weather · PASS",
      "claim": "Heavy rain swelled Pee Dee and small creeks; supply distribution affected Jan11.",
      "notes": "Separate regional location/Jan10 date. Not a Cowpens battlefield observation; Moncure intro identifies Beatty as a participant but journal detachment reports other camp.",
      "sources": [
        {
          "label": "William Beatty, “Journal of Captain William Beatty 1776–1781, of the Maryland Line,” Maryland Historical Magazine, no. 3 (1908): 118–19, excerpt in Moncure, The Cowpens Staff Ride and Battlefield Tour, 99. · Moncure 99/PDF103. Original journal copy not independently examined.",
          "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=103"
        }
      ]
    },
    {
      "witness": "Lawrence E. Babits · 1781-01-17",
      "type": "Secondary scholarly inference · secondary interpretation · PASS",
      "claim": "Babits interprets cold, raw conditions and hypothesizes low temperatures and atmospheric moisture.",
      "notes": "Do not promote inferred degrees, humidity, visibility, mist, wind or precipitation to observation. One inferential premise, Allison, actually concerns the following day.",
      "sources": [
        {
          "label": "Lawrence E. Babits, A Devil of a Whipping: The Battle of Cowpens (Chapel Hill: University of North Carolina Press, 1998), 79–80. · Authorized part2 scan printed pp.79–80, PDF31–32; visually verified.",
          "url": "https://iucat.iu.edu/iun/4615366"
        }
      ]
    },
    {
      "witness": "Hugh Allison · 1781-01-18 (inferred from relative chronology)",
      "type": "Retrospective pension testimony, transcript · off-battlefield weather recollection · PASS",
      "claim": "Hugh Allison recollected seeing what appeared to be two suns on the day after others heard the battle firing.",
      "notes": "Relative date Jan18 inferred; exact location/weather mechanism not established; no humidity measurement.",
      "sources": [
        {
          "label": "Hugh Allison, Revolutionary War pension application R157, declaration April 17, 1833, Maury County, Tennessee, transcribed by Will Graves, rev. October 30, 2013, 2. · Pension transcript PDF2; manuscript not inspected.",
          "url": "https://revwarapps.org/r157.pdf#page=2"
        }
      ]
    },
    {
      "witness": "Lawrence E. Babits · Days preceding 1781-01-17",
      "type": "Secondary terrain/weather reconstruction · antecedent weather context · PASS",
      "claim": "Babits describes intermittent antecedent rain, terrain implications.",
      "notes": "Do not portray rainfall or definite field wetness on Jan17 as observed; contextual only.",
      "sources": [
        {
          "label": "Lawrence E. Babits, A Devil of a Whipping: The Battle of Cowpens (Chapel Hill: University of North Carolina Press, 1998), 63, 65. · Authorized part2 scan printed63/PDF15 and 65/PDF17; visually verified p65.",
          "url": "https://iucat.iu.edu/iun/4615366"
        }
      ]
    }
  ],
  "limits": "No exact temperature, sky condition, actual rainfall, fog, frost or wind reading verified. Heavy rains and high streams hindered the campaign; documented river-level reports varied before the battle. Post-battle crossing records are separate. Babits’s possible low-temperature, cloud/mist and wind interpretation is a secondary inference, not observed battle-day weather; Allison R157 relates to likely January 18 away from battlefield. No weather effect is enacted in the illustration. No measured phase-specific weather changes.",
  "sources": []
};
const artifacts=[
  {
    "title": "Daniel Morgan",
    "caption": "Charles Willson Peale (attributed in Commons metadata) · circa 1794. Later portrait of Morgan; not a depiction of the battle or evidence of his position.",
    "rights": "Public Domain Mark 1.0; faithful reproduction, published before 1931.",
    "image": "morgan_peale.png",
    "alt": "Daniel Morgan",
    "person": "ind_031",
    "sources": [
      {
        "label": "Image source / rights",
        "url": "https://commons.wikimedia.org/wiki/File:Daniel_Morgan.png"
      }
    ]
  },
  {
    "title": "Lieutenant Colonel Sir Banastre Tarleton",
    "caption": "John Raphael Smith after Sir Joshua Reynolds · 1782. Portrait mezzotint published after the battle; not evidence for Tarleton’s exact position or field uniform at Cowpens.",
    "rights": "National Gallery of Art Rosenwald Collection, accession 1943.3.8018; artwork media explicitly public domain.",
    "image": "tarleton_smith.jpg",
    "alt": "Lieutenant Colonel Sir Banastre Tarleton",
    "person": "ind_036",
    "sources": [
      {
        "label": "Image source / rights",
        "url": "https://www.nga.gov/artworks/10514-lieutenant-colonel-sir-banastre-tarleton"
      }
    ]
  },
  {
    "title": "The Battle of Cowpens",
    "caption": "William Tylee Ranney · 1845. Retrospective depiction of the attributed cavalry encounter including an unnamed Black participant. The illustration does not establish the event's exact location, personal identities or choreography.",
    "rights": "Commons Public Domain Mark 1.0, faithful reproduction; checksum verified. Smithsonian catalogue metadata is corroborating record only, not the image source.",
    "image": "ranney_commons.jpg",
    "alt": "The Battle of Cowpens",
    "person": "ind_033",
    "sources": [
      {
        "label": "Image source / rights",
        "url": "https://commons.wikimedia.org/wiki/File:Cowpens.jpg"
      },
      {
        "label": "Museum catalogue record",
        "url": "https://npg.si.edu/object/npg_SC900004"
      }
    ]
  }
];
const additionalRecords=[
  {
    "id": "pilot_cowpens_brit_record_6",
    "name": "Roderick Mackenzie",
    "side": "british",
    "role": "Lieutenant / 71st, self-reported wounded",
    "status": "PASS candidate",
    "notes": "No precise individual position · No live identity merge or battlefield position. Same-surname records require independent identification.",
    "sources": [
      {
        "label": "Roderick Mackenzie, Strictures on Lieutenant-Colonel Tarleton’s History (London: printed for the author, 1787), ii, 79–118. · K ii,95,111 n16",
        "url": "https://www.losthistory.net/bansite/src/strictures2.html"
      }
    ]
  },
  {
    "id": "pilot_cowpens_brit_record_7",
    "name": "Lieutenant Fraser",
    "side": "british",
    "role": "71st baggage guard",
    "status": "Attributed candidate OFF FIELD",
    "notes": "Given name and participation in actual battlefield unknown · No live identity merge or battlefield position. Same-surname records require independent identification.",
    "sources": [
      {
        "label": "Roderick Mackenzie, Strictures on Lieutenant-Colonel Tarleton’s History (London: printed for the author, 1787), ii, 79–118. · K 102",
        "url": "https://www.losthistory.net/bansite/src/strictures2.html"
      }
    ],
    "category": "lead"
  },
  {
    "id": "pilot_cowpens_brit_record_8",
    "name": "Lieutenant Lindsay",
    "side": "british",
    "role": "PWAR officer wounded",
    "status": "PASS surname candidate",
    "notes": "Given name HOLD · No live identity merge or battlefield position. Same-surname records require independent identification.",
    "sources": [
      {
        "label": "Roderick Mackenzie, Strictures on Lieutenant-Colonel Tarleton’s History (London: printed for the author, 1787), ii, 79–118. · K 112 n18",
        "url": "https://www.losthistory.net/bansite/src/strictures2.html"
      }
    ],
    "category": "lead"
  },
  {
    "id": "pilot_cowpens_brit_record_10",
    "name": "Cornet Patterson",
    "side": "british",
    "role": "17th officer",
    "status": "PASS surname candidate",
    "notes": "Given name HOLD · No live identity merge or battlefield position. Same-surname records require independent identification.",
    "sources": [
      {
        "label": "Roderick Mackenzie, Strictures on Lieutenant-Colonel Tarleton’s History (London: printed for the author, 1787), ii, 79–118. · K 113 n19",
        "url": "https://www.losthistory.net/bansite/src/strictures2.html"
      }
    ],
    "category": "lead"
  },
  {
    "id": "pilot_cowpens_brit_record_11",
    "name": "Captain Helyar",
    "side": "british",
    "role": "7th officer",
    "status": "PASS surname candidate",
    "notes": "First name HOLD · No live identity merge or battlefield position. Same-surname records require independent identification.",
    "sources": [
      {
        "label": "Roderick Mackenzie, Strictures on Lieutenant-Colonel Tarleton’s History (London: printed for the author, 1787), ii, 79–118. · K 110 n14",
        "url": "https://www.losthistory.net/bansite/src/strictures2.html"
      }
    ],
    "category": "lead"
  },
  {
    "id": "pilot_cowpens_brit_record_12",
    "name": "Lieutenant Marshal",
    "side": "british",
    "role": "7th officer",
    "status": "PASS surname candidate",
    "notes": "First name/spelling HOLD · No live identity merge or battlefield position. Same-surname records require independent identification.",
    "sources": [
      {
        "label": "Roderick Mackenzie, Strictures on Lieutenant-Colonel Tarleton’s History (London: printed for the author, 1787), ii, 79–118. · K 110 n14",
        "url": "https://www.losthistory.net/bansite/src/strictures2.html"
      }
    ],
    "category": "lead"
  },
  {
    "id": "pilot_cowpens_brit_record_13",
    "name": "Lieutenant Harling",
    "side": "british",
    "role": "7th officer",
    "status": "PASS surname candidate",
    "notes": "First name HOLD · No live identity merge or battlefield position. Same-surname records require independent identification.",
    "sources": [
      {
        "label": "Roderick Mackenzie, Strictures on Lieutenant-Colonel Tarleton’s History (London: printed for the author, 1787), ii, 79–118. · K 110 n14",
        "url": "https://www.losthistory.net/bansite/src/strictures2.html"
      }
    ],
    "category": "lead"
  },
  {
    "id": "pilot_cowpens_brit_record_14",
    "name": "Lieutenant L'Estrange",
    "side": "british",
    "role": "7th officer",
    "status": "PASS surname candidate",
    "notes": "First name HOLD · No live identity merge or battlefield position. Same-surname records require independent identification.",
    "sources": [
      {
        "label": "Roderick Mackenzie, Strictures on Lieutenant-Colonel Tarleton’s History (London: printed for the author, 1787), ii, 79–118. · K 110 n14",
        "url": "https://www.losthistory.net/bansite/src/strictures2.html"
      }
    ],
    "category": "lead"
  },
  {
    "id": "pilot_cowpens_brit_record_15",
    "name": "Lieutenant Macleod (first)",
    "side": "british",
    "role": "71st officer",
    "status": "PASS surname candidate",
    "notes": "Killed per K; separate from second Macleod · No live identity merge or battlefield position. Same-surname records require independent identification.",
    "sources": [
      {
        "label": "Roderick Mackenzie, Strictures on Lieutenant-Colonel Tarleton’s History (London: printed for the author, 1787), ii, 79–118. · K 111 n16",
        "url": "https://www.losthistory.net/bansite/src/strictures2.html"
      }
    ],
    "category": "lead"
  },
  {
    "id": "pilot_cowpens_brit_record_16",
    "name": "Lieutenant Chisholm",
    "side": "british",
    "role": "71st officer",
    "status": "PASS surname candidate",
    "notes": "First name HOLD · No live identity merge or battlefield position. Same-surname records require independent identification.",
    "sources": [
      {
        "label": "Roderick Mackenzie, Strictures on Lieutenant-Colonel Tarleton’s History (London: printed for the author, 1787), ii, 79–118. · K 111 n16",
        "url": "https://www.losthistory.net/bansite/src/strictures2.html"
      }
    ],
    "category": "lead"
  },
  {
    "id": "pilot_cowpens_brit_record_17",
    "name": "Lieutenant Grant",
    "side": "british",
    "role": "71st officer",
    "status": "PASS surname candidate",
    "notes": "First name HOLD · No live identity merge or battlefield position. Same-surname records require independent identification.",
    "sources": [
      {
        "label": "Roderick Mackenzie, Strictures on Lieutenant-Colonel Tarleton’s History (London: printed for the author, 1787), ii, 79–118. · K 111 n16",
        "url": "https://www.losthistory.net/bansite/src/strictures2.html"
      }
    ],
    "category": "lead"
  },
  {
    "id": "pilot_cowpens_brit_record_18",
    "name": "Lieutenant Mackintosh",
    "side": "british",
    "role": "71st officer",
    "status": "PASS surname candidate",
    "notes": "First name HOLD · No live identity merge or battlefield position. Same-surname records require independent identification.",
    "sources": [
      {
        "label": "Roderick Mackenzie, Strictures on Lieutenant-Colonel Tarleton’s History (London: printed for the author, 1787), ii, 79–118. · K 111 n16",
        "url": "https://www.losthistory.net/bansite/src/strictures2.html"
      }
    ],
    "category": "lead"
  },
  {
    "id": "pilot_cowpens_brit_record_19",
    "name": "Lieutenant Flint",
    "side": "british",
    "role": "71st officer",
    "status": "PASS surname candidate",
    "notes": "First name HOLD · No live identity merge or battlefield position. Same-surname records require independent identification.",
    "sources": [
      {
        "label": "Roderick Mackenzie, Strictures on Lieutenant-Colonel Tarleton’s History (London: printed for the author, 1787), ii, 79–118. · K 111 n16",
        "url": "https://www.losthistory.net/bansite/src/strictures2.html"
      }
    ],
    "category": "lead"
  },
  {
    "id": "pilot_cowpens_brit_record_20",
    "name": "Lieutenant Sinclair",
    "side": "british",
    "role": "71st officer",
    "status": "PASS surname candidate",
    "notes": "First name HOLD · No live identity merge or battlefield position. Same-surname records require independent identification.",
    "sources": [
      {
        "label": "Roderick Mackenzie, Strictures on Lieutenant-Colonel Tarleton’s History (London: printed for the author, 1787), ii, 79–118. · K 111 n16",
        "url": "https://www.losthistory.net/bansite/src/strictures2.html"
      }
    ],
    "category": "lead"
  },
  {
    "id": "pilot_cowpens_brit_record_21",
    "name": "Lieutenant Forbes",
    "side": "british",
    "role": "71st officer",
    "status": "PASS surname candidate",
    "notes": "First name HOLD · No live identity merge or battlefield position. Same-surname records require independent identification.",
    "sources": [
      {
        "label": "Roderick Mackenzie, Strictures on Lieutenant-Colonel Tarleton’s History (London: printed for the author, 1787), ii, 79–118. · K 111 n16",
        "url": "https://www.losthistory.net/bansite/src/strictures2.html"
      }
    ],
    "category": "lead"
  },
  {
    "id": "pilot_cowpens_brit_record_22",
    "name": "Lieutenant Macleod (second)",
    "side": "british",
    "role": "71st officer",
    "status": "PASS surname candidate",
    "notes": "Wounded per K; do not merge with first · No live identity merge or battlefield position. Same-surname records require independent identification.",
    "sources": [
      {
        "label": "Roderick Mackenzie, Strictures on Lieutenant-Colonel Tarleton’s History (London: printed for the author, 1787), ii, 79–118. · K 111 n16",
        "url": "https://www.losthistory.net/bansite/src/strictures2.html"
      }
    ],
    "category": "lead"
  },
  {
    "id": "pilot_cowpens_brit_record_24",
    "name": "James Glass",
    "side": "british",
    "role": "Sergeant / British Legion, self-reported captured",
    "status": "PASS candidate self-report",
    "notes": "No precise troop/position; later repayment claim lacked period vouchers · No live identity merge or battlefield position. Same-surname records require independent identification.",
    "sources": [
      {
        "label": "On-Line Institute for Advanced Loyalist Studies, transcription of memorial of Sergeant James Glass. · L",
        "url": "https://royalprovincial.com/military/rhist/britlegn/blmem1.htm"
      },
      {
        "label": "Comptrollers Office, opinion on James Glass memorial, August 8, 1786, digital transcription. · L2",
        "url": "https://royalprovincial.com/military/rhist/britlegn/blmem2.htm"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-028",
    "name": "James McCall",
    "side": "patriot",
    "role": "Colonel as reported · SC State Troops mounted component attached Washington",
    "status": "command corroborated",
    "category": "source",
    "notes": "initial mounted attachment · Hammond recalls armed horsemen under McCall, he had not formal commission yet. Morgan's initial disposition different. Don't double count. · pension; contemporary report; order recollection",
    "sources": [
      {
        "label": "Samuel Hammond. Revolutionary War pension file S21807, NARA RG 15/M804. Transcription, Southern Campaigns American Revolution Pension Statements and Rosters. · declaration 31 Oct 1832, PDF 3 (file p. 9), affidavit Robert Long 10 May 1833 PDF 8–9",
        "url": "https://revwarapps.org/s21807.pdf"
      },
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Morgan to Greene, 19 Jan 1781, pp. 122–125; PDF 126–129",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=126"
      },
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Samuel Hammond recollected/reconstructed order, pp. 131–133; PDF 135–137",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=135"
      },
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Joseph McJunkin memoir, pp. 133–135; PDF 137–139",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=137"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-029",
    "name": "Benjamin Jolly",
    "side": "patriot",
    "role": "Captain/Major per source · Mounted SC militia attached Washington",
    "status": "attachment command reported",
    "category": "source",
    "notes": "cavalry action and pursuit · Young's pension calls him Captain; memoir/park Major. Preserve rank specificity. Babits discusses composite force; infantry command separated by Lt Hughes. · pension; later memoir; NPS",
    "sources": [
      {
        "label": "Thomas Young. Revolutionary War pension file S10309, NARA RG 15/M804. Transcription, Southern Campaigns American Revolution Pension Statements and Rosters. · PDF pp. 1–4; declaration 17 Apr 1838 and earlier affidavits",
        "url": "https://revwarapps.org/s10309.pdf"
      },
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Thomas Young reminiscences, pp. 135–138; PDF 139–142",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=139"
      },
      {
        "label": "National Park Service. Thomas Young. · Cowpens section, cites memoir xx",
        "url": "https://www.nps.gov/articles/000/thomas-young.htm"
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 78, consulted edition scan PDF 30; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-030",
    "name": "James Jackson",
    "side": "patriot",
    "role": "Major; militia brigade major · Georgia militia, Pickens staff/command",
    "status": "documented attributed",
    "category": "source",
    "notes": "prebattle order consultation; postbattle prisoner handover/pursuit · Pickens disputes credit for McArthur surrender; Jackson conveyed him to Morgan. · participant recollections",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Pickens to Henry Lee, 28 Aug 1811, pp. 125–126; PDF 129–130",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=129"
      },
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Samuel Hammond recollected/reconstructed order, pp. 131–133; PDF 135–137",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=135"
      },
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Joseph McJunkin memoir, pp. 133–135; PDF 137–139",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=137"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-031",
    "name": "E. Tate (possibly Captain Edmund Tate)",
    "side": "patriot",
    "role": "Captain candidate · Possibly Edmund Tate temporary battalion",
    "status": "Source-attributed surname; given name HOLD",
    "category": "lead",
    "notes": "main line association · Howard says Tate and Triplett left; Morgan Tate/Buchanan supporting right; Edward/J. Tate labels not interchangeable. Correct candidate forename Edmund; prior Edward unsupported. Distinct James Tate. · Morgan and Howard; Babits map Babits p.76 suggests possibly Captain Edmund Tate; prior Edward not supported.",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Morgan to Greene, 19 Jan 1781, pp. 122–125; PDF 126–129",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=126"
      },
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, John Eager Howard later accounts A/B, pp. 126–131; PDF 130–135",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=130"
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 15, printed p. 108; ADE reader p. 123 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 76, consulted edition scan PDF 28; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-032",
    "name": "J. Tate (possible James Tate)",
    "side": "patriot",
    "role": "as labelled · James Tate Triplett Virginia militia company",
    "status": "Map label; James candidate per Babits p.77; identity HOLD",
    "category": "lead",
    "notes": "later main-line states · First name not resolved; do not merge with E. Tate. Distinct Edmund Tate possible other group command. · secondary map",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 17, printed p. 116; ADE reader p. 129 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 18, printed p. 118; ADE reader p. 131 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 19, printed p. 128; ADE reader p. 140 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 77, consulted edition scan PDF 29; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-033",
    "name": "Patrick Buchanan",
    "side": "patriot",
    "role": "Captain · Augusta Virginia riflemen associated Howard",
    "status": "Named in William Neel’s self-report",
    "category": "source",
    "notes": "main line associated; early disposition source conflict · William Neel names Patrick; map Buchanan may be same, distinct from other names pending. Babits names Patrick; independent Neel supports. · Morgan surname; pension memoir",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Morgan to Greene, 19 Jan 1781, pp. 122–125; PDF 126–129",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=126"
      },
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, William Neel memoir, pp. 144–145; PDF 148–149",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=148"
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 76, consulted edition scan PDF 28; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-034",
    "name": "Wallace",
    "side": "patriot",
    "role": "Captain · Andrew Wallace Virginia Continental company",
    "status": "firsthand commander association",
    "category": "source",
    "notes": "main infantry/redeployment · Howard explicitly regular, not Triplett militia; forename unknown; do not infer personal position. Babits gives Andrew Wallace; Howard surname corroborates. · Howard retrospective",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, John Eager Howard later accounts A/B, pp. 126–131; PDF 130–135",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=130"
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 16, printed p. 110; ADE reader p. 123 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 17, printed p. 116; ADE reader p. 129 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 76, consulted edition scan PDF 28; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-035",
    "name": "Lawson (K.)",
    "side": "patriot",
    "role": "map label · John Lawson Virginia State Troops company candidate",
    "status": "secondary label only; identity HOLD",
    "category": "lead",
    "notes": "map16 as executed · Not identified with SC John Lawson; preserve literal K. marker. Babits gives John Lawson; map marker ambiguous; no merger with SC John Lawson. · secondary",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 16, printed p. 110; ADE reader p. 123 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 76, consulted edition scan PDF 28; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-036",
    "name": "Taylor",
    "side": "patriot",
    "role": "map label · Howard line",
    "status": "secondary label only; identity HOLD",
    "category": "lead",
    "notes": "later main-line states · No personal ID, rank or exact coordinates. · secondary",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 17, printed p. 116; ADE reader p. 129 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 18, printed p. 118; ADE reader p. 131 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 19, printed p. 128; ADE reader p. 140 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-037",
    "name": "Buchanan (map label)",
    "side": "patriot",
    "role": "map label · Howard line",
    "status": "candidate Patrick; HOLD merge",
    "category": "lead",
    "notes": "later main-line states · Patrick supported by Neel; map label itself not conclusive. · secondary",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 17, printed p. 116; ADE reader p. 129 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 18, printed p. 118; ADE reader p. 131 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 19, printed p. 128; ADE reader p. 140 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-038",
    "name": "Anderson (map label)",
    "side": "patriot",
    "role": "map label · Howard line",
    "status": "identity HOLD",
    "category": "lead",
    "notes": "later main-line states · Do not conflate Howard's named Maryland Captain, Thomas Anderson DE or Richard Anderson registry. · secondary",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 17, printed p. 116; ADE reader p. 129 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 18, printed p. 118; ADE reader p. 131 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 19, printed p. 128; ADE reader p. 140 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-039",
    "name": "Mangers",
    "side": "patriot",
    "role": "map label · Nicholas Mangers Howard Continental company",
    "status": "identity HOLD",
    "category": "lead",
    "notes": "later main-line states · Preserve exact map spelling; no full identity asserted. Lieutenant named in Babits; map label crosswalk only. · secondary",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 16, printed p. 110; ADE reader p. 123 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 17, printed p. 116; ADE reader p. 129 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 18, printed p. 118; ADE reader p. 131 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 19, printed p. 128; ADE reader p. 140 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 77, consulted edition scan PDF 29; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-040",
    "name": "Robert Kirkwood",
    "side": "patriot",
    "role": "Captain · Delaware company in Howard light infantry",
    "status": "firsthand named by Seymour; full-name candidate",
    "category": "source",
    "notes": "main-line battle and prisoners · Officer and company present; source chronology distinct from Howard's recollection, not synchronized. · Seymour journal and maps",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Sergeant Major William Seymour journal, pp. 141–142; PDF 145–146",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=145"
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 17, printed p. 116; ADE reader p. 129 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 18, printed p. 118; ADE reader p. 131 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 19, printed p. 128; ADE reader p. 140 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-041",
    "name": "Dobson",
    "side": "patriot",
    "role": "map label · Henry Dobson Howard Continental company",
    "status": "identity HOLD",
    "category": "lead",
    "notes": "later main-line states · No personal pin. Captain named in Babits. · secondary",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 17, printed p. 116; ADE reader p. 129 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 18, printed p. 118; ADE reader p. 131 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 19, printed p. 128; ADE reader p. 140 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 77, consulted edition scan PDF 29; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-042",
    "name": "Combs",
    "side": "patriot",
    "role": "map label · John Combs Triplett Virginia militia company",
    "status": "identity HOLD",
    "category": "lead",
    "notes": "later main-line states · Do not assume Captain John Combs until original roster corroborates. Captain named in Babits. · secondary",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 17, printed p. 116; ADE reader p. 129 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 18, printed p. 118; ADE reader p. 131 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 19, printed p. 128; ADE reader p. 140 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 77, consulted edition scan PDF 29; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-043",
    "name": "Gilmore",
    "side": "patriot",
    "role": "map label · James Gilmore Triplett Virginia militia company",
    "status": "identity HOLD",
    "category": "lead",
    "notes": "later main-line states · No full identity yet. Captain named in Babits. · secondary",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 17, printed p. 116; ADE reader p. 129 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 18, printed p. 118; ADE reader p. 131 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 19, printed p. 128; ADE reader p. 140 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 77, consulted edition scan PDF 29; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-044",
    "name": "Captain Ewing (Howard)",
    "side": "patriot",
    "role": "Captain · Howard light infantry context",
    "status": "firsthand later named",
    "category": "source",
    "notes": "artillery capture context · Distinct from SC militia Ewing; surname only. · Howard later account",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, John Eager Howard later accounts A/B, pp. 126–131; PDF 130–135",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=130"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-045",
    "name": "Captain Anderson (Maryland)",
    "side": "patriot",
    "role": "Captain as described · Howard light infantry context",
    "status": "firsthand later named",
    "category": "source",
    "notes": "artillery capture context · Howard identifies as later general of Montgomery County Maryland; research full name before merging Richard or Thomas. · Howard later account",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, John Eager Howard later accounts A/B, pp. 126–131; PDF 130–135",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=130"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-046",
    "name": "Giles (Morgan staff)",
    "side": "patriot",
    "role": "Major · Morgan aide",
    "status": "contemporary named",
    "category": "source",
    "notes": "assistance during action; dispatches · Not Hugh Giles SC; surname only, personal placement unknown. · Morgan report",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Morgan to Greene, 19 Jan 1781, pp. 122–125; PDF 126–129",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=126"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-047",
    "name": "Brookes (Morgan staff)",
    "side": "patriot",
    "role": "Captain · Morgan brigade major",
    "status": "contemporary named",
    "category": "source",
    "notes": "assistance during action · Surname exact; not proof identity. · Morgan report",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Morgan to Greene, 19 Jan 1781, pp. 122–125; PDF 126–129",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=126"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-048",
    "name": "Baron de Gleabuch / Glaubeck",
    "side": "patriot",
    "role": "volunteer · Morgan corps",
    "status": "contemporary named alias; identity HOLD",
    "category": "lead",
    "notes": "assistance; disputed baggage episode · Howard regarded title as false; maintain alias and no verified biography. · Morgan report; Howard later account",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Morgan to Greene, 19 Jan 1781, pp. 122–125; PDF 126–129",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=126"
      },
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, John Eager Howard later accounts A/B, pp. 126–131; PDF 130–135",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=130"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-049",
    "name": "Captain Donoly",
    "side": "patriot",
    "role": "Captain · Georgia refugees supporting Hammond",
    "status": "planned not verified execution",
    "category": "lead",
    "notes": "initial plan · Plan not independent proof of presence. · Hammond recollected order",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Samuel Hammond recollected/reconstructed order, pp. 131–133; PDF 135–137",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=135"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-050",
    "name": "Captain Beaty",
    "side": "patriot",
    "role": "Captain · SC militia associated Triplett in plan",
    "status": "planned not verified execution",
    "category": "lead",
    "notes": "initial plan · No automatic map or roster addition. · Hammond recollected order",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Samuel Hammond recollected/reconstructed order, pp. 131–133; PDF 135–137",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=135"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-051",
    "name": "William Farr",
    "side": "patriot",
    "role": "Lieutenant Colonel · Brandon SC militia per McJunkin/Hand",
    "status": "attributed",
    "category": "source",
    "notes": "militia; early contact retrospective story · Farr/Fair spelling; source identity independent review. · retrospective memoir and pension association",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Joseph McJunkin memoir, pp. 133–135; PDF 137–139",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=137"
      },
      {
        "label": "Samuel Hand. Revolutionary War pension file W10, NARA RG 15/M804. Transcription, Southern Campaigns American Revolution Pension Statements and Rosters. · 6 Oct 1832 declaration, PDF 1–2",
        "url": "https://revwarapps.org/w10.pdf"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-052",
    "name": "Glenn Anderson",
    "side": "patriot",
    "role": "Colonel as recorded · SC militia under Pickens",
    "status": "attributed retrospective roster only",
    "category": "lead",
    "notes": "battle roster no phase · Do not confuse other Andersons. · McJunkin memoir",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Joseph McJunkin memoir, pp. 133–135; PDF 137–139",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=137"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-053",
    "name": "Henry White",
    "side": "patriot",
    "role": "Major · SC militia under Pickens",
    "status": "attributed retrospective roster only",
    "category": "lead",
    "notes": "battle roster no phase · No exact company or independent verification. · McJunkin memoir",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Joseph McJunkin memoir, pp. 133–135; PDF 137–139",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=137"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-054",
    "name": "John Alexander",
    "side": "patriot",
    "role": "Captain · SC militia under Pickens",
    "status": "attributed retrospective roster only",
    "category": "lead",
    "notes": "battle roster no phase · No precise association. · McJunkin memoir",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Joseph McJunkin memoir, pp. 133–135; PDF 137–139",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=137"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-055",
    "name": "Collins (captain)",
    "side": "patriot",
    "role": "Captain · SC militia under Pickens",
    "status": "attributed retrospective roster only",
    "category": "lead",
    "notes": "battle roster no phase · Distinct from Private James Collins and possible waiter alias. · McJunkin memoir",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Joseph McJunkin memoir, pp. 133–135; PDF 137–139",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=137"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-056",
    "name": "Elder",
    "side": "patriot",
    "role": "Captain · SC militia under Pickens",
    "status": "attributed retrospective roster only",
    "category": "lead",
    "notes": "battle roster no phase · Surname only. · McJunkin memoir",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Joseph McJunkin memoir, pp. 133–135; PDF 137–139",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=137"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-057",
    "name": "Crawford",
    "side": "patriot",
    "role": "Captain · SC militia under Pickens",
    "status": "attributed retrospective roster only",
    "category": "lead",
    "notes": "battle roster no phase · Surname only. · McJunkin memoir",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Joseph McJunkin memoir, pp. 133–135; PDF 137–139",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=137"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-058",
    "name": "Thomas Moore",
    "side": "patriot",
    "role": "Lieutenant · SC militia under Pickens",
    "status": "attributed retrospective roster only",
    "category": "lead",
    "notes": "battle roster no phase · No independent confirmation. · McJunkin memoir",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Joseph McJunkin memoir, pp. 133–135; PDF 137–139",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=137"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-059",
    "name": "Hugh Means",
    "side": "patriot",
    "role": "Lieutenant · SC militia under Pickens",
    "status": "attributed retrospective roster only",
    "category": "lead",
    "notes": "battle roster no phase · No independent confirmation. · McJunkin memoir",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Joseph McJunkin memoir, pp. 133–135; PDF 137–139",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=137"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-060",
    "name": "George Walton",
    "side": "patriot",
    "role": "Captain · Georgia militia per McJunkin",
    "status": "attributed retrospective roster only",
    "category": "lead",
    "notes": "battle roster no phase · No identity crosswalk unverified. · McJunkin memoir",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Joseph McJunkin memoir, pp. 133–135; PDF 137–139",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=137"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-061",
    "name": "Joshua Inman",
    "side": "patriot",
    "role": "Captain · Georgia militia picket",
    "status": "attributed retrospective roster",
    "category": "lead",
    "notes": "picket/vedette surname reported; roster · The name Inman must not automatically merge with Thomas Inman British registry. Babits names captain; distinct British Thomas Inman. · McJunkin memoir",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Joseph McJunkin memoir, pp. 133–135; PDF 137–139",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=137"
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 72, consulted edition scan PDF 24; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-062",
    "name": "John Savage",
    "side": "patriot",
    "role": "militia soldier · Brandon line in McJunkin anecdote",
    "status": "attributed participant",
    "category": "source",
    "notes": "early contact · Specific first shot hearsay/context; no named officer victim inferred. · McJunkin memoir; Young recall of Farr's statement",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Joseph McJunkin memoir, pp. 133–135; PDF 137–139",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=137"
      },
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Thomas Young reminiscences, pp. 135–138; PDF 139–142",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=139"
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · Map 12, printed p. 91; ADE reader p. 106 approximate, authorized copy previously viewed · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-063",
    "name": "Joseph Hughes",
    "side": "patriot",
    "role": "militiaman · Brandon Fair Forest, Jolly company",
    "status": "attributed participant",
    "category": "source",
    "notes": "militia withdrawal anecdote · Young reported later service under Captain Hughes; does not prove rank at Cowpens. Babits says Lt Hughes led Jolly company, placement speculative; later rank distinct. · McJunkin memoir",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Joseph McJunkin memoir, pp. 133–135; PDF 137–139",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=137"
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 75, consulted edition scan PDF 27; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-064",
    "name": "Samuel Clowney",
    "side": "patriot",
    "role": "picket · mounted picket as described by Young",
    "status": "attributed participant",
    "category": "source",
    "notes": "early picket · Reported by Young, who heard Clowney afterwards; no precise location. · Young's retrospective account",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Thomas Young reminiscences, pp. 135–138; PDF 139–142",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=139"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-065",
    "name": "Thomas Anderson",
    "side": "patriot",
    "role": "Lieutenant · Delaware regiment",
    "status": "source witness",
    "category": "source",
    "notes": "battle · Not Richard Anderson, not Maryland Captain Anderson. Moncure notes wording overlaps Kirkwood journal, dependence not independence. · journal",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Thomas Anderson journal, pp. 139–141; PDF 143–145",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=143"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-066",
    "name": "William Seymour",
    "side": "patriot",
    "role": "Sergeant Major · Delaware light infantry context",
    "status": "source witness",
    "category": "source",
    "notes": "battle sequence · Different timing compared to other reports; no coordinates. · journal",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Sergeant Major William Seymour journal, pp. 141–142; PDF 145–146",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=145"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-067",
    "name": "James Kelley",
    "side": "patriot",
    "role": "mounted volunteer · Washington temporary horseman",
    "status": "self-reported participant",
    "category": "source",
    "notes": "battle, aftermath reported · Own horse; unnamed company; pursuit sword story explicitly hearsay; not regular dragoon enlistment. · 1835 pension excerpt",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, James Kelley pension 1835, pp. 142–143; PDF 146–147",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=146"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-068",
    "name": "James Simmons",
    "side": "patriot",
    "role": "Cornet · 3rd Dragoons",
    "status": "participant source witness",
    "category": "source",
    "notes": "cavalry actions, prisoner recovery · Clerk alternates first/second person; artillery capture account contradicts Howard; no exact route. · 1803 supporting statement",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Cornet James Simmons 1803 statement supporting Lawrence Everhart, pp. 143–144; PDF 147–148",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=147"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-069",
    "name": "Lawrence Everhart / Everhard",
    "side": "patriot",
    "role": "Sergeant · Washington regiment per supporting statement",
    "status": "attributed participant",
    "category": "source",
    "notes": "scout and capture; recovery after action · Name spelling variants; source subject distinct from witness. · Simmons 1803 statement",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Cornet James Simmons 1803 statement supporting Lawrence Everhart, pp. 143–144; PDF 147–148",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=147"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-070",
    "name": "Lieutenant Bell",
    "side": "patriot",
    "role": "Lieutenant · Washington regiment",
    "status": "attributed participant",
    "category": "source",
    "notes": "pursuit · Full name unidentified, not synthesized. · Simmons 1803 statement",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Cornet James Simmons 1803 statement supporting Lawrence Everhart, pp. 143–144; PDF 147–148",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=147"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-071",
    "name": "John Baldwin",
    "side": "patriot",
    "role": "Private · Alexander Erwin NC rifle company, Jo. McDowell",
    "status": "self-reported participant",
    "category": "source",
    "notes": "early contact initial instructions; battle · Surname McDowell rank varies. · pension excerpt",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, John Baldwin pension excerpt, p. 144; PDF 148",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=148"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-072",
    "name": "Alexander Erwin",
    "side": "patriot",
    "role": "Captain · NC rifle company under McDowell",
    "status": "attributed by Baldwin",
    "category": "source",
    "notes": "battle company association · No independent full phase evidence. · pension excerpt",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, John Baldwin pension excerpt, p. 144; PDF 148",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=148"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-073",
    "name": "William Neel",
    "side": "patriot",
    "role": "Private · Patrick Buchanan Virginia militia company",
    "status": "self-reported participant",
    "category": "source",
    "notes": "initial disposition, prisoners · Reports militia on right, distinguishes formation traditions. · pension memoir",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, William Neel memoir, pp. 144–145; PDF 148–149",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=148"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-074",
    "name": "James Young",
    "side": "patriot",
    "role": "Sergeant · Patrick Buchanan militia company",
    "status": "roster recollection",
    "category": "lead",
    "notes": "company association only · Not Thomas Young. Event presence unconfirmed individually. · Neel memoir",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, William Neel memoir, pp. 144–145; PDF 148–149",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=148"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-075",
    "name": "James Graham",
    "side": "patriot",
    "role": "Sergeant · Patrick Buchanan militia company",
    "status": "roster recollection",
    "category": "lead",
    "notes": "company association only · Exact presence not independently verified. · Neel memoir",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, William Neel memoir, pp. 144–145; PDF 148–149",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=148"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-076",
    "name": "John Kerr",
    "side": "patriot",
    "role": "private/NCO not resolved · Patrick Buchanan militia company",
    "status": "roster recollection",
    "category": "lead",
    "notes": "company association only · Event presence not independently verified. · Neel memoir",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, William Neel memoir, pp. 144–145; PDF 148–149",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=148"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-077",
    "name": "Nicholas Clark",
    "side": "patriot",
    "role": "private/NCO not resolved · Patrick Buchanan militia company",
    "status": "roster recollection",
    "category": "lead",
    "notes": "company association only · Event presence not independently verified. · Neel memoir",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, William Neel memoir, pp. 144–145; PDF 148–149",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=148"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-078",
    "name": "Louis Courser (?)",
    "side": "patriot",
    "role": "private/NCO not resolved · Patrick Buchanan militia company",
    "status": "roster recollection",
    "category": "lead",
    "notes": "company association only · Uncertain spelling as transcribed. · Neel memoir",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, William Neel memoir, pp. 144–145; PDF 148–149",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=148"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-079",
    "name": "Gilbert Christian",
    "side": "patriot",
    "role": "private/NCO not resolved · Patrick Buchanan militia company",
    "status": "roster recollection",
    "category": "lead",
    "notes": "company association only · Event presence not independently verified. · Neel memoir",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, William Neel memoir, pp. 144–145; PDF 148–149",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=148"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-080",
    "name": "John Bodkin",
    "side": "patriot",
    "role": "private/NCO not resolved · Patrick Buchanan militia company",
    "status": "roster recollection",
    "category": "lead",
    "notes": "company association only · Event presence not independently verified. · Neel memoir",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, William Neel memoir, pp. 144–145; PDF 148–149",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=148"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-081",
    "name": "Ephraim Bates",
    "side": "patriot",
    "role": "private/NCO not resolved · Patrick Buchanan militia company",
    "status": "roster recollection",
    "category": "lead",
    "notes": "company association only · Event presence not independently verified. · Neel memoir",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, William Neel memoir, pp. 144–145; PDF 148–149",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=148"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-082",
    "name": "John Thomas (Virginia)",
    "side": "patriot",
    "role": "Private · James Winn VA company, Triplett battalion context",
    "status": "self-reported participant",
    "category": "source",
    "notes": "initial and main-line action; prisoner march · Not SC Colonel John Thomas Jr.; service start year discrepancy in transcript. · pension excerpt",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Virginia private John Thomas account, p. 145; PDF 149",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=149"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-083",
    "name": "James Winn",
    "side": "patriot",
    "role": "Captain · Virginia militia",
    "status": "company commander attributed; battle presence HOLD",
    "category": "lead",
    "notes": "earlier company service · Reported resignation; Triplett took command of both Fauquier companies. Don't infer presence on battlefield. · Thomas pension",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Virginia private John Thomas account, p. 145; PDF 149",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=149"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-084",
    "name": "William Dearing / Daring",
    "side": "patriot",
    "role": "Lieutenant · Virginia militia Thomas's company",
    "status": "attributed participant",
    "category": "source",
    "notes": "battle wound and death afterwards · Spelling and identity review needed. · Thomas pension excerpt",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Virginia private John Thomas account, p. 145; PDF 149",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=149"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-085",
    "name": "James Collins",
    "side": "patriot",
    "role": "Private · SC militia associated Pickens and Moffitt",
    "status": "self-reported participant",
    "category": "source",
    "notes": "militia contact, withdrawal, reform and fighting · Not Capt Collins; position narrative differs from other descriptions, use attributed only. · memoir",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, James Collins memoir, pp. 145–146; PDF 149–150",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=149"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-086",
    "name": "Moffitt",
    "side": "patriot",
    "role": "unknown · John Moffet Chester/Fairfield company",
    "status": "attributed commander only",
    "category": "source",
    "notes": "militia disposition · First name/rank held. Source Moffet vs Moffitt; identity uncertain. · James Collins memoir",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, James Collins memoir, pp. 145–146; PDF 149–150",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=149"
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 75, consulted edition scan PDF 27; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-087",
    "name": "Henry Wells",
    "side": "patriot",
    "role": "Private · Delaware, previously McKennan company",
    "status": "self-reported participant",
    "category": "source",
    "notes": "general battle; injury · Moncure cautions embellished; claims start 10–11 vs early sunrise reports. Prior company not automatically exact battle assignment. · pension excerpt",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Henry Wells pension excerpt, pp. 147–148; PDF 151–152",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=151"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-088",
    "name": "McKennan",
    "side": "patriot",
    "role": "Captain · Delaware company",
    "status": "prior command only; event HOLD",
    "category": "lead",
    "notes": "prior 1780 service · No Cowpens direct presence proof. · Wells pension excerpt",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, Henry Wells pension excerpt, pp. 147–148; PDF 151–152",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=151"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-089",
    "name": "James Dillard",
    "side": "patriot",
    "role": "Captain · Hayes Little River; Dillard platoon under Ewing in Babits reconstruction",
    "status": "self-report corroborated",
    "category": "source",
    "notes": "battle and gunshot wound; prebattle related recon · Exact company disposition not evidenced; do not equate all regiment movement with his own. Company consolidation and positions inferred; direct pension supports Hayes membership. · pension plus Golding Tinsley affidavit",
    "sources": [
      {
        "label": "James Dillard. Revolutionary War pension file S6797, NARA RG 15/M804. Transcription, Southern Campaigns American Revolution Pension Statements and Rosters. · declaration PDF 2; Tinsley affidavit PDF 3; Long PDF 3–4",
        "url": "https://revwarapps.org/s6797.pdf"
      },
      {
        "label": "Samuel Hammond. Revolutionary War pension file S21807, NARA RG 15/M804. Transcription, Southern Campaigns American Revolution Pension Statements and Rosters. · declaration 31 Oct 1832, PDF 3 (file p. 9), affidavit Robert Long 10 May 1833 PDF 8–9",
        "url": "https://revwarapps.org/s21807.pdf"
      },
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 75, consulted edition scan PDF 27; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-090",
    "name": "Golding Tinsley",
    "side": "patriot",
    "role": "Private · Hayes Little River; John Jones vs Daniel Williams company conflict",
    "status": "self-report and witness corroborated",
    "category": "source",
    "notes": "battle, then march into North Carolina · Long says Captain Daniel Williams, claimant John Jones; keep both source-specific. · pension",
    "sources": [
      {
        "label": "Golding Tinsley. Revolutionary War pension file S18246, NARA RG 15/M804. Transcription, Southern Campaigns American Revolution Pension Statements and Rosters. · 25 Sep 1832 declaration PDF1; amended declaration PDF4; Long affidavits PDF4–5",
        "url": "https://revwarapps.org/s18246.pdf"
      },
      {
        "label": "James Dillard. Revolutionary War pension file S6797, NARA RG 15/M804. Transcription, Southern Campaigns American Revolution Pension Statements and Rosters. · declaration PDF 2; Tinsley affidavit PDF 3; Long PDF 3–4",
        "url": "https://revwarapps.org/s6797.pdf"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-091",
    "name": "Robert Long",
    "side": "patriot",
    "role": "militiaman · Captain Ewing, Hayes Little River",
    "status": "self-report in Hammond and Tinsley affidavits",
    "category": "source",
    "notes": "battle center line right wing claimed; aftermath · Pension transcription of own testimony reviewed; original manuscript not inspected; Thomas Anderson and Long descriptions differ; no geolocation. · 1833 and 1832/37 affidavits",
    "sources": [
      {
        "label": "Samuel Hammond. Revolutionary War pension file S21807, NARA RG 15/M804. Transcription, Southern Campaigns American Revolution Pension Statements and Rosters. · declaration 31 Oct 1832, PDF 3 (file p. 9), affidavit Robert Long 10 May 1833 PDF 8–9",
        "url": "https://revwarapps.org/s21807.pdf"
      },
      {
        "label": "Golding Tinsley. Revolutionary War pension file S18246, NARA RG 15/M804. Transcription, Southern Campaigns American Revolution Pension Statements and Rosters. · 25 Sep 1832 declaration PDF1; amended declaration PDF4; Long affidavits PDF4–5",
        "url": "https://revwarapps.org/s18246.pdf"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-092",
    "name": "Ewing (Hayes company)",
    "side": "patriot",
    "role": "Captain · Hayes Little River",
    "status": "attributed commander; first name HOLD",
    "category": "lead",
    "notes": "battle center line reported · Earlier same affidavit names Samuel Ewing; do not merge James/Samuel without corroboration. · Robert Long affidavit",
    "sources": [
      {
        "label": "Samuel Hammond. Revolutionary War pension file S21807, NARA RG 15/M804. Transcription, Southern Campaigns American Revolution Pension Statements and Rosters. · declaration 31 Oct 1832, PDF 3 (file p. 9), affidavit Robert Long 10 May 1833 PDF 8–9",
        "url": "https://revwarapps.org/s21807.pdf"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-093",
    "name": "John Jones",
    "side": "patriot",
    "role": "Captain · Hayes Little River",
    "status": "attributed by Tinsley; company conflict",
    "category": "source",
    "notes": "battle relationship reported · Long says Daniel Williams instead. No exact position. · pension",
    "sources": [
      {
        "label": "Golding Tinsley. Revolutionary War pension file S18246, NARA RG 15/M804. Transcription, Southern Campaigns American Revolution Pension Statements and Rosters. · 25 Sep 1832 declaration PDF1; amended declaration PDF4; Long affidavits PDF4–5",
        "url": "https://revwarapps.org/s18246.pdf"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-094",
    "name": "Daniel Williams",
    "side": "patriot",
    "role": "Captain · Hayes Little River",
    "status": "attributed by Long; company conflict",
    "category": "source",
    "notes": "battle relationship reported · Tinsley own declaration says John Jones; separate. · pension affidavit",
    "sources": [
      {
        "label": "Golding Tinsley. Revolutionary War pension file S18246, NARA RG 15/M804. Transcription, Southern Campaigns American Revolution Pension Statements and Rosters. · 25 Sep 1832 declaration PDF1; amended declaration PDF4; Long affidavits PDF4–5",
        "url": "https://revwarapps.org/s18246.pdf"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-095",
    "name": "William Wilson",
    "side": "patriot",
    "role": "Captain · NC rifle militia",
    "status": "reported by widow and witnesses",
    "category": "source",
    "notes": "battle and slight wound attributed · Widow uncertain; Hugh Robinson appears to report remembered statements; no exact placement or proof John Todd position. · pension claims by others",
    "sources": [
      {
        "label": "William Wilson. Revolutionary War pension file W1116, NARA RG 15/M804. Transcription, Southern Campaigns American Revolution Pension Statements and Rosters. · widow 19 Nov 1838 PDF1; Hugh Robinson PDF3–4; Mitchell hearsay PDF5",
        "url": "https://revwarapps.org/w1116.pdf"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-096",
    "name": "John Todd",
    "side": "patriot",
    "role": "Lieutenant · William Wilson rifle company",
    "status": "third-party reported",
    "category": "source",
    "notes": "battle relationship only · Hugh Robinson specifically named; no direct first-person. · widow pension witness",
    "sources": [
      {
        "label": "William Wilson. Revolutionary War pension file W1116, NARA RG 15/M804. Transcription, Southern Campaigns American Revolution Pension Statements and Rosters. · widow 19 Nov 1838 PDF1; Hugh Robinson PDF3–4; Mitchell hearsay PDF5",
        "url": "https://revwarapps.org/w1116.pdf"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-097",
    "name": "Daniel Bryson",
    "side": "patriot",
    "role": "Captain · NC rifle company; no fixed regiment claimed",
    "status": "self-reported participant",
    "category": "source",
    "notes": "battle right of line as claimed; prisoners · 1820s/1830s memory, commission date varies and authority disputed; do not assign precise formation. · pension",
    "sources": [
      {
        "label": "Daniel Bryson. Revolutionary War pension file W5940, NARA RG 15/M804. Transcription, Southern Campaigns American Revolution Pension Statements and Rosters. · PDF1, 4–5, commission/date qualification PDF5–6",
        "url": "https://revwarapps.org/w5940.pdf"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-098",
    "name": "Andrew Ferguson",
    "side": "patriot",
    "role": "militiaman · Captain William Harris / Col William McCormick most of service",
    "status": "self-reported participant with chronological issues; NPS documented",
    "category": "source",
    "notes": "general battle · Says victory before reaching Cowpens, names Marion, Morgan at Kings Mountain; attribution only, rank/phase held. · pension; NPS",
    "sources": [
      {
        "label": "Andrew Ferguson. Revolutionary War pension file S32243, NARA RG 15/M804. Transcription, Southern Campaigns American Revolution Pension Statements and Rosters. · 15 Aug 1838 declaration, PDF1–2",
        "url": "https://revwarapps.org/s32243.pdf"
      },
      {
        "label": "National Park Service. Patriot Minorities at the Battle of Cowpens. Updated January 26, 2022. · Research list and individual summaries; secondary",
        "url": "https://www.nps.gov/cowp/learn/historyculture/patriot-minorities-at-the-battle-of-cowpens.htm"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-099",
    "name": "Andrew Peeleg",
    "side": "patriot",
    "role": "related veteran candidate · unknown",
    "status": "NPS-documented research lead",
    "category": "lead",
    "notes": "event presence attributed; no phase · Father relationship claimed by Ferguson, not direct proof of battlefield role. · NPS research list, Ferguson pension father mention",
    "sources": [
      {
        "label": "National Park Service. Patriot Minorities at the Battle of Cowpens. Updated January 26, 2022. · Research list and individual summaries; secondary",
        "url": "https://www.nps.gov/cowp/learn/historyculture/patriot-minorities-at-the-battle-of-cowpens.htm"
      },
      {
        "label": "Andrew Ferguson. Revolutionary War pension file S32243, NARA RG 15/M804. Transcription, Southern Campaigns American Revolution Pension Statements and Rosters. · 15 Aug 1838 declaration, PDF1–2",
        "url": "https://revwarapps.org/s32243.pdf"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-100",
    "name": "James Anderson (Asher Crockett)",
    "side": "patriot",
    "role": "unknown · unknown",
    "status": "NPS-documented research lead",
    "category": "lead",
    "notes": "event participation attributed · Not other Anderson identities. · NPS teacher material",
    "sources": [
      {
        "label": "National Park Service. Unsung Patriots: African-Americans at the Battle of Cowpens. · Primary source identification lead; secondary",
        "url": "https://www.nps.gov/teachers/classrooms/unsung-patriots-african-americans-at-the-battle-of-cowpens.htm"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-101",
    "name": "Julius Cesar",
    "side": "patriot",
    "role": "unknown · unknown",
    "status": "NPS-documented research lead",
    "category": "lead",
    "notes": "event participation attributed · Original pension/registry join pending. · NPS public research",
    "sources": [
      {
        "label": "National Park Service. Patriot Minorities at the Battle of Cowpens. Updated January 26, 2022. · Research list and individual summaries; secondary",
        "url": "https://www.nps.gov/cowp/learn/historyculture/patriot-minorities-at-the-battle-of-cowpens.htm"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-102",
    "name": "Lemerick Farr",
    "side": "patriot",
    "role": "unknown · unknown",
    "status": "NPS-documented research lead",
    "category": "lead",
    "notes": "event participation attributed · Distinct from William Farr; link unproven. · NPS public research",
    "sources": [
      {
        "label": "National Park Service. Patriot Minorities at the Battle of Cowpens. Updated January 26, 2022. · Research list and individual summaries; secondary",
        "url": "https://www.nps.gov/cowp/learn/historyculture/patriot-minorities-at-the-battle-of-cowpens.htm"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-103",
    "name": "Fortune Freeman",
    "side": "patriot",
    "role": "unknown · unknown",
    "status": "NPS-documented research lead",
    "category": "lead",
    "notes": "event participation attributed · Original pension and lineage pending. · NPS public research",
    "sources": [
      {
        "label": "National Park Service. Patriot Minorities at the Battle of Cowpens. Updated January 26, 2022. · Research list and individual summaries; secondary",
        "url": "https://www.nps.gov/cowp/learn/historyculture/patriot-minorities-at-the-battle-of-cowpens.htm"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-104",
    "name": "Gideon Griffen",
    "side": "patriot",
    "role": "unknown · unknown",
    "status": "NPS-documented research lead",
    "category": "lead",
    "notes": "event participation attributed · Harris names service association; phase held. · NPS public research",
    "sources": [
      {
        "label": "National Park Service. Patriot Minorities at the Battle of Cowpens. Updated January 26, 2022. · Research list and individual summaries; secondary",
        "url": "https://www.nps.gov/cowp/learn/historyculture/patriot-minorities-at-the-battle-of-cowpens.htm"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-105",
    "name": "Morgan Griffen",
    "side": "patriot",
    "role": "unknown · unknown",
    "status": "NPS-documented research lead",
    "category": "lead",
    "notes": "event participation attributed · Harris names service association; phase held. · NPS public research",
    "sources": [
      {
        "label": "National Park Service. Patriot Minorities at the Battle of Cowpens. Updated January 26, 2022. · Research list and individual summaries; secondary",
        "url": "https://www.nps.gov/cowp/learn/historyculture/patriot-minorities-at-the-battle-of-cowpens.htm"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-106",
    "name": "Drury Harris",
    "side": "patriot",
    "role": "unknown · unknown",
    "status": "NPS-documented research lead",
    "category": "lead",
    "notes": "event participation attributed · Edward Harris cousin relationship reported, original pending. · NPS public research",
    "sources": [
      {
        "label": "National Park Service. Patriot Minorities at the Battle of Cowpens. Updated January 26, 2022. · Research list and individual summaries; secondary",
        "url": "https://www.nps.gov/cowp/learn/historyculture/patriot-minorities-at-the-battle-of-cowpens.htm"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-107",
    "name": "Edward Harris",
    "side": "patriot",
    "role": "militia after earlier SC 3rd Regiment · unknown battle formation",
    "status": "NPS-documented research lead",
    "category": "lead",
    "notes": "event participation attributed · Earlier Richard Brown/Colonel Thompson not established as Cowpens command. · NPS summarizes pension",
    "sources": [
      {
        "label": "National Park Service. Patriot Minorities at the Battle of Cowpens. Updated January 26, 2022. · Research list and individual summaries; secondary",
        "url": "https://www.nps.gov/cowp/learn/historyculture/patriot-minorities-at-the-battle-of-cowpens.htm"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-108",
    "name": "Allen Jeffers",
    "side": "patriot",
    "role": "unknown · unknown",
    "status": "NPS-documented research lead",
    "category": "lead",
    "notes": "event participation attributed · Harris says service together, original pending. · NPS public research",
    "sources": [
      {
        "label": "National Park Service. Patriot Minorities at the Battle of Cowpens. Updated January 26, 2022. · Research list and individual summaries; secondary",
        "url": "https://www.nps.gov/cowp/learn/historyculture/patriot-minorities-at-the-battle-of-cowpens.htm"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-109",
    "name": "Berry Jeffers",
    "side": "patriot",
    "role": "unknown · unknown",
    "status": "NPS-documented research lead",
    "category": "lead",
    "notes": "event participation attributed · Brother Osborne claimed; original pending. · NPS public research",
    "sources": [
      {
        "label": "National Park Service. Patriot Minorities at the Battle of Cowpens. Updated January 26, 2022. · Research list and individual summaries; secondary",
        "url": "https://www.nps.gov/cowp/learn/historyculture/patriot-minorities-at-the-battle-of-cowpens.htm"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-110",
    "name": "Osborne Jeffers",
    "side": "patriot",
    "role": "unknown · unknown",
    "status": "NPS-documented research lead",
    "category": "lead",
    "notes": "event participation attributed · Brother Berry claimed; original pending. · NPS public research",
    "sources": [
      {
        "label": "National Park Service. Patriot Minorities at the Battle of Cowpens. Updated January 26, 2022. · Research list and individual summaries; secondary",
        "url": "https://www.nps.gov/cowp/learn/historyculture/patriot-minorities-at-the-battle-of-cowpens.htm"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-111",
    "name": "Dick Pickens",
    "side": "patriot",
    "role": "servant · Andrew Pickens household",
    "status": "NPS attributed noncombatant; original pending",
    "category": "lead",
    "notes": "rear and aftermath reported · Do not label as combatant or soldier or actual location. · NPS public research",
    "sources": [
      {
        "label": "National Park Service. Patriot Minorities at the Battle of Cowpens. Updated January 26, 2022. · Research list and individual summaries; secondary",
        "url": "https://www.nps.gov/cowp/learn/historyculture/patriot-minorities-at-the-battle-of-cowpens.htm"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-112",
    "name": "Record Primes / Primus Record",
    "side": "patriot",
    "role": "prior serviceman/waiter · unknown battle formation",
    "status": "rejected pension reported by NPS",
    "category": "lead",
    "notes": "event participation claimed; not verified · Denial for insufficient proof of months; cannot confirm event attachment. · NPS summary",
    "sources": [
      {
        "label": "National Park Service. Patriot Minorities at the Battle of Cowpens. Updated January 26, 2022. · Research list and individual summaries; secondary",
        "url": "https://www.nps.gov/cowp/learn/historyculture/patriot-minorities-at-the-battle-of-cowpens.htm"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-113",
    "name": "Thomas Tayac / Tyac",
    "side": "patriot",
    "role": "Maryland soldier, captivity and return reported · Maryland-Delaware unit (reported rejoin)",
    "status": "NPS attributed with uncertain allegiance/event interpretation",
    "category": "lead",
    "notes": "possible post-action rejoining only · Do not assign Patriot or British rank/position at battle from inference. · NPS research; Babits personal communication referenced",
    "sources": [
      {
        "label": "National Park Service. Other Resources, Cowpens National Battlefield. · Native-American section and nn. 38–39",
        "url": "https://www.nps.gov/cowp/learn/education/otherresources.htm"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-114",
    "name": "Unnamed waiter in Washington story",
    "side": "patriot",
    "role": "waiter · Washington association reported",
    "status": "unidentified participant; name HOLD",
    "category": "lead",
    "notes": "after cavalry engagement according to Howard · Ball/Collins/Collin not documented; no identity/race asserted. · Howard later account; NPS explicit gap",
    "sources": [
      {
        "label": "Moncure, John. The Cowpens Staff Ride and Battlefield Tour. Fort Leavenworth, KS: Combat Studies Institute, US Army Command and General Staff College, 1996. · Appendix C, John Eager Howard later accounts A/B, pp. 126–131; PDF 130–135",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=130"
      },
      {
        "label": "National Park Service. Patriot Minorities at the Battle of Cowpens. Updated January 26, 2022. · Research list and individual summaries; secondary",
        "url": "https://www.nps.gov/cowp/learn/historyculture/patriot-minorities-at-the-battle-of-cowpens.htm"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-115",
    "name": "William Beamer / Beemer",
    "side": "patriot",
    "role": "unknown · Roebuck Regiment after battle, per records cited by NPS",
    "status": "tradition only; presence HOLD",
    "category": "lead",
    "notes": "none established · Recorded dates July 1781–May 1782 after battle; do not treat tradition as proof. · NPS research and audited account lead",
    "sources": [
      {
        "label": "National Park Service. Other Resources, Cowpens National Battlefield. · Native-American section and nn. 38–39",
        "url": "https://www.nps.gov/cowp/learn/education/otherresources.htm"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-116",
    "name": "Leonard Anderson",
    "side": "patriot",
    "role": "Lieutenant · Continental Dragoons picket",
    "status": "Babits source-attributed named candidate; identity crosswalk HOLD",
    "category": "lead",
    "notes": "Initial dispositions / command hierarchy described · Distinct from other Andersons. · Secondary reconstruction from cited participant sources; original not independently inspected",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 72, consulted edition scan PDF 24; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-117",
    "name": "Joseph Pickens",
    "side": "patriot",
    "role": "Captain · Hammond rifle detachment of McCall SC State Troops",
    "status": "Babits source-attributed named candidate; identity crosswalk HOLD",
    "category": "lead",
    "notes": "Initial dispositions / command hierarchy described · Distinct Andrew Pickens. · Secondary reconstruction from cited participant sources; original not independently inspected",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 73, consulted edition scan PDF 25; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-118",
    "name": "Beal",
    "side": "patriot",
    "role": "Captain · Hammond rifle detachment of McCall SC State Troops",
    "status": "Babits source-attributed named candidate; identity crosswalk HOLD",
    "category": "lead",
    "notes": "Initial dispositions / command hierarchy described · Surname only, not Beatty. · Secondary reconstruction from cited participant sources; original not independently inspected",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 73, consulted edition scan PDF 25; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-119",
    "name": "William Harris",
    "side": "patriot",
    "role": "Captain · Hayes Little River company",
    "status": "Babits source-attributed named candidate; identity crosswalk HOLD",
    "category": "lead",
    "notes": "Initial dispositions / command hierarchy described · Distinct identity check with Ferguson pension. · Secondary reconstruction from cited participant sources; original not independently inspected",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 75, consulted edition scan PDF 27; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-120",
    "name": "Robert Anderson",
    "side": "patriot",
    "role": "Captain · Brandon Fair Forest company",
    "status": "Babits source-attributed named candidate; identity crosswalk HOLD",
    "category": "lead",
    "notes": "Initial dispositions / command hierarchy described · Not Richard, Thomas, Glenn Anderson. · Secondary reconstruction from cited participant sources; original not independently inspected",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 75, consulted edition scan PDF 27; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-121",
    "name": "Robert Montgomery",
    "side": "patriot",
    "role": "Captain · Brandon Fair Forest company",
    "status": "Babits source-attributed named candidate; identity crosswalk HOLD",
    "category": "lead",
    "notes": "Initial dispositions / command hierarchy described · Subjective arrangement. · Secondary reconstruction from cited participant sources; original not independently inspected",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 75, consulted edition scan PDF 27; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-122",
    "name": "John Thompson",
    "side": "patriot",
    "role": "Captain · Brandon Fair Forest company",
    "status": "Babits source-attributed named candidate; identity crosswalk HOLD",
    "category": "lead",
    "notes": "Initial dispositions / command hierarchy described · Subjective arrangement. · Secondary reconstruction from cited participant sources; original not independently inspected",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 75, consulted edition scan PDF 27; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-123",
    "name": "William Grant Sr.",
    "side": "patriot",
    "role": "Captain · Brandon Fair Forest company",
    "status": "Babits source-attributed named candidate; identity crosswalk HOLD",
    "category": "lead",
    "notes": "Initial dispositions / command hierarchy described · Subjective arrangement. · Secondary reconstruction from cited participant sources; original not independently inspected",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 75, consulted edition scan PDF 27; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-124",
    "name": "Dennis Tramell",
    "side": "patriot",
    "role": "Captain · Roebuck Spartan Battalion company",
    "status": "Babits source-attributed named candidate; identity crosswalk HOLD",
    "category": "lead",
    "notes": "Initial dispositions / command hierarchy described · Not Dennis Feaster. · Secondary reconstruction from cited participant sources; original not independently inspected",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 75, consulted edition scan PDF 27; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-125",
    "name": "George Roebuck",
    "side": "patriot",
    "role": "Captain · Roebuck Spartan Battalion company",
    "status": "Babits source-attributed named candidate; identity crosswalk HOLD",
    "category": "lead",
    "notes": "Initial dispositions / command hierarchy described · Babits reports Benjamin brother, kin pending. · Secondary reconstruction from cited participant sources; original not independently inspected",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 75, consulted edition scan PDF 27; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-126",
    "name": "Major Parson",
    "side": "patriot",
    "role": "Captain · Roebuck Spartan Battalion company",
    "status": "Babits source-attributed named candidate; identity crosswalk HOLD",
    "category": "lead",
    "notes": "Initial dispositions / command hierarchy described · Major is name label, not rank. · Secondary reconstruction from cited participant sources; original not independently inspected",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 75, consulted edition scan PDF 27; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-127",
    "name": "Andrew Barry",
    "side": "patriot",
    "role": "Captain · Thomas Spartan Battalion company",
    "status": "Babits source-attributed named candidate; identity crosswalk HOLD",
    "category": "lead",
    "notes": "Initial dispositions / command hierarchy described · No exact personal location. · Secondary reconstruction from cited participant sources; original not independently inspected",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 76, consulted edition scan PDF 28; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-128",
    "name": "John Collins",
    "side": "patriot",
    "role": "Captain · Thomas Spartan Battalion company",
    "status": "Babits source-attributed named candidate; identity crosswalk HOLD",
    "category": "lead",
    "notes": "Initial dispositions / command hierarchy described · Not private James Collins or unnamed waiter. · Secondary reconstruction from cited participant sources; original not independently inspected",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 76, consulted edition scan PDF 28; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-129",
    "name": "Thomas Farrow",
    "side": "patriot",
    "role": "Captain · Thomas Spartan Battalion company",
    "status": "Babits source-attributed named candidate; identity crosswalk HOLD",
    "category": "lead",
    "notes": "Initial dispositions / command hierarchy described · No exact personal location. · Secondary reconstruction from cited participant sources; original not independently inspected",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 76, consulted edition scan PDF 28; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-130",
    "name": "John Files Sr.",
    "side": "patriot",
    "role": "Captain · Thomas Spartan Battalion company",
    "status": "Babits source-attributed named candidate; identity crosswalk HOLD",
    "category": "lead",
    "notes": "Initial dispositions / command hierarchy described · No exact personal location. · Secondary reconstruction from cited participant sources; original not independently inspected",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 76, consulted edition scan PDF 28; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-131",
    "name": "Beatty",
    "side": "patriot",
    "role": "possible commander · Burke County NC militia company with Triplett",
    "status": "Babits source-attributed named candidate; identity crosswalk HOLD",
    "category": "lead",
    "notes": "Initial dispositions / command hierarchy described · Explicitly probable; don't equate Beal or Beaty. · Secondary reconstruction from cited participant sources; original not independently inspected",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 77, consulted edition scan PDF 29; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-132",
    "name": "Benjamin Martin",
    "side": "patriot",
    "role": "First Sergeant · Combs Virginia company",
    "status": "Babits source-attributed named candidate; identity crosswalk HOLD",
    "category": "lead",
    "notes": "Initial dispositions / command hierarchy described · Own account quoted by Babits; original not retrieved. · Secondary reconstruction from cited participant sources; original not independently inspected",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 77, consulted edition scan PDF 29; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-133",
    "name": "Lieutenant Ewen",
    "side": "patriot",
    "role": "Lieutenant · Maryland troops context",
    "status": "Babits source-attributed named candidate; identity crosswalk HOLD",
    "category": "lead",
    "notes": "Initial dispositions / command hierarchy described · Named by Martin; distinct SC Ewing. · Secondary reconstruction from cited participant sources; original not independently inspected",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 77, consulted edition scan PDF 29; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-134",
    "name": "William Parsons",
    "side": "patriot",
    "role": "Captain · 3rd Continental Light Dragoons",
    "status": "Babits source-attributed named candidate; identity crosswalk HOLD",
    "category": "lead",
    "notes": "Initial dispositions / command hierarchy described · Arrangement inferred from seniority. · Secondary reconstruction from cited participant sources; original not independently inspected",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 78, consulted edition scan PDF 30; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-135",
    "name": "Churchill Jones",
    "side": "patriot",
    "role": "Captain · 3rd Continental Light Dragoons",
    "status": "Babits source-attributed named candidate; identity crosswalk HOLD",
    "category": "lead",
    "notes": "Initial dispositions / command hierarchy described · Arrangement inferred from seniority. · Secondary reconstruction from cited participant sources; original not independently inspected",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 78, consulted edition scan PDF 30; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-136",
    "name": "William Barrett",
    "side": "patriot",
    "role": "Captain · 3rd Continental Light Dragoons",
    "status": "Babits source-attributed named candidate; identity crosswalk HOLD",
    "category": "lead",
    "notes": "Initial dispositions / command hierarchy described · Arrangement inferred from seniority. · Secondary reconstruction from cited participant sources; original not independently inspected",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 78, consulted edition scan PDF 30; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  },
  {
    "id": "pilot_cowpens_pat-137",
    "name": "James Call",
    "side": "patriot",
    "role": "Major · 3rd Continental Light Dragoons",
    "status": "Babits source-attributed named candidate; identity crosswalk HOLD",
    "category": "lead",
    "notes": "Initial dispositions / command hierarchy described · Distinct from James McCall. · Secondary reconstruction from cited participant sources; original not independently inspected",
    "sources": [
      {
        "label": "Babits, Lawrence E. A Devil of a Whipping: The Battle of Cowpens. Chapel Hill: University of North Carolina Press, 1998. · p. 78, consulted edition scan PDF 30; exact printed folio OCR inspected; attributed reconstruction · No direct link verified",
        "url": ""
      }
    ]
  }
];
const derivativeLeads=[
  {
    "id": "pilot_cowpens_pow_lead_0",
    "name": "Thomas Segwick",
    "role": "Trumpeter · Sandford's Troop",
    "status": "CANDIDATE date-only derivative; exact battle and original manuscript pending",
    "notes": "Muster return 25 October–24 December 1781 gives 17 January 1781 (capture; Elias Jones death) · October–December unit assignment is not necessarily January company placement. No coordinates. Search-index transcriptions consulted; open original inaccessible.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.royalprovincial.com/military/musters/britlegn/blsand1.htm"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_1",
    "name": "Stophel Slauter",
    "role": " · Sandford's Troop",
    "status": "CANDIDATE date-only derivative; exact battle and original manuscript pending",
    "notes": "Muster return 25 October–24 December 1781 gives 17 January 1781 (capture; Elias Jones death) · October–December unit assignment is not necessarily January company placement. No coordinates. Search-index transcriptions consulted; open original inaccessible.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.royalprovincial.com/military/musters/britlegn/blsand1.htm"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_2",
    "name": "Thomas Berin",
    "role": " · Sandford's Troop",
    "status": "CANDIDATE date-only derivative; exact battle and original manuscript pending",
    "notes": "Muster return 25 October–24 December 1781 gives 17 January 1781 (capture; Elias Jones death) · October–December unit assignment is not necessarily January company placement. No coordinates. Search-index transcriptions consulted; open original inaccessible.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.royalprovincial.com/military/musters/britlegn/blsand1.htm"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_3",
    "name": "John Curtis",
    "role": " · Sandford's Troop",
    "status": "CANDIDATE date-only derivative; exact battle and original manuscript pending",
    "notes": "Muster return 25 October–24 December 1781 gives 17 January 1781 (capture; Elias Jones death) · October–December unit assignment is not necessarily January company placement. No coordinates. Search-index transcriptions consulted; open original inaccessible.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.royalprovincial.com/military/musters/britlegn/blsand1.htm"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_4",
    "name": "Christopher Burns",
    "role": " · Sandford's Troop",
    "status": "CANDIDATE date-only derivative; exact battle and original manuscript pending",
    "notes": "Muster return 25 October–24 December 1781 gives 17 January 1781 (capture; Elias Jones death) · October–December unit assignment is not necessarily January company placement. No coordinates. Search-index transcriptions consulted; open original inaccessible.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.royalprovincial.com/military/musters/britlegn/blsand1.htm"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_5",
    "name": "Ambrose Bray",
    "role": " · Sandford's Troop",
    "status": "CANDIDATE date-only derivative; exact battle and original manuscript pending",
    "notes": "Muster return 25 October–24 December 1781 gives 17 January 1781 (capture; Elias Jones death) · October–December unit assignment is not necessarily January company placement. No coordinates. Search-index transcriptions consulted; open original inaccessible.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.royalprovincial.com/military/musters/britlegn/blsand1.htm"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_6",
    "name": "Timothy Goweny",
    "role": " · Sandford's Troop",
    "status": "CANDIDATE date-only derivative; exact battle and original manuscript pending",
    "notes": "Muster return 25 October–24 December 1781 gives 17 January 1781 (capture; Elias Jones death) · October–December unit assignment is not necessarily January company placement. No coordinates. Search-index transcriptions consulted; open original inaccessible.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.royalprovincial.com/military/musters/britlegn/blsand1.htm"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_7",
    "name": "William Brookes",
    "role": " · Sandford's Troop",
    "status": "CANDIDATE date-only derivative; exact battle and original manuscript pending",
    "notes": "Muster return 25 October–24 December 1781 gives 17 January 1781 (capture; Elias Jones death) · October–December unit assignment is not necessarily January company placement. No coordinates. Search-index transcriptions consulted; open original inaccessible.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.royalprovincial.com/military/musters/britlegn/blsand1.htm"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_8",
    "name": "John Davis",
    "role": " · Sandford's Troop",
    "status": "CANDIDATE date-only derivative; exact battle and original manuscript pending",
    "notes": "Muster return 25 October–24 December 1781 gives 17 January 1781 (capture; Elias Jones death) · October–December unit assignment is not necessarily January company placement. No coordinates. Search-index transcriptions consulted; open original inaccessible.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.royalprovincial.com/military/musters/britlegn/blsand1.htm"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_9",
    "name": "Nicholas Morrough",
    "role": " · Sandford's Troop",
    "status": "CANDIDATE date-only derivative; exact battle and original manuscript pending",
    "notes": "Muster return 25 October–24 December 1781 gives 17 January 1781 (capture; Elias Jones death) · October–December unit assignment is not necessarily January company placement. No coordinates. Search-index transcriptions consulted; open original inaccessible.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.royalprovincial.com/military/musters/britlegn/blsand1.htm"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_10",
    "name": "John Carter",
    "role": "Corporal · Rousselet's Infantry Company",
    "status": "CANDIDATE date-only derivative; exact battle and original manuscript pending",
    "notes": "Muster return 25 October–24 December 1781 gives 17 January 1781 (capture; Elias Jones death) · October–December unit assignment is not necessarily January company placement. No coordinates. Search-index transcriptions consulted; open original inaccessible.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.royalprovincial.com/military/musters/britlegn/blrous1.htm"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_11",
    "name": "Robert Hodgins",
    "role": "Drummer · Rousselet's Infantry Company",
    "status": "CANDIDATE date-only derivative; exact battle and original manuscript pending",
    "notes": "Muster return 25 October–24 December 1781 gives 17 January 1781 (capture; Elias Jones death) · October–December unit assignment is not necessarily January company placement. No coordinates. Search-index transcriptions consulted; open original inaccessible.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.royalprovincial.com/military/musters/britlegn/blrous1.htm"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_12",
    "name": "Elias Jones",
    "role": "Killed reported · Stewart's Infantry Company",
    "status": "CANDIDATE date-only derivative; exact battle and original manuscript pending",
    "notes": "Muster return 25 October–24 December 1781 gives 17 January 1781 (capture; Elias Jones death) · October–December unit assignment is not necessarily January company placement. No coordinates. Search-index transcriptions consulted; open original inaccessible.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.royalprovincial.com/military/musters/britlegn/blstw1.htm"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_13",
    "name": "George Starr",
    "role": "Corporal · James's Troop",
    "status": "CANDIDATE date-only derivative; exact battle and original manuscript pending",
    "notes": "Muster return 25 October–24 December 1781 gives 17 January 1781 (capture; Elias Jones death) · October–December unit assignment is not necessarily January company placement. No coordinates. Search-index transcriptions consulted; open original inaccessible.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.royalprovincial.com/military/musters/britlegn/bljam1.htm"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_14",
    "name": "Redman Ceaton",
    "role": " · James's Troop",
    "status": "CANDIDATE date-only derivative; exact battle and original manuscript pending",
    "notes": "Muster return 25 October–24 December 1781 gives 17 January 1781 (capture; Elias Jones death) · October–December unit assignment is not necessarily January company placement. No coordinates. Search-index transcriptions consulted; open original inaccessible.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.royalprovincial.com/military/musters/britlegn/bljam1.htm"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_15",
    "name": "John Christie",
    "role": " · James's Troop",
    "status": "CANDIDATE date-only derivative; exact battle and original manuscript pending",
    "notes": "Muster return 25 October–24 December 1781 gives 17 January 1781 (capture; Elias Jones death) · October–December unit assignment is not necessarily January company placement. No coordinates. Search-index transcriptions consulted; open original inaccessible.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.royalprovincial.com/military/musters/britlegn/bljam1.htm"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_16",
    "name": "William Davis",
    "role": " · James's Troop",
    "status": "CANDIDATE date-only derivative; exact battle and original manuscript pending",
    "notes": "Muster return 25 October–24 December 1781 gives 17 January 1781 (capture; Elias Jones death) · October–December unit assignment is not necessarily January company placement. No coordinates. Search-index transcriptions consulted; open original inaccessible.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.royalprovincial.com/military/musters/britlegn/bljam1.htm"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_17",
    "name": "Robert Davis",
    "role": " · James's Troop",
    "status": "CANDIDATE date-only derivative; exact battle and original manuscript pending",
    "notes": "Muster return 25 October–24 December 1781 gives 17 January 1781 (capture; Elias Jones death) · October–December unit assignment is not necessarily January company placement. No coordinates. Search-index transcriptions consulted; open original inaccessible.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.royalprovincial.com/military/musters/britlegn/bljam1.htm"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_18",
    "name": "John Highland",
    "role": " · James's Troop",
    "status": "CANDIDATE date-only derivative; exact battle and original manuscript pending",
    "notes": "Muster return 25 October–24 December 1781 gives 17 January 1781 (capture; Elias Jones death) · October–December unit assignment is not necessarily January company placement. No coordinates. Search-index transcriptions consulted; open original inaccessible.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.royalprovincial.com/military/musters/britlegn/bljam1.htm"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_19",
    "name": "Jacob Keeme",
    "role": " · James's Troop",
    "status": "CANDIDATE date-only derivative; exact battle and original manuscript pending",
    "notes": "Muster return 25 October–24 December 1781 gives 17 January 1781 (capture; Elias Jones death) · October–December unit assignment is not necessarily January company placement. No coordinates. Search-index transcriptions consulted; open original inaccessible.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.royalprovincial.com/military/musters/britlegn/bljam1.htm"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_20",
    "name": "Benjamin Bushel",
    "role": " · Hovenden's Troop",
    "status": "CANDIDATE date-only derivative; exact battle and original manuscript pending",
    "notes": "Muster return 25 October–24 December 1781 gives 17 January 1781 (capture; Elias Jones death) · October–December unit assignment is not necessarily January company placement. No coordinates. Search-index transcriptions consulted; open original inaccessible.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.royalprovincial.com/military/musters/britlegn/blhove1.htm"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_21",
    "name": "John Harol",
    "role": " · Hovenden's Troop",
    "status": "CANDIDATE date-only derivative; exact battle and original manuscript pending",
    "notes": "Muster return 25 October–24 December 1781 gives 17 January 1781 (capture; Elias Jones death) · October–December unit assignment is not necessarily January company placement. No coordinates. Search-index transcriptions consulted; open original inaccessible.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.royalprovincial.com/military/musters/britlegn/blhove1.htm"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_22",
    "name": "Samuel Franklin",
    "role": " · Hovenden's Troop",
    "status": "CANDIDATE date-only derivative; exact battle and original manuscript pending",
    "notes": "Muster return 25 October–24 December 1781 gives 17 January 1781 (capture; Elias Jones death) · October–December unit assignment is not necessarily January company placement. No coordinates. Search-index transcriptions consulted; open original inaccessible.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.royalprovincial.com/military/musters/britlegn/blhove1.htm"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_23",
    "name": "James Roberson",
    "role": " · Hovenden's Troop",
    "status": "CANDIDATE date-only derivative; exact battle and original manuscript pending",
    "notes": "Muster return 25 October–24 December 1781 gives 17 January 1781 (capture; Elias Jones death) · October–December unit assignment is not necessarily January company placement. No coordinates. Search-index transcriptions consulted; open original inaccessible.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.royalprovincial.com/military/musters/britlegn/blhove1.htm"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_24",
    "name": "John Arbridge",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_25",
    "name": "John Avott",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_26",
    "name": "Edward Bailey",
    "role": "CPL · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_27",
    "name": "John Banner",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_28",
    "name": "Robert Bartholomew",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_29",
    "name": "John Battle",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_30",
    "name": "Nicholas Bendall",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_31",
    "name": "James Bouch",
    "role": "CPL · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_32",
    "name": "Moses Bright",
    "role": "CPL · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_33",
    "name": "William Brown",
    "role": "CPL · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_34",
    "name": "Henry Caldwell",
    "role": "SGT · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_35",
    "name": "Thomas Callow",
    "role": "SGT · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_36",
    "name": "John Carr",
    "role": "SGT · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_37",
    "name": "Edward Cavan",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_38",
    "name": "Robert Clayton",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_39",
    "name": "William Cook",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_40",
    "name": "Cornelius Crowley",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_41",
    "name": "Alexander Cushing",
    "role": "DRMR · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_42",
    "name": "Robert Bell",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_43",
    "name": "Benjamin Davis",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_44",
    "name": "John Dickins",
    "role": "CPL · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_45",
    "name": "Charles Dicks",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_46",
    "name": "Thomas Dingley",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_47",
    "name": "John Ebrey",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_48",
    "name": "John Edwards",
    "role": "CPL · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_49",
    "name": "Joseph Edwards",
    "role": "SGT · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_50",
    "name": "John Ellicot",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_51",
    "name": "William Ever",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_52",
    "name": "Richard Ewings",
    "role": "SGT · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_53",
    "name": "John Finch",
    "role": "DRMR · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_54",
    "name": "George Fisher",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_55",
    "name": "John Fluck",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_56",
    "name": "James Fox",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_57",
    "name": "John Gardner",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_58",
    "name": "Thomas Garey",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_59",
    "name": "Francis Gillman",
    "role": "CPL · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_60",
    "name": "Thomas Goscom",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_61",
    "name": "Thomas Grace",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_62",
    "name": "James Gray",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_63",
    "name": "John Griffin",
    "role": "CPL · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_64",
    "name": "John Harris",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_65",
    "name": "Thomas Hathaway",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_66",
    "name": "Benjamin Hazell",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_67",
    "name": "John Hilton",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_68",
    "name": "Thomas Hodges",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_69",
    "name": "Michael Hogan",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_70",
    "name": "Charles Hughes",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_71",
    "name": "Henry Ingram",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_72",
    "name": "Robert Jeffery",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_73",
    "name": "John Jenkins",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_74",
    "name": "John Jones",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_75",
    "name": "Joseph Knowles",
    "role": "SGT · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_76",
    "name": "Richard Lattimore",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_77",
    "name": "William Lavender",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 20 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_78",
    "name": "John Leeds",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_79",
    "name": "James Loddie",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_80",
    "name": "William Mathews",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_81",
    "name": "Donald McDonald",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_82",
    "name": "Alexander McLeod",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_83",
    "name": "Richard Mealing",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_84",
    "name": "John Measey",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_85",
    "name": "John Merrick",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_86",
    "name": "William Miller",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_87",
    "name": "Thomas Mills",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_88",
    "name": "Stephen Mumford",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_89",
    "name": "Thomas Nevey",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_90",
    "name": "Henry Newell",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_91",
    "name": "John Odell",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_92",
    "name": "John Openshaw",
    "role": "SGT · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_93",
    "name": "John Park",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_94",
    "name": "John Power",
    "role": "CPL · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_95",
    "name": "Richard Price",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_96",
    "name": "Robert Pyrie",
    "role": "CPL · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_97",
    "name": "Thomas Reiley",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_98",
    "name": "John Reyley",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_99",
    "name": "James Reynolds",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_100",
    "name": "Thomas Reynolds",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_101",
    "name": "Timothy Reynolds",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_102",
    "name": "Joseph Ricketts",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_103",
    "name": "John Roland",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_104",
    "name": "Timothy Ryan",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_105",
    "name": "Richard Savery",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_106",
    "name": "Thomas Sheers",
    "role": "DRMR · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_107",
    "name": "Samuel Shorts",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_108",
    "name": "John Sibley",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_109",
    "name": "Donald Smith",
    "role": "SGT · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_110",
    "name": "John Smith",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_111",
    "name": "Richard Stanin Street",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_112",
    "name": "Alexander Stevens",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_113",
    "name": "John Stevenson",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_114",
    "name": "Alexander Stuart",
    "role": "CPL · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_115",
    "name": "John Such",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_116",
    "name": "George Suffolk",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_117",
    "name": "John Thompson",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_118",
    "name": "George Thornton",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_119",
    "name": "Samuel Tinkler",
    "role": "CPL · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_120",
    "name": "Timothy Tison",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_121",
    "name": "William Tong",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_122",
    "name": "Robert Turner",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_123",
    "name": "John Twiggert",
    "role": "CPL · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_124",
    "name": "Henry Warder",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_125",
    "name": "Thomas Warthan",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_126",
    "name": "Samuel White",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_127",
    "name": "James Wilkinson",
    "role": "SGT · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_128",
    "name": "Samuel Woodcock",
    "role": " · 7th Royal Fusiliers",
    "status": "CANDIDATE museum compilation, original muster verification required",
    "notes": "Museum list titled POW Cowpens, 17 Jan 1781; PDF 21 · No personal coordinates; rank blank means not given. Original manuscript not seen. Do not assume identity equivalent to any live name.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_129",
    "name": "Charles Crow",
    "role": " · 7th Royal Fusiliers",
    "status": "HOLD conflicting capture place/date",
    "notes": "Museum POW list, PDF20; entry remark Guilford Court House 11.3.1781 · Separate from accepted Cowpens candidates; do not conflate.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=20"
      }
    ]
  },
  {
    "id": "pilot_cowpens_pow_lead_130",
    "name": "Ohn Wootton [OCR]",
    "role": " · 7th Royal Fusiliers",
    "status": "HOLD uncertain OCR of first name",
    "notes": "Museum POW list PDF21; OCR first name OHN · Inspect page image before interpreting as John; no coordinate.",
    "sources": [
      {
        "label": "Derivative lead; original muster not reviewed",
        "url": "https://www.fusiliermuseumlondon.org/download?id=12390#page=21"
      }
    ]
  }
];

return {historyPhases, orderOfBattle, weather, artifacts, additionalRecords, derivativeLeads};
})();
const __m_evidence_directory=(()=>{
const {existingReview, newReviewRecords}=__m_cowpens_dec25_review;
const {orderOfBattle, additionalRecords, derivativeLeads}=__m_history_content;
const rev=(id,page='')=>({label:id+(page?' · PDF '+page:''),url:'https://revwarapps.org/'+id+'.pdf'+(page?'#page='+page:'')});
const nps={label:'NPS, Forty-eight Hours Following the Battle of Cowpens',url:'https://home.nps.gov/cowp/learn/historyculture/forty-eight-hours-following-the-battle-of-cowpens.htm'};
const md=(n,label)=>({label,url:'https://msa.maryland.gov/megafile/msa/stagser/s900/s990/000000/000005/000000/0000'+n+'/pdf/mdsa_s990_5_'+Number(n)+'.pdf#page=1'});
const record=(id,name,category,status,role,notes,sources,previous=[],aliases='',registryId=null)=>({id:'dec25_'+id,name,category,status,role,notes,sources,previous,aliases,registryId,kind:'Person',provenance:'Source-reviewed evidence, distinct from registry records'});
const stagedRecords=[
record('lorance','William Lorance','attributed','Documented source claim','Self-reported soldier; Abel Armstrong’s company under Maj. McDowell','S31217 pp. 2, 4 self-report; William Knight’s sworn statement of 27 Sept 1832 (PDF 5, original p. 20) independently names both. Existing registry ID is a Ramsour’s Mill participant, not a verified Cowpens link yet. His account explicitly places him on wagon duty at Guilford, not in combat. 1790 Wm Lorance household is unresolved identity. No exact unit assignment or phase location.',[rev('s31217',2),rev('s31217',5),rev('s31800',3)],[],'William Lowrance','ind_pfx6_william_lorance'),
record('knight','William Knight','attributed','Documented source claim · campaign chronology qualified','Source-reported soldier, Capt. Goodwin’s company','S31800 PDF 2 names Cowpens; Lorance PDF 3 original p. 11 corroborates Knight under Goodwin. Knight’s own sworn S31217 PDF 5 names both at Cowpens. Thomas Smith corroborates Goodwin/Guilford, not Cowpens. Knight’s other campaign chronology is internally inconsistent; no automatic battle links. 1790 entry not confirmed.',[rev('s31800',2),rev('s31800',3),rev('s31217',5)]),
record('morris','John Morris','attributed','Documented source claim','Soldier, formerly 3rd Maryland, serving with Morgan’s light infantry; wounded','Two original Maryland certificates: Pindell 6 Dec 1791 attests wounds and treatment near Cowpens; Harrison 30 Nov 1791 corroborates wounded soldier and former regiment, believes bearer same Morris. Do not equate parent regiment with exact company, phase or wound location. 1790 household not confirmed.',[md('73','Maryland State Archives S990-5-73 · Pindell certificate, 6 Dec 1791'),md('74','Maryland State Archives S990-5-74 · Harrison certificate, 30 Nov 1791')]),
record('pindell','Richard Pindell','support','Documented source claim · medical support','Surgeon, formerly first Maryland Regiment; acting surgeon to light infantry','Original December 1791 certificate describes treating Morris near Cowpens. Everhart pension PDF 4 describes treatment by Pindell after battle; NPS overview contextualizes assignment. Medical/support association, not combat status or precise location. 1790 Maryland index lead only, enumeration page not verified.',[md('73','Maryland State Archives S990-5-73 · Pindell certificate'),rev('s25068',4),nps],[],'Richard Pendell'),
record('everhart','Lawrence Everhart','attributed','Documented source claim · original NARA images pending','Reported sergeant of Washington’s regiment; wounded, captured/released','S25068 PDF 1–2 James Simons 1803 certificate; William Washington endorsement defers precise recollection. Everhart’s 1834 declaration PDF 3–4 describes capture, wounds and care; discharge PDF 5 confirms rank/regiment. Wound specifics and birthplace/date conflict. Widow’s affidavit reports marriage by a German Reformed minister at her father Caspar Bechenbaugh’s home in Frederick County, possibly 1781/82; date uncertain (PDF 5). No exact placement or new battle link. 1790 index lead only.',[rev('s25068',1),rev('s25068',3),rev('s25068',5)],['pilot_cowpens_pat-069'],'Lawrence Everhard Laurence Everheart Lorentz Everheart'),
record('simons','James Simons','attributed','Documented source claim · exact rank qualified','Reported lieutenant/adjutant of Washington’s regiment','Signed 1803 firsthand certificate in Everhart file; Washington’s 11 Nov letter names Simons lieutenant/adjutant; Everhart PDF 4 names him in action. Moncure Appendix C pp. 143–144 (PDF 147–148) reproduces the same certificate under Cornet James Simmons; Washington calls him lieutenant/adjutant and Everhart calls him lieutenant. Rank qualified; reprint is not independent corroboration. Original journal not inspected. Earlier spelling Simmons is related source evidence, not a new independent person. Not Shadrach Simons ind_091.',[rev('s25068',1),rev('s25068',4),{label:'Moncure Appendix C, pp. 143–144 / PDF 147–148',url:'https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf#page=147'}],['pilot_cowpens_pat-068'],'James Simmons'),
record('meade','William Meade','hold','HOLD · original pension pending','NPS contextual lead','NPS quotes 26 Dec 1833 declaration of wounds and hospital after Cowpens; exact pension identifier and original have not been checked. No battle association promoted.',[nps]),
record('crockett','James Anderson alias Asher Crockett','attributed','Transcript reviewed · ethnicity HOLD','Self-reported Virginia soldier; unit unknown','W2533 sworn declarations record alias, earlier bound service and later enlistment; explicitly reports fighting with Morgan’s division at Cowpens. Bound service is not proof of enslavement or race. Other chronology conflicts; text names Buford’s defeat, not Hanging Rock. Widow affidavit confirms alias/marriage. Original pension images and 1790 substitute not inspected; 1830/1840 classifications are transcriber notes, not independently reviewed.',[rev('w2533',1),rev('w2533',2),rev('w2533',3)],['pilot_cowpens_pat-100'],'Crocket'),
record('dick','Dick (later Richard / Dick Pickens)','support','Qualified family-source aftermath association','Personal attendant to Andrew Pickens, as reported in family tradition','Grandson F.W. Pickens 1847 letter, transmitted 1858 and reproduced in 1910 collection, describes aftermath aid to wounded British officer; generic wartime fighting story does not establish combat at Cowpens. Later surname/commemorative claims require corroboration. Original letter/printed page not viewed. No independent 1790 entry.',[{label:'Historical Collections of Joseph Habersham Chapter DAR, vol. 3 (1910), Logan manuscript · The Cowpens',url:'https://genealogytrails.com/scar/logan%27s_manuscript.htm'},{label:'SC250 later commemoration',url:'https://southcarolina250.com/story/richard-dick-pickens/'}],['pilot_cowpens_pat-111'],'Richard Pickens Dick Pickens'),
record('lemerick','Lemerick','hold','HOLD · Cowpens link unproved','Attendant lead, William Farr','1994 SC House Journal p. 2912 quotes J.D. Bailey’s account of Farr’s attendant accompanying him generally; Musgrove’s Mill anecdote, not Cowpens. Surname not in quoted passage. Bailey chapter and Farr probate original uninspected.',[{label:'SC House Journal 2 Mar 1994, p. 2912',url:'https://www.scstatehouse.gov/sess110_1993-1994/hj94/291'}],['pilot_cowpens_pat-102'],'Lemerick Farr'),
record('peeleg','Andrew Peeleg / Perley','hold','HOLD · Cowpens link unproved','Reported father of Andrew Ferguson; family and service association','Ferguson S32243 Aug 15 1838 names father Andrew Peeleg [?], says captured/escaped together and drafted. Jan 8 1851 alternate declaration calls father Andrew Ferguson and reports joint company service. Neither explicitly places father at Cowpens; identity surname not established.',[rev('s32243',1),{label:'Alternate transcript, 1781 links',url:'https://oldhalifax.com/Crossing/1781LinksPension.htm'}],['pilot_cowpens_pat-099'],'Perley Andrew Ferguson father'),
record('tyack','Thomas Tyack / Tyac / Tayac','hold','HOLD · Cowpens and ethnicity unproved','Documented fifer, Maryland artillery pay roll','Official printed Archives of Maryland vol. 18 pp. 578, 584 identify artillery fifer. NPS Cowpens resource traces uncertain capture/re-enlistment story to personal communication/speculation. No verified Cowpens association, captivity, or ethnicity. No 1790 anchor.',[{label:'Archives of Maryland vol. 18 p. 578',url:'https://msa.maryland.gov/megafile/msa/speccol/sc2900/sc2908/000001/000018/html/am18--578.html'},{label:'Archives of Maryland vol. 18 p. 584',url:'https://msa.maryland.gov/megafile/msa/speccol/sc2900/sc2908/000001/000018/html/am18--584.html'},{label:'NPS Cowpens Other Resources',url:'https://www.nps.gov/cowp/learn/education/otherresources.htm'}],['pilot_cowpens_pat-113']),
record('freeman','Fortune Freeman','hold','HOLD · distinct Massachusetts service identity','Massachusetts veteran documented; Cowpens name unresolved','NPS account S43572 and reproduced discharge relate to Fourth Massachusetts service in 1781–83. Earlier possible Fortune Conant alias unresolved; no Cowpens in researched account. Do not merge this veteran with Cowpens-listed name or with Conant. Original full pension not inspected.',[{label:'NPS, Fortune Freeman / Conant',url:'https://www.nps.gov/articles/000/fortune-freeman-conant.htm'}],['pilot_cowpens_pat-103']),
record('cesar','Julius Cesar / Caesar','hold','HOLD · identity conflict','Unresolved Cowpens-listed name','Massachusetts Soldiers and Sailors p. 10 (PDF 18) records Julius Caesar/Caeser, Lancaster private, West Point descriptive list Jan 11 1781, died Jan 28 1782. This makes same-person Cowpens presence doubtful. No Southern primary roll or pension located. Do not merge.',[{label:'Massachusetts Soldiers and Sailors, p. 10 / PDF 18',url:'https://upload.wikimedia.org/wikipedia/commons/c/ce/Massachusetts_soldiers_and_sailors_of_the_revoluntionary_war._A_compilation_from_the_archives_%28IA_cu31924092739998%29.pdf#page=18'}],['pilot_cowpens_pat-101'],'Caeser')
];
// Directly re-read transcripts qualify existing older evidence records without creating new identities.
const supplementalAnnotations={
 'pilot_cowpens_pat-089':{notes:'S6797 PDF 2–4: Dillard self-reports Cowpens wound; Golding Tinsley’s 8 July 1833 affidavit explicitly saw him. Robert Long confirms Little River command succession Williams–Hayes–Casey. No personal position.',sources:[rev('s6797',2),rev('s6797',4)]},
 'pilot_cowpens_pat-090':{notes:'S18246 PDF 1–2, 4–5: Tinsley reports Captain John Jones/Hayes at Cowpens. Robert Long independently agrees on service/attendance but names Daniel Williams company. Commander conflict retained.',sources:[rev('s18246',1),rev('s18246',4)]},
 'pilot_cowpens_pat-091':{notes:'Robert Long’s own sworn affidavit in Tinsley’s file confirms his own Cowpens presence. No precise phase or place.',sources:[rev('s18246',4)]},
 'pilot_cowpens_pat-097':{notes:'W5940 repeated personal Cowpens claim, with disputed captain commission and chronology. No automatic campaign links.',sources:[rev('w5940',1),rev('w5940',4)]},
 'pilot_cowpens_pat-095':{notes:'W1116 widow’s tentative claim and Hugh Robinson later community account; attributed role only, not precise location.',sources:[rev('w1116',1),rev('w1116',3)]},
 'pilot_cowpens_pat-096':{notes:'W1116 later community testimony and hearsay; attributed role only, not exact presence or location.',sources:[rev('w1116',3),rev('w1116',5)]}
};
const linkedUpdates=new Map(stagedRecords.flatMap(r=>r.previous.map(id=>[id,r.id])));
const groups={organization:'Organization / formation',attributed:'Attributed participant / witness',support:'Support / aftermath',hold:'Unconfirmed / contradictory',derivative:'Derivative lead'};
const evidenceCategories=groups;
function prior(r,type){
 const status=r.status.toLowerCase(),combined=(r.status+' '+r.role).toLowerCase();
 const category=type==='derivative'?'derivative':type==='oob'?'organization':(/off field|noncombatant|baggage guard|surgeon|medical|attendant/.test(combined)?'support':(r.category==='lead'||/hold|rejected|conflict|uncertain|candidate$/.test(status)?'hold':'attributed'));
 return {...r,category,kind:r.kind??'Named record / lead',legacyCategory:r.category??null,provenance:type==='oob'?'Earlier order-of-battle research':type==='derivative'?'Earlier derivative research · original verification pending':'Earlier supplementary research',updatedBy:linkedUpdates.get(r.id)||null,annotation:supplementalAnnotations[r.id]??null};
}
function review(r){const n=existingReview[r.id];if(!n)return r;
 if(n.replace)return {...r,status:n.status,role:n.role,category:n.category,notes:n.notes,sources:n.sources,provenance:n.provenance,annotation:null};
 return {...r,...(n.status?{status:n.status,role:n.role,category:n.category}:{}),annotation:{notes:[r.annotation?.notes,n.notes].filter(Boolean).join(' '),sources:[...new Map([...(r.annotation?.sources??[]),...n.sources].map(s=>[s.label+'|'+s.url,s])).values()]}};
}
const evidenceRecords=[...stagedRecords,...orderOfBattle.map(r=>prior(r,'oob')),...additionalRecords.map(r=>prior(r,'supplement')),...derivativeLeads.map(r=>prior(r,'derivative'))].map(review).concat(newReviewRecords);
function searchEvidence(query='',category='all'){
 const words=query.toLowerCase().trim().split(/\s+/).filter(Boolean);
 const found=evidenceRecords.filter(r=>(category==='all'||category===r.category)&&words.every(w=>[r.name,r.aliases,r.role,r.id,r.registryId,r.status,r.notes,r.kind,r.parent,r.annotation?.notes,...(r.annotation?.sources??[]).map(s=>s.label),...r.sources.map(s=>s.label)].join(' ').toLowerCase().includes(w)));
 // Prefer exact name and alias matches, then preserve documentary order.
 const rank=r=>r.name.toLowerCase()===query.trim().toLowerCase()?0:[r.name,r.aliases??''].join(' ').toLowerCase().includes(query.trim().toLowerCase())?1:2;
 return query.trim()?found.sort((a,b)=>rank(a)-rank(b)):found;
}
function safeEvidenceUrl(url){return typeof url==='string'&&/^https:\/\//i.test(url)?url:null}

return {stagedRecords, evidenceCategories, evidenceRecords, searchEvidence, safeEvidenceUrl};
})();
const __m_babits_comparison_directory=(()=>{
const babitsComparisons=[{"title": "Opening dispositions / assessment", "printed": [81, 83], "pdf": "1–3", "maps": [{"map": 9, "printed": 83, "pdf": 3, "title": "The Skirmish Line"}], "observation": "Participant recollections support forward skirmishers; Morgan describes broad organization. Tarleton and Mackenzie disagree on deployment chronology.", "limit": "Map 9 is Babits’s reconstruction; exact screen composition, sight lines and time unresolved.", "endnote": "Chapter 5 notes for pp81–83"}, {"title": "British approach / deployment", "printed": [82, 85], "pdf": "2–5", "maps": [{"map": 10, "printed": 85, "pdf": 5, "title": "British Deployment and Skirmish-Line Withdrawal"}], "observation": "Tarleton and Mackenzie describe different aspects of deployment. Hanger was a later commentator, not established eyewitness.", "limit": "Map 10 is an author reconstruction, not synchronized observations or routes.", "endnote": "Chapter 5 notes for pp82–85"}, {"title": "Forward screen withdrawal", "printed": [84, 87], "pdf": "4–7", "maps": [{"map": 10, "printed": 85, "pdf": 5, "title": "British Deployment and Skirmish-Line Withdrawal"}], "observation": "Babits uses Lorance and other veterans; Morgan attributes forward troops to McDowell and Cunningham.", "limit": "Exact group counts, routes, and individual endpoints unresolved.", "endnote": "Chapter 5 notes for pp84–86"}, {"title": "Militia engagement, withdrawal and reformation", "printed": [87, 99], "pdf": "7–19", "maps": [{"map": 11, "printed": 90, "pdf": 10, "title": "The Militia Line"}, {"map": 12, "printed": 91, "pdf": 11, "title": "Militia-Line Firefight"}, {"map": 13, "printed": 96, "pdf": 16, "title": "Militia-Line Withdrawal"}], "observation": "Babits discusses conflicting participant accounts of firing and withdrawal; Morgan, Tarleton and Mackenzie describe different aspects.", "limit": "Maps 11–13 represent a literary reconstruction. Volley count, timings and named formation locations are not independently measured.", "endnote": "Chapter 6 notes for pp87–99"}, {"title": "Main-line clash and withdrawal", "printed": [100, 116], "pdf": "20–36", "maps": [{"map": 14, "printed": 102, "pdf": 22, "title": "Main-Line Positions after Militia Withdrawal"}, {"map": 15, "printed": 108, "pdf": 28, "title": "McDowell’s Right-Flank Action"}, {"map": 16, "printed": 110, "pdf": 30, "title": "The Misunderstood Order"}, {"map": 17, "printed": 116, "pdf": 36, "title": "Main-Line Withdrawal"}], "observation": "Anderson, Seymour, Howard and other witnesses inform Babits’s account. Pension material supports discussion of Lawson’s company succession.", "limit": "Maps 14–17 include assumed frontage and disputed withdrawal distances; Map 16 contrasts planned/executed interpretations, not consecutive observed positions. Oldham attribution hypothetical.", "endnote": "Chapter 7 notes printed192–196 / PDF32–36"}, {"title": "American counterattack", "printed": [117, 120], "pdf": "37–40", "maps": [{"map": 18, "printed": 118, "pdf": 38, "title": "The American Counterattack"}], "observation": "Howard, Anderson and other participants inform the interpretation of renewed American action; Morgan and Tarleton narrate differing perspectives.", "limit": "Map 18 contains assumed frontage and movement graphics, not measured tracks. Do not merge with Map 19 in the separate cavalry chapter.", "endnote": "Chapter 7 notes printed196 / PDF36"}, {"title": "British collapse, surrender and dispersal", "printed": [119, 122], "pdf": "39–42", "maps": [], "observation": "Babits p. 122 discusses surrender, custody and the aftermath. Different witnesses and later interpretation do not establish a single exact surrender moment.", "limit": "No individual death, capture or surrender location asserted; precise times and strength figures unresolved.", "endnote": "Chapter 7 notes printed196–197 / PDF36–37 cover closing pp119–122; p196 n92 Anonymous Account of Richard Anderson p200; later notes connect participant recollections to disputed gun capture. p197 source check pending at time of drafting; do not treat as independently inspected until noted."}];
const babitsSources=[{"label": "Babits 1998, printed pp. 81–122 (authorized scan)", "url": "https://iucat.iu.edu/iun/4615366"}, {"label": "Babits chapter endnotes (authorized scan)", "url": "https://iucat.iu.edu/iun/4615366"}, {"label": "Morgan Jan19 1781", "url": "https://www.robertaford.com/morgans-report"}, {"label": "Tarleton 1787 pp214–218", "url": "https://losthistory.net/bansite/campaigns/campaigns4.html"}, {"label": "Mackenzie 1787 pp95–113", "url": "https://www.losthistory.net/bansite/src/strictures2.html"}, {"label": "Moncure 1996 Maps8–14", "url": "https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf"}];

return {babitsComparisons, babitsSources};
})();
const __m_roster_display=(()=>{
// Display policy only: all 35 records retain one actual interactive person node.
// A current, source-reviewed group link displays every associated person as an embedded map pip.
// Unplaced/held/related people remain in permanent documentary reserve slots.
const {boardState, rosterIds}=__m_board_model;
const MAX_PIPS=Infinity; // all source-supported roster members inside the actual unit counter
function displayProjection(phase){
 const state=boardState(phase),groups=state.projection.groups,visible={},onMap=new Set(),linked=new Map();
 for(const [unit,rows] of Object.entries(groups)){
   visible[unit]=rows.slice(0,MAX_PIPS);
   for(const row of rows)linked.set(row.id,unit);
   for(const row of visible[unit])onMap.add(row.id)
 }
 return {...state,visible,onMap,linked,reserve:rosterIds.filter(id=>!onMap.has(id)),overflow:rosterIds.filter(id=>linked.has(id)&&!onMap.has(id))}
}

return {MAX_PIPS, displayProjection};
})();
const __m_continuity_display=(()=>{
// Documentary continuity only. A ghost is a chronologically last source-labelled formation,
// NOT a present location, troop footprint, or inferred route. Navigation history never changes it.
const {sourceScene}=__m_source_scene;
const {displayProjection}=__m_roster_display;
const {rosterIds, namedIds}=__m_board_model;
function continuityProjection(phase){
 const current=displayProjection(phase),seen=new Map(),active=current.active;
 for(let i=0;i<=phase;i++)for(const n of sourceScene(i).named)seen.set(n.id,{...n,lastPhase:i,lastFig:sourceScene(i).fig});
 const markers=[...seen.values()].map(n=>({...n,current:active.includes(n.id),ghost:!active.includes(n.id)}));
 const linked=new Map(current.linked),ghostLinked=new Map(),visible={...current.visible},ghostGroups={};
 for(const n of markers.filter(m=>m.ghost)){
   const historic=displayProjection(n.lastPhase).projection.groups[n.id]??[];
   const rows=historic.filter(r=>!linked.has(r.id)&&!ghostLinked.has(r.id)).map(r=>({...r,lastPhase:n.lastPhase,lastFig:n.lastFig,relation:'Last source-linked roster · Map '+n.lastFig+' · not a current location; '+r.relation}));
   visible[n.id]=rows;ghostGroups[n.id]=rows;
   for(const r of rows)ghostLinked.set(r.id,n.id);
 }
 const onMap=new Set([...linked.keys(),...ghostLinked.keys()]);
 return {...current,markers,visible,linked:new Map([...linked,...ghostLinked]),currentLinked:linked,ghostLinked,ghostGroups,onMap,reserve:rosterIds.filter(id=>!onMap.has(id)),notYetSeen:namedIds.filter(id=>!seen.has(id))};
}

return {continuityProjection};
})();
const __m_data=(()=>{
const p=(ind_id,full_name,role,aff,notes,links=[])=>({ind_id,full_name,role,aff,notes,links});
const people=[
p('quincy_1773','Josiah Quincy Jr.','Traveler / diarist','Civilian','Existing pilot ID, not yet reconciled with live person registry. His journal documents ordered stops, not a reconstructed route.'),
p('ind_001','Donald MacDonald','Loyalist commander','Loyalist','Cross Creek muster and subsequent capture are distinct from reported sickness and absence from the engagement itself.'),
p('ind_002','Donald MacLeod','Loyalist officer','Loyalist','Reported killed at Moore’s Creek; exact place of death unknown. No stationary individual death marker is fabricated.'),
p('ind_011','Richard Caswell','Patriot commander','Patriot','Contemporary correspondence describes the Moore’s Creek Bridge campaign and encounter.',[['ind_012','Shared event — command association, not kinship']]),
p('ind_012','Alexander Lillington','Patriot commander','Patriot','Documented commander at Moore’s Creek; no exact personal location.',[['ind_011','Shared event — command association, not kinship']]),
p('ind_093','Francis Marion','Patriot commander','Patriot','Dated correspondence and independently sourced accounts provide approximate locality references. A signed order or receipt alone is not proof of physical presence.',[['ind_121','Sampit encounter — opposing command associations'],['ind_111','Sampit command association — attributed historical interpretation']]),
p('ind_121','John Watson','British commander','British','Watson’s own dated correspondence and narrative; keep unknown house locations unplotted.',[['ind_093','Sampit encounter — opposing command associations']]),
p('ind_111','Peter Horry','Patriot officer','Patriot','Sampit association is attributed to the editor and museum historical interpretation, not a precise personal placement.',[['ind_093','Reported shared event — not kinship']]),
p('ind_118','Nathanael Greene','Continental commander','Patriot','Guilford Courthouse presence and dated report at Iron Works; exact archaeological site location not disclosed or inferred.'),
p('ind_033','William Washington','Cavalry commander','Patriot','Moncure map labels the cavalry group. No personal coordinate is inferred from its group label.',[['ind_062','Young pension — temporary attachment reported']]),
p('ind_034','Andrew Pickens','Militia commander','Patriot','Moncure labels Pickens’s formation; group proxy only.',[['ind_071','Documented service association; no precise co-location']]),
p('ind_032','John Eager Howard','Continental infantry commander','Patriot','Moncure labels Howard’s unit in some source diagrams; not his individual location.'),
p('ind_062','Thomas Young','Militia / temporary attached cavalry','Patriot','1838 pension reports wounding, capture and later escape. No exact injury, capture or escape site; existing casualty field disagreement held.',[['ind_033','Reported temporary cavalry attachment'],['ind_071','Reciprocal pension witness attestations — acquaintance, not kin']]),
p('ind_071','Joseph McJunkin','Militia / pension witness','Patriot','McJunkin’s retrospective account dates Cowpens January 19, versus established January 17. Retain roster evidence and date discrepancy; no personal phase location.',[['ind_062','Reciprocal pension attestations — acquaintance, not kin'],['ind_034','Source-specific service association']])];
const sourceRegistry={quincy:'https://www.colonialsociety.org/node/2791',q_editor:'https://www.colonialsociety.org/node/2790',mocr_nps:'https://home.nps.gov/mocr/learn/historyculture/timeline-of-the-moores-creek-bridge-campaign.htm',mocr_site:'https://home.nps.gov/places/moores-creek-bridge.htm',moore:'https://tile.loc.gov/storage-services/public/gdcmassbookdig/ourlivingourdead00pool/ourlivingourdead00pool_bw.pdf#page=121',caswell:'https://tile.loc.gov/storage-services/public/gdcmassbookdig/ourlivingourdead00pool/ourlivingourdead00pool_bw.pdf#page=124',macdonald:'https://www.ncpedia.org/biography/macdonald-donald',macdonald_quote:'https://cranntara.scot/clear5.htm',fmp_salem:'https://www.carolana.com/SC/Revolution/Francis_Marion_Papers_Volume_II.pdf#page=93',salem_nrhs:'https://npgallery.nps.gov/GetAsset/05d83e11-7aa1-4fb4-af77-8b55bfdd8d79#page=4',fmp_sampit:'https://www.carolana.com/SC/Revolution/Francis_Marion_Papers_Volume_II.pdf#page=107',fmp_watson:'https://www.carolana.com/SC/Revolution/Francis_Marion_Papers_Volume_II.pdf#page=109',sampit_marker:'https://www.hmdb.org/m.asp?m=17014',horry_museum:'https://georgetowncountymuseum.com/wp-content/uploads/2025/07/11-Bridges-Campaign-1-3-6-1781.pdf#page=2',greene:'https://tile.loc.gov/storage-services/service/rbc/rbpe/rbpe14/rbpe146/14600900/14600900.pdf#page=1',guilford:'https://home.nps.gov/articles/000/guilford-courthouse-national-military-park-550002.htm',ironworks:'https://www.dncr.nc.gov/blog/2024/01/03/troublesome-iron-works-j-16',moncure:'https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf',young:'https://revwarapps.org/s10309.pdf',mcjunkin:'https://revwarapps.org/s18118.pdf#page=3',cowpens_nps:'https://www.nps.gov/cowp/learn/historyculture/index.htm',port_receipt:'https://portsferry.com/',sc_peachtree:'https://tile.loc.gov/storage-services/master/pnp/habshaer/sc/sc1100/sc1199/data/sc1199data.pdf',mouzon:'https://collections.lib.uwm.edu/digital/collection/agdm/id/2583'};
const place=(place_id,name,lat,lng,uncertainty_m,geometry_source_ids,notes)=>({place_id,name,lat,lng,uncertainty_m,geometry_kind:lat===''?'unlocated':'approx_locality',location_confidence:lat===''?'Unlocated':'Approximate geographic locality',geometry_source_ids,notes});
const places=[place('harbor','Charleston Harbor',32.775,-79.91,2500,'quincy','Approximate harbor regional reference; no specific anchorage.'),place('coffeehouse','Charles Town coffeehouse (building unidentified)',32.777,-79.93,1200,'quincy','Town-level reference, unidentified building.'),place('hobcaw','Hobcaw ferry and Santee journey','','',0,'quincy','Documented journey; no verified ferry or unnamed plantation point.'),place('georgetown','Georgetown',33.367,-79.284,1500,'quincy','Approximate town locality, not exact lodging.'),place('crosscreek','Cross Creek vicinity',35.0527,-78.8784,2000,'mocr_nps|moore','Existing approximate town anchor; actual muster old-field not established.'),place('mocr','Moore’s Creek Bridge locality',34.4579,-78.109,1200,'mocr_site','Preserved battlefield locality; no exact individual, death or camp position.'),place('sick','MacDonald’s reported sick quarters','','',0,'macdonald_quote','Reported eight miles from bridge; bearing/site unknown.'),place('salem','Salem Black River church/camp vicinity',33.9325,-80.160833,2000,'salem_nrhs','NRHP modern church coordinates and earlier meetinghouse history; approximate camp vicinity only; existing legacy coordinates not reused.'),place('cantey','Cantey’s House (unlocated)','','',0,'fmp_watson','Watson letter dateline; which parcel and exact site remain unresolved.'),place('guilford','Guilford Courthouse battlefield locality',36.132255,-79.842456,1800,'guilford','Existing park reference, not exact personal or original courthouse site.'),place('ironworks','Iron Works, Troublesome Creek (site withheld)','','',0,'ironworks','Historic site protected; no precise coordinate.'),place('sampit','Sampit Bridge general locality',33.364433,-79.4579,2000,'sampit_marker','Marker 22-7 is a commemorative reference, its text places bridge half mile west; no surveyed crossing/individual point.'),place('cowpens','Cowpens battle; precise personal location unavailable','','',0,'moncure','Individual evidence unlocated; separate regional battle anchor and local source group proxies.'),place('unknown','Location not established','','',0,'quincy','No geographic point.')];
const loc=(location_id,ind_id,place_id,date_from,presence_role,source_ids,source_page,activity,notes,sequence=0,sequence_group='',evidence_status='documented',review_status='approved')=>({location_id,ind_id,place_id,date_from,date_to:date_from,date_precision:'day',time_kind:'point',presence_role,source_ids,source_page,activity,notes,sequence,sequence_group,evidence_status,review_status});
const locations=[
loc('q_harbor','quincy_1773','harbor','1773-02-28','arrived','quincy','MS p.41','Arrival','Harbor reference only.',0,'q_feb28'),loc('q_coffee','quincy_1773','coffeehouse','1773-02-28','attested','quincy','MS pp.41–42','Meeting','Coffeehouse meeting with Levinus Clarkson. Exact building and time unknown.',1,'q_feb28'),loc('q_hobcaw','quincy_1773','hobcaw','1773-03-20','attested','quincy','MS pp.80–81','Ferry and journey','Crossed Hobcaw Ferry and traveled toward Lynch’s unnamed Santee plantation; Peachtree identification disputed/held.',0,'q_march20'),loc('q_lodge','quincy_1773','georgetown','1773-03-21','arrived','quincy','MS p.81','Lodging','Reached Georgetown after crossing Santee and Sampit; no Winyah crossing that night.'),
loc('mac_muster','ind_001','crosscreek','1776-02-18','reported_present','mocr_nps|moore','NPS timeline, Feb18; Moore Mar2 report PDF121','Muster / command','Approximate Cross Creek locality, not old-field campsite.'),
loc('caswell26','ind_011','mocr','1776-02-26','attested','caswell','Caswell letter PDF124','Arrival / camp','Battle locality only, precise site uncertain.'),loc('lillington26','ind_012','mocr','1776-02-26','reported_present','mocr_nps','NPS timeline Feb26','Command / camp','Battle locality only.'),
loc('caswell27','ind_011','mocr','1776-02-27','attested','caswell|mocr_nps','Caswell letter PDF124, NPS Feb27','Battle presence','Shared approximate reference, not individual position.'),loc('lillington27','ind_012','mocr','1776-02-27','reported_present','mocr_nps','NPS campaign timeline Feb27','Battle presence','Shared locality; not personal point.'),loc('macleod27','ind_002','mocr','1776-02-27','death','mocr_nps','NPS campaign timeline Feb27','Reported killed','Reported combat death, no exact place of death; no death dot.'),loc('mac_sick','ind_001','sick','1776-02-27','reported_present','macdonald_quote|macdonald','Quoted recollection and NCpedia biography','Reported sickness / absence','Not physically at the encounter; unknown quarters.'),loc('mac_custody','ind_001','mocr','1776-02-28','reported_present','macdonald_quote|macdonald','Quoted recollection and biography','Post-battle custody','Reported captured in sick quarters and taken to Caswell’s camp, general locality only.'),
loc('marion_salem','ind_093','salem','1781-03-01','attested','fmp_salem','FMP II printed p.50/PDF93','Order dateline: Camp at Salem','Dated general order from camp at Salem; approximate church vicinity only.'),loc('watson_cantey','ind_121','cantey','1781-03-09','attested','fmp_watson','FMP II p.66/PDF109','Letter dateline','Cantey’s House dateline, exact parcel unknown.'),loc('greene_guilford','ind_118','guilford','1781-03-15','attested','greene|guilford','Greene Mar16 report, LOC broadside p.1','Battle presence','Approximate preserved battlefield locality.'),loc('greene_iron','ind_118','ironworks','1781-03-16','attested','greene|ironworks','Greene Mar16 report dateline','Letter dateline','Iron Works location recorded, exact protected site withheld.'),
loc('marion_sampit','ind_093','sampit','1781-03-20','reported_present','fmp_sampit','FMP II p.64/PDF107, Watson narrative','Sampit encounter','Reported by Watson; broad historic locality only.'),loc('watson_sampit','ind_121','sampit','1781-03-20','attested','fmp_sampit','FMP II p.64/PDF107, Watson narrative','Sampit encounter','Self-reported encounter, no precise personal position.'),loc('horry_sampit','ind_111','sampit','1781-03-20','reported_present','fmp_sampit|horry_museum','FMP II p.64 and museum p.2','Attributed campaign role','Later editorial/museum association; hold individual placement.',0,'','inferred','hold'),
loc('young_temp','ind_062','cowpens','1781-01-16','unit_association','young','orig p50–51/PDF3–4','Reported temporary cavalry attachment','Source reports attachment under Washington, no personal point.'),loc('young17','ind_062','cowpens','1781-01-17','reported_present','young','orig p3/PDF1; p50–51/PDF3–4','Retrospective battle testimony','No exact personal coordinates.'),loc('young_wound','ind_062','cowpens','1781-01-17','casualty','young','orig p3/PDF1','Reported wounded and captured','Later escaped; no exact place or date. Existing casualty None under review.'),loc('wash17','ind_033','cowpens','1781-01-17','group_proxy','moncure','Map 8, printed p49/PDF56','Cavalry group label','Formation label only; view in Battle Mode.'),loc('pick17','ind_034','cowpens','1781-01-17','group_proxy','moncure','Map 8, printed p49/PDF56','Militia group label','Formation label only.'),loc('how17','ind_032','cowpens','1781-01-17','group_proxy','moncure','Map 8, printed p49/PDF56','Infantry group label','Formation label only.'),loc('mc17','ind_071','cowpens','1781-01-17','unit_association','mcjunkin','PDF3, name/date discrepancies','Reported campaign association','McJunkin recollection Jan19, actual battle Jan17; not specific phase location.',0,'','documented','hold')];
const stops=[['1773-02-28','Charleston Harbor arrival',0],['1773-02-28','Charles Town coffeehouse meeting',1],['1773-03-10','Evidence gap — no documented stop',null],['1773-03-20','Hobcaw Ferry / unnamed plantation',null],['1773-03-21','Georgetown arrival',null],['1776-02-18','Cross Creek muster',null],['1776-02-26','Moore’s Creek vicinity',null],['1776-02-27','Moore’s Creek Bridge',null],['1776-02-28','Post-battle custody',null],['1781-01-16','Cowpens attachment evidence',null],['1781-01-17','Cowpens — enter Battle Mode',null],['1781-03-01','Marion’s Salem order',null],['1781-03-09','Watson at Cantey’s House',null],['1781-03-15','Greene at Guilford',null],['1781-03-16','Greene’s Iron Works report',null],['1781-03-20','Marion & Watson at Sampit',null]];
const battles=[{id:'bat_001',name:'Moore’s Creek',lat:34.4579,lng:-78.109,date:'1776-02-27',stop:7},{id:'bat_002',name:'Cowpens',lat:35.1307,lng:-81.8096,date:'1781-01-17',stop:10},{id:'bat_guilford_17810315',name:'Guilford Courthouse',lat:36.132255,lng:-79.842456,date:'1781-03-15',stop:13},{id:'bat_003',name:'Sampit locality',lat:33.364433,lng:-79.4579,date:'1781-03-20',stop:15}];
const phaseData=[{pdf:56,printed:49,fig:8,title:'Initial dispositions',dots:{ind_033:[52.542,15.904],ind_032:[28.814,45.752],ind_034:[27.119,52.07]}},{pdf:60,printed:53,fig:9,title:'British advance',dots:{ind_033:[52.203,16.122],ind_032:[29.492,45.752],ind_034:[28.136,52.07]}},{pdf:61,printed:54,fig:10,title:'Skirmish line withdraws',dots:{ind_033:[52.542,16.122],ind_032:[28.814,45.752],ind_034:[28.814,52.07]}},{pdf:62,printed:55,fig:11,title:'British attack and militia withdrawal',dots:{ind_033:[52.542,16.122],ind_032:[28.814,45.752],ind_034:[27.119,51.852]}},{pdf:64,printed:57,fig:12,title:'Continental withdrawal',dots:{ind_033:[52.881,33.987],ind_032:[32.881,32.026],ind_034:[49.153,26.58]}},{pdf:66,printed:59,fig:13,title:'Continental counterattack',dots:{ind_033:[52.542,33.769],ind_034:[48.814,26.797]}},{pdf:68,printed:61,fig:14,title:'Later battle state',dots:{}}];

return {people, sourceRegistry, places, locations, stops, battles, phaseData};
})();
const __m_army_symbols=(()=>{
// Modern retrospective display convention. Independent review of FM 1-02.2 (23 Jan 2025, incl C1),
// ch. 2 Tables 2-1, 2-2, 2-3, 2-7; Field A function, B echelon, T designation, M higher formation.
// Modern visual convention only, not period artifacts or proof of capability/strength.
const manual='https://rdl.train.army.mil/catalog-ws/view/100.ATSC/CD4DFE54-1C0B-43D9-B8BA-B869F10E6561-1739243205786/FM_1_02x2wc1.pdf';
const fields=(functionType,designation='',higher='',note='',echelon=null)=>({functionType,designation,higher,note,echelon});
const unitSymbolFields={
 washington:fields('cavalry','','','Composite cavalry command; no supported represented organizational echelon.'),
 howard:fields('infantry','','','Mixed light infantry command; no supported represented organizational echelon.'),
 pickens:fields('unknown','','','Composite volunteer command; unknown uniform functional branch and represented echelon.'),
 skirmish:fields('unknown','','','Tactical role, not an organizational unit.'),
 legion_a:fields('cavalry','','BL','Source block A; Legion cavalry component, not a separate formal organization.'),
 legion_b:fields('cavalry','','BL','Source block B; Legion cavalry component, not a separate formal organization.'),
 legion_i:fields('infantry','','BL','Legion infantry element; no independently verified echelon.'),
 seventh:fields('infantry','7 FT DET','','7th Regiment contingent, not proof whole regiment represented.'),
 seventeenth:fields('cavalry','17 LD DET','','17th Light Dragoons detachment, not the whole regiment.'),
 seventyfirst:fields('infantry','1/71 FT DET','','Part of 1st Battalion, 71st Regiment, not a verified complete battalion in this symbol.'),
 light:fields('infantry','','','Light infantry formation, no supported organizational echelon.')
};
function symbolSpec(id,side='patriot',anonymous=false){
 const f=anonymous?fields('unknown','','','Source block has unknown function and echelon.'):unitSymbolFields[id]??fields('unknown');
 return {...f,affiliation:side==='british'?'hostile':'friendly',frame:side==='british'?'diamond':'rectangle'};
}
function armySymbol(id,side='patriot',anonymous=false){
 const spec=symbolSpec(id,side,anonymous),hostile=spec.frame==='diamond';
 const frame=hostile?'M28 2L48 22L28 42L8 22Z':'M4 9H52V35H4Z',fill=hostile?'#d88987':'#87bfd8',shade=hostile?'#7c3e3c':'#31596c',ink='#1b292c';
 const func=spec.functionType==='infantry'?'M16 14L40 30M40 14L16 30':spec.functionType==='cavalry'?'M16 30L40 14':'';
 const icon=func?'<path d="'+func+'" stroke="'+ink+'" stroke-width="2.8" fill="none" stroke-linecap="square"/>':'';
 const letters=spec.echelon===1?'I':spec.echelon===2?'II':spec.echelon===3?'III':'';
 const amp=letters?'<text x="28" y="5" text-anchor="middle" font-size="8" font-weight="800">'+letters+'</text>':'';
 return '<svg class="army-symbol" viewBox="0 0 56 48" aria-hidden="true" data-frame="'+spec.frame+'" data-function="'+spec.functionType+'" data-echelon="'+(spec.echelon??'unknown')+'"><path d="'+frame+'" transform="translate(1 4)" fill="'+shade+'" stroke="#24312c" stroke-width="1.2"/><path d="'+frame+'" fill="'+fill+'" stroke="'+ink+'" stroke-width="2.2"/><path d="'+frame+'" fill="none" stroke="#f6edcb" stroke-width=".55" opacity=".8"/>'+icon+amp+'</svg>';
}
function dossierIcon(){return '<svg class="dossier-icon" viewBox="0 0 20 15" aria-hidden="true"><rect x="1" y="2" width="18" height="12" rx="1" fill="none" stroke="currentColor"/><path d="M4 5H16M4 8H16M4 11H12" stroke="currentColor" stroke-width="1"/></svg>'}
// Echelon amplifiers for source-attributed historical roster-parent organizations only.
// These are not current battlefield unit size/quantity, nor a separately placed physical symbol.
const rosterParentEchelon={spartanburg_thomas:{mark:'II',name:'Battalion',source:'Babits Map 8, p.74 and pp.38–40'},spartanburg_roebuck:{mark:'II',name:'Battalion',source:'Babits Map 8, p.74 and pp.38–40'},little_river:{mark:'III',name:'Regiment (roster parent only)',source:'Babits pp.38–40'},fair_forest:{mark:'III',name:'Regiment (roster parent only)',source:'Babits pp.38–40'}};
const organizationExamples=[['Ø','Team / crew'],['•','Squad'],['••','Section'],['•••','Platoon'],['I','Company / troop / battery'],['II','Battalion / squadron'],['III','Regiment'],['X','Brigade']];
const personEchelon={ind_058:rosterParentEchelon.spartanburg_thomas,ind_059:rosterParentEchelon.spartanburg_roebuck,ind_054:rosterParentEchelon.little_river,ind_056:rosterParentEchelon.fair_forest,ind_078:{mark:'I',name:'Company affiliation',source:'Babits pp.31–32,38–40'},ind_080:{mark:'I',name:'Company affiliation',source:'Babits pp.38–40'}};

return {manual, unitSymbolFields, symbolSpec, armySymbol, dossierIcon, rosterParentEchelon, organizationExamples, personEchelon};
})();
const __m_scene_model=(()=>{
// Historical coordinates are source-diagram percentages, not modern geography.
// The design recovers the original source-frame aspect ratio and rotates it using
// Moncure's printed Map 8 north arrow. Four source-graphic group centroid comparisons
// to the independent NPS brochure constrain a *display* scale only, not historical
// geography. See moncure-nps-display-fit.json for the ~113 m graphic mismatch and holdout.
const fit={sourceFrame:[590,917],thetaImgDownDeg:-51.40435272638414,displayScaleMPerRawPx:1.06197739565088,matrix:[[.6624829760545594,.8300074067809997,425407.2282519706],[.8300074067809997,-.6624829760545594,3888423.645621888]],bounds:[425000,3886600,427500,3889100],status:'COMPARATIVE_SOURCE_GRAPHIC_DISPLAY_ONLY'};

const rad=x=>x*Math.PI/180;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
function illustrativePoint([x,y]){
 const rx=590*(.10+(x-12)*.45/75),ry=917*(.12+(y-8)*.77/79),[a,b]=fit.matrix;
 const displayE=a[0]*rx+a[1]*ry+a[2],displayN=b[0]*rx+b[1]*ry+b[2];
 // Normalized render coordinates only: never assign these to a person or historic unit.
 return utmTracePoint([displayE,displayN],fit.bounds)
}
function elevationAt(d,x,y){const xx=clamp((x+.5)*d.cols-.5,0,d.cols-1),yy=clamp((y+.5)*d.rows-.5,0,d.rows-1),c=Math.floor(xx),r=Math.floor(yy),c1=Math.min(d.cols-1,c+1),r1=Math.min(d.rows-1,r+1),a=xx-c,b=yy-r;return ((d.values[r*d.cols+c]*(1-a)+d.values[r*d.cols+c1]*a)*(1-b)+(d.values[r1*d.cols+c]*(1-a)+d.values[r1*d.cols+c1]*a)*b)/100}
function cameraProjection(state,w,h){const yaw=rad(state.yaw),pitch=rad(state.pitch),co=Math.cos(yaw),si=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);const span=Math.min(w*(w<760?.81:1.03),h/(Math.abs(co)*cp+Math.abs(si)*cp+.20))*state.zoom;return {co,si,cp,sp,span,cx:w*(.50+state.panX),cy:h*(.53+state.panY),w,h,exag:state.exag}}
function project(p,c){const x=p.x*c.co-p.y*c.si,y=p.x*c.si+p.y*c.co,e=p.z*c.exag;return {x:c.cx+x*c.span,y:c.cy+(y*c.cp-e*c.sp)*c.span,depth:y*c.sp+e*c.cp}}
function worldPoint(d,p,lift=0){return {x:p.x,y:p.y,z:(elevationAt(d,p.x,p.y)-d.meanGridMin)/2500+lift}}
function blendPoint(from,to,t){const k=clamp(t,0,1);return {x:from.x+(to.x-from.x)*k*k*(3-2*k),y:from.y+(to.y-from.y)*k*k*(3-2*k)}}
// Modern source-specific comparison only. The projected source trace is NOT
// a historic unit location, nor an input to the Moncure source-diagram playback.
function utmTracePoint([e,n],bounds){const [w,s,ee,nn]=bounds;return {x:(e-w)/(ee-w)-.5,y:(nn-n)/(nn-s)-.5}}
// Fit the shared camera to all displayed source-graphic anchors, not to any
// asserted historic geographic point. Keep visible margins for overlays/controls.
function fitSceneCamera(points,w,h,pitch=34,exag=1){
 const cam={yaw:0,pitch,zoom:1,exag,panX:0,panY:0},base=cameraProjection(cam,w,h);
 const bbox=c=>points.map(p=>project(p,c)).reduce((b,p)=>[Math.min(b[0],p.x),Math.min(b[1],p.y),Math.max(b[2],p.x),Math.max(b[3],p.y)],[Infinity,Infinity,-Infinity,-Infinity]);
 let b=bbox(base),padX=w<760?50:150,padY=h<500?126:150;
 cam.zoom=clamp(Math.min((w-padX)/Math.max(1,b[2]-b[0]),(h-padY)/Math.max(1,b[3]-b[1])),.55,4);
 b=bbox(cameraProjection(cam,w,h));cam.panX=(w*.5-(b[0]+b[2])*.5)/w;cam.panY=(h*.49-(b[1]+b[3])*.5)/h;return cam
}

// Invert the camera at the *geometric viewport center only*. Intersect an
// orthographic view ray with the resampled modern elevation surface. A point
// outside the actual covered crop is unavailable rather than extrapolated.
// This is a coarse map-navigation readout; never use it for any historical entity.
function centerGroundReference(d,c){
 if(![c.w,c.h,c.span,c.cp,c.sp,c.cx,c.cy,c.exag].every(Number.isFinite)||c.span<=0||c.cp<=0)return null;
 const xr=(c.w*.5-c.cx)/c.span,yr=(c.h*.5-c.cy)/c.span;
 const at=e=>{const yrot=(yr+e*c.sp)/c.cp;return {x:xr*c.co+yrot*c.si,y:-xr*c.si+yrot*c.co}};
 const h=p=>(elevationAt(d,p.x,p.y)-d.meanGridMin)/2500*c.exag;
 const max=Math.max(0,(d.meanGridMax-d.meanGridMin+.02)/2500*c.exag),f=e=>e-h(at(e));
 let lo=0,hi=max;
 if(f(lo)>0||f(hi)<0)return null;
 // Bisection bounds the elevation intersection even if a highly exaggerated
 // relief field makes a simple repeated height estimate oscillate.
 for(let i=0;i<40;i++){const mid=(lo+hi)/2;if(f(mid)<0)lo=mid;else hi=mid}
 const p=at((lo+hi)/2),eps=.5-0.5/d.cols;
 if(p.x < -eps || p.x > eps || p.y < -eps || p.y > eps)return null;
 const [w,s,e,n]=d.sourceBounds;return {easting:w+(p.x+.5)*(e-w),northing:n-(p.y+.5)*(n-s)}
}
// View-only navigation: approximate drawing-plane coordinates, not geographic
// locations. Preserve the drawing point beneath the cursor while changing zoom
// or view angle; this does not infer historical route or placement.
function drawingPlaneAt(sx,sy,c){const xr=(sx-c.cx)/c.span,yr=(sy-c.cy)/(c.span*c.cp);return {x:xr*c.co+yr*c.si,y:-xr*c.si+yr*c.co,z:0}}
function anchoredCameraChange(state,w,h,from,to,patch={}){
 const anchor=drawingPlaneAt(from.x,from.y,cameraProjection(state,w,h)),next={...state,...patch};
 next.zoom=clamp(next.zoom,.55,6.5);next.pitch=clamp(next.pitch,0,65);
 const p=project(anchor,cameraProjection(next,w,h));next.panX=clamp(next.panX+(to.x-p.x)/w,-3,3);next.panY=clamp(next.panY+(to.y-p.y)/h,-3,3);return next
}
function panCamera(state,w,h,dx,dy){return {...state,panX:clamp(state.panX+dx/w,-3,3),panY:clamp(state.panY+dy/h,-3,3)}}
function reframeCamera(state,oldW,oldH,w,h){
 if(!oldW||!oldH||!w||!h)return {...state};
 const anchor=drawingPlaneAt(oldW*.5,oldH*.5,cameraProjection(state,oldW,oldH)),next={...state},p=project(anchor,cameraProjection(next,w,h));next.panX=clamp(next.panX+(w*.5-p.x)/w,-3,3);next.panY=clamp(next.panY+(h*.5-p.y)/h,-3,3);return next
}
function pointerAngleDelta(before,after){return (after-before+Math.PI*3)%(Math.PI*2)-Math.PI}
function selectedPersonState(id,projection,unitNames){const current=projection.currentLinked.get(id),last=projection.ghostLinked.get(id);if(current)return {kind:'current',unit:current,label:'Current source link · '+(unitNames[current]?.name??current)};if(last)return {kind:'last',unit:last,label:'Last source link · '+(unitNames[last]?.name??last)+' — not current'};return {kind:'unplaced',unit:null,label:'No current source-labelled placement'} }

return {fit, clamp, illustrativePoint, elevationAt, cameraProjection, project, worldPoint, blendPoint, utmTracePoint, fitSceneCamera, centerGroundReference, drawingPlaneAt, anchoredCameraChange, panCamera, reframeCamera, pointerAngleDelta, selectedPersonState};
})();
const __m_terrain_renderer=(()=>{
const {project}=__m_scene_model;
const vs=`attribute vec3 aPos;attribute vec2 aUv;attribute float aShade;uniform vec4 uRot;uniform vec4 uView;uniform vec3 uScreen;varying vec2 vUv;varying float vShade;void main(){float x=aPos.x*uRot.x-aPos.y*uRot.y;float y=aPos.x*uRot.y+aPos.y*uRot.x;float e=aPos.z*uScreen.z;float sy=y*uRot.z-e*uRot.w;float dep=y*uRot.w+e*uRot.z;gl_Position=vec4((uView.x+x*uView.z)/uScreen.x*2.-1.,1.-(uView.y+sy*uView.z)/uScreen.y*2.,-dep,1.);vUv=aUv;vShade=aShade;}`;
const fs=`precision mediump float;varying vec2 vUv;varying float vShade;uniform sampler2D uTexture;uniform float uAerial;void main(){vec3 relief=mix(vec3(.29,.36,.28),vec3(.68,.67,.47),vShade);vec3 image=texture2D(uTexture,vUv).rgb;image=image*(.84+vShade*.27);gl_FragColor=vec4(mix(relief,image,uAerial),1.);}`;
function renderer(canvas,d,onLoad){const gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false});if(!gl)return fallback(canvas,d,onLoad);
 const shader=(kind,src)=>{const s=gl.createShader(kind);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s};
 const prog=gl.createProgram();gl.attachShader(prog,shader(gl.VERTEX_SHADER,vs));gl.attachShader(prog,shader(gl.FRAGMENT_SHADER,fs));gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog));gl.useProgram(prog);
 const n=d.cols,m=d.rows,vals=[],indices=[],e=(r,c)=>d.values[Math.max(0,Math.min(m-1,r))*n+Math.max(0,Math.min(n-1,c))]/100;
 for(let r=0;r<m;r++)for(let c=0;c<n;c++){const x=(c+.5)/n,y=(r+.5)/m,z=(e(r,c)-d.meanGridMin)/2500,dx=(e(r,c+1)-e(r,c-1))/50,dy=(e(r+1,c)-e(r-1,c))/50,shade=Math.max(.15,Math.min(.9,.48-dx*.9-dy*.5+(e(r,c)-d.meanGridMin)/100));vals.push(x-.5,y-.5,z,x,y,shade)}
 for(let r=0;r<m-1;r++)for(let c=0;c<n-1;c++){let i=r*n+c;indices.push(i,i+1,i+n,i+1,i+n+1,i+n)}
 const vbo=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vbo);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vals),gl.STATIC_DRAW);
 for(const [name,size,offset] of [['aPos',3,0],['aUv',2,12],['aShade',1,20]]){const i=gl.getAttribLocation(prog,name);gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,size,gl.FLOAT,false,24,offset)}
 const ibo=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ibo);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices),gl.STATIC_DRAW);
 const uniform=name=>gl.getUniformLocation(prog,name),uRot=uniform('uRot'),uView=uniform('uView'),uScreen=uniform('uScreen'),uAerial=uniform('uAerial');
 const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([85,99,74,255]));for(const p of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,p,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 let ready=false;const img=new Image();img.onload=()=>{gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);ready=true;onLoad()};img.onerror=()=>onLoad();img.src='modern-naip-2m-rgb.png';gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);
 return {type:'WebGL',draw(c,surface){const dpr=Math.min(2,window.devicePixelRatio||1),w=Math.round(c.w*dpr),h=Math.round(c.h*dpr);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(prog);gl.uniform4f(uRot,c.co,c.si,c.cp,c.sp);gl.uniform4f(uView,c.cx,c.cy,c.span,0);gl.uniform3f(uScreen,c.w,c.h,c.exag);gl.uniform1f(uAerial,surface==='aerial'&&ready?1:0);gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0);return ready}}
}
function fallback(canvas,d,onLoad){const ctx=canvas.getContext('2d');if(!ctx)throw Error('No terrain renderer available');const pic=new Image();pic.onload=onLoad;pic.src='modern-naip-2m-rgb.png';const n=d.cols;return{type:'Canvas',draw(c,surface){const dpr=Math.min(2,window.devicePixelRatio||1),w=Math.round(c.w*dpr),h=Math.round(c.h*dpr);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,c.w,c.h);const rows=[];const p=(r,k)=>project({x:(k+.5)/n-.5,y:(r+.5)/n-.5,z:(d.values[r*n+k]/100-d.meanGridMin)/2500},c);for(let r=0;r<n-1;r+=3)for(let k=0;k<n-1;k+=3){const s=Math.min(3,n-1-r,n-1-k),pts=[p(r,k),p(r,k+s),p(r+s,k+s),p(r+s,k)];rows.push({r,k,s,pts,depth:pts.reduce((q,v)=>q+v.depth,0)/4})}rows.sort((a,b)=>a.depth-b.depth);for(const {r,k,s,pts} of rows){const [a,b,z,q]=pts;ctx.beginPath();ctx.moveTo(a.x,a.y);for(const v of [b,z,q])ctx.lineTo(v.x,v.y);ctx.closePath();const level=(d.values[r*n+k]/100-d.meanGridMin)/35;ctx.fillStyle='rgb('+[80+50*level,96+47*level,65+25*level].map(Math.round).join(',')+')';ctx.fill();ctx.strokeStyle=ctx.fillStyle;ctx.stroke();if(surface==='aerial'&&pic.naturalWidth){let sw=pic.naturalWidth*s/n,sh=pic.naturalHeight*s/n;ctx.save();ctx.clip();ctx.transform((b.x-a.x)/sw,(b.y-a.y)/sw,(q.x-a.x)/sh,(q.y-a.y)/sh,a.x,a.y);ctx.drawImage(pic,(k+.5)/n*pic.naturalWidth,(r+.5)/n*pic.naturalHeight,sw,sh,0,0,sw,sh);ctx.restore()}}return!!pic.naturalWidth}}}

return {renderer};
})();
const __m_mgrs_grid=(()=>{
// Cowpens private educational modern terrain GIS only. Not a general MGRS converter.
// Grid geometry is represented in the existing NAD83 UTM17N terrain frame; default
// GDAL transformation EPSG:26917 -> EPSG:32617 differs by ~0.000106 m in this crop.
// Datum realizations/epochs are not established; 100m and 1km ONLY, no precise coordinates.
const DEFAULT_BOUNDS=Object.freeze([425000,3886600,427500,3889100]);
const MGRS_PREFIX='17S MU';
const METHOD=Object.freeze({
  label:'Modern reference grid • WGS84 MGRS • 17S MU • 1 km / 100 m',
  datum:'Modern WGS84 MGRS approximated within crop of NAD83 UTM17N (EPSG:26917); no epoch/control survey; coarse cells only',
  source:'NGA Coordinate Systems, https://earth-info.nga.mil/index.php?action=coordsys&dir=coordsys',
  historicalLimit:'Reference grid is for modern terrain only. Historical Moncure/Babits formations and persons are unregistered; do not give them grid references.',
  maxPrecision:'100 m'
});
const [W,S,E,N]=DEFAULT_BOUNDS;
const allowed=new Set([100,1000]);
function intervalCheck(interval){if(!allowed.has(interval))throw new RangeError('Only 100 m and 1000 m reference grids supported');}
function inCrop(e,n){return Number.isFinite(e)&&Number.isFinite(n)&&e>=W&&e<=E&&n>=S&&n<=N;}
function normalized(e,n){return [(e-W)/(E-W),(N-n)/(N-S)];}
function abbrev(m,step){return String(Math.floor((m%100000)/step)).padStart(step===100?3:2,'0');}
function mgrsRef(e,n,interval=1000){
  intervalCheck(interval);
  if(!inCrop(e,n))return null;
  // Read right then up; truncate to enclosing square; never nearest-corner rounding.
  return MGRS_PREFIX+' '+abbrev(e,interval)+' '+abbrev(n,interval);
}
function gridFeatures(bounds=DEFAULT_BOUNDS,interval=1000){
  intervalCheck(interval);
  if(!Array.isArray(bounds)||bounds.length!==4||bounds.some(v=>!Number.isFinite(v)))throw new TypeError('Bounds must be [west,south,east,north]');
  const [w,s,e,n]=bounds;
  if(w>=e||s>=n||!inCrop(w,s)||!inCrop(e,n))throw new RangeError('Grid bounds outside Cowpens crop');
  const lines=[],cells=[];
  for(let v=Math.ceil(w/interval)*interval;v<=e;v+=interval)
    lines.push({axis:'E',valueMeters:v,label:abbrev(v,interval),from:[v,s],to:[v,n],fromNorm:normalized(v,s),toNorm:normalized(v,n),major:v%1000===0});
  for(let v=Math.ceil(s/interval)*interval;v<=n;v+=interval)
    lines.push({axis:'N',valueMeters:v,label:abbrev(v,interval),from:[w,v],to:[e,v],fromNorm:normalized(w,v),toNorm:normalized(e,v),major:v%1000===0});
  for(let x=Math.floor(w/interval)*interval;x<e;x+=interval)for(let y=Math.floor(s/interval)*interval;y<n;y+=interval){
    const west=Math.max(x,w),east=Math.min(x+interval,e),south=Math.max(y,s),north=Math.min(y+interval,n);
    const cx=(west+east)/2,cy=(south+north)/2;
    cells.push({label:mgrsRef(cx,cy,interval),center:[cx,cy],centerNorm:normalized(cx,cy),southwest:[x,y],clippedBounds:[west,south,east,north]});
  }
  return {prefix:MGRS_PREFIX,interval,lines,cells,method:METHOD,bounds};
}

return {DEFAULT_BOUNDS, MGRS_PREFIX, METHOD, mgrsRef, gridFeatures};
})();
const __m_coordinate_readout=(()=>{
// Private, fixed-area Cowpens historical GIS modern-reference readout only.
// No geographic coordinates or grid references for historical individuals or
// source-relative formation symbols. No general coordinate conversion surface.
const {DEFAULT_BOUNDS, mgrsRef, MGRS_PREFIX}=__m_mgrs_grid;
const deepFreeze=value=>{
 if(value!==null&&typeof value==='object'&&!Object.isFrozen(value)){
  Object.values(value).forEach(deepFreeze);Object.freeze(value)
 }return value
};
const SOURCE_METADATA=deepFreeze({
 version:'PF-COWPENS-GEO-v22.1',
 coordinateFrame:'Modern terrain: NAD83 / UTM zone 17N (EPSG:26917)',
 geographicDisplay:'WGS84 geographic (EPSG:4326), approximate; default NAD83→WGS84 transformation evaluated by GDAL',
 grid:MGRS_PREFIX+' (modern WGS84 reference cells; 1 km or 100 m)',
 boundsUTM:DEFAULT_BOUNDS,
 dem:{
  name:'USGS National Map SC Northern D24',
  source:'https://prd-tnm.s3.amazonaws.com/StagedProducts/Elevation/1m/Projects/SC_Northern_D24/TIFF/USGS_1M_17_x42y389_SC_Northern_D24.tif',
  metadata:'https://www.fisheries.noaa.gov/inport/item/79557',
  acquisition:'Dec 5, 2024–Feb 19, 2025 (project range)',
  sha256:'5f750a15eadee57c39364bd2a00ae47d34d414183fd039e5648d160fb00f4075',
  sourcePixelMeters:1,webElevationSamplesMeters:25,
  reportedDatasetQuality:{horizontalClassRMSEXandY_m:.36,reportedClass95Percent_m:.502,verticalClassRMSEZ_m:.10,USGS_DEM_NVA_RMSE_m:.0499,USGS_DEM_VVA_95th_percentile_m:.18,source:'https://www.fisheries.noaa.gov/inport/item/79557',qualification:'Dataset-level class and published vertical results only, not this local crop, web means, or historical position accuracy.'},
  verticalDatum:'NAVD88 metres per project metadata; vertical CRS not encoded in the 1m crop',
  localAbsoluteAccuracy:'Not independently verified. Source pixel spacing is not position or elevation accuracy.'
 },
 imagery:{
  name:'USDA NAIP, via USGS National Map',
  source:'https://imagery.nationalmap.gov/arcgis/rest/services/USGSNAIPImagery/ImageServer',
  acquisition:'Apr 9, 2023',nativePixelMeters:.6,webTextureMeters:2,
  sourceSha256:'111af9b36c6ea710cde92b74cfb6af311a121a6c46156e172bd044d69fc13f38',
  localAbsoluteAccuracy:'Not independently verified. Imagery resolution is not georeferencing accuracy.'
 },
 comparisonSources:{
  nps:{
   citation:'NPS Division of Publications, Cowpens park map (1997 file; PDF made 1998)',
   source:'https://maps-prod.lib.utexas.edu/maps/national_parks/cowpens_park97.pdf',
   sourceSHA256:'f79368b01808df4f0f1545dbbc1f895df5c7fd6eba290d481ca154c7bcb21a47',
   transformId:'PF-COWPENS-NPS-BROCHURE-20261225-v1',
   transformSHA256:'c1edf704407295b1e70f11229162997eb6254e1cdf88311ea307626b3d08d68d',
   controlsResidualM:[28,18.5,10],
   withheldResidualM:[23.5,16.9,2.2],
   residualMeaning:'Modern brochure alignment checks only, not a measured historical error/confidence or troop location.',
   accuracy:'Historical location uncertainty unknown; geographic transfer of printed graphics only.'
  },
  moncure:{
   citation:'John Moncure, The Cowpens Staff Ride and Battlefield Tour (1996), Maps 8–14',
   source:'https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-LPS59122/pdf/GOVPUB-D110-PURL-LPS59122.pdf',
   sourceSHA256:'51c06ab2178a87a0accdb22d0dac370922f0a03090920079777a1714722a27fa',
   transformId:'PF-COWPENS-MONCURE-NPS-COMPARISON-20261225-v1',
   transformSHA256:'68a331d7e67698fd0f550f71e8c725e24ccdc75216ee74a87fd3602b0115a77e',
   graphicResidualRmsM:113.1,
   withheldGraphicResidualM:61.4,
   terrainFit:'HOLD: fixed printed scale contour trial failed independent validation; incomplete DEM coverage.',
   accuracy:'Graphic comparison offsets only; historical position uncertainty unknown; no historical coordinates.'
  },
  babits:{
   citation:'Lawrence E. Babits, A Devil of a Whipping (1998), maps 10 and 12 (printed pp85,91)',
   source:'https://iucat.iu.edu/iun/4615366',
   sourceSHA256:'3c5bb6a56908fcef4319358ce67979aa54f75cceec84ebd77eecb7eaf5b666b8',
   transformId:null,comparisonSHA256:'65102158e31cb149df9d93bec0b37c138fdad9a2bc629188a284cbb542f0812d',
   graphicWithheldResidualM:[182.8,368.1],
   accuracy:'Source-specific diagnostic only; registered overlay HOLD; historical position uncertainty unknown.'
  }
 },
 precision:{
  utmDisplayMeters:100,mgrsCellSizesMeters:[1000,100],latLonDecimalDegrees:3,
  note:'Readout rounding / cell size / raster sampling ≠ measured accuracy. UTM nearest 100 m, MGRS enclosing cells truncated, decimal degrees rounded.'
 },
 accuracy:{
  modern:'Local absolute terrain/imagery position and elevation accuracy not independently established.',
  historic:'Unknown; no historical unit or individual geographic location is asserted.'
 },
 method:{
  datum:'GDAL 3.10.3 default EPSG:26917→32617 transform differs by approximately 0.000106 m in checked crop corners/center. Does NOT establish datum-realization/epoch accuracy. Use modern coarse reference only.',
  mgrs:'https://earth-info.nga.mil/index.php?action=coordsys&dir=coordsys',
  conversion:'Scoped inverse Transverse Mercator on WGS84-compatible UTM frame; compared to independent GDAL EPSG:26917→4326 at representative crop locations.'
 }
});
const [W,S,E,N]=DEFAULT_BOUNDS;
const within=(e,n)=>Number.isFinite(e)&&Number.isFinite(n)&&e>=W&&e<=E&&n>=S&&n<=N;
const deg=180/Math.PI;
// Standard UTM inverse series with zone 17 central meridian and WGS84 ellipsoid.
// Scope is deliberately restricted to verified terrain crop; no generic forward converter.
function inverseZone17(e,n){
 const a=6378137,e2=0.0066943799901413165,ep2=e2/(1-e2),k0=.9996;
 const x=e-500000,M=n/k0,mu=M/(a*(1-e2/4-3*e2**2/64-5*e2**3/256));
 const e1=(1-Math.sqrt(1-e2))/(1+Math.sqrt(1-e2));
 const fp=mu+(3*e1/2-27*e1**3/32)*Math.sin(2*mu)+(21*e1**2/16-55*e1**4/32)*Math.sin(4*mu)+151*e1**3/96*Math.sin(6*mu)+1097*e1**4/512*Math.sin(8*mu);
 const sin=Math.sin(fp),cos=Math.cos(fp),T=Math.tan(fp)**2,C=ep2*cos*cos;
 const N1=a/Math.sqrt(1-e2*sin*sin),R1=a*(1-e2)/(1-e2*sin*sin)**1.5,D=x/(N1*k0);
 const lat=fp-N1*Math.tan(fp)/R1*(D*D/2-(5+3*T+10*C-4*C*C-9*ep2)*D**4/24+(61+90*T+298*C+45*T*T-252*ep2-3*C*C)*D**6/720);
 const lon=-81+(D-(1+2*T+C)*D**3/6+(5-2*C+28*T-3*C*C+8*ep2+24*T*T)*D**5/120)/cos*deg;
 return {lat:lat*deg,lon};
}
const rounded=(x,step)=>Math.round(x/step)*step;
const degreeLabel=(value,places)=>Math.abs(value).toFixed(places);
function modernCoordinateReadout(e,n){
 if(!within(e,n))return deepFreeze({valid:false,context:'Modern camera-reference point outside validated terrain crop or no ground intersection',utmLabel:'—',latLonLabel:'—',mgrs1kmLabel:'—',mgrs100mLabel:'—',sourceMetadata:SOURCE_METADATA,precision:SOURCE_METADATA.precision,accuracy:SOURCE_METADATA.accuracy.modern,historicalGeographicPosition:null});
 const {lat,lon}=inverseZone17(e,n);
 const p=SOURCE_METADATA.precision;
 return deepFreeze({
  valid:true,context:'Modern camera reference (ground intersection, not historical position)',
  utmLabel:'UTM 17N · E '+rounded(e,p.utmDisplayMeters)+' m · N '+rounded(n,p.utmDisplayMeters)+' m (rounded 100 m)',
  latLonLabel:degreeLabel(lat,p.latLonDecimalDegrees)+'° '+(lat>=0?'N':'S')+' · '+degreeLabel(lon,p.latLonDecimalDegrees)+'° '+(lon>=0?'E':'W')+' (WGS84 approx.)',
  mgrs1kmLabel:mgrsRef(e,n,1000)+' (1 km cell)',
  mgrs100mLabel:mgrsRef(e,n,100)+' (100 m cell)',
  sourceMetadata:SOURCE_METADATA,precision:p,accuracy:SOURCE_METADATA.accuracy.modern,historicalGeographicPosition:null
 });
}
// Scoped database/source-schema preview. Readout explicitly has no personal/unit
// modern-coordinate labels. Source-native evidence can remain inspectable.
function sourceGraphicReadout({source,sourceNative=null}={}){
 const meta=SOURCE_METADATA.comparisonSources[source]||null;
 const kind=source==='nps'?'Printed NPS brochure graphic; modern visual comparison only':source==='moncure'?'Moncure comparative display graphic (not registered)':source==='babits'?'Babits source-relative graphic (geographic overlay not registered)':'Documented source association, no geographic position';
 return deepFreeze({context:kind,sourceCitation:meta?.citation||null,sourceURL:meta?.source||null,sourceNative:sourceNative?structuredClone(sourceNative):null,transformId:meta?.transformId??null,accuracy:meta?.accuracy||SOURCE_METADATA.accuracy.historic,modernReference:'Camera readout remains a separate modern terrain reference; no MGRS, UTM or lat/lon assignment to this source graphic or person.',historicalGeographicPosition:null,hold:'HOLD_HISTORICAL_GEOGRAPHIC_POSITION'});
}

return {SOURCE_METADATA, modernCoordinateReadout, sourceGraphicReadout};
})();
const __m_nps_transfer_data=(()=>{
// Exact cartography-reviewed source trace payload, separate from historical formation records.
const npsTransfer={
  "status": "PASS source-specific geographic comparison test; HISTORICAL GEOGRAPHIC ACCURACY HOLD",
  "source": {
    "agency": "National Park Service Division of Publications",
    "title": "Cowpens National Battlefield park map (1997 edition per UT filename; PDF created 1998-08-14)",
    "url": "https://maps-prod.lib.utexas.edu/maps/national_parks/cowpens_park97.pdf",
    "sha256": "f79368b01808df4f0f1545dbbc1f895df5c7fd6eba290d481ca154c7bcb21a47",
    "render_px": [
      2000,
      1736
    ],
    "status": "source map actual PDF visually inspected. Government brochure interpretive recreation, not field survey. Distinct source from Moncure/Babits; cannot transfer its locations."
  },
  "control_manifest": "registration-control.json",
  "transform": {
    "method": "2D similarity from 3 modern controls; three withheld road checks; source map geometry visually generalized",
    "fit_residual_m": [
      28,
      18.5,
      10
    ],
    "holdout_residual_m": [
      23.5,
      16.9,
      2.2
    ]
  },
  "method": "Segment exact printed blue/red outline ink in map render, take convex hull around each unambiguous outline, manually read nearest label/leader. Project ONLY that printed symbol hull/centroid through existing map-specific modern visual fit, round internal UTM for QA, report coarse WGS84 MGRS cells only. Repeated same labels are multiple graphic marks, not necessarily unique units. Separate source from Moncure/Babits.",
  "warning": "Residuals quantify modern brochure alignment alone; historical reconstruction uncertainty is not known. 100 m center cells may straddle adjacent labels and are not claims of historical 100 m accuracy. Prefer 1 km public-level discussion; 100 m is private source-comparison precision. No historical exact polygon or positions, no personal locations. Do not mix with other maps or infer actual formation footprint.",
  "trace_count": 16,
  "patriot_graphics": 8,
  "british_graphics": 8,
  "traces": [
    {
      "trace_id": "P01",
      "side": "Patriot",
      "source_label": "Washington's Cavalry",
      "graphic_group_label": "Washington cavalry diagram group",
      "kind": "printed outlined unit graphic",
      "source_pixel_polygon": [
        [
          617,
          481
        ],
        [
          616,
          482
        ],
        [
          586,
          500
        ],
        [
          584,
          501
        ],
        [
          582,
          499
        ],
        [
          579,
          494
        ],
        [
          578,
          492
        ],
        [
          578,
          491
        ],
        [
          608,
          473
        ],
        [
          610,
          472
        ],
        [
          611,
          472
        ],
        [
          612,
          473
        ],
        [
          614,
          476
        ]
      ],
      "source_pixel_centroid": [
        597.29,
        486.33
      ],
      "approx_transformed_utm_polygon_m": [
        [
          425819,
          3888536
        ],
        [
          425817,
          3888535
        ],
        [
          425770,
          3888516
        ],
        [
          425767,
          3888515
        ],
        [
          425765,
          3888518
        ],
        [
          425762,
          3888526
        ],
        [
          425761,
          3888529
        ],
        [
          425761,
          3888531
        ],
        [
          425808,
          3888550
        ],
        [
          425811,
          3888551
        ],
        [
          425812,
          3888550
        ],
        [
          425813,
          3888549
        ],
        [
          425816,
          3888544
        ]
      ],
      "approx_transformed_graphic_center_utm_m": [
        425790,
        3888533
      ],
      "center_1km_cell": "17S MU 25 88",
      "center_100m_cell": "17S MU 257 885",
      "intersecting_graphic_100m_cells": [
        "17S MU 257 885",
        "17S MU 258 885"
      ],
      "uncertainty_class": "NPS brochure interpreted graphic geotransfer only; manual map alignment; not verified 1781 location",
      "historical_geographic_position": null,
      "person_ids": []
    },
    {
      "trace_id": "P02",
      "side": "Patriot",
      "source_label": "Howard's Continentals",
      "graphic_group_label": "Howard diagram group",
      "kind": "printed outlined unit graphic",
      "source_pixel_polygon": [
        [
          634,
          554
        ],
        [
          635,
          552
        ],
        [
          655,
          522
        ],
        [
          656,
          522
        ],
        [
          658,
          523
        ],
        [
          664,
          527
        ],
        [
          665,
          528
        ],
        [
          664,
          530
        ],
        [
          644,
          560
        ],
        [
          643,
          560
        ],
        [
          641,
          559
        ],
        [
          635,
          555
        ]
      ],
      "source_pixel_centroid": [
        649.5,
        541.0
      ],
      "approx_transformed_utm_polygon_m": [
        [
          425827,
          3888429
        ],
        [
          425829,
          3888431
        ],
        [
          425864,
          3888470
        ],
        [
          425865,
          3888469
        ],
        [
          425868,
          3888468
        ],
        [
          425876,
          3888461
        ],
        [
          425877,
          3888459
        ],
        [
          425875,
          3888456
        ],
        [
          425840,
          3888418
        ],
        [
          425839,
          3888418
        ],
        [
          425836,
          3888420
        ],
        [
          425828,
          3888427
        ]
      ],
      "approx_transformed_graphic_center_utm_m": [
        425852,
        3888444
      ],
      "center_1km_cell": "17S MU 25 88",
      "center_100m_cell": "17S MU 258 884",
      "intersecting_graphic_100m_cells": [
        "17S MU 258 884"
      ],
      "uncertainty_class": "NPS brochure interpreted graphic geotransfer only; manual map alignment; not verified 1781 location",
      "historical_geographic_position": null,
      "person_ids": []
    },
    {
      "trace_id": "P03",
      "side": "Patriot",
      "source_label": "Howard's Continentals",
      "graphic_group_label": "Howard diagram group",
      "kind": "printed outlined unit graphic",
      "source_pixel_polygon": [
        [
          616,
          601
        ],
        [
          607,
          595
        ],
        [
          608,
          593
        ],
        [
          628,
          563
        ],
        [
          629,
          563
        ],
        [
          631,
          564
        ],
        [
          637,
          568
        ],
        [
          638,
          569
        ],
        [
          618,
          599
        ]
      ],
      "source_pixel_centroid": [
        622.64,
        581.49
      ],
      "approx_transformed_utm_polygon_m": [
        [
          425791,
          3888366
        ],
        [
          425780,
          3888376
        ],
        [
          425781,
          3888379
        ],
        [
          425816,
          3888417
        ],
        [
          425818,
          3888417
        ],
        [
          425821,
          3888415
        ],
        [
          425828,
          3888408
        ],
        [
          425829,
          3888406
        ],
        [
          425794,
          3888368
        ]
      ],
      "approx_transformed_graphic_center_utm_m": [
        425805,
        3888392
      ],
      "center_1km_cell": "17S MU 25 88",
      "center_100m_cell": "17S MU 258 883",
      "intersecting_graphic_100m_cells": [
        "17S MU 257 883",
        "17S MU 258 883",
        "17S MU 258 884"
      ],
      "uncertainty_class": "NPS brochure interpreted graphic geotransfer only; manual map alignment; not verified 1781 location",
      "historical_geographic_position": null,
      "person_ids": []
    },
    {
      "trace_id": "P04",
      "side": "Patriot",
      "source_label": "Howard's Continentals",
      "graphic_group_label": "Howard diagram group",
      "kind": "printed outlined unit graphic",
      "source_pixel_polygon": [
        [
          573,
          651
        ],
        [
          574,
          649
        ],
        [
          594,
          619
        ],
        [
          596,
          620
        ],
        [
          602,
          624
        ],
        [
          603,
          625
        ],
        [
          603,
          626
        ],
        [
          602,
          628
        ],
        [
          584,
          655
        ],
        [
          582,
          657
        ],
        [
          574,
          652
        ]
      ],
      "source_pixel_centroid": [
        588.71,
        637.33
      ],
      "approx_transformed_utm_polygon_m": [
        [
          425719,
          3888304
        ],
        [
          425721,
          3888306
        ],
        [
          425756,
          3888345
        ],
        [
          425758,
          3888343
        ],
        [
          425766,
          3888336
        ],
        [
          425767,
          3888334
        ],
        [
          425767,
          3888333
        ],
        [
          425765,
          3888330
        ],
        [
          425734,
          3888296
        ],
        [
          425730,
          3888293
        ],
        [
          425720,
          3888302
        ]
      ],
      "approx_transformed_graphic_center_utm_m": [
        425744,
        3888320
      ],
      "center_1km_cell": "17S MU 25 88",
      "center_100m_cell": "17S MU 257 883",
      "intersecting_graphic_100m_cells": [
        "17S MU 257 882",
        "17S MU 257 883"
      ],
      "uncertainty_class": "NPS brochure interpreted graphic geotransfer only; manual map alignment; not verified 1781 location",
      "historical_geographic_position": null,
      "person_ids": []
    },
    {
      "trace_id": "P05",
      "side": "Patriot",
      "source_label": "Pickens' Militia",
      "graphic_group_label": "Pickens diagram group",
      "kind": "printed outlined unit graphic",
      "source_pixel_polygon": [
        [
          703,
          563
        ],
        [
          703,
          564
        ],
        [
          683,
          594
        ],
        [
          682,
          595
        ],
        [
          680,
          594
        ],
        [
          674,
          590
        ],
        [
          673,
          589
        ],
        [
          673,
          588
        ],
        [
          693,
          558
        ],
        [
          694,
          557
        ],
        [
          695,
          557
        ],
        [
          701,
          561
        ]
      ],
      "source_pixel_centroid": [
        688.16,
        575.76
      ],
      "approx_transformed_utm_polygon_m": [
        [
          425923,
          3888401
        ],
        [
          425923,
          3888399
        ],
        [
          425888,
          3888361
        ],
        [
          425886,
          3888360
        ],
        [
          425884,
          3888362
        ],
        [
          425876,
          3888369
        ],
        [
          425875,
          3888370
        ],
        [
          425875,
          3888372
        ],
        [
          425910,
          3888410
        ],
        [
          425912,
          3888411
        ],
        [
          425913,
          3888411
        ],
        [
          425921,
          3888404
        ]
      ],
      "approx_transformed_graphic_center_utm_m": [
        425899,
        3888386
      ],
      "center_1km_cell": "17S MU 25 88",
      "center_100m_cell": "17S MU 258 883",
      "intersecting_graphic_100m_cells": [
        "17S MU 258 883",
        "17S MU 259 883",
        "17S MU 259 884"
      ],
      "uncertainty_class": "NPS brochure interpreted graphic geotransfer only; manual map alignment; not verified 1781 location",
      "historical_geographic_position": null,
      "person_ids": []
    },
    {
      "trace_id": "P06",
      "side": "Patriot",
      "source_label": "Pickens' Militia",
      "graphic_group_label": "Pickens diagram group",
      "kind": "printed outlined unit graphic",
      "source_pixel_polygon": [
        [
          656,
          636
        ],
        [
          650,
          632
        ],
        [
          648,
          630
        ],
        [
          648,
          629
        ],
        [
          649,
          627
        ],
        [
          667,
          600
        ],
        [
          669,
          598
        ],
        [
          670,
          598
        ],
        [
          676,
          602
        ],
        [
          678,
          604
        ],
        [
          677,
          606
        ],
        [
          657,
          636
        ]
      ],
      "source_pixel_centroid": [
        662.77,
        616.88
      ],
      "approx_transformed_utm_polygon_m": [
        [
          425840,
          3888307
        ],
        [
          425833,
          3888314
        ],
        [
          425830,
          3888317
        ],
        [
          425831,
          3888319
        ],
        [
          425832,
          3888321
        ],
        [
          425864,
          3888356
        ],
        [
          425867,
          3888358
        ],
        [
          425869,
          3888358
        ],
        [
          425876,
          3888351
        ],
        [
          425879,
          3888348
        ],
        [
          425877,
          3888345
        ],
        [
          425842,
          3888307
        ]
      ],
      "approx_transformed_graphic_center_utm_m": [
        425854,
        3888333
      ],
      "center_1km_cell": "17S MU 25 88",
      "center_100m_cell": "17S MU 258 883",
      "intersecting_graphic_100m_cells": [
        "17S MU 258 883"
      ],
      "uncertainty_class": "NPS brochure interpreted graphic geotransfer only; manual map alignment; not verified 1781 location",
      "historical_geographic_position": null,
      "person_ids": []
    },
    {
      "trace_id": "P07",
      "side": "Patriot",
      "source_label": "Pickens' Militia",
      "graphic_group_label": "Pickens diagram group",
      "kind": "printed outlined unit graphic",
      "source_pixel_polygon": [
        [
          614,
          684
        ],
        [
          615,
          682
        ],
        [
          635,
          652
        ],
        [
          639,
          654
        ],
        [
          643,
          657
        ],
        [
          644,
          658
        ],
        [
          644,
          660
        ],
        [
          624,
          690
        ],
        [
          622,
          690
        ],
        [
          616,
          686
        ]
      ],
      "source_pixel_centroid": [
        629.42,
        671.78
      ],
      "approx_transformed_utm_polygon_m": [
        [
          425770,
          3888248
        ],
        [
          425772,
          3888251
        ],
        [
          425807,
          3888289
        ],
        [
          425812,
          3888285
        ],
        [
          425817,
          3888280
        ],
        [
          425819,
          3888278
        ],
        [
          425818,
          3888276
        ],
        [
          425783,
          3888237
        ],
        [
          425780,
          3888238
        ],
        [
          425773,
          3888245
        ]
      ],
      "approx_transformed_graphic_center_utm_m": [
        425795,
        3888262
      ],
      "center_1km_cell": "17S MU 25 88",
      "center_100m_cell": "17S MU 257 882",
      "intersecting_graphic_100m_cells": [
        "17S MU 257 882",
        "17S MU 258 882"
      ],
      "uncertainty_class": "NPS brochure interpreted graphic geotransfer only; manual map alignment; not verified 1781 location",
      "historical_geographic_position": null,
      "person_ids": []
    },
    {
      "trace_id": "P08",
      "side": "Patriot",
      "source_label": "Pickens' Militia",
      "graphic_group_label": "Pickens diagram group",
      "kind": "printed outlined unit graphic",
      "source_pixel_polygon": [
        [
          589,
          722
        ],
        [
          589,
          721
        ],
        [
          609,
          691
        ],
        [
          610,
          690
        ],
        [
          611,
          690
        ],
        [
          613,
          691
        ],
        [
          619,
          695
        ],
        [
          620,
          696
        ],
        [
          600,
          726
        ],
        [
          598,
          728
        ]
      ],
      "source_pixel_centroid": [
        604.36,
        708.72
      ],
      "approx_transformed_utm_polygon_m": [
        [
          425726,
          3888199
        ],
        [
          425726,
          3888201
        ],
        [
          425761,
          3888239
        ],
        [
          425763,
          3888240
        ],
        [
          425765,
          3888240
        ],
        [
          425767,
          3888238
        ],
        [
          425775,
          3888231
        ],
        [
          425776,
          3888230
        ],
        [
          425741,
          3888191
        ],
        [
          425738,
          3888189
        ]
      ],
      "approx_transformed_graphic_center_utm_m": [
        425751,
        3888215
      ],
      "center_1km_cell": "17S MU 25 88",
      "center_100m_cell": "17S MU 257 882",
      "intersecting_graphic_100m_cells": [
        "17S MU 257 881",
        "17S MU 257 882"
      ],
      "uncertainty_class": "NPS brochure interpreted graphic geotransfer only; manual map alignment; not verified 1781 location",
      "historical_geographic_position": null,
      "person_ids": []
    },
    {
      "trace_id": "B01",
      "side": "British",
      "source_label": "Dragoons",
      "graphic_group_label": "Dragoons, upper mark (exact formation unidentified)",
      "kind": "printed outlined unit graphic",
      "source_pixel_polygon": [
        [
          932,
          682
        ],
        [
          926,
          680
        ],
        [
          924,
          679
        ],
        [
          923,
          678
        ],
        [
          924,
          675
        ],
        [
          929,
          661
        ],
        [
          930,
          660
        ],
        [
          932,
          660
        ],
        [
          938,
          662
        ],
        [
          940,
          663
        ],
        [
          940,
          665
        ],
        [
          938,
          671
        ],
        [
          934,
          682
        ]
      ],
      "source_pixel_centroid": [
        931.76,
        670.95
      ],
      "approx_transformed_utm_polygon_m": [
        [
          426223,
          3888181
        ],
        [
          426215,
          3888185
        ],
        [
          426213,
          3888187
        ],
        [
          426211,
          3888189
        ],
        [
          426214,
          3888193
        ],
        [
          426224,
          3888212
        ],
        [
          426225,
          3888213
        ],
        [
          426228,
          3888213
        ],
        [
          426236,
          3888208
        ],
        [
          426239,
          3888207
        ],
        [
          426238,
          3888204
        ],
        [
          426234,
          3888196
        ],
        [
          426226,
          3888181
        ]
      ],
      "approx_transformed_graphic_center_utm_m": [
        426225,
        3888197
      ],
      "center_1km_cell": "17S MU 26 88",
      "center_100m_cell": "17S MU 262 881",
      "intersecting_graphic_100m_cells": [
        "17S MU 262 881",
        "17S MU 262 882"
      ],
      "uncertainty_class": "NPS brochure interpreted graphic geotransfer only; manual map alignment; not verified 1781 location",
      "historical_geographic_position": null,
      "person_ids": []
    },
    {
      "trace_id": "B02",
      "side": "British",
      "source_label": "Light infantry",
      "graphic_group_label": "Light infantry, upper mark (exact formation unidentified)",
      "kind": "printed outlined unit graphic",
      "source_pixel_polygon": [
        [
          929,
          685
        ],
        [
          933,
          687
        ],
        [
          933,
          688
        ],
        [
          932,
          691
        ],
        [
          923,
          716
        ],
        [
          921,
          721
        ],
        [
          920,
          723
        ],
        [
          919,
          723
        ],
        [
          913,
          721
        ],
        [
          911,
          720
        ],
        [
          910,
          719
        ],
        [
          910,
          718
        ],
        [
          914,
          706
        ],
        [
          919,
          692
        ],
        [
          922,
          684
        ],
        [
          923,
          683
        ]
      ],
      "source_pixel_centroid": [
        921.37,
        703.03
      ],
      "approx_transformed_utm_polygon_m": [
        [
          426218,
          3888178
        ],
        [
          426224,
          3888174
        ],
        [
          426223,
          3888173
        ],
        [
          426221,
          3888169
        ],
        [
          426203,
          3888135
        ],
        [
          426199,
          3888128
        ],
        [
          426197,
          3888126
        ],
        [
          426196,
          3888126
        ],
        [
          426188,
          3888130
        ],
        [
          426185,
          3888132
        ],
        [
          426184,
          3888133
        ],
        [
          426184,
          3888135
        ],
        [
          426192,
          3888151
        ],
        [
          426203,
          3888170
        ],
        [
          426209,
          3888181
        ],
        [
          426210,
          3888182
        ]
      ],
      "approx_transformed_graphic_center_utm_m": [
        426204,
        3888154
      ],
      "center_1km_cell": "17S MU 26 88",
      "center_100m_cell": "17S MU 262 881",
      "intersecting_graphic_100m_cells": [
        "17S MU 261 881",
        "17S MU 262 881"
      ],
      "uncertainty_class": "NPS brochure interpreted graphic geotransfer only; manual map alignment; not verified 1781 location",
      "historical_geographic_position": null,
      "person_ids": []
    },
    {
      "trace_id": "B03",
      "side": "British",
      "source_label": "Infantry",
      "graphic_group_label": "Infantry, upper mark (exact formation unidentified)",
      "kind": "printed outlined unit graphic",
      "source_pixel_polygon": [
        [
          908,
          725
        ],
        [
          909,
          723
        ],
        [
          915,
          725
        ],
        [
          919,
          727
        ],
        [
          919,
          729
        ],
        [
          913,
          746
        ],
        [
          912,
          746
        ],
        [
          903,
          743
        ],
        [
          902,
          742
        ],
        [
          904,
          736
        ]
      ],
      "source_pixel_centroid": [
        910.71,
        734.74
      ],
      "approx_transformed_utm_polygon_m": [
        [
          426180,
          3888125
        ],
        [
          426182,
          3888128
        ],
        [
          426190,
          3888124
        ],
        [
          426195,
          3888120
        ],
        [
          426195,
          3888117
        ],
        [
          426182,
          3888094
        ],
        [
          426181,
          3888095
        ],
        [
          426169,
          3888101
        ],
        [
          426168,
          3888102
        ],
        [
          426172,
          3888111
        ]
      ],
      "approx_transformed_graphic_center_utm_m": [
        426182,
        3888111
      ],
      "center_1km_cell": "17S MU 26 88",
      "center_100m_cell": "17S MU 261 881",
      "intersecting_graphic_100m_cells": [
        "17S MU 261 880",
        "17S MU 261 881"
      ],
      "uncertainty_class": "NPS brochure interpreted graphic geotransfer only; manual map alignment; not verified 1781 location",
      "historical_geographic_position": null,
      "person_ids": []
    },
    {
      "trace_id": "B04",
      "side": "British",
      "source_label": "Infantry",
      "graphic_group_label": "Infantry, lower group mark A (exact formation unidentified)",
      "kind": "printed outlined unit graphic",
      "source_pixel_polygon": [
        [
          885,
          790
        ],
        [
          885,
          789
        ],
        [
          889,
          777
        ],
        [
          891,
          772
        ],
        [
          892,
          771
        ],
        [
          894,
          771
        ],
        [
          897,
          772
        ],
        [
          902,
          774
        ],
        [
          902,
          775
        ],
        [
          897,
          790
        ],
        [
          896,
          792
        ],
        [
          895,
          793
        ],
        [
          894,
          793
        ]
      ],
      "source_pixel_centroid": [
        893.52,
        782.01
      ],
      "approx_transformed_utm_polygon_m": [
        [
          426133,
          3888038
        ],
        [
          426133,
          3888039
        ],
        [
          426141,
          3888055
        ],
        [
          426145,
          3888062
        ],
        [
          426147,
          3888063
        ],
        [
          426150,
          3888063
        ],
        [
          426154,
          3888061
        ],
        [
          426161,
          3888057
        ],
        [
          426160,
          3888055
        ],
        [
          426150,
          3888035
        ],
        [
          426148,
          3888033
        ],
        [
          426146,
          3888031
        ],
        [
          426145,
          3888032
        ]
      ],
      "approx_transformed_graphic_center_utm_m": [
        426147,
        3888047
      ],
      "center_1km_cell": "17S MU 26 88",
      "center_100m_cell": "17S MU 261 880",
      "intersecting_graphic_100m_cells": [
        "17S MU 261 880"
      ],
      "uncertainty_class": "NPS brochure interpreted graphic geotransfer only; manual map alignment; not verified 1781 location",
      "historical_geographic_position": null,
      "person_ids": []
    },
    {
      "trace_id": "B05",
      "side": "British",
      "source_label": "Infantry",
      "graphic_group_label": "Infantry, lower group mark B (exact formation unidentified)",
      "kind": "printed outlined unit graphic",
      "source_pixel_polygon": [
        [
          866,
          844
        ],
        [
          866,
          842
        ],
        [
          867,
          839
        ],
        [
          877,
          811
        ],
        [
          878,
          809
        ],
        [
          879,
          808
        ],
        [
          880,
          808
        ],
        [
          886,
          810
        ],
        [
          888,
          811
        ],
        [
          889,
          812
        ],
        [
          886,
          821
        ],
        [
          881,
          835
        ],
        [
          877,
          846
        ],
        [
          876,
          848
        ],
        [
          870,
          846
        ]
      ],
      "source_pixel_centroid": [
        877.34,
        827.66
      ],
      "approx_transformed_utm_polygon_m": [
        [
          426094,
          3887965
        ],
        [
          426094,
          3887968
        ],
        [
          426097,
          3887972
        ],
        [
          426117,
          3888010
        ],
        [
          426119,
          3888012
        ],
        [
          426120,
          3888013
        ],
        [
          426122,
          3888013
        ],
        [
          426130,
          3888009
        ],
        [
          426133,
          3888007
        ],
        [
          426134,
          3888006
        ],
        [
          426128,
          3887993
        ],
        [
          426117,
          3887975
        ],
        [
          426109,
          3887960
        ],
        [
          426107,
          3887957
        ],
        [
          426099,
          3887961
        ]
      ],
      "approx_transformed_graphic_center_utm_m": [
        426114,
        3887986
      ],
      "center_1km_cell": "17S MU 26 87",
      "center_100m_cell": "17S MU 261 879",
      "intersecting_graphic_100m_cells": [
        "17S MU 260 879",
        "17S MU 261 879",
        "17S MU 261 880"
      ],
      "uncertainty_class": "NPS brochure interpreted graphic geotransfer only; manual map alignment; not verified 1781 location",
      "historical_geographic_position": null,
      "person_ids": []
    },
    {
      "trace_id": "B06",
      "side": "British",
      "source_label": "Dragoons",
      "graphic_group_label": "Dragoons, lower-left mark (exact formation unidentified)",
      "kind": "printed outlined unit graphic",
      "source_pixel_polygon": [
        [
          858,
          865
        ],
        [
          859,
          862
        ],
        [
          864,
          848
        ],
        [
          873,
          851
        ],
        [
          875,
          852
        ],
        [
          873,
          858
        ],
        [
          869,
          869
        ],
        [
          868,
          871
        ],
        [
          867,
          871
        ],
        [
          864,
          870
        ],
        [
          859,
          868
        ],
        [
          858,
          867
        ]
      ],
      "source_pixel_centroid": [
        866.18,
        859.6
      ],
      "approx_transformed_utm_polygon_m": [
        [
          426078,
          3887937
        ],
        [
          426080,
          3887941
        ],
        [
          426090,
          3887960
        ],
        [
          426102,
          3887954
        ],
        [
          426105,
          3887952
        ],
        [
          426101,
          3887944
        ],
        [
          426093,
          3887929
        ],
        [
          426091,
          3887926
        ],
        [
          426090,
          3887926
        ],
        [
          426085,
          3887928
        ],
        [
          426079,
          3887932
        ],
        [
          426078,
          3887934
        ]
      ],
      "approx_transformed_graphic_center_utm_m": [
        426091,
        3887943
      ],
      "center_1km_cell": "17S MU 26 87",
      "center_100m_cell": "17S MU 260 879",
      "intersecting_graphic_100m_cells": [
        "17S MU 260 879",
        "17S MU 261 879"
      ],
      "uncertainty_class": "NPS brochure interpreted graphic geotransfer only; manual map alignment; not verified 1781 location",
      "historical_geographic_position": null,
      "person_ids": []
    },
    {
      "trace_id": "B07",
      "side": "British",
      "source_label": "Highlanders",
      "graphic_group_label": "Highlanders mark (exact formation unidentified)",
      "kind": "printed outlined unit graphic",
      "source_pixel_polygon": [
        [
          961,
          882
        ],
        [
          961,
          881
        ],
        [
          965,
          867
        ],
        [
          970,
          850
        ],
        [
          971,
          847
        ],
        [
          972,
          845
        ],
        [
          974,
          845
        ],
        [
          981,
          847
        ],
        [
          982,
          848
        ],
        [
          982,
          851
        ],
        [
          980,
          858
        ],
        [
          975,
          875
        ],
        [
          972,
          885
        ],
        [
          968,
          884
        ]
      ],
      "source_pixel_centroid": [
        971.8,
        864.82
      ],
      "approx_transformed_utm_polygon_m": [
        [
          426221,
          3887890
        ],
        [
          426221,
          3887892
        ],
        [
          426230,
          3887911
        ],
        [
          426241,
          3887934
        ],
        [
          426243,
          3887938
        ],
        [
          426245,
          3887940
        ],
        [
          426248,
          3887940
        ],
        [
          426257,
          3887936
        ],
        [
          426258,
          3887934
        ],
        [
          426258,
          3887930
        ],
        [
          426253,
          3887920
        ],
        [
          426242,
          3887897
        ],
        [
          426236,
          3887884
        ],
        [
          426231,
          3887886
        ]
      ],
      "approx_transformed_graphic_center_utm_m": [
        426240,
        3887912
      ],
      "center_1km_cell": "17S MU 26 87",
      "center_100m_cell": "17S MU 262 879",
      "intersecting_graphic_100m_cells": [
        "17S MU 262 878",
        "17S MU 262 879"
      ],
      "uncertainty_class": "NPS brochure interpreted graphic geotransfer only; manual map alignment; not verified 1781 location",
      "historical_geographic_position": null,
      "person_ids": []
    },
    {
      "trace_id": "B08",
      "side": "British",
      "source_label": "Dragoons",
      "graphic_group_label": "Dragoons, lower-right mark (exact formation unidentified)",
      "kind": "printed outlined unit graphic",
      "source_pixel_polygon": [
        [
          1018,
          856
        ],
        [
          1023,
          831
        ],
        [
          1025,
          823
        ],
        [
          1026,
          823
        ],
        [
          1036,
          825
        ],
        [
          1036,
          826
        ],
        [
          1029,
          861
        ],
        [
          1028,
          863
        ],
        [
          1026,
          863
        ],
        [
          1021,
          862
        ],
        [
          1018,
          861
        ]
      ],
      "source_pixel_centroid": [
        1026.57,
        843.05
      ],
      "approx_transformed_utm_polygon_m": [
        [
          426308,
          3887915
        ],
        [
          426320,
          3887949
        ],
        [
          426325,
          3887960
        ],
        [
          426326,
          3887960
        ],
        [
          426340,
          3887955
        ],
        [
          426340,
          3887954
        ],
        [
          426322,
          3887905
        ],
        [
          426321,
          3887903
        ],
        [
          426318,
          3887903
        ],
        [
          426311,
          3887906
        ],
        [
          426307,
          3887908
        ]
      ],
      "approx_transformed_graphic_center_utm_m": [
        426323,
        3887931
      ],
      "center_1km_cell": "17S MU 26 87",
      "center_100m_cell": "17S MU 263 879",
      "intersecting_graphic_100m_cells": [
        "17S MU 263 879"
      ],
      "uncertainty_class": "NPS brochure interpreted graphic geotransfer only; manual map alignment; not verified 1781 location",
      "historical_geographic_position": null,
      "person_ids": []
    }
  ],
  "excluded": [
    {
      "source_label": "Skirmishers / Carolinians / Georgians",
      "status": "HOLD individual point transfer; dotted graphic area only",
      "reason": "Printed dots depict two group bands; no named people, no troop count or exact positions."
    },
    {
      "source_label": "Artillery",
      "status": "HOLD polygon transfer",
      "reason": "Two small stroke annotations, partially adjacent to/obscured by modern exhibit symbols and infantry figures; no exact gun marks or count inferred."
    },
    {
      "source_label": "Morgan's camp",
      "status": "HOLD location transfer",
      "reason": "Text label near walking trail; no verified historical footprint; no place inferred from text anchor."
    }
  ]
};

return {npsTransfer};
})();
const __m_public_cowpens_snapshot=(()=>{
const snapshot={"expectedNames": {"ind_031": "Daniel Morgan", "ind_032": "John Eager Howard", "ind_033": "William Washington", "ind_034": "Andrew Pickens", "ind_035": "Robert Twiggs", "ind_036": "Banastre Tarleton", "ind_037": "Archibald McArthur", "ind_038": "Elijah Clarke", "ind_054": "Joseph Hayes", "ind_055": "Joseph McDowell", "ind_056": "Thomas Brandon", "ind_057": "Samuel Hammond", "ind_058": "John Thomas Jr.", "ind_059": "Benjamin Roebuck", "ind_060": "Francis Triplett", "ind_061": "Thomas Inman", "ind_062": "Thomas Young", "ind_063": "Richard Anderson", "ind_064": "William Cunningham (Patriot)", "ind_070": "Henry Connelly", "ind_071": "Joseph McJunkin", "ind_072": "Dennis Feaster", "ind_073": "Samuel Hand", "ind_074": "William Young", "ind_075": "Richard Crabtree", "ind_076": "Drury Ham", "ind_077": "William Lilly", "ind_078": "Samuel Sexton", "ind_079": "James Irby", "ind_080": "James Ewing"}, "INDIVIDUALS": [], "IND_IND": [], "IND_UNIT": [], "BATTLE_PARTICIPANTS": [], "SOURCES": [], "UNITS": [], "checkedAt": null};

return {snapshot};
})();
const __m_live_db=(()=>{
const {documentaryExpectedNames}=__m_documentary_registry;
const {snapshot}=__m_public_cowpens_snapshot;
const required=['INDIVIDUALS','IND_IND','IND_UNIT','BATTLE_PARTICIPANTS','SOURCES','UNITS'];
const endpoint='/.netlify/functions/sheets-public?sheet=';
let pending=null;
const publicDbUrl='/';
const registryExpected={...snapshot.expectedNames,...documentaryExpectedNames};
const pick=(r,fields)=>r?Object.fromEntries(fields.map(k=>[k,String(r[k]??'')])):null;
const keyMap=(rows,key)=>{const m=new Map();for(const r of rows){if(!r[key])continue;if(m.has(r[key]))m.set(r[key],null);else m.set(r[key],r)}return m};
const refs=r=>String(r?.source_ids??'').split('|').map(x=>x.trim()).filter(Boolean);
const https=url=>{try{const p=new URL(url);return p.protocol==='https:'&&!['drive.google.com','docs.google.com'].includes(p.hostname)?p.href:''}catch{return ''}};
function profileFromDataset(ds,id){
 if(!registryExpected[id])return {status:'candidate',id};
 const indexed=keyMap(ds.INDIVIDUALS,'ind_id'),person=indexed.get(id);if(!person||person.full_name!==registryExpected[id])return {status:'identity-hold',id,expected:registryExpected[id],observed:person?.full_name??'missing or duplicate ID'};
 const units=keyMap(ds.UNITS,'unit_id'),sources=keyMap(ds.SOURCES,'src_id'),memberships=ds.IND_UNIT.filter(r=>r.ind_id===id).map(r=>({...pick(r,['link_id','unit_id','rank','date_from','date_to','source_ids']),unit_name:units.get(r.unit_id)?.name??''})),participants=ds.BATTLE_PARTICIPANTS.filter(r=>r.ind_id===id&&r.battle_id==='bat_002').map(r=>({...pick(r,['bp_id','unit_id','source_ids']),unit_name:units.get(r.unit_id)?.name??''})),network=ds.IND_IND.filter(r=>r.ind_id_a===id||r.ind_id_b===id).map(r=>{const other=r.ind_id_a===id?r.ind_id_b:r.ind_id_a;const p=indexed.get(other);return {...pick(r,['edge_id','relationship','source_ids']),other_id:other,other_name:p?.full_name??'Unresolved linked ID',rosterLink:!!p&&registryExpected[other]===p.full_name}});
 const sourceIds=[...new Set([person,...memberships,...participants,...network].flatMap(refs))];const sourceRecords=sourceIds.map(k=>{const r=sources.get(k);return r?{id:k,title:String(r.title??''),type:String(r.type??''),repository:String(r.repository??''),url:https(r.url)}:{id:k,title:'Unresolved source ID',type:'',repository:'',url:''}});
 return {status:'matched',id,person:pick(person,['ind_id','full_name','birth_year','death_year','rank','affiliation','evidence_type','occupation']),memberships,participants,network,sourceRecords};
}
async function liveDataset(){
 if(pending)return pending;
 pending=(async()=>{const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),16000);try{const entries=await Promise.all(required.map(async sheet=>{const r=await fetch(endpoint+sheet,{signal:controller.signal,credentials:'omit',cache:'no-store'});if(!r.ok)throw Error(sheet+' HTTP '+r.status);const d=await r.json();if(d.sheet!==sheet||!Array.isArray(d.rows)||!d.rows.every(x=>x&&typeof x==='object'&&!Array.isArray(x)))throw Error('Malformed '+sheet);return [sheet,d.rows]}));return {status:'live',checkedAt:new Date().toISOString(),...Object.fromEntries(entries)}}catch(err){return {...snapshot,status:'unavailable',fallbackReason:String(err?.message??err)}}finally{clearTimeout(timer)}})();return pending;
}
async function getLiveCowpensPerson(id){if(!registryExpected[id])return {status:'candidate',id};const d=await liveDataset();return d.status==='unavailable'?{status:'unavailable',id,dataStatus:d.status}:{...profileFromDataset(d,id),dataStatus:d.status,checkedAt:d.checkedAt}};
function getSnapshotCowpensPerson(id){return registryExpected[id]?{status:'unavailable',id,dataStatus:'unavailable'}:{status:'candidate',id}};

return {publicDbUrl, registryExpected, profileFromDataset, liveDataset, getLiveCowpensPerson, getSnapshotCowpensPerson};
})();
const __m_scene=(()=>{
const {documentaryRegistry}=__m_documentary_registry;
const {overlayReview}=__m_cowpens_dec25_review;
const {chooseCardPlacement, labelRect}=__m_card_placement;
const {formationContinuity, formationRecord, formationSummary, transitionPlan}=__m_formation_continuity;
const {commandsForPhase, commandLabel}=__m_commander_map;
const {phasePresentation, commanders, nameFor, noteFor, placementLabel, phaseCitation, commandAssociations, commanderGroup, howardMorganEncounter, individualSourceNotes}=__m_historical_presentation;
const {evidenceRecords, evidenceCategories, searchEvidence, safeEvidenceUrl}=__m_evidence_directory;
const {babitsComparisons, babitsSources}=__m_babits_comparison_directory;
const {frames, units, moncure}=__m_unit_first_data;
const {sourceScene}=__m_source_scene;
const {continuityProjection}=__m_continuity_display;
const {people}=__m_data;
const {rosterIds}=__m_board_model;
const {armySymbol, symbolSpec, manual}=__m_army_symbols;
const {allEvidence, allEvidenceBy, britishOverrides}=__m_british_roster_overlay;
const {overrides, babits}=__m_tabletop_hierarchy;
const {historyPhases, weather, artifacts, orderOfBattle, additionalRecords, derivativeLeads}=__m_history_content;
const {illustrativePoint, worldPoint, cameraProjection, project, clamp, utmTracePoint, fitSceneCamera, centerGroundReference, anchoredCameraChange, panCamera, reframeCamera, pointerAngleDelta, selectedPersonState}=__m_scene_model;
const {renderer}=__m_terrain_renderer;
const {gridFeatures}=__m_mgrs_grid;
const {modernCoordinateReadout, SOURCE_METADATA, sourceGraphicReadout}=__m_coordinate_readout;
const {npsTransfer}=__m_nps_transfer_data;
const {getLiveCowpensPerson, getSnapshotCowpensPerson, publicDbUrl}=__m_live_db;
const $=id=>document.getElementById(id),d=window.COWPENS_DEM,stage=$('stage'),canvas=$('terrain'),layer=$('formations'),svg=$('marks'),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=x=>String(x??'').replace(/[&<>"']/g,v=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[v]));
const faceNames={washington:'WASH',howard:'HOWD',pickens:'PICK',skirmish:'RIFLE',legion_a:'LEG A',legion_b:'LEG B',legion_i:'LEG I',seventh:'7 FT',seventeenth:'17 LD',seventyfirst:'1/71',light:'LT INF'};
const maxLinked={};for(let i=0;i<7;i++)for(const [id,rows] of Object.entries(continuityProjection(i).visible))maxLinked[id]=Math.max(maxLinked[id]??0,rows.length);
const preset={yaw:-18,pitch:42,zoom:1.40,exag:1,panX:0,panY:0},cam={...preset};let phase=0,playing=false,playingAt=0,pausedPlaybackAt=null,transition=null,scheduled=false,selected=null,trackedPerson=null,outlinesVisible=true,earlierVisible=true,formerVisible=false,surface='aerial',activePanel=null,projection=continuityProjection(0);
const markers=new Map(),anon=new Map(),personNodes=new Map(),commandNodes=new Map(),railNodes=new Map();let outgoing=[],outgoingArrows=[],outgoingNamed=[],outgoingCommands=[];
const registryBy=Object.fromEntries(people.map(p=>[p.ind_id,p]));
const fullProfile=id=>({...allEvidenceBy[id],...(overrides[id]?{...overrides[id],link:babits}:{}),...(britishOverrides[id]??{})});
const linkedSourceLabel=s=>s.url==='https://iucat.iu.edu/iun/4615366'?s.label+' · Edition catalog, not full text':s.label;
function sourceLinks(arr){return '<ul class="source-list">'+(arr??[]).map(s=>'<li>'+(s.url?'<a target="_blank" rel="noopener" href="'+esc(s.url)+'">'+esc(linkedSourceLabel(s))+'</a>':esc(s.label)+' <small>(printed locator only)</small>')+'</li>').join('')+'</ul>'}
function el(tag,cls){const e=document.createElement(tag);e.className=cls;return e}
function put(el,p){el.style.left=p.x+'px';el.style.top=p.y+'px';el.style.zIndex=String(Math.max(1,Math.round(p.depth*1000)+2000))}
function initMarker(m){const root=el('div','marker '+m.side),face=el('button','unit-face'),pips=el('div','pips'),name=el('span','unit-label'),code=el('span','unit-code'),last=el('span','unit-last');face.innerHTML=armySymbol(m.id,m.side);code.textContent=faceNames[m.id]??units[m.id].short;last.textContent='EARL.';name.append(code,last);root.append(face,pips,name);layer.append(root);root.dataset.unit=m.id;root.dataset.capacity=(maxLinked[m.id]??0)>=5?'dense':'standard';root.dataset.current='true';root.title=nameFor(m.id,units);face.onclick=()=>openUnit(m.id);root.onclick=e=>{if(!e.target.closest('button'))openUnit(m.id)};return {root,face,pips,name,point:illustrativePoint(m.point),target:illustrativePoint(m.point),from:illustrativePoint(m.point),data:m}}
// A formation has a permanent record even when its current diagram labels no location.
function syncFormationRail(){
 const summary=formationSummary(phase);
 $('formationCount').textContent=summary.current+' shown · '+summary.earlier+' earlier / unknown'+(summary.roleEnded?' · '+summary.roleEnded+' withdrawn role':'')+(summary.notDepicted?' · '+summary.notDepicted+' not depicted':'')+' / '+summary.total;
 for(const r of formationContinuity(phase)){
  let b=railNodes.get(r.id);
  if(!b){b=el('button','formation-chip '+r.side);b.dataset.formationId=r.id;b.innerHTML='<span class="chip-symbol">'+armySymbol(r.id,r.side)+'</span><span><b>'+esc(faceNames[r.id]??units[r.id].short)+'</b><small></small></span>';b.onclick=()=>openUnit(r.id);$(r.side==='british'?'britishRail':'patriotRail').append(b);railNodes.set(r.id,b)}
  b.dataset.status=r.status;b.dataset.selected=String(selected===r.id||!!trackedPerson&&projection.linked.get(trackedPerson)===r.id);b.querySelector('small').textContent=r.status==='earlier'?'Earlier M'+r.last.lastFig:r.label;
  b.title=nameFor(r.id,units)+' · '+r.label+' · '+r.detail;b.setAttribute('aria-label',nameFor(r.id,units)+'; '+r.label+(r.status==='earlier'?'; last labelled map '+r.last.lastFig:''));
 }
}
function visibleNamed(m){return !m.ghost||(earlierVisible&&formationRecord(m.id,phase)?.showPrior)}
function inertClone(root){
 const copy=root.cloneNode(true);copy.removeAttribute('id');copy.removeAttribute('data-unit');copy.removeAttribute('data-command-id');copy.removeAttribute('data-current');copy.removeAttribute('data-last-figure');copy.classList.add('transition-clone');copy.setAttribute('aria-hidden','true');copy.inert=true;
 for(const child of copy.querySelectorAll('[id],[data-person],button')){child.removeAttribute('id');child.removeAttribute('data-person');if(child.tagName==='BUTTON')child.tabIndex=-1}
 copy.querySelector('.pips')?.remove();copy.style.pointerEvents='none';copy.hidden=false;layer.append(copy);return copy;
}
function captureNamed(v){
 if(v.root.hidden||Number(v.root.style.opacity||1)<.08)return null;
 return {root:inertClone(v.root),point:{...v.target},offset:[...(v.visualOffset??v.offset??[0,0])],opacity:Number(v.root.style.opacity||1)};
}
function clearSnapshots(group){for(const a of group)a.root.remove()}
function currentAlpha(root){return Math.min(1,Math.max(0,Number(root.style.opacity||1)))}
function namedBase(m){return m.ghost ? .58 : 1}
function syncCommandLabels(crossfade=false){
 for(const entry of commandsForPhase(phase,sourceScene(phase))){
  let root=commandNodes.get(entry.id);
  if(!root){root=el('button','map-command '+entry.side);root.dataset.commandId=entry.id;root.innerHTML='<img alt="" src="evidence/'+esc(entry.portrait)+'"><span><b>'+esc(entry.name)+'</b><small class="command-caption"></small></span>';root.onclick=()=>openPerson(entry.id);layer.append(root);commandNodes.set(entry.id,root)}
  const before=root.dataset.signature,next=JSON.stringify([entry.mode,entry.layoutPoint,entry.caption]);
  if(crossfade&&before&&before!==next&&currentAlpha(root)>.08){const prior=JSON.parse(before);outgoingCommands.push({root:inertClone(root),point:prior[1]?illustrativePoint(prior[1]):null,side:entry.side,offset:root._displayOffset??[0,0],screen:root._displayPosition??null,opacity:currentAlpha(root)});root.dataset.fade='true';root.style.opacity='0'}else if(crossfade&&before!==next){root.dataset.fade='true';root.style.opacity='0'}else{root.dataset.fade='false';root.style.opacity='1'}
  root.dataset.signature=next;root.dataset.mode=entry.mode;root.querySelector('.command-caption').textContent=entry.caption;root.title=entry.full+' · '+entry.confidence+' · '+entry.detail;root.setAttribute('aria-label','Open '+entry.full+' command record; '+entry.confidence);root.dataset.selected=String(trackedPerson===entry.id);
 }
}
function overlayBounds(rect){
 const selectors=['.map-notice','.settings','.camera','.camera-help','.compass','#gridCaption','#transitionNotice'];
 return selectors.flatMap(selector=>{const e=stage.querySelector(selector);if(!e||e.hidden)return [];const r=e.getBoundingClientRect();if(!r.width||!r.height)return [];return [{left:r.left-rect.left,right:r.right-rect.left,top:r.top-rect.top,bottom:r.bottom-rect.top}]});
}
function drawCommandLabels(c,w,h,occupied,n){
 const entries=commandsForPhase(phase,sourceScene(phase)).sort((a,b)=>Number(!!a.layoutPoint)-Number(!!b.layoutPoint));
 const anonymousBounds=[];for(const a of anon.values()){if(a.root.hidden)continue;const p=project(worldPoint(d,a.point,.0005),c);anonymousBounds.push({left:p.x-9,right:p.x+9,top:p.y-9,bottom:p.y+9})}
 for(const entry of entries){
  const root=commandNodes.get(entry.id);if(!root)continue;
  root.style.opacity=String(root.dataset.fade==='true'?n*n*(3-2*n):1);
  const rw=root.offsetWidth||104,rh=root.offsetHeight||34;
  // Unknown-location cards stay in fixed non-geographic margins and reserve space before
  // ordinary map labels. Approximate association cards use the source endpoint only as layout.
  const p=entry.layoutPoint?project(worldPoint(d,illustrativePoint(entry.layoutPoint),.0006),c):null;
  const preferred=p?{x:p.x,y:p.y-34}:{x:entry.side==='patriot'?rw/2+12:w-rw/2-12,y:entry.side==='patriot'?98:w<760?h*.55:Math.max(98,h-rh/2-75)};
  const placement=chooseCardPlacement(preferred,w,h,rw,rh,p?[...occupied,...anonymousBounds]:occupied);
  put(root,{x:placement.x,y:placement.y,depth:p?p.depth+1:1});root.style.zIndex='3500';
  root._displayOffset=p?[placement.x-p.x,placement.y-p.y]:[0,0];root._displayPosition={x:placement.x,y:placement.y};
  root.dataset.clear=String(placement.clear);occupied.push(placement.rect);
 }
}
function personPip(id){let e=personNodes.get(id);const r=fullProfile(id);if(!e){e=el('button','pip');e.onclick=()=>openPerson(id);e.dataset.person=id;personNodes.set(id,e)}e.className='pip'+(/hold|pending|rejected/i.test(r.status)?' held':'')+(trackedPerson===id?' selected':'');e.textContent=/hold|pending|rejected/i.test(r.status)?'?':'';e.title=r.name+' · '+r.status;e.setAttribute('aria-label','Open '+r.name+' record');return e}
function syncMarkers(next,prev){
 const interrupted=!!transition&&((transition.pausedAt??performance.now())-transition.at)<transition.duration;
 const p=continuityProjection(next),scene=sourceScene(next),plan=transitionPlan(prev,next,interrupted),crossfade=plan.kind==='source-dissolve'&&!reduce;projection=p;
 // Only the previously settled source diagram can dissolve into the next. A superseding
 // selection settles immediately: clear all obsolete snapshots before creating any new ones.
 // No accumulating clones, duplicate commander portraits or anonymous mark generations.
 clearSnapshots(outgoingNamed);clearSnapshots(outgoingCommands);clearSnapshots(outgoing);
 outgoingNamed=[];outgoingCommands=[];outgoing=[];outgoingArrows=[];
 const used=new Set(p.markers.map(m=>m.id));for(const [id,v] of markers){if(!used.has(id)){v.root.hidden=true}}
 for(const m of p.markers){let v=markers.get(m.id),fresh=!v;if(fresh){v=initMarker(m);markers.set(m.id,v)}
  const target=illustrativePoint(m.point),old=v.data,shown=visibleNamed(m),changed=fresh||old.ghost!==m.ghost||old.lastPhase!==m.lastPhase||v.target.x!==target.x||v.target.y!==target.y||v.root.hidden!==!shown;
  if(crossfade&&changed&&!fresh){const snap=captureNamed(v);if(snap)outgoingNamed.push(snap)}
  v.target=target;v.point={...target};v.from={...target};v.data=m;v.root.classList.toggle('ghost',m.ghost);v.root.hidden=!shown;v.root.dataset.current=String(!m.ghost);v.root.dataset.fade=String(crossfade&&changed&&shown);v.root.style.opacity=String(crossfade&&changed&&shown?0:namedBase(m));v.root.dataset.lastFigure=String(m.lastFig);v.face.title=nameFor(m.id,units)+(m.ghost?' · earlier depiction (Map '+m.lastFig+'); not current position':' · open linked people and sources');v.root.title=v.face.title;v.face.setAttribute('aria-label',v.face.title);v.root.classList.toggle('selected',selected===m.id);v.root.classList.toggle('tracked',!!trackedPerson&&p.linked.get(trackedPerson)===m.id);
 }
 // Preserve one node per person; roster links and reserve remain governed by evidence.
 for(const [id,v] of markers){const rows=p.visible[id]??[],ids=new Set(rows.map(r=>r.id));v.root.dataset.linkCount=String(rows.length);for(const e of Array.from(v.pips.children))if(!ids.has(e.dataset.person))e.remove();for(const r of rows){const pip=personPip(r.id);if(pip.parentNode!==v.pips)v.pips.append(pip)}}
 for(const [id,a] of anon){if(crossfade&&!a.root.hidden){a.opacity=currentAlpha(a.root);outgoing.push(a)}else a.root.remove();anon.delete(id)}
 for(const a of [...scene.anonymous,...scene.former]){const e=el('span','anonymous'+(a.id.startsWith('former-')?' former':''));e.innerHTML=armySymbol(a.id,a.side,true);e.dataset.anonymous=a.id;e.setAttribute('aria-hidden','true');e.title='Unidentified printed diagram symbol; no named formation assigned';if(crossfade)e.style.opacity='0';layer.append(e);e.hidden=a.id.startsWith('former-')&&!formerVisible;anon.set(a.id,{root:e,point:illustrativePoint(a.point),earlier:a.id.startsWith('former-')})}
 outgoingArrows=crossfade?sourceScene(prev).arrows.map(a=>({...a,base:1})):[];transition=crossfade?{at:performance.now(),duration:plan.duration}:null;$('transitionNotice').hidden=!transition;
 $('rosterStatus').textContent=p.currentLinked.size+' linked · '+p.ghostLinked.size+' earlier · '+p.reserve.length+' unplaced';$('phaseNumber').textContent='Phase '+(next+1)+' of 7';$('phaseTitle').textContent=phasePresentation[next].title;$('phaseTitle').title=phasePresentation[next].title;$('phaseSummary').textContent=phasePresentation[next].short;$('phaseSummary').title=phasePresentation[next].short;refreshEarlierControl();
 for(const b of $('phaseButtons').children)b.setAttribute('aria-current',String(+b.dataset.phase===next));$('previous').disabled=next===0;$('next').disabled=next===6;
 syncCommandLabels(crossfade);renderTrack();if(activePanel?.type==='unit')refreshUnitPanel(activePanel.id);
 if(activePanel?.type==='roster')refreshRoster();if(activePanel?.type==='person')refreshPersonPlacement(activePanel.id);requestDraw();
}
let terrain;try{terrain=renderer(canvas,d,requestDraw)}catch(err){$('rendererStatus').textContent='Could not load terrain';console.error(err)}
let lastCamera='',gridVisible=false,lastGridKey='',lastStageSize=null;
const npsNodes=new Map(),ns='http://www.w3.org/2000/svg';
let selectedTrace=null;
function drawGrid(c){if(!gridVisible){$('gridMarks').innerHTML='';return}const interval=c.span*.04*Math.min(c.cp,.95)>=(c.w<760?28:45)?100:1000,features=gridFeatures(d.sourceBounds,interval);
 const key=JSON.stringify([c,interval]);if(lastGridKey===key)return;lastGridKey=key;
 const pp=(x,y)=>project(worldPoint(d,{x:x-.5,y:y-.5},.00012),c),parts=[];
 for(const l of features.lines){let pts=[];for(let i=0;i<=50;i++){const t=i/50;pts.push(pp(l.fromNorm[0]+(l.toNorm[0]-l.fromNorm[0])*t,l.fromNorm[1]+(l.toNorm[1]-l.fromNorm[1])*t))}parts.push('<path d="'+pts.map((p,i)=>(i?'L':'M')+p.x+' '+p.y).join(' ')+'" fill="none" stroke="#d9eac0" stroke-width="'+(interval===100?'.6':'1.3')+'" opacity="'+(interval===100?'.45':'.72')+'"/>')}
 const labels=[];for(const cell of features.cells){const p=pp(...cell.centerNorm);if(p.x<20||p.x>c.w-20||p.y<36||p.y>c.h-60||labels.some(q=>Math.abs(p.x-q.x)<64&&Math.abs(p.y-q.y)<24))continue;labels.push(p);parts.push('<text x="'+p.x+'" y="'+p.y+'" text-anchor="middle" opacity=".9">'+esc(cell.label.replace(features.prefix,'').trim())+'</text>')}
 $('gridMarks').innerHTML=parts.join('');$('gridCaption').textContent=features.prefix+' · '+(interval===100?'100 m':'1 km')+' MGRS cells · modern only'
}
function toggleGrid(){gridVisible=!gridVisible;if($('gridToggle'))$('gridToggle').setAttribute('aria-pressed',String(gridVisible));$('gridCaption').hidden=!gridVisible;lastGridKey='';requestDraw()}
function syncTransferNodes(){if(npsNodes.size)return;for(const t of npsTransfer.traces){const g=document.createElementNS(ns,'g'),path=document.createElementNS(ns,'path'),hit=document.createElementNS(ns,'circle'),point=document.createElementNS(ns,'circle'),tag=document.createElementNS(ns,'text');g.classList.add('nps-trace');g.dataset.trace=t.trace_id;g.setAttribute('tabindex','0');g.setAttribute('role','button');g.setAttribute('aria-label',t.trace_id+' '+t.source_label+' · published NPS map graphic');const title=document.createElementNS(ns,'title');title.textContent=t.trace_id+' '+t.source_label+' · source map graphic only';path.classList.add('printed-outline');path.setAttribute('fill',t.side==='Patriot'?'#4e9bcd':'#c65343');path.setAttribute('stroke',t.side==='Patriot'?'#bdeaff':'#ffd1bd');hit.classList.add('trace-hit');hit.setAttribute('r','12');point.classList.add('trace-anchor');point.setAttribute('r','3');point.setAttribute('fill',t.side==='Patriot'?'#bdeaff':'#ffd1bd');point.setAttribute('stroke','#142326');tag.classList.add('trace-tag');tag.textContent=t.trace_id;g.append(title,path,hit,point,tag);g.onclick=()=>openTrace(t.trace_id);g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openTrace(t.trace_id)}};$('npsTraces').append(g);npsNodes.set(t.trace_id,{g,path,hit,point,tag,t})}}
function drawTransfer(c){syncTransferNodes();const labels=[];const pp=coords=>project(worldPoint(d,utmTracePoint(coords,d.sourceBounds),.00018),c);for(const {g,path,hit,point,tag,t} of npsNodes.values()){const points=t.approx_transformed_utm_polygon_m.map(pp),p=pp(t.approx_transformed_graphic_center_utm_m);path.setAttribute('d',points.map((x,i)=>(i?'L':'M')+x.x+' '+x.y).join(' ')+' Z');for(const e of [hit,point]){e.setAttribute('cx',p.x);e.setAttribute('cy',p.y)}tag.setAttribute('x',p.x+7);tag.setAttribute('y',p.y-5);const show=t.trace_id===selectedTrace;tag.style.display=show?'':'none';if(show)labels.push(p);g.classList.toggle('selected',t.trace_id===selectedTrace)}}
let lastReadoutKey='';
function renderMapReadout(c){const cameraPoint=centerGroundReference(d,c),r=modernCoordinateReadout(cameraPoint?.easting,cameraPoint?.northing),key=JSON.stringify([r.utmLabel,r.mgrs100mLabel,r.latLonLabel,surface]);if(key===lastReadoutKey)return;lastReadoutKey=key;
 $('coordUtm').textContent=r.utmLabel.replace('UTM 17N · ','17N · ').replace(' (rounded 100 m)','');
 $('coordMgrs').textContent=r.mgrs100mLabel.replace(' (100 m cell)','');$('coordLatLon').textContent=r.latLonLabel.replace(' (WGS84 approx.)','');
 $('coordSource').textContent=surface==='aerial'?'LiDAR 2024–25 / NAIP 2023':'LiDAR 2024–25 · bare earth';
 $('coordPrecision').textContent='UTM/MGRS 100 m · 0.001°';
 $('coordAccuracy').textContent=r.valid?'Modern accuracy unverified · historic unknown':'View center outside terrain coverage';
 $('mapReadout').dataset.valid=String(r.valid);$('mapReadout').title=r.context+' · Lat/long rounded to 0.001°; UTM rounded to nearest 100 m; MGRS enclosing 100 m cell. '+r.accuracy+' Historical geographic positions remain unknown.';
}
function draw(now=performance.now()){scheduled=false;const r=stage.getBoundingClientRect(),w=r.width,h=r.height;if(!w||!h)return;if(lastStageSize&&(lastStageSize.w!==w||lastStageSize.h!==h))Object.assign(cam,reframeCamera(cam,lastStageSize.w,lastStageSize.h,w,h));lastStageSize={w,h};const c=cameraProjection(cam,w,h);
 let layoutMoving=false;const key=JSON.stringify([w,h,cam,surface]);if(terrain&&key!==lastCamera){lastCamera=terrain.draw(c,surface)||surface==='relief'?key:'';$('rendererStatus').textContent=terrain.type+' · '+(surface==='aerial'?'modern aerial':'bare-earth relief')}
 renderMapReadout(c);drawGrid(c);if(outlinesVisible)drawTransfer(c);const n=transition?clamp(((transition.pausedAt??now)-transition.at)/transition.duration,0,1):1;
 {const occupied=overlayBounds(r),leaderParts=[];
 // Actual control/notice rectangles and both command portraits get first placement priority.
 drawCommandLabels(c,w,h,occupied,n);
 // Stable compact counter placement. Source anchor stays fixed; any displaced UI card
 // gets a short visible leader to the precise source-relative projected anchor.
 for(const m of [...markers.values()].sort((a,b)=>Number(a.data.ghost)-Number(b.data.ghost))){
  m.point={...m.target};if(m.root.hidden)continue;m.root.style.opacity=String(namedBase(m.data)*(m.root.dataset.fade==='true'?n*n*(3-2*n):1));const p=project(worldPoint(d,m.point,.0006),c),rw=m.root.offsetWidth||40,rh=m.root.offsetHeight||29;
  const candidates=[...(m.offset?[m.offset]:[]),[0,0],[-36,0],[36,0],[-52,-10],[52,-10],[0,-34],[0,34],[-42,32],[42,32],[-56,-35],[56,-35],[-72,0],[72,0],[0,-60],[0,62],[-70,35],[70,35]];
  const rect=([dx,dy])=>({left:p.x+dx-rw/2,right:p.x+dx+rw/2,top:p.y+dy-rh*.65,bottom:p.y+dy+rh*.35});const clear=r=>r.left>=4&&r.right<=w-4&&r.top>=34&&r.bottom<=h-76&&!occupied.some(q=>r.left<q.right+3&&r.right>q.left-3&&r.top<q.bottom+3&&r.bottom>q.top-3);
  const off=candidates.find(o=>clear(rect(o)))??(()=>{const rings=[];for(let dy=-96;dy<=96;dy+=24)for(let dx=-120;dx<=120;dx+=24)rings.push([dx,dy]);return rings.sort((a,b)=>Math.hypot(...a)-Math.hypot(...b)).find(o=>clear(rect(o)))??[0,0]})();m.offset=off;occupied.push(rect(off));let visual=m.visualOffset??off;if(reduce)visual=off;else if(transition?.pausedAt){visual=m.visualOffset??off}else{visual=visual.map((v,i)=>Math.abs(v-off[i])<.4?off[i]:v+(off[i]-v)*.24);if(visual.some((v,i)=>Math.abs(v-off[i])>=.4))layoutMoving=true}m.visualOffset=visual;put(m.root,{x:p.x+visual[0],y:p.y+visual[1],depth:p.depth});
  if(visual[0]||visual[1])leaderParts.push('<path d="M'+p.x+' '+p.y+' L'+(p.x+visual[0])+' '+(p.y+visual[1])+'" stroke="'+(m.data.side==='british'?'#eab5a9':'#b3dff8')+'" stroke-width="1.4" '+(m.data.ghost?'stroke-dasharray="3 3" ':'')+'opacity="'+(currentAlpha(m.root)*(m.data.ghost ? .65 : .85))+'"/><circle cx="'+p.x+'" cy="'+p.y+'" r="3" opacity="'+currentAlpha(m.root)+'" fill="'+(m.data.side==='british'?'#ef9587':'#8ed0fa')+'" stroke="#172b2c"/>');
 }
 const eased=n*n*(3-2*n);
 for(const a of outgoingNamed){const p=project(worldPoint(d,a.point,.0006),c);put(a.root,{x:p.x+a.offset[0],y:p.y+a.offset[1],depth:p.depth});a.root.style.opacity=String(a.opacity*(1-eased))}
 for(const a of outgoingCommands){const rw=a.root.offsetWidth||104,rh=a.root.offsetHeight||34,p=a.point?project(worldPoint(d,a.point,.0006),c):{x:a.screen?.x??(a.side==='patriot'?rw/2+12:w-rw/2-12),y:a.screen?.y??(a.side==='patriot'?98:w<760?h*.55:Math.max(98,h-rh/2-75)),depth:1};put(a.root,{x:p.x+(a.offset[0]??0),y:p.y+(a.offset[1]??0),depth:p.depth});a.root.style.zIndex='3400';a.root.style.opacity=String(a.opacity*(1-eased))}
 $('leaders').innerHTML=leaderParts.join('');for(const a of anon.values()){if(a.root.hidden)continue;put(a.root,project(worldPoint(d,a.point,.0005),c));a.root.style.opacity=String(n*n*(3-2*n))}for(const a of outgoing){if(a.root.hidden)continue;put(a.root,project(worldPoint(d,a.point,.0005),c));a.root.style.opacity=String((a.opacity??1)*(1-n*n*(3-2*n)))}
 const arrowXML=[...outgoingArrows.map(a=>({...a,opacity:(a.base??1)*(1-n)})),...sourceScene(phase).arrows.map(a=>({...a,opacity:n}))].map(a=>{let s=project(worldPoint(d,illustrativePoint(a.from),.0003),c),e=project(worldPoint(d,illustrativePoint(a.to),.0003),c);return '<path d="M'+s.x+' '+s.y+'L'+e.x+' '+e.y+'" stroke="'+(a.side==='british'?'#eb8475':'#91d1fa')+'" stroke-width="2.3" opacity="'+(.72*a.opacity)+'" stroke-dasharray="6 4" marker-end="url(#arrow-'+a.side+')" fill="none"/>'}).join('');if(svg.innerHTML!==arrowXML)svg.innerHTML=arrowXML;}
 if(n===1){transition=null;outgoingArrows=[];clearSnapshots(outgoing);clearSnapshots(outgoingNamed);clearSnapshots(outgoingCommands);outgoing=[];outgoingNamed=[];outgoingCommands=[];$('transitionNotice').hidden=true;}
 if(playing){let t=clamp((now-playingAt)/5500,0,1);$('phaseProgress').firstElementChild.style.width=(t*100)+'%';if(t===1){if(phase<6){changePhase(phase+1);playingAt=performance.now()}else stop(true)}}
 if((transition&&!transition.pausedAt)||playing||layoutMoving||!lastCamera)requestDraw()
}
function requestDraw(){if(!scheduled){scheduled=true;requestAnimationFrame(draw)}}
function changePhase(i){if(i<0||i>6||i===phase)return;const prev=phase;phase=i;syncMarkers(i,prev);pausedPlaybackAt=null;playingAt=performance.now();$('phaseProgress').firstElementChild.style.width='0%'}
function stop(terminal=false){if(playing){pausedPlaybackAt=terminal?null:performance.now();if(!terminal&&transition&&!transition.pausedAt)transition.pausedAt=pausedPlaybackAt}playing=false;$('play').textContent='▶ Play';$('play').setAttribute('aria-label','Play');requestDraw()}
function start(){if(phase===6&&pausedPlaybackAt===null&&!transition)changePhase(0);const now=performance.now();if(pausedPlaybackAt!==null){playingAt+=now-pausedPlaybackAt;if(transition?.pausedAt){transition.at+=now-transition.pausedAt;delete transition.pausedAt}}else playingAt=now;pausedPlaybackAt=null;playing=true;$('play').textContent='Ⅱ Pause';$('play').setAttribute('aria-label','Pause');requestDraw()}
function change(){ $('pitch').value=cam.pitch;$('pitchVal').textContent=Math.round(cam.pitch)+'°';$('exag').value=cam.exag;$('north').style.transform='rotate('+cam.yaw+'deg)';requestDraw()}
const stageSize=()=>({w:stage.clientWidth,h:stage.clientHeight});
function cameraChange(patch,from=null,to=null){const {w,h}=stageSize(),a=from??{x:w/2,y:h/2};Object.assign(cam,anchoredCameraChange(cam,w,h,a,to??a,patch));change()}
const zoom=(f,anchor=null)=>cameraChange({zoom:cam.zoom*f},anchor);
$('left').onclick=()=>cameraChange({yaw:cam.yaw-15});$('right').onclick=()=>cameraChange({yaw:cam.yaw+15});$('zoomIn').onclick=()=>zoom(1.2);$('zoomOut').onclick=()=>zoom(1/1.2);$('pitch').oninput=e=>cameraChange({pitch:+e.target.value});$('exag').onchange=e=>{cam.exag=+e.target.value;change()};$('surface').onchange=e=>{surface=e.target.value;lastCamera='';requestDraw()};$('top').onclick=()=>cameraChange({pitch:0,yaw:0});$('reset').onclick=()=>frameVicinity(34);
function frameVicinity(pitch=34){const {width:w,height:h}=stage.getBoundingClientRect(),points=[];for(let i=0;i<7;i++){const s=sourceScene(i);for(const n of [...s.named,...s.anonymous,...s.former])points.push(worldPoint(d,illustrativePoint(n.point)));for(const a of s.arrows){points.push(worldPoint(d,illustrativePoint(a.from)),worldPoint(d,illustrativePoint(a.to)))}}for(const t of npsTransfer.traces)for(const p of t.approx_transformed_utm_polygon_m)points.push(worldPoint(d,utmTracePoint(p,d.sourceBounds)));
 Object.assign(cam,fitSceneCamera(points,w,h,pitch,cam.exag));lastStageSize={w,h};change()}
function refreshEarlierControl(){const count=formationSummary(phase).earlier;for(const id of ['earlierToggle','earlierSourcesToggle']){const b=$(id);if(!b)continue;b.textContent=(earlierVisible?'Hide':'Show')+' earlier formation maps ('+count+')';b.setAttribute('aria-pressed',String(earlierVisible));b.title='Earlier named formation graphics only; no current locations. The permanent formation records remain accessible.';}}
function toggleEarlier(){earlierVisible=!earlierVisible;for(const m of markers.values())m.root.hidden=!visibleNamed(m.data);for(const a of outgoingNamed)a.root.hidden=true;refreshEarlierControl();renderTrack();if(activePanel?.type==='person')refreshPersonPlacement(activePanel.id);requestDraw()}
function toggleFormer(){formerVisible=!formerVisible;for(const a of [...anon.values(),...outgoing])if(a.earlier)a.root.hidden=!formerVisible;const b=$('formerSourcesToggle');if(b)b.setAttribute('aria-pressed',String(formerVisible));requestDraw()}
function openAssociatedEvidence(id){openEvidenceDirectory();$('evidenceSearch').value=id;refreshEvidenceDirectory();const row=$('evidenceRows').querySelector('[data-evidence-record]');if(row?.dataset.evidenceRecord===id)row.open=true}
function associatedPeople(group){const rows=commandAssociations[group]??[];if(!rows.length)return '';return '<div class="panel-section"><h3>People associated with this command</h3><p class="record-note">Source-attested role or reported association; no exact phase or personal location assigned. These are existing evidence records, not additional on-map pips.</p>'+rows.map(a=>{const r=evidenceRecords.find(x=>x.id===a.id);if(!r)return '';return '<p><button data-associated-record="'+esc(r.id)+'">'+esc(r.name)+'</button></p><p>'+esc(a.role)+'</p>'+sourceLinks([a.source])}).join('')+'</div>'}
function bindAssociated(host){host.querySelectorAll('[data-associated-record]').forEach(e=>e.onclick=()=>openAssociatedEvidence(e.dataset.associatedRecord))}
function commandEvidence(id){const c=commanders.find(x=>x.id===id);if(!c)return '';return '<div class="panel-section"><h3>Command association</h3><p>'+esc(c.role)+'</p><div class="status">'+esc(c.confidence)+'</div><p>'+esc(c.location)+' The battlefield label shows an approximate association when supported; otherwise it identifies the command only. No personal coordinate or fixed headquarters is implied.</p>'+sourceLinks([{label:'Morgan to Greene, 19 January 1781',url:'https://www.robertaford.com/morgans-report'},{label:'Tarleton, History of the Campaigns (1787), pp. 215–217',url:'https://losthistory.net/bansite/campaigns/campaigns4.html'}])+(id==='ind_031'?'<p>Howard later recalled Morgan rode to him during the withdrawal and went forward to select a place for re-formation near Washington’s cavalry. The recollection establishes an event relationship, not a fixed HQ or mapped track.</p>'+sourceLinks([howardMorganEncounter]):'')+'</div>'}
function toggleOutlines(){outlinesVisible=!outlinesVisible;stage.classList.toggle('nps-hidden',!outlinesVisible);if($('outlineToggle'))$('outlineToggle').setAttribute('aria-pressed',String(outlinesVisible));requestDraw()};
const pointers=new Map();let drag=null,two=null,suppressClickUntil=0;
const local=e=>{const r=stage.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top}};
const pair=()=>{const[a,b]=[...pointers.values()];return {mid:{x:(a.x+b.x)/2,y:(a.y+b.y)/2},dist:Math.hypot(b.x-a.x,b.y-a.y),angle:Math.atan2(b.y-a.y,b.x-a.x)}};
function ignoreGesture(e){return !!e.target.closest('.camera,.settings,.map-layer-options,input,select,textarea')||!!(e.target.closest('button,a')&&!e.target.closest('.marker,.nps-trace'))}
stage.addEventListener('pointerdown',e=>{if(ignoreGesture(e)||e.button===1)return;const p=local(e);pointers.set(e.pointerId,p);if(pointers.size===1)drag={start:p,prev:p,orbit:e.shiftKey||e.button===2,moved:false};else if(pointers.size===2){two=pair();drag=null;stage.classList.add('map-dragging');suppressClickUntil=performance.now()+400;for(const id of pointers.keys())try{stage.setPointerCapture(id)}catch{}}});
stage.addEventListener('pointermove',e=>{if(!pointers.has(e.pointerId))return;const p=local(e);pointers.set(e.pointerId,p);if(pointers.size===2&&two){const next=pair();if(two.dist>1&&next.dist>1){const delta=pointerAngleDelta(two.angle,next.angle);cameraChange({zoom:cam.zoom*next.dist/two.dist,yaw:cam.yaw+delta*180/Math.PI},two.mid,next.mid)}two=next;suppressClickUntil=performance.now()+400;return}if(pointers.size!==1||!drag)return;if(!drag.moved&&Math.hypot(p.x-drag.start.x,p.y-drag.start.y)<5)return;if(!drag.moved){drag.moved=true;stage.classList.add('map-dragging');try{stage.setPointerCapture(e.pointerId)}catch{}}const prev=drag.prev,dx=p.x-prev.x,dy=p.y-prev.y;if(drag.orbit)cameraChange({yaw:cam.yaw+dx*.28,pitch:cam.pitch-dy*.23},prev,prev);else{const {w,h}=stageSize();Object.assign(cam,panCamera(cam,w,h,dx,dy));change()}drag.prev=p;suppressClickUntil=performance.now()+400});
function finishPointer(e){const had=drag?.moved||!!two;pointers.delete(e.pointerId);if(had)suppressClickUntil=performance.now()+400;two=null;stage.classList.remove('map-dragging');if(pointers.size===1){const p=[...pointers.values()][0];drag={start:p,prev:p,moved:true,orbit:false}}else drag=null}
for(const type of ['pointerup','pointercancel','lostpointercapture'])stage.addEventListener(type,e=>{if(pointers.has(e.pointerId))finishPointer(e)});
stage.addEventListener('click',e=>{if(performance.now()<suppressClickUntil&&e.target.closest('.marker,.nps-trace')){e.preventDefault();e.stopImmediatePropagation()}},true);
stage.addEventListener('contextmenu',e=>{if(!ignoreGesture(e))e.preventDefault()});stage.addEventListener('wheel',e=>{if(ignoreGesture(e))return;e.preventDefault();zoom(Math.exp(-e.deltaY*.0015),local(e))},{passive:false});
$('previous').onclick=()=>{stop();changePhase(phase-1)};$('next').onclick=()=>{stop();changePhase(phase+1)};$('play').onclick=()=>playing?stop():start();for(let i=0;i<7;i++){const b=el('button','');b.dataset.phase=i;b.textContent=i+1;b.title=phasePresentation[i].title;b.onclick=()=>{stop();changePhase(i)};$('phaseButtons').append(b)}
function updatePanelBounds(){const footer=$('formationRail').offsetHeight+$('mapReadout').offsetHeight+$('timeline').offsetHeight;$('app').style.setProperty('--bottom-controls',footer+'px');$('app').style.setProperty('--sheet-height',Math.min(290,stage.clientHeight*.48)+'px')}
function panel(k,html,type,id){$('panelKicker').textContent=k;$('panelContent').innerHTML=html;$('panel').hidden=false;$('app').classList.add('detail-open');$('panel').scrollTop=0;activePanel={type,id};updatePanelBounds();requestDraw();$('panelContent').querySelectorAll('[data-open-person]').forEach(e=>e.onclick=()=>openPerson(e.dataset.openPerson));$('panelContent').querySelectorAll('[data-open-unit]').forEach(e=>e.onclick=()=>openUnit(e.dataset.openUnit));$('panelContent').querySelectorAll('[data-open-trace]').forEach(e=>e.onclick=()=>openTrace(e.dataset.openTrace));$('panelContent').querySelectorAll('[data-back-traces]').forEach(e=>e.onclick=openTraceList);$('panelContent').querySelectorAll('[data-back-roster]').forEach(e=>e.onclick=()=>openRoster());$('panelContent').querySelectorAll('[data-evidence-directory]').forEach(e=>e.onclick=()=>openEvidenceDirectory());$('panelContent').querySelectorAll('[data-associated-record]').forEach(e=>e.onclick=()=>openAssociatedEvidence(e.dataset.associatedRecord));$('panelContent').querySelectorAll('[data-babits-directory]').forEach(e=>e.onclick=()=>openBabitsDirectory());$('panelContent').querySelectorAll('a').forEach(a=>{a.target='_blank';a.rel='noopener'})}
function listPeople(ids){return '<div class="person-list">'+ids.map(id=>{const r=fullProfile(id);return '<button data-open-person="'+esc(id)+'">'+esc(r.name)+'<small>'+esc(/hold|pending/i.test(r.status)?'HOLD':projection.currentLinked.has(id)?'linked':projection.ghostLinked.has(id)?'earlier':'record')+'</small></button>'}).join('')+'</div>'}
function renderLiveProfile(r,id,loading=false){const host=$('liveRecord');if(!host||activePanel?.type!=='person'||activePanel?.id!==id)return;const title='<h3>Public database record</h3>';const badge=$('liveStatusBadge');if(badge)badge.textContent=r.status==='candidate'?'Not in live registry':r.status==='identity-hold'?'Identity HOLD':r.status==='unavailable'?'Registry unavailable':loading?'Checking public registry…':r.dataStatus==='live'?'Public registry · live':'Public registry · snapshot';
 if(r.status==='candidate'){host.innerHTML=title+'<p>Documentary candidate · no live database record assigned.</p>';return}
 if(r.status==='identity-hold'){host.innerHTML=title+'<div class="status">IDENTITY HOLD</div><p>Database ID did not exactly match the expected person. No public record joined.</p><p class="record-note">Expected '+esc(r.expected)+' · observed '+esc(r.observed)+'</p>';return}
 if(r.status!=='matched'){host.innerHTML=title+'<p>Public database record unavailable.</p>';return}
 const p=r.person,when=String(r.checkedAt??'').replace('T',' ').replace('Z',' UTC');const status=loading?'Dated snapshot · checking live public record…':r.dataStatus==='live'?'Live public database · checked '+when:'Dated public snapshot · '+when+' · live data unavailable';
 const refs=x=>x?'<small class="record-note">Sources: '+esc(x)+'</small>':'';
 host.innerHTML=title+'<div class="status">'+esc(status)+'</div><p><b>'+esc(p.full_name)+'</b> · '+esc(id)+'</p><p>'+esc([p.rank,p.affiliation,[p.birth_year,p.death_year].filter(Boolean).join('–'),p.occupation].filter(Boolean).join(' · '))+'</p><p class="record-note">Read-only public registry assertions. Historical evidence above remains controlling when these disagree; membership links do not prove physical presence, personal location or a verified battle role.</p><h3>Dated unit affiliations</h3>'+(r.memberships.length?'<div class="person-list">'+r.memberships.map(m=>'<div class="live-row"><b>'+esc(m.unit_name||m.unit_id)+'</b><span>'+esc([m.rank,m.date_from,m.date_to].filter(Boolean).join(' · '))+'</span>'+refs(m.source_ids)+'</div>').join('')+'</div>':'<p>No dated unit affiliation in this public record.</p>')+'<h3>Cowpens participation links</h3>'+(r.participants.length?'<div class="person-list">'+r.participants.map(b=>'<div class="live-row"><b>'+esc(b.bp_id)+' · '+esc(b.unit_name||b.unit_id||'No unit assigned')+'</b>'+refs(b.source_ids)+'</div>').join('')+'</div>':'<p>No public Cowpens participation row.</p>')+'<h3>Network connections</h3>'+(r.network.length?'<div class="person-list">'+r.network.map(n=>n.rosterLink&&allEvidenceBy[n.other_id]?'<button data-live-person="'+esc(n.other_id)+'"><span>'+esc(n.other_name)+' · '+esc(n.relationship)+'</span><small>'+esc(n.other_id)+'</small></button>':'<div class="live-row"><b>'+esc(n.other_name)+' · '+esc(n.relationship)+'</b><span>'+esc(n.other_id)+'</span>'+refs(n.source_ids)+'</div>').join('')+'</div>':'<p>No public person-to-person link in this record.</p>')+'<h3>Database sources</h3><ul class="source-list">'+r.sourceRecords.map(v=>'<li>'+(v.url?'<a href="'+esc(v.url)+'" target="_blank" rel="noopener">'+esc(v.title)+'</a>':esc(v.title))+' · '+esc(v.id)+(v.repository?' · '+esc(v.repository):'')+'</li>').join('')+'</ul><p><a href="'+esc(publicDbUrl)+'" target="_blank" rel="noopener">Open Port’s Ferry public database</a></p>';
 host.querySelectorAll('[data-live-person]').forEach(e=>e.onclick=()=>openPerson(e.dataset.livePerson));
}
function loadLiveProfile(id){const snapshot=getSnapshotCowpensPerson(id);renderLiveProfile(snapshot,id,snapshot.status!=='candidate');if(snapshot.status==='candidate')return;getLiveCowpensPerson(id).then(r=>renderLiveProfile(r,id)).catch(()=>renderLiveProfile(snapshot,id))}
function renderTrack(){syncFormationRail();const id=trackedPerson,track=$('trackStatus');track.hidden=!id;for(const [key,m] of markers)m.root.classList.toggle('tracked',!!id&&projection.linked.get(id)===key);for(const [key,p] of personNodes)p.classList.toggle('selected',key===id);if(!id){for(const node of commandNodes.values())node.dataset.selected='false';updatePanelBounds();return}const c=commandLabel(phase,sourceScene(phase),id);const state=selectedPersonState(id,projection,units);for(const [key,node] of commandNodes)node.dataset.selected=String(key===id);$('trackPerson').textContent=fullProfile(id).name;$('trackPlacement').textContent=c?c.confidence+' · '+c.caption:placementLabel(state,units)+(state.kind==='last'&&!earlierVisible?' · map hidden':'');track.dataset.placement=state.kind;updatePanelBounds()}
$('trackPerson').onclick=()=>{if(trackedPerson)openPerson(trackedPerson)};$('clearTrack').onclick=()=>{trackedPerson=null;renderTrack();requestDraw()};
function refreshPersonPlacement(id){const host=$('personPlacement');if(!host||activePanel?.type!=='person'||activePanel.id!==id)return;const c=commandLabel(phase,sourceScene(phase),id);if(c){host.dataset.placement=c.mode;host.innerHTML='<b>'+esc(c.confidence)+'</b><p>'+esc(c.detail)+'</p>'+sourceLinks([c.source]);return}const state=selectedPersonState(id,projection,units);host.dataset.placement=state.kind;host.innerHTML='<b>'+esc(placementLabel(state,units)+(state.kind==='last'&&!earlierVisible?' · map hidden':''))+'</b>'+(state.unit?'<br><button data-open-unit="'+esc(state.unit)+'">Formation record</button>':'')+'<p class="record-note">Source roster relationship only; not a personal position.</p>';host.querySelector('[data-open-unit]')?.addEventListener('click',()=>openUnit(state.unit))}
function openPerson(id){const r=fullProfile(id);if(!r.id)return;const reg=registryBy[id];selected=id;trackedPerson=id;renderTrack();const portrait=artifacts.find(x=>x.person===id),u=projection.linked.get(id);for(const p of personNodes.values())p.classList.toggle('selected',p.dataset.person===id);for(const m of markers.values())m.root.classList.remove('selected');
 panel('PERSON RECORD',(portrait?'<img class="panel-photo" src="evidence/'+esc(portrait.image)+'" alt="'+esc(portrait.alt)+'">':'')+'<h2>'+esc(r.name)+'</h2><p>'+esc(r.aff)+'</p><div class="status">'+esc(r.status)+'</div> <button id="liveStatusBadge" class="live-jump" title="Jump to public database record">Checking public registry…</button><div class="panel-section"><h3>Documented association</h3><p>'+esc(r.note)+'</p>'+commandEvidence(id)+overlaySourceNote(id)+associatedPeople(commanderGroup[id])+'<div id="personPlacement" class="person-placement"></div>'+'<p class="record-note">Roster relationship only; personal position and route are unknown. The permanent map readout is modern camera context, not this person’s location.</p></div><div class="panel-section"><h3>Database identity</h3><p>'+esc(r.privateCandidate?'Documentary candidate · not a live database record':id)+'</p><p class="record-note">Legacy registry association (not a verified historical unit placement): '+esc(r.legacy??'none assigned')+'</p>'+(reg?.links?.length?'<div class="person-list">'+reg.links.map(([other,relation])=>allEvidenceBy[other]?'<button data-open-person="'+esc(other)+'">'+esc(fullProfile(other).name)+' · '+esc(relation)+'</button>':'<p>'+esc(other)+' · '+esc(relation)+'</p>').join('')+'</div>':'')+'</div><div class="panel-section"><h3>Sources</h3><p>'+esc(r.source)+'</p>'+sourceLinks([...(r.link?[{label:'Source record',url:r.link}]:[]),...(r.primarySources??[])])+'</div>'+(portrait?'<div class="panel-section"><h3>Portrait</h3><p>'+esc(portrait.caption)+'</p>'+sourceLinks(portrait.sources)+'</div>':'')+'<div class="panel-section" id="liveRecord"></div><button data-back-roster>All people</button>','person',id);$('liveStatusBadge').onclick=()=>$('liveRecord').scrollIntoView({block:'start',behavior:reduce?'instant':'smooth'});loadLiveProfile(id);refreshPersonPlacement(id)}
function refreshUnitPanel(id){if(activePanel?.type!=='unit'||activePanel.id!==id)return;const m=markers.get(id)?.data,rows=projection.visible[id]??[],u=units[id],host=$('unitDynamic');if(!host)return;const r=formationRecord(id,phase),state=r?.status==='role-ended'?'WITHDRAWN ROLE — position no longer labelled':m?.ghost?'EARLIER DEPICTION — location unknown':m?'SHOWN IN THIS DEPICTION':'NO LABELLED LOCATION';$('panelKicker').textContent='FORMATION RECORD';host.innerHTML='<div class="status">'+esc(state)+' · '+esc(u.kind)+(m?' · Map '+m.lastFig:'')+'</div><p class="record-note">'+esc(r?.detail??'No source-labelled formation placement in this state.')+'</p><div class="panel-section"><h3>Linked people · '+rows.length+'</h3>'+(rows.length?listPeople(rows.map(r=>r.id)):'<p>No named roster placement for this formation in the current source sequence.</p>')+'</div><div class="panel-section"><h3>Sources</h3>'+sourceLinks([{label:'Moncure, Cowpens Staff Ride · source map '+(m?.lastFig??frames[phase].fig),url:moncure+'#page='+frames[m?.lastPhase??phase].pdf},{label:'Modern display symbol convention (FM 1-02.2)',url:manual}])+'</div>'+(r?.evidence.length?'<div class="panel-section"><h3>Continuity evidence</h3>'+sourceLinks(r.evidence)+'</div>':'')+associatedPeople(id);host.querySelectorAll('[data-open-person]').forEach(e=>e.onclick=()=>openPerson(e.dataset.openPerson));bindAssociated(host)}
function openUnit(id){selected=id;const u=units[id];for(const [key,v] of markers)v.root.classList.toggle('selected',key===id);panel('FORMATION RECORD','<h2>'+esc(nameFor(id,units))+'</h2><div class="panel-section"><p>'+esc(noteFor(id,units))+'</p></div><div id="unitDynamic"></div><button data-back-roster>All people</button>','unit',id);refreshUnitPanel(id);renderTrack()}
function refreshRoster(){const search=$('rosterSearch'),host=$('rosterRows');if(!search||!host||activePanel?.type!=='roster')return;const q=search.value.toLowerCase();const group=(label,list)=>{list=list.filter(id=>fullProfile(id).name.toLowerCase().includes(q));return list.length?'<div class="panel-section"><h3>'+label+' · '+list.length+'</h3>'+listPeople(list)+'</div>':''};host.innerHTML=group('Current formation links',[...projection.currentLinked.keys()])+group('Earlier depiction links',[...projection.ghostLinked.keys()])+group('Unplaced / held / related',projection.reserve);host.querySelectorAll('[data-open-person]').forEach(e=>e.onclick=()=>openPerson(e.dataset.openPerson))}
function openRoster(){panel('PEOPLE / 35 RECORDS','<h2>Battle roster</h2><p class="record-note">Current and earlier depiction links are not personal locations. Unplaced, held and excluded records remain visible. The evidence directory includes additional unplaced documentation, not more map placements.</p><button data-evidence-directory>Research evidence · '+evidenceRecords.length+' records</button><input type="search" id="rosterSearch" class="roster-search" placeholder="Find a name…" aria-label="Search people"><div id="rosterRows"></div>','roster');$('rosterSearch').oninput=refreshRoster;refreshRoster()}
function openPhase(){const h=phasePresentation[phase],source=historyPhases[phase];panel('Phase '+(phase+1)+' of 7','<h2>'+esc(h.title)+'</h2><div class="panel-section"><p>'+esc(h.short)+'</p><p>'+esc(h.detail)+'</p><h3>Confidence and limits</h3><p>'+esc(h.limit)+'</p><h3>Historical sources</h3>'+sourceLinks([...source.sources,...(phase===4?[howardMorganEncounter,...individualSourceNotes['pilot_cowpens_pat-132'].sources,...individualSourceNotes['pilot_cowpens_pat-040'].sources]:[]),{...phaseCitation,label:'Babits 1998 · printed pp. '+h.pages+' (recovered scan)'}])+'<button data-babits-directory>Compare Babits’s source sequence</button></div>','phase')}
function openWeather(){panel('HISTORICAL WEATHER','<h2>'+esc(weather.headline)+'</h2><p>'+esc(weather.summary)+'</p>'+weather.observations.map(o=>'<div class="panel-section"><h3>'+esc(o.witness)+'</h3><small>'+esc(o.type)+'</small><p>'+esc(o.claim)+'</p><p>'+esc(o.notes)+'</p>'+sourceLinks(o.sources)+'</div>').join(''),'weather')}
function openTrace(id){const t=npsTransfer.traces.find(x=>x.trace_id===id);if(!t)return;selectedTrace=id;const m=npsTransfer;panel('NPS PRINTED GRAPHIC / '+t.trace_id,'<h2>'+esc(t.source_label)+'</h2><p>'+esc(t.graphic_group_label)+'</p><span class="status">'+esc(t.side)+' · publication graphic only</span><div class="panel-section"><h3>Source graphic cells</h3><p>1 km center cell: <b>'+esc(t.center_1km_cell)+'</b></p><p>100 m center cell: <b>'+esc(t.center_100m_cell)+'</b></p><p>100 m cells intersected by transferred outline: '+esc(t.intersecting_graphic_100m_cells.join(', '))+'</p><p class="record-note">Cells refer to the transferred brochure ink, not the location of a historical formation. Repeated graphic labels need not be separate units. No individual is assigned to this graphic.</p></div><div class="panel-section"><h3>Uncertainty</h3><p>'+esc(m.warning)+'</p><p>Modern controls: 3 fitted (10–28 m residual); 3 withheld checks (2.2–23.5 m). Those values measure modern map alignment only, not historical accuracy.</p></div><div class="panel-section"><h3>Sources</h3>'+sourceLinks([{label:m.source.title,url:m.source.url},{label:'Source graphic transfer manifest (16 traced outlines)',url:'nps-brochure-traces.json'},{label:'Modern control fit and QA',url:'nps-registration-control.json'}])+'</div><button data-back-traces>All 16 printed graphics</button>','trace',id);requestDraw()}
function openTraceList(){panel('NPS BROCHURE / SOURCE MAP','<h2>16 printed graphics</h2><p class="record-note">These are identifiable outlines on the NPS 1997 interpretive map. Repeated labels are separate graphic marks, not necessarily separate historical units. No verified historical or personal positions.</p><div class="person-list">'+npsTransfer.traces.map(t=>'<button data-open-trace="'+esc(t.trace_id)+'">'+esc(t.trace_id+' · '+t.source_label)+'<small>'+esc(t.center_1km_cell)+'</small></button>').join('')+'</div>','trace-list')}

function evidenceSourceLinks(sources){return '<ul class="source-list">'+sources.map(s=>{const url=safeEvidenceUrl(s.url);return '<li>'+(url?'<a target="_blank" rel="noopener" href="'+esc(url)+'">'+esc(linkedSourceLabel(s))+'</a>':esc(s.label)+' <small>(printed locator only)</small>')+'</li>'}).join('')+'</ul>'}
function overlaySourceNote(id){const r=overlayReview[id];return r?'<h3>Commissioned officer return</h3><p>'+esc(r.notes)+'</p>'+evidenceSourceLinks(r.sources):''}
function individualSourceNote(id){const n=individualSourceNotes[id];return n?'<h3>Additional source review</h3><p>'+esc(n.text)+'</p>'+evidenceSourceLinks(n.sources):''}
function openDocumentaryPublicRecord(recordId){
 const r=evidenceRecords.find(x=>x.id===recordId),id=documentaryRegistry[recordId];if(!r||!id)return;
 panel('PUBLIC REGISTRY CHECK','<h2>'+esc(r.name)+'</h2><p class="record-note">Documentary association only; no map placement is established. This lookup joins only an exact public registry ID and matching full name.</p><div id="liveRecord"></div><button data-evidence-directory>Back to evidence directory</button>','person',id);
 loadLiveProfile(id);
}
function evidenceCard(r){return '<details class="directory-record" data-evidence-record="'+esc(r.id)+'"><summary><b>'+esc(r.name)+'</b><small>'+esc(evidenceCategories[r.category])+' · '+esc(r.side??r.kind)+'</small></summary><div class="directory-record-body"><div class="status">'+esc(r.status)+'</div><p><b>'+esc(r.role??r.kind)+'</b></p>'+(r.parent?'<p>Source organization: '+esc(r.parent)+'</p>':'')+'<p>'+esc(r.notes)+'</p><p class="record-note">'+esc(r.provenance)+' · '+esc(r.id)+'</p>'+(r.registryId?'<p>Existing registry ID: '+esc(r.registryId)+' (Cowpens association not yet entered)</p>':'')+(r.previous?.length?'<p class="record-note">Related earlier evidence: '+esc(r.previous.join(', '))+'; retained independently, no automatic identity merge.</p>':'')+(r.updatedBy?'<p class="record-note">See newer qualified research: '+esc(r.updatedBy)+'. Earlier claim preserved, not current independent verification.</p>':'')+(r.annotation?'<h3>Additional documentary review</h3><p>'+esc(r.annotation.notes)+'</p>'+evidenceSourceLinks(r.annotation.sources):'') + (documentaryRegistry[r.id]?'<p><button data-documentary-registry="'+esc(r.id)+'">Check this person’s public registry record</button></p>':'')+individualSourceNote(r.id)+'<h3>Citations</h3>' +evidenceSourceLinks(r.sources)+'</div></details>'}
function refreshEvidenceDirectory(){const q=$('evidenceSearch'),f=$('evidenceFilter'),rows=$('evidenceRows');if(!q||!f||!rows)return;const found=searchEvidence(q.value,f.value);$('evidenceCount').textContent=found.length+' documentary records';rows.innerHTML=found.length?found.map(evidenceCard).join(''):'<p>No records match. Try a surname or a different category.</p>';rows.querySelectorAll('[data-documentary-registry]').forEach(b=>b.onclick=()=>openDocumentaryPublicRecord(b.dataset.documentaryRegistry))}
function openEvidenceDirectory(){panel('RESEARCH / DOCUMENTARY EVIDENCE','<h2>Evidence directory</h2><p class="record-note">'+evidenceRecords.length+' documentary entries, and 35 map roster entries. They are not a count of distinct participants. Verification status is described in each record. No new locations are shown.</p><button data-back-roster>Back to map roster</button> <button data-babits-directory>Compare Babits</button><label class="directory-field">Search records<input type="search" id="evidenceSearch" class="roster-search" placeholder="Name, source, ID, alias…"></label><label class="directory-field">Evidence category<select id="evidenceFilter"><option value="all">All documentary records</option>'+Object.entries(evidenceCategories).map(([k,v])=>'<option value="'+esc(k)+'">'+esc(v)+'</option>').join('')+'</select></label><p id="evidenceCount" aria-live="polite"></p><div id="evidenceRows"></div>','directory');$('evidenceSearch').oninput=refreshEvidenceDirectory;$('evidenceFilter').onchange=refreshEvidenceDirectory;refreshEvidenceDirectory()}
function openBabitsDirectory(){panel('BABITS / SOURCE COMPARISON','<h2>Recovered historical evidence</h2><p class="record-note">Babits, A Devil of a Whipping (1998), printed 81–122. Seven independently reviewed topic cards in his own source sequence, not a phase-for-phase match with Moncure. Secondary synthesis draws on some of the same witness accounts; shared testimony is not independent corroboration. No new geometry or clock.</p><button data-evidence-directory>Evidence directory</button>'+babitsComparisons.map(r=>'<details class="directory-record"><summary><b>'+esc(r.title)+'</b><small>Babits pp. '+esc(r.printed.join('–'))+' · PDF '+esc(r.pdf)+'</small></summary><div class="directory-record-body"><p>'+esc(r.observation)+'</p><h3>Source diagrams</h3><p>'+esc(r.maps.map(m=>'Map '+m.map+' · p. '+m.printed+' · '+m.title).join('; ')||'Text discussion (no new geometry)')+'</p><h3>Limits</h3><p>'+esc(r.limit)+'</p><p class="record-note">'+esc(r.endnote)+'</p></div></details>').join('')+'<h3>Sources and comparisons</h3>'+evidenceSourceLinks(babitsSources),'babits')}
function openSources(){const meta=SOURCE_METADATA.comparisonSources;const card=(title,status,what,checks,limit,sources)=>'<article class="source-evidence-card"><h3>'+esc(title)+'</h3><span class="evidence-status '+(status.startsWith('VERIFIED')?'verified':status.startsWith('HOLD')?'hold':'qualified')+'">'+esc(status)+'</span><p><b>What it shows:</b> '+esc(what)+'</p><p><b>Checks:</b> '+esc(checks)+'</p><p><b>Limit:</b> '+esc(limit)+'</p>'+sourceLinks(sources)+'</article>';
 const mapIntro='<h2>Map evidence</h2><button data-evidence-directory>Research evidence · '+evidenceRecords.length+' records</button> <button data-babits-directory>Babits comparison</button><p class="record-note">The same scene combines modern terrain and different published historical interpretations. No historic person’s or formation’s geographic position is asserted.</p><div class="panel-section"><h3>Map readout</h3><p>Modern terrain at the camera center only. UTM NAD83 / 17N rounded to 100 m; WGS84 MGRS enclosing 100 m cell; latitude/longitude approximate, rounded to 0.001°. No geographic references are assigned to individuals or unit tokens. Rounding and pixel spacing are not accuracy.</p><div class="map-layer-options"><button id="gridToggle" aria-pressed="'+String(gridVisible)+'">Modern reference grid</button><button id="earlierSourcesToggle"></button><button id="formerSourcesToggle" aria-pressed="'+String(formerVisible)+'">Former anonymous marks</button><button id="outlineToggle" aria-pressed="'+String(outlinesVisible)+'">NPS source outlines</button><button id="traceIndex">Browse 16 NPS graphics</button></div><p class="record-note">Toggle the outlines without resetting the camera or battle phase.</p></div>';
 const cards=
 card('Modern terrain and aerial imagery','VERIFIED SOURCE FRAME','USGS 1 m LiDAR, 2024–25; 25 m sampled web terrain, NAVD88. Matched 2023 USDA NAIP aerial (2 m display). Relief 1× is true-scale; 3×/5× exaggerated.','Modern source identifiers, crop, coordinate frame and checksums independently verified. NOAA InPort Data Quality reports ASPRS 36.0 cm horizontal RMSE x/y class (stated ±50.2 cm at 95%), vertical 10 cm RMSEz class, USGS DEM NVA 4.99 cm RMSE and VVA 18 cm at the 95th percentile. Dataset-level reported values only.','Dataset class/reported quality is not this crop’s local or web-display accuracy. Modern local absolute position and elevation accuracy are not independently established; this land cover is not 1781.',[{label:'NOAA InPort project / Data Quality (dataset-level class and reported checks)',url:SOURCE_METADATA.dem.metadata},{label:'Coordinate metadata and source accuracy receipt',url:'coordinate-metadata.json'},{label:'USGS / USDA NAIP imagery',url:SOURCE_METADATA.imagery.source},{label:'Exact controls and terrain manifest',url:'control-manifest.json'},{label:'NGA MGRS reference system',url:SOURCE_METADATA.method.mgrs}])+
 card('NPS interpretive brochure (1997)','QUALIFIED GRAPHIC TRANSFER','16 actual printed source outlines, transferred approximately to the modern map. Separate from Moncure and not historical unit positions.','Modern fitted control residuals '+meta.nps.controlsResidualM.join(', ')+' m; withheld checks '+meta.nps.withheldResidualM.join(', ')+' m.','Residuals measure modern source-map comparison only. Historical accuracy unknown; no personnel positions or verified troop footprints.',[{label:'NPS park brochure',url:meta.nps.source},{label:'Georeference and controls',url:'nps-registration-control.json'},{label:'16 printed graphic traces and qualifications',url:'nps-brochure-traces.json'}])+
 card('Moncure 1996 (seven source states)','QUALIFIED COMPARATIVE DISPLAY','Original diagram aspect ratio, Map 8 printed north arrow and four source-graphic groups compared with the NPS publication; one editorial display convention across all seven source states.','Graphic RMS 113 m (78–141 m); independent collective skirmisher graphic difference 61 m. Fixed printed-scale terrain validation failed.','Graphic comparison only, no geographic registration or clock. Fitted display scale does not reproduce the historic printed scale. Solid markers represent the current published depiction; muted markers represent earlier depictions, not current locations or confirmed personal routes. Named and anonymous diagram observations dissolve between source states; no geographic route is interpolated. Formation records remain available even when the diagram stops labelling them.',[{label:'Moncure Cowpens Staff Ride',url:meta.moncure.source},{label:'Playback display fit / null historical position',url:'playback-display-fit.json'},{label:'Four controls, residuals and withheld graphic',url:'moncure-nps-display-fit.json'}])+
 card('Babits historical interpretation','HOLD GEOGRAPHIC OVERLAY','Maps 10 and 12 supply narrative and named formation evidence.','Withheld British graphic differences 182.8 and 368.1 m after source-scale/orientation checks.','No supported terrain registration. Do not combine as simultaneous positions or portray as an independently registered overlay.',[{label:'Babits 1998 edition catalog (not full text)',url:meta.babits.source},{label:'Independent source comparison / HOLD',url:'babits-source-comparison.json'}])+
 card('Mouzon 1775 — regional/campaign-scale only','HOLD CLOSE-SCALE MAP','Historic regional 1:530,000 map already used in Port’s Ferry campaign view.','Global affine 17 controls: 12.16 km fitted RMS, maximum 24.36 km. The 2.5 km local crop resampled at 100 m is only 25 × 25 pixels.','Not a local uncertainty estimate; close-scale terrain switch would imply unsupported detail.',[{label:'Port’s Ferry campaign map',url:'https://portsferry.com/'},{label:'Original UWM AGSL map',url:'https://collections.lib.uwm.edu/digital/collection/agdm/id/2583'},{label:'Regional georeference manifest',url:'https://portsferry.com/data/gis/mouzon-1775.json?v=20260913'}]);
 const more='<div class="panel-section"><h3>Research context</h3><p>'+orderOfBattle.length+' order-of-battle records, '+additionalRecords.length+' supplementary records and '+derivativeLeads.length+' research leads retained. Leads are not verified participants. Modern formation symbols are presentation only.</p><button data-evidence-directory>Browse '+evidenceRecords.length+' evidence records</button> <button data-babits-directory>Babits source comparison</button>'+sourceLinks([{label:'US Army military symbols (modern convention)',url:manual}])+'</div>';
 panel('TERRAIN & HISTORICAL METHOD',mapIntro+cards+more+artifacts.map(a=>'<div class="panel-section"><img class="details-img" src="evidence/'+esc(a.image)+'" alt="'+esc(a.alt)+'"><h3>'+esc(a.title)+'</h3><p>'+esc(a.caption)+'</p>'+sourceLinks(a.sources)+'</div>').join(''),'sources');$('gridToggle').onclick=toggleGrid;$('outlineToggle').onclick=toggleOutlines;$('traceIndex').onclick=openTraceList;$('earlierSourcesToggle').onclick=toggleEarlier;$('formerSourcesToggle').onclick=toggleFormer;refreshEarlierControl()}
$('earlierToggle').onclick=toggleEarlier;$('roster').onclick=()=>openRoster();$('weather').onclick=openWeather;$('sources').onclick=openSources;$('phaseEvidence').onclick=openPhase;$('closePanel').onclick=()=>{$('panel').hidden=true;$('app').classList.remove('detail-open');activePanel=null;updatePanelBounds();requestDraw()};document.addEventListener('keydown',e=>{if(e.key==='Escape')$('closePanel').click()});new ResizeObserver(()=>{updatePanelBounds();requestDraw()}).observe(stage);syncMarkers(0,null);frameVicinity(34);const initialParams=new URLSearchParams(location.search);if(initialParams.get("grid")==="1")toggleGrid();

return {};
})();

const loading=document.getElementById("startup-status");if(loading)loading.hidden=true;
}catch(error){const loading=document.getElementById("startup-status");if(loading){loading.hidden=false;loading.textContent="Battle visualization could not initialize. Reload this private preview.";}console.error("Tabletop initialization failed",error);throw error;}
})();
