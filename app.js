const fallbackAssets = {
  manor:
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 800'%3E%3Cdefs%3E%3ClinearGradient id='sky' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0' stop-color='%23101922'/%3E%3Cstop offset='1' stop-color='%23343a32'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='1200' height='800' fill='url(%23sky)'/%3E%3Ccircle cx='930' cy='120' r='62' fill='%23d8d1b6'/%3E%3Cpath d='M0 612 C220 540 410 610 580 562 C740 518 890 548 1200 492 L1200 800 L0 800 Z' fill='%23101614'/%3E%3Cpath d='M210 410 L600 190 L990 410 L940 410 L940 650 L260 650 L260 410 Z' fill='%23272a27'/%3E%3Cpath d='M345 385 L600 250 L855 385 Z' fill='%23464b42'/%3E%3Crect x='330' y='430' width='92' height='150' fill='%23d8b46a' opacity='.62'/%3E%3Crect x='555' y='455' width='90' height='195' fill='%23100f0e'/%3E%3Crect x='774' y='430' width='92' height='150' fill='%235d7fa8' opacity='.5'/%3E%3Cpath d='M492 650 C520 570 682 570 710 650 Z' fill='%230e1110'/%3E%3C/svg%3E",
  library:
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 800'%3E%3Crect width='1200' height='800' fill='%23171614'/%3E%3Crect x='80' y='90' width='1040' height='560' fill='%2323241f'/%3E%3Cg fill='%23383a30'%3E%3Crect x='130' y='130' width='170' height='470'/%3E%3Crect x='330' y='130' width='170' height='470'/%3E%3Crect x='700' y='130' width='170' height='470'/%3E%3Crect x='900' y='130' width='170' height='470'/%3E%3C/g%3E%3Cg fill='%23a36b47' opacity='.86'%3E%3Crect x='145' y='155' width='140' height='16'/%3E%3Crect x='145' y='205' width='140' height='16'/%3E%3Crect x='345' y='180' width='140' height='16'/%3E%3Crect x='715' y='160' width='140' height='16'/%3E%3Crect x='915' y='220' width='140' height='16'/%3E%3C/g%3E%3Ccircle cx='600' cy='260' r='92' fill='%23d8b46a' opacity='.2'/%3E%3Crect x='472' y='360' width='256' height='165' fill='%23100f0e'/%3E%3Cpath d='M430 610 L770 610 L850 725 L350 725 Z' fill='%232f2a22'/%3E%3C/svg%3E",
  diningRoom:
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 800'%3E%3Crect width='1200' height='800' fill='%23191614'/%3E%3Crect x='90' y='90' width='1020' height='520' fill='%23221f1a'/%3E%3Crect x='155' y='130' width='170' height='250' fill='%23332b22'/%3E%3Crect x='875' y='130' width='170' height='250' fill='%23332b22'/%3E%3Cellipse cx='600' cy='558' rx='360' ry='105' fill='%23382c21'/%3E%3Cellipse cx='600' cy='525' rx='335' ry='75' fill='%23453627'/%3E%3Cg fill='%23d8b46a' opacity='.72'%3E%3Ccircle cx='470' cy='503' r='18'/%3E%3Ccircle cx='555' cy='493' r='18'/%3E%3Ccircle cx='645' cy='493' r='18'/%3E%3Ccircle cx='730' cy='503' r='18'/%3E%3C/g%3E%3Cg stroke='%23d8b46a' stroke-width='10' opacity='.42'%3E%3Cpath d='M600 80v160M520 120l160 0M540 165l120 0'/%3E%3C/g%3E%3Cpath d='M0 650 C240 600 370 690 600 640 C830 590 960 660 1200 620 L1200 800 L0 800 Z' fill='%23100f0e'/%3E%3C/svg%3E",
  conservatory:
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 800'%3E%3Crect width='1200' height='800' fill='%23111918'/%3E%3Cpath d='M80 650 L1120 650 L1030 170 L170 170 Z' fill='%2328332d'/%3E%3Cg stroke='%23849a8d' stroke-width='8' opacity='.5'%3E%3Cpath d='M170 170 L80 650 M342 170 L286 650 M514 170 L492 650 M686 170 L708 650 M858 170 L914 650 M1030 170 L1120 650 M170 170 L1030 170 M120 430 L1080 430'/%3E%3C/g%3E%3Ccircle cx='980' cy='150' r='58' fill='%23d8d1b6' opacity='.7'/%3E%3Cg fill='%234d8b78' opacity='.78'%3E%3Cpath d='M220 675 C210 560 300 520 350 650 Z'/%3E%3Cpath d='M860 675 C850 530 1010 515 1020 668 Z'/%3E%3Cpath d='M530 680 C510 570 660 530 690 680 Z'/%3E%3C/g%3E%3C/svg%3E",
  snowyInn:
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 800'%3E%3Crect width='1200' height='800' fill='%23101824'/%3E%3Ccircle cx='980' cy='115' r='58' fill='%23d8d1b6' opacity='.8'/%3E%3Cpath d='M0 590 C260 520 430 590 620 550 C800 512 980 550 1200 500 L1200 800 L0 800 Z' fill='%23dce7ed'/%3E%3Cpath d='M210 420 L600 190 L990 420 L930 420 L930 650 L270 650 L270 420 Z' fill='%23202524'/%3E%3Cpath d='M320 390 L600 235 L880 390 Z' fill='%23434a47'/%3E%3Crect x='345' y='455' width='90' height='118' fill='%23d8b46a' opacity='.72'/%3E%3Crect x='760' y='455' width='90' height='118' fill='%23d8b46a' opacity='.58'/%3E%3Crect x='552' y='480' width='96' height='170' fill='%23100f0e'/%3E%3Cg fill='%23f3eee4' opacity='.85'%3E%3Ccircle cx='120' cy='92' r='4'/%3E%3Ccircle cx='210' cy='160' r='5'/%3E%3Ccircle cx='345' cy='105' r='4'/%3E%3Ccircle cx='735' cy='150' r='5'/%3E%3Ccircle cx='1030' cy='230' r='4'/%3E%3Ccircle cx='1120' cy='120' r='5'/%3E%3C/g%3E%3C/svg%3E",
  innLobby:
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 800'%3E%3Crect width='1200' height='800' fill='%23181513'/%3E%3Crect x='90' y='80' width='1020' height='540' fill='%2325201a'/%3E%3Crect x='120' y='120' width='240' height='360' fill='%23362a21'/%3E%3Crect x='840' y='120' width='240' height='360' fill='%23362a21'/%3E%3Cpath d='M420 620 L780 620 L720 310 L480 310 Z' fill='%232f251f'/%3E%3Crect x='455' y='355' width='290' height='105' fill='%23433629'/%3E%3Cg fill='%23d8b46a' opacity='.7'%3E%3Crect x='170' y='160' width='140' height='18'/%3E%3Crect x='890' y='190' width='140' height='18'/%3E%3Ccircle cx='600' cy='235' r='55'/%3E%3C/g%3E%3Cpath d='M0 650 C230 610 410 660 600 630 C790 600 970 650 1200 615 L1200 800 L0 800 Z' fill='%23100f0e'/%3E%3C/svg%3E",
  upstairsHall:
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 800'%3E%3Crect width='1200' height='800' fill='%23171513'/%3E%3Cpath d='M130 120 H1070 V680 H130 Z' fill='%23231e1a'/%3E%3Cpath d='M280 120 L440 680 H130 V120 Z' fill='%23161110'/%3E%3Cpath d='M920 120 L760 680 H1070 V120 Z' fill='%23161110'/%3E%3Crect x='500' y='165' width='200' height='375' fill='%2330231d'/%3E%3Crect x='546' y='230' width='108' height='135' fill='%23d8b46a' opacity='.34'/%3E%3Cg stroke='%23d8b46a' stroke-width='8' opacity='.32'%3E%3Cpath d='M180 210H335M865 210h155M230 390h155M815 390h155'/%3E%3C/g%3E%3Cpath d='M420 680 H780 L700 800 H500 Z' fill='%230d0f0e'/%3E%3C/svg%3E",
  guestRoom:
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 800'%3E%3Crect width='1200' height='800' fill='%23151312'/%3E%3Crect x='120' y='95' width='960' height='520' fill='%23241e1a'/%3E%3Crect x='150' y='170' width='250' height='200' fill='%23101824'/%3E%3Cpath d='M160 360 L390 170' stroke='%23dce7ed' stroke-width='8' opacity='.35'/%3E%3Crect x='520' y='365' width='440' height='150' fill='%23342822'/%3E%3Crect x='555' y='310' width='310' height='70' fill='%23d8d1b6' opacity='.7'/%3E%3Crect x='680' y='220' width='130' height='120' fill='%23100f0e'/%3E%3Ccircle cx='745' cy='280' r='34' fill='%23d8b46a' opacity='.42'/%3E%3Cpath d='M0 650 C260 610 420 665 600 635 C800 600 1000 660 1200 620 L1200 800 L0 800 Z' fill='%230e1110'/%3E%3C/svg%3E",
};

const characterImagePath = (slug, variant = "alive") => {
  if (variant === "dead" && deathAssetKeys?.[slug]) {
    return assetMap.deaths[deathAssetKeys[slug]];
  }

  if (variant === "missing" && missingAssetKeys?.[slug]) {
    return assetMap.missing[missingAssetKeys[slug]];
  }

  if (variant === "dead") {
    return assetFallbacks.death;
  }

  if (variant === "missing") {
    return assetFallbacks.missing;
  }

  return assetMap.characters[characterAssetKeys?.[slug]] ?? assetFallbacks.character;
};

const clueImagePath = (slug) =>
  assetMap.clues[clueAssetKeys?.[slug]] ?? assetFallbacks.clue;

// Replace the PNG files referenced here with your final production art.
// The game reads all image paths from this central map; missing files fall back
// to tasteful generated placeholder cards instead of breaking the UI.
const assetMap = {
  characters: {
    gwen: "assets/characters/gwen-shuter.png",
    david: "assets/characters/david-paley.png",
    riley: "assets/characters/riley-shuter.png",
    dana: "assets/characters/dana-hart.png",
    matthew: "assets/characters/matthew-hutchinson.png",
    henry: "assets/characters/henry-sullivan.png",
    beverly: "assets/characters/beverly-sullivan.png",
    candice: "assets/characters/candice-blanc.png",
    ian: "assets/characters/ian-beeton.png",
    lauren: "assets/characters/lauren-mitchell.png",
    james: "assets/characters/james-mitchell.png",
    bradley: "assets/characters/bradley-mitchell.png",
    greyson: "assets/characters/greyson-mitchell.png",
  },
  deaths: {
    dana_dead: "assets/deaths/dana-dead.png",
    ian_dead: "assets/deaths/ian-dead.png",
    henry_dead: "assets/deaths/henry-dead.png",
  },
  missing: {
    riley_missing: "assets/missing/riley-missing.png",
  },
  backgrounds: {
    cover: "assets/backgrounds/cover.png",
    greyson_outline: "assets/backgrounds/greyson-outline.png",
    inn_exterior: "assets/backgrounds/inn-exterior.png",
    snowy_hallway: "assets/backgrounds/snowy-hallway.png",
    dining_room: "assets/backgrounds/dining-room.png",
    library: "assets/backgrounds/library.png",
    staircase: "assets/backgrounds/staircase.png",
    icehouse: "assets/backgrounds/icehouse.png",
    kitchen: "assets/backgrounds/kitchen.png",
    guest_room: "assets/backgrounds/guest-room.png",
    tunnel: "assets/backgrounds/tunnel.png",
  },
  clues: {
    poisoned_glass: "assets/clues/poisoned-glass.png",
    burned_laptop: "assets/clues/burned-laptop.png",
    ambien: "assets/clues/ambien.png",
    engagement_ring: "assets/clues/engagement-ring.png",
    confidential_emails: "assets/clues/confidential-emails.png",
    broken_generator: "assets/clues/broken-generator.png",
    snowmobile_cables: "assets/clues/snowmobile-cables.png",
  },
  ui: {
    placeholder_card: "assets/ui/placeholder-card.png",
  },
};

const assetFallbacks = {
  character: makePlaceholderAsset("Character", "#2e3732"),
  death: makePlaceholderAsset("Death Card", "#2a1717"),
  missing: makePlaceholderAsset("Missing", "#2d2818"),
  background: fallbackAssets.snowyInn,
  clue: makePlaceholderAsset("Clue", "#1d2422"),
  ui: makePlaceholderAsset("UI", "#22201c"),
};

const imageAssets = {
  manor: assetMap.backgrounds.cover,
  library: assetMap.backgrounds.library,
  diningRoom: assetMap.backgrounds.dining_room,
  conservatory: assetMap.backgrounds.icehouse,
  snowyInn: assetMap.backgrounds.inn_exterior,
  innLobby: assetMap.backgrounds.cover,
  greysonOutline: assetMap.backgrounds.greyson_outline,
  upstairsHall: assetMap.backgrounds.staircase,
  guestRoom: assetMap.backgrounds.guest_room,
};

const characterAssetKeys = {
  "gwen-shuter": "gwen",
  "david-paley": "david",
  "riley-shuter": "riley",
  "dana-hart": "dana",
  "matthew-hutchinson": "matthew",
  "henry-sullivan": "henry",
  "beverly-sullivan": "beverly",
  "candice-blanc": "candice",
  "ian-beeton": "ian",
  "lauren-mitchell": "lauren",
  "james-mitchell": "james",
  "bradley-mitchell": "bradley",
  "greyson-mitchell": "greyson",
};

const deathAssetKeys = {
  "dana-hart": "dana_dead",
  "ian-beeton": "ian_dead",
  "henry-sullivan": "henry_dead",
};

const missingAssetKeys = {
  "riley-shuter": "riley_missing",
};

const clueAssetKeys = {
  "poisoned-glass": "poisoned_glass",
  "burned-laptop": "burned_laptop",
  "ambien-pills": "ambien",
  "engagement-ring": "engagement_ring",
  "confidential-emails": "confidential_emails",
  "broken-generator": "broken_generator",
  "snowmobile-cables": "snowmobile_cables",
};

function makePlaceholderAsset(label, color) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 220"><rect width="320" height="220" fill="${color}"/><rect x="18" y="18" width="284" height="184" fill="none" stroke="#d8b46a" stroke-width="4" stroke-dasharray="12 9"/><text x="160" y="104" text-anchor="middle" fill="#f3eee4" font-family="Arial" font-size="24" font-weight="900">${label}</text><text x="160" y="135" text-anchor="middle" fill="#d8b46a" font-family="Arial" font-size="14" font-weight="700">Replace asset file</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

function assetBackground(path, fallbackType = "ui") {
  const fallback = assetFallbacks[fallbackType] ?? assetFallbacks.ui;
  return `url("${path}"), url("${fallback}")`;
}

function sceneBackground(path) {
  return assetBackground(path, "background");
}

const gameData = {
  characters: {
    gwenShuter: {
      name: "Gwen Shuter",
      images: {
        alive: characterImagePath("gwen-shuter"),
        dead: characterImagePath("gwen-shuter", "dead"),
      },
      status: "Alive",
    },
    davidPaley: {
      name: "David Paley",
      images: {
        alive: characterImagePath("david-paley"),
        dead: characterImagePath("david-paley", "dead"),
      },
      status: "Alive",
    },
    rileyShuter: {
      name: "Riley Shuter",
      images: {
        alive: characterImagePath("riley-shuter"),
        missing: characterImagePath("riley-shuter", "missing"),
        dead: characterImagePath("riley-shuter", "dead"),
      },
      status: "Alive",
    },
    danaHart: {
      name: "Dana Hart",
      images: {
        alive: characterImagePath("dana-hart"),
        dead: characterImagePath("dana-hart", "dead"),
      },
      status: "Alive",
    },
    matthewHutchinson: {
      name: "Matthew Hutchinson",
      images: {
        alive: characterImagePath("matthew-hutchinson"),
        dead: characterImagePath("matthew-hutchinson", "dead"),
      },
      status: "Alive",
    },
    henrySullivan: {
      name: "Henry Sullivan",
      images: {
        alive: characterImagePath("henry-sullivan"),
        dead: characterImagePath("henry-sullivan", "dead"),
      },
      status: "Alive",
    },
    beverlySullivan: {
      name: "Beverly Sullivan",
      images: {
        alive: characterImagePath("beverly-sullivan"),
        dead: characterImagePath("beverly-sullivan", "dead"),
      },
      status: "Alive",
    },
    candiceBlanc: {
      name: "Candice Blanc",
      images: {
        alive: characterImagePath("candice-blanc"),
        dead: characterImagePath("candice-blanc", "dead"),
      },
      status: "Alive",
    },
    ianBeeton: {
      name: "Ian Beeton",
      images: {
        alive: characterImagePath("ian-beeton"),
        dead: characterImagePath("ian-beeton", "dead"),
      },
      status: "Alive",
    },
    laurenMitchell: {
      name: "Lauren Mitchell",
      images: {
        alive: characterImagePath("lauren-mitchell"),
        dead: characterImagePath("lauren-mitchell", "dead"),
      },
      status: "Alive",
    },
    jamesMitchell: {
      name: "James Mitchell",
      images: {
        alive: characterImagePath("james-mitchell"),
        dead: characterImagePath("james-mitchell", "dead"),
      },
      status: "Alive",
    },
    bradleyMitchell: {
      name: "Bradley Mitchell",
      images: {
        alive: characterImagePath("bradley-mitchell"),
        dead: characterImagePath("bradley-mitchell", "dead"),
      },
      status: "Alive",
    },
  },
  clues: {
    stairScuff: {
      name: "Scuffed Stair Varnish",
      description:
        "A fresh crescent scraped into the stair edge, almost hidden beneath melted snow.",
      image: "",
      associatedCharacters: ["danaHart", "henrySullivan", "beverlySullivan"],
      suspicionEffects: { henrySullivan: 8, beverlySullivan: 8 },
    },
    timelineContradiction: {
      name: "Timeline Contradiction",
      description:
        "David's reconstruction shows two guests could not have been where they claimed.",
      image: "",
      associatedCharacters: ["davidPaley", "candiceBlanc", "bradleyMitchell"],
      suspicionEffects: { candiceBlanc: 10, bradleyMitchell: 10 },
    },
    poisonedGlass: {
      name: "Poisoned Glass",
      description:
        "A dinner glass with a bitter almond scent and a pale residue at the rim.",
      image: clueImagePath("poisoned-glass"),
      associatedCharacters: ["beverlySullivan", "danaHart"],
      suspicionEffects: { beverlySullivan: 12, danaHart: 8 },
    },
    burnedLaptop: {
      name: "Burned Laptop",
      description:
        "Riley's laptop, scorched along the hinge but still holding fragments of deleted mail.",
      image: clueImagePath("burned-laptop"),
      associatedCharacters: ["rileyShuter", "matthewHutchinson"],
      suspicionEffects: { matthewHutchinson: 10, rileyShuter: 4 },
    },
    ambienPills: {
      name: "Ambien Pills",
      description:
        "A half-empty bottle prescribed to Henry Sullivan, found far from his room.",
      image: clueImagePath("ambien-pills"),
      associatedCharacters: ["henrySullivan", "beverlySullivan"],
      suspicionEffects: { henrySullivan: 12, beverlySullivan: 8 },
    },
    engagementRing: {
      name: "Engagement Ring",
      description:
        "A ring hidden in a matchbox, engraved with initials Riley never mentioned.",
      image: clueImagePath("engagement-ring"),
      associatedCharacters: ["rileyShuter", "davidPaley"],
      suspicionEffects: { rileyShuter: 6, davidPaley: -6 },
    },
    confidentialEmails: {
      name: "Confidential Emails",
      description:
        "Recovered messages about changed family accounts and a payment due before midnight.",
      image: clueImagePath("confidential-emails"),
      associatedCharacters: ["rileyShuter", "matthewHutchinson", "laurenMitchell"],
      suspicionEffects: { matthewHutchinson: 18, laurenMitchell: 8 },
    },
  },
  deduction: {
    murders: {
      danaHartMurder: {
        name: "Dana Hart",
        description: "Found dead at the bottom of the inn stairs.",
      },
      crashMurder: {
        name: "The Car Crash",
        description: "The wreck on the road to the inn.",
      },
      dinnerPoisoning: {
        name: "The Dinner Threat",
        description: "The public threat that preceded Dana's death.",
      },
    },
    motives: {
      inheritance: "Inheritance",
      blackmail: "Blackmail",
      jealousy: "Jealousy",
      coverUp: "Cover-up",
      revenge: "Revenge",
      protection: "Protection",
    },
    methods: {
      poison: "Poison",
      stagedCrash: "Staged crash",
      bluntForce: "Blunt force",
      sedative: "Sedative",
      fire: "Fire",
      unknown: "Unknown",
    },
  },
  deathEvents: {
    danaHartDeath: {
      characterId: "danaHart",
      title: "Dana Hart Dies",
      cinematicScene: "danaDeathCinematic",
      keyFocus: "Dana's body at the bottom of the stairs",
      unlocks: ["danaDeathQuestions"],
      suspicionEffects: {
        henrySullivan: 12,
        beverlySullivan: 12,
        rileyShuter: 10,
        bradleyMitchell: 10,
      },
    },
    ianBeetonDeath: {
      characterId: "ianBeeton",
      title: "Ian Beeton Dies",
      cinematicScene: "ianDeathCinematic",
      keyFocus: "A cracked radio beside Ian's hand",
      unlocks: ["radioRoomQuestions"],
      suspicionEffects: {
        davidPaley: 10,
        candiceBlanc: 10,
      },
    },
    henrySullivanDeath: {
      characterId: "henrySullivan",
      title: "Henry Sullivan Dies",
      cinematicScene: "henryDeathCinematic",
      keyFocus: "Henry's signet ring on the boiler-room floor",
      unlocks: ["boilerRoomQuestions"],
      suspicionEffects: {
        beverlySullivan: 18,
        danaHart: -8,
      },
    },
  },
  scenes: {
    roleSelection: {
      id: "roleSelection",
      title: "Choose Your Lead",
      focus: "Player Role",
      backgroundImage: imageAssets.snowyInn,
      text:
        "Episode 1 can be played from two angles: Gwen follows heat, hesitation, and the emotional shape of a lie. David follows timing, contradictions, and what people accidentally prove.",
      dialogue: [
        {
          speaker: "Case File",
          text: "Choose Gwen for instinct-driven investigation and hidden clue discovery.",
        },
        {
          speaker: "Case File",
          text: "Choose David for logic-driven interrogation and inconsistency challenges.",
        },
      ],
      choices: [
        {
          label: "Play as Gwen",
          nextScene: "arrival",
          effects: {
            playerRole: "gwen",
            relationships: { trust_riley: 1 },
          },
        },
        {
          label: "Play as David",
          nextScene: "arrival",
          effects: {
            playerRole: "david",
            relationships: { trust_david: 1 },
          },
        },
      ],
    },
    arrival: {
      id: "arrival",
      title: "Whiteout",
      focus: "Mountain Road",
      backgroundImage: imageAssets.snowyInn,
      text:
        "Snow erases the road to the remote inn. Gwen drives with both hands locked on the wheel while Riley films the white blur through the window, pretending not to be afraid.",
      dialogue: [
        {
          speaker: "Riley Shuter",
          text: "If we die before check-in, I am haunting your insurance company.",
        },
        {
          speaker: "Gwen Shuter",
          text: "Put the phone down. I need you looking for the turn.",
        },
        {
          speaker: "Riley Shuter",
          text: "I am looking. I am also documenting, because unlike some people, I respect the record.",
        },
        {
          speaker: "Gwen Shuter",
          text: "Riley.",
        },
        {
          speaker: "Riley Shuter",
          text: "Fine. Left. Hard left.",
        },
        {
          speaker: "David Paley",
          text: "Do not move. You are bleeding, but you are both breathing.",
        },
        {
          speaker: "Gwen Shuter",
          text: "Who are you?",
        },
        {
          speaker: "David Paley",
          text: "David Paley. I was on the road behind you. Lucky, if you believe in ugly little miracles.",
        },
        {
          speaker: "Gwen Shuter",
          text: "Something about his timing feels rehearsed. Helpful, yes. But rehearsed.",
          when: { roleIs: "gwen" },
        },
        {
          speaker: "David Paley",
          text: "Impact angle, skid length, open passenger door. The crash started before the car left the road.",
          when: { roleIs: "david" },
        },
      ],
      choices: [
        {
          label: "Let David help Riley out first",
          nextScene: "checkIn",
          effects: {
            relationships: { trust_david: 1, trust_riley: 1 },
            suspicion: { davidPaley: -8 },
          },
        },
        {
          label: "Keep David at arm's length",
          nextScene: "checkIn",
          effects: {
            relationships: { trust_david: -1 },
            suspicion: { davidPaley: 18 },
          },
        },
        {
          label: "Ask David why he was following so close",
          nextScene: "checkIn",
          when: { roleIs: "gwen" },
          effects: {
            statuses: { davidPaley: "Suspect" },
            suspicion: { davidPaley: 25 },
          },
        },
        {
          label: "Reconstruct the crash from the skid marks",
          nextScene: "checkIn",
          when: { roleIs: "david" },
          effects: {
            clues: ["timelineContradiction"],
            suspicion: { davidPaley: -10, candiceBlanc: 8 },
          },
        },
      ],
    },
    checkIn: {
      id: "checkIn",
      title: "Check-in at the Inn",
      focus: "The Lobby",
      backgroundImage: imageAssets.innLobby,
      text:
        "The inn is warmer than the road but not kinder. A fire snaps in the lobby, luggage gathers like evidence, and the storm closes the pass behind the last arriving guests.",
      dialogue: [
        {
          speaker: "Beverly Sullivan",
          text: "Welcome to Blackpine Inn. We are understaffed, overbooked, and apparently under siege by weather.",
        },
        {
          speaker: "Henry Sullivan",
          text: "Beverly, let them breathe before you bill them for oxygen.",
        },
        {
          speaker: "Lauren Mitchell",
          text: "James, tell Bradley not to touch the ski display. It is probably worth more than his car.",
        },
        {
          speaker: "James Mitchell",
          text: "Our son is twenty-six, Lauren. He can damage property without coaching.",
        },
        {
          speaker: "Bradley Mitchell",
          text: "Beautiful family moment. Everyone pretend I am not here.",
        },
        {
          speaker: "Dana Hart",
          text: "This lobby photographs smaller than it looked online.",
        },
        {
          speaker: "Candice Blanc",
          text: "Everything looks smaller once you are trapped inside it.",
        },
        {
          speaker: "Riley Shuter",
          text: "That is either poetic or a cry for help.",
        },
      ],
      choices: [
        {
          label: "Stay with Riley and survey the lobby",
          nextScene: "lobbyExplore",
          when: { roleIs: "gwen" },
          effects: {
            relationships: { trust_riley: 1 },
          },
        },
        {
          label: "Introduce yourself to the Mitchell family",
          nextScene: "mitchellIntro",
          effects: {
            suspicion: { bradleyMitchell: 8, laurenMitchell: 6 },
          },
        },
        {
          label: "Compare guest arrival times",
          nextScene: "mitchellIntro",
          when: { roleIs: "david" },
          effects: {
            clues: ["timelineContradiction"],
            suspicion: { bradleyMitchell: 12, candiceBlanc: 8 },
          },
        },
        {
          label: "Follow David toward the fireplace",
          nextScene: "davidLobby",
          when: { roleIs: "gwen" },
          effects: {
            relationships: { trust_david: 1 },
          },
        },
      ],
    },
    lobbyExplore: {
      id: "lobbyExplore",
      title: "Lobby Survey",
      focus: "The Lobby",
      backgroundImage: imageAssets.innLobby,
      text:
        "The lobby is all dark beams, wet coats, and too many people pretending the blocked road is a charming inconvenience.",
      dialogue: [
        {
          speaker: "Riley Shuter",
          text: "Dana Hart is here. Lifestyle tyrant, two million followers, allergic to consequences.",
        },
        {
          speaker: "Gwen Shuter",
          text: "You know her?",
        },
        {
          speaker: "Riley Shuter",
          text: "I wrote about her sponsored charity scam. She called me a parasite in a silk blouse.",
        },
        {
          speaker: "Gwen Shuter",
          text: "You do own that blouse.",
        },
        {
          speaker: "Riley Shuter",
          text: "And I look expensive in it.",
        },
      ],
      choices: [
        {
          label: "Encourage Riley to keep notes on Dana",
          nextScene: "cocktailHour",
          effects: {
            relationships: { trust_riley: 1 },
            suspicion: { danaHart: 10 },
          },
        },
        {
          label: "Tell Riley not to provoke Dana tonight",
          nextScene: "cocktailHour",
          effects: {
            relationships: { trust_riley: -1 },
            suspicion: { danaHart: -4 },
          },
        },
        {
          label: "Notice Dana's smile falter when Henry speaks",
          nextScene: "cocktailHour",
          when: { roleIs: "gwen" },
          effects: {
            suspicion: { henrySullivan: 12, danaHart: 6 },
          },
        },
        {
          label: "Check the guest rooms before cocktails",
          nextScene: "roomExplore",
        },
      ],
    },
    mitchellIntro: {
      id: "mitchellIntro",
      title: "The Mitchells",
      focus: "The Lobby",
      backgroundImage: imageAssets.innLobby,
      text:
        "The Mitchell family occupies the best sofa like it came with their reservation. Lauren smiles too brightly, James drinks too slowly, and Bradley keeps checking a phone with no signal.",
      dialogue: [
        {
          speaker: "Lauren Mitchell",
          text: "We come every year. Tradition is important when a family starts forgetting what it is.",
        },
        {
          speaker: "James Mitchell",
          text: "Lauren likes to make our vacations sound like autopsies.",
        },
        {
          speaker: "Bradley Mitchell",
          text: "Autopsies are quieter.",
        },
        {
          speaker: "Gwen Shuter",
          text: "Rough drive in?",
        },
        {
          speaker: "Bradley Mitchell",
          text: "Not as rough as being financially related to these people.",
        },
      ],
      choices: [
        {
          label: "Ask Bradley who he keeps trying to call",
          nextScene: "cocktailHour",
          when: { roleIs: "david" },
          effects: {
            statuses: { bradleyMitchell: "Suspect" },
            suspicion: { bradleyMitchell: 18 },
          },
        },
        {
          label: "Compliment Lauren's control of the room",
          nextScene: "cocktailHour",
          when: { roleIs: "gwen" },
          effects: {
            suspicion: { laurenMitchell: 8, jamesMitchell: 6 },
          },
        },
      ],
    },
    davidLobby: {
      id: "davidLobby",
      title: "Firelight",
      focus: "David Paley",
      backgroundImage: imageAssets.innLobby,
      text:
        "David stands close enough to the fire for the heat to cut color into his face. His shirt is still damp from the crash, and Gwen notices he has not stopped watching the door.",
      dialogue: [
        {
          speaker: "Gwen Shuter",
          text: "You saved us and then looked disappointed we survived.",
        },
        {
          speaker: "David Paley",
          text: "That is not disappointment. That is calculation.",
        },
        {
          speaker: "Gwen Shuter",
          text: "You say that like it should comfort me.",
        },
        {
          speaker: "David Paley",
          text: "Comfort is overrated. Useful is better.",
        },
        {
          speaker: "Candice Blanc",
          text: "David?",
        },
        {
          speaker: "David Paley",
          text: "Candice. I did not know you were still writing under that name.",
        },
      ],
      choices: [
        {
          label: "Ask David how he knows Candice",
          nextScene: "cocktailHour",
          when: { roleIs: "gwen" },
          effects: {
            statuses: { davidPaley: "Suspect", candiceBlanc: "Suspect" },
            suspicion: { davidPaley: 14, candiceBlanc: 14 },
          },
        },
        {
          label: "Let the moment pass and watch Candice",
          nextScene: "cocktailHour",
          effects: {
            suspicion: { candiceBlanc: 18 },
          },
        },
        {
          label: "Challenge Candice on the name David used",
          nextScene: "cocktailHour",
          when: { roleIs: "david" },
          effects: {
            statuses: { candiceBlanc: "Suspect" },
            suspicion: { candiceBlanc: 24 },
          },
        },
      ],
    },
    cocktailHour: {
      id: "cocktailHour",
      title: "Cocktail Hour",
      focus: "The Lounge",
      backgroundImage: imageAssets.library,
      text:
        "By six, the lounge has gone soft with amber light and hard with alcohol. The ice storm rattles the windows like someone testing for a way in.",
      dialogue: [
        {
          speaker: "Dana Hart",
          text: "Riley Shuter. Still selling moral outrage by the paragraph?",
        },
        {
          speaker: "Riley Shuter",
          text: "Still selling rented taste as a personality?",
        },
        {
          speaker: "Dana Hart",
          text: "Careful. My audience likes a villain, and you photograph beautifully when cornered.",
        },
        {
          speaker: "Henry Sullivan",
          text: "Dana, enough.",
        },
        {
          speaker: "Gwen Shuter",
          text: "You two know each other well?",
        },
        {
          speaker: "Dana Hart",
          text: "Henry knows everyone well when Beverly is not looking.",
        },
        {
          speaker: "Riley Shuter",
          text: "David keeps staring at Candice like she owes him a body.",
          when: { relationshipAtLeast: { trust_riley: 1 } },
        },
        {
          speaker: "Gwen Shuter",
          text: "Henry looks at Dana like regret learned to wear a wedding ring.",
          when: { roleIs: "gwen" },
        },
        {
          speaker: "David Paley",
          text: "Candice said she arrived before the Mitchells. Her coat is still frozen at the hem.",
          when: { roleIs: "david" },
        },
      ],
      choices: [
        {
          label: "Step between Dana and Riley",
          nextScene: "dinner",
          effects: {
            relationships: { trust_riley: -1 },
            suspicion: { danaHart: 8, rileyShuter: -6 },
          },
        },
        {
          label: "Let Riley push Dana harder",
          nextScene: "dinner",
          effects: {
            relationships: { trust_riley: 1 },
            statuses: { rileyShuter: "Suspect" },
            suspicion: { rileyShuter: 18, danaHart: 12 },
          },
        },
        {
          label: "Ask Candice why David recognized her",
          nextScene: "candiceCorner",
          when: { roleIs: "gwen" },
          effects: {
            statuses: { candiceBlanc: "Suspect" },
            suspicion: { candiceBlanc: 18, davidPaley: 10 },
          },
        },
        {
          label: "Explore the upstairs hall before dinner",
          nextScene: "hallExplore",
        },
        {
          label: "Challenge Candice's arrival story",
          nextScene: "candiceCorner",
          when: { roleIs: "david" },
          effects: {
            clues: ["timelineContradiction"],
            statuses: { candiceBlanc: "Suspect" },
            suspicion: { candiceBlanc: 24 },
          },
        },
      ],
    },
    candiceCorner: {
      id: "candiceCorner",
      title: "Candice's Smile",
      focus: "Candice Blanc",
      backgroundImage: imageAssets.library,
      text:
        "Candice retreats to the edge of the lounge where the light is flattering and the exits are visible.",
      dialogue: [
        {
          speaker: "Candice Blanc",
          text: "David knew me before the books. Before the interviews. Before I learned to make panic look elegant.",
        },
        {
          speaker: "Gwen Shuter",
          text: "That sounds like a warning.",
        },
        {
          speaker: "Candice Blanc",
          text: "It is a courtesy. Warnings are louder.",
        },
        {
          speaker: "David Paley",
          text: "You always did confuse secrecy with style.",
        },
      ],
      choices: [
        {
          label: "Press Candice about her old name",
          nextScene: "dinner",
          effects: {
            suspicion: { candiceBlanc: 22, davidPaley: 8 },
          },
        },
        {
          label: "Back off before David interrupts",
          nextScene: "dinner",
          effects: {
            relationships: { trust_david: 1 },
            suspicion: { candiceBlanc: 8 },
          },
        },
      ],
    },
    hallExplore: {
      id: "hallExplore",
      title: "Upstairs Hall",
      focus: "Upstairs Hall",
      backgroundImage: imageAssets.upstairsHall,
      text:
        "The upstairs hall smells of lemon oil and old radiators. Every door is closed, but voices move behind them like heat under skin.",
      dialogue: [
        {
          speaker: "Riley Shuter",
          text: "This place has the sexual energy of a locked filing cabinet.",
        },
        {
          speaker: "Gwen Shuter",
          text: "That is specific.",
        },
        {
          speaker: "Riley Shuter",
          text: "So are crimes.",
        },
      ],
      choices: [
        {
          label: "Listen at David's door",
          nextScene: "davidDoor",
          when: { roleIs: "gwen" },
          effects: {
            suspicion: { davidPaley: 10 },
          },
        },
        {
          label: "Check Gwen and Riley's room",
          nextScene: "roomExplore",
          when: { roleIs: "gwen" },
        },
        {
          label: "Map which doors can see the staircase",
          nextScene: "dinner",
          when: { roleIs: "david" },
          effects: {
            clues: ["timelineContradiction"],
            suspicion: { henrySullivan: 10, bradleyMitchell: 10 },
          },
        },
        {
          label: "Return for dinner",
          nextScene: "dinner",
        },
      ],
    },
    roomExplore: {
      id: "roomExplore",
      title: "Gwen and Riley's Room",
      focus: "Guest Room",
      backgroundImage: imageAssets.guestRoom,
      text:
        "Their room is narrow, overheated, and papered in faded pinecones. Riley has already claimed the bed nearest the window and lined up her recorder, lipstick, and phone like instruments.",
      dialogue: [
        {
          speaker: "Riley Shuter",
          text: "David is lying about something. His hands were shaking before the crash, not after.",
        },
        {
          speaker: "Gwen Shuter",
          text: "You saw that through a blizzard?",
        },
        {
          speaker: "Riley Shuter",
          text: "I notice men when they are pretending to be useful.",
        },
        {
          speaker: "Gwen Shuter",
          text: "That sounds exhausting.",
        },
        {
          speaker: "Riley Shuter",
          text: "It is a vocation.",
        },
      ],
      choices: [
        {
          label: "Believe Riley's read on David",
          nextScene: "cocktailHour",
          when: { roleIs: "gwen" },
          effects: {
            relationships: { trust_riley: 1, trust_david: -1 },
            statuses: { davidPaley: "Suspect" },
            suspicion: { davidPaley: 18 },
          },
        },
        {
          label: "Tell Riley she is projecting",
          nextScene: "cocktailHour",
          effects: {
            relationships: { trust_riley: -1, trust_david: 1 },
            suspicion: { rileyShuter: 8 },
          },
        },
      ],
    },
    davidDoor: {
      id: "davidDoor",
      title: "David's Door",
      focus: "Upstairs Hall",
      backgroundImage: imageAssets.upstairsHall,
      text:
        "Behind David's door, a floorboard creaks and a drawer opens. Gwen hears Candice's name spoken once, low and intimate enough to feel stolen.",
      dialogue: [
        {
          speaker: "David Paley",
          text: "You should have told me she was coming.",
        },
        {
          speaker: "Candice Blanc",
          text: "You should have stopped assuming I owe you advance notice of my life.",
        },
        {
          speaker: "Gwen Shuter",
          text: "Well. That is not nothing.",
        },
      ],
      choices: [
        {
          label: "Knock and confront David",
          nextScene: "dinner",
          effects: {
            statuses: { davidPaley: "Suspect" },
            suspicion: { davidPaley: 22, candiceBlanc: 8 },
            relationships: { trust_david: -1 },
          },
        },
        {
          label: "Keep the secret for now",
          nextScene: "dinner",
          effects: {
            suspicion: { davidPaley: 8, candiceBlanc: 8 },
            relationships: { trust_david: 1 },
          },
        },
      ],
    },
    dinner: {
      id: "dinner",
      title: "Dinner",
      focus: "Dining Room",
      backgroundImage: imageAssets.diningRoom,
      text:
        "Dinner begins with candles, venison, and the illusion that manners can survive confinement. Outside, the storm turns the windows white.",
      dialogue: [
        {
          speaker: "Beverly Sullivan",
          text: "The generator is stable, the road is closed, and no one is leaving tonight. Let us make that sound romantic.",
        },
        {
          speaker: "Henry Sullivan",
          text: "Beverly always did know how to flirt with catastrophe.",
        },
        {
          speaker: "Dana Hart",
          text: "If the service gets any slower, my review will be the only thing leaving this mountain.",
        },
        {
          speaker: "Lauren Mitchell",
          text: "Some of us are capable of enduring a minor inconvenience without monetizing it.",
        },
        {
          speaker: "Dana Hart",
          text: "And some of us dress like a board meeting had a nervous breakdown.",
        },
        {
          speaker: "Riley Shuter",
          text: "Dana, are you always this threatened by women with sentences longer than a caption?",
        },
        {
          speaker: "Matthew Hutchinson",
          text: "This is better than television and worse than company.",
        },
        {
          speaker: "David Paley",
          text: "Gwen, do not drink the house red unless you like headaches.",
          when: { relationshipAtLeast: { trust_david: 1 } },
        },
      ],
      choices: [
        {
          label: "Defend Riley in front of Dana",
          nextScene: "night",
          effects: {
            relationships: { trust_riley: 1 },
            statuses: { danaHart: "Suspect" },
            suspicion: { danaHart: 14, rileyShuter: 6 },
          },
        },
        {
          label: "Warn Dana not to threaten the inn",
          nextScene: "night",
          effects: {
            statuses: { beverlySullivan: "Suspect" },
            suspicion: { beverlySullivan: 18, danaHart: 8 },
          },
        },
        {
          label: "Ask David why he is watching Candice",
          nextScene: "night",
          when: { roleIs: "gwen" },
          effects: {
            statuses: { davidPaley: "Suspect", candiceBlanc: "Suspect" },
            suspicion: { davidPaley: 20, candiceBlanc: 12 },
          },
        },
        {
          label: "Challenge the dinner timeline out loud",
          nextScene: "night",
          when: { roleIs: "david" },
          effects: {
            clues: ["timelineContradiction"],
            statuses: { candiceBlanc: "Suspect", bradleyMitchell: "Suspect" },
            suspicion: { candiceBlanc: 16, bradleyMitchell: 16 },
          },
        },
      ],
    },
    night: {
      id: "night",
      title: "Night",
      focus: "The Inn After Hours",
      backgroundImage: imageAssets.upstairsHall,
      text:
        "After dinner, the inn breaks into private weather. Doors close. Pipes knock. Somewhere downstairs, Dana laughs like she wants the whole building to know she is still winning.",
      dialogue: [
        {
          speaker: "Beverly Sullivan",
          text: "Henry, come upstairs.",
        },
        {
          speaker: "Henry Sullivan",
          text: "Do not make a scene because I stopped wanting to be one of your rooms.",
        },
        {
          speaker: "Bradley Mitchell",
          text: "No, listen, I can get the money. The storm bought me a day.",
        },
        {
          speaker: "Candice Blanc",
          text: "Chapter twelve. Woman enters room. Woman forgets why. Woman considers burning the manuscript and changing her name again.",
        },
        {
          speaker: "Gwen Shuter",
          text: "David's room is unlocked.",
        },
      ],
      choices: [
        {
          label: "Follow Beverly after Henry rejects her",
          nextScene: "beverlyNight",
          effects: {
            statuses: { beverlySullivan: "Suspect" },
            suspicion: { beverlySullivan: 20, henrySullivan: 10 },
          },
        },
        {
          label: "Listen to Bradley's bookie call",
          nextScene: "bradleyNight",
          effects: {
            statuses: { bradleyMitchell: "Suspect" },
            suspicion: { bradleyMitchell: 26 },
          },
        },
        {
          label: "Check on Candice's writing panic",
          nextScene: "candiceNight",
          effects: {
            suspicion: { candiceBlanc: 12 },
          },
        },
        {
          label: "Sneak into David's room",
          nextScene: "davidRoom",
          when: { roleIs: "gwen" },
          effects: {
            suspicion: { davidPaley: 16 },
          },
        },
        {
          label: "Interrogate Bradley before he hangs up",
          nextScene: "bradleyNight",
          when: { roleIs: "david" },
          effects: {
            statuses: { bradleyMitchell: "Suspect" },
            suspicion: { bradleyMitchell: 24 },
          },
        },
      ],
    },
    beverlyNight: {
      id: "beverlyNight",
      title: "Beverly Alone",
      focus: "Upstairs Hall",
      backgroundImage: imageAssets.upstairsHall,
      text:
        "Beverly stands at the landing with one hand on the banister and the other pressed to her throat. Rejection has made her beautiful in a dangerous, polished way.",
      dialogue: [
        {
          speaker: "Beverly Sullivan",
          text: "Do you know the worst part of running an inn, Gwen? Everyone thinks the house belongs to them because they paid to sleep in it.",
        },
        {
          speaker: "Gwen Shuter",
          text: "Does Dana think that too?",
        },
        {
          speaker: "Beverly Sullivan",
          text: "Dana thinks attention is ownership. It is a common disease.",
        },
      ],
      choices: [
        {
          label: "Ask if Beverly wanted Dana gone",
          nextScene: "morning",
          effects: {
            statuses: { beverlySullivan: "Suspect" },
            suspicion: { beverlySullivan: 26 },
          },
        },
        {
          label: "Leave Beverly with her pride",
          nextScene: "morning",
          effects: {
            suspicion: { henrySullivan: 8 },
          },
        },
      ],
    },
    bradleyNight: {
      id: "bradleyNight",
      title: "The Bookie Call",
      focus: "Service Nook",
      backgroundImage: imageAssets.innLobby,
      text:
        "Bradley finds one bar of service near the back stairs and speaks into his phone like the wall itself might collect on him.",
      dialogue: [
        {
          speaker: "Bradley Mitchell",
          text: "I said tomorrow. No, she is here. Yes, Dana. She has the reach to ruin the whole thing.",
        },
        {
          speaker: "Gwen Shuter",
          text: "That did not sound like family business.",
        },
        {
          speaker: "Bradley Mitchell",
          text: "Family business is usually the dirtiest kind.",
        },
      ],
      choices: [
        {
          label: "Threaten to tell Lauren",
          nextScene: "morning",
          effects: {
            suspicion: { bradleyMitchell: 30, laurenMitchell: 10 },
          },
        },
        {
          label: "Let Bradley think you did not hear enough",
          nextScene: "morning",
          effects: {
            suspicion: { bradleyMitchell: 16 },
          },
        },
      ],
    },
    candiceNight: {
      id: "candiceNight",
      title: "Candice's Draft",
      focus: "Writing Room",
      backgroundImage: imageAssets.library,
      text:
        "Candice sits with a notebook open and nothing written but three violent black lines. Her lipstick is perfect. Her hands are not.",
      dialogue: [
        {
          speaker: "Candice Blanc",
          text: "People think writers love secrets. We do not. Secrets are just deadlines with teeth.",
        },
        {
          speaker: "Gwen Shuter",
          text: "Is David one of yours?",
        },
        {
          speaker: "Candice Blanc",
          text: "David is a chapter I keep cutting. Somehow he remains in the book.",
        },
      ],
      choices: [
        {
          label: "Ask if Dana knew Candice's secret",
          nextScene: "morning",
          effects: {
            statuses: { candiceBlanc: "Suspect" },
            suspicion: { candiceBlanc: 26, danaHart: 8 },
          },
        },
        {
          label: "Tell Candice David still watches her",
          nextScene: "morning",
          effects: {
            suspicion: { davidPaley: 14, candiceBlanc: 10 },
          },
        },
      ],
    },
    davidRoom: {
      id: "davidRoom",
      title: "David's Room",
      focus: "Guest Room",
      backgroundImage: imageAssets.guestRoom,
      text:
        "David's room is neat in the way a locked drawer is neat. Gwen slips inside and finds a wet coat, a single packed bag, and a note with Candice's old name folded into a book.",
      dialogue: [
        {
          speaker: "Gwen Shuter",
          text: "You keep your secrets alphabetized, David?",
        },
        {
          speaker: "David Paley",
          text: "Only the ones I expect someone beautiful and reckless to steal.",
        },
        {
          speaker: "Gwen Shuter",
          text: "You left the door open.",
        },
        {
          speaker: "David Paley",
          text: "I wanted to know who would come in.",
        },
      ],
      choices: [
        {
          label: "Accuse David of setting a trap",
          nextScene: "morning",
          effects: {
            statuses: { davidPaley: "Suspect" },
            relationships: { trust_david: -1 },
            suspicion: { davidPaley: 30 },
          },
        },
        {
          label: "Ask David what Candice used to be called",
          nextScene: "morning",
          effects: {
            relationships: { trust_david: 1 },
            suspicion: { candiceBlanc: 18, davidPaley: 8 },
          },
        },
      ],
    },
    morning: {
      id: "morning",
      title: "Morning",
      focus: "Main Staircase",
      backgroundImage: imageAssets.upstairsHall,
      text:
        "Morning arrives blue and airless. The storm still owns the mountain. At the bottom of the main stairs, Dana Hart lies twisted on the runner, one hand clenched around nothing.",
      dialogue: [
        {
          speaker: "Lauren Mitchell",
          text: "Oh God. Is she breathing?",
        },
        {
          speaker: "Henry Sullivan",
          text: "No one touch her.",
        },
        {
          speaker: "Beverly Sullivan",
          text: "This is not happening in my house.",
        },
        {
          speaker: "Riley Shuter",
          text: "It already happened.",
        },
        {
          speaker: "David Paley",
          text: "The road is still closed. Whoever did this is still here.",
        },
        {
          speaker: "Gwen Shuter",
          text: "Then nobody leaves the inn, and nobody gets to be just a guest anymore.",
        },
      ],
      choices: [
        {
          label: "Move closer to Dana",
          nextScene: "danaDeathCinematic",
          effects: {
            deathEvent: "danaHartDeath",
          },
        },
      ],
    },
    danaDeathCinematic: {
      id: "danaDeathCinematic",
      title: "Dana at the Stairs",
      focus: "Death Event",
      backgroundImage: imageAssets.upstairsHall,
      cinematic: true,
      keyFocus: "Dana's body, one hand clenched around nothing",
      text:
        "The inn seems to dim around Dana. The candles gutter, the staircase looms above her like a witness, and every guest becomes a silhouette with something to hide.",
      dialogue: [
        {
          speaker: "Gwen Shuter",
          text: "Nobody touch the stairs. Nobody touch her.",
          when: { roleIs: "gwen" },
        },
        {
          speaker: "David Paley",
          text: "Do not step there. The snowmelt breaks halfway down, then starts again beside her shoulder.",
          when: { roleIs: "david" },
        },
        {
          speaker: "Riley Shuter",
          text: "She was fighting with half the inn last night.",
        },
        {
          speaker: "Henry Sullivan",
          text: "That does not mean half the inn killed her.",
        },
        {
          speaker: "Beverly Sullivan",
          text: "Get her out of the lobby.",
        },
        {
          speaker: "David Paley",
          text: "No. The room stays exactly as it is.",
        },
      ],
      choices: [
        {
          label: "Spot the scuff hidden beneath the melted snow",
          nextScene: "episodeEnd",
          when: { roleIs: "gwen", lacksClues: ["stairScuff"] },
          effects: {
            clues: ["stairScuff"],
            suspicion: { henrySullivan: 10, beverlySullivan: 10 },
          },
        },
        {
          label: "Logically challenge the fall pattern",
          nextScene: "episodeEnd",
          when: { roleIs: "david", hasClues: ["timelineContradiction"] },
          effects: {
            statuses: { bradleyMitchell: "Suspect", candiceBlanc: "Suspect" },
            suspicion: { bradleyMitchell: 18, candiceBlanc: 18 },
          },
        },
        {
          label: "End Episode 1",
          nextScene: "episodeEnd",
        },
      ],
    },
    episodeEnd: {
      id: "episodeEnd",
      title: "Episode 1 Ends",
      focus: "The Inn",
      backgroundImage: imageAssets.snowyInn,
      text:
        "Dana is dead, the storm has not broken, and the inn has turned into a locked room with too many bedrooms. Episode 1 ends before the truth can make itself useful.",
      dialogue: [
        {
          speaker: "Gwen Shuter",
          text: "We start with who hated Dana enough to let the stairs finish the argument.",
        },
        {
          speaker: "David Paley",
          text: "Death changed the house rules. People who were flirting last night are bargaining this morning.",
          when: { deathEventTriggered: ["danaHartDeath"] },
        },
        {
          speaker: "Riley Shuter",
          text: "That list is going to need more paper.",
        },
      ],
      choices: [
        {
          label: "Ask Beverly why she wanted Dana moved",
          nextScene: "episodeEnd",
          when: { dialogueUnlocked: ["danaDeathQuestions"] },
          effects: {
            statuses: { beverlySullivan: "Suspect" },
            suspicion: { beverlySullivan: 16 },
          },
        },
        {
          label: "Ask Henry what he saw on the stairs",
          nextScene: "episodeEnd",
          when: { dialogueUnlocked: ["danaDeathQuestions"] },
          effects: {
            statuses: { henrySullivan: "Suspect" },
            suspicion: { henrySullivan: 16 },
          },
        },
        {
          label: "Restart Episode 1",
          nextScene: "roleSelection",
          effects: { reset: true },
        },
      ],
    },
    ianDeathCinematic: {
      id: "ianDeathCinematic",
      title: "Static on the Radio",
      focus: "Future Death Event",
      backgroundImage: imageAssets.innLobby,
      cinematic: true,
      keyFocus: "A cracked radio beside Ian's hand",
      text:
        "A future episode will find Ian Beeton in the radio room, the storm hissing through the speakers while the inn realizes rescue was never simple.",
      dialogue: [
        {
          speaker: "Gwen Shuter",
          text: "The radio was still warm.",
        },
        {
          speaker: "Riley Shuter",
          text: "Then Ian was not alone when the signal died.",
        },
      ],
      choices: [
        {
          label: "Return to Episode 1 end",
          nextScene: "episodeEnd",
          effects: {
            deathEvent: "ianBeetonDeath",
          },
        },
      ],
    },
    henryDeathCinematic: {
      id: "henryDeathCinematic",
      title: "The Boiler Room",
      focus: "Future Death Event",
      backgroundImage: imageAssets.guestRoom,
      cinematic: true,
      keyFocus: "Henry's signet ring on the boiler-room floor",
      text:
        "A future episode will take Henry Sullivan below the inn, where heat, metal, and old resentment turn the walls into a confession chamber.",
      dialogue: [
        {
          speaker: "Beverly Sullivan",
          text: "Henry was cruel, but he was not careless.",
        },
        {
          speaker: "Gwen Shuter",
          text: "Then someone made the room look like an accident.",
        },
      ],
      choices: [
        {
          label: "Return to Episode 1 end",
          nextScene: "episodeEnd",
          effects: {
            deathEvent: "henrySullivanDeath",
          },
        },
      ],
    },
  },
};

gameData.characters.greysonMitchell = {
  name: "Greyson Mitchell",
  images: {
    alive: characterImagePath("greyson-mitchell"),
    dead: characterImagePath("greyson-mitchell", "dead"),
  },
  status: "Alive",
};

Object.assign(gameData.characters.gwenShuter, {
  firstImpression: "Instinctive, restless, and sharper when cornered.",
});
Object.assign(gameData.characters.davidPaley, {
  firstImpression: "Controlled, observant, and too useful at the crash.",
});
Object.assign(gameData.characters.rileyShuter, {
  firstImpression: "Brilliant, prickly, and professionally allergic to hypocrisy.",
});
Object.assign(gameData.characters.danaHart, {
  firstImpression: "Glamorous, cruelly funny, and aware of her own leverage.",
});
Object.assign(gameData.characters.matthewHutchinson, {
  firstImpression: "Anxious around Dana and eager to leave before the storm closes in.",
});
Object.assign(gameData.characters.henrySullivan, {
  firstImpression: "Charming in public, guilty-looking when Dana enters the room.",
});
Object.assign(gameData.characters.beverlySullivan, {
  firstImpression: "Elegant, humiliated, and trying not to let anyone see the wound.",
});
Object.assign(gameData.characters.candiceBlanc, {
  firstImpression: "A writer studying the room while hiding from her own history.",
});
Object.assign(gameData.characters.ianBeeton, {
  firstImpression: "Late, snow-covered, and too interested in confidential emails.",
});
Object.assign(gameData.characters.laurenMitchell, {
  firstImpression: "Holding the inn together through force of manners.",
});
Object.assign(gameData.characters.jamesMitchell, {
  firstImpression: "Dry, worried, and listening hardest when money is mentioned.",
});
Object.assign(gameData.characters.bradleyMitchell, {
  firstImpression: "Broke charm in a nice sweater, with debt breathing down his neck.",
});
Object.assign(gameData.characters.greysonMitchell, {
  firstImpression: "A child who notices more than the adults remember to hide.",
});

Object.assign(gameData.clues, {
  danaThreat: {
    name: "Dana's Threat",
    description:
      "Dana warned that one review could make or break Mitchell's Inn.",
    image: "",
    associatedCharacters: ["danaHart", "laurenMitchell", "jamesMitchell"],
    suspicionEffects: { laurenMitchell: 10, jamesMitchell: 10, danaHart: 4 },
  },
  bradleyRingNotice: {
    name: "Bradley Noticed the Ring",
    description:
      "Bradley's attention caught on Dana's engagement ring before dinner.",
    image: "",
    associatedCharacters: ["bradleyMitchell", "danaHart"],
    suspicionEffects: { bradleyMitchell: 12 },
  },
  henryStaring: {
    name: "Henry Staring at Dana",
    description:
      "Henry watched Dana too long during cocktail hour, and Beverly noticed.",
    image: "",
    associatedCharacters: ["henrySullivan", "danaHart", "beverlySullivan"],
    suspicionEffects: { henrySullivan: 12, beverlySullivan: 8 },
  },
  beverlyHumiliation: {
    name: "Beverly's Humiliation",
    description:
      "Beverly saw Henry's attention drift to Dana and swallowed the hurt in public.",
    image: "",
    associatedCharacters: ["beverlySullivan", "henrySullivan", "danaHart"],
    suspicionEffects: { beverlySullivan: 14 },
  },
  rileyAmbien: {
    name: "Riley Took Ambien",
    description:
      "Riley took an Ambien before bed, weakening her account of the night.",
    image: clueImagePath("ambien-pills"),
    associatedCharacters: ["rileyShuter"],
    suspicionEffects: { rileyShuter: 8 },
  },
  ianEmails: {
    name: "Ian's Confidential Emails",
    description:
      "Ian checked confidential emails about the inn before the internet died.",
    image: clueImagePath("confidential-emails"),
    associatedCharacters: ["ianBeeton", "laurenMitchell", "jamesMitchell"],
    suspicionEffects: { ianBeeton: 10, laurenMitchell: 8, jamesMitchell: 8 },
  },
  brokenGenerator: {
    name: "Broken Generator",
    description:
      "Lauren and James are worried the generator will fail during the storm.",
    image: assetMap.clues.broken_generator,
    associatedCharacters: ["laurenMitchell", "jamesMitchell", "ianBeeton"],
    suspicionEffects: { laurenMitchell: 6, jamesMitchell: 6 },
  },
  axeInWall: {
    name: "Axe in the Wall",
    description:
      "In the cold open, Greyson glimpses an axe buried in the inn wall.",
    image: "",
    associatedCharacters: ["greysonMitchell"],
    suspicionEffects: {},
  },
  snowmobileCables: {
    name: "Ripped Snowmobile Cables",
    description:
      "The snowmobile's cables are ripped out, cutting off the cleanest escape.",
    image: assetMap.clues.snowmobile_cables,
    associatedCharacters: ["ianBeeton", "bradleyMitchell"],
    suspicionEffects: { ianBeeton: 6, bradleyMitchell: 6 },
  },
  icehouseMorgue: {
    name: "Icehouse Morgue",
    description:
      "The icehouse is being used as a makeshift morgue five days after check-in.",
    image: "",
    associatedCharacters: ["danaHart"],
    suspicionEffects: {},
  },
  danaBrokenHeel: {
    name: "Dana's Broken Heel",
    description:
      "One heel snapped near the landing, but the break looks twisted sideways instead of simply crushed by a fall.",
    image: "",
    associatedCharacters: ["danaHart", "matthewHutchinson"],
    suspicionEffects: { matthewHutchinson: 6, henrySullivan: 4 },
  },
  landingScuffMarks: {
    name: "Landing Scuff Marks",
    description:
      "Dark scuffs near the upstairs landing suggest a struggle or someone bracing hard before Dana went over.",
    image: "",
    associatedCharacters: ["danaHart", "henrySullivan", "beverlySullivan"],
    suspicionEffects: { henrySullivan: 6, beverlySullivan: 6 },
  },
  tornFabric: {
    name: "Torn Fabric",
    description:
      "A small thread of dark fabric caught on a stair nail. Easy to miss, and too clean to belong to the runner.",
    image: "",
    associatedCharacters: ["danaHart", "laurenMitchell", "jamesMitchell"],
    suspicionEffects: { laurenMitchell: 5, jamesMitchell: 5 },
  },
  noOutsideFootprints: {
    name: "No Outside Footprints",
    description:
      "Fresh snow sealed the front entrance. No unknown footprints approach or leave the inn after midnight.",
    image: "",
    associatedCharacters: ["laurenMitchell", "jamesMitchell", "ianBeeton"],
    suspicionEffects: { laurenMitchell: 8, jamesMitchell: 8, ianBeeton: -4 },
  },
  danaPhoneNoSignal: {
    name: "Dana's Dead Phone",
    description:
      "Dana's phone is intact, unsent posts still open, with no signal and a final draft about the inn.",
    image: "",
    associatedCharacters: ["danaHart", "rileyShuter", "laurenMitchell"],
    suspicionEffects: { rileyShuter: 5, laurenMitchell: 5 },
  },
  powerOutage: {
    name: "Generator Failure",
    description:
      "The repaired generator fails after Dana's death, turning every hallway into a blind spot.",
    image: assetMap.clues.broken_generator,
    associatedCharacters: ["laurenMitchell", "jamesMitchell", "bradleyMitchell"],
    suspicionEffects: { laurenMitchell: 6, jamesMitchell: 6, bradleyMitchell: 4 },
  },
  noIntruderFound: {
    name: "No Intruder Found",
    description:
      "The search of rooms, outbuildings, and snowbound exits turns up no outsider.",
    image: "",
    associatedCharacters: ["laurenMitchell", "jamesMitchell", "matthewHutchinson", "beverlySullivan", "henrySullivan"],
    suspicionEffects: {
      laurenMitchell: 6,
      jamesMitchell: 6,
      matthewHutchinson: 6,
      beverlySullivan: 6,
      henrySullivan: 6,
    },
  },
  privateInvestigatorReveal: {
    name: "Ian Is a Private Investigator",
    label: "Personal Secret",
    type: "personalSecret",
    description:
      "Ian admits he was hired by Matthew's mother to investigate Dana before the engagement became permanent.",
    image: "",
    associatedCharacters: ["ianBeeton", "matthewHutchinson", "danaHart"],
    suspicionEffects: { ianBeeton: 18, matthewHutchinson: 12 },
  },
  piContract: {
    name: "PI Contract",
    label: "Document",
    type: "document",
    description:
      "A folded contract names Ian Beeton as a private investigator and lists Dana Hart as the subject.",
    image: "",
    associatedCharacters: ["ianBeeton", "matthewHutchinson"],
    suspicionEffects: { ianBeeton: 14, matthewHutchinson: 10 },
  },
  matthewMotherPayment: {
    name: "Payment from Matthew's Mother",
    label: "Document",
    type: "document",
    description:
      "A transfer note suggests Matthew's mother paid Ian to dig into Dana's past.",
    image: "",
    associatedCharacters: ["matthewHutchinson", "ianBeeton", "danaHart"],
    suspicionEffects: { matthewHutchinson: 16, ianBeeton: 8 },
  },
  charredPageFragment: {
    name: "Charred Page Fragment",
    label: "Hidden Item",
    type: "hiddenItem",
    description:
      "A singed scrap from the library fireplace includes only a date, Dana's initials, and the word sister.",
    image: "",
    associatedCharacters: ["danaHart", "laurenMitchell", "ianBeeton"],
    suspicionEffects: { laurenMitchell: 10, ianBeeton: 6 },
  },
  bradleyLedger: {
    name: "Bradley's Debt Ledger",
    label: "Document",
    type: "document",
    description:
      "A hidden worksheet in Bradley's workspace tracks gambling debt and the resale value of Dana's ring.",
    image: "",
    associatedCharacters: ["bradleyMitchell", "danaHart"],
    suspicionEffects: { bradleyMitchell: 20 },
  },
  candiceManuscriptNotes: {
    name: "Candice's Manuscript Notes",
    label: "Personal Secret",
    type: "personalSecret",
    description:
      "Candice has been outlining the guests as suspects under fake names with unsettling accuracy.",
    image: "",
    associatedCharacters: ["candiceBlanc", "danaHart", "ianBeeton"],
    suspicionEffects: { candiceBlanc: 18 },
  },
  henryTexts: {
    name: "Henry's Texts",
    label: "Personal Secret",
    type: "personalSecret",
    description:
      "Beverly finds messages on Henry's phone proving an affair and a plan to leave the marriage.",
    image: "",
    associatedCharacters: ["henrySullivan", "beverlySullivan"],
    suspicionEffects: { henrySullivan: 10, beverlySullivan: 18 },
  },
  mitchellPastDueLedger: {
    name: "Past-Due Inn Ledger",
    label: "Document",
    type: "document",
    description:
      "Lauren and James are carrying more debt than they admitted, and Dana's review could wreck the inn.",
    image: "",
    associatedCharacters: ["laurenMitchell", "jamesMitchell", "danaHart"],
    suspicionEffects: { laurenMitchell: 12, jamesMitchell: 12 },
  },
  tunnelDraft: {
    name: "Cold Draft in the Tunnel",
    label: "Hidden Route",
    type: "hiddenItem",
    description:
      "The greenhouse tunnel breathes cold air from somewhere beyond the locked entrance.",
    image: "",
    associatedCharacters: ["ianBeeton", "laurenMitchell", "jamesMitchell"],
    suspicionEffects: { ianBeeton: 6, laurenMitchell: 6, jamesMitchell: 6 },
  },
  hiddenLibraryKey: {
    name: "Hidden Library Key",
    label: "Hidden Item",
    type: "hiddenItem",
    description:
      "A spare library key is taped under a side table, placed for someone who knew exactly where to reach.",
    image: "",
    associatedCharacters: ["ianBeeton", "candiceBlanc", "laurenMitchell"],
    suspicionEffects: { ianBeeton: 8, candiceBlanc: 8, laurenMitchell: 8 },
  },
  gwenBeverlyHumiliated: {
    name: "Beverly's Wound",
    label: "Gwen Insight",
    type: "gwenInsight",
    description:
      "Gwen reads Beverly's reaction as humiliation, not ordinary sadness. Henry's attention to Dana landed like a public betrayal.",
    image: "",
    associatedCharacters: ["gwenShuter", "beverlySullivan", "henrySullivan", "danaHart"],
    suspicionEffects: { beverlySullivan: 10, henrySullivan: 4 },
  },
  gwenLaurenPersonalFear: {
    name: "Lauren's Personal Fear",
    label: "Gwen Insight",
    type: "gwenInsight",
    description:
      "Gwen senses Lauren is not only afraid for the inn. Dana's threat seems to touch something private and old.",
    image: "",
    associatedCharacters: ["gwenShuter", "laurenMitchell", "danaHart"],
    suspicionEffects: { laurenMitchell: 12 },
  },
  davidFallPatternMismatch: {
    name: "Fall Pattern Mismatch",
    label: "David Analysis",
    type: "davidAnalysis",
    description:
      "David notes that Dana's position, broken heel, and landing scuffs do not line up cleanly with an accidental tumble.",
    image: "",
    associatedCharacters: ["davidPaley", "danaHart", "matthewHutchinson"],
    suspicionEffects: { matthewHutchinson: 6, henrySullivan: 4, laurenMitchell: 4 },
  },
  davidIanLegalInconsistency: {
    name: "Ian's Legal Inconsistency",
    label: "David Analysis",
    type: "davidAnalysis",
    description:
      "David catches Ian phrasing his arrival like testimony: technically narrow, carefully timed, and too polished for a stranded guest.",
    image: "",
    associatedCharacters: ["davidPaley", "ianBeeton"],
    suspicionEffects: { ianBeeton: 12 },
  },
  rileyDisturbedRoom: {
    name: "Riley's Disturbed Room",
    label: "Missing Person",
    type: "hiddenItem",
    description:
      "Riley's blankets are dragged half off the bed, her suitcase is open, and the chair by the door has been knocked sideways.",
    image: "",
    associatedCharacters: ["rileyShuter", "gwenShuter", "davidPaley"],
    suspicionEffects: { rileyShuter: 8, davidPaley: 4 },
  },
  rileyMissingAmbienSupply: {
    name: "Riley's Missing Ambien",
    label: "Missing Person",
    type: "hiddenItem",
    description:
      "Riley's Ambien bottle is gone from her washbag, leaving only the prescription sleeve behind.",
    image: clueImagePath("ambien-pills"),
    associatedCharacters: ["rileyShuter", "henrySullivan", "beverlySullivan"],
    suspicionEffects: { rileyShuter: 10, henrySullivan: 6, beverlySullivan: 6 },
  },
  rileyFootprints: {
    name: "Footprints Leading Nowhere",
    label: "Trail Evidence",
    type: "hiddenItem",
    description:
      "A line of footprints crosses the snowy grounds, then vanishes where the wind has skinned the drift smooth.",
    image: "",
    associatedCharacters: ["rileyShuter", "laurenMitchell", "jamesMitchell"],
    suspicionEffects: { rileyShuter: 6, laurenMitchell: 6, jamesMitchell: 6 },
  },
  rileyDroppedScarf: {
    name: "Riley's Dropped Scarf",
    label: "Trail Evidence",
    type: "hiddenItem",
    description:
      "Riley's scarf is caught on a frozen shrub outside, knotted like it was pulled free in a hurry.",
    image: "",
    associatedCharacters: ["rileyShuter", "gwenShuter"],
    suspicionEffects: { rileyShuter: 8 },
  },
  rileyUnsentPhoneDraft: {
    name: "Riley's Unsent Draft",
    label: "Document",
    type: "document",
    description:
      "Riley's phone holds an unsent message: If I can reach the ridge, I can get one bar.",
    image: "",
    associatedCharacters: ["rileyShuter", "gwenShuter"],
    suspicionEffects: { rileyShuter: -6, laurenMitchell: 4 },
  },
  tunnelDragMarks: {
    name: "Tunnel Drag Marks",
    label: "Trail Evidence",
    type: "hiddenItem",
    description:
      "Shallow drag marks score the frost by the tunnel entrance, too wide for ordinary footsteps.",
    image: "",
    associatedCharacters: ["rileyShuter", "laurenMitchell", "jamesMitchell"],
    suspicionEffects: { laurenMitchell: 8, jamesMitchell: 8 },
  },
  icehouseScratches: {
    name: "Icehouse Door Scratches",
    label: "Trail Evidence",
    type: "hiddenItem",
    description:
      "Fresh scratches cut through the frost outside the icehouse door, but the latch is still frozen shut.",
    image: "",
    associatedCharacters: ["rileyShuter", "matthewHutchinson", "laurenMitchell"],
    suspicionEffects: { matthewHutchinson: 6, laurenMitchell: 6 },
  },
  gwenBeverlyPainDangerous: {
    name: "Beverly's Dangerous Pain",
    label: "Gwen Insight",
    type: "gwenInsight",
    description:
      "Gwen reads Beverly's heartbreak as something past sadness: quiet, focused, and dangerous.",
    image: "",
    associatedCharacters: ["gwenShuter", "beverlySullivan", "henrySullivan"],
    suspicionEffects: { beverlySullivan: 14 },
  },
  davidHenryAtRisk: {
    name: "Henry at Risk",
    label: "David Analysis",
    type: "davidAnalysis",
    description:
      "David clocks Henry as newly vulnerable: publicly hated, privately guilty, and careless enough to drink what is handed to him.",
    image: "",
    associatedCharacters: ["davidPaley", "henrySullivan", "beverlySullivan"],
    suspicionEffects: { henrySullivan: 4, beverlySullivan: 10 },
  },
  henryResidueGlass: {
    name: "Glass with Residue",
    label: "Case 03 Evidence",
    type: "hiddenItem",
    description:
      "Henry's spilled glass has pale residue clinging to the bottom, sweet under the smell of whiskey.",
    image: assetMap.clues.poisoned_glass,
    associatedCharacters: ["henrySullivan", "beverlySullivan", "rileyShuter"],
    suspicionEffects: { beverlySullivan: 14, rileyShuter: 8 },
  },
  henryAmbienConnection: {
    name: "Missing Ambien Connection",
    label: "Case 03 Evidence",
    type: "document",
    description:
      "The timing of Henry's collapse matches the missing Ambien supply better than any ordinary drink.",
    image: clueImagePath("ambien-pills"),
    associatedCharacters: ["henrySullivan", "rileyShuter", "beverlySullivan"],
    suspicionEffects: { beverlySullivan: 12, rileyShuter: 10 },
  },
  laurenDanaPhoto: {
    name: "Dana and Lauren Photo",
    label: "Shared History",
    type: "document",
    description:
      "A creased photo from years ago shows Dana and Lauren as teenagers in the same institutional hallway, standing too close to be strangers.",
    image: "",
    associatedCharacters: ["danaHart", "laurenMitchell"],
    suspicionEffects: { laurenMitchell: 16, jamesMitchell: 4 },
  },
  fosterCareRecord: {
    name: "Foster Care Record",
    label: "Document",
    type: "document",
    description:
      "An old county placement file links Lauren Mitchell to a foster home under a slightly different surname, on the same intake sheet as Dana Hart.",
    image: "",
    associatedCharacters: ["laurenMitchell", "danaHart"],
    suspicionEffects: { laurenMitchell: 18 },
  },
  danaLeverageDraft: {
    name: "Dana's Leverage Draft",
    label: "Document",
    type: "document",
    description:
      "Dana drafted a private note demanding a conversation with Lauren before she decided what to publish about the inn and the past they shared.",
    image: "",
    associatedCharacters: ["danaHart", "laurenMitchell", "jamesMitchell"],
    suspicionEffects: { laurenMitchell: 16, jamesMitchell: 8 },
  },
  rileyStormIntent: {
    name: "Riley Went for Help",
    label: "Trail Evidence",
    type: "hiddenItem",
    description:
      "Riley's route and wording suggest she left intentionally to find signal and get help off the mountain, not to disappear.",
    image: "",
    associatedCharacters: ["rileyShuter", "gwenShuter", "davidPaley"],
    suspicionEffects: { rileyShuter: -10, laurenMitchell: 6 },
  },
  serviceRoadMap: {
    name: "Service Road Map",
    label: "Trail Evidence",
    type: "document",
    description:
      "A maintenance map marks the ridge switchback Riley would have used to chase one bar of reception in a storm.",
    image: "",
    associatedCharacters: ["rileyShuter", "jamesMitchell", "laurenMitchell"],
    suspicionEffects: { rileyShuter: -6, jamesMitchell: 4, laurenMitchell: 4 },
  },
  laurenDesperation: {
    name: "Lauren's Desperation",
    label: "Personal Secret",
    type: "personalSecret",
    description:
      "Lauren is not only protecting the inn's finances. Her panic sharpens whenever Dana's name brushes the past.",
    image: "",
    associatedCharacters: ["laurenMitchell", "jamesMitchell", "danaHart"],
    suspicionEffects: { laurenMitchell: 18, jamesMitchell: 6 },
  },
  beverlyRecognizedDana: {
    name: "Beverly Saw the Recognition",
    label: "Witness Memory",
    type: "personalSecret",
    description:
      "Beverly remembers a split-second of naked recognition between Dana and Lauren at check-in, the kind that belongs to old history, not fresh introductions.",
    image: "",
    associatedCharacters: ["beverlySullivan", "danaHart", "laurenMitchell"],
    suspicionEffects: { laurenMitchell: 12, beverlySullivan: 4 },
  },
  laurenKeepsakeBox: {
    name: "Lauren's Keepsake Box",
    label: "Hidden Item",
    type: "hiddenItem",
    description:
      "Hidden beneath folded invoices is a small box holding an old foster-home bracelet, a clipped photo edge, and proof Lauren never truly left that history behind.",
    image: "",
    associatedCharacters: ["laurenMitchell", "danaHart", "jamesMitchell"],
    suspicionEffects: { laurenMitchell: 20, jamesMitchell: 6 },
  },
  gwenLaurenOldGrief: {
    name: "Lauren's Old Grief",
    label: "Gwen Insight",
    type: "gwenInsight",
    description:
      "Gwen catches the difference between financial fear and grief. Whatever Lauren is hiding began long before the storm.",
    image: "",
    associatedCharacters: ["gwenShuter", "laurenMitchell", "danaHart"],
    suspicionEffects: { laurenMitchell: 14 },
  },
  davidRecordTampering: {
    name: "Record Tampering",
    label: "David Analysis",
    type: "davidAnalysis",
    description:
      "David notices the foster record was renamed by hand years later, an amateur attempt to separate Lauren Mitchell from the girl Dana once knew.",
    image: "",
    associatedCharacters: ["davidPaley", "laurenMitchell", "danaHart"],
    suspicionEffects: { laurenMitchell: 14 },
  },
});

Object.assign(gameData.clues.burnedLaptop, {
  description:
    "Ian's laptop is found burned in the library fireplace, the drive warped but not entirely destroyed.",
  associatedCharacters: ["ianBeeton", "laurenMitchell", "candiceBlanc"],
  suspicionEffects: { laurenMitchell: 12, candiceBlanc: 8 },
});

Object.assign(gameData.clues.confidentialEmails, {
  description:
    "Partial emails recovered around Ian's investigation suggest Dana had leverage over someone at the inn.",
  associatedCharacters: ["ianBeeton", "danaHart", "laurenMitchell", "matthewHutchinson"],
  suspicionEffects: { ianBeeton: 10, laurenMitchell: 10, matthewHutchinson: 6 },
});

gameData.deduction.murders.danaHartMurder.description =
  "Case 01 - The Death of Dana Hart at the bottom of Mitchell's Inn stairs.";

gameData.scenes = {
  titleScreen: {
    id: "titleScreen",
    title: "AN UNWANTED GUEST",
    focus: "Title Screen",
    backgroundImage: assetMap.backgrounds.cover,
    text:
      "A storm-bound inn. Too many secrets. Too many reasons to stay polite until somebody dies.",
    keyFocus: "Ambient wind hook: premium winter hush with distant creaks",
    customView: "titleScreen",
    ambientSound: "wind",
    version: "v0.1.0",
    dialogue: [],
    choices: [],
  },
  titleSettings: {
    id: "titleSettings",
    title: "Settings",
    focus: "Title Screen",
    backgroundImage: assetMap.backgrounds.cover,
    text:
      "A quiet place for the switches that will matter later. For now, the inn only lets you admire the idea of control.",
    keyFocus: "Settings hooks staged for future options",
    customView: "titleSettings",
    ambientSound: "wind",
    version: "v0.1.0",
    dialogue: [],
    choices: [],
  },
  episodeCaseMenu: {
    id: "episodeCaseMenu",
    title: "Case File Menu",
    focus: "Season Hub",
    backgroundImage: imageAssets.snowyInn,
    text:
      "Choose an episode, review open case files, or revise your theories before returning to Mitchell's Inn.",
    customView: "episodeCaseMenu",
    dialogue: [],
    choices: [
      { label: "Start Episode 1", nextScene: "coldOpen" },
    ],
  },
  coldOpen: {
    id: "coldOpen",
    title: "Five Days Later",
    focus: "Greyson Mitchell",
    backgroundImage: imageAssets.greysonOutline,
    cinematic: true,
    keyFocus: "A child's ball rolling toward the chalk outline",
    text:
      "Greyson Mitchell chases his ball through an inn that has forgotten how to be quiet. Adults whisper behind doors. The storm presses its face to every window.",
    dialogue: [
      { speaker: "Greyson Mitchell", text: "Mom? My ball went downstairs." },
      { speaker: "Case File", text: "A chalk outline blooms at the foot of the staircase." },
      { speaker: "Case File", text: "A glass sits tagged in a plastic bag. A laptop is burned black along the hinge." },
      { speaker: "Case File", text: "An axe juts from the wall. Outside, the snowmobile waits with its cables ripped loose." },
      { speaker: "Case File", text: "The icehouse door opens. Inside, shapes lie beneath white sheets." },
    ],
    choices: [
      {
        label: "Hard cut to five days earlier",
        nextScene: "roleSelection",
        clueUnlocks: ["poisonedGlass", "burnedLaptop", "axeInWall", "snowmobileCables", "icehouseMorgue"],
      },
    ],
  },
  roleSelection: {
    id: "roleSelection",
    title: "Choose Your Lead",
    focus: "Player Role",
    backgroundImage: imageAssets.snowyInn,
    text:
      "Five days earlier, the storm has not yet trapped anyone. Choose the perspective that will shape how the night unfolds.",
    dialogue: [
      { speaker: "Case File", text: "Gwen Shuter follows instinct, emotional tells, and hidden details others step over." },
      { speaker: "Case File", text: "David Paley follows logic, contradictions, and pressure points in an interrogation." },
    ],
    choices: [
      {
        label: "Play as Gwen Shuter",
        nextScene: "arrivalDrive",
        relationshipChanges: { trust_riley: 1 },
        effects: { playerRole: "gwen" },
      },
      {
        label: "Play as David Paley",
        nextScene: "arrivalDrive",
        relationshipChanges: { trust_david: 1 },
        effects: { playerRole: "david" },
      },
    ],
  },
  arrivalDrive: {
    id: "arrivalDrive",
    title: "Gwen and Riley Arrive",
    focus: "Mountain Road",
    backgroundImage: imageAssets.snowyInn,
    text:
      "Gwen drives toward Mitchell's Inn through a white tunnel of snow. Riley scrolls through messages, glowing with the easy confidence of someone whose life appears to be working.",
    dialogue: [
      { speaker: "Riley Shuter", text: "You know, most people celebrate unemployment by updating a resume, not fleeing to a murdery mountain inn." },
      { speaker: "Gwen Shuter", text: "I am not fleeing. I am recalibrating." },
      { speaker: "Riley Shuter", text: "You are thirty-two. That is what people say when the recalibration has a minibar." },
      { speaker: "Gwen Shuter", text: "Congratulations on making journalism sound like a disease." },
      { speaker: "Riley Shuter", text: "It pays now. That makes it a career." },
      { speaker: "Gwen Shuter", text: "Hold on." },
      { speaker: "Case File", text: "The tires lose the road. The car spins, kisses ice, and drops into the ditch." },
      { speaker: "David Paley", text: "Gwen. Look at me. You're safe enough to be angry later." },
      { speaker: "Gwen Shuter", text: "Have we met?" },
      { speaker: "David Paley", text: "Not properly. David Paley. Your door is jammed." },
      { speaker: "Riley Shuter", text: "Oh, good. Handsome roadside rescue. That never gets complicated." },
    ],
    choices: [
      {
        label: "Flirt with David",
        nextScene: "checkIn",
        when: { roleIs: "gwen" },
        relationshipChanges: { trust_david: 1, romance_david: 2 },
        suspicionChanges: { davidPaley: -6 },
      },
      {
        label: "Brush David off",
        nextScene: "checkIn",
        when: { roleIs: "gwen" },
        relationshipChanges: { trust_david: -1 },
        suspicionChanges: { davidPaley: 10 },
      },
      {
        label: "Focus on Riley",
        nextScene: "checkIn",
        relationshipChanges: { trust_riley: 1 },
        suspicionChanges: { davidPaley: 4 },
      },
      {
        label: "Ask why David is heading to the inn",
        nextScene: "checkIn",
        suspicionChanges: { davidPaley: 10 },
        clueUnlocks: ["timelineContradiction"],
      },
    ],
  },
  checkIn: {
    id: "checkIn",
    title: "Check-In",
    focus: "Mitchell's Inn",
    backgroundImage: imageAssets.innLobby,
    text:
      "Mitchell's Inn rises out of the snow with warm windows and expensive old bones. Inside, everyone is either arriving, performing, or pretending not to watch everyone else.",
    dialogue: [
      { speaker: "Lauren Mitchell", text: "Welcome to Mitchell's Inn. I am Lauren. If the storm behaves, so will we." },
      { speaker: "James Mitchell", text: "Historically, neither does." },
      { speaker: "Bradley Mitchell", text: "Greyson, buddy, leave the antique skis alone before your grandmother bills me." },
      { speaker: "Greyson Mitchell", text: "They're not skis. They're spears for snow ghosts." },
      { speaker: "Beverly Sullivan", text: "That child has more imagination than the decorator." },
      { speaker: "Henry Sullivan", text: "Beverly, be kind. It upsets the staff when you become accurate." },
      { speaker: "Matthew Hutchinson", text: "Dana, we can still leave after dinner if the pass clears." },
      { speaker: "Dana Hart", text: "Relax. I haven't decided whether this place is tragic or content." },
      { speaker: "Candice Blanc", text: "Those are usually the same thing." },
    ],
    choices: [
      { label: "Inspect character cards and first impressions", nextScene: "firstImpressions" },
      { label: "Stay near Riley", nextScene: "lobbyWithRiley", relationshipChanges: { trust_riley: 1 }, when: { roleIs: "gwen" } },
      { label: "Ask Lauren about the storm and generator", nextScene: "generatorTalk", clueUnlocks: ["brokenGenerator"], suspicionChanges: { laurenMitchell: 6, jamesMitchell: 6 } },
      { label: "Begin cocktail hour", nextScene: "cocktailHub" },
    ],
  },
  firstImpressions: {
    id: "firstImpressions",
    title: "First Impressions",
    focus: "The Lobby",
    backgroundImage: imageAssets.innLobby,
    text:
      "The room arranges itself into factions: the Mitchells by the desk, the Sullivans by the fire, Dana commanding the center, Candice lingering near the edge, David keeping all exits in view.",
    dialogue: [
      { speaker: "Gwen Shuter", text: "Everyone here looks like they brought a secret as formalwear.", when: { roleIs: "gwen" } },
      { speaker: "David Paley", text: "Mitchells are anxious, Sullivans are brittle, Dana is baiting the room, Candice wants not to be recognized.", when: { roleIs: "david" } },
      { speaker: "Greyson Mitchell", text: "Are you a detective?" },
      { speaker: "Gwen Shuter", text: "No." },
      { speaker: "Greyson Mitchell", text: "That's what detectives say." },
    ],
    choices: [
      { label: "Move into cocktail hour", nextScene: "cocktailHub" },
      { label: "Ask Greyson what he noticed", nextScene: "greysonChat", when: { roleIs: "gwen" } },
      { label: "Compare everyone's arrival order", nextScene: "generatorTalk", when: { roleIs: "david" }, clueUnlocks: ["timelineContradiction"] },
    ],
  },
  greysonChat: {
    id: "greysonChat",
    title: "Greyson's Game",
    focus: "Lobby Corner",
    backgroundImage: imageAssets.innLobby,
    text:
      "Greyson rolls his ball under a bench and studies the adults with the merciless clarity of a child nobody thinks is listening.",
    dialogue: [
      { speaker: "Greyson Mitchell", text: "The shiny lady has a secret ring." },
      { speaker: "Gwen Shuter", text: "Dana?" },
      { speaker: "Greyson Mitchell", text: "She keeps twisting it when Matthew talks." },
    ],
    choices: [
      { label: "Pocket that observation", nextScene: "cocktailHub", clueUnlocks: ["bradleyRingNotice"], suspicionChanges: { bradleyMitchell: 6, danaHart: 4 } },
    ],
  },
  generatorTalk: {
    id: "generatorTalk",
    title: "The Generator",
    focus: "Front Desk",
    backgroundImage: imageAssets.innLobby,
    text:
      "Behind the desk, Lauren and James lower their voices over a maintenance ledger. The word generator keeps appearing like a bad omen.",
    dialogue: [
      { speaker: "Lauren Mitchell", text: "If it fails tonight, we refund everyone and pray they post pretty pictures before they post complaints." },
      { speaker: "James Mitchell", text: "The repair guy said it would hold." },
      { speaker: "Lauren Mitchell", text: "The repair guy also said Bradley had potential." },
      { speaker: "David Paley", text: "You knew the storm was coming and still booked a full house?", when: { roleIs: "david" } },
      { speaker: "Gwen Shuter", text: "Lauren looks like someone trying to hold the walls up with her smile.", when: { roleIs: "gwen" } },
      { speaker: "Gwen Insight", text: "Lauren's fear feels personal, not just professional.", when: { roleIs: "gwen" } },
    ],
    choices: [
      { label: "File the generator problem away", nextScene: "cocktailHub", clueUnlocks: ["brokenGenerator"], suspicionChanges: { laurenMitchell: 8, jamesMitchell: 8 } },
      { label: "Trust Gwen's read on Lauren", nextScene: "cocktailHub", clueUnlocks: ["gwenLaurenPersonalFear"], suspicionChanges: { laurenMitchell: 10 }, when: { roleIs: "gwen" } },
      { label: "Challenge James on the repair timeline", nextScene: "cocktailHub", when: { roleIs: "david" }, suspicionChanges: { jamesMitchell: 14 } },
    ],
  },
  lobbyWithRiley: {
    id: "lobbyWithRiley",
    title: "Riley's Read",
    focus: "The Lobby",
    backgroundImage: imageAssets.innLobby,
    text:
      "Riley watches Dana with the expression she gets before sending an email that ruins someone's weekend.",
    dialogue: [
      { speaker: "Riley Shuter", text: "Dana Hart is here. Influencer, brand parasite, charity scandal in heels." },
      { speaker: "Gwen Shuter", text: "Do you hate her personally or professionally?" },
      { speaker: "Riley Shuter", text: "I am capable of multitasking." },
      { speaker: "Riley Shuter", text: "Also David Paley. I know that name. I hate that I know that name." },
    ],
    choices: [
      { label: "Tell Riley to keep her guard up", nextScene: "cocktailHub", relationshipChanges: { trust_riley: 1 }, suspicionChanges: { danaHart: 8, davidPaley: 6 } },
      { label: "Tell Riley not to start a war", nextScene: "cocktailHub", relationshipChanges: { trust_riley: -1 }, suspicionChanges: { rileyShuter: 6 } },
    ],
  },
  cocktailHub: {
    id: "cocktailHub",
    title: "Cocktail Hour",
    focus: "The Lounge",
    backgroundImage: imageAssets.library,
    text:
      "Cocktail hour turns the lounge amber and predatory. The storm rattles the windows. Every laugh arrives half a second too late.",
    dialogue: [
      { speaker: "Dana Hart", text: "Riley Shuter. Still confusing journalism with stalking?" },
      { speaker: "Riley Shuter", text: "Still confusing followers with friends?" },
      { speaker: "Henry Sullivan", text: "Dana, enough." },
      { speaker: "Beverly Sullivan", text: "Henry." },
      { speaker: "David Paley", text: "Candice?" },
      { speaker: "Candice Blanc", text: "No one calls me that like a warning unless they want something." },
      { speaker: "Bradley Mitchell", text: "Nice ring, Dana. That real?" },
      { speaker: "Dana Hart", text: "Try stealing it and find out." },
    ],
    choices: [
      { label: "Speak with Dana and Riley", nextScene: "danaRileyClash", relationshipChanges: { trust_riley: 1 } },
      { label: "Watch Henry and Beverly", nextScene: "sullivanTension", clueUnlocks: ["henryStaring", "beverlyHumiliation"] },
      { label: "Ask Candice how she knows David", nextScene: "candiceDavid", suspicionChanges: { candiceBlanc: 10, davidPaley: 8 } },
      { label: "Question Bradley about the ring", nextScene: "bradleyRing", clueUnlocks: ["bradleyRingNotice"], suspicionChanges: { bradleyMitchell: 10 } },
      { label: "Move to dinner", nextScene: "dinner" },
    ],
  },
  danaRileyClash: {
    id: "danaRileyClash",
    title: "Riley vs Dana",
    focus: "The Lounge",
    backgroundImage: imageAssets.library,
    text:
      "Dana and Riley circle each other with smiles sharp enough to cut citrus peel.",
    dialogue: [
      { speaker: "Dana Hart", text: "I influence. You accuse. At least my work has lighting." },
      { speaker: "Riley Shuter", text: "Your work has affiliate links and a legal team." },
      { speaker: "Dana Hart", text: "Careful, Riley. People like me can make people like you look jealous." },
      { speaker: "Gwen Shuter", text: "Dana knows exactly where to press.", when: { roleIs: "gwen" } },
      { speaker: "David Paley", text: "Dana redirected twice when Riley mentioned the charity piece.", when: { roleIs: "david" } },
    ],
    choices: [
      { label: "Defend Riley emotionally", nextScene: "cocktailHub", when: { roleIs: "gwen" }, relationshipChanges: { trust_riley: 1 }, suspicionChanges: { danaHart: 12, rileyShuter: 6 } },
      { label: "Ask Dana what the charity piece got wrong", nextScene: "cocktailHub", when: { roleIs: "david" }, suspicionChanges: { danaHart: 16 } },
      { label: "Let them burn each other down", nextScene: "cocktailHub", suspicionChanges: { danaHart: 8, rileyShuter: 8 } },
    ],
  },
  sullivanTension: {
    id: "sullivanTension",
    title: "The Sullivans",
    focus: "The Fire",
    backgroundImage: imageAssets.library,
    text:
      "Henry watches Dana over the rim of his glass. Beverly watches Henry. The triangle forms without anyone moving.",
    dialogue: [
      { speaker: "Beverly Sullivan", text: "Henry, you are staring." },
      { speaker: "Henry Sullivan", text: "I was thinking." },
      { speaker: "Beverly Sullivan", text: "You always call it that when the woman is younger." },
      { speaker: "Dana Hart", text: "Oh, Beverly. I don't take things that are already dead." },
      { speaker: "Gwen Insight", text: "Beverly is not just wounded. She looks humiliated enough to become reckless.", when: { roleIs: "gwen" } },
    ],
    choices: [
      { label: "Comfort Beverly", nextScene: "cocktailHub", when: { roleIs: "gwen" }, effects: { memory: "comforted_beverly_cocktail", characterTrustChanges: { beverlySullivan: 1 } }, clueUnlocks: ["gwenBeverlyHumiliated"], relationshipChanges: { trust_gwen: 1 }, suspicionChanges: { beverlySullivan: 10 } },
      { label: "Challenge Henry's excuse", nextScene: "cocktailHub", when: { roleIs: "david" }, suspicionChanges: { henrySullivan: 18 } },
      { label: "Keep watching", nextScene: "cocktailHub", clueUnlocks: ["henryStaring", "beverlyHumiliation"] },
    ],
  },
  candiceDavid: {
    id: "candiceDavid",
    title: "Old Names",
    focus: "Candice Blanc",
    backgroundImage: imageAssets.library,
    text:
      "Candice goes still when David says her name, the way a performer freezes when the wrong curtain rises.",
    dialogue: [
      { speaker: "Candice Blanc", text: "David Paley. You still arrive like bad news in a good coat." },
      { speaker: "David Paley", text: "You still leave before anyone can ask the second question." },
      { speaker: "Gwen Shuter", text: "There is history there. Not old-love history. Worse.", when: { roleIs: "gwen" } },
      { speaker: "David Paley", text: "Candice is not the name she used when I knew her.", when: { roleIs: "david" } },
    ],
    choices: [
      { label: "Ask what name David knew", nextScene: "cocktailHub", suspicionChanges: { candiceBlanc: 16, davidPaley: 8 } },
      { label: "Let Candice escape", nextScene: "cocktailHub", relationshipChanges: { trust_david: 1 }, suspicionChanges: { candiceBlanc: 8 } },
    ],
  },
  bradleyRing: {
    id: "bradleyRing",
    title: "The Ring",
    focus: "Bradley Mitchell",
    backgroundImage: imageAssets.library,
    text:
      "Bradley tries to make noticing Dana's ring look casual. He fails by being Bradley.",
    dialogue: [
      { speaker: "Bradley Mitchell", text: "Big stone. Big promise. Big target." },
      { speaker: "Dana Hart", text: "Say another word about my hand and you lose yours." },
      { speaker: "Greyson Mitchell", text: "Dad says Bradley owes everybody." },
      { speaker: "Bradley Mitchell", text: "Greyson, buddy, indoor voice." },
    ],
    choices: [
      { label: "Ask Bradley who he owes", nextScene: "cocktailHub", suspicionChanges: { bradleyMitchell: 18 }, characterStatusChanges: { bradleyMitchell: "Suspect" } },
      { label: "Remember Greyson's comment", nextScene: "cocktailHub", clueUnlocks: ["bradleyRingNotice"], suspicionChanges: { bradleyMitchell: 10 } },
    ],
  },
  dinner: {
    id: "dinner",
    title: "Dinner",
    focus: "Dining Room",
    backgroundImage: imageAssets.diningRoom,
    text:
      "Dinner begins with candles, storm warnings, and the kind of politeness that means everyone has already chosen a weapon.",
    dialogue: [
      { speaker: "Dana Hart", text: "One review can make or break a place like this. You know that, Lauren?" },
      { speaker: "Lauren Mitchell", text: "I know guests usually wait for dessert before threatening us." },
      { speaker: "James Mitchell", text: "Lauren." },
      { speaker: "Matthew Hutchinson", text: "Dana, we're leaving." },
      { speaker: "Dana Hart", text: "No, Matthew. You are wanting to leave. I am having wine." },
      { speaker: "Ian Beeton", text: "Sorry. Road's closing behind me. I need shelter and maybe a drink that isn't windshield fluid." },
      { speaker: "Candice Blanc", text: "A late arrival. Excellent. The night was getting underwritten." },
    ],
    choices: [
      { label: "Record Dana's threat", nextScene: "dinnerObserve", clueUnlocks: ["danaThreat"], suspicionChanges: { laurenMitchell: 10, jamesMitchell: 10 } },
      { label: "Ask Matthew why he wants to leave", nextScene: "dinnerObserve", suspicionChanges: { matthewHutchinson: 14, danaHart: 6 } },
      { label: "Question Ian's arrival", nextScene: "ianArrival", suspicionChanges: { ianBeeton: 12 }, when: { roleIs: "david" } },
      { label: "Watch Beverly spiral quietly", nextScene: "dinnerObserve", clueUnlocks: ["beverlyHumiliation"], suspicionChanges: { beverlySullivan: 12 }, when: { roleIs: "gwen" } },
    ],
  },
  ianArrival: {
    id: "ianArrival",
    title: "Ian Beeton Arrives",
    focus: "Dining Room",
    backgroundImage: imageAssets.diningRoom,
    text:
      "Ian smiles like a man who has practiced being harmless. Snow melts from his cuffs onto the dining room rug.",
    dialogue: [
      { speaker: "David Paley", text: "You drove up after the closure warning." },
      { speaker: "Ian Beeton", text: "I drove up before the closure became official." },
      { speaker: "David Paley", text: "That is a lawyer's answer." },
      { speaker: "Ian Beeton", text: "Then bill me." },
    ],
    choices: [
      { label: "Mark Ian as worth watching", nextScene: "dinnerObserve", characterStatusChanges: { ianBeeton: "Suspect" }, suspicionChanges: { ianBeeton: 18 } },
      { label: "Return to the table", nextScene: "dinnerObserve" },
    ],
  },
  dinnerObserve: {
    id: "dinnerObserve",
    title: "Dinner Fractures",
    focus: "Dining Room",
    backgroundImage: imageAssets.diningRoom,
    text:
      "Dana upsets the table by existing exactly as loudly as she wants. The storm worsens. Leaving becomes impossible.",
    dialogue: [
      { speaker: "James Mitchell", text: "The pass is closed. Nobody is going anywhere." },
      { speaker: "Lauren Mitchell", text: "Then we keep everyone calm." },
      { speaker: "Bradley Mitchell", text: "Historically our family is incredible at that." },
      { speaker: "Henry Sullivan", text: "Dana, stop provoking my wife." },
      { speaker: "Dana Hart", text: "Make me." },
      { speaker: "Candice Blanc", text: "I am trying very hard not to enjoy this." },
    ],
    choices: [
      { label: "Move into the night sequence", nextScene: "nightVignettes" },
      { label: "Observe Candice watching everyone", nextScene: "nightVignettes", suspicionChanges: { candiceBlanc: 10 } },
      { label: "Observe Bradley watching the ring", nextScene: "nightVignettes", clueUnlocks: ["bradleyRingNotice"], suspicionChanges: { bradleyMitchell: 10 } },
      { label: "Observe Henry acting guilty", nextScene: "nightVignettes", clueUnlocks: ["henryStaring"], suspicionChanges: { henrySullivan: 10 } },
    ],
  },
  nightVignettes: {
    id: "nightVignettes",
    title: "Night Sequence",
    focus: "After Hours",
    backgroundImage: imageAssets.upstairsHall,
    text:
      "The inn breaks into private scenes. Doors close, voices drop, and the storm makes the world outside feel fictional.",
    dialogue: [
      { speaker: "Matthew Hutchinson", text: "Dana, you cannot threaten people and call it branding." },
      { speaker: "Dana Hart", text: "Watch me." },
      { speaker: "Candice Blanc", text: "I know the deadline moved. I also know panic is not a plot." },
      { speaker: "Beverly Sullivan", text: "Henry, come upstairs." },
      { speaker: "Henry Sullivan", text: "Not tonight." },
      { speaker: "Riley Shuter", text: "Ambien, then oblivion. Wake me for murder or waffles." },
      { speaker: "Ian Beeton", text: "No internet. Perfect. Confidential emails and a dead signal." },
      { speaker: "Bradley Mitchell", text: "I said tomorrow. The storm bought me a day." },
      { speaker: "Lauren Mitchell", text: "James, if Dana posts that review, we lose spring bookings." },
      { speaker: "James Mitchell", text: "Then we convince her not to post." },
    ],
    choices: [
      { label: "Follow Matthew and Dana's argument", nextScene: "matthewDanaNight", suspicionChanges: { matthewHutchinson: 10 } },
      { label: "Check on Riley after the Ambien", nextScene: "rileyNight", clueUnlocks: ["rileyAmbien"], relationshipChanges: { trust_riley: 1 }, when: { roleIs: "gwen" } },
      { label: "Go to David's room", nextScene: "gwenDavidRoom", when: { roleIs: "gwen" } },
      { label: "Invite Gwen in", nextScene: "davidInvite", when: { roleIs: "david" } },
      { label: "Stay alone and review buyer notes", nextScene: "davidNotes", when: { roleIs: "david" } },
      { label: "Listen to Bradley's bookie call", nextScene: "bradleyBookie", suspicionChanges: { bradleyMitchell: 16 } },
      { label: "Check Ian's email problem", nextScene: "ianEmailsNight", clueUnlocks: ["ianEmails"], suspicionChanges: { ianBeeton: 12 } },
    ],
  },
  matthewDanaNight: {
    id: "matthewDanaNight",
    title: "Matthew and Dana",
    focus: "Upstairs Hall",
    backgroundImage: imageAssets.upstairsHall,
    text: "Matthew and Dana argue near the stairwell, close enough to the drop that every gesture looks dangerous.",
    dialogue: [
      { speaker: "Matthew Hutchinson", text: "Give me the ring back if this is just another performance." },
      { speaker: "Dana Hart", text: "I keep gifts. I discard disappointments." },
      { speaker: "Matthew Hutchinson", text: "You are cruel when you are scared." },
    ],
    choices: [
      { label: "Return to the hall", nextScene: "morningDiscovery", suspicionChanges: { matthewHutchinson: 18 } },
    ],
  },
  rileyNight: {
    id: "rileyNight",
    title: "Riley Sleeps",
    focus: "Guest Room",
    backgroundImage: imageAssets.guestRoom,
    text: "Riley's room smells like wintergreen, wet wool, and expensive insomnia.",
    dialogue: [
      { speaker: "Riley Shuter", text: "I took one Ambien. Maybe two halves. Do not let me text Dana." },
      { speaker: "Gwen Shuter", text: "You are done for the night." },
      { speaker: "Riley Shuter", text: "Everybody is done for something." },
    ],
    choices: [
      { label: "Let Riley sleep", nextScene: "morningDiscovery", clueUnlocks: ["rileyAmbien"] },
    ],
  },
  gwenDavidRoom: {
    id: "gwenDavidRoom",
    title: "David's Door",
    focus: "Guest Room",
    backgroundImage: imageAssets.guestRoom,
    text: "Gwen knocks on David's door. The pause before he opens it feels too charged to be innocent.",
    dialogue: [
      { speaker: "David Paley", text: "This is either brave or very bad judgment." },
      { speaker: "Gwen Shuter", text: "I can multitask." },
      { speaker: "David Paley", text: "That was going to be my line." },
    ],
    choices: [
      { label: "Go inside", nextScene: "morningDiscovery", relationshipChanges: { trust_david: 1, romance_david: 2 }, suspicionChanges: { davidPaley: -6 } },
      { label: "Stay in the hallway", nextScene: "morningDiscovery", relationshipChanges: { trust_david: -1 } },
    ],
  },
  davidInvite: {
    id: "davidInvite",
    title: "Invite Gwen In",
    focus: "David's Room",
    backgroundImage: imageAssets.guestRoom,
    text: "David opens the door before Gwen can knock twice. He has been expecting her, which is either flattering or incriminating.",
    dialogue: [
      { speaker: "David Paley", text: "Come in, if you want the less theatrical version of what happened on the road." },
      { speaker: "Gwen Shuter", text: "And if I want the theatrical one?" },
      { speaker: "David Paley", text: "Then I pour whiskey." },
    ],
    choices: [
      { label: "Invite Gwen in", nextScene: "morningDiscovery", relationshipChanges: { trust_gwen: 1, romance_gwen: 2 }, suspicionChanges: { davidPaley: -6 } },
    ],
  },
  davidNotes: {
    id: "davidNotes",
    title: "Buyer Notes",
    focus: "David's Room",
    backgroundImage: imageAssets.guestRoom,
    text: "David stays alone and reviews notes about Mitchell's Inn as a possible buyer. Debt, deferred repairs, staffing gaps. Motive everywhere, dressed as accounting.",
    dialogue: [
      { speaker: "David Paley", text: "An inn this fragile does not need a murder. It needs one bad weekend." },
    ],
    choices: [
      { label: "Mark the finances as pressure", nextScene: "morningDiscovery", clueUnlocks: ["brokenGenerator"], suspicionChanges: { laurenMitchell: 12, jamesMitchell: 12 } },
    ],
  },
  bradleyBookie: {
    id: "bradleyBookie",
    title: "Bookie Call",
    focus: "Service Nook",
    backgroundImage: imageAssets.innLobby,
    text: "Bradley wedges himself into the only corner with a signal and talks like each word costs interest.",
    dialogue: [
      { speaker: "Bradley Mitchell", text: "I can get the money. Dana's here. She has a ring worth more than my car." },
      { speaker: "Gwen Shuter", text: "That is not a joke you want overheard.", when: { roleIs: "gwen" } },
      { speaker: "David Paley", text: "You just connected debt, Dana, and the ring in one sentence.", when: { roleIs: "david" } },
    ],
    choices: [
      { label: "Mark Bradley as a suspect", nextScene: "morningDiscovery", characterStatusChanges: { bradleyMitchell: "Suspect" }, suspicionChanges: { bradleyMitchell: 26 }, clueUnlocks: ["bradleyRingNotice"] },
    ],
  },
  ianEmailsNight: {
    id: "ianEmailsNight",
    title: "Ian's Emails",
    focus: "Business Center",
    backgroundImage: imageAssets.innLobby,
    text: "Ian hunches over a dying connection, trying to pull down a confidential email before the storm eats the internet.",
    dialogue: [
      { speaker: "Ian Beeton", text: "Come on. One attachment. Give me one attachment before we become pioneers." },
      { speaker: "David Paley", text: "Confidential anything at midnight is rarely harmless.", when: { roleIs: "david" } },
      { speaker: "Gwen Shuter", text: "He looks scared of the inbox, not the storm.", when: { roleIs: "gwen" } },
    ],
    choices: [
      { label: "Record Ian's email panic", nextScene: "morningDiscovery", clueUnlocks: ["ianEmails"], suspicionChanges: { ianBeeton: 18 } },
    ],
  },
  morningDiscovery: {
    id: "morningDiscovery",
    title: "Morning Discovery",
    focus: "Main Staircase",
    backgroundImage: imageAssets.upstairsHall,
    cinematic: true,
    keyFocus: "Coffee, porcelain, and Dana Hart at the foot of the stairs",
    text: "Morning is blue and brutally still. Lauren enters the foyer with coffee. She sees Dana's body at the base of the stairs. The tray drops and shatters.",
    dialogue: [
      { speaker: "Lauren Mitchell", text: "No. No, no, no." },
      { speaker: "James Mitchell", text: "Lauren, step back." },
      { speaker: "Riley Shuter", text: "Is she..." },
      { speaker: "Henry Sullivan", text: "No one touch her." },
      { speaker: "Beverly Sullivan", text: "This is not happening in my inn." },
      { speaker: "David Paley", text: "It already happened." },
    ],
    choices: [
      {
        label: "Open Case 01 - The Death of Dana Hart",
        nextScene: "case01Unlocked",
        deathEvent: "danaHartDeath",
        characterStatusChanges: { danaHart: "Dead" },
      },
    ],
  },
  case01Unlocked: {
    id: "case01Unlocked",
    title: "Case 01 Unlocked",
    focus: "The Death of Dana Hart",
    backgroundImage: imageAssets.snowyInn,
    cinematic: true,
    keyFocus: "CASE 01 - The Death of Dana Hart",
    text: "Dana Hart is dead. And no one is leaving Mitchell's Inn.",
    dialogue: [
      { speaker: "Case File", text: "Dana Hart: found dead at the bottom of the main stairs." },
      { speaker: "Case File", text: "Cause, timeline, and killer unknown." },
      { speaker: "Gwen Shuter", text: "Everyone had a reason to hate her by midnight.", when: { roleIs: "gwen" } },
      { speaker: "David Paley", text: "No one leaves until the timeline stops lying.", when: { roleIs: "david" } },
    ],
    choices: [
      {
        label: "Begin Episode 2 - No Accident",
        nextScene: "ep2MorningAfter",
        effects: { currentEpisode: 2, unlockEpisodes: ["episode02"], resetQuestioning: true },
      },
      { label: "Return to Episode Select", nextScene: "episodeCaseMenu", effects: { unlockEpisodes: ["episode02"] } },
      { label: "Restart Episode 1", nextScene: "coldOpen", effects: { reset: true } },
    ],
  },
  ep2MorningAfter: {
    id: "ep2MorningAfter",
    title: "Episode 2 - No Accident",
    focus: "Morning After",
    backgroundImage: imageAssets.upstairsHall,
    text:
      "Dana's body has been covered, but the shape of it remains in the room. Nobody quite looks at the stairs. Nobody quite looks away.",
    dialogue: [
      { speaker: "Lauren Mitchell", text: "There has to be a procedure for this. There is always a procedure." },
      { speaker: "Matthew Hutchinson", text: "A procedure? Dana is dead." },
      { speaker: "Beverly Sullivan", text: "Someone should close the curtains. This room is staring at us." },
      { speaker: "Henry Sullivan", text: "Everyone breathe. Panic will not help." },
      { speaker: "Riley Shuter", text: "Why does my mouth taste like pennies and bad decisions?" },
      { speaker: "David Paley", text: "Because shock is impolite and the Ambien is still winning." },
      { speaker: "Gwen Shuter", text: "Matthew is furious. Beverly is frightened. Henry is pretending those are different things.", when: { roleIs: "gwen" } },
      { speaker: "David Paley", text: "No one moves the body. No one cleans the stairs. Accident is a conclusion, not a starting point.", when: { roleIs: "david" } },
    ],
    choices: [
      {
        label: "Take a first look at the staircase",
        nextScene: "ep2StaircaseFirstLook",
        suspicionChanges: {
          matthewHutchinson: 4,
          beverlySullivan: 4,
          henrySullivan: 4,
          bradleyMitchell: 4,
          laurenMitchell: 4,
          jamesMitchell: 4,
          rileyShuter: 4,
        },
      },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    characterStatusChanges: { danaHart: "Dead" },
  },
  ep2StaircaseFirstLook: {
    id: "ep2StaircaseFirstLook",
    title: "First Look at the Staircase",
    focus: "Main Staircase",
    backgroundImage: imageAssets.upstairsHall,
    text:
      "The staircase is polished oak, old runner, brass rods, and a terrible new geometry: landing, turn, fall.",
    dialogue: [
      { speaker: "David Paley", text: "Broken heel near the landing. Body at the base. That does not automatically tell us direction." },
      { speaker: "Gwen Shuter", text: "The stairs feel too tidy for a woman who supposedly tumbled down them." },
      { speaker: "James Mitchell", text: "Can we please not narrate my foyer like a crime podcast?" },
      { speaker: "Candice Blanc", text: "Technically, the foyer is narrating itself." },
    ],
    choices: [
      {
        label: "Examine Dana's broken heel",
        nextScene: "ep2StaircasePhone",
        clueUnlocks: ["danaBrokenHeel"],
        suspicionChanges: { matthewHutchinson: 8, henrySullivan: 4 },
      },
      {
        label: "Study the scuff marks on the landing",
        nextScene: "ep2StaircasePhone",
        clueUnlocks: ["landingScuffMarks"],
        suspicionChanges: { henrySullivan: 8, beverlySullivan: 8 },
      },
      {
        label: "Look for what everyone is trying not to feel",
        nextScene: "ep2GwenRead",
        requiredPlayerRole: "gwen",
        relationshipChanges: { trust_david: 1 },
      },
      {
        label: "Reconstruct the fall logically",
        nextScene: "ep2DavidRead",
        requiredPlayerRole: "david",
        suspicionChanges: { matthewHutchinson: 5, laurenMitchell: 5 },
      },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep2GwenRead: {
    id: "ep2GwenRead",
    title: "Gwen's Read",
    focus: "Main Staircase",
    backgroundImage: imageAssets.upstairsHall,
    text:
      "Gwen watches faces instead of floorboards. Grief has texture. Guilt has choreography.",
    dialogue: [
      { speaker: "Gwen Shuter", text: "Beverly flinches every time Henry says Dana's name." },
      { speaker: "Gwen Insight", text: "That is not grief. That is humiliation trying to stand upright." },
      { speaker: "David Paley", text: "Useful?" },
      { speaker: "Gwen Shuter", text: "If people were honest, detectives would be unemployed and dinner parties would be mercifully shorter." },
    ],
    choices: [
      {
        label: "Check the stair rail for anything snagged",
        nextScene: "ep2StaircasePhone",
        clueUnlocks: ["tornFabric", "gwenBeverlyHumiliated"],
        suspicionChanges: { beverlySullivan: 5, laurenMitchell: 5, jamesMitchell: 5 },
      },
      {
        label: "Return to the physical evidence",
        nextScene: "ep2StaircasePhone",
        clueUnlocks: ["gwenBeverlyHumiliated"],
        suspicionChanges: { beverlySullivan: 4, henrySullivan: 4 },
      },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: { trust_david: 1 },
    requiredPlayerRole: "gwen",
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep2DavidRead: {
    id: "ep2DavidRead",
    title: "David's Reconstruction",
    focus: "Main Staircase",
    backgroundImage: imageAssets.upstairsHall,
    text:
      "David measures the landing by sight, then the body position, then the amount of story everyone is trying to attach to both.",
    dialogue: [
      { speaker: "David Paley", text: "If she slipped alone, she should have grabbed the rail. If she was pushed, the scuffs make more sense." },
      { speaker: "David Analysis", text: "Dana's fall pattern does not match a clean accidental tumble." },
      { speaker: "Gwen Shuter", text: "You make murder sound like algebra." },
      { speaker: "David Paley", text: "Algebra has fewer people lying in cashmere." },
    ],
    choices: [
      {
        label: "Note the legal problem with calling this an accident",
        nextScene: "ep2StaircasePhone",
        clueUnlocks: ["landingScuffMarks", "davidFallPatternMismatch"],
        suspicionChanges: { laurenMitchell: 6, jamesMitchell: 6 },
      },
      {
        label: "Check whether anyone could have entered from outside",
        nextScene: "ep2GroupArgument",
        suspicionChanges: { ianBeeton: 6 },
      },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: { trust_gwen: 1 },
    requiredPlayerRole: "david",
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep2StaircasePhone: {
    id: "ep2StaircasePhone",
    title: "The Dead Phone",
    focus: "Main Staircase",
    backgroundImage: imageAssets.upstairsHall,
    text:
      "Dana's phone lies under the console table, screen spidered but alive, searching for a signal that never comes.",
    dialogue: [
      { speaker: "Riley Shuter", text: "She was drafting something. Of course she was." },
      { speaker: "Matthew Hutchinson", text: "Don't read it." },
      { speaker: "Candice Blanc", text: "That is the least successful sentence anyone has said today." },
    ],
    choices: [
      {
        label: "Collect Dana's phone",
        nextScene: "ep2GroupArgument",
        clueUnlocks: ["danaPhoneNoSignal"],
        suspicionChanges: { rileyShuter: 6, laurenMitchell: 6 },
      },
      {
        label: "Leave the phone and call everyone together",
        nextScene: "ep2GroupArgument",
        suspicionChanges: { matthewHutchinson: 4 },
      },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep2GroupArgument: {
    id: "ep2GroupArgument",
    title: "Accident or Push",
    focus: "The Foyer",
    backgroundImage: imageAssets.innLobby,
    text:
      "The word accident enters the room like a guest no one invited. Everyone reaches for it anyway.",
    dialogue: [
      { speaker: "Lauren Mitchell", text: "She fell. She was drinking. The stairs are old." },
      { speaker: "Matthew Hutchinson", text: "Do not make her death convenient for your Yelp page." },
      { speaker: "Beverly Sullivan", text: "Matthew, grief does not improve your manners." },
      { speaker: "Henry Sullivan", text: "Nor does panic improve yours." },
      { speaker: "Bradley Mitchell", text: "Can we pick one crisis? I dressed for brunch." },
      { speaker: "Riley Shuter", text: "Dana threatened half this room and humiliated the other half. That is not a fall. That is a guest list." },
      { speaker: "David Paley", text: "We search for signs of an outsider. If there is one, we find them. If there isn't, we stop pretending." },
    ],
    choices: [
      {
        label: "Organize a search of the inn",
        nextScene: "ep2SearchHub",
        suspicionChanges: {
          matthewHutchinson: 6,
          beverlySullivan: 6,
          henrySullivan: 6,
          bradleyMitchell: 6,
          laurenMitchell: 6,
          jamesMitchell: 6,
          rileyShuter: 6,
        },
      },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {
      matthewHutchinson: "Suspect",
      beverlySullivan: "Suspect",
      henrySullivan: "Suspect",
      bradleyMitchell: "Suspect",
      laurenMitchell: "Suspect",
      jamesMitchell: "Suspect",
      rileyShuter: "Suspect",
    },
  },
  ep2SearchHub: {
    id: "ep2SearchHub",
    title: "Search for an Outsider",
    focus: "Mitchell's Inn",
    backgroundImage: imageAssets.snowyInn,
    text:
      "The inn divides into search parties. The storm has erased the world beyond the porch, but the building itself still has places to hide.",
    dialogue: [
      { speaker: "James Mitchell", text: "Library, kitchen, staff quarters, tunnel entrance, snowmobile shed, icehouse. Nobody goes alone." },
      { speaker: "Bradley Mitchell", text: "That is exactly what people say immediately before going alone." },
    ],
    choices: [
      { label: "Search the library", nextScene: "ep2SearchLibrary" },
      { label: "Search the kitchen", nextScene: "ep2SearchKitchen" },
      { label: "Search staff quarters", nextScene: "ep2SearchStaff" },
      { label: "Check the greenhouse tunnel entrance", nextScene: "ep2SearchTunnel" },
      { label: "Check the snowmobile shed", nextScene: "ep2SearchSnowmobile" },
      { label: "Check the icehouse", nextScene: "ep2SearchIcehouse" },
      {
        label: "Reconvene with the search results",
        nextScene: "ep2SearchResults",
        clueUnlocks: ["noIntruderFound"],
      },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep2SearchLibrary: {
    id: "ep2SearchLibrary",
    title: "The Library",
    focus: "Library",
    backgroundImage: imageAssets.library,
    text:
      "The library smells like leather, dust, and somebody's very determined attempt to look educated.",
    dialogue: [
      { speaker: "Candice Blanc", text: "No intruder. Unless the Brontes have organized." },
      { speaker: "Ian Beeton", text: "The windows are iced shut from inside. That's something." },
    ],
    choices: [
      { label: "Return to the search", nextScene: "ep2SearchHub", suspicionChanges: { candiceBlanc: 4, ianBeeton: 4 } },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep2SearchKitchen: {
    id: "ep2SearchKitchen",
    title: "The Kitchen",
    focus: "Kitchen",
    backgroundImage: imageAssets.kitchen,
    text:
      "In the kitchen, knives gleam in obedient rows and the staff radio spits only weather warnings.",
    dialogue: [
      { speaker: "Lauren Mitchell", text: "No one came through here. I would know." },
      { speaker: "Gwen Shuter", text: "That's not comforting in the way you think it is.", when: { roleIs: "gwen" } },
      { speaker: "David Paley", text: "Back door locked from the inside. Chain still on.", when: { roleIs: "david" } },
    ],
    choices: [
      { label: "Return to the search", nextScene: "ep2SearchHub", suspicionChanges: { laurenMitchell: 5, jamesMitchell: 3 } },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep2SearchStaff: {
    id: "ep2SearchStaff",
    title: "Staff Quarters",
    focus: "Back Hall",
    backgroundImage: imageAssets.guestRoom,
    text:
      "The staff quarters are unused, cold, and too neat. If someone hid here, they were considerate enough to leave no personality.",
    dialogue: [
      { speaker: "James Mitchell", text: "We are short-staffed. Off-season." },
      { speaker: "Riley Shuter", text: "Funny how every explanation here is also a financial warning." },
    ],
    choices: [
      { label: "Return to the search", nextScene: "ep2SearchHub", suspicionChanges: { jamesMitchell: 5, rileyShuter: 3 } },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep2SearchTunnel: {
    id: "ep2SearchTunnel",
    title: "Greenhouse Tunnel Entrance",
    focus: "Tunnel Door",
    backgroundImage: assetMap.backgrounds.tunnel,
    text:
      "The old greenhouse tunnel is sealed by drifted snow and a padlock furry with frost.",
    dialogue: [
      { speaker: "Henry Sullivan", text: "Charming. Nothing says luxury retreat like a locked root cellar." },
      { speaker: "Beverly Sullivan", text: "You have slept in worse places, Henry." },
    ],
    choices: [
      { label: "Return to the search", nextScene: "ep2SearchHub", suspicionChanges: { henrySullivan: 4, beverlySullivan: 4 } },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep2SearchSnowmobile: {
    id: "ep2SearchSnowmobile",
    title: "Snowmobile Shed",
    focus: "Snowmobile Shed",
    backgroundImage: imageAssets.snowyInn,
    text:
      "The snowmobile sits under a tarp, not hidden so much as ashamed. Its cables are intact this morning, but the shed door shows no fresh forced entry.",
    dialogue: [
      { speaker: "Bradley Mitchell", text: "If I were escaping, I would pick literally anything with heat." },
      { speaker: "David Paley", text: "No unknown tracks. The snow is doing better documentation than we are." },
    ],
    choices: [
      {
        label: "Record the clean snow around the entrance",
        nextScene: "ep2SearchHub",
        clueUnlocks: ["noOutsideFootprints"],
        suspicionChanges: { ianBeeton: -4, laurenMitchell: 5, jamesMitchell: 5 },
      },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep2SearchIcehouse: {
    id: "ep2SearchIcehouse",
    title: "The Icehouse",
    focus: "Icehouse",
    backgroundImage: imageAssets.icehouse,
    text:
      "The icehouse waits at the edge of the property, colder than the morning and much less sentimental.",
    dialogue: [
      { speaker: "Matthew Hutchinson", text: "You are not putting her in there." },
      { speaker: "Lauren Mitchell", text: "Until the police can reach us, we have to preserve..." },
      { speaker: "Matthew Hutchinson", text: "Do not finish that sentence." },
    ],
    choices: [
      { label: "Return to the search", nextScene: "ep2SearchHub", suspicionChanges: { matthewHutchinson: 8, laurenMitchell: 4 } },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep2SearchResults: {
    id: "ep2SearchResults",
    title: "No Outsider",
    focus: "The Foyer",
    backgroundImage: imageAssets.innLobby,
    text:
      "The search returns nothing: no intruder, no open door, no stranger frozen in a pantry with a convenient murder face.",
    dialogue: [
      { speaker: "Ian Beeton", text: "No footprints. No broken locks. No mystery guest." },
      { speaker: "Candice Blanc", text: "I object to 'mystery guest.' Some of us have standards." },
      { speaker: "David Paley", text: "Then the useful question changes from who got in to who was already here." },
    ],
    choices: [
      {
        label: "Keep pushing before the lights fail",
        nextScene: "ep2PowerOutage",
        clueUnlocks: ["noIntruderFound"],
      },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep2PowerOutage: {
    id: "ep2PowerOutage",
    title: "Power Outage",
    focus: "Darkened Inn",
    backgroundImage: imageAssets.upstairsHall,
    cinematic: true,
    keyFocus: "The generator coughs once, then dies",
    text:
      "The lights blink, flare, and go out. Mitchell's Inn exhales into darkness. Somewhere in the walls, the generator gives up with theatrical timing.",
    dialogue: [
      { speaker: "Lauren Mitchell", text: "James." },
      { speaker: "James Mitchell", text: "I know." },
      { speaker: "Riley Shuter", text: "Great. Murder inn, now with ambiance." },
      { speaker: "Gwen Shuter", text: "Everyone sounds different in the dark.", when: { roleIs: "gwen" } },
      { speaker: "David Paley", text: "No one moves until we have lanterns.", when: { roleIs: "david" } },
    ],
    choices: [
      {
        label: "Light lanterns and choose who to question",
        nextScene: "ep2QuestionHub",
        effects: {
          startQuestioningRound: {
            maxQuestions: 3,
            hubScene: "ep2QuestionHub",
            autoContinueScene: "ep2Reconvene",
          },
        },
        clueUnlocks: ["powerOutage"],
        suspicionChanges: { laurenMitchell: 6, jamesMitchell: 6, bradleyMitchell: 4 },
      },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep2QuestionHub: {
    id: "ep2QuestionHub",
    title: "Private Conversations",
    focus: "Choose Three Suspects",
    backgroundImage: imageAssets.library,
    text:
      "There is only time, patience, and battery light for three private conversations. Choose carefully; everyone is becoming less generous with the truth.",
    dialogue: [
      { speaker: "Case File", text: "Select up to three suspects to question before the group reconvenes." },
    ],
    choices: [
      { label: "Question Matthew about his argument with Dana", nextScene: "ep2QuestionMatthew", when: { questionCountBelow: 3, lacksQuestioned: ["matthewHutchinson"] } },
      { label: "Question Beverly about Henry staring at Dana", nextScene: "ep2QuestionBeverly", when: { questionCountBelow: 3, lacksQuestioned: ["beverlySullivan"] } },
      { label: "Question Henry about his interest in Dana", nextScene: "ep2QuestionHenry", when: { questionCountBelow: 3, lacksQuestioned: ["henrySullivan"] } },
      { label: "Question Bradley about money problems", nextScene: "ep2QuestionBradley", when: { questionCountBelow: 3, lacksQuestioned: ["bradleyMitchell"] } },
      { label: "Question Lauren and James about Dana's threat", nextScene: "ep2QuestionMitchells", when: { questionCountBelow: 3, lacksQuestioned: ["laurenMitchell"] } },
      { label: "Question Riley about the dinner fight", nextScene: "ep2QuestionRiley", when: { questionCountBelow: 3, lacksQuestioned: ["rileyShuter"] } },
      { label: "Question Candice about her fascination", nextScene: "ep2QuestionCandice", when: { questionCountBelow: 3, lacksQuestioned: ["candiceBlanc"] } },
      { label: "Question Ian about his late arrival", nextScene: "ep2QuestionIan", when: { questionCountBelow: 3, lacksQuestioned: ["ianBeeton"] } },
      { label: "Reconvene with the group", nextScene: "ep2Reconvene", when: { questionCountAtLeast: 3 } },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep2QuestionMatthew: {
    id: "ep2QuestionMatthew",
    title: "Matthew's Grief",
    focus: "Library Alcove",
    backgroundImage: imageAssets.library,
    text: "Matthew looks less like a widower than a man still mid-argument with someone who can no longer answer.",
    dialogue: [
      { speaker: "Matthew Hutchinson", text: "Yes, we fought. Couples fight. It does not mean one pushes the other down a staircase." },
      { speaker: "Matthew Hutchinson", text: "I am not proud of how I sounded. But I loved her more than I hated her.", when: { trustAtLeast: { matthewHutchinson: 2 } } },
      { speaker: "Matthew Hutchinson", text: "You already decided I am the convenient monster. Enjoy your shortcut.", when: { trustBelow: { matthewHutchinson: -2 } } },
      { speaker: "Matthew Hutchinson", text: "Her heel was already cracked when I left her. She kept saying the runner was trying to kill her shoes.", when: { hasClues: ["danaBrokenHeel"] } },
      { speaker: "Gwen Shuter", text: "You said she was cruel when she was scared.", when: { roleIs: "gwen" } },
      { speaker: "David Paley", text: "You wanted to leave before the storm closed the road. Why?", when: { roleIs: "david" } },
      { speaker: "Matthew Hutchinson", text: "Because Dana liked audiences, and this room was full of them." },
    ],
    choices: [
      { label: "Return to the question list", nextScene: "ep2QuestionHub", effects: { questionSuspect: "matthewHutchinson", memory: "questioned_matthew_about_dana", characterTrustChanges: { matthewHutchinson: -1 } }, suspicionChanges: { matthewHutchinson: 12 } },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: { matthewHutchinson: "Suspect" },
  },
  ep2QuestionBeverly: {
    id: "ep2QuestionBeverly",
    title: "Beverly's Humiliation",
    focus: "Parlor",
    backgroundImage: imageAssets.library,
    text: "Beverly sits with perfect posture and a glass she has not touched.",
    dialogue: [
      { speaker: "Beverly Sullivan", text: "Henry humiliates me because he mistakes restraint for permission." },
      { speaker: "Beverly Sullivan", text: "You were kind to me before everyone decided kindness was evidence.", when: { trustAtLeast: { beverlySullivan: 2 } } },
      { speaker: "Beverly Sullivan", text: "If you have come to pry, do it with better posture.", when: { trustBelow: { beverlySullivan: -2 } } },
      { speaker: "Gwen Shuter", text: "Dana saw that.", when: { roleIs: "gwen" } },
      { speaker: "Beverly Sullivan", text: "Dana saw everything and respected nothing." },
      { speaker: "Beverly Sullivan", text: "If you found scuffs upstairs, ask Henry why he kept wandering the hall after everyone else had sense enough to sleep.", when: { hasClues: ["landingScuffMarks"] } },
      { speaker: "David Paley", text: "Were you near the stairs after midnight?", when: { roleIs: "david" } },
      { speaker: "Beverly Sullivan", text: "I was near my dignity. It was harder to locate." },
    ],
    choices: [
      { label: "Return to the question list", nextScene: "ep2QuestionHub", effects: { questionSuspect: "beverlySullivan", memory: "questioned_beverly_about_henry", characterTrustChanges: { beverlySullivan: -1 } }, suspicionChanges: { beverlySullivan: 14 } },
    ],
    clueUnlocks: ["beverlyHumiliation"],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: { beverlySullivan: "Suspect" },
  },
  ep2QuestionHenry: {
    id: "ep2QuestionHenry",
    title: "Henry's Composure",
    focus: "Dining Room",
    backgroundImage: imageAssets.diningRoom,
    text: "Henry adjusts his cufflinks as though the right angle might make him innocent.",
    dialogue: [
      { speaker: "Henry Sullivan", text: "I admired Dana. That is not a crime." },
      { speaker: "David Paley", text: "Depends how badly you wanted to keep admiring her privately.", when: { roleIs: "david" } },
      { speaker: "Gwen Shuter", text: "You keep looking at Beverly when you answer.", when: { roleIs: "gwen" } },
      { speaker: "Henry Sullivan", text: "A torn thread? Half the guests are wearing dark wool. That is evidence only if you already know the coat.", when: { hasClues: ["tornFabric"] } },
      { speaker: "Henry Sullivan", text: "Marriage teaches a man where the weather is coming from." },
    ],
    choices: [
      { label: "Return to the question list", nextScene: "ep2QuestionHub", effects: { questionSuspect: "henrySullivan" }, suspicionChanges: { henrySullivan: 14 } },
    ],
    clueUnlocks: ["henryStaring"],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: { henrySullivan: "Suspect" },
  },
  ep2QuestionBradley: {
    id: "ep2QuestionBradley",
    title: "Bradley's Debt",
    focus: "Service Nook",
    backgroundImage: imageAssets.innLobby,
    text: "Bradley has the jittery charm of a man hoping nobody notices the fire under his chair.",
    dialogue: [
      { speaker: "Bradley Mitchell", text: "Everyone has money problems. Mine just have better posture." },
      { speaker: "Gwen Shuter", text: "Dana's ring caught your eye.", when: { roleIs: "gwen" } },
      { speaker: "David Paley", text: "You mentioned Dana's ring to your bookie.", when: { roleIs: "david" } },
      { speaker: "Bradley Mitchell", text: "Yes, I noticed the ring. I also noticed the exits were snowed shut, which makes theft an aggressively stupid retirement plan.", when: { hasClues: ["noOutsideFootprints"] } },
      { speaker: "Bradley Mitchell", text: "I mentioned a theoretical ring to a deeply unreasonable sports enthusiast." },
    ],
    choices: [
      { label: "Return to the question list", nextScene: "ep2QuestionHub", effects: { questionSuspect: "bradleyMitchell", memory: "accused_bradley_over_debt", characterTrustChanges: { bradleyMitchell: -1 } }, clueUnlocks: ["bradleyRingNotice"], suspicionChanges: { bradleyMitchell: 16 } },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: { bradleyMitchell: "Suspect" },
  },
  ep2QuestionMitchells: {
    id: "ep2QuestionMitchells",
    title: "Lauren and James",
    focus: "Front Desk",
    backgroundImage: imageAssets.innLobby,
    text: "Lauren and James stand behind the desk as if it is a witness box.",
    dialogue: [
      { speaker: "Lauren Mitchell", text: "Dana threatened the inn. She did not threaten us personally." },
      { speaker: "James Mitchell", text: "That is a distinction with no money in it." },
      { speaker: "David Paley", text: "You both had motive to keep her quiet.", when: { roleIs: "david" } },
      { speaker: "Gwen Shuter", text: "Lauren, you look less scared of scandal than recognition.", when: { roleIs: "gwen" } },
      { speaker: "Lauren Mitchell", text: "That phone draft was cruel, not fatal. People threaten bad reviews every winter. Usually the plumbing is the only casualty.", when: { hasClues: ["danaPhoneNoSignal"] } },
      { speaker: "Lauren Mitchell", text: "You do not know me well enough to say that." },
    ],
    choices: [
      { label: "Return to the question list", nextScene: "ep2QuestionHub", effects: { questionSuspect: "laurenMitchell" }, clueUnlocks: ["danaThreat"], suspicionChanges: { laurenMitchell: 12, jamesMitchell: 10 } },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: { laurenMitchell: "Suspect", jamesMitchell: "Suspect" },
  },
  ep2QuestionRiley: {
    id: "ep2QuestionRiley",
    title: "Riley's Missing Hours",
    focus: "Guest Room",
    backgroundImage: imageAssets.guestRoom,
    text: "Riley sits wrapped in a blanket, furious at her own blurred memory.",
    dialogue: [
      { speaker: "Riley Shuter", text: "I took Ambien. I remember Dana at dinner, then my room, then Lauren screaming." },
      { speaker: "Gwen Shuter", text: "You would tell me if there was anything else.", when: { roleIs: "gwen" } },
      { speaker: "Riley Shuter", text: "I would tell you if I knew." },
      { speaker: "David Paley", text: "Your medication makes you useful to someone else.", when: { roleIs: "david" } },
      { speaker: "Riley Shuter", text: "If Dana's phone was still trying to post, she was awake later than I was. That is either helpful or humiliating.", when: { hasClues: ["danaPhoneNoSignal"] } },
      { speaker: "Riley Shuter", text: "That is the least comforting correct thing I have heard today." },
    ],
    choices: [
      { label: "Return to the question list", nextScene: "ep2QuestionHub", effects: { questionSuspect: "rileyShuter", memory: "protected_riley_ambien_truth", characterTrustChanges: { rileyShuter: 1 } }, clueUnlocks: ["rileyAmbien"], suspicionChanges: { rileyShuter: 12 }, relationshipChanges: { trust_riley: 1 } },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: { rileyShuter: "Suspect" },
  },
  ep2QuestionCandice: {
    id: "ep2QuestionCandice",
    title: "Candice Takes Notes",
    focus: "Library",
    backgroundImage: imageAssets.library,
    text: "Candice has a notebook open. The page is mostly blank except for three names and one underlined phrase: no accident.",
    dialogue: [
      { speaker: "Candice Blanc", text: "Before you ask, writers observe. It is not illegal, merely irritating." },
      { speaker: "Gwen Shuter", text: "You seem excited.", when: { roleIs: "gwen" } },
      { speaker: "Candice Blanc", text: "I am professionally horrified." },
      { speaker: "David Paley", text: "You knew enough to write no accident before we said it.", when: { roleIs: "david" } },
      { speaker: "Candice Blanc", text: "No intruder means the cast list is also the suspect list. Efficient, if devastating for morale.", when: { hasClues: ["noIntruderFound"] } },
      { speaker: "Candice Blanc", text: "Please. The stairs had better plotting than that." },
    ],
    choices: [
      { label: "Return to the question list", nextScene: "ep2QuestionHub", effects: { questionSuspect: "candiceBlanc" }, suspicionChanges: { candiceBlanc: 14 } },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: { candiceBlanc: "Suspect" },
  },
  ep2QuestionIan: {
    id: "ep2QuestionIan",
    title: "Ian's Arrival",
    focus: "Business Center",
    backgroundImage: imageAssets.innLobby,
    text: "Ian's politeness has worn thin at the edges. Under it, something official is trying not to show.",
    dialogue: [
      { speaker: "Ian Beeton", text: "I arrived late because the road was closing and I am fond of not dying in a sedan." },
      { speaker: "David Paley", text: "You also had confidential emails at midnight.", when: { roleIs: "david" } },
      { speaker: "David Analysis", text: "Ian's answer is lawyerly: technically responsive, carefully incomplete.", when: { roleIs: "david" } },
      { speaker: "Ian Beeton", text: "Everyone's emails are confidential if they have taste." },
      { speaker: "Gwen Shuter", text: "You're not afraid of being trapped. You're afraid of being searched.", when: { roleIs: "gwen" } },
      { speaker: "Ian Beeton", text: "The clean snow helps me, actually. I did not sneak in after Dana died. I was already trapped with the rest of you.", when: { hasClues: ["noOutsideFootprints"] } },
    ],
    choices: [
      { label: "Return to the question list", nextScene: "ep2QuestionHub", effects: { questionSuspect: "ianBeeton" }, clueUnlocks: ["ianEmails"], suspicionChanges: { ianBeeton: 14 } },
      { label: "Press Ian's legal inconsistency", nextScene: "ep2QuestionHub", effects: { questionSuspect: "ianBeeton" }, clueUnlocks: ["ianEmails", "davidIanLegalInconsistency"], suspicionChanges: { ianBeeton: 20 }, when: { roleIs: "david" } },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: { ianBeeton: "Suspect" },
  },
  ep2Reconvene: {
    id: "ep2Reconvene",
    title: "No One Came In",
    focus: "The Foyer",
    backgroundImage: imageAssets.innLobby,
    text:
      "Lanterns gather the guests into a circle of gold light. Beyond it, Mitchell's Inn is all shadow and listening wood.",
    dialogue: [
      { speaker: "David Paley", text: "No outside footprints. No forced entry. No working road. No missing stranger." },
      { speaker: "James Mitchell", text: "So what are you saying?" },
      { speaker: "David Paley", text: "No one came in. No one left." },
      { speaker: "Gwen Shuter", text: "Then whoever killed Dana is still here." },
      { speaker: "Riley Shuter", text: "I preferred waffles." },
    ],
    choices: [
      {
        label: "Confirm Case 01 as murder",
        nextScene: "ep2Case01MurderConfirmed",
        effects: {
          caseStatusChanges: { case01DanaHart: "Murder confirmed" },
          unlockEpisodes: ["episode02", "episode03"],
        },
        suspicionChanges: {
          matthewHutchinson: 10,
          beverlySullivan: 10,
          henrySullivan: 10,
          bradleyMitchell: 10,
          laurenMitchell: 10,
          jamesMitchell: 10,
          rileyShuter: 10,
          candiceBlanc: 6,
          ianBeeton: 6,
        },
      },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: ["noIntruderFound"],
    characterStatusChanges: {},
  },
  ep2Case01MurderConfirmed: {
    id: "ep2Case01MurderConfirmed",
    title: "Case 01 - Murder Confirmed",
    focus: "The Death of Dana Hart",
    backgroundImage: imageAssets.upstairsHall,
    cinematic: true,
    keyFocus: "CASE 01 UPDATED - Murder confirmed",
    text:
      "Dana Hart did not simply fall. The inn has no outsider, no exit, and too many people with reasons to prefer her silent.",
    dialogue: [
      { speaker: "Case File", text: "Case 01 status updated: Murder confirmed." },
      { speaker: "Case File", text: "Deduction board unlocked for Dana Hart. Submit or revise your theory when ready." },
      { speaker: "Gwen Shuter", text: "The room changed when we said murder. Like everyone heard their own name.", when: { roleIs: "gwen" } },
      { speaker: "David Paley", text: "Now we stop asking whether it happened and start asking who benefited.", when: { roleIs: "david" } },
    ],
    choices: [
      { label: "Open Episode Select and Case Files", nextScene: "episodeCaseMenu" },
      { label: "Replay Episode 2", nextScene: "ep2MorningAfter", effects: { currentEpisode: 2, resetQuestioning: true } },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep3LockedIn: {
    id: "ep3LockedIn",
    title: "Episode 3 - The Body in the Library",
    focus: "Locked In",
    backgroundImage: imageAssets.innLobby,
    text:
      "The power is still out. The storm has become less like weather and more like a verdict. Nobody trusts the dark, or the person standing next to them in it.",
    dialogue: [
      { speaker: "Matthew Hutchinson", text: "Dana is dead, and all of you are still arranging yourselves like this is a parlor game." },
      { speaker: "Beverly Sullivan", text: "Some of us arrange ourselves because collapse is unbecoming." },
      { speaker: "Henry Sullivan", text: "Beverly." },
      { speaker: "Riley Shuter", text: "Oh good. The marital weather system is back." },
      { speaker: "David Paley", text: "The inn is closed, the phones are dead, and the generator is unreliable. We expand the search." },
      { speaker: "Gwen Shuter", text: "Matthew is one shove away from becoming everyone's easiest answer.", when: { roleIs: "gwen" } },
      { speaker: "David Paley", text: "Volatility is not proof. But it does shorten timelines.", when: { roleIs: "david" } },
    ],
    choices: [
      {
        label: "Search deeper areas of the inn",
        nextScene: "ep3InvestigationHub",
        effects: { currentEpisode: 3 },
        suspicionChanges: {
          matthewHutchinson: 10,
          beverlySullivan: 6,
          henrySullivan: 6,
          bradleyMitchell: 6,
          candiceBlanc: 6,
          ianBeeton: 8,
          laurenMitchell: 6,
          jamesMitchell: 6,
        },
      },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep3InvestigationHub: {
    id: "ep3InvestigationHub",
    title: "Investigation Expands",
    focus: "Choose a Search Area",
    backgroundImage: imageAssets.innLobby,
    text:
      "The search moves beyond obvious rooms and into the inn's private machinery: books, staff storage, drafts, desks, and the little places where people hide bad habits.",
    dialogue: [
      { speaker: "James Mitchell", text: "If you break anything, it was probably already broken." },
      { speaker: "Candice Blanc", text: "A reassuring slogan for both the inn and the guest list." },
    ],
    choices: [
      { label: "Search the library", nextScene: "ep3LibrarySearch" },
      { label: "Search staff quarters", nextScene: "ep3StaffQuarters" },
      { label: "Check the tunnel entrance", nextScene: "ep3TunnelEntrance" },
      { label: "Search Bradley's workspace", nextScene: "ep3BradleyWorkspace" },
      { label: "Search Candice's room", nextScene: "ep3CandiceRoom" },
      { label: "Call everyone together", nextScene: "ep3IanReveal" },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep3LibrarySearch: {
    id: "ep3LibrarySearch",
    title: "Library Search",
    focus: "Library",
    backgroundImage: imageAssets.library,
    text:
      "The library is colder than the rest of the inn, all leather spines and ash-dark corners. Someone has been using it after midnight.",
    dialogue: [
      { speaker: "David Paley", text: "A fireplace is a terrible shredder. People use it anyway because fire feels final." },
      { speaker: "Gwen Shuter", text: "Something was moved under that side table.", when: { roleIs: "gwen" } },
      { speaker: "David Paley", text: "Fresh ash, no heat. Whatever burned here was earlier than the outage.", when: { roleIs: "david" } },
    ],
    choices: [
      {
        label: "Check beneath the side table",
        nextScene: "ep3InvestigationHub",
        clueUnlocks: ["hiddenLibraryKey"],
        suspicionChanges: { candiceBlanc: 8, ianBeeton: 8, laurenMitchell: 8 },
      },
      {
        label: "Inspect the fireplace ash",
        nextScene: "ep3InvestigationHub",
        clueUnlocks: ["charredPageFragment"],
        suspicionChanges: { ianBeeton: 6, laurenMitchell: 10 },
      },
      { label: "Return to the search", nextScene: "ep3InvestigationHub" },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep3StaffQuarters: {
    id: "ep3StaffQuarters",
    title: "Staff Quarters",
    focus: "Back Hall",
    backgroundImage: imageAssets.guestRoom,
    text:
      "The staff quarters are cramped, stripped, and colder than hospitality brochures admit. A cabinet has been forced and badly re-latched.",
    dialogue: [
      { speaker: "Lauren Mitchell", text: "We do not keep anything important back here." },
      { speaker: "Riley Shuter", text: "That is what people say when the important thing has already been moved." },
    ],
    choices: [
      {
        label: "Open the forced cabinet",
        nextScene: "ep3InvestigationHub",
        clueUnlocks: ["piContract"],
        suspicionChanges: { ianBeeton: 14, matthewHutchinson: 8 },
      },
      { label: "Leave it and keep moving", nextScene: "ep3InvestigationHub", suspicionChanges: { laurenMitchell: 4 } },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep3TunnelEntrance: {
    id: "ep3TunnelEntrance",
    title: "Greenhouse Tunnel",
    focus: "Tunnel Entrance",
    backgroundImage: assetMap.backgrounds.tunnel,
    text:
      "The greenhouse tunnel door is still locked, but cold air threads through the frame like the building is breathing through its teeth.",
    dialogue: [
      { speaker: "Henry Sullivan", text: "If there is a secret tunnel, I resent the inn for becoming on-theme." },
      { speaker: "Gwen Shuter", text: "The draft feels fresh.", when: { roleIs: "gwen" } },
      { speaker: "David Paley", text: "A sealed door with airflow is not sealed.", when: { roleIs: "david" } },
    ],
    choices: [
      {
        label: "Mark the draft as a possible hidden route",
        nextScene: "ep3InvestigationHub",
        clueUnlocks: ["tunnelDraft"],
        suspicionChanges: { ianBeeton: 6, laurenMitchell: 6, jamesMitchell: 6 },
      },
      { label: "Return to the search", nextScene: "ep3InvestigationHub" },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep3BradleyWorkspace: {
    id: "ep3BradleyWorkspace",
    title: "Bradley's Workspace",
    focus: "Service Office",
    backgroundImage: imageAssets.innLobby,
    text:
      "Bradley's workspace is a tragic little kingdom of receipts, snack wrappers, and math done by a man bargaining with consequences.",
    dialogue: [
      { speaker: "Bradley Mitchell", text: "This is private." },
      { speaker: "Riley Shuter", text: "So was Dana's pulse." },
      { speaker: "Bradley Mitchell", text: "You are all really leaning into moral clarity for people trapped in a murder inn." },
    ],
    choices: [
      {
        label: "Read the hidden debt ledger",
        nextScene: "ep3InvestigationHub",
        clueUnlocks: ["bradleyLedger"],
        suspicionChanges: { bradleyMitchell: 20 },
      },
      { label: "Back off before Bradley explodes", nextScene: "ep3InvestigationHub", relationshipChanges: { trust_riley: -1 }, suspicionChanges: { bradleyMitchell: -2 } },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: { bradleyMitchell: "Suspect" },
  },
  ep3CandiceRoom: {
    id: "ep3CandiceRoom",
    title: "Candice's Room",
    focus: "Guest Room",
    backgroundImage: imageAssets.guestRoom,
    text:
      "Candice's room is immaculate except for the desk, where the current disaster has been rearranged into chapters.",
    dialogue: [
      { speaker: "Candice Blanc", text: "Those are notes. Writers take notes." },
      { speaker: "Gwen Shuter", text: "You gave us fake names.", when: { roleIs: "gwen" } },
      { speaker: "David Paley", text: "You titled a page The Second Body.", when: { roleIs: "david" } },
      { speaker: "Candice Blanc", text: "A working title is not a confession. Usually." },
    ],
    choices: [
      {
        label: "Photograph Candice's manuscript notes",
        nextScene: "ep3InvestigationHub",
        clueUnlocks: ["candiceManuscriptNotes"],
        suspicionChanges: { candiceBlanc: 18 },
      },
      { label: "Let Candice keep her pages", nextScene: "ep3InvestigationHub", relationshipChanges: { trust_david: 1 }, suspicionChanges: { candiceBlanc: 6 } },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: { candiceBlanc: "Suspect" },
  },
  ep3IanReveal: {
    id: "ep3IanReveal",
    title: "Ian's Confession",
    focus: "The Foyer",
    backgroundImage: imageAssets.innLobby,
    text:
      "Ian lets the silence stretch until everyone starts filling it with accusation. Then he raises both hands, as if surrendering to a room instead of a person.",
    dialogue: [
      { speaker: "Ian Beeton", text: "Fine. I am a private investigator." },
      { speaker: "Matthew Hutchinson", text: "What?" },
      { speaker: "Ian Beeton", text: "Your mother hired me. She disliked Dana's influence, her history, and apparently her taste in future sons-in-law." },
      { speaker: "Matthew Hutchinson", text: "I did not know. Whatever else I am, I did not put Ian on her.", when: { trustAtLeast: { matthewHutchinson: 1 } } },
      { speaker: "Matthew Hutchinson", text: "Believe what you like. You have been doing that efficiently.", when: { trustBelow: { matthewHutchinson: -1 } } },
      { speaker: "Matthew Hutchinson", text: "My mother hired you to investigate the woman I was going to marry?" },
      { speaker: "Candice Blanc", text: "That is awful. Also structurally impeccable." },
      { speaker: "David Paley", text: "What did you find?" },
      { speaker: "Ian Beeton", text: "Enough to make Dana nervous. Not enough to die for. I thought." },
    ],
    choices: [
      {
        label: "Demand Ian hand over the contract",
        nextScene: "ep3RelationshipFractures",
        clueUnlocks: ["privateInvestigatorReveal", "piContract", "matthewMotherPayment"],
        suspicionChanges: { ianBeeton: 18, matthewHutchinson: 18 },
        characterStatusChanges: { ianBeeton: "Suspect", matthewHutchinson: "Suspect" },
      },
      {
        label: "Ask Matthew if he knew about the payment",
        nextScene: "ep3RelationshipFractures",
        when: { lacksMemories: ["questioned_matthew_about_dana"] },
        clueUnlocks: ["privateInvestigatorReveal", "matthewMotherPayment"],
        effects: {
          memory: "matthew_denied_pi_payment",
          characterTrustChanges: { matthewHutchinson: 1 },
          characterFates: { matthewHutchinson: "helpful" },
        },
        suspicionChanges: { ianBeeton: 14, matthewHutchinson: -4 },
      },
      {
        label: "Ask what Dana was hiding",
        nextScene: "ep3RelationshipFractures",
        clueUnlocks: ["privateInvestigatorReveal"],
        suspicionChanges: { ianBeeton: 14, laurenMitchell: 8, matthewHutchinson: 10 },
      },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep3RelationshipFractures: {
    id: "ep3RelationshipFractures",
    title: "Fractures",
    focus: "The Inn Splits",
    backgroundImage: imageAssets.innLobby,
    text:
      "Ian's confession gives the room a new center of gravity. Everyone pulls away from everyone else. Old marriages, debts, drafts, and lies start making noise.",
    dialogue: [
      { speaker: "Beverly Sullivan", text: "Henry. Give me your phone." },
      { speaker: "Henry Sullivan", text: "No." },
      { speaker: "Matthew Hutchinson", text: "My mother hired him. Dana knew. Everyone knew things about her except me." },
      { speaker: "Lauren Mitchell", text: "James, not here." },
      { speaker: "James Mitchell", text: "Then where? The inn is all here." },
      { speaker: "Candice Blanc", text: "I would like it noted that I am not enjoying this as much as my face suggests." },
    ],
    choices: [
      { label: "Follow Beverly and Henry", nextScene: "ep3BeverlyTexts" },
      { label: "Stay with Matthew", nextScene: "ep3MatthewVolatile" },
      { label: "Listen to Lauren and James", nextScene: "ep3MitchellFinances" },
      { label: "Challenge Candice's fascination", nextScene: "ep3CandiceStory" },
      { label: "Regroup with your partner", nextScene: "ep3TrustMoment" },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep3BeverlyTexts: {
    id: "ep3BeverlyTexts",
    title: "The Texts",
    focus: "Parlor",
    backgroundImage: imageAssets.library,
    text:
      "Beverly reads Henry's phone with a calm so brittle it seems to frost the glass in her hand.",
    dialogue: [
      { speaker: "Beverly Sullivan", text: "You told her you wanted a life that did not feel embalmed." },
      { speaker: "Henry Sullivan", text: "I should have told you first." },
      { speaker: "Beverly Sullivan", text: "Divorce, then. Say it elegantly. I want to remember the exact pronunciation." },
      { speaker: "Henry Sullivan", text: "I want a divorce." },
      { speaker: "Gwen Shuter", text: "Beverly does not break. She goes quiet. That may be worse.", when: { roleIs: "gwen" } },
      { speaker: "David Paley", text: "Henry just made himself a future victim or a better suspect.", when: { roleIs: "david" } },
    ],
    choices: [
      {
        label: "Record Henry's texts",
        nextScene: "ep3RelationshipFractures",
        clueUnlocks: ["henryTexts"],
        effects: {
          memory: "recorded_henry_texts",
          riskEvents: { beverlyBreak: "exposed" },
          characterTrustChanges: { beverlySullivan: -1 },
          characterFates: { beverlySullivan: "dangerous" },
        },
        suspicionChanges: { beverlySullivan: 18, henrySullivan: 10 },
      },
      {
        label: "Ask Beverly what Henry deleted",
        nextScene: "ep3RelationshipFractures",
        when: { trustAtLeast: { beverlySullivan: 1 }, hasMemories: ["comforted_beverly_cocktail"] },
        clueUnlocks: ["henryTexts"],
        effects: {
          memory: "beverly_revealed_deleted_texts",
          riskEvents: { beverlyBreak: "confided" },
          characterTrustChanges: { beverlySullivan: 1 },
          characterFates: { beverlySullivan: "helpful" },
        },
        suspicionChanges: { beverlySullivan: 8, henrySullivan: 14 },
      },
      { label: "Give Beverly privacy", nextScene: "ep3RelationshipFractures", effects: { memory: "comforted_beverly_after_texts", riskEvents: { beverlyBreak: "comforted" }, characterTrustChanges: { beverlySullivan: 2 }, characterFates: { beverlySullivan: "helpful" } }, relationshipChanges: { trust_gwen: 1 }, suspicionChanges: { beverlySullivan: 8 } },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: { beverlySullivan: "Suspect", henrySullivan: "Suspect" },
  },
  ep3MatthewVolatile: {
    id: "ep3MatthewVolatile",
    title: "Matthew Unstable",
    focus: "Dining Room",
    backgroundImage: imageAssets.diningRoom,
    text:
      "Matthew moves like grief has learned to wear his body. He knocks a chair sideways and does not seem to hear it hit the floor.",
    dialogue: [
      { speaker: "Matthew Hutchinson", text: "Dana was not a case. She was a person." },
      { speaker: "Ian Beeton", text: "She was both. That is usually when people get hurt." },
      { speaker: "Matthew Hutchinson", text: "You took money to stalk her." },
      { speaker: "Riley Shuter", text: "Matthew, breathe before you become the headline everyone already expects." },
      { speaker: "Matthew Hutchinson", text: "I am trying. I am trying because you stepped in before I did something stupid.", when: { riskEvents: { matthewInstability: "contained" } } },
      { speaker: "Matthew Hutchinson", text: "Do not touch me. Nobody touched me when it mattered.", when: { riskEvents: { matthewInstability: "worsened" } } },
    ],
    choices: [
      {
        label: "Intervene before Matthew swings",
        nextScene: "ep3RelationshipFractures",
        effects: {
          memory: "intervened_with_matthew",
          riskEvents: { matthewInstability: "contained" },
          characterTrustChanges: { matthewHutchinson: 1, rileyShuter: 1 },
          characterFates: { matthewHutchinson: "obstructive" },
        },
        relationshipChanges: { trust_riley: 1, trust_david: 1 },
        suspicionChanges: { matthewHutchinson: 12, ianBeeton: 8 },
      },
      {
        label: "Let Matthew expose himself",
        nextScene: "ep3RelationshipFractures",
        effects: {
          memory: "ignored_matthew_instability",
          riskEvents: { matthewInstability: "worsened" },
          characterTrustChanges: { matthewHutchinson: -2, rileyShuter: -1 },
          characterFates: { matthewHutchinson: "dangerous" },
        },
        suspicionChanges: { matthewHutchinson: 22, ianBeeton: 6 },
        characterStatusChanges: { matthewHutchinson: "Suspect" },
      },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep3MitchellFinances: {
    id: "ep3MitchellFinances",
    title: "The Mitchell Ledger",
    focus: "Front Desk",
    backgroundImage: imageAssets.innLobby,
    text:
      "Lauren and James argue behind the desk with the exhausted intimacy of people who have been drowning politely for years.",
    dialogue: [
      { speaker: "James Mitchell", text: "We cannot keep pretending the spring bookings will save us." },
      { speaker: "Lauren Mitchell", text: "Not now." },
      { speaker: "James Mitchell", text: "Dana made it now." },
      { speaker: "Lauren Mitchell", text: "You left us room to breathe earlier. I remember that.", when: { trustAtLeast: { laurenMitchell: 1 } } },
      { speaker: "James Mitchell", text: "You took our ledger. So spare us the soft voice.", when: { hasMemories: ["took_mitchell_ledger"] } },
      { speaker: "Gwen Shuter", text: "Lauren hears Dana's name like a threat from the past, not a review site.", when: { roleIs: "gwen" } },
      { speaker: "David Paley", text: "If the inn fails, motive stops being abstract.", when: { roleIs: "david" } },
    ],
    choices: [
      {
        label: "Take the past-due ledger",
        nextScene: "ep3RelationshipFractures",
        clueUnlocks: ["mitchellPastDueLedger"],
        effects: {
          memory: "took_mitchell_ledger",
          characterTrustChanges: { laurenMitchell: -1, jamesMitchell: -1 },
          characterFates: { laurenMitchell: "obstructive", jamesMitchell: "obstructive" },
        },
        suspicionChanges: { laurenMitchell: 16, jamesMitchell: 16 },
      },
      { label: "Leave the Mitchells to argue", nextScene: "ep3RelationshipFractures", effects: { memory: "left_mitchells_to_argue", characterTrustChanges: { laurenMitchell: 1, jamesMitchell: 1 } }, suspicionChanges: { laurenMitchell: 6, jamesMitchell: 6 } },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: { laurenMitchell: "Suspect", jamesMitchell: "Suspect" },
  },
  ep3CandiceStory: {
    id: "ep3CandiceStory",
    title: "Story Material",
    focus: "Library Door",
    backgroundImage: imageAssets.library,
    text:
      "Candice stands outside the library with a pen tucked behind one ear and the expression of a person trying not to look grateful for catastrophe.",
    dialogue: [
      { speaker: "Candice Blanc", text: "A writer can be horrified and observant. The two are unfortunately compatible." },
      { speaker: "Gwen Shuter", text: "You are turning us into material.", when: { roleIs: "gwen" } },
      { speaker: "David Paley", text: "You were already predicting a second body.", when: { roleIs: "david", hasClues: ["candiceManuscriptNotes"] } },
      { speaker: "Candice Blanc", text: "I predicted escalation. That is not magic. It is manners failing under pressure." },
    ],
    choices: [
      {
        label: "Mark Candice as exploiting the murders",
        nextScene: "ep3RelationshipFractures",
        clueUnlocks: ["candiceManuscriptNotes"],
        suspicionChanges: { candiceBlanc: 18 },
      },
      { label: "Ask Candice what pattern she sees", nextScene: "ep3TrustMoment", suspicionChanges: { candiceBlanc: 8, ianBeeton: 4 } },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: { candiceBlanc: "Suspect" },
  },
  ep3TrustMoment: {
    id: "ep3TrustMoment",
    title: "Trust Moment",
    focus: "The Dark Hall",
    backgroundImage: imageAssets.upstairsHall,
    text:
      "In the hall between rooms, the noise falls away. The storm presses at the windows. For a moment, the only question is whether your partner is an anchor or another unknown.",
    dialogue: [
      { speaker: "David Paley", text: "If we stop trusting each other, the room wins.", when: { roleIs: "gwen" } },
      { speaker: "Gwen Shuter", text: "You say that like rooms have never won before.", when: { roleIs: "gwen" } },
      { speaker: "Gwen Shuter", text: "You are starting to look like a man who keeps exits for emotional reasons.", when: { roleIs: "david" } },
      { speaker: "David Paley", text: "That is either insight or slander.", when: { roleIs: "david" } },
      { speaker: "David Paley", text: "For what it is worth, I trust your read on people more than I trust most people's facts.", when: { roleIs: "gwen", trustAtLeast: { davidPaley: 1 } } },
      { speaker: "Gwen Shuter", text: "You keep testing me like evidence. I am not sure I like the lab conditions.", when: { roleIs: "david", trustBelow: { gwenShuter: -1 } } },
    ],
    choices: [
      {
        label: "Trust David",
        nextScene: "ep3LibraryLead",
        when: { roleIs: "gwen" },
        effects: { memory: "trusted_partner_ep3", characterTrustChanges: { davidPaley: 2 }, characterFates: { davidPaley: "helpful" } },
        relationshipChanges: { trust_david: 2, romance_david: 1 },
        suspicionChanges: { davidPaley: -10 },
      },
      {
        label: "Suspect David",
        nextScene: "ep3LibraryLead",
        when: { roleIs: "gwen" },
        effects: { memory: "suspected_partner_ep3", characterTrustChanges: { davidPaley: -2 }, characterFates: { davidPaley: "obstructive" } },
        relationshipChanges: { trust_david: -2 },
        suspicionChanges: { davidPaley: 18 },
      },
      {
        label: "Trust Gwen",
        nextScene: "ep3LibraryLead",
        when: { roleIs: "david" },
        effects: { memory: "trusted_partner_ep3", characterTrustChanges: { gwenShuter: 2 }, characterFates: { gwenShuter: "helpful" } },
        relationshipChanges: { trust_gwen: 2, romance_gwen: 1 },
        suspicionChanges: { davidPaley: -6 },
      },
      {
        label: "Suspect Gwen's instincts",
        nextScene: "ep3LibraryLead",
        when: { roleIs: "david" },
        effects: { memory: "suspected_partner_ep3", characterTrustChanges: { gwenShuter: -2 }, characterFates: { gwenShuter: "obstructive" } },
        relationshipChanges: { trust_gwen: -2 },
        suspicionChanges: { davidPaley: 8, rileyShuter: 6 },
      },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep3LibraryLead: {
    id: "ep3LibraryLead",
    title: "Smoke",
    focus: "Library Door",
    backgroundImage: imageAssets.library,
    text:
      "A thread of smoke slips under the library door. Not much. Just enough to turn every conversation in the inn into silence.",
    dialogue: [
      { speaker: "Riley Shuter", text: "Please tell me someone is being dramatic with a candle." },
      { speaker: "Matthew Hutchinson", text: "If this is Ian, I swear I never wanted him dead.", when: { riskEvents: { matthewInstability: "contained" } } },
      { speaker: "Matthew Hutchinson", text: "Everyone look at me. Go on. I know you want to.", when: { riskEvents: { matthewInstability: "worsened" } } },
      { speaker: "David Paley", text: "Back up." },
      { speaker: "Gwen Shuter", text: "The handle is warm." },
      { speaker: "Candice Blanc", text: "No. No, I do not like being right." },
    ],
    choices: [
      { label: "Open the library door", nextScene: "ep3LibraryDiscovery" },
    ],
    clueUnlocks: [],
    suspicionChanges: { candiceBlanc: 6, ianBeeton: 6 },
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep3LibraryDiscovery: {
    id: "ep3LibraryDiscovery",
    title: "The Body in the Library",
    focus: "Library Fireplace",
    backgroundImage: imageAssets.library,
    cinematic: true,
    keyFocus: "Smoke, a burned laptop, and Ian Beeton on the library floor",
    text:
      "The library smells of wet wool, old paper, and scorched plastic. In the fireplace, a laptop curls in on itself. On the floor beside the hearth, Ian Beeton is very still.",
    dialogue: [
      { speaker: "Riley Shuter", text: "No. No, he was just..." },
      { speaker: "Matthew Hutchinson", text: "He knew something." },
      { speaker: "Beverly Sullivan", text: "Everyone here knows something." },
      { speaker: "David Paley", text: "This was not panic. Someone destroyed evidence." },
      { speaker: "Gwen Shuter", text: "And they stayed close enough to watch us find it." },
    ],
    choices: [
      {
        label: "Open Case 02 - Ian Beeton",
        nextScene: "ep3Case02Unlocked",
        effects: {
          caseStatusChanges: { case02IanBeeton: "Open" },
          unlockEpisodes: ["episode03", "episode04"],
        },
        deathEvent: "ianBeetonDeath",
        characterStatusChanges: { ianBeeton: "Dead" },
        clueUnlocks: ["burnedLaptop", "confidentialEmails"],
        suspicionChanges: {
          laurenMitchell: 12,
          matthewHutchinson: 10,
          candiceBlanc: 10,
          bradleyMitchell: 8,
          henrySullivan: 8,
          beverlySullivan: 8,
          jamesMitchell: 8,
        },
      },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep3Case02Unlocked: {
    id: "ep3Case02Unlocked",
    title: "Case 02 Unlocked",
    focus: "The Death of Ian Beeton",
    backgroundImage: imageAssets.library,
    cinematic: true,
    keyFocus: "CASE 02 - Ian Beeton",
    text:
      "Ian Beeton is dead. Dana's murder was not the end of the secret. It was the beginning of the cover-up.",
    dialogue: [
      { speaker: "David Paley", text: "This was not just about Dana." },
      { speaker: "Gwen Shuter", text: "Someone is covering something up." },
      { speaker: "Case File", text: "Case 02 unlocked: Ian Beeton. Victim found in the library beside a burned laptop." },
    ],
    choices: [
      {
        label: "Open Episode Select and Case Files",
        nextScene: "episodeCaseMenu",
        effects: {
          caseStatusChanges: { case02IanBeeton: "Open" },
          unlockEpisodes: ["episode03", "episode04"],
        },
      },
      { label: "Replay Episode 3", nextScene: "ep3LockedIn", effects: { currentEpisode: 3 } },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep4MorningAfterIan: {
    id: "ep4MorningAfterIan",
    title: "Episode 4 - Missing",
    focus: "Morning After Ian",
    backgroundImage: imageAssets.innLobby,
    text:
      "Morning arrives without sunlight. Ian is dead, the storm is still working the roof, and the inn has begun rationing coffee, firewood, and civility.",
    dialogue: [
      { speaker: "Lauren Mitchell", text: "Breakfast is limited. Heat is limited. Patience appears to have checked out without paying." },
      { speaker: "Matthew Hutchinson", text: "Ian knew something about Dana. Now he is dead. Stop calling this complicated." },
      { speaker: "Bradley Mitchell", text: "I miss when the worst thing here was my credit score." },
      { speaker: "David Paley", text: "Nobody walks alone. Nobody drinks anything unattended. Nobody decides panic is a plan." },
      { speaker: "Gwen Shuter", text: "Where is Riley?" },
    ],
    choices: [
      {
        label: "Go to Riley's room",
        nextScene: "ep4RileyRoom",
        effects: { currentEpisode: 4 },
        suspicionChanges: {
          matthewHutchinson: 6,
          bradleyMitchell: 6,
          henrySullivan: 6,
          beverlySullivan: 6,
          laurenMitchell: 6,
          jamesMitchell: 6,
          candiceBlanc: 6,
          davidPaley: 4,
        },
      },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep4RileyRoom: {
    id: "ep4RileyRoom",
    title: "Riley Is Missing",
    focus: "Riley's Room",
    backgroundImage: imageAssets.guestRoom,
    cinematic: true,
    keyFocus: "An empty bed, a knocked chair, and no Riley",
    text:
      "Riley's room is too cold. Her bed is empty, the chair by the door lies on its side, and the window has been opened just enough for snow to powder the sill.",
    dialogue: [
      { speaker: "Gwen Shuter", text: "Riley?" },
      { speaker: "David Paley", text: "Do not touch the window." },
      { speaker: "Gwen Shuter", text: "Her Ambien. Where is her Ambien?" },
      { speaker: "David Paley", text: "Gone." },
      { speaker: "Gwen Shuter", text: "No. She would not leave without telling me.", when: { relationshipAtLeast: { trust_riley: 1 } } },
      { speaker: "Gwen Shuter", text: "Unless she thought I would stop her.", when: { relationshipBelow: { trust_riley: 1 } } },
    ],
    choices: [
      {
        label: "Mark Riley as missing",
        nextScene: "ep4RileySearchHub",
        effects: {
          caseStatusChanges: { case04RileyMissing: "Open" },
          memory: "riley_marked_missing",
        },
        characterStatusChanges: { rileyShuter: "Missing" },
        clueUnlocks: ["rileyDisturbedRoom", "rileyMissingAmbienSupply"],
        suspicionChanges: { rileyShuter: 12, davidPaley: 4, laurenMitchell: 6 },
      },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep4RileySearchHub: {
    id: "ep4RileySearchHub",
    title: "Search for Riley",
    focus: "Search Routes",
    backgroundImage: imageAssets.snowyInn,
    text:
      "The search breaks into dangerous little errands. Every route away from the inn looks possible until the snow erases it.",
    dialogue: [
      { speaker: "James Mitchell", text: "Guest rooms, tunnel, icehouse, grounds. Pairs only." },
      { speaker: "Matthew Hutchinson", text: "Pairs did wonders for Dana and Ian." },
      { speaker: "Candice Blanc", text: "Dry, brutal, and unfortunately accurate." },
    ],
    choices: [
      { label: "Search guest rooms", nextScene: "ep4SearchGuestRooms" },
      { label: "Check the tunnel", nextScene: "ep4SearchTunnel" },
      { label: "Check the icehouse exterior", nextScene: "ep4SearchIcehouse" },
      { label: "Search the snowy grounds", nextScene: "ep4SearchGrounds" },
      { label: "Decide what Riley was trying to do", nextScene: "ep4RileyBranchChoice" },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep4SearchGuestRooms: {
    id: "ep4SearchGuestRooms",
    title: "Guest Rooms",
    focus: "Guest Wing",
    backgroundImage: imageAssets.guestRoom,
    text:
      "The guest wing has the hush of a theater after the audience leaves. Doors stand open. Everyone's private life has become a public corridor.",
    dialogue: [
      { speaker: "Gwen Shuter", text: "Her scarf is gone. Riley hates being cold." },
      { speaker: "David Paley", text: "She took something intentionally, then lost something outside. That matters." },
    ],
    choices: [
      {
        label: "Search Riley's dresser and phone",
        nextScene: "ep4RileySearchHub",
        clueUnlocks: ["rileyUnsentPhoneDraft"],
        relationshipChanges: { trust_riley: 1 },
        suspicionChanges: { rileyShuter: -4, laurenMitchell: 4 },
      },
      {
        label: "Search other guest rooms for her Ambien",
        nextScene: "ep4RileySearchHub",
        clueUnlocks: ["rileyMissingAmbienSupply"],
        suspicionChanges: { beverlySullivan: 6, henrySullivan: 6, rileyShuter: 6 },
      },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep4SearchTunnel: {
    id: "ep4SearchTunnel",
    title: "The Tunnel",
    focus: "Greenhouse Tunnel",
    backgroundImage: assetMap.backgrounds.tunnel,
    text:
      "The tunnel entrance is rimed with frost. Something has disturbed the snow near the bottom hinge, leaving shallow marks that vanish into shadow.",
    dialogue: [
      { speaker: "Lauren Mitchell", text: "This door has been locked for years." },
      { speaker: "David Paley", text: "Locks age. Lies keep fresher." },
      { speaker: "Gwen Shuter", text: "Lauren hates this door more than she hates the cold.", when: { roleIs: "gwen" } },
    ],
    choices: [
      {
        label: "Photograph the drag marks",
        nextScene: "ep4RileySearchHub",
        clueUnlocks: ["tunnelDragMarks"],
        suspicionChanges: { laurenMitchell: 10, jamesMitchell: 8 },
      },
      { label: "Return before the lock freezes over", nextScene: "ep4RileySearchHub" },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep4SearchIcehouse: {
    id: "ep4SearchIcehouse",
    title: "Icehouse Exterior",
    focus: "Icehouse",
    backgroundImage: imageAssets.conservatory,
    text:
      "The icehouse waits beyond the kitchen path, all white roof and black latch. The door is still shut, but fresh scratches score the frost around the handle.",
    dialogue: [
      { speaker: "Matthew Hutchinson", text: "If she is in there..." },
      { speaker: "Bradley Mitchell", text: "Do not finish that sentence. Nobody finish sentences today." },
      { speaker: "Gwen Shuter", text: "Riley would hate that place.", when: { roleIs: "gwen" } },
    ],
    choices: [
      {
        label: "Inspect the scratches",
        nextScene: "ep4RileySearchHub",
        clueUnlocks: ["icehouseScratches"],
        suspicionChanges: { matthewHutchinson: 6, laurenMitchell: 6 },
      },
      { label: "Return to the search", nextScene: "ep4RileySearchHub" },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep4SearchGrounds: {
    id: "ep4SearchGrounds",
    title: "Snowy Grounds",
    focus: "Outside",
    backgroundImage: imageAssets.snowyInn,
    text:
      "Outside, the storm has made a liar out of distance. The inn is ten yards away and already looks like memory.",
    dialogue: [
      { speaker: "David Paley", text: "Footprints. One set. Then wind shear wipes the trail clean." },
      { speaker: "Gwen Shuter", text: "Her scarf." },
      { speaker: "David Paley", text: "Caught, not placed." },
    ],
    choices: [
      {
        label: "Collect Riley's scarf",
        nextScene: "ep4RileySearchHub",
        clueUnlocks: ["rileyFootprints", "rileyDroppedScarf"],
        relationshipChanges: { trust_riley: 1 },
        suspicionChanges: { rileyShuter: -2, laurenMitchell: 6 },
      },
      {
        label: "Follow the vanished trail too far",
        nextScene: "ep4RileySearchHub",
        effects: {
          memory: "risked_storm_for_riley",
          riskEvents: { rileySearch: "reckless" },
          characterTrustChanges: { rileyShuter: 1 },
        },
        relationshipChanges: { trust_riley: 1 },
        suspicionChanges: { rileyShuter: -4, davidPaley: 4 },
      },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep4RileyBranchChoice: {
    id: "ep4RileyBranchChoice",
    title: "What Riley Did",
    focus: "Search Theory",
    backgroundImage: imageAssets.snowyInn,
    text:
      "The clues do not agree neatly. Riley may have left by choice. Riley may have been taken. Both possibilities hurt in different ways.",
    dialogue: [
      { speaker: "Gwen Shuter", text: "She would try to get help. She always has to be useful." },
      { speaker: "David Paley", text: "Or someone wanted us to think that." },
      { speaker: "Gwen Shuter", text: "Pick one." },
      { speaker: "David Paley", text: "I hate picking one." },
    ],
    choices: [
      {
        label: "Believe Riley left to get help",
        nextScene: "ep4HenryBeverlyBreak",
        effects: {
          memory: "believed_riley_left_for_help",
          riskEvents: { rileyFate: "hopeful" },
          characterTrustChanges: { rileyShuter: 2 },
          characterFates: { rileyShuter: "helpful" },
        },
        clueUnlocks: ["rileyUnsentPhoneDraft"],
        relationshipChanges: { trust_riley: 2 },
        suspicionChanges: { rileyShuter: -10 },
      },
      {
        label: "Assume Riley was taken",
        nextScene: "ep4HenryBeverlyBreak",
        effects: {
          memory: "believed_riley_was_taken",
          riskEvents: { rileyFate: "endangered" },
          characterTrustChanges: { rileyShuter: -1 },
          characterFates: { rileyShuter: "obstructive" },
        },
        suspicionChanges: { laurenMitchell: 8, jamesMitchell: 8, matthewHutchinson: 6 },
      },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep4HenryBeverlyBreak: {
    id: "ep4HenryBeverlyBreak",
    title: "Henry and Beverly Break",
    focus: "Parlor",
    backgroundImage: imageAssets.library,
    text:
      "Beverly finds Henry by the fire. His phone is in her hand. His face says he has stopped preparing lies and started preparing damage.",
    dialogue: [
      { speaker: "Beverly Sullivan", text: "Say her name." },
      { speaker: "Henry Sullivan", text: "This is not the moment." },
      { speaker: "Beverly Sullivan", text: "We are trapped in a hotel with two bodies and a missing woman. I am confident the moment has lost its etiquette." },
      { speaker: "Henry Sullivan", text: "I am in love with someone else. I want a divorce." },
      { speaker: "Gwen Insight", text: "Beverly's pain feels dangerous, like a blade wrapped in silk.", when: { roleIs: "gwen" } },
      { speaker: "David Analysis", text: "Henry just became exposed, hated, and careless. That makes him at risk.", when: { roleIs: "david" } },
    ],
    choices: [
      {
        label: "Comfort Beverly before she goes quiet",
        nextScene: "ep4GroupFracture",
        when: { roleIs: "gwen" },
        clueUnlocks: ["gwenBeverlyPainDangerous", "henryTexts"],
        effects: {
          memory: "comforted_beverly_divorce",
          characterTrustChanges: { beverlySullivan: 2 },
          riskEvents: { beverlyBreak: "comforted_again" },
        },
        suspicionChanges: { beverlySullivan: 12, henrySullivan: 6 },
      },
      {
        label: "Warn Henry he is now at risk",
        nextScene: "ep4GroupFracture",
        when: { roleIs: "david" },
        clueUnlocks: ["davidHenryAtRisk", "henryTexts"],
        effects: {
          memory: "warned_henry_at_risk",
          characterTrustChanges: { henrySullivan: 1 },
        },
        suspicionChanges: { beverlySullivan: 10, henrySullivan: 4 },
      },
      {
        label: "Let the marriage detonate",
        nextScene: "ep4GroupFracture",
        effects: {
          memory: "let_henry_beverly_detonate",
          riskEvents: { beverlyBreak: "uncontained" },
          characterFates: { beverlySullivan: "dangerous", henrySullivan: "dangerous" },
        },
        clueUnlocks: ["henryTexts"],
        suspicionChanges: { beverlySullivan: 18, henrySullivan: 10 },
      },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: { beverlySullivan: "Suspect", henrySullivan: "Suspect" },
  },
  ep4GroupFracture: {
    id: "ep4GroupFracture",
    title: "Group Fracture",
    focus: "Dining Room",
    backgroundImage: imageAssets.diningRoom,
    text:
      "By late afternoon, the inn stops pretending to be a group. It becomes factions: grief, debt, marriage, management, and whatever Candice is calling research.",
    dialogue: [
      { speaker: "Matthew Hutchinson", text: "Riley is missing, Ian is dead, Dana is dead, and everyone is still whispering around Lauren." },
      { speaker: "Bradley Mitchell", text: "Leave my sister-in-law out of your grief spiral." },
      { speaker: "Lauren Mitchell", text: "Bradley, don't." },
      { speaker: "James Mitchell", text: "Everyone lowers their voice or nobody eats." },
      { speaker: "Candice Blanc", text: "An ambitious threat from a man guarding soup." },
    ],
    choices: [
      {
        label: "Side with Matthew's anger",
        nextScene: "ep4MatthewAggressive",
        effects: { memory: "sided_with_matthew_ep4", characterTrustChanges: { matthewHutchinson: 1, laurenMitchell: -1, bradleyMitchell: -1 } },
        suspicionChanges: { laurenMitchell: 10, matthewHutchinson: 8 },
      },
      {
        label: "Side with the Mitchells",
        nextScene: "ep4MitchellDefense",
        effects: { memory: "sided_with_mitchells_ep4", characterTrustChanges: { laurenMitchell: 1, jamesMitchell: 1, matthewHutchinson: -1 } },
        suspicionChanges: { matthewHutchinson: 10, bradleyMitchell: 6 },
      },
      {
        label: "Call out Bradley's defensiveness",
        nextScene: "ep4BradleyDefensive",
        effects: { memory: "called_out_bradley_ep4", characterTrustChanges: { bradleyMitchell: -1 } },
        suspicionChanges: { bradleyMitchell: 14 },
      },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep4MatthewAggressive: {
    id: "ep4MatthewAggressive",
    title: "Matthew's Edge",
    focus: "Dining Room",
    backgroundImage: imageAssets.diningRoom,
    text:
      "Matthew leans into being believed for the first time all day, which makes him louder and no less dangerous.",
    dialogue: [
      { speaker: "Matthew Hutchinson", text: "Thank you. Finally. Someone sees this place has been managing us like liabilities." },
      { speaker: "Lauren Mitchell", text: "You are grieving. That does not make you right." },
    ],
    choices: [
      { label: "Follow the argument to its exhausted end", nextScene: "ep4PreHenryDeath", suspicionChanges: { matthewHutchinson: 8, laurenMitchell: 6 } },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: { matthewHutchinson: "Suspect" },
  },
  ep4MitchellDefense: {
    id: "ep4MitchellDefense",
    title: "Holding the Inn Together",
    focus: "Dining Room",
    backgroundImage: imageAssets.diningRoom,
    text:
      "Lauren exhales like someone granted a stay of execution. James starts making practical lists because lists do not bleed.",
    dialogue: [
      { speaker: "Lauren Mitchell", text: "Thank you. I am not hiding bodies in the pantry between rationing eggs." },
      { speaker: "James Mitchell", text: "For the record, the pantry is too cold and too small." },
      { speaker: "Gwen Shuter", text: "Lauren laughs, but it costs her something.", when: { roleIs: "gwen" } },
    ],
    choices: [
      { label: "Let James take control of the room", nextScene: "ep4PreHenryDeath", suspicionChanges: { jamesMitchell: 8, laurenMitchell: 6 } },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep4BradleyDefensive: {
    id: "ep4BradleyDefensive",
    title: "Bradley Defensive",
    focus: "Dining Room",
    backgroundImage: imageAssets.diningRoom,
    text:
      "Bradley goes pink around the ears, the way men do when their charm finds a locked door.",
    dialogue: [
      { speaker: "Bradley Mitchell", text: "I am defensive because the family business is now a crime scene with continental breakfast." },
      { speaker: "David Paley", text: "And because debt makes every accusation sound itemized.", when: { roleIs: "david" } },
    ],
    choices: [
      { label: "Let Bradley stew", nextScene: "ep4PreHenryDeath", suspicionChanges: { bradleyMitchell: 12 } },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: { bradleyMitchell: "Suspect" },
  },
  ep4PreHenryDeath: {
    id: "ep4PreHenryDeath",
    title: "The Last Drink",
    focus: "Parlor",
    backgroundImage: imageAssets.library,
    text:
      "Evening lowers itself over the inn. Henry sits alone with a drink, his shoulders lit by firelight and failure.",
    dialogue: [
      { speaker: "Henry Sullivan", text: "I have made myself unpopular." },
      { speaker: "Beverly Sullivan", text: "No, Henry. You made yourself honest too late." },
      { speaker: "David Paley", text: "Put the glass down.", when: { hasClues: ["davidHenryAtRisk"] } },
      { speaker: "Gwen Shuter", text: "Beverly is too still.", when: { hasClues: ["gwenBeverlyPainDangerous"] } },
    ],
    choices: [
      { label: "A scream from the parlor cuts through the inn", nextScene: "ep4HenryDeath" },
    ],
    clueUnlocks: [],
    suspicionChanges: { beverlySullivan: 8, henrySullivan: 4 },
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep4HenryDeath: {
    id: "ep4HenryDeath",
    title: "Henry's Death",
    focus: "Parlor",
    backgroundImage: imageAssets.library,
    cinematic: true,
    keyFocus: "Henry seated by the fire, one hand open, his drink spilled dark across the rug",
    text:
      "Henry Sullivan is seated beside the fire as if waiting for someone to forgive him. His glass lies on its side, whiskey bleeding into the rug. His eyes are open. He is not.",
    dialogue: [
      { speaker: "Beverly Sullivan", text: "Henry?" },
      { speaker: "Matthew Hutchinson", text: "No. Not another one." },
      { speaker: "David Paley", text: "Nobody touch the glass." },
      { speaker: "Gwen Shuter", text: "This isn't one killer anymore... or it never was." },
      { speaker: "David Paley", text: "Or we're dealing with something we don't understand yet." },
    ],
    choices: [
      {
        label: "Open Case 03 - Henry Sullivan",
        nextScene: "ep4Case03Unlocked",
        effects: {
          caseStatusChanges: { case03HenrySullivan: "Open" },
          unlockEpisodes: ["episode04", "episode05"],
        },
        deathEvent: "henrySullivanDeath",
        characterStatusChanges: { henrySullivan: "Dead" },
        clueUnlocks: ["henryResidueGlass", "henryAmbienConnection"],
        suspicionChanges: {
          beverlySullivan: 16,
          rileyShuter: 12,
          matthewHutchinson: 8,
          bradleyMitchell: 8,
          laurenMitchell: 8,
          jamesMitchell: 8,
          candiceBlanc: 8,
          davidPaley: 6,
        },
      },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep4Case03Unlocked: {
    id: "ep4Case03Unlocked",
    title: "Case 03 Unlocked",
    focus: "The Death of Henry Sullivan",
    backgroundImage: imageAssets.library,
    cinematic: true,
    keyFocus: "CASE 03 - Henry Sullivan",
    text:
      "Henry Sullivan is dead, Riley is still missing, and the inn has stopped pretending the violence belongs to one story.",
    dialogue: [
      { speaker: "Case File", text: "Case 03 unlocked: Henry Sullivan. Victim found seated beside a spilled drink." },
      { speaker: "Gwen Shuter", text: "This isn't one killer anymore... or it never was." },
      { speaker: "David Paley", text: "Or we're dealing with something we don't understand yet." },
    ],
    choices: [
      {
        label: "Open Episode Select and Case Files",
        nextScene: "episodeCaseMenu",
        effects: {
          caseStatusChanges: { case03HenrySullivan: "Open" },
          unlockEpisodes: ["episode04", "episode05"],
        },
      },
      { label: "Replay Episode 4", nextScene: "ep4MorningAfterIan", effects: { currentEpisode: 4 } },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep5AfterHenry: {
    id: "ep5AfterHenry",
    title: "After Henry",
    focus: "Morning Ash",
    backgroundImage: assetMap.backgrounds.snowy_hallway,
    text:
      "After Henry's death, the inn feels less like shelter than a place people are enduring together. The heat is thin, Riley is still gone, and nobody has the strength left to pretend trust is recoverable.",
    dialogue: [
      { speaker: "James Mitchell", text: "Food, power, patience. We are running short on all three." },
      { speaker: "Matthew Hutchinson", text: "Good. Maybe honesty comes easier when comfort dies first." },
      { speaker: "Beverly Sullivan", text: "Please stop speaking like grief is a performance note." },
      { speaker: "Gwen Shuter", text: "Riley is still out there. Every other sentence feels obscene until she is back.", when: { roleIs: "gwen" } },
      { speaker: "David Paley", text: "Three cases are starting to lean on the same pressure points. We need the past, not another argument.", when: { roleIs: "david" } },
    ],
    choices: [
      {
        label: "Start pulling the pattern together",
        nextScene: "ep5ConnectionHub",
        effects: { currentEpisode: 5 },
      },
    ],
    clueUnlocks: [],
    suspicionChanges: { laurenMitchell: 6, jamesMitchell: 4, beverlySullivan: 4 },
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
    tensionChange: 4,
  },
  ep5ConnectionHub: {
    id: "ep5ConnectionHub",
    title: "Connections",
    focus: "The Pattern",
    backgroundImage: assetMap.backgrounds.library,
    text:
      "The clues refuse to stay in their separate boxes now. Dana's death, Ian's investigation, Riley's disappearance, Henry's poisoning. Somewhere inside the overlap is Lauren Mitchell, looking composed enough to be dangerous.",
    dialogue: [
      { speaker: "David Paley", text: "We do not need certainty yet. We need the shape of the truth." },
      { speaker: "Gwen Shuter", text: "Which is annoyingly close to certainty when a woman keeps flinching at the same ghost." },
      { speaker: "Candice Blanc", text: "That was either insight or foreplay with evidence." },
    ],
    choices: [
      {
        label: "Search Dana's things",
        nextScene: "ep5DanaRoom",
        when: { lacksClues: ["danaLeverageDraft"] },
      },
      {
        label: "Review the old inn records",
        nextScene: "ep5LibraryRecords",
        when: { lacksClues: ["fosterCareRecord"] },
      },
      {
        label: "Trace Riley's route toward the ridge",
        nextScene: "ep5RileyThread",
        when: { lacksClues: ["rileyStormIntent"] },
      },
      {
        label: "Watch Lauren when James leaves her alone",
        nextScene: "ep5LaurenWatch",
        when: { lacksClues: ["laurenDesperation"] },
      },
      {
        label: "Ask Beverly what she noticed at check-in",
        nextScene: "ep5BeverlyMemory",
        when: {
          lacksClues: ["beverlyRecognizedDana"],
          trustAtLeast: { beverlySullivan: 1 },
        },
      },
      {
        label: "The pattern is clear enough to face",
        nextScene: "ep5Realization",
        requiredClues: ["danaLeverageDraft", "fosterCareRecord", "rileyStormIntent", "laurenDesperation"],
      },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep5DanaRoom: {
    id: "ep5DanaRoom",
    title: "Dana's Things",
    focus: "Guest Room",
    backgroundImage: assetMap.backgrounds.guest_room,
    text:
      "Dana's room still smells faintly of expensive perfume and the kind of certainty people confuse with immunity. Her vanity case is open. A folder sits half-hidden beneath a sweater she never unpacked properly.",
    dialogue: [
      { speaker: "Gwen Shuter", text: "She packed like she expected to dominate the weekend, not survive it.", when: { roleIs: "gwen" } },
      { speaker: "David Paley", text: "Everything visible is curated. The truth will be the thing she meant to retrieve later.", when: { roleIs: "david" } },
      { speaker: "Candice Blanc", text: "Dead women are always edited by the living. It is rude, but common." },
    ],
    choices: [
      {
        label: "Take the hidden photo and draft note",
        nextScene: "ep5ConnectionHub",
        clueUnlocks: ["laurenDanaPhoto", "danaLeverageDraft"],
        suspicionChanges: { laurenMitchell: 14, jamesMitchell: 8 },
        effects: { memory: "searched_dana_room_ep5" },
      },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
    tensionChange: 2,
  },
  ep5LibraryRecords: {
    id: "ep5LibraryRecords",
    title: "County Paperwork",
    focus: "Library Desk",
    backgroundImage: assetMap.backgrounds.library,
    text:
      "The inn's office files have started bleeding into personal storage: invoices, tax folders, renovation bids, and one thin county envelope that does not belong with any of them.",
    dialogue: [
      { speaker: "David Paley", text: "Hidden among financial records. Not random, then. Protected.", when: { roleIs: "david" } },
      { speaker: "Gwen Shuter", text: "People bury emotional explosives inside practical paper. It makes them feel less guilty about keeping them.", when: { roleIs: "gwen" } },
      { speaker: "James Mitchell", text: "If you are rifling through our lives, at least do it quietly.", when: { hasClues: ["laurenDesperation"] } },
    ],
    choices: [
      {
        label: "Open the county envelope",
        nextScene: "ep5ConnectionHub",
        clueUnlocks: ["fosterCareRecord"],
        suspicionChanges: { laurenMitchell: 16 },
        effects: { memory: "opened_county_records_ep5" },
      },
      {
        label: "Trust your read on what the file does to Lauren",
        nextScene: "ep5ConnectionHub",
        when: { roleIs: "gwen" },
        clueUnlocks: ["fosterCareRecord", "gwenLaurenOldGrief"],
        suspicionChanges: { laurenMitchell: 18 },
        effects: { memory: "read_lauren_grief_ep5" },
      },
      {
        label: "Note the tampered name in the margin",
        nextScene: "ep5ConnectionHub",
        when: { roleIs: "david" },
        clueUnlocks: ["fosterCareRecord", "davidRecordTampering"],
        suspicionChanges: { laurenMitchell: 18 },
        effects: { memory: "spotted_record_tampering_ep5" },
      },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
    tensionChange: 2,
  },
  ep5RileyThread: {
    id: "ep5RileyThread",
    title: "Riley's Route",
    focus: "Snowy Grounds",
    backgroundImage: assetMap.backgrounds.inn_exterior,
    text:
      "The wind has chewed up most of Riley's trail, but not all of it. Past the drift line, the surviving prints angle toward the ridge service road, not toward escape.",
    dialogue: [
      { speaker: "Gwen Shuter", text: "She would only do this if she thought staying put was worse.", when: { roleIs: "gwen", relationshipAtLeast: { trust_riley: 2 } } },
      { speaker: "Gwen Shuter", text: "Or if she thought I would stop her.", when: { roleIs: "gwen", relationshipBelow: { trust_riley: 2 } } },
      { speaker: "David Paley", text: "She was chasing reception, not distance. The angle is purposeful.", when: { roleIs: "david" } },
      { speaker: "Candice Blanc", text: "I hate hopeful clues. They make the next silence crueler." },
    ],
    choices: [
      {
        label: "Follow the service markers Riley would trust",
        nextScene: "ep5ConnectionHub",
        clueUnlocks: ["rileyStormIntent", "serviceRoadMap"],
        suspicionChanges: { rileyShuter: -8, laurenMitchell: 6, jamesMitchell: 4 },
        relationshipChanges: { trust_riley: 1 },
        effects: {
          memory: "believed_riley_help_run_ep5",
          riskEvents: { rileyTrail: "intentional" },
        },
      },
      {
        label: "Assume someone pressured her into the storm",
        nextScene: "ep5ConnectionHub",
        clueUnlocks: ["rileyStormIntent"],
        suspicionChanges: { laurenMitchell: 10, jamesMitchell: 6, rileyShuter: 2 },
        relationshipChanges: { trust_riley: -1 },
        effects: {
          memory: "suspected_riley_help_run_ep5",
          riskEvents: { rileyTrail: "coerced" },
        },
      },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
    tensionChange: 3,
  },
  ep5LaurenWatch: {
    id: "ep5LaurenWatch",
    title: "Lauren Under Pressure",
    focus: "Kitchen Doorway",
    backgroundImage: assetMap.backgrounds.kitchen,
    text:
      "From the kitchen doorway, Lauren finally drops the polished smile she has been balancing like cutlery. James says something too soft to catch. Lauren answers like she is being asked whether she can survive exposure.",
    dialogue: [
      { speaker: "Lauren Mitchell", text: "If this gets out, it is not the review that kills us." },
      { speaker: "James Mitchell", text: "Then tell me what will." },
      { speaker: "Lauren Mitchell", text: "You know exactly what will." },
      { speaker: "Gwen Shuter", text: "That fear is old. Older than the inn. Older than James.", when: { roleIs: "gwen" } },
      { speaker: "David Paley", text: "The finances matter, but not enough to explain that line. There is another liability under it.", when: { roleIs: "david" } },
    ],
    choices: [
      {
        label: "Stay hidden and let Lauren unravel",
        nextScene: "ep5ConnectionHub",
        clueUnlocks: ["laurenDesperation"],
        suspicionChanges: { laurenMitchell: 14, jamesMitchell: 6 },
        effects: { memory: "watched_lauren_unravel_ep5" },
      },
      {
        label: "Trust the grief under Lauren's control",
        nextScene: "ep5ConnectionHub",
        when: { roleIs: "gwen" },
        clueUnlocks: ["laurenDesperation", "gwenLaurenOldGrief"],
        suspicionChanges: { laurenMitchell: 16 },
      },
      {
        label: "Map the pressure points in Lauren's story",
        nextScene: "ep5ConnectionHub",
        when: { roleIs: "david" },
        clueUnlocks: ["laurenDesperation", "davidRecordTampering"],
        suspicionChanges: { laurenMitchell: 16 },
      },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: { laurenMitchell: "Suspect" },
    tensionChange: 3,
  },
  ep5BeverlyMemory: {
    id: "ep5BeverlyMemory",
    title: "Beverly Remembers",
    focus: "Drawing Room",
    backgroundImage: assetMap.backgrounds.library,
    text:
      "Beverly sits with the posture of a woman held together by etiquette and caffeine. When Dana's name comes up, she does not look disgusted. She looks annoyed that she noticed something important too late.",
    dialogue: [
      { speaker: "Beverly Sullivan", text: "At check-in, Dana looked at Lauren like she had just found someone she had not forgiven." },
      { speaker: "Beverly Sullivan", text: "Lauren returned it for half a second. Then she became hospitable again. I almost admired it." },
      { speaker: "Gwen Shuter", text: "Why didn't you say anything?" },
      { speaker: "Beverly Sullivan", text: "Because Henry was humiliating me in real time and I was busy being human." },
    ],
    choices: [
      {
        label: "Let Beverly tell it in her own time",
        nextScene: "ep5ConnectionHub",
        clueUnlocks: ["beverlyRecognizedDana"],
        suspicionChanges: { laurenMitchell: 12 },
        effects: {
          memory: "beverly_shared_dana_recognition",
          characterTrustChanges: { beverlySullivan: 1 },
        },
      },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep5Realization: {
    id: "ep5Realization",
    title: "The Shape of It",
    focus: "Deduction Board",
    backgroundImage: assetMap.backgrounds.library,
    text:
      "Dana knew Lauren before Mitchell's Inn ever became a refuge. Ian found the thread. Riley followed it into the storm trying to get help. None of that proves murder by itself. It does make Lauren impossible to ignore.",
    dialogue: [
      { speaker: "David Paley", text: "Past connection. Leverage. Investigation. Panic. That is not a conviction, but it is a line." },
      { speaker: "Gwen Shuter", text: "And once you see the line, it keeps outlining her." },
      { speaker: "Candice Blanc", text: "For what it is worth, the guilty are rarely the only ones who look trapped." },
      { speaker: "Beverly Sullivan", text: "Do not confuse pressure with innocence. Some people only become elegant when cornered.", when: { hasClues: ["beverlyRecognizedDana"] } },
    ],
    choices: [
      {
        label: "Confront Lauren now",
        nextScene: "ep5ConfrontLauren",
        effects: {
          memory: "confronted_lauren_early_ep5",
          riskEvents: { finaleApproach: "confront" },
          characterTrustChanges: { laurenMitchell: -2, jamesMitchell: -1 },
        },
        tensionChange: 14,
      },
      {
        label: "Gather one more piece before the finale",
        nextScene: "ep5GatherMore",
        effects: {
          memory: "gathered_more_evidence_ep5",
          riskEvents: { finaleApproach: "gather" },
          characterTrustChanges: { laurenMitchell: -1 },
        },
        tensionChange: 6,
      },
    ],
    clueUnlocks: [],
    suspicionChanges: { laurenMitchell: 10, jamesMitchell: 4 },
    relationshipChanges: {},
    requiredClues: ["danaLeverageDraft", "fosterCareRecord", "rileyStormIntent", "laurenDesperation"],
    characterStatusChanges: { laurenMitchell: "Suspect" },
  },
  ep5ConfrontLauren: {
    id: "ep5ConfrontLauren",
    title: "Not Yet a Confession",
    focus: "Kitchen",
    backgroundImage: assetMap.backgrounds.kitchen,
    text:
      "Lauren does not deny knowing Dana. She denies your right to the whole story, which is somehow worse. James steps in too late to protect her and too fast to look uninvolved.",
    dialogue: [
      { speaker: "Lauren Mitchell", text: "You do not get to drag my childhood into the open because blood found my staircase." },
      { speaker: "David Paley", text: "Then stop answering like the past is the only thing at stake.", when: { roleIs: "david" } },
      { speaker: "Gwen Shuter", text: "You are grieving someone you hated. That is always complicated.", when: { roleIs: "gwen" } },
      { speaker: "James Mitchell", text: "Enough. If there is a finale to this farce, have it with evidence." },
    ],
    choices: [
      {
        label: "Pull back before Lauren breaks or bolts",
        nextScene: "ep5End",
      },
    ],
    clueUnlocks: [],
    suspicionChanges: { laurenMitchell: 12, jamesMitchell: 8 },
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: { laurenMitchell: "Suspect", jamesMitchell: "Suspect" },
    tensionChange: 6,
  },
  ep5GatherMore: {
    id: "ep5GatherMore",
    title: "One More Piece",
    focus: "Hidden Drawer",
    backgroundImage: assetMap.backgrounds.guest_room,
    text:
      "Inside Lauren's private desk drawer, under renovation invoices and apology notes she never sent, sits a keepsake box too sentimental to belong to money trouble alone.",
    dialogue: [
      { speaker: "Gwen Shuter", text: "People keep proof of what broke them. Even when they tell themselves they are saving it for strength.", when: { roleIs: "gwen" } },
      { speaker: "David Paley", text: "Not sentimental. Retained. Evidence people cannot bear to destroy.", when: { roleIs: "david" } },
      { speaker: "Candice Blanc", text: "You know a reveal is close when the objects get quieter." },
    ],
    choices: [
      {
        label: "Take the keepsake box and stop there",
        nextScene: "ep5End",
        clueUnlocks: ["laurenKeepsakeBox"],
        suspicionChanges: { laurenMitchell: 16, jamesMitchell: 6 },
        effects: { memory: "found_lauren_keepsake_box_ep5" },
      },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: { laurenMitchell: "Suspect" },
    tensionChange: 4,
  },
  ep5End: {
    id: "ep5End",
    title: "Foster Sisters",
    focus: "Final Confrontation Phase",
    backgroundImage: assetMap.backgrounds.staircase,
    cinematic: true,
    keyFocus: "Dana and Lauren were never strangers",
    text:
      "Dana Hart and Lauren Mitchell knew each other long before the storm, and someone has spent the entire weekend trying to keep that fact buried under snow, manners, and bodies.",
    dialogue: [
      { speaker: "Gwen Shuter", text: "This didn't start here... it started long before any of us arrived." },
      { speaker: "David Paley", text: "And someone has been trying to keep it buried ever since." },
      { speaker: "Case File", text: "Final Confrontation Phase unlocked." },
      { speaker: "Gwen Shuter", text: "If Riley went for help, then she was running toward the truth too.", when: { relationshipAtLeast: { trust_riley: 2 }, hasClues: ["rileyStormIntent"] } },
      { speaker: "David Paley", text: "We are close enough now that the wrong accusation could do the killer's work for them.", when: { hasClues: ["laurenKeepsakeBox"] } },
    ],
    choices: [
      {
        label: "Open Episode Select and Final Confrontation Phase",
        nextScene: "episodeCaseMenu",
        effects: {
          unlockEpisodes: ["episode05", "episode06"],
        },
      },
      {
        label: "Replay Episode 5",
        nextScene: "ep5AfterHenry",
        effects: { currentEpisode: 5 },
      },
    ],
    clueUnlocks: [],
    suspicionChanges: { laurenMitchell: 10, jamesMitchell: 4 },
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep6UnlockedPlaceholder: {
    id: "ep6UnlockedPlaceholder",
    title: "The Unwanted Truth",
    focus: "Final Build",
    backgroundImage: assetMap.backgrounds.staircase,
    cinematic: true,
    keyFocus: "The storm is finally thinning, and so are the lies",
    text:
      "Morning light pushes weakly through the windows for the first time in days. The storm is beginning to clear. Inside Mitchell's Inn, tension has nowhere left to go but forward.",
    dialogue: [
      { speaker: "David Paley", text: "This is the last clean moment before accusation turns into consequence." },
      { speaker: "Gwen Shuter", text: "Then let's stop pretending we're still gathering atmosphere." },
      { speaker: "Case File", text: "Episode 6 begins. Final accusations will determine who breaks, who is believed, and how much of the truth survives the morning." },
    ],
    choices: [
      {
        label: "Prepare the final case against the inn",
        nextScene: "ep6AccusationPhase",
        effects: { currentEpisode: 6, tensionChange: 8 },
      },
      { label: "Return to Episode Select", nextScene: "episodeCaseMenu" },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep6AccusationPhase: {
    id: "ep6AccusationPhase",
    title: "Final Accusation",
    focus: "Deduction Board",
    backgroundImage: assetMap.backgrounds.library,
    text:
      "The deduction board is no longer a thought exercise. For Dana Hart, Ian Beeton, and Henry Sullivan, you need a killer, motive, method, and key clue. The room will remember what you commit to.",
    dialogue: [
      { speaker: "Case File", text: "Use the deduction board to confirm all three formal accusations before proceeding." },
      { speaker: "Candice Blanc", text: "I adore a reveal, but only if the people in it deserve one." },
      { speaker: "James Mitchell", text: "Get on with it, then. Or stop pretending you came here for the truth." },
    ],
    choices: [
      {
        label: "Review the board again",
        nextScene: "ep6AccusationPhase",
      },
      {
        label: "Deliver the final accusations",
        nextScene: "ep6LaurenConfrontationTrue",
        when: { allCoreAccusationsConfirmed: true },
        nextSceneByOutcome: "finaleLauren",
      },
      {
        label: "Return to Episode Select",
        nextScene: "episodeCaseMenu",
      },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep6LaurenConfrontationTrue: {
    id: "ep6LaurenConfrontationTrue",
    title: "Lauren Cornered",
    focus: "The Staircase",
    backgroundImage: assetMap.backgrounds.staircase,
    cinematic: true,
    keyFocus: "Lauren finally stops pretending Dana was only a guest",
    text:
      "When you name Lauren Mitchell for Dana and Ian, the effect is instant. The room does not explode. It narrows. Lauren goes still in the precise way dangerous people do before they choose whether to confess or attack.",
    dialogue: [
      { speaker: "Lauren Mitchell", text: "Dana was my foster sister. You want the ugly version? Fine. She knew exactly what that history could cost me." },
      { speaker: "Lauren Mitchell", text: "She came here with leverage in one hand and pity in the other. I hated both." },
      { speaker: "David Paley", text: "Ian found the connection. Burning his laptop was not panic. It was containment.", when: { roleIs: "david" } },
      { speaker: "Gwen Shuter", text: "You didn't just fear losing the inn. You feared becoming that girl again, trapped in someone else's story.", when: { roleIs: "gwen" } },
      { speaker: "Lauren Mitchell", text: "I was never going back. Not for Dana. Not for anyone." },
    ],
    choices: [
      {
        label: "Hold Lauren there until Riley gets back",
        nextScene: "ep6RileyReturnWarm",
        nextSceneByOutcome: "finaleRiley",
        effects: { memory: "lauren_cornered_ep6", tensionChange: 10 },
      },
    ],
    clueUnlocks: [],
    suspicionChanges: { laurenMitchell: 20, jamesMitchell: 10 },
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: { laurenMitchell: "Suspect" },
  },
  ep6LaurenConfrontationWrong: {
    id: "ep6LaurenConfrontationWrong",
    title: "The Wrong Center",
    focus: "The Staircase",
    backgroundImage: assetMap.backgrounds.staircase,
    cinematic: true,
    keyFocus: "Lauren sees the room looking somewhere else",
    text:
      "Your accusation lands badly. People react, yes, but not with the cold recognition truth produces. Lauren looks shaken, then almost relieved, as though you have opened the wrong door while the real danger slips past in silk.",
    dialogue: [
      { speaker: "Lauren Mitchell", text: "You want a monster because grief is easier that way." },
      { speaker: "James Mitchell", text: "This is reckless. You are turning panic into theatre." },
      { speaker: "David Paley", text: "Something is off. The accusation has movement, but no final weight.", when: { roleIs: "david" } },
      { speaker: "Gwen Shuter", text: "The room flinches, but not in the right place. Wrong accusations have a different temperature.", when: { roleIs: "gwen" } },
      { speaker: "Candice Blanc", text: "There it is. The moment a false ending realizes it is only intermission." },
    ],
    choices: [
      {
        label: "Try to regain control before everything tilts",
        nextScene: "ep6RileyReturnCold",
        nextSceneByOutcome: "finaleRiley",
        effects: { memory: "wrong_center_ep6", tensionChange: 12 },
      },
    ],
    clueUnlocks: [],
    suspicionChanges: { matthewHutchinson: 8, bradleyMitchell: 8, laurenMitchell: 4 },
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep6RileyReturnWarm: {
    id: "ep6RileyReturnWarm",
    title: "Riley Returns",
    focus: "Front Doors",
    backgroundImage: assetMap.backgrounds.cover,
    cinematic: true,
    keyFocus: "Riley staggers in with police lights behind her",
    text:
      "The front doors burst open on wind and weak daylight. Riley stumbles in half-frozen, followed by two local officers and the kind of relief that hurts on impact.",
    dialogue: [
      { speaker: "Riley Shuter", text: "You all look terrible. I would mock you harder if I had more blood sugar." },
      { speaker: "Gwen Shuter", text: "Riley.", when: { relationshipAtLeast: { trust_riley: 2 } } },
      { speaker: "Riley Shuter", text: "I got to the ridge. I got help. And I found enough signal to send what Ian had already pieced together." },
      { speaker: "Riley Shuter", text: "Lauren and Dana knew each other from foster care. Ian was right. Dana was using it." },
      { speaker: "Officer Hale", text: "Continue. Carefully." },
    ],
    choices: [
      {
        label: "Listen as the last lie gives way",
        nextScene: "ep6BeverlyRevealObserved",
        nextSceneByOutcome: "finaleBeverly",
        effects: {
          memory: "riley_returned_with_help_ep6",
          characterStatusChanges: { rileyShuter: "Alive" },
          tensionChange: -6,
        },
      },
    ],
    clueUnlocks: [],
    suspicionChanges: { rileyShuter: 0, laurenMitchell: 10 },
    relationshipChanges: { trust_riley: 1 },
    requiredClues: [],
    characterStatusChanges: { rileyShuter: "Alive" },
  },
  ep6RileyReturnCold: {
    id: "ep6RileyReturnCold",
    title: "Riley Returns",
    focus: "Front Doors",
    backgroundImage: assetMap.backgrounds.cover,
    cinematic: true,
    keyFocus: "Help arrives with Riley, but not with comfort",
    text:
      "The doors fly open anyway. Riley makes it back with police, frostbitten and furious, carrying the kind of external truth that does not care whether the room earned it.",
    dialogue: [
      { speaker: "Riley Shuter", text: "I leave for one blizzard and you all decide to accuse each other like amateurs." },
      { speaker: "Gwen Shuter", text: "Are you hurt?", when: { relationshipAtLeast: { trust_riley: 1 } } },
      { speaker: "Riley Shuter", text: "Enough to remember it. Not enough to forget why I left." },
      { speaker: "Riley Shuter", text: "Ian's evidence pointed back to Dana and Lauren. He was right about that much, even if the rest of you have been improvising tragedy." },
      { speaker: "Officer Hale", text: "Whoever speaks next should make it count." },
    ],
    choices: [
      {
        label: "Face the final truth anyway",
        nextScene: "ep6BeverlyRevealMissed",
        nextSceneByOutcome: "finaleBeverly",
        effects: {
          memory: "riley_returned_distant_ep6",
          characterStatusChanges: { rileyShuter: "Alive" },
          tensionChange: -2,
        },
      },
    ],
    clueUnlocks: [],
    suspicionChanges: { laurenMitchell: 8, rileyShuter: 0 },
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: { rileyShuter: "Alive" },
  },
  ep6BeverlyRevealObserved: {
    id: "ep6BeverlyRevealObserved",
    title: "The Third Truth",
    focus: "The Parlor",
    backgroundImage: assetMap.backgrounds.library,
    cinematic: true,
    keyFocus: "Beverly's composure finally cracks in the right direction",
    text:
      "With Lauren's history exposed and Riley back, the room should settle. Instead it tilts again. Beverly's face empties out in a way Gwen has been dreading and David has been failing to explain away.",
    dialogue: [
      { speaker: "Beverly Sullivan", text: "Henry was not complicated. He was cruel in polished shoes." },
      { speaker: "Beverly Sullivan", text: "He humiliated me, confessed love for someone else, and still expected a civilized breakfast." },
      { speaker: "Riley Shuter", text: "My missing Ambien.", when: { hasClues: ["henryAmbienConnection", "rileyAmbien"] } },
      { speaker: "Beverly Sullivan", text: "Yes. Yours. He never tasted the bitterness because he never imagined I would finally stop forgiving him." },
      { speaker: "David Paley", text: "So Henry was separate. A second crime hidden inside the first panic." },
    ],
    choices: [
      {
        label: "Let the cases settle into their real shapes",
        nextScene: "ep6EndingPerfect",
        nextSceneByOutcome: "finaleEnding",
        effects: { memory: "beverly_confessed_ep6", tensionChange: -8 },
      },
    ],
    clueUnlocks: [],
    suspicionChanges: { beverlySullivan: 22 },
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: { beverlySullivan: "Suspect" },
  },
  ep6BeverlyRevealMissed: {
    id: "ep6BeverlyRevealMissed",
    title: "The Third Truth",
    focus: "The Parlor",
    backgroundImage: assetMap.backgrounds.library,
    cinematic: true,
    keyFocus: "Beverly is the truth nobody was watching closely enough",
    text:
      "The shock of Lauren's history clears just enough for another shape to emerge beside it. Henry's death does not fit the same hand. It fits humiliation, betrayal, and a woman no one watched because her pain was too elegant to be loud.",
    dialogue: [
      { speaker: "Beverly Sullivan", text: "You were all so busy hunting the dramatic sinner you forgot the wife in the corner." },
      { speaker: "Beverly Sullivan", text: "Henry wanted absolution after confession. He got chemistry instead." },
      { speaker: "Riley Shuter", text: "You used my Ambien.", when: { hasClues: ["henryAmbienConnection"] } },
      { speaker: "Beverly Sullivan", text: "I used the negligence of every person in this room." },
      { speaker: "Officer Hale", text: "That is enough, ma'am." },
    ],
    choices: [
      {
        label: "Watch the room absorb the final twist",
        nextScene: "ep6EndingWrong",
        nextSceneByOutcome: "finaleEnding",
        effects: { memory: "beverly_revealed_late_ep6", tensionChange: -4 },
      },
    ],
    clueUnlocks: [],
    suspicionChanges: { beverlySullivan: 24 },
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: { beverlySullivan: "Suspect" },
  },
  ep6EndingPerfect: {
    id: "ep6EndingPerfect",
    title: "Perfect Solve",
    focus: "Resolution",
    backgroundImage: assetMap.backgrounds.cover,
    cinematic: true,
    keyFocus: "Lauren for Dana and Ian, Beverly for Henry",
    text:
      "You name the inn's violence correctly. Lauren for Dana. Lauren for Ian. Beverly for Henry. The answers are not clean, but they are true, and truth finally has enough witnesses to survive.",
    dialogue: [
      { speaker: "Case File", text: "Perfect solve. All three cases are correctly identified." },
      { speaker: "Candice Blanc", text: "Disgusting. Beautiful. I hate that accuracy can look this good." },
      { speaker: "Matthew Hutchinson", text: "Dana still died. Somehow being right feels insulting." },
    ],
    choices: [
      {
        label: "See what survives the truth",
        nextScene: "ep6TrustEndingStrong",
        nextSceneByOutcome: "finaleTrust",
      },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep6EndingPartial: {
    id: "ep6EndingPartial",
    title: "Partial Solve",
    focus: "Resolution",
    backgroundImage: assetMap.backgrounds.cover,
    cinematic: true,
    keyFocus: "Lauren is caught, but Henry remains your blind spot",
    text:
      "You catch Lauren. Dana and Ian finally stop hiding behind inn gossip and coincidence. Henry, though, remains a wound you did not read in time, and that failure changes the moral balance of the morning.",
    dialogue: [
      { speaker: "Case File", text: "Partial solve. Lauren is correctly identified, but Henry's death was misread." },
      { speaker: "Riley Shuter", text: "Two out of three in a locked inn is still bleakly impressive." },
      { speaker: "Beverly Sullivan", text: "Imagine being seen almost clearly. I would not recommend it." },
    ],
    choices: [
      {
        label: "Face what the truth still costs",
        nextScene: "ep6TrustEndingStrong",
        nextSceneByOutcome: "finaleTrust",
      },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep6EndingWrong: {
    id: "ep6EndingWrong",
    title: "Wrong Accusation",
    focus: "Resolution",
    backgroundImage: assetMap.backgrounds.cover,
    cinematic: true,
    keyFocus: "Truth survives, but not because you carried it cleanly",
    text:
      "The truth comes out anyway, but not in the order you hoped and not because the room trusted your reading. Justice arrives messy, late, and with enough collateral feeling to haunt everyone who made it to daylight.",
    dialogue: [
      { speaker: "Case File", text: "Wrong accusation. The room reaches the truth through fallout instead of conviction." },
      { speaker: "James Mitchell", text: "I suspect none of us will ever romanticize closure again." },
      { speaker: "Candice Blanc", text: "Good. Closure is for bad books." },
    ],
    choices: [
      {
        label: "See what remains between you",
        nextScene: "ep6TrustEndingGuarded",
        nextSceneByOutcome: "finaleTrust",
      },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep6TrustEndingStrong: {
    id: "ep6TrustEndingStrong",
    title: "After the Accusations",
    focus: "Partnership",
    backgroundImage: assetMap.backgrounds.inn_exterior,
    text:
      "The storm has thinned to a pale drift. Outside, the road looks possible again. Inside, the person beside you matters almost as much as the cases you just survived.",
    dialogue: [
      { speaker: "David Paley", text: "You were impossible, occasionally reckless, and very good company at the end of the world.", when: { roleIs: "gwen" } },
      { speaker: "Gwen Shuter", text: "You say romance like it needs cross-examination.", when: { roleIs: "gwen" } },
      { speaker: "Gwen Shuter", text: "You trusted me when it stopped being convenient. I noticed.", when: { roleIs: "david" } },
      { speaker: "David Paley", text: "That sounds dangerously close to tenderness.", when: { roleIs: "david" } },
      { speaker: "Riley Shuter", text: "If either of you starts kissing in trauma lighting, I reserve the right to object." },
    ],
    choices: [
      {
        label: "Step into whatever comes next",
        nextScene: "ep6FinalScene",
      },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep6TrustEndingGuarded: {
    id: "ep6TrustEndingGuarded",
    title: "After the Accusations",
    focus: "Partnership",
    backgroundImage: assetMap.backgrounds.inn_exterior,
    text:
      "Morning arrives anyway. The road back to the world is reopening, but whatever stands between you and your partner is less certain. Truth was not enough to make everything graceful.",
    dialogue: [
      { speaker: "David Paley", text: "I do not know whether to thank you or keep my distance.", when: { roleIs: "gwen" } },
      { speaker: "Gwen Shuter", text: "Maybe do neither until we are somewhere with central heating.", when: { roleIs: "gwen" } },
      { speaker: "Gwen Shuter", text: "You were brilliant and exhausting, which feels dangerously memorable.", when: { roleIs: "david" } },
      { speaker: "David Paley", text: "That is the nicest indictment I have ever received.", when: { roleIs: "david" } },
      { speaker: "Riley Shuter", text: "Congratulations. You both survived, emotionally pending." },
    ],
    choices: [
      {
        label: "Leave the inn with the truth you earned",
        nextScene: "ep6FinalScene",
      },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ep6FinalScene: {
    id: "ep6FinalScene",
    title: "What Comes Next",
    focus: "The Road Back",
    backgroundImage: assetMap.backgrounds.inn_exterior,
    cinematic: true,
    keyFocus: "The storm is over, but not the work",
    text:
      "Police move through the inn. Statements begin. Bodies finally become cases instead of specters. For the first time since check-in, the mountain looks like it might let people leave.",
    dialogue: [
      { speaker: "Gwen Shuter", text: "We solved enough to keep the dead from being lied about. That has to count for something." },
      { speaker: "David Paley", text: "It does. It just never counts as peace." },
      { speaker: "Riley Shuter", text: "Good. Peace is terrible copy." },
      { speaker: "David Paley", text: "There is one more case waiting for me when this ends. My wife. Or rather, the story people built around her death.", when: { relationshipAtLeast: { trust_david: 1 }, roleIs: "gwen" } },
      { speaker: "Gwen Shuter", text: "Then maybe next time we start with coffee instead of a body.", when: { relationshipAtLeast: { trust_david: 1 }, roleIs: "gwen" } },
      { speaker: "Gwen Shuter", text: "You still have a case waiting, don't you? The one behind your eyes.", when: { relationshipAtLeast: { trust_gwen: 1 }, roleIs: "david" } },
      { speaker: "David Paley", text: "Yes. And I am beginning to suspect I would rather not face it alone.", when: { relationshipAtLeast: { trust_gwen: 1 }, roleIs: "david" } },
      { speaker: "Case File", text: "Season complete. The unwanted guest was never only one person." },
    ],
    choices: [
      { label: "Return to Episode Select", nextScene: "episodeCaseMenu" },
      { label: "Replay Episode 6", nextScene: "ep6UnlockedPlaceholder", effects: { currentEpisode: 6 } },
    ],
    clueUnlocks: [],
    suspicionChanges: {},
    relationshipChanges: {},
    requiredClues: [],
    characterStatusChanges: {},
  },
  ianDeathCinematic: {
    id: "ianDeathCinematic",
    title: "Future Death: Ian Beeton",
    focus: "Future Case",
    backgroundImage: imageAssets.innLobby,
    cinematic: true,
    keyFocus: "A cracked radio beside Ian's hand",
    text:
      "Future episode placeholder: Ian Beeton is found near the radio, the failed internet no longer the only severed connection.",
    dialogue: [
      { speaker: "Case File", text: "Ian's death event is prepared for a later episode." },
    ],
    choices: [
      { label: "Return to Case 01", nextScene: "case01Unlocked", deathEvent: "ianBeetonDeath" },
    ],
  },
  henryDeathCinematic: {
    id: "henryDeathCinematic",
    title: "Future Death: Henry Sullivan",
    focus: "Future Case",
    backgroundImage: imageAssets.guestRoom,
    cinematic: true,
    keyFocus: "Henry's signet ring on the boiler-room floor",
    text:
      "Future episode placeholder: Henry Sullivan's death will turn the inn's old machinery and older resentments into evidence.",
    dialogue: [
      { speaker: "Case File", text: "Henry's death event is prepared for a later episode." },
    ],
    choices: [
      { label: "Return to Case 01", nextScene: "case01Unlocked", deathEvent: "henrySullivanDeath" },
    ],
  },
};

gameData.seasonMystery = {
  id: "season01",
  title: "An Unwanted Guest",
  finalValidationEpisode: 6,
  episodes: {
    episode01: {
      number: 1,
      title: "Check-In",
      description:
        "Guests arrive at Mitchell's Inn, the storm closes in, and Dana Hart is found dead.",
      unlocked: true,
      mainMystery: "Dana Hart",
      startScene: "coldOpen",
    },
    episode02: {
      number: 2,
      title: "No Accident",
      description:
        "Dana's fall begins to look staged as the guests turn on each other.",
      unlocked: true,
      mainMystery: "Dana Hart",
      startScene: "ep2MorningAfter",
    },
    episode03: {
      number: 3,
      title: "The Body in the Library",
      description:
        "Ian Beeton's investigation ends violently among the books and ashes.",
      unlocked: true,
      mainMystery: "Ian Beeton",
      startScene: "ep3LockedIn",
    },
    episode04: {
      number: 4,
      title: "Missing",
      description:
        "Riley disappears, and the inn's locked rooms begin to feel less theoretical.",
      unlocked: true,
      mainMystery: "Riley Shuter Missing",
      startScene: "ep4MorningAfterIan",
    },
    episode05: {
      number: 5,
      title: "Foster Sisters",
      description:
        "The past that ties Dana to Lauren starts bleeding through the present.",
      unlocked: false,
      mainMystery: "Lauren and Dana",
      startScene: "ep5AfterHenry",
    },
    episode06: {
      number: 6,
      title: "The Unwanted Truth",
      description:
        "Every case, lie, and loyalty comes due inside Mitchell's Inn.",
      unlocked: false,
      mainMystery: "Final accusation",
      startScene: "ep6UnlockedPlaceholder",
    },
  },
  cases: {
    case01DanaHart: {
      caseNumber: "CASE 01",
      name: "Dana Hart",
      victimId: "danaHart",
      opensInEpisode: 1,
      description: "Dana Hart is found dead at the bottom of Mitchell's Inn stairs.",
      truth: {
        killer: "laurenMitchell",
        motive: "fosterSisterSecret",
        method: "stagedStaircaseFall",
        keyClue: "danaThreat",
      },
      redHerrings: [
        "matthewGrief",
        "bradleyDebt",
        "henryAttraction",
        "beverlyJealousy",
        "rileyAmbien",
      ],
    },
    case02IanBeeton: {
      caseNumber: "CASE 02",
      name: "Ian Beeton",
      victimId: "ianBeeton",
      opensInEpisode: 3,
      description: "Ian Beeton is murdered in the library and his laptop is burned.",
      truth: {
        killer: "laurenMitchell",
        motive: "privateInvestigator",
        method: "libraryMurderBurnedLaptop",
        keyClue: "ianEmails",
      },
      redHerrings: [
        "davidPast",
        "candiceStoryMaterial",
        "ianSuspiciousArrival",
        "bradleyDebt",
      ],
    },
    case03HenrySullivan: {
      caseNumber: "CASE 03",
      name: "Henry Sullivan",
      victimId: "henrySullivan",
      opensInEpisode: 5,
      description: "Henry Sullivan dies after a poisoned or spiked drink.",
      truth: {
        killer: "beverlySullivan",
        motive: "divorceAndAffair",
        method: "ambienSpikedDrink",
        keyClue: "rileyAmbien",
      },
      redHerrings: [
        "henryAttraction",
        "beverlyJealousy",
        "rileyPtsd",
        "rileyAmbien",
        "candiceStoryMaterial",
      ],
    },
    case04RileyMissing: {
      caseNumber: "CASE 04",
      name: "Riley Shuter Missing",
      victimId: "rileyShuter",
      opensInEpisode: 4,
      description: "Riley Shuter disappears inside Mitchell's Inn.",
      truth: {
        killer: "",
        motive: "",
        method: "missingPerson",
        keyClue: "rileyAmbien",
      },
      redHerrings: ["rileyPtsd", "rileyAmbien", "davidPast"],
    },
  },
  motives: {
    fosterSisterSecret: "Past secret",
    privateInvestigator: "Investigation",
    divorceAndAffair: "Divorce and affair",
    grief: "Grief",
    debt: "Debt",
    jealousy: "Jealousy",
    reputation: "Reputation",
    coverUp: "Cover-up",
    revenge: "Revenge",
  },
  methods: {
    stagedStaircaseFall: "Staged staircase fall",
    libraryMurderBurnedLaptop: "Library murder and burned laptop",
    ambienSpikedDrink: "Ambien-spiked drink",
    poison: "Poison",
    bluntForce: "Blunt force",
    stagedAccident: "Staged accident",
    unknown: "Unknown",
    missingPerson: "Missing person",
  },
  redHerrings: {
    matthewGrief: "Matthew's grief over Dana looks volatile enough to become motive.",
    bradleyDebt: "Bradley's gambling debt makes Dana's ring look like a solution.",
    henryAttraction: "Henry's attraction to Dana humiliates Beverly and implicates him.",
    beverlyJealousy: "Beverly's jealousy is obvious enough to be useful and dangerous.",
    davidPast: "David's past keeps intersecting with people who want to stay unnamed.",
    rileyPtsd: "Riley's PTSD and Ambien weaken what she can remember.",
    rileyAmbien: "Riley's missing Ambien can point away from the real hand using it.",
    candiceStoryMaterial: "Candice watches the murders like a novelist, not a guest.",
    ianSuspiciousArrival: "Ian arrives late with secrets and a too-convenient excuse.",
  },
  endings: {
    perfectSolve: {
      title: "Perfect Solve",
      condition:
        "Lauren is identified for Dana and Ian, Beverly is identified for Henry, and the core methods are correct.",
    },
    partialSolve: {
      title: "Partial Solve",
      condition:
        "Lauren is caught for the first two cases, but Beverly is missed.",
    },
    wrongAccusation: {
      title: "Wrong Accusation",
      condition:
        "The player centers the final accusation on the wrong person.",
    },
    trustEnding: {
      title: "Gwen/David Trust Ending",
      condition:
        "The ending tone changes based on trust and romance between Gwen and David.",
    },
  },
};

gameData.deduction = {
  murders: Object.fromEntries(
    Object.entries(gameData.seasonMystery.cases).map(([caseId, caseData]) => [
      caseId,
      {
        name: `${caseData.caseNumber} - ${caseData.name}`,
        description: caseData.description,
        opensInEpisode: caseData.opensInEpisode,
      },
    ]),
  ),
  motives: gameData.seasonMystery.motives,
  methods: gameData.seasonMystery.methods,
};

gameData.consequences = {
  trustThresholds: {
    veryLow: -3,
    low: -1,
    medium: 1,
    high: 3,
  },
  fates: {
    helpful: "May help the player with future clues.",
    obstructive: "May withhold information or misdirect.",
    dangerous: "May create risk events or volatile scenes.",
  },
};

gameData.tensionSystem = {
  max: 100,
  thresholds: {
    watchful: 0,
    sharp: 30,
    fractured: 60,
    panic: 80,
    critical: 100,
  },
  labels: {
    watchful: "Watchful",
    sharp: "Sharp",
    fractured: "Fractured",
    panic: "Panic",
    critical: "Critical",
  },
  perSceneIncrease: 1,
  bodyDiscoveryIncrease: 18,
  accusationIncrease: 8,
  trustDropMultiplier: 2,
  thresholdSuspicionShifts: {
    fractured: {
      matthewHutchinson: 4,
      beverlySullivan: 4,
      bradleyMitchell: 4,
      laurenMitchell: 4,
      jamesMitchell: 3,
      rileyShuter: 3,
      candiceBlanc: 3,
      davidPaley: 2,
    },
    panic: {
      matthewHutchinson: 6,
      beverlySullivan: 6,
      bradleyMitchell: 5,
      laurenMitchell: 5,
      jamesMitchell: 4,
      rileyShuter: 4,
      candiceBlanc: 4,
      davidPaley: 3,
    },
  },
  dialogueNotes: {
    sharp: "People start answering faster than they think, as if hesitation itself could be used against them.",
    fractured: "The room has gone brittle. Every sentence sounds like it might end in blame.",
    panic: "No one is really talking anymore. They are defending territory with words.",
    critical: "The inn feels one decision away from breaking open completely.",
  },
};

gameData.memoryPayoffSystem = {
  partnerTrustStrong: 4,
  partnerTrustBroken: -1,
  rileyBondStrong: 3,
  rileyBondWeak: 0,
  suspicionHeavy: 60,
  revealGateMemories: ["comforted_beverly_cocktail", "comforted_beverly_after_texts"],
  styles: {
    instinct: "Instinct-first",
    logic: "Logic-first",
    blended: "Blended",
  },
};

gameData.finalAccusationSystem = {
  coreCases: ["case01DanaHart", "case02IanBeeton", "case03HenrySullivan"],
  fieldWeights: {
    killer: 40,
    motive: 20,
    method: 20,
    keyClue: 20,
  },
  feedbackLabels: {
    correct: "Correct",
    partial: "Partially Correct",
    incorrect: "Incorrect",
  },
};

gameData.redHerringSystem = {
  note:
    "Red herrings are plausible alternative theories. They support suspicion but are never validated until the finale.",
  suspects: {
    matthewHutchinson: {
      falseMotive: "Grief, rage, and family pressure around Dana's engagement.",
      suspiciousBehavior:
        "Matthew argued violently with Dana, becomes volatile after Ian's reveal, and looks guilty because his anger has nowhere to go.",
      misleadingClues: ["danaBrokenHeel", "matthewMotherPayment", "privateInvestigatorReveal"],
      emotionalGrounding:
        "He loved Dana, resented being managed by his family, and cannot separate grief from humiliation.",
    },
    bradleyMitchell: {
      falseMotive: "Gambling debt and the financial value of Dana's ring.",
      suspiciousBehavior:
        "Bradley notices the engagement ring, hides debt records, and jokes when fear would be more appropriate.",
      misleadingClues: ["bradleyRingNotice", "bradleyLedger"],
      emotionalGrounding:
        "He is broke, ashamed, and used to charming his way out of consequences.",
    },
    henrySullivan: {
      falseMotive: "Attraction to Dana, secret affair, and a collapsing marriage.",
      suspiciousBehavior:
        "Henry watches Dana too closely, lies by omission, and later admits he wants a divorce.",
      misleadingClues: ["henryStaring", "henryTexts", "landingScuffMarks"],
      emotionalGrounding:
        "He wants to feel young and desired, and his vanity makes him careless.",
    },
    beverlySullivan: {
      falseMotive: "Jealousy, humiliation, and emotional instability.",
      suspiciousBehavior:
        "Beverly is publicly wounded by Henry's attention to Dana and becomes frighteningly composed after betrayal.",
      misleadingClues: ["beverlyHumiliation", "gwenBeverlyHumiliated", "henryTexts"],
      emotionalGrounding:
        "She has built her life around poise, and humiliation threatens the only armor she trusts.",
    },
    candiceBlanc: {
      falseMotive: "Turning tragedy into story material.",
      suspiciousBehavior:
        "Candice observes too closely, writes about the guests as suspects, and predicts escalation before others say it aloud.",
      misleadingClues: ["candiceManuscriptNotes", "hiddenLibraryKey"],
      emotionalGrounding:
        "She processes fear as narrative because stories are easier to control than people.",
    },
    ianBeeton: {
      falseMotive: "Secret investigation, mysterious arrival, and confidential emails.",
      suspiciousBehavior:
        "Ian arrives late, answers like a witness under oath, and hides that he was investigating Dana.",
      misleadingClues: ["ianEmails", "confidentialEmails", "piContract", "davidIanLegalInconsistency"],
      emotionalGrounding:
        "He knows secrecy is part of the job, but secrecy makes every truth sound rehearsed.",
    },
    davidPaley: {
      falseMotive: "Past accusation and a secret agenda around buying the inn.",
      suspiciousBehavior:
        "David arrives conveniently, keeps exits in view, and understands crime scenes too quickly for comfort.",
      misleadingClues: ["timelineContradiction", "davidIanLegalInconsistency", "brokenGenerator"],
      emotionalGrounding:
        "He has survived suspicion before, so he manages rooms like they might turn on him.",
    },
    rileyShuter: {
      falseMotive: "PTSD, Ambien use, and emotional volatility around Dana.",
      suspiciousBehavior:
        "Riley fights with Dana, loses time after taking Ambien, and remembers the night imperfectly.",
      misleadingClues: ["rileyAmbien", "danaPhoneNoSignal", "ambienPills"],
      emotionalGrounding:
        "Her instincts are sharp, but trauma and medication make her own certainty feel unstable.",
    },
  },
};

Object.assign(gameData.deduction.motives, {
  financialPressure: "Financial pressure",
  gamblingDebt: "Gambling debt",
  affairJealousy: "Affair or jealousy",
  storyMaterial: "Story material",
  secretAgenda: "Secret agenda",
  ptsdVolatility: "PTSD or volatility",
});

const characterStatuses = Object.fromEntries(
  Object.keys(gameData.characters).map((characterId) => [
    characterId,
    gameData.characters[characterId].status,
  ]),
);

const initialState = {
  currentScene: "titleScreen",
  currentEpisode: 1,
  resumeScene: "roleSelection",
  settings: {
    textSpeed: "standard",
    soundOn: true,
    hintsOn: false,
    confirmMajorChoices: true,
  },
  playerRole: "",
  dialogueIndex: 0,
  visitedScenes: [],
  collectedClues: [],
  triggeredDeathEvents: [],
  dialogueUnlocks: [],
  questionedSuspects: [],
  questioningRound: {
    active: false,
    maxQuestions: 0,
    hubScene: "",
    autoContinueScene: "",
  },
  characterStatuses,
  caseStatuses: {
    case01DanaHart: "Open",
    case02IanBeeton: "Locked",
    case03HenrySullivan: "Locked",
    case04RileyMissing: "Locked",
  },
  theories: Object.fromEntries(
    Object.keys(gameData.deduction.murders).map((murderId) => [
      murderId,
      {
        suspect: "",
        killer: "",
        motive: "",
        method: "",
        keyClue: "",
        submitted: false,
        submittedEpisode: null,
        accusationConfirmed: false,
        accusationEpisode: null,
        accusationResult: null,
      },
    ]),
  ),
  relationships: {
    trust_david: 0,
    trust_riley: 0,
    trust_gwen: 0,
    romance_david: 0,
    romance_gwen: 0,
  },
  characterTrust: Object.fromEntries(
    Object.keys(gameData.characters).map((characterId) => [characterId, 0]),
  ),
  memories: [],
  riskEvents: {},
  characterFates: Object.fromEntries(
    Object.keys(gameData.characters).map((characterId) => [characterId, "neutral"]),
  ),
  suspicion: Object.fromEntries(
    Object.keys(gameData.characters).map((characterId) => [characterId, 0]),
  ),
  tensionLevel: 0,
};

let gameState = structuredClone(initialState);

const elements = {
  gameShell: document.querySelector(".game-shell"),
  sceneImage: document.querySelector("#scene-image"),
  scenePanel: document.querySelector(".scene-panel"),
  characterPanel: document.querySelector(".character-panel"),
  choicePanel: document.querySelector(".choice-panel"),
  transitionOverlay: document.querySelector("#transition-overlay"),
  transitionLabel: document.querySelector("#transition-label"),
  confirmOverlay: document.querySelector("#confirm-overlay"),
  confirmMessage: document.querySelector("#confirm-message"),
  confirmAccept: document.querySelector("#confirm-accept"),
  confirmCancel: document.querySelector("#confirm-cancel"),
  sceneTitle: document.querySelector("#scene-title"),
  sceneText: document.querySelector("#scene-text"),
  sceneFocusObject: document.querySelector("#scene-focus-object"),
  dialogueLog: document.querySelector("#dialogue-log"),
  characterList: document.querySelector("#character-list"),
  clueList: document.querySelector("#clue-list"),
  deductionBoard: document.querySelector("#deduction-board"),
  choiceList: document.querySelector("#choice-list"),
  clueCount: document.querySelector("#clue-count"),
  currentFocus: document.querySelector("#current-focus"),
  relationshipSummary: document.querySelector("#relationship-summary"),
  roleSummary: document.querySelector("#role-summary"),
  questionsRemaining: document.querySelector("#questions-remaining"),
  tensionSummary: document.querySelector("#tension-summary"),
  tensionMeterFill: document.querySelector("#tension-meter-fill"),
};

let pendingConfirmation = null;

elements.confirmCancel.addEventListener("click", closeConfirmation);
elements.confirmAccept.addEventListener("click", () => {
  const callback = pendingConfirmation;
  closeConfirmation();
  callback?.();
});

function renderScene() {
  const scene = gameData.scenes[gameState.currentScene];
  applySceneEntryEffects(scene);
  applySettingsPresentation();

  const isTitleView =
    scene.customView === "titleScreen" || scene.customView === "titleSettings";
  elements.gameShell.classList.toggle("title-screen-shell", isTitleView);
  elements.characterPanel.hidden = isTitleView;
  elements.choicePanel.hidden = isTitleView;
  elements.sceneTitle.textContent = scene.title;
  elements.sceneText.textContent = scene.text;
  elements.scenePanel.classList.toggle("cinematic", Boolean(scene.cinematic));
  elements.sceneImage.style.backgroundImage = sceneBackground(scene.backgroundImage);
  elements.sceneImage.setAttribute("aria-label", scene.title);
  elements.sceneFocusObject.textContent = scene.keyFocus ?? "";
  elements.sceneFocusObject.hidden = !scene.keyFocus;
  elements.clueCount.textContent = gameState.collectedClues.length;
  elements.currentFocus.textContent = scene.focus;
  elements.relationshipSummary.textContent = `David ${gameState.relationships.trust_david} / Riley ${gameState.relationships.trust_riley}`;
  if (gameState.settings.hintsOn) {
    elements.relationshipSummary.parentElement.classList.add("has-tooltip");
    elements.relationshipSummary.parentElement.tabIndex = 0;
    elements.relationshipSummary.parentElement.dataset.tooltip = getTrustTooltip();
  } else {
    elements.relationshipSummary.parentElement.classList.remove("has-tooltip");
    elements.relationshipSummary.parentElement.removeAttribute("data-tooltip");
    elements.relationshipSummary.parentElement.removeAttribute("tabindex");
  }
  elements.roleSummary.textContent = getRoleLabel();
  elements.questionsRemaining.textContent = getQuestionsRemainingLabel();
  elements.tensionSummary.textContent = getTensionSummaryLabel();
  elements.tensionMeterFill.style.setProperty("--tension-progress", `${gameState.tensionLevel}%`);
  applyTensionPresentation();
  applyAmbientSoundHook(scene);

  if (!isTitleView && scene.id !== "episodeCaseMenu") {
    gameState.resumeScene = scene.id;
  }

  const dialogue = getAvailableDialogue(scene);

  if (scene.customView === "titleScreen") {
    renderTitleScreen(scene);
    return;
  }

  if (scene.customView === "titleSettings") {
    renderTitleSettings(scene);
    return;
  }

  renderCharacters();
  renderClues();
  renderDeductionBoard();

  if (scene.customView === "episodeCaseMenu") {
    renderEpisodeCaseMenu();
    renderChoices(scene.choices, []);
    return;
  }

  renderDialogue(dialogue);
  renderChoices(scene.choices, dialogue);
}

function renderTitleScreen(scene) {
  elements.dialogueLog.innerHTML = "";

  const wrapper = document.createElement("div");
  wrapper.className = "title-screen-view";

  const titleBlock = document.createElement("div");
  titleBlock.className = "title-screen-block";

  const title = document.createElement("h2");
  title.className = "title-screen-wordmark";
  title.textContent = scene.title;

  const blurb = document.createElement("p");
  blurb.className = "title-screen-blurb";
  blurb.textContent = scene.text;

  const version = document.createElement("p");
  version.className = "title-screen-version";
  version.textContent = scene.version ?? "v0.1.0";

  titleBlock.append(title, blurb, version);

  const menu = document.createElement("div");
  menu.className = "title-menu";

  menu.append(
    createTitleButton("New Game", () => {
      const preservedSettings = structuredClone(gameState.settings);
      gameState = structuredClone(initialState);
      gameState.settings = preservedSettings;
      gameState.currentScene = "roleSelection";
      renderScene();
    }),
    createTitleButton(
      "Continue",
      () => {
        gameState.currentScene = getContinueScene();
        renderScene();
      },
      { disabled: !hasProgress(), title: "No progress yet" },
    ),
    createTitleButton("Load Game", () => {}, {
      disabled: true,
      title: "Save and load will plug into this menu later",
    }),
    createTitleButton(
      "Case Files",
      () => {
        gameState.currentScene = "episodeCaseMenu";
        renderScene();
      },
      { disabled: !hasProgress(), title: "Locked until you begin the story" },
    ),
    createTitleButton("Settings", () => {
      gameState.currentScene = "titleSettings";
      renderScene();
    }),
  );

  wrapper.append(titleBlock, menu);
  elements.dialogueLog.append(wrapper);
}

function renderTitleSettings(scene) {
  elements.dialogueLog.innerHTML = "";

  const wrapper = document.createElement("div");
  wrapper.className = "title-screen-view settings-view";

  const block = document.createElement("div");
  block.className = "title-screen-block";

  const heading = document.createElement("h2");
  heading.className = "title-screen-wordmark settings";
  heading.textContent = scene.title;

  const blurb = document.createElement("p");
  blurb.className = "title-screen-blurb";
  blurb.textContent =
    "A few quiet controls for how the inn speaks to you, how loudly it breathes, and how much hand-holding you want while people lie beautifully.";

  const settingsList = document.createElement("div");
  settingsList.className = "title-settings-list";

  settingsList.append(
    createSettingsRow(
      "Text Speed",
      "Controls how quickly dialogue lines and scene transitions settle into place.",
      [
        createSettingsChip("Slow", gameState.settings.textSpeed === "slow", () => updateSetting("textSpeed", "slow")),
        createSettingsChip("Standard", gameState.settings.textSpeed === "standard", () => updateSetting("textSpeed", "standard")),
        createSettingsChip("Fast", gameState.settings.textSpeed === "fast", () => updateSetting("textSpeed", "fast")),
      ],
    ),
    createSettingsRow(
      "Sound",
      "Toggles the ambient wind and future sound hooks on the title screen and in scenes.",
      [
        createSettingsChip(gameState.settings.soundOn ? "On" : "Off", gameState.settings.soundOn, () =>
          updateSetting("soundOn", !gameState.settings.soundOn),
        ),
      ],
    ),
    createSettingsRow(
      "Hints",
      "Shows requirement notes and small guidance on choices, trust, suspicion, and clue cards.",
      [
        createSettingsChip(gameState.settings.hintsOn ? "On" : "Off", gameState.settings.hintsOn, () =>
          updateSetting("hintsOn", !gameState.settings.hintsOn),
        ),
      ],
    ),
    createSettingsRow(
      "Major Choice Confirm",
      "Adds a confirmation step before accusations, confrontations, and other hard turns.",
      [
        createSettingsChip(
          gameState.settings.confirmMajorChoices ? "On" : "Off",
          gameState.settings.confirmMajorChoices,
          () => updateSetting("confirmMajorChoices", !gameState.settings.confirmMajorChoices),
        ),
      ],
    ),
    createSettingsRow(
      "Reset Progress",
      "Clears story progress, clues, theories, and relationship state while keeping you at the title screen.",
      [
        createSettingsChip("Reset", false, () => requestResetProgress(), "danger"),
      ],
    ),
  );

  const version = document.createElement("p");
  version.className = "title-screen-version";
  version.textContent = scene.version ?? "v0.1.0";

  const actions = document.createElement("div");
  actions.className = "title-menu";
  actions.append(
    createTitleButton("Back", () => {
      gameState.currentScene = "titleScreen";
      renderScene();
    }),
    createTitleButton(
      "Open Case Files",
      () => {
        gameState.currentScene = "episodeCaseMenu";
        renderScene();
      },
      { disabled: !hasProgress(), title: "Locked until you begin the story" },
    ),
  );

  block.append(heading, blurb, settingsList, version);
  wrapper.append(block, actions);
  elements.dialogueLog.append(wrapper);
}

function createTitleButton(label, onClick, options = {}) {
  const button = document.createElement("button");
  button.className = "episode-launch title-menu-button";
  button.type = "button";
  button.textContent = label;
  button.disabled = Boolean(options.disabled);

  if (options.title) {
    button.title = options.title;
  }

  button.addEventListener("click", onClick);
  return button;
}

function updateSetting(key, value) {
  gameState.settings = {
    ...gameState.settings,
    [key]: value,
  };
  applySettingsPresentation();
}

function requestResetProgress() {
  openConfirmation(
    "Reset story progress, clues, theories, relationships, and case state? Your settings will stay as they are.",
    () => {
      const preservedSettings = structuredClone(gameState.settings);
      gameState = structuredClone(initialState);
      gameState.settings = preservedSettings;
      gameState.currentScene = "titleScreen";
      gameState.resumeScene = "roleSelection";
      renderScene();
    },
  );
}

function createSettingsRow(titleText, description, controls) {
  const row = document.createElement("div");
  row.className = "title-settings-row";

  const copy = document.createElement("div");
  copy.className = "title-settings-copy";

  const title = document.createElement("strong");
  title.textContent = titleText;

  const text = document.createElement("span");
  text.textContent = description;

  copy.append(title, text);

  const controlWrap = document.createElement("div");
  controlWrap.className = "title-settings-controls";
  controls.forEach((control) => controlWrap.append(control));

  row.append(copy, controlWrap);
  return row;
}

function createSettingsChip(label, isActive, onClick, extraClass = "") {
  const chip = document.createElement("button");
  chip.className = `settings-chip ${isActive ? "active" : ""} ${extraClass}`.trim();
  chip.type = "button";
  chip.textContent = label;
  chip.addEventListener("click", () => {
    onClick();
    renderScene();
  });
  return chip;
}

function renderDialogue(dialogue) {
  elements.dialogueLog.innerHTML = "";

  dialogue.slice(0, gameState.dialogueIndex).forEach((line) => {
    const dialogueLine = document.createElement("div");
    dialogueLine.className = `dialogue-line ${line.systemType === "tensionNote" ? "tension-note" : ""}`.trim();

    const speaker = document.createElement("span");
    speaker.className = "dialogue-speaker";
    speaker.textContent = line.speaker;

    const text = document.createElement("p");
    text.className = "dialogue-text";
    text.textContent = line.text;

    dialogueLine.append(speaker, text);
    elements.dialogueLog.append(dialogueLine);
  });
}

function renderEpisodeCaseMenu() {
  elements.dialogueLog.innerHTML = "";

  const menu = document.createElement("div");
  menu.className = "case-menu";

  const episodeSection = document.createElement("section");
  episodeSection.className = "menu-section";

  const episodeHeading = document.createElement("h2");
  episodeHeading.textContent = "Episodes";

  const episodeGrid = document.createElement("div");
  episodeGrid.className = "episode-grid";

  Object.entries(gameData.seasonMystery.episodes).forEach(([episodeId, episode]) => {
    episodeGrid.append(createEpisodeCard(episodeId, episode));
  });

  episodeSection.append(episodeHeading, episodeGrid);

  const caseSection = document.createElement("section");
  caseSection.className = "menu-section";

  const caseHeading = document.createElement("h2");
  caseHeading.textContent = "Case Files";

  const caseGrid = document.createElement("div");
  caseGrid.className = "case-file-grid";

  Object.entries(gameData.seasonMystery.cases).forEach(([caseId, caseData]) => {
    caseGrid.append(createCaseFileCard(caseId, caseData));
  });

  caseSection.append(caseHeading, caseGrid);
  menu.append(episodeSection, caseSection);
  elements.dialogueLog.append(menu);
}

function createEpisodeCard(episodeId, episode) {
  const card = document.createElement("article");
  card.className = `episode-card ${episode.unlocked ? "unlocked" : "locked"}`;

  const title = document.createElement("h3");
  title.textContent = `Episode ${episode.number}: ${episode.title}`;

  const description = document.createElement("p");
  description.className = "episode-description";
  description.textContent = episode.description;

  const meta = document.createElement("p");
  meta.className = "episode-meta";
  meta.textContent = `${episode.unlocked ? "Unlocked" : "Locked"} - ${episode.mainMystery}`;

  const progress = document.createElement("div");
  progress.className = "episode-progress";
  progress.style.setProperty("--progress", `${getEpisodeProgress(episodeId)}%`);

  const progressFill = document.createElement("div");
  progressFill.className = "episode-progress-fill";

  const progressLabel = document.createElement("span");
  progressLabel.textContent = `${getEpisodeProgress(episodeId)}%`;

  progress.append(progressFill, progressLabel);

  const button = document.createElement("button");
  button.className = "episode-launch";
  button.type = "button";
  button.textContent = episode.unlocked ? "Play" : "Locked";
  button.disabled = !episode.unlocked;
  button.addEventListener("click", () => {
    if (!episode.unlocked || !episode.startScene) {
      return;
    }
    transitionToScene(episode.startScene, {
      nextEpisode: episode.number,
      loadingLabel: `Episode ${episode.number} - ${episode.title}`,
      beforeNavigate: () => {
        if (episode.number === 2) {
          endQuestioningRound();
        }
      },
    });
  });

  card.append(title, description, meta, progress, button);
  return card;
}

function createCaseFileCard(caseId, caseData) {
  const character = gameData.characters[caseData.victimId];
  const theory = gameState.theories[caseId];
  const card = document.createElement("article");
  card.className = "case-file-card";

  const portrait = document.createElement("div");
  portrait.className = "case-file-portrait";
  portrait.style.backgroundImage = assetBackground(getCharacterImage(
    character,
    gameState.characterStatuses[caseData.victimId] ?? character.status,
  ), "character");

  const title = document.createElement("h3");
  title.textContent = `${caseData.caseNumber} - ${caseData.name}`;

  const facts = document.createElement("p");
  facts.className = "case-file-facts";
  facts.textContent = getKnownFacts(caseData).join(" ");

  const clues = document.createElement("p");
  clues.className = "case-file-clues";
  clues.textContent = `Clues: ${getCaseClues(caseData).join(", ") || "None collected"}`;

  const theoryText = document.createElement("p");
  theoryText.className = "case-file-theory";
  theoryText.textContent = `Theory: ${formatTheory(theory)}`;

  const button = document.createElement("button");
  button.className = "episode-launch";
  button.type = "button";
  button.textContent = isAccusableCase(caseId)
    ? theory.accusationConfirmed
      ? "Revise Accusation"
      : "Confirm Accusation"
    : theory.submitted
      ? "Revise Theory"
      : "Submit Theory";
  button.disabled = isAccusableCase(caseId) && !isTheoryComplete(theory);
  button.addEventListener("click", () => {
    const action = () => {
      if (isAccusableCase(caseId)) {
        confirmAccusation(caseId);
      } else {
        submitTheory(caseId);
      }
      renderScene();
    };

    if (gameState.settings.confirmMajorChoices && isAccusableCase(caseId)) {
      openConfirmation(
        `Confirm your formal accusation for ${caseData.name}? You can revise it later, but the room will react now.`,
        action,
      );
      return;
    }

    action();
  });

  card.append(portrait, title, facts, clues, theoryText, button);
  return card;
}

function renderCharacters() {
  elements.characterList.innerHTML = "";

  Object.entries(gameData.characters).forEach(([characterId, character]) => {
    const currentStatus =
      gameState.characterStatuses[characterId] ?? character.status;
    const statusClass = currentStatus.toLowerCase();
    const suspicionScore = gameState.suspicion[characterId] ?? 0;

    const card = document.createElement("article");
    card.className = `character-card ${statusClass} ${getSuspicionClass(suspicionScore)}`;
    card.style.setProperty("--suspicion", `${suspicionScore}%`);
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-expanded", "false");

    const portrait = document.createElement("div");
    portrait.className = "portrait";
    portrait.style.backgroundImage = assetBackground(
      getCharacterImage(character, currentStatus),
      currentStatus === "Dead" ? "death" : currentStatus === "Missing" ? "missing" : "character",
    );
    portrait.setAttribute("role", "img");
    portrait.setAttribute("aria-label", `${character.name} ${currentStatus} card`);

    const details = document.createElement("div");

    const name = document.createElement("p");
    name.className = "character-name";
    name.textContent = character.name;

    const status = document.createElement("span");
    status.className = `status ${statusClass}`;
    status.textContent = currentStatus;

    const suspicion = document.createElement("div");
    suspicion.className = "suspicion-meter";

    const suspicionLabel = document.createElement("span");
    suspicionLabel.className = "suspicion-label";
    suspicionLabel.textContent = "Suspicion";

    const suspicionValue = document.createElement("span");
    suspicionValue.className = "suspicion-value";
    suspicionValue.textContent = `${suspicionScore}`;

    const suspicionTrack = document.createElement("div");
    suspicionTrack.className = "suspicion-track";

    const suspicionFill = document.createElement("div");
    suspicionFill.className = "suspicion-fill";

    suspicionTrack.append(suspicionFill);
    if (gameState.settings.hintsOn) {
      suspicion.classList.add("has-tooltip");
      suspicion.tabIndex = 0;
      suspicion.dataset.tooltip = getSuspicionTooltip(character.name, suspicionScore);
    }
    suspicion.append(suspicionLabel, suspicionValue, suspicionTrack);

    const impression = document.createElement("p");
    impression.className = "character-impression";
    impression.textContent = character.firstImpression ?? "No first impression recorded.";

    card.addEventListener("click", () => toggleCharacterInspection(card));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleCharacterInspection(card);
      }
    });

    details.append(name, status, suspicion, impression);
    card.append(portrait, details);
    elements.characterList.append(card);
  });
}

function renderClues() {
  elements.clueList.innerHTML = "";

  if (gameState.collectedClues.length === 0) {
    const emptyState = document.createElement("p");
    emptyState.className = "empty-clues";
    emptyState.textContent = "No evidence collected yet.";
    elements.clueList.append(emptyState);
    return;
  }

  gameState.collectedClues.forEach((clueId) => {
    const clue = gameData.clues[clueId];

    if (!clue) {
      return;
    }

    const card = document.createElement("article");
    card.className = `clue-card ${getClueCardClass(clue)}`;
    card.style.setProperty("--clue-label", `"${getClueLabel(clue)}"`);
    if (gameState.settings.hintsOn) {
      card.classList.add("has-tooltip");
      card.tabIndex = 0;
      card.dataset.tooltip = getClueTooltip(clue);
    }

    const image = document.createElement("div");
    image.className = "clue-image";
    image.style.backgroundImage = clue.image
      ? assetBackground(clue.image, "clue")
      : assetBackground(assetFallbacks.clue, "clue");
    image.setAttribute("role", "img");
    image.setAttribute("aria-label", `${clue.name} clue`);

    const details = document.createElement("div");

    const name = document.createElement("p");
    name.className = "clue-name";
    name.textContent = clue.name;

    const label = document.createElement("span");
    label.className = "clue-type-label";
    label.textContent = getClueLabel(clue);

    const description = document.createElement("p");
    description.className = "clue-description";
    description.textContent = clue.description;

    const links = document.createElement("p");
    links.className = "clue-links";
    links.textContent = getAssociatedCharacterNames(clue).join(", ");

    details.append(label, name, description, links);
    card.append(image, details);
    elements.clueList.append(card);
  });
}

function getClueLabel(clue) {
  return clue.label ?? "Evidence";
}

function getClueCardClass(clue) {
  if (clue.type === "gwenInsight") {
    return "gwen-insight";
  }

  if (clue.type === "davidAnalysis") {
    return "david-analysis";
  }

  return "standard-evidence";
}

function renderDeductionBoard() {
  elements.deductionBoard.innerHTML = "";
  elements.deductionBoard.append(
    createReviewSection("Characters", getCharacterReviewItems()),
    createReviewSection("Clues", getClueReviewItems()),
    createReviewSection("Alternative Theories", getRedHerringReviewItems()),
    createReviewSection("Relationships", getRelationshipReviewItems()),
    createTheorySection(),
    createAccusationSummarySection(),
  );
}

function createReviewSection(title, items) {
  const section = document.createElement("section");
  section.className = "deduction-section";

  const heading = document.createElement("h3");
  heading.textContent = title;

  const list = document.createElement("div");
  list.className = "deduction-review-list";

  if (items.length === 0) {
    const empty = document.createElement("p");
    empty.className = "deduction-empty";
    empty.textContent = "No entries yet.";
    list.append(empty);
  } else {
    items.forEach((item) => {
      const row = document.createElement("p");
      row.className = "deduction-review-item";
      row.textContent = item;
      list.append(row);
    });
  }

  section.append(heading, list);
  return section;
}

function createTheorySection() {
  const section = document.createElement("section");
  section.className = "deduction-section theory-section";

  const heading = document.createElement("h3");
  heading.textContent = "Player Theories";
  section.append(heading);

  Object.entries(gameData.deduction.murders).forEach(([murderId, murder]) => {
    const theory = gameState.theories[murderId];
    const card = document.createElement("article");
    card.className = "theory-card";

    const title = document.createElement("p");
    title.className = "theory-title";
    title.textContent = murder.name;

    const description = document.createElement("p");
    description.className = "theory-description";
    description.textContent = murder.description;

    const submitStatus = document.createElement("p");
    submitStatus.className = "theory-submit-status";
    submitStatus.textContent = isAccusableCase(murderId)
      ? theory.accusationConfirmed
        ? `Accusation confirmed after Episode ${theory.accusationEpisode}`
        : isTheoryComplete(theory)
          ? "Ready to confirm accusation"
          : "Complete all fields to accuse"
      : theory.submitted
        ? `Submitted after Episode ${theory.submittedEpisode}`
        : "Unsubmitted";

    card.append(
      title,
      description,
      createTheorySelect(murderId, "suspect", "Suspect", getCharacterOptions(), theory.suspect),
      createTheorySelect(murderId, "killer", "Killer", getCharacterOptions(), theory.killer),
      createTheorySelect(murderId, "motive", "Motive", gameData.deduction.motives, theory.motive),
      createTheorySelect(murderId, "method", "Method", gameData.deduction.methods, theory.method),
      createTheorySelect(murderId, "keyClue", "Key clue", getClueOptions(), theory.keyClue),
      submitStatus,
      createSubmitTheoryButton(murderId),
    );

    section.append(card);
  });

  return section;
}

function createSubmitTheoryButton(murderId) {
  const button = document.createElement("button");
  button.className = "theory-submit";
  button.type = "button";
  const theory = gameState.theories[murderId];
  button.textContent = isAccusableCase(murderId)
    ? theory.accusationConfirmed
      ? "Revise Accusation"
      : "Confirm Accusation"
    : "Submit Theory";
  button.disabled = isAccusableCase(murderId) && !isTheoryComplete(theory);
  button.addEventListener("click", () => {
    const action = () => {
      if (isAccusableCase(murderId)) {
        confirmAccusation(murderId);
      } else {
        submitTheory(murderId);
      }
      renderDeductionBoard();
    };

    if (gameState.settings.confirmMajorChoices && isAccusableCase(murderId)) {
      openConfirmation(
        `Confirm this accusation for ${gameData.deduction.murders[murderId]?.name ?? "this case"}?`,
        action,
      );
      return;
    }

    action();
  });

  return button;
}

function createAccusationSummarySection() {
  const section = document.createElement("section");
  section.className = "deduction-section theory-section";

  const heading = document.createElement("h3");
  heading.textContent = "Formal Accusations";
  section.append(heading);

  const summary = evaluateFormalAccusations();

  const summaryText = document.createElement("p");
  summaryText.className = "theory-description";
  summaryText.textContent = summary.anyConfirmed
    ? `Accuracy ${summary.accuracyPercent}% across ${summary.confirmedCount} confirmed accusations.`
    : "Confirm an accusation to evaluate your case without revealing the hidden truth yet.";
  section.append(summaryText);

  summary.notes.forEach((note) => {
    const noteRow = document.createElement("p");
    noteRow.className = "deduction-review-item";
    noteRow.textContent = note;
    section.append(noteRow);
  });

  summary.caseBreakdown.forEach((result) => {
    const card = document.createElement("article");
    card.className = "theory-card";

    const title = document.createElement("p");
    title.className = "theory-title";
    title.textContent = result.caseLabel;

    const status = document.createElement("p");
    status.className = "theory-submit-status";
    status.textContent = result.confirmed
      ? `${result.feedbackLabel} - ${result.accuracyPercent}%`
      : "Unconfirmed";

    const consequence = document.createElement("p");
    consequence.className = "theory-description";
    consequence.textContent = result.confirmed
      ? result.consequenceText
      : "No formal accusation filed yet.";

    const fieldSummary = document.createElement("p");
    fieldSummary.className = "case-file-theory";
    fieldSummary.textContent = result.confirmed
      ? result.fieldSummary
      : "Choose a killer, motive, method, and key clue before confirming.";

    card.append(title, status, consequence, fieldSummary);
    section.append(card);
  });

  return section;
}

function createTheorySelect(murderId, field, label, options, selectedValue) {
  const wrapper = document.createElement("label");
  wrapper.className = "theory-field";

  const labelText = document.createElement("span");
  labelText.textContent = label;

  const select = document.createElement("select");
  select.value = selectedValue;

  const emptyOption = document.createElement("option");
  emptyOption.value = "";
  emptyOption.textContent = "Unassigned";
  select.append(emptyOption);

  Object.entries(options).forEach(([value, text]) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = text;
    select.append(option);
  });

  select.value = selectedValue;

  select.addEventListener("change", () => {
    updateTheory(murderId, field, select.value);
  });

  wrapper.append(labelText, select);
  return wrapper;
}

function renderChoices(choices, dialogue) {
  elements.choiceList.innerHTML = "";

  if (gameState.dialogueIndex < dialogue.length) {
    const continueButton = document.createElement("button");
    continueButton.className = "choice-button continue";
    continueButton.type = "button";
    continueButton.textContent = "Continue";
    continueButton.addEventListener("click", () => {
      gameState.dialogueIndex += 1;
      renderScene();
    });
    elements.choiceList.append(continueButton);
    return;
  }

  choices.forEach((choice) => {
    const disabledReason = getDisabledChoiceReason(choice);

    if (!isAvailable(choice) && !disabledReason) {
      return;
    }

    const button = document.createElement("button");
    button.className = "choice-button";
    button.type = "button";
    button.textContent = choice.label;
    button.disabled = Boolean(disabledReason);
    if (disabledReason) {
      button.title = disabledReason;
      button.classList.add("disabled-choice");
    }
    if (gameState.settings.hintsOn) {
      const hint = getChoiceHint(choice, disabledReason);
      if (hint) {
        button.classList.add("has-tooltip");
        button.dataset.tooltip = hint;
      }
    }
    button.addEventListener("click", () => handleChoice(choice));
    elements.choiceList.append(button);
  });
}

function getDisabledChoiceReason(choice) {
  if (
    gameState.questioningRound.active &&
    choice.when?.lacksQuestioned?.some((characterId) =>
      gameState.questionedSuspects.includes(characterId),
    )
  ) {
    return "Already questioned";
  }

  return "";
}

function getCharacterImage(character, status) {
  const imageKey = status.toLowerCase();
  return character.images[imageKey] ?? character.images.alive;
}

function toggleCharacterInspection(card) {
  const isExpanded = card.classList.toggle("expanded");
  card.setAttribute("aria-expanded", String(isExpanded));
}

function handleChoice(choice) {
  const proceed = () => {
    const previousEpisode = gameState.currentEpisode;
    const nextEpisode = choice.effects?.currentEpisode ?? previousEpisode;
    applyEffects(choice.effects);
    applyEffects(choice);
    const nextScene = getNextSceneAfterChoice(choice);
    transitionToScene(nextScene, {
      previousEpisode,
      nextEpisode,
      loadingLabel: getLoadingLabel(choice, nextScene),
    });
  };

  if (gameState.settings.confirmMajorChoices && isMajorChoice(choice)) {
    openConfirmation(getConfirmationMessage(choice), proceed);
    return;
  }

  proceed();
}

function getNextSceneAfterChoice(choice) {
  const remainingQuestions = getQuestionsRemaining();

  if (choice.nextSceneByOutcome) {
    return getOutcomeScene(choice.nextSceneByOutcome, choice.nextScene);
  }

  if (
    choice.nextScene === getQuestioningHubScene() &&
    gameState.questioningRound.active &&
    remainingQuestions <= 0 &&
    gameState.questioningRound.autoContinueScene
  ) {
    const nextScene = gameState.questioningRound.autoContinueScene;
    endQuestioningRound();
    return nextScene;
  }

  return choice.nextScene;
}

function transitionToScene(nextScene, options = {}) {
  const duration = getSceneTransitionDuration();
  const previousEpisode = options.previousEpisode ?? gameState.currentEpisode;
  const nextEpisode = options.nextEpisode ?? gameState.currentEpisode;
  const episodeChanged = nextEpisode !== previousEpisode;

  if (episodeChanged) {
    showLoadingOverlay(options.loadingLabel ?? "Loading next episode...");
  }

  elements.gameShell.classList.add("is-transitioning");

  window.setTimeout(() => {
    options.beforeNavigate?.();
    gameState.currentScene = nextScene;
    gameState.currentEpisode = nextEpisode;
    gameState.dialogueIndex = 0;
    renderScene();
    elements.gameShell.classList.remove("is-transitioning");

    if (episodeChanged) {
      window.setTimeout(hideLoadingOverlay, Math.max(180, duration));
    }
  }, Math.max(90, duration));
}

function showLoadingOverlay(label) {
  elements.transitionLabel.textContent = label;
  elements.transitionOverlay.hidden = false;
}

function hideLoadingOverlay() {
  elements.transitionOverlay.hidden = true;
}

function openConfirmation(message, onAccept) {
  pendingConfirmation = onAccept;
  elements.confirmMessage.textContent = message;
  elements.confirmOverlay.hidden = false;
  elements.confirmAccept.focus();
}

function closeConfirmation() {
  pendingConfirmation = null;
  elements.confirmOverlay.hidden = true;
}

function getOutcomeScene(outcomeKey, fallbackScene = "") {
  switch (outcomeKey) {
    case "finaleLauren":
      return getFinaleLaurenSceneId();
    case "finaleRiley":
      return getFinaleRileySceneId();
    case "finaleBeverly":
      return getFinaleBeverlySceneId();
    case "finaleEnding":
      return getFinaleEndingSceneId();
    case "finaleTrust":
      return getFinaleTrustSceneId();
    default:
      return fallbackScene;
  }
}

function isAccusableCase(caseId) {
  return gameData.finalAccusationSystem.coreCases.includes(caseId);
}

function isTheoryComplete(theory) {
  if (!theory) {
    return false;
  }

  return ["killer", "motive", "method", "keyClue"].every((field) => Boolean(theory[field]));
}

function getPartnerCharacterId() {
  if (gameState.playerRole === "david") {
    return "gwenShuter";
  }

  return "davidPaley";
}

function getPartnerRelationshipTrust() {
  if (gameState.playerRole === "david") {
    return gameState.relationships.trust_gwen + gameState.relationships.romance_gwen;
  }

  return gameState.relationships.trust_david + gameState.relationships.romance_david;
}

function getAccusationSupport(caseId, theory, truth) {
  const caseData = gameData.seasonMystery.cases[caseId];
  const collectedCaseClues = gameState.collectedClues.filter((clueId) =>
    gameData.clues[clueId]?.associatedCharacters.includes(caseData.victimId),
  );

  const theoryKeyClueCollected = gameState.collectedClues.includes(theory.keyClue);
  const truthKeyClueCollected = truth.keyClue
    ? gameState.collectedClues.includes(truth.keyClue)
    : false;

  return {
    collectedCaseClues,
    caseClueCount: collectedCaseClues.length,
    theoryKeyClueCollected,
    truthKeyClueCollected,
  };
}

function getAccusationFieldSummary(fieldResults, feedbackType) {
  if (feedbackType === "correct") {
    return "Your killer, motive, method, and anchor clue all hold together under pressure.";
  }

  if (feedbackType === "partial") {
    const missingFields = Object.entries(fieldResults)
      .filter(([, result]) => !result.correct && result.field !== "killer")
      .map(([, result]) => result.label.toLowerCase());

    if (missingFields.length === 0) {
      return "The heart of the accusation holds, but the room still tests the edges of it.";
    }

    return `Your central accusation lands, but the ${missingFields.join(", ")} still leave room for counterattack.`;
  }

  return "The accusation sounds sharper than the proof underneath it, and the room feels that gap immediately.";
}

function getAccusationConsequenceText(caseId, feedbackType, support, theory) {
  const partnerCharacterId = getPartnerCharacterId();
  const partnerName = gameData.characters[partnerCharacterId]?.name ?? "Your partner";
  const partnerTrust =
    (gameState.characterTrust[partnerCharacterId] ?? 0) + getPartnerRelationshipTrust();
  const trustBand = getTrustBand(partnerTrust);
  const memoryNotes = [];

  if (gameState.memories.includes("trusted_partner_ep3")) {
    memoryNotes.push(`${partnerName} stays with you when the room starts pushing back.`);
  } else if (gameState.memories.includes("suspected_partner_ep3")) {
    memoryNotes.push(`${partnerName} hears the accusation, but the old fracture is still there.`);
  }

  if (caseId === "case03HenrySullivan" && gameState.riskEvents.beverlyBreak !== "comforted") {
    memoryNotes.push("Beverly's grief still reads as chaos instead of signal.");
  }

  if (caseId === "case01DanaHart" && gameState.riskEvents.matthewInstability !== "contained") {
    memoryNotes.push("Matthew's volatility muddies the room and makes every accusation feel one beat from violence.");
  }

  if (caseId === "case03HenrySullivan" && gameState.relationships.trust_riley >= 3) {
    memoryNotes.push("Your bond with Riley gives weight to what others would dismiss as convenient noise.");
  }

  let baseText = "";

  if (feedbackType === "correct") {
    baseText = support.theoryKeyClueCollected
      ? "The theory lands with unnerving precision. Even people who hate the answer stop interrupting."
      : "The shape of your accusation is strong, but without the clue in hand it still feels half a step from daring.";
  } else if (feedbackType === "partial") {
    baseText = support.caseClueCount >= 2
      ? "People start to believe your direction, but the weak joints in the story give nervous liars somewhere to hide."
      : "You point the room toward danger, but not with enough force to close every escape hatch.";
  } else {
    baseText = support.caseClueCount >= 2
      ? "The accusation rattles the room and raises new defenses, but it does not settle on the truth cleanly."
      : "The accusation fractures the room without pinning it to anything solid, which gives the real threat more air.";
  }

  if (trustBand === "high") {
    baseText += ` ${partnerName} backs your read before the room can turn on you.`;
  } else if (trustBand === "low" || trustBand === "very low") {
    baseText += ` ${partnerName} does not cover the weak spots, and everyone notices.`;
  } else {
    baseText += ` ${partnerName} watches carefully, giving you just enough room to keep control.`;
  }

  if (!support.theoryKeyClueCollected && theory.keyClue) {
    baseText += " Your chosen clue is still more theory than leverage.";
  }

  if (memoryNotes.length > 0) {
    baseText += ` ${memoryNotes.join(" ")}`;
  }

  return baseText;
}

function evaluateAccusation(caseId) {
  const caseData = gameData.seasonMystery.cases[caseId];
  const theory = gameState.theories[caseId];

  if (!caseData || !theory || !isTheoryComplete(theory)) {
    return null;
  }

  const truth = caseData.truth;
  const { fieldWeights, feedbackLabels } = gameData.finalAccusationSystem;
  const fieldLabels = {
    killer: "Killer",
    motive: "Motive",
    method: "Method",
    keyClue: "Key Clue",
  };

  const fieldResults = Object.fromEntries(
    Object.keys(fieldWeights).map((field) => [
      field,
      {
        field,
        label: fieldLabels[field],
        correct: theory[field] === truth[field],
        weight: fieldWeights[field],
      },
    ]),
  );

  const accuracyPercent = Object.values(fieldResults).reduce(
    (total, result) => total + (result.correct ? result.weight : 0),
    0,
  );
  const feedbackType = Object.values(fieldResults).every((result) => result.correct)
    ? "correct"
    : fieldResults.killer.correct
      ? "partial"
      : "incorrect";
  const support = getAccusationSupport(caseId, theory, truth);

  return {
    caseId,
    caseLabel: `${caseData.caseNumber} - ${caseData.name}`,
    confirmed: true,
    feedbackType,
    feedbackLabel: feedbackLabels[feedbackType],
    accuracyPercent,
    fieldResults,
    fieldSummary: getAccusationFieldSummary(fieldResults, feedbackType),
    consequenceText: getAccusationConsequenceText(caseId, feedbackType, support, theory),
    support,
  };
}

function evaluateFormalAccusations() {
  const caseBreakdown = gameData.finalAccusationSystem.coreCases.map((caseId) => {
    const theory = gameState.theories[caseId];

    if (!theory?.accusationConfirmed) {
      return {
        caseId,
        caseLabel: gameData.deduction.murders[caseId]?.name ?? caseId,
        confirmed: false,
        feedbackType: "",
        feedbackLabel: "",
        accuracyPercent: 0,
        fieldSummary: "",
        consequenceText: "",
      };
    }

    return theory.accusationResult ?? evaluateAccusation(caseId);
  });

  const confirmedCases = caseBreakdown.filter((result) => result.confirmed);
  const accuracyPercent =
    confirmedCases.length > 0
      ? Math.round(
          confirmedCases.reduce((total, result) => total + result.accuracyPercent, 0) /
            confirmedCases.length,
        )
      : 0;
  const notes = [];

  if (confirmedCases.length > 0) {
    notes.push(
      "These evaluations describe how your accusations land inside the inn. The full truth still waits for the finale.",
    );
  }

  if (confirmedCases.some((result) => !result.support?.theoryKeyClueCollected)) {
    notes.push("At least one accusation is leaning on a clue you have named but not actually secured.");
  }

  const partnerCharacterId = getPartnerCharacterId();
  const partnerName = gameData.characters[partnerCharacterId]?.name ?? "Your partner";
  const partnerTrust =
    (gameState.characterTrust[partnerCharacterId] ?? 0) + getPartnerRelationshipTrust();

  if (confirmedCases.length > 0) {
    if (partnerTrust >= 3) {
      notes.push(`${partnerName} is inclined to support your accusations when the room pushes back.`);
    } else if (partnerTrust <= -1) {
      notes.push(`${partnerName} is not fully with you, which makes every weak accusation cost more.`);
    }
  }

  if (gameState.memories.includes("suspected_partner_ep3")) {
    notes.push("Your earlier suspicion of your partner still shapes how unified your case sounds.");
  }

  return {
    anyConfirmed: confirmedCases.length > 0,
    confirmedCount: confirmedCases.length,
    accuracyPercent,
    notes,
    caseBreakdown,
  };
}

function updateTheory(murderId, field, value) {
  if (!gameState.theories[murderId]) {
    return;
  }

  gameState.theories[murderId] = {
    ...gameState.theories[murderId],
    [field]: value,
    accusationConfirmed: false,
    accusationEpisode: null,
    accusationResult: null,
  };
}

function submitTheory(murderId) {
  if (!gameState.theories[murderId]) {
    return;
  }

  gameState.theories[murderId] = {
    ...gameState.theories[murderId],
    submitted: true,
    submittedEpisode: gameState.currentEpisode,
  };
}

function confirmAccusation(murderId) {
  if (!gameState.theories[murderId] || !isTheoryComplete(gameState.theories[murderId])) {
    return;
  }

  const evaluation = evaluateAccusation(murderId);

  gameState.theories[murderId] = {
    ...gameState.theories[murderId],
    submitted: true,
    submittedEpisode: gameState.currentEpisode,
    accusationConfirmed: true,
    accusationEpisode: gameState.currentEpisode,
    accusationResult: evaluation,
  };

  updateTension(gameData.tensionSystem.accusationIncrease, "formal accusation");
}

function updateCharacterStatus(characterId, status) {
  if (!gameData.characters[characterId]) {
    return;
  }

  gameState.characterStatuses = {
    ...gameState.characterStatuses,
    [characterId]: status,
  };
}

function startQuestioningRound(maxQuestions, hubSceneOrOptions = "", autoContinueScene = "") {
  const options =
    typeof hubSceneOrOptions === "object" && hubSceneOrOptions !== null
      ? hubSceneOrOptions
      : { hubScene: hubSceneOrOptions, autoContinueScene };

  gameState.questioningRound = {
    active: true,
    maxQuestions,
    hubScene: options.hubScene ?? "",
    autoContinueScene: options.autoContinueScene ?? "",
  };
  gameState.questionedSuspects = [];
}

function questionSuspect(characterId) {
  if (
    !gameData.characters[characterId] ||
    gameState.questionedSuspects.includes(characterId)
  ) {
    return;
  }

  if (gameState.questioningRound.active && getQuestionsRemaining() <= 0) {
    return;
  }

  gameState.questionedSuspects = [
    ...gameState.questionedSuspects,
    characterId,
  ];
}

function endQuestioningRound() {
  gameState.questioningRound = {
    active: false,
    maxQuestions: 0,
    hubScene: "",
    autoContinueScene: "",
  };
  gameState.questionedSuspects = [];
}

function applyEffects(effects = {}) {
  if (effects.reset) {
    const preservedSettings = structuredClone(gameState.settings);
    gameState = structuredClone(initialState);
    gameState.settings = preservedSettings;
    return;
  }

  const clueIds = [...(effects.clues ?? []), ...(effects.clueUnlocks ?? [])];

  if (clueIds.length > 0) {
    clueIds.forEach(collectClue);
  }

  const statusChanges = {
    ...(effects.statuses ?? {}),
    ...(effects.characterStatusChanges ?? {}),
  };

  if (Object.keys(statusChanges).length > 0) {
    Object.entries(statusChanges).forEach(([characterId, status]) => {
      updateCharacterStatus(characterId, status);
    });
  }

  if (effects.deathEvent) {
    triggerDeathEvent(effects.deathEvent);
  }

  if (effects.playerRole) {
    gameState.playerRole = effects.playerRole;
  }

  if (effects.currentEpisode) {
    gameState.currentEpisode = effects.currentEpisode;
  }

  if (effects.resetQuestioning) {
    endQuestioningRound();
  }

  if (effects.startQuestioningRound) {
    startQuestioningRound(
      effects.startQuestioningRound.maxQuestions,
      effects.startQuestioningRound.hubScene,
      effects.startQuestioningRound.autoContinueScene,
    );
  }

  if (effects.unlockEpisodes) {
    effects.unlockEpisodes.forEach((episodeId) => {
      if (gameData.seasonMystery.episodes[episodeId]) {
        gameData.seasonMystery.episodes[episodeId].unlocked = true;
      }
    });
  }

  if (effects.caseStatusChanges) {
    gameState.caseStatuses = {
      ...gameState.caseStatuses,
      ...effects.caseStatusChanges,
    };
  }

  if (effects.questionSuspect) {
    questionSuspect(effects.questionSuspect);
  }

  if (effects.memories) {
    rememberDecisions(effects.memories);
  }

  if (effects.memory) {
    rememberDecisions([effects.memory]);
  }

  if (effects.riskEvents) {
    gameState.riskEvents = {
      ...gameState.riskEvents,
      ...effects.riskEvents,
    };
  }

  if (effects.characterFates) {
    gameState.characterFates = {
      ...gameState.characterFates,
      ...effects.characterFates,
    };
  }

  if (effects.characterTrustChanges) {
    updateCharacterTrust(effects.characterTrustChanges);
  }

  if (Number.isFinite(effects.tensionChange)) {
    updateTension(effects.tensionChange, "scene effect");
  }

  if (Number.isFinite(effects.tensionChanges)) {
    updateTension(effects.tensionChanges, "scene effect");
  }

  const suspicionChanges = {
    ...(effects.suspicion ?? {}),
    ...(effects.suspicionChanges ?? {}),
  };

  if (Object.keys(suspicionChanges).length > 0) {
    updateSuspicion(suspicionChanges);
  }

  const relationshipChanges = {
    ...(effects.relationships ?? {}),
    ...(effects.relationshipChanges ?? {}),
  };

  if (Object.keys(relationshipChanges).length > 0) {
    Object.entries(relationshipChanges).forEach(([relationshipId, amount]) => {
      if (amount < 0) {
        updateTension(Math.abs(amount) * gameData.tensionSystem.trustDropMultiplier, "relationship drop");
      }

      gameState.relationships[relationshipId] =
        (gameState.relationships[relationshipId] ?? 0) + amount;
    });
  }
}

function rememberDecisions(memoryIds = []) {
  gameState.memories = [...new Set([...gameState.memories, ...memoryIds])];
}

function updateCharacterTrust(changes = {}) {
  Object.entries(changes).forEach(([characterId, amount]) => {
    if (!gameData.characters[characterId]) {
      return;
    }

    if (amount < 0) {
      updateTension(Math.abs(amount) * gameData.tensionSystem.trustDropMultiplier, "trust drop");
    }

    gameState.characterTrust[characterId] = clamp(
      (gameState.characterTrust[characterId] ?? 0) + amount,
      -5,
      5,
    );
  });
}

function applySceneEntryEffects(scene) {
  if (!scene || gameState.visitedScenes.includes(scene.id)) {
    return;
  }

  gameState.visitedScenes.push(scene.id);
  updateTension(gameData.tensionSystem.perSceneIncrease, "time passes");
  applyEffects({
    clueUnlocks: scene.clueUnlocks,
    suspicionChanges: scene.suspicionChanges,
    relationshipChanges: scene.relationshipChanges,
    characterStatusChanges: scene.characterStatusChanges,
    deathEvent: scene.deathEvent,
    tensionChange: scene.tensionChange,
  });
}

function triggerDeathEvent(deathEventId) {
  const deathEvent = gameData.deathEvents[deathEventId];

  if (!deathEvent || gameState.triggeredDeathEvents.includes(deathEventId)) {
    return;
  }

  gameState.triggeredDeathEvents.push(deathEventId);
  updateCharacterStatus(deathEvent.characterId, "Dead");
  updateSuspicion(deathEvent.suspicionEffects);
  updateTension(gameData.tensionSystem.bodyDiscoveryIncrease, "body discovered");

  gameState.dialogueUnlocks = [
    ...new Set([...gameState.dialogueUnlocks, ...(deathEvent.unlocks ?? [])]),
  ];
}

function collectClue(clueId) {
  if (!gameData.clues[clueId] || gameState.collectedClues.includes(clueId)) {
    return;
  }

  gameState.collectedClues.push(clueId);
  updateSuspicion(gameData.clues[clueId].suspicionEffects);
}

function updateSuspicion(changes = {}) {
  Object.entries(changes).forEach(([characterId, amount]) => {
    if (!gameData.characters[characterId]) {
      return;
    }

    gameState.suspicion[characterId] = clamp(
      (gameState.suspicion[characterId] ?? 0) + amount,
      0,
      100,
    );
  });
}

function updateTension(amount = 0, reason = "") {
  if (!amount) {
    return;
  }

  const previous = gameState.tensionLevel;
  const next = clamp(
    gameState.tensionLevel + amount,
    0,
    gameData.tensionSystem.max,
  );

  if (next === previous) {
    return;
  }

  gameState.tensionLevel = next;
  triggerTensionThresholdEffects(previous, next, reason);
}

function triggerTensionThresholdEffects(previous, next) {
  const previousBand = getTensionBand(previous);
  const nextBand = getTensionBand(next);

  if (previousBand === nextBand) {
    return;
  }

  if (
    next >= gameData.tensionSystem.thresholds.fractured &&
    previous < gameData.tensionSystem.thresholds.fractured
  ) {
    updateSuspicion(gameData.tensionSystem.thresholdSuspicionShifts.fractured);
    rememberDecisions(["tension_fractured"]);
  }

  if (
    next >= gameData.tensionSystem.thresholds.panic &&
    previous < gameData.tensionSystem.thresholds.panic
  ) {
    updateSuspicion(gameData.tensionSystem.thresholdSuspicionShifts.panic);
    rememberDecisions(["tension_panic"]);
    gameState.riskEvents = {
      ...gameState.riskEvents,
      panicState: "active",
    };
  }

  if (
    next >= gameData.tensionSystem.thresholds.critical &&
    previous < gameData.tensionSystem.thresholds.critical
  ) {
    rememberDecisions(["critical_tension_state"]);
    gameState.riskEvents = {
      ...gameState.riskEvents,
      preFinaleState: "active",
    };
  }
}

function getMostSuspiciousCharacter() {
  const [characterId, score] = Object.entries(gameState.suspicion).reduce(
    (highest, current) => (current[1] > highest[1] ? current : highest),
    ["", -1],
  );

  return {
    id: characterId,
    score,
    character: gameData.characters[characterId],
  };
}

function getFinaleEvaluation() {
  const validation = validateSeasonMystery();
  const caseResultsById = Object.fromEntries(
    validation.caseResults.map((result) => [result.caseId, result]),
  );
  const laurenCaught =
    caseResultsById.case01DanaHart?.killerCorrect &&
    caseResultsById.case02IanBeeton?.killerCorrect;

  return {
    validation,
    caseResultsById,
    endingId:
      validation.ending?.title === "Perfect Solve"
        ? "perfectSolve"
        : validation.ending?.title === "Partial Solve"
          ? "partialSolve"
          : "wrongAccusation",
    laurenCaught,
    henrySolved: isCoreCaseSolved(caseResultsById.case03HenrySullivan),
    payoff: validation.memoryPayoff,
  };
}

function getFinaleLaurenSceneId() {
  return getFinaleEvaluation().laurenCaught
    ? "ep6LaurenConfrontationTrue"
    : "ep6LaurenConfrontationWrong";
}

function getFinaleRileySceneId() {
  return getFinaleEvaluation().payoff.rileyOutcome === "reunion"
    ? "ep6RileyReturnWarm"
    : "ep6RileyReturnCold";
}

function getFinaleBeverlySceneId() {
  return getFinaleEvaluation().payoff.beverlyRevealMissed
    ? "ep6BeverlyRevealMissed"
    : "ep6BeverlyRevealObserved";
}

function getFinaleEndingSceneId() {
  const { endingId } = getFinaleEvaluation();

  if (endingId === "perfectSolve") {
    return "ep6EndingPerfect";
  }

  if (endingId === "partialSolve") {
    return "ep6EndingPartial";
  }

  return "ep6EndingWrong";
}

function getFinaleTrustSceneId() {
  return getFinaleEvaluation().payoff.partnerOutcome === "strong"
    ? "ep6TrustEndingStrong"
    : "ep6TrustEndingGuarded";
}

function validateSeasonMystery() {
  if (gameState.currentEpisode < gameData.seasonMystery.finalValidationEpisode) {
    return {
      locked: true,
      reason: "Final validation unlocks in Episode 6.",
    };
  }

  const accusationSummary = evaluateFormalAccusations();
  const caseResults = Object.entries(gameData.seasonMystery.cases).map(([caseId, caseData]) => {
    const theory = gameState.theories[caseId];
    const truth = caseData.truth;
    const evaluated = isAccusableCase(caseId)
      ? theory.accusationResult ?? evaluateAccusation(caseId)
      : null;

    return {
      caseId,
      killerCorrect: evaluated
        ? evaluated.fieldResults.killer.correct
        : theory.killer === truth.killer,
      motiveCorrect: evaluated
        ? evaluated.fieldResults.motive.correct
        : theory.motive === truth.motive,
      methodCorrect: evaluated
        ? evaluated.fieldResults.method.correct
        : theory.method === truth.method,
      keyClueCorrect: evaluated
        ? evaluated.fieldResults.keyClue.correct
        : theory.keyClue === truth.keyClue,
    };
  });

  return {
    locked: false,
    caseResults,
    accusationSummary,
    memoryPayoff: getMemoryPayoffProfile(),
    ending: getSeasonEnding(caseResults),
  };
}

function getSeasonEnding(caseResults) {
  const resultByCase = Object.fromEntries(
    caseResults.map((result) => [result.caseId, result]),
  );
  const danaSolved = isCoreCaseSolved(resultByCase.case01DanaHart);
  const ianSolved = isCoreCaseSolved(resultByCase.case02IanBeeton);
  const henrySolved = isCoreCaseSolved(resultByCase.case03HenrySullivan);

  if (danaSolved && ianSolved && henrySolved) {
    return getTrustAdjustedEnding("perfectSolve");
  }

  if (danaSolved && ianSolved && !henrySolved) {
    return getTrustAdjustedEnding("partialSolve");
  }

  return gameData.seasonMystery.endings.wrongAccusation;
}

function isCoreCaseSolved(result) {
  return Boolean(
    result?.killerCorrect &&
      result?.motiveCorrect &&
      result?.methodCorrect &&
      result?.keyClueCorrect,
  );
}

function getTrustAdjustedEnding(endingId) {
  const ending = gameData.seasonMystery.endings[endingId];
  const partnerTrust =
    gameState.relationships.trust_david + gameState.relationships.trust_gwen;
  const romance =
    gameState.relationships.romance_david + gameState.relationships.romance_gwen;
  const payoff = getMemoryPayoffProfile();

  return {
    ...ending,
    trustVariant:
      partnerTrust >= 4 || romance >= 4
        ? gameData.seasonMystery.endings.trustEnding
        : null,
    memoryPayoff: payoff,
    consequenceNotes: getEndingConsequenceNotes(payoff),
  };
}

function getEndingConsequenceNotes(payoff = getMemoryPayoffProfile()) {
  const notes = [];

  if (gameState.memories.includes("trusted_partner_ep3")) {
    notes.push("The final partnership is steadier because you chose trust under pressure.");
  }

  if (gameState.memories.includes("suspected_partner_ep3")) {
    notes.push("The final partnership carries fractures from the library-night accusation.");
  }

  if (gameState.riskEvents.matthewInstability === "contained") {
    notes.push("Matthew is less dangerous because you intervened before his grief became violence.");
  }

  if (gameState.riskEvents.beverlyBreak === "comforted") {
    notes.push("Beverly is more likely to reveal pain instead of weaponizing it.");
  }

  if (payoff.partnerOutcome === "strong") {
    notes.push(`${payoff.partnerName} stays beside you when the truth turns ugly.`);
  } else if (payoff.partnerOutcome === "fractured") {
    notes.push(`${payoff.partnerName} does not fully meet you at the end, and the distance changes the tone of everything.`);
  }

  if (payoff.rileyOutcome === "reunion") {
    notes.push("Riley's return carries warmth instead of suspicion because you kept reaching for her.");
  } else if (payoff.rileyOutcome === "distant") {
    notes.push("Riley's arc resolves at arm's length, with too much left unsaid.");
  }

  if (payoff.truthRevealOutcome === "partial") {
    notes.push("Some of the truth remains buried because you never made the right emotional door feel safe to open.");
  } else if (payoff.truthRevealOutcome === "full") {
    notes.push("You get the fuller truth because the people holding it finally believe you can bear it.");
  }

  if (payoff.mostSuspectedCharacterName) {
    notes.push(`Your attention kept circling ${payoff.mostSuspectedCharacterName}, which colored how the room learned to react to you.`);
  }

  return notes;
}

function getMemoryPayoffProfile() {
  const partnerCharacterId = getPartnerCharacterId();
  const partnerName = gameData.characters[partnerCharacterId]?.name ?? "Your partner";
  const partnerTrust = getPartnerRelationshipTrust() + (gameState.characterTrust[partnerCharacterId] ?? 0);
  const rileyTrust = gameState.relationships.trust_riley + (gameState.characterTrust.rileyShuter ?? 0);
  const mostTrusted = getMostTrustedCharacter();
  const mostSuspected = getMostSuspiciousCharacter();
  const reasoningStyle = getReasoningStyle();
  const emotionalDecisions = getKeyEmotionalDecisions();
  const truthRevealOutcome = getTruthRevealOutcome(rileyTrust, emotionalDecisions);
  const payoffConfig = gameData.memoryPayoffSystem;

  return {
    partnerName,
    partnerTrust,
    partnerOutcome:
      partnerTrust >= payoffConfig.partnerTrustStrong
        ? "strong"
        : partnerTrust <= payoffConfig.partnerTrustBroken
          ? "fractured"
          : "guarded",
    rileyTrust,
    rileyOutcome:
      rileyTrust >= payoffConfig.rileyBondStrong &&
      gameState.riskEvents.rileyFate !== "endangered"
        ? "reunion"
        : rileyTrust <= payoffConfig.rileyBondWeak
          ? "distant"
          : "uncertain",
    mostTrustedCharacterId: mostTrusted.id,
    mostTrustedCharacterName: mostTrusted.name,
    mostSuspectedCharacterId: mostSuspected.id,
    mostSuspectedCharacterName: mostSuspected.character?.name ?? "",
    keyEmotionalDecisions: emotionalDecisions,
    reasoningStyle,
    truthRevealOutcome,
    beverlyRevealMissed:
      !emotionalDecisions.includes("comfortedBeverly") &&
      !emotionalDecisions.includes("stayedWithBeverly"),
    characterReactionTone: getCharacterReactionTone(partnerTrust, mostSuspected.id, truthRevealOutcome),
  };
}

function getMostTrustedCharacter() {
  const scores = Object.fromEntries(
    Object.keys(gameData.characters).map((characterId) => [characterId, gameState.characterTrust[characterId] ?? 0]),
  );

  scores.davidPaley =
    (scores.davidPaley ?? 0) +
    gameState.relationships.trust_david +
    gameState.relationships.romance_david;
  scores.gwenShuter =
    (scores.gwenShuter ?? 0) +
    gameState.relationships.trust_gwen +
    gameState.relationships.romance_gwen;
  scores.rileyShuter =
    (scores.rileyShuter ?? 0) +
    gameState.relationships.trust_riley;

  const [id, score] = Object.entries(scores).reduce(
    (highest, current) => (current[1] > highest[1] ? current : highest),
    ["", -Infinity],
  );

  return {
    id,
    score,
    name: gameData.characters[id]?.name ?? "",
  };
}

function getReasoningStyle() {
  const gwenInsightCount = gameState.collectedClues.filter(
    (clueId) => gameData.clues[clueId]?.type === "gwenInsight",
  ).length;
  const davidAnalysisCount = gameState.collectedClues.filter(
    (clueId) => gameData.clues[clueId]?.type === "davidAnalysis",
  ).length;

  if (gameState.playerRole === "gwen" && gwenInsightCount >= davidAnalysisCount) {
    return gameData.memoryPayoffSystem.styles.instinct;
  }

  if (gameState.playerRole === "david" && davidAnalysisCount >= gwenInsightCount) {
    return gameData.memoryPayoffSystem.styles.logic;
  }

  return gameData.memoryPayoffSystem.styles.blended;
}

function getKeyEmotionalDecisions() {
  const decisions = [];

  if (
    gameState.memories.includes("comforted_beverly_cocktail") ||
    gameState.memories.includes("comforted_beverly_after_texts")
  ) {
    decisions.push("comfortedBeverly");
  }

  if (
    gameState.riskEvents.beverlyBreak === "comforted" ||
    gameState.riskEvents.beverlyBreak === "comforted_again" ||
    gameState.riskEvents.beverlyBreak === "confided"
  ) {
    decisions.push("stayedWithBeverly");
  }

  if (gameState.memories.includes("trusted_partner_ep3")) {
    decisions.push("trustedPartner");
  }

  if (gameState.memories.includes("suspected_partner_ep3")) {
    decisions.push("suspectedPartner");
  }

  if (gameState.memories.includes("protected_riley_ambien_truth")) {
    decisions.push("protectedRiley");
  }

  if (gameState.riskEvents.matthewInstability === "contained") {
    decisions.push("intervenedForMatthew");
  }

  if (gameState.riskEvents.matthewInstability === "worsened") {
    decisions.push("ignoredMatthew");
  }

  if (gameState.riskEvents.rileyFate === "hopeful") {
    decisions.push("believedRiley");
  }

  if (gameState.riskEvents.rileyFate === "endangered") {
    decisions.push("doubtedRiley");
  }

  return decisions;
}

function getTruthRevealOutcome(rileyTrust, emotionalDecisions) {
  const hasBeverlyAccess =
    emotionalDecisions.includes("comfortedBeverly") ||
    emotionalDecisions.includes("stayedWithBeverly");
  const trustedPartner = emotionalDecisions.includes("trustedPartner");

  if (hasBeverlyAccess && trustedPartner && rileyTrust >= gameData.memoryPayoffSystem.rileyBondStrong) {
    return "full";
  }

  if (!hasBeverlyAccess || emotionalDecisions.includes("suspectedPartner")) {
    return "partial";
  }

  return "guarded";
}

function getCharacterReactionTone(partnerTrust, mostSuspectedCharacterId, truthRevealOutcome) {
  if (truthRevealOutcome === "partial") {
    return "withheld";
  }

  if (partnerTrust <= gameData.memoryPayoffSystem.partnerTrustBroken) {
    return "fractured";
  }

  if (
    mostSuspectedCharacterId &&
    ["davidPaley", "gwenShuter", "rileyShuter"].includes(mostSuspectedCharacterId)
  ) {
    return "defensive";
  }

  return "open";
}

function getSuspicionClass(score) {
  if (score >= 75) {
    return "suspicion-critical";
  }

  if (score >= 50) {
    return "suspicion-high";
  }

  if (score >= 25) {
    return "suspicion-medium";
  }

  return "suspicion-low";
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function getAvailableDialogue(scene) {
  const dialogue = (scene.dialogue ?? []).filter(isAvailable);
  const tensionNote = getTensionDialogueNote(scene);

  if (tensionNote) {
    return [...dialogue, tensionNote];
  }

  return dialogue;
}

function isAvailable(item) {
  const conditions = {
    ...(item.when ?? {}),
  };

  if (item.requiredPlayerRole) {
    conditions.roleIs = item.requiredPlayerRole;
  }

  if (item.requiredClues) {
    conditions.hasClues = [
      ...(conditions.hasClues ?? []),
      ...item.requiredClues,
    ];
  }

  if (
    conditions.relationshipAtLeast &&
    !hasMinimumValues(gameState.relationships, conditions.relationshipAtLeast)
  ) {
    return false;
  }

  if (
    conditions.relationshipBelow &&
    !hasValuesBelow(gameState.relationships, conditions.relationshipBelow)
  ) {
    return false;
  }

  if (
    conditions.suspicionAtLeast &&
    !hasMinimumValues(gameState.suspicion, conditions.suspicionAtLeast)
  ) {
    return false;
  }

  if (
    conditions.trustAtLeast &&
    !hasMinimumValues(gameState.characterTrust, conditions.trustAtLeast)
  ) {
    return false;
  }

  if (
    conditions.trustBelow &&
    !hasValuesBelow(gameState.characterTrust, conditions.trustBelow)
  ) {
    return false;
  }

  if (
    conditions.hasClues &&
    !conditions.hasClues.every((clueId) => gameState.collectedClues.includes(clueId))
  ) {
    return false;
  }

  if (
    conditions.lacksClues &&
    !conditions.lacksClues.every(
      (clueId) => !gameState.collectedClues.includes(clueId),
    )
  ) {
    return false;
  }

  if (
    conditions.deathEventTriggered &&
    !conditions.deathEventTriggered.every((deathEventId) =>
      gameState.triggeredDeathEvents.includes(deathEventId),
    )
  ) {
    return false;
  }

  if (
    conditions.dialogueUnlocked &&
    !conditions.dialogueUnlocked.every((unlockId) =>
      gameState.dialogueUnlocks.includes(unlockId),
    )
  ) {
    return false;
  }

  if (
    conditions.hasMemories &&
    !conditions.hasMemories.every((memoryId) => gameState.memories.includes(memoryId))
  ) {
    return false;
  }

  if (
    conditions.lacksMemories &&
    !conditions.lacksMemories.every(
      (memoryId) => !gameState.memories.includes(memoryId),
    )
  ) {
    return false;
  }

  if (
    conditions.riskEvents &&
    !Object.entries(conditions.riskEvents).every(
      ([riskId, value]) => gameState.riskEvents[riskId] === value,
    )
  ) {
    return false;
  }

  if (conditions.roleIs && gameState.playerRole !== conditions.roleIs) {
    return false;
  }

  if (
    Number.isFinite(conditions.questionCountBelow) &&
    gameState.questionedSuspects.length >= conditions.questionCountBelow
  ) {
    return false;
  }

  if (
    Number.isFinite(conditions.questionCountAtLeast) &&
    gameState.questionedSuspects.length < conditions.questionCountAtLeast
  ) {
    return false;
  }

  if (
    conditions.lacksQuestioned &&
    !conditions.lacksQuestioned.every(
      (characterId) => !gameState.questionedSuspects.includes(characterId),
    )
  ) {
    return false;
  }

  if (
    conditions.hasQuestioned &&
    !conditions.hasQuestioned.every((characterId) =>
      gameState.questionedSuspects.includes(characterId),
    )
  ) {
    return false;
  }

  if (
    Number.isFinite(conditions.tensionAtLeast) &&
    gameState.tensionLevel < conditions.tensionAtLeast
  ) {
    return false;
  }

  if (
    Number.isFinite(conditions.tensionBelow) &&
    gameState.tensionLevel >= conditions.tensionBelow
  ) {
    return false;
  }

  if (
    conditions.allCoreAccusationsConfirmed &&
    !gameData.finalAccusationSystem.coreCases.every(
      (caseId) => gameState.theories[caseId]?.accusationConfirmed,
    )
  ) {
    return false;
  }

  return true;
}

function getRoleLabel() {
  if (gameState.playerRole === "gwen") {
    return "Gwen / Instinct";
  }

  if (gameState.playerRole === "david") {
    return "David / Logic";
  }

  return "Unchosen";
}

function applyTensionPresentation() {
  const band = getTensionBand();
  document.body.dataset.tensionBand = band;
  document.body.dataset.soundIntensity = band;
  elements.scenePanel.dataset.tensionBand = band;
}

function applyAmbientSoundHook(scene) {
  document.body.dataset.ambientSound =
    gameState.settings.soundOn ? scene?.ambientSound ?? "" : "muted";
}

function applySettingsPresentation() {
  document.body.dataset.hints = gameState.settings.hintsOn ? "on" : "off";
  document.body.dataset.sound = gameState.settings.soundOn ? "on" : "off";
  document.documentElement.style.setProperty(
    "--scene-transition-ms",
    `${getSceneTransitionDuration()}ms`,
  );
  document.documentElement.style.setProperty(
    "--text-reveal-ms",
    `${getTextRevealDuration()}ms`,
  );
}

function getTensionBand(level = gameState.tensionLevel) {
  const { thresholds } = gameData.tensionSystem;

  if (level >= thresholds.critical) {
    return "critical";
  }

  if (level >= thresholds.panic) {
    return "panic";
  }

  if (level >= thresholds.fractured) {
    return "fractured";
  }

  if (level >= thresholds.sharp) {
    return "sharp";
  }

  return "watchful";
}

function getTensionSummaryLabel() {
  const band = getTensionBand();
  return `${gameState.tensionLevel} - ${gameData.tensionSystem.labels[band]}`;
}

function getSceneTransitionDuration() {
  switch (gameState.settings.textSpeed) {
    case "slow":
      return 380;
    case "fast":
      return 140;
    default:
      return 240;
  }
}

function getTextRevealDuration() {
  switch (gameState.settings.textSpeed) {
    case "slow":
      return 320;
    case "fast":
      return 120;
    default:
      return 220;
  }
}

function getTensionDialogueNote(scene) {
  if (!scene || scene.cinematic) {
    return null;
  }

  const band = getTensionBand();

  if (band === "watchful") {
    return null;
  }

  const note = gameData.tensionSystem.dialogueNotes[band];

  if (!note) {
    return null;
  }

  return {
    speaker: "The Inn",
    text: note,
    systemType: "tensionNote",
  };
}

function getQuestionsRemaining() {
  if (!gameState.questioningRound.active) {
    return 0;
  }

  return Math.max(
    0,
    gameState.questioningRound.maxQuestions - gameState.questionedSuspects.length,
  );
}

function getQuestionsRemainingLabel() {
  if (!gameState.questioningRound.active) {
    return "None";
  }

  return `${getQuestionsRemaining()} / ${gameState.questioningRound.maxQuestions}`;
}

function hasProgress() {
  return (
    gameState.visitedScenes.length > 0 ||
    gameState.collectedClues.length > 0 ||
    gameState.triggeredDeathEvents.length > 0 ||
    gameState.currentEpisode > 1
  );
}

function getContinueScene() {
  if (
    gameState.currentScene &&
    !["titleScreen", "titleSettings"].includes(gameState.currentScene)
  ) {
    return gameState.currentScene;
  }

  return gameState.resumeScene || "roleSelection";
}

function isMajorChoice(choice) {
  return Boolean(
    choice.nextSceneByOutcome ||
      choice.effects?.unlockEpisodes?.length ||
      choice.effects?.deathEvent ||
      choice.deathEvent ||
      choice.effects?.caseStatusChanges ||
      choice.effects?.currentEpisode ||
      choice.tensionChange >= 10 ||
      choice.effects?.tensionChange >= 10 ||
      /confront|deliver|final|accus/i.test(choice.label),
  );
}

function getConfirmationMessage(choice) {
  if (/deliver the final accusations/i.test(choice.label)) {
    return "Deliver your final accusations now? The room will react immediately.";
  }

  if (/confront/i.test(choice.label)) {
    return "Confronting someone now may sharply change trust, tension, and the next scene. Continue?";
  }

  if (/open case/i.test(choice.label) || choice.nextSceneByOutcome) {
    return "This choice pushes the story into a major turn. Continue?";
  }

  return "This is a major choice and may strongly affect suspicion, trust, or ending outcomes. Continue?";
}

function getLoadingLabel(choice, nextScene) {
  const targetScene = gameData.scenes[nextScene];
  if (choice.effects?.currentEpisode) {
    return `Episode ${choice.effects.currentEpisode} - ${targetScene?.title ?? "Loading"}`;
  }

  return targetScene?.title ?? "Loading...";
}

function getChoiceHint(choice, disabledReason = "") {
  if (disabledReason) {
    return disabledReason;
  }

  const notes = [];

  if (choice.requiredClues?.length) {
    notes.push(`Needs clues: ${choice.requiredClues.map(getClueName).join(", ")}`);
  }

  if (choice.requiredPlayerRole) {
    notes.push(`Role-specific: ${choice.requiredPlayerRole === "gwen" ? "Gwen" : "David"}`);
  }

  if (choice.when?.relationshipAtLeast) {
    notes.push("Requires stronger trust to appear.");
  }

  if (choice.when?.trustAtLeast) {
    notes.push("Needs enough character trust.");
  }

  if (choice.when?.tensionAtLeast) {
    notes.push(`Only appears at higher tension.`);
  }

  if (choice.when?.tensionBelow) {
    notes.push(`Disappears if tension rises too far.`);
  }

  if (isMajorChoice(choice)) {
    notes.push("Major choice.");
  }

  return notes.join(" ");
}

function getClueName(clueId) {
  return gameData.clues[clueId]?.name ?? clueId;
}

function getClueTooltip(clue) {
  const names = getAssociatedCharacterNames(clue);
  return `${clue.description}${names.length ? ` Linked to: ${names.join(", ")}.` : ""}`;
}

function getSuspicionTooltip(characterName, suspicionScore) {
  const band =
    suspicionScore >= 75
      ? "Critical suspicion"
      : suspicionScore >= 50
        ? "High suspicion"
        : suspicionScore >= 25
          ? "Raised suspicion"
          : "Low suspicion";
  return `${characterName}: ${band}. Score ${suspicionScore} out of 100.`;
}

function getTrustTooltip() {
  return "Tracks how much David or Riley currently trust your judgment. Higher trust tends to open warmer scenes, steadier alliances, and stronger endings.";
}

function getQuestioningHubScene() {
  return gameState.questioningRound.hubScene;
}

function getAssociatedCharacterNames(clue) {
  return clue.associatedCharacters
    .map((characterId) => gameData.characters[characterId]?.name)
    .filter(Boolean);
}

function getCharacterOptions() {
  return Object.fromEntries(
    Object.entries(gameData.characters).map(([characterId, character]) => [
      characterId,
      character.name,
    ]),
  );
}

function getClueOptions() {
  return Object.fromEntries(
    Object.entries(gameData.clues).map(([clueId, clue]) => [clueId, clue.name]),
  );
}

function getEpisodeProgress(episodeId) {
  const episode = gameData.seasonMystery.episodes[episodeId];

  if (!episode.unlocked) {
    return 0;
  }

  if (gameState.currentEpisode > episode.number) {
    return 100;
  }

  if (
    episode.number === 1 &&
    gameState.triggeredDeathEvents.includes("danaHartDeath")
  ) {
    return 100;
  }

  if (
    episode.number === 2 &&
    gameState.caseStatuses.case01DanaHart === "Murder confirmed"
  ) {
    return 100;
  }

  if (
    episode.number === 3 &&
    gameState.triggeredDeathEvents.includes("ianBeetonDeath")
  ) {
    return 100;
  }

  if (
    episode.number === 4 &&
    gameState.triggeredDeathEvents.includes("henrySullivanDeath")
  ) {
    return 100;
  }

  if (episode.number === gameState.currentEpisode && gameState.visitedScenes.length > 0) {
    return Math.min(95, Math.round(gameState.visitedScenes.length * 5));
  }

  return 0;
}

function getKnownFacts(caseData) {
  const facts = [caseData.description];
  const status = gameState.characterStatuses[caseData.victimId];
  const caseId = Object.entries(gameData.seasonMystery.cases).find(
    ([, currentCase]) => currentCase === caseData,
  )?.[0];
  const caseStatus = gameState.caseStatuses[caseId];

  if (caseStatus) {
    facts.push(`Case status: ${caseStatus}.`);
  }

  if (status === "Dead") {
    facts.push("Status: deceased.");
  } else if (status === "Missing") {
    facts.push("Status: missing.");
  } else {
    facts.push("Status: not yet confirmed.");
  }

  return facts;
}

function getCaseClues(caseData) {
  return gameState.collectedClues
    .filter((clueId) =>
      gameData.clues[clueId]?.associatedCharacters.includes(caseData.victimId),
    )
    .map((clueId) => gameData.clues[clueId].name);
}

function formatTheory(theory) {
  const killer = gameData.characters[theory.killer]?.name ?? "No killer selected";
  const motive = gameData.deduction.motives[theory.motive] ?? "no motive";
  const method = gameData.deduction.methods[theory.method] ?? "no method";
  const keyClue = gameData.clues[theory.keyClue]?.name ?? "no key clue";

  return `${killer} / ${motive} / ${method} / ${keyClue}`;
}

function getCharacterReviewItems() {
  return Object.entries(gameData.characters).map(([characterId, character]) => {
    const status = gameState.characterStatuses[characterId];
    const suspicion = gameState.suspicion[characterId] ?? 0;
    return `${character.name} - ${status}, suspicion ${suspicion}`;
  });
}

function getClueReviewItems() {
  return gameState.collectedClues
    .map((clueId) => gameData.clues[clueId]?.name)
    .filter(Boolean);
}

function getRedHerringReviewItems() {
  const supportedTheories = Object.entries(gameData.redHerringSystem.suspects)
    .map(([characterId, redHerring]) => {
      const collectedSupport = redHerring.misleadingClues.filter((clueId) =>
        gameState.collectedClues.includes(clueId),
      );

      if (collectedSupport.length === 0) {
        return null;
      }

      const characterName = gameData.characters[characterId]?.name ?? characterId;
      const clueNames = collectedSupport
        .map((clueId) => gameData.clues[clueId]?.name)
        .filter(Boolean)
        .join(", ");
      const supportLabel =
        collectedSupport.length >= 2 ? "supported theory" : "weak theory";

      return `${characterName} - ${supportLabel}: ${redHerring.falseMotive} Behavior: ${redHerring.suspiciousBehavior} Support found: ${clueNames}.`;
    })
    .filter(Boolean);

  if (supportedTheories.length === 0) {
    return [
      "No alternative theories are supported yet. Red herrings will appear here as suspicious clues are collected.",
    ];
  }

  return [
    "These theories are plausible, emotionally grounded, and unconfirmed.",
    ...supportedTheories,
  ];
}

function getRelationshipReviewItems() {
  const relationshipItems = Object.entries(gameState.relationships).map(([relationshipId, value]) => {
    const label = relationshipId
      .replace("trust_", "Trust: ")
      .replace(/\b\w/g, (letter) => letter.toUpperCase());
    return `${label} ${value}`;
  });

  const trustItems = Object.entries(gameState.characterTrust)
    .filter(([, value]) => value !== 0)
    .map(([characterId, value]) => {
      const name = gameData.characters[characterId]?.name ?? characterId;
      return `${name}: ${getTrustBand(value)} trust (${value})`;
    });

  const memoryItems = gameState.memories.map((memoryId) =>
    `Memory: ${formatMemory(memoryId)}`,
  );

  const riskItems = Object.entries(gameState.riskEvents).map(([riskId, value]) =>
    `Risk: ${formatMemory(riskId)} is ${value}`,
  );

  const fateItems = Object.entries(gameState.characterFates)
    .filter(([, fate]) => fate !== "neutral")
    .map(([characterId, fate]) => {
      const name = gameData.characters[characterId]?.name ?? characterId;
      return `${name}: ${fate}`;
    });

  return [...relationshipItems, ...trustItems, ...memoryItems, ...riskItems, ...fateItems];
}

function getTrustBand(value) {
  const { trustThresholds } = gameData.consequences;

  if (value <= trustThresholds.veryLow) {
    return "very low";
  }

  if (value <= trustThresholds.low) {
    return "low";
  }

  if (value >= trustThresholds.high) {
    return "high";
  }

  return "medium";
}

function formatMemory(memoryId) {
  return memoryId
    .replace(/_/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function hasMinimumValues(source, requirements) {
  return Object.entries(requirements).every(
    ([key, minimum]) => (source[key] ?? 0) >= minimum,
  );
}

function hasValuesBelow(source, requirements) {
  return Object.entries(requirements).every(
    ([key, maximum]) => (source[key] ?? 0) < maximum,
  );
}

renderScene();
