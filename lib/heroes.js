export const ROLES = [
  { id: "marksman", label: "Nişancı" },
  { id: "mage", label: "Büyücü" },
  { id: "assassin", label: "Suikastçı" },
  { id: "fighter", label: "Savaşçı" },
  { id: "tank", label: "Tank" },
  { id: "support", label: "Destek" }
];

export const EMBLEMS = [
  {
    "id": "common",
    "name": "Genel Amblem",
    "desc": "Temel bonuslar: Hibrit Yenilenme +12.00 · Sağlık +275.00 · Uyumlu Saldırı +22.00",
    "talent": "Quantum Charge",
    "talentDesc": "Temel vuruşlar can yenileme ve hız kazandırır."
  },
  {
    "id": "tank",
    "name": "Tank Amblemi",
    "desc": "Temel bonuslar: Sağlık +500 · hybrid defens +10.00 · hp regen +4.00",
    "talent": "Concussive Blast",
    "talentDesc": "Temel vuruşlar yakınındaki rakiplere alan hasarı verir."
  },
  {
    "id": "assassin",
    "name": "Suikastçı Amblemi",
    "desc": "Temel bonuslar: adaptive penetration +14.00 · Uyumlu Saldırı +10.00 · movement speed +3.00%",
    "talent": "Killing Spree",
    "talentDesc": "Öldürme veya asistte can yenilenmesi ve hız kazanırsınız."
  },
  {
    "id": "mage",
    "name": "Büyücü Amblemi",
    "desc": "Temel bonuslar: Büyü Gücü +30.00 · cooldown reduction +5.00% · magic penetration +8.00",
    "talent": "Lethal Ignition",
    "talentDesc": "Düşük canlı hedefe ek gerçek hasar uygular."
  },
  {
    "id": "fighter",
    "name": "Savaşçı Amblemi",
    "desc": "Temel bonuslar: spell vamp +10.00% · Uyumlu Saldırı +22.00 · hybrid defense +6.00",
    "talent": "Brave Smite",
    "talentDesc": "Hasar vermek can yenilenmesi sağlar."
  },
  {
    "id": "support",
    "name": "Destek Amblemi",
    "desc": "Temel bonuslar: healing effect +12.00% · cooldown reduction +10.00% · moevement speed +6.00%",
    "talent": "Temporal Reign",
    "talentDesc": "Ultimate bekleme süresi azalır."
  },
  {
    "id": "marksman",
    "name": "Nişancı Amblemi",
    "desc": "Temel bonuslar: attack speed +15.00% · Uyumlu Saldırı +16.00 · lifesteal +5.00%",
    "talent": "War Cry",
    "talentDesc": "Hareketli savaşta saldırı gücü kazanırsınız."
  }
];

export const HEROES = [
  {
    "slug": "aamon",
    "name": "Aamon",
    "title": "Orman",
    "role": "assassin",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 2,
      "control": 2
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/aamon.png",
    "strengths": [
      "Tek hedefi hızlı avlar",
      "Rotasyon ve baskın gücü yüksektir"
    ],
    "weaknesses": [
      "Önden başlatılırsa fokuslanır",
      "Kalabalık kontrolle durdurulur"
    ],
    "emblem": "assassin",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Invisible Armor",
        "desc": "Conceal BuffFor generations, the Invisible Armor has been used as the symbol of the greatest power in House Paxley.Aamon enters the Camouflage state each time he hits an enemy with a skill, during which he cannot be targeted, restores 25 (+15% Total Magic Power) (+Aamon's 3% Lost HP) HP every 0.6 seconds, and gains 60% extra Movement…"
      },
      {
        "key": "Skill 1",
        "name": "Soul Shards",
        "desc": "Passive: Aamon charges his armor each time he casts a skill or hits an enemy with a skill or enhanced Basic Attack. At 5 charges, Aamon throws [6] shards at the target on his next attack, each shard dealing 40–100 (+15% Total Magic Power) Magic Damage. The shards will then scatter around the target.Active: Aamon throws a shard at a…"
      },
      {
        "key": "Skill 2",
        "name": "Slayer Shards",
        "desc": "Conceal DamageAamon throws a shard forward, dealing 120-220 (+50% Total Magic Power) Magic Damage to the first non-minion enemy hit and slowing them by 50% for 2 seconds. The shard will then return to Aamon immediately.If the shard fails to hit an enemy, it will return to Aamon after a short delay and allow him to enter the Camouflage…"
      },
      {
        "key": "Ult",
        "name": "Endless Shards",
        "desc": "Aamon throws all shards at a designated enemy and slows them by 30% for 1.5 seconds. After a short delay, the shards will fly to the enemy's location again, each dealing 90–110 (+24% Total Magic Power)–150–180 (+40% Total Magic Power) Magic Damage.The number of shards increases with Aamon's armor charges and the shards on the ground…"
      }
    ],
    "build": {
      "spell": "Retribution",
      "emblems": [
        "Custom Magic Emblem",
        "Thrill",
        "Bargain Hunter",
        "Impure Rage"
      ],
      "items": [
        "Arcane Boots",
        "Feather of Heaven",
        "Genius Wand",
        "Holy Crystal",
        "Star Shard / Concentrated Energy",
        "Blood Wings"
      ]
    }
  },
  {
    "slug": "akai",
    "name": "Akai",
    "title": "Roam",
    "role": "tank",
    "difficulty": 2,
    "stats": {
      "damage": 2,
      "durability": 5,
      "control": 5
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/akai.png",
    "strengths": [
      "Ön safta takımı korur",
      "Savaş başlatan kalabalık kontrolü vardır"
    ],
    "weaknesses": [
      "Hasarı düşüktür",
      "Kombo kaçarsa etkisi düşer"
    ],
    "emblem": "tank",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Tai Chi",
        "desc": "Akai gains a 25 (+5% Total HP) shield for 4 seconds on each skill cast and can marks enemy heroes and Creeps hit by his skills.Akai's Basic Attacks deal 25 (+5% Total HP) extra Physical Damage to mark enemies."
      },
      {
        "key": "Skill 1",
        "name": "Headbutt",
        "desc": "Akai charges in the target direction, dealing 300–400 (+50% Total Physical Attack) Physical Damage to enemies along the away. If Akai hits an enemy hero during this process, he'll knocks them airborne for 0.5 seconds and be able to roll in the Joystick's direction once.Akai can cast Headbutt during Heavy Spin to quickly adjust his…"
      },
      {
        "key": "Skill 2",
        "name": "Body Slam",
        "desc": "Akai smashes the ground with his body, dealing 270–420 (+6% Total HP) Physical Damage to nearby enemies and slowing them by 45% for 2 seconds."
      },
      {
        "key": "Ult",
        "name": "Heavy Spin",
        "desc": "Akai removes all debuffs on him and spins for 4 seconds, gaining Slow Immunity while continuously dealing 200–450 (+100% Extra Physical Attack) Physical Damage to nearby enemies and knocking them back. Enemies heroes knocked back will knock back other heroes they collide with during the process.Akai also gradually increases his…"
      }
    ],
    "build": {
      "spell": "",
      "emblems": [
        "Custom Tank Emblem",
        "Thrill",
        "Wilderness Blessing",
        "Concussive Blast"
      ],
      "items": [
        "Rapid Boots",
        "Thunder Belt",
        "Dominance Ice",
        "Antique Cuirass",
        "Guardian Helmet",
        "Immortality"
      ]
    }
  },
  {
    "slug": "aldous",
    "name": "Aldous",
    "title": "EXP Koridoru",
    "role": "fighter",
    "difficulty": 2,
    "stats": {
      "damage": 4,
      "durability": 4,
      "control": 3
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/aldous.png",
    "strengths": [
      "Uzun savaşlarda dayanıklılığı yüksektir",
      "Koridor baskısında istikrarlıdır"
    ],
    "weaknesses": [
      "Mesafe kapatmakta zorlanabilir",
      "Kalabalık kontrolle yavaşlar"
    ],
    "emblem": "fighter",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Deal Physical",
        "desc": "Contract: TransformShieldAfter every 2 attacks, Aldous gains a 500 (+3 × Soul Steal stack count) shield for 3 seconds on his next Basic Attack.This effect can only be triggered once every 5 seconds."
      },
      {
        "key": "Skill 1",
        "name": "Skill 1",
        "desc": "Contract: Soul StealAldous unleashes his inner energy to enhance his next Basic Attack to kill enemies and absorb their soul each stack gives to deal Physical Damage equal to 200–450 (+100% Total Physical Attack) Physical Damage plus 5 times the number of Soul Steal stacks.If this attack kills an [Lord/Turtle/]enemy hero/[enemy…"
      },
      {
        "key": "Skill 2",
        "name": "Skill 2",
        "desc": "Contract: ExplosionBuff CCAldous assumes a defensive stance, gaining 30% Damage Reduction and 20% extra Movement Speed for 2 seconds or until manual cancellation. He then deals 100–200 (+20% Total Physical Attack)–200–400 (+40% Total Physical Attack) Physical Damage to nearby enemies and stuns them for 0.5–1 second(s) (scales with…"
      },
      {
        "key": "Ult",
        "name": "Ultimate",
        "desc": "Contract: Chase FateMobility DamageAldous gains vision of all enemy heroes for 5 seconds. During this time, if Aldous uses this skill again, he can dash toward an enemy hero [of choice]. When Aldous hits that enemy hero, he will deal 400–750 (+target's 8% Total HP) Physical Damage and knock back the target for 1 second. (Aldous can…"
      }
    ],
    "build": {
      "spell": "Flicker",
      "emblems": [
        "Custom Assassin Emblem",
        "Thrill",
        "Tenacity",
        "Lethal Ignition"
      ],
      "items": [
        "Blade of the Heptaseas",
        "Thunder Belt",
        "Blade of Despair",
        "War Axe",
        "Rose Gold Meteor",
        "Immortality"
      ]
    }
  },
  {
    "slug": "alice",
    "name": "Alice",
    "title": "exp lane, jungle",
    "role": "tank",
    "difficulty": 2,
    "stats": {
      "damage": 2,
      "durability": 5,
      "control": 5
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/alice.png",
    "strengths": [
      "Ön safta takımı korur",
      "Savaş başlatan kalabalık kontrolü vardır"
    ],
    "weaknesses": [
      "Hasarı düşüktür",
      "Kombo kaçarsa etkisi düşer"
    ],
    "emblem": "tank",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Crimson Blood Banquet",
        "desc": "When Alice's skills hit, she gains 1 stack(s) of Crimson, lasting 4 seconds. Once Crimson reaches 2 stacks, Blood Banquet activates, dealing 25 (+30% Total Magic Power) plus 0.5%~2.5% (scales with level) of the target's Max HP as Magic Damage to nearby enemies (Blood Banquet refreshes duration when hitting heroes) and recovering 10…"
      },
      {
        "key": "Skill 1",
        "name": "Crimson Gleam",
        "desc": "Spell Vamp Ratio: 50%Alice fires blood energy forward, dealing 100–200 (+50% Total Magic Power) Magic Damage. Before the blood energy dissipates, this skill can be cast again to activate Scarlet Shadow, allowing Alice to blink to the blood energy's location."
      },
      {
        "key": "Skill 2",
        "name": "Doom Waltz",
        "desc": "Spell Vamp Ratio: 50%Alice performs a deadly dance, dealing 350–550 (+130% Total Magic Power) Magic Damage to nearby enemies and slowing them by 70% for 1 second. If Blood Banquet is active at this time, it also scorches enemies, dealing 300% of Blood Banquet's damage and healing Alice for the same amount."
      },
      {
        "key": "Ult",
        "name": "Throne of Ruin",
        "desc": "Spell Vamp Ratio: 50%Alice surrounds herself with blood, gaining Control Immunity and 50% Damage Reduction while slowing herself by 50%. After 1.5 seconds, she descends with force, dealing 500–700 (+150% Total Magic Power) (+20% Extra HP) Magic Damage to all enemies in range, and immobilizing them for 1 second. While charging her…"
      }
    ],
    "build": {
      "spell": "Flicker",
      "emblems": [
        "Custom Tank Emblem",
        "Vitality",
        "Tenacity",
        "Brave Smite"
      ],
      "items": [
        "Oracle",
        "Warrior Boots",
        "Chastise Pauldron",
        "Brute Force Breastplate",
        "Radiant Armor",
        "Dominance Ice"
      ]
    }
  },
  {
    "slug": "alpha",
    "name": "Alpha",
    "title": "jungle, exp lane",
    "role": "fighter",
    "difficulty": 2,
    "stats": {
      "damage": 4,
      "durability": 4,
      "control": 3
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/alpha.png",
    "strengths": [
      "Uzun savaşlarda dayanıklılığı yüksektir",
      "Koridor baskısında istikrarlıdır"
    ],
    "weaknesses": [
      "Mesafe kapatmakta zorlanabilir",
      "Kalabalık kontrolle yavaşlar"
    ],
    "emblem": "fighter",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "True",
        "desc": "Beta, Advance!Damage SlowWhen Alpha uses a skill, Beta will be summoned to attack. [Non-minion enemies] that are hit by Beta 2 time(s) will be Locked On.Locked On: After Alpha deals damage to the target, Beta will fire a laser at them, dealing 80 (+8 × Hero Level) (+100% Extra Physical Attack) True Damage and briefly applying a…"
      },
      {
        "key": "Skill 1",
        "name": "Rotary Impact",
        "desc": "Alpha unleashes an energy wave in the target direction, dealing 100–200 (+90% Extra Physical Attack) Physical Damage to enemies in its path and slowing them by 40% for 1 second.Beta then strafes enemies along the same path, dealing 60–120 (+30% Extra Physical Attack) True Damage."
      },
      {
        "key": "Skill 2",
        "name": "Force Swing",
        "desc": "After a short delay, Alpha swings his blade in the target direction, dealing 250–500 (+100% Total Physical Attack) Physical Damage to enemies in a fan-shaped area and recovering 100–200 (+30% Extra Physical Attack) HP for each enemy hit.Beta then strafes enemies in the same area, dealing 60–120 (+30% Extra Physical Attack) True Damage."
      },
      {
        "key": "Ult",
        "name": "Spear of Alpha",
        "desc": "Beta dives into target location, dealing 100–200 (+20% Total Physical Attack) Physical Damage to enemies hit and stunning them for 1 second. Alpha then leaps towards the same location, knocking enemies in his path airborne and carrying them to the landing location. Alpha then slams down, dealing 250–500 (+100% Total Physical Attack)…"
      }
    ],
    "build": {
      "spell": "Ice Retribution",
      "emblems": [
        "Custom Fighter Emblem",
        "Thrill",
        "Festival of Blood",
        "Killing Spree"
      ],
      "items": [
        "Tough Boots",
        "Sky Piercer",
        "War Axe",
        "Brute Force Breastplate",
        "Blade of Despair",
        "Queen's Wings"
      ]
    }
  },
  {
    "slug": "alucard",
    "name": "Alucard",
    "title": "Lanetin Kılıcı",
    "role": "fighter",
    "difficulty": 2,
    "stats": {
      "damage": 4,
      "durability": 4,
      "control": 2
    },
    "gradient": "linear-gradient(150deg,#3a0d14,#a4121c)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/alucard.png",
    "strengths": [
      "Uzun savaşta can çalmasıyla ayakta kalır",
      "Takım savaşında hasarı büyür",
      "Teke tek düelloda güçlüdür"
    ],
    "weaknesses": [
      "Kalabalık kontrolle durdurulur",
      "Sıçrama yeteneği sınırlıdır"
    ],
    "emblem": "fighter",
    "counters": [
      "Eudora",
      "Layla"
    ],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Pursuit",
        "desc": "Skill sonrası temel vuruşları can çalma ve hız kazanabilir."
      },
      {
        "key": "Skill 1",
        "name": "Groundsplitter",
        "desc": "İleri sıçrar ve düştüğü alanı sersemletir."
      },
      {
        "key": "Skill 2",
        "name": "Whirling Smash",
        "desc": "Çevresine dönen kılıçla hasar verir."
      },
      {
        "key": "Ult",
        "name": "Fission Wave",
        "desc": "Can çalma ve saldırı gücü kazanır."
      }
    ],
    "build": {
      "spell": "Bloody Retribution",
      "emblems": [
        "Custom Fighter Emblem",
        "Rupture",
        "Weapon Master",
        "Temporal Reign"
      ],
      "items": [
        "Blade of Despair",
        "Tough Boots",
        "War Axe",
        "Endless Battle",
        "Queen's Wings",
        "Rose Gold Meteor"
      ]
    }
  },
  {
    "slug": "angela",
    "name": "Angela",
    "title": "Sevginin Meleği",
    "role": "support",
    "difficulty": 2,
    "stats": {
      "damage": 2,
      "durability": 2,
      "control": 4
    },
    "gradient": "linear-gradient(150deg,#d63384,#f6b73c)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/angela.png",
    "strengths": [
      "Taşıyıcıya bağlanıp sürekli iyileştirir",
      "Ult ile uzak takım arkadaşını kurtarır",
      "Büyüleme ile savaş başlatır"
    ],
    "weaknesses": [
      "Kendi başına kırılgandır",
      "Bağlantı koparsa etkisi düşer"
    ],
    "emblem": "support",
    "counters": [
      "Saber"
    ],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Smart Heart",
        "desc": "Skill kullandıkça hareket hızı kazanır."
      },
      {
        "key": "Skill 1",
        "name": "Love Waves",
        "desc": "Dalga gönderir; iyileştirme ve hasar verebilir."
      },
      {
        "key": "Skill 2",
        "name": "Puppet on a String",
        "desc": "Hedefi büyüleyerek hareketini bozar."
      },
      {
        "key": "Ult",
        "name": "Heartguard",
        "desc": "Takım arkadaşına bağlanır; kalkan ve iyileştirme sağlar."
      }
    ],
    "build": {
      "spell": "Flameshot",
      "emblems": [
        "Custom Support Emblem",
        "Inspire",
        "Pull Yourself Together",
        "Impure Rage"
      ],
      "items": [
        "Demon Shoes",
        "Fleeting Time",
        "Sky Piercer",
        "Lightning Truncheon",
        "Holy Crystal",
        "Genius Wand"
      ]
    }
  },
  {
    "slug": "argus",
    "name": "Argus",
    "title": "EXP Koridoru",
    "role": "fighter",
    "difficulty": 2,
    "stats": {
      "damage": 4,
      "durability": 4,
      "control": 3
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/argus.png",
    "strengths": [
      "Uzun savaşlarda dayanıklılığı yüksektir",
      "Koridor baskısında istikrarlıdır"
    ],
    "weaknesses": [
      "Mesafe kapatmakta zorlanabilir",
      "Kalabalık kontrolle yavaşlar"
    ],
    "emblem": "fighter",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Warmonger",
        "desc": "When Argus' blade reaches 100 Malice Energy[amount unknown]. He will launch a Demonic Slash with his next Basic Attack, dealing 180 (+80% Total Physical Attack) Physical Damage and recovering 150 (+10% Total Physical Attack) HP. This attack ignores 40% of the target's Physical Defense"
      },
      {
        "key": "Skill 1",
        "name": "Demonic Grip",
        "desc": "Argus streches out a demonic hand in the target direction, dealing 125–250 (+60% Total Physical Attack) Physical Damage to the first enemy hero or creep hit, stunning them for 0.7 seconds and pulling him and the target towards the other. If no enemy is hit, Argus pulls himself towards the destination instead. Use Again: Argus dashes…"
      },
      {
        "key": "Skill 2",
        "name": "Meteoric Sword",
        "desc": "DebuffAfter a short delay, Argus thrusts his Demonic Blade in the target direction, dealing 120–240 (+100% Total Physical Attack) Physical Damage to enemies hit (deals 200% damage to minions) and slowing them by 80% for 0.8 seconds, the delay time will decrease as Argus' Attack Speed increases. Enemy heroes hit are Cursed for 4…"
      },
      {
        "key": "Ult",
        "name": "Eternal EvilDeath Immune",
        "desc": "Battlefield is my playground and I think nothing of life and death.Argus draws his Meteoric Sword and removes all debuffs (excluding Suppression) on himself, dealing 150–300 (+50% Total Physical Attack) Physical Damage and becoming the Fallen Angel for 4 seconds (hitting heroes enhances Warmonger).Fallen Angel: Gain 40% Movement Speed…"
      }
    ],
    "build": {
      "spell": "Inspire",
      "emblems": [
        "Custom Fighter Emblem",
        "Weakness Finder",
        "Master Assassin",
        "Swift"
      ],
      "items": [
        "Haas' Claws",
        "Hunter Strike",
        "Great Dragon Spear",
        "Rose Gold Meteor",
        "Sea Halberd",
        "Blade of Despair"
      ]
    }
  },
  {
    "slug": "arlott",
    "name": "Arlott",
    "title": "EXP Koridoru",
    "role": "fighter",
    "difficulty": 2,
    "stats": {
      "damage": 4,
      "durability": 4,
      "control": 3
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/arlott.png",
    "strengths": [
      "Uzun savaşlarda dayanıklılığı yüksektir",
      "Koridor baskısında istikrarlıdır"
    ],
    "weaknesses": [
      "Mesafe kapatmakta zorlanabilir",
      "Kalabalık kontrolle yavaşlar"
    ],
    "emblem": "fighter",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Demon Gaze",
        "desc": "Arlott possesses a demonic eye that will Mark enemy units near Arlott that become affected by control effects for 7s.The eye will also automatically Mark a nearby enemy hero every 7s. Notes Demon Gaze is applied to enemies within 5.5 unit, even if Arlott is unsighted to them. Demon Gaze will only auto apply to, and in the following…"
      },
      {
        "key": "Skill 1",
        "name": "Dauntless Strike",
        "desc": "Arlott swings his lance forward, dealing 200 (+60% Total Physical Attack) Physical Damage and briefly stunning the targets in the area.Targets hit by the further part of the AOE will be stunned for 1s instead."
      },
      {
        "key": "Skill 2",
        "name": "Vengeance",
        "desc": "Arlott charges at an enemy and deals 160 (+60% Total Physical Attack) Physical Damage (this skill cannot be interrupted during movement).If Arlott's target is Marked, this skill will deal double damage and refresh its cooldown , and restoring 0 (+90% Total Physical Attack) HP to Arlott (only restores 50% of that amount when used on a…"
      },
      {
        "key": "Ult",
        "name": "Final Slash",
        "desc": "Arlott cleaves in front of him, dealing 400 (+80% Extra Physical Attack) Physical Damage to targets in the area and pushing them to the edge of the AOE and breifly revealing their location."
      }
    ],
    "build": {
      "spell": "Petrify",
      "emblems": [
        "Custom Fighter Emblem",
        "Thrill",
        "Festival of Blood",
        "War Cry"
      ],
      "items": [
        "War Axe",
        "Tough Boots",
        "Brute Force Breastplate",
        "Oracle",
        "Dominance Ice",
        "Queen's Wings"
      ]
    }
  },
  {
    "slug": "atlas",
    "name": "Atlas",
    "title": "Roam",
    "role": "tank",
    "difficulty": 2,
    "stats": {
      "damage": 2,
      "durability": 5,
      "control": 5
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/atlas.png",
    "strengths": [
      "Ön safta takımı korur",
      "Savaş başlatan kalabalık kontrolü vardır"
    ],
    "weaknesses": [
      "Hasarı düşüktür",
      "Kombo kaçarsa etkisi düşer"
    ],
    "emblem": "tank",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Frigid Breath",
        "desc": "DebuffAtlas generates Frigid Breath around him for 5 seconds each time he casts a skill. Enemies who stay in the area over 1.5 seconds will have their Movement Speed gradually reduced until they are frozen for 0.5 seconds.Atlas gains 16-30 extra Physical and Magic Defense when Frigid Breath is present."
      },
      {
        "key": "Skill 1",
        "name": "Annihilate",
        "desc": "Atlas smashes the ground and causes 3 explosions. Each explosion deals 230–430 (+60% Total Magic Power) Magic Damage to enemies.Ejected State: If Atlas has ejected from his Mecha Sentry, both himself and his Mecha will cast Annihilate."
      },
      {
        "key": "Skill 2",
        "name": "Perfect Match",
        "desc": "Atlas enters Ejected State, gaining 40% Movement Speed and immunity to slow effects. In this state, the Mecha Sentry will follow the pilot at an increasing speed (can only be controlled by Suppression). Once they meet, Atlas will return to the Mecha, dealing 320–420 (+80% Total Magic Power) Magic Damage to enemies nearby and stunning…"
      },
      {
        "key": "Ult",
        "name": "Fatal Links",
        "desc": "Atlas hurls chains around and starts to channel (can only be interrupted by suppressing), dealing 225–475 (+75% Total Magic Power) Magic Damage to enemy heroes hit and slowing them by 40% for 3 seconds.Use this skill again while channeling: Atlas will drag the targets toward him and plunk them down on the designated location, dealing…"
      }
    ],
    "build": {
      "spell": "Flicker",
      "emblems": [
        "Custom Tank Emblem",
        "Concussive Blast",
        "Pull Yourself Together",
        "Firmness"
      ],
      "items": [
        "Rapid Boots",
        "Guardian Helmet",
        "Fleeting Time",
        "Dominance Ice",
        "Radiant Armor",
        "Antique Cuirass"
      ]
    }
  },
  {
    "slug": "aulus",
    "name": "Aulus",
    "title": "Orman",
    "role": "fighter",
    "difficulty": 2,
    "stats": {
      "damage": 4,
      "durability": 4,
      "control": 3
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/aulus.png",
    "strengths": [
      "Uzun savaşlarda dayanıklılığı yüksektir",
      "Koridor baskısında istikrarlıdır"
    ],
    "weaknesses": [
      "Mesafe kapatmakta zorlanabilir",
      "Kalabalık kontrolle yavaşlar"
    ],
    "emblem": "fighter",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Fighting Spirit",
        "desc": "A war axe that fights more fiercely as the battle continues.Aulus adds a stack of Fighting Spirit to his axe per second for 3 seconds after dealing damage to any enemy (up to 4 stacks). Each stack grants 9-15% extra Attack speed and 1-4 Physical Penetration (scales with Undying Fury level). Aulus also gains 10% extra Movement Speed…"
      },
      {
        "key": "Skill 1",
        "name": "Skill 1",
        "desc": "Aulus, Charge!Speed Up SlowAulus removes all slow effects and gains 30-50% extra Movement Speed and 20-50% Damage Reduction against attacks from the front for 5 seconds."
      },
      {
        "key": "Skill 2",
        "name": "The Power of Axe",
        "desc": "Aulus brandishes his axe, dealing 150–550 (+120% Extra Physical Attack) Physical Damage to enemies in a fan-shaped area, and enhancing his next Basic Attacks for 3 seconds after hitting enemy heroes or Creeps. Aulus recovers HP by 50-100 (+1% Total HP) Basic Attack."
      },
      {
        "key": "Ult",
        "name": "Undying Fury",
        "desc": "Passive: Every time Undying Fury is upgraded, Aulus crafts a part for his axe in order. Blade Craft: Permanently increases his Basic Attacks' Physical Damage by 50. Handle Craft: Permanently increases his Attack Range by 65% and the range of The Power of Axe. Hammer Craft: Permanently increases his Physical Penetration by 20%."
      }
    ],
    "build": {
      "spell": "Vengeance",
      "emblems": [
        "Custom Fighter Emblem",
        "Brave Smite",
        "Bargain Hunter",
        "Thrill"
      ],
      "items": [
        "Magic Shoes",
        "War Axe",
        "Queen's Wings",
        "Rose Gold Meteor",
        "Malefic Roar",
        "Oracle"
      ]
    }
  },
  {
    "slug": "aurora",
    "name": "Aurora",
    "title": "Orta Koridor",
    "role": "mage",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 1,
      "control": 4
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/aurora.png",
    "strengths": [
      "Alan hasarı ve dürtme gücü yüksektir",
      "Kalabalık kontrolüyle savaş başlatır"
    ],
    "weaknesses": [
      "Hareketsiz kalırsa hedef olur",
      "Mesafe kaybedince etkisi düşer"
    ],
    "emblem": "mage",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "High level",
        "desc": "Pride of IceDeath ImmuneEternal Standing of the Glacier.Upon taking fatal damage, Aurora freezes herself for 1.5 seconds, becoming invincible during this time and greadually recovering 30% Max HP. This effect has a 150 seconds cooldown. Aurora's freeze effects can also affect Turrets."
      },
      {
        "key": "Skill 1",
        "name": "Hailstone Blast",
        "desc": "Howling Blizzard of the North.Aurora summons an icy meteorite to strike at the taraget location, dealing 350–550 (+90% Total Magic Power) Magic Damage and slowing targets hit by 40% for 1 second. Afterward, 5 hailstones fall, each dealing 40–60 (+10% Total Magic Power) Magic Damage."
      },
      {
        "key": "Skill 2",
        "name": "Frosty Breeze",
        "desc": "Frigid Frost in the Mountains.Aurora blows Frosty Breeze in a fan-shaped area in the target direction, dealing 225–375 (+75% Total Magic Power) Magic Damage to enemies hit, freezing them for 1 second, and creating a frozen area at the far-end of the attack that deals a total of 225–375 (+75% Total Magic Power) Magic Damage to enemies…"
      },
      {
        "key": "Ult",
        "name": "Frigid Glacier",
        "desc": "Underflow of the Frozen River.Aurora creates a frost path in the target direction, dealing 100–200 (+40% Total Magic Power) Magic Damage to enemies in the path and reducing their Movement Speed by 80% for 1.2 seconds. The frost path gradually becomes glaciers that spread until reaching their maximum size and shattering, dealing…"
      }
    ],
    "build": {
      "spell": "Flicker",
      "emblems": [
        "Custom Mage Emblem",
        "Rupture",
        "Bargain Hunter",
        "Lethal Ignition"
      ],
      "items": [
        "Glowing Wand",
        "Arcane Boots",
        "Enchanted Talisman",
        "Divine Glaive",
        "Holy Crystal",
        "Blood Wings"
      ]
    }
  },
  {
    "slug": "badang",
    "name": "Badang",
    "title": "exp lane, roam",
    "role": "fighter",
    "difficulty": 2,
    "stats": {
      "damage": 4,
      "durability": 4,
      "control": 3
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/badang.png",
    "strengths": [
      "Uzun savaşlarda dayanıklılığı yüksektir",
      "Koridor baskısında istikrarlıdır"
    ],
    "weaknesses": [
      "Mesafe kapatmakta zorlanabilir",
      "Kalabalık kontrolle yavaşlar"
    ],
    "emblem": "fighter",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Chivalry Fist",
        "desc": "After every 4 Basic Attacks, Badang's next Basic Attack deals 50 (+30% Extra Physical Attack) to enemies hit and knocks them back. Enemies that are knocked into obstacles will be stunned for 0.6s (minions and creeps are stunned directly). Fist Wind generated by Badang's skills can also trigger this effect."
      },
      {
        "key": "Skill 1",
        "name": "Fist Wind",
        "desc": "Badang unleashes a gust of Fist Wind in the target direction, dealing 125–225 (+90% Extra Physical Attack) Physical Damage to enemies hit, slowing them by 30% for 1.5s, and knocking them back. The Fist Wind will explode upon hitting an obstacle, dealing 100–175 (+60% Extra Physical Attack) Physical Damage to nearby enemies. Fist Wind…"
      },
      {
        "key": "Skill 2",
        "name": "Fist Break",
        "desc": "Badang dashes in the target direction, dealing 230–330 Physical Damage to enemies in his path while gaining a 350–600 shield that lasts 5 seconds. He stops immediately upon hitting an enemy hero, slightly knock back while creating an obstacle that lasts 4 seconds behind them. Enemies hit by the obstacle are dealt 130–180 Physical…"
      },
      {
        "key": "Ult",
        "name": "Fist Crack",
        "desc": "Fight to protect and persist for benevolence.Badang throws a flurry of punches in the target direction, dealing 60–120 Physical Damage to enemies hit 9 times over 2.5 seconds (can trigger attack effects). The Fist Wind generated by the punches will explode upon hitting an obstacle, dealing 30–60 Physical Damage to nearby enemies.…"
      }
    ],
    "build": {
      "spell": "Flicker",
      "emblems": [
        "Custom Support Emblem",
        "Firmness",
        "Tenacity",
        "Quantum Charge"
      ],
      "items": [
        "Magic Shoes",
        "Thunder Belt",
        "Dominance Ice",
        "Oracle",
        "Rose Gold Meteor",
        "Blade Armor"
      ]
    }
  },
  {
    "slug": "balmond",
    "name": "Balmond",
    "title": "Barbar Kral",
    "role": "fighter",
    "difficulty": 1,
    "stats": {
      "damage": 4,
      "durability": 5,
      "control": 1
    },
    "gradient": "linear-gradient(150deg,#4a2b12,#c3141f)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/balmond.png",
    "strengths": [
      "Dönen baltayla alan temizler",
      "Öldürme/Asist ile yenilenir",
      "Cephanelik hasarı ult ile çok yüksektir"
    ],
    "weaknesses": [
      "Mesafe kapatmakta zorlanır",
      "CC’ye karşı kırılgandır"
    ],
    "emblem": "fighter",
    "counters": [
      "Layla",
      "Miya"
    ],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Bloodthirst",
        "desc": "Kill/assist sonrası can yenilenmesi kazanır."
      },
      {
        "key": "Skill 1",
        "name": "Cyclone Sweep",
        "desc": "İleri atılırken baltayı savurur ve yavaşlatabilir."
      },
      {
        "key": "Skill 2",
        "name": "Soul Consumption",
        "desc": "Çevresinde dönerek hasar verir; vuruş başına can yenilenir."
      },
      {
        "key": "Ult",
        "name": "Lethal Counter",
        "desc": "Uygulama hasarı verir; düşük canlı hedefleri infaz eder."
      }
    ],
    "build": {
      "spell": "Flicker",
      "emblems": [
        "Custom Fighter Emblem",
        "Rupture",
        "Festival of Blood",
        "Killing Spree"
      ],
      "items": [
        "Warrior Boots",
        "War Axe",
        "Sky Piercer",
        "Queen's Wings",
        "Dominance Ice",
        "Rose Gold Meteor"
      ]
    }
  },
  {
    "slug": "bane",
    "name": "Bane",
    "title": "jungle, exp lane",
    "role": "fighter",
    "difficulty": 2,
    "stats": {
      "damage": 4,
      "durability": 4,
      "control": 3
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/bane.png",
    "strengths": [
      "Uzun savaşlarda dayanıklılığı yüksektir",
      "Koridor baskısında istikrarlıdır"
    ],
    "weaknesses": [
      "Mesafe kapatmakta zorlanabilir",
      "Kalabalık kontrolle yavaşlar"
    ],
    "emblem": "fighter",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Shark Bite",
        "desc": "Bane infuses his weapon with a stack of Tidal Energy each time he uses a skill (up to 2 stacks). Each of his subsequent Basic Attacks consumes a stack to deal Physical Damage equal to (+100% Total Physical Attack) plus 3.5 (+0.3 × Hero Level) of the target's Max HP to nearby enemies.(Percent damage dealt based on Max HP Damage Cap…"
      },
      {
        "key": "Skill 1",
        "name": "Crab Claw Cannon",
        "desc": "Bane fires his Crab Claw Cannon in the target direction, dealing 150–350 (+160% Total Physical Attack) Physical Damage to the first enemy hit and then 150%–200% damage to a random enemy behind them (prioritizes enemy heroes). Enemies hit are slowed by 10 (+10% Total Magic Power)% for 1 second.Every 100 Physical Attack that Bane…"
      },
      {
        "key": "Skill 2",
        "name": "Ale",
        "desc": "Bane chugs his ale, recovering 200 (+150% Total Magic Power) plus 5–10 (+1.5% Total Magic Power)% of his lost HP and gaining 50% extra Movement Speed that decays over 2.5 seconds.Use Again: Bane spits venom in the target direction, dealing 250–450 (+180% Total Magic Power) Magic Damage (scales up to 150% with charging time) to enemies…"
      },
      {
        "key": "Ult",
        "name": "Deadly Catch",
        "desc": "Bane summons a school of sharks to charge in a target direction, dealing 600–1000 (+100% Total Physical Attack) (+170% Total Magic Power) Magic Damage, knocking them airborne for 0.8 seconds, and slowing them by 65% (decays over 3 seconds).This skill deals 40% of damage to turrets."
      }
    ],
    "build": {
      "spell": "Vengeance",
      "emblems": [
        "Custom Fighter Emblem",
        "Agility",
        "Festival of Blood",
        "Temporal Reign"
      ],
      "items": [
        "Magic Shoes",
        "Starlium Scythe",
        "Blood Wings",
        "Endless Battle",
        "Malefic Roar",
        "Dominance Ice"
      ]
    }
  },
  {
    "slug": "barats",
    "name": "Barats",
    "title": "Orman",
    "role": "tank",
    "difficulty": 2,
    "stats": {
      "damage": 2,
      "durability": 5,
      "control": 5
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/barats.png",
    "strengths": [
      "Ön safta takımı korur",
      "Savaş başlatan kalabalık kontrolü vardır"
    ],
    "weaknesses": [
      "Hasarı düşüktür",
      "Kombo kaçarsa etkisi düşer"
    ],
    "emblem": "tank",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Big Guy",
        "desc": "Detona gains a stack of Big Guy for 12 seconds each time it or Barats damages an enemy with their skills (up to 10 stacks). Each stack of Big Guy increases Detona's size, and grants 4–10 extra Hybrid Defense (scales with the level of Detona's Welcome) and 5% extra Resilience. At max stacks, Detona's Basic Attacks will be replaced with…"
      },
      {
        "key": "Skill 1",
        "name": "Physical",
        "desc": "So-Called TeamworkAOE | Spell Vamp Ratio: 50%Detona spits contaminated oil in the target direction, dealing 60–160 (+7% Total HP) Physical Damage to enemies in a fan-shaped area. Barats then ignites the oil with a firecracker, dealing 120–320 (+200% Total Physical Attack) Physical Damage to enemies in the area.The area of effect of…"
      },
      {
        "key": "Skill 2",
        "name": "Skill 2",
        "desc": "Missile \"Expert\"CC AOEBarats fires two missiles at the target location, dealing 100–175 (+75% Total Physical Attack) Physical Damage and slowing enemies by 40% for 1 second. The missiles expel fumes from their exhausts upon"
      },
      {
        "key": "Ult",
        "name": "Ultimate",
        "desc": "Detona's WelcomeMobility CCAfter a short delay, Detona charges in the target direction, dealing 120–200 (+70% Total Physical Attack) (+1.2% Total HP) Physical Damage to the first enemy hit, devouring and suppressing them for 1.2 seconds before spitting them out. If the target hits an enemy hero or a wall after being spit out, the…"
      }
    ],
    "build": {
      "spell": "Flicker",
      "emblems": [
        "Custom Fighter Emblem",
        "Thrill",
        "Festival of Blood",
        "Brave Smite"
      ],
      "items": [
        "War Axe",
        "Endless Battle",
        "Oracle",
        "Queen's Wings",
        "Chastise Pauldron",
        "Radiant Armor"
      ]
    }
  },
  {
    "slug": "baxia",
    "name": "Baxia",
    "title": "Orman",
    "role": "tank",
    "difficulty": 2,
    "stats": {
      "damage": 2,
      "durability": 5,
      "control": 5
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/baxia.png",
    "strengths": [
      "Ön safta takımı korur",
      "Savaş başlatan kalabalık kontrolü vardır"
    ],
    "weaknesses": [
      "Hasarı düşüktür",
      "Kombo kaçarsa etkisi düşer"
    ],
    "emblem": "tank",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Baxia Mark",
        "desc": "DebuffBaxia activates the Baxia Mark permanently, reducing the final damage received by 15 (+1 Hero Level).At the same time Baxia's will reduce the enemy hero's Shield and HP Regen by 50% for 4 seconds when hit by his skills."
      },
      {
        "key": "Skill 1",
        "name": "Skill 1",
        "desc": "Baxia-Shield UnitySpeed Up CCBaxia retracts himself into his shield and accelerates forward [for 9 seconds]. When hitting an enemy unit, he will deal 300–400 (+60% Total Magic Power) Magic Damage to it and nearby enemies, stunning the target for 0.8 second and slightly knocking other nearby enemies back.During the process of…"
      },
      {
        "key": "Skill 2",
        "name": "Shield of Spirit",
        "desc": "Baxia throws his shield forward that will disappear upon hitting an enemy hero or creeps, dealing 180–255 (+120% Total Magic Power) (+target's 6% Total HP) Magic Damage to the target and minions on the path. Meanwhile, marks them for 5 seconds and slows them down by 50% for 1 second. The shield disappears upon hitting the first enemy…"
      },
      {
        "key": "Ult",
        "name": "Ultimate",
        "desc": "Tortoise's PuissanceSpeed Up AOEBaxia holds his shield to the front and begins sprinting frantically, gaining 30% extra Movement Speed for 10 seconds while leaving a lava path behind. Enemies on the path will take 40–50 (+30% Total Magic Power) Magic Damage and be slowed by 15% for 0.5 seconds every 0.5 seconds. For the duration, the…"
      }
    ],
    "build": {
      "spell": "Retribution",
      "emblems": [
        "Custom Tank Emblem",
        "Firmness",
        "Seasoned Hunter",
        "Temporal Reign"
      ],
      "items": [
        "Magic Shoes",
        "Guardian Helmet",
        "Chastise Pauldron",
        "Glowing Wand",
        "Antique Cuirass",
        "Radiant Armor"
      ]
    }
  },
  {
    "slug": "beatrix",
    "name": "Beatrix",
    "title": "Altın Koridoru",
    "role": "marksman",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 2,
      "control": 2
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/beatrix.png",
    "strengths": [
      "Arka hattan sürekli hasar verir",
      "Oyun sonunda takım savaşlarını taşır"
    ],
    "weaknesses": [
      "Yakın baskıya karşı kırılgandır",
      "Konum hatasında çabuk düşer"
    ],
    "emblem": "marksman",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Passive",
        "desc": "RennerBennettWeskerNibiru"
      },
      {
        "key": "Skill 1",
        "name": "Masterful GunnerMorph",
        "desc": "Passive: Beatrix can carry 2 weapons at once, and increase her Physical Attack by 5–30.Active: Beatrix takes 0.6 second to swap her primary weapon with the secondary weapon she has slung over her back, gaining an all-new way to attack and Ultimate."
      },
      {
        "key": "Skill 2",
        "name": "Tactical Reposition",
        "desc": "Beatrix: drops and rolls forward ( Renner); leaps and nimbly forward ( Bennett); rolls ahead sideways ( Wesker); slides forward ( Nibiru) and fully reloads her current weapon."
      },
      {
        "key": "Ult",
        "name": "Ultimate",
        "desc": "RennerBennettWeskerNibiru"
      }
    ],
    "build": {
      "spell": "Flicker",
      "emblems": [
        "Custom Marksman Emblem",
        "Rupture",
        "Weapon Master",
        "War Cry"
      ],
      "items": [
        "Swift Boots",
        "Golden Staff",
        "Hunter Strike",
        "Malefic Roar",
        "Blade of Despair",
        "Sea Halberd"
      ]
    }
  },
  {
    "slug": "belerick",
    "name": "Belerick",
    "title": "Roam",
    "role": "tank",
    "difficulty": 2,
    "stats": {
      "damage": 2,
      "durability": 5,
      "control": 5
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/belerick.png",
    "strengths": [
      "Ön safta takımı korur",
      "Savaş başlatan kalabalık kontrolü vardır"
    ],
    "weaknesses": [
      "Hasarı düşüktür",
      "Kombo kaçarsa etkisi düşer"
    ],
    "emblem": "tank",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Deadly Thorns",
        "desc": "For every 50 damage inflicted upon Belerick, he has a 25% chance to shoot the nearest enemy unit, dealing Magic Damage equal to 55 (+5 × Hero Level) plus 1.8% of his Max HP (scales with level). In each 0.4 seconds, this attack can be triggered once only. His HP obtained from Equipment and Emblems is increased by 30%."
      },
      {
        "key": "Skill 1",
        "name": "Ancient Seed",
        "desc": "Belerick releases vines in a designated direction, dealing 200 (+50% Total Magic Power) Magic Damage to enemies on the path and slow them down by 25%. Meanwhile, he leaves Ancient Seed on the path, and after 1 second, these seeds will deal 200 (+50% Total Magic Power) Magic Damage to enemies on the path and taunt them for 1.2 seconds.…"
      },
      {
        "key": "Skill 2",
        "name": "Skill 2",
        "desc": "Nature's StrikeSpeed Up HealBelerick increases his Movement Speed by 80% and strengthens his next Basic Attack. (The Movement Speed gain will decay in 2 seconds.)This enhanced Basic Attack deals 300 (+60% Total Magic Power) Magic Damage and slows the target by 60% for 1.4 seconds. Belerick also regenerates HP equal to 240 plus 10% of…"
      },
      {
        "key": "Ult",
        "name": "Wrath of Dryad",
        "desc": "Belerick conjures spreading vines around him, dealing 100 (+30% Total Magic Power) Magic Damage to enemies in the area 4 times and taunting them for 1.5 seconds."
      }
    ],
    "build": {
      "spell": "Vengeance",
      "emblems": [
        "Custom Tank Emblem",
        "Vitality",
        "Tenacity",
        "Brave Smite"
      ],
      "items": [
        "Rapid Boots",
        "Radiant Armor",
        "Antique Cuirass",
        "Dominance Ice",
        "Blade Armor",
        "Immortality"
      ]
    }
  },
  {
    "slug": "benedetta",
    "name": "Benedetta",
    "title": "EXP Koridoru",
    "role": "assassin",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 2,
      "control": 2
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/benedetta.png",
    "strengths": [
      "Tek hedefi hızlı avlar",
      "Rotasyon ve baskın gücü yüksektir"
    ],
    "weaknesses": [
      "Önden başlatılırsa fokuslanır",
      "Kalabalık kontrolle durdurulur"
    ],
    "emblem": "assassin",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Elapsed Daytime",
        "desc": "When holding down the Basic Attack button, Benedetta enters the Swordout state and charges up Sword Intent. If the Basic Attack button released after the Sword Intent is fully charged, Benedetta will use Swordout Slash in the direction she's facing and dash forward, dealing (+215% Total Physical Attack) Physical Damage to enemies on…"
      },
      {
        "key": "Skill 1",
        "name": "Phantom Slash",
        "desc": "Benedetta withdraws swiftly and leaves a shadow in front. After a short delay, her shadow slashes forward in a fan-shaped area, dealing 200–360 (+75% Total Physical Attack) Physical Damage and slowing the enemies by 60% for 0.5 seconds. Meanwhile, Benedetta dashes forward to slash, dealing 75–175 (+100% Total Physical Attack) Physical…"
      },
      {
        "key": "Skill 2",
        "name": "An Eye for An Eye",
        "desc": "Benedetta raises her weapon to defend, gaining Control Immunity and blocking damage from any source for 0.8 seconds. After this, she stabs in the designated direction, dealing 300–450 (+80% Total Physical Attack) Physical Damage. If Benedetta successfully fends off any damage while defending, she will gain full Sword Intent. If she…"
      },
      {
        "key": "Ult",
        "name": "Ultimate",
        "desc": "Alecto: Final BlowBurst Mobility | Spell Vamp Ratio: 25%Benedetta clenches Alecto, dashes forward (Benedetta is untargetable during the dash), and performs a slash after a short delay,[duration needed] detonating the Sword Intent along the path. For 2.5 seconds, the Sword Intent deals up to a total of 1560–2080 (+1105% Extra Physical…"
      }
    ],
    "build": {
      "spell": "Petrify",
      "emblems": [
        "Custom Assassin Emblem",
        "Rupture",
        "Master Assassin",
        "Lethal Ignition"
      ],
      "items": [
        "Blade of the Heptaseas",
        "Blade of Despair",
        "Endless Battle",
        "Hunter Strike",
        "Malefic Roar",
        "Sea Halberd"
      ]
    }
  },
  {
    "slug": "brody",
    "name": "Brody",
    "title": "Altın Koridoru",
    "role": "marksman",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 2,
      "control": 2
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/brody.png",
    "strengths": [
      "Arka hattan sürekli hasar verir",
      "Oyun sonunda takım savaşlarını taşır"
    ],
    "weaknesses": [
      "Yakın baskıya karşı kırılgandır",
      "Konum hatasında çabuk düşer"
    ],
    "emblem": "marksman",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Abyss Corrosion",
        "desc": "With his Basic Attacks resonated with the Abyss Power within his body, Brody is able to move while winding up his Basic Attacks (which will be interrupted when casting skills), at the cost of having longer Basic Attack Animation and lower Attack Speed. Each Basic Attack deals (+45 × Hero Level)(+140% Total Physical Attack) Physical…"
      },
      {
        "key": "Skill 1",
        "name": "Abyss Impact",
        "desc": "Brody launches a shock wave in the designated direction, dealing 150–550 (+170% Total Physical Attack) Physical Damage, slowing the enemies by 30% for 1.2 seconds, and applying 1 stack of Abyss Mark.As the shock wave travels, for each enemy it hits, it deals an extra 10% damage, inflicts extra 5% slow effect, and applies an additional…"
      },
      {
        "key": "Skill 2",
        "name": "Corrosive Strike",
        "desc": "Brody dashes to an enemy, dealing 200–350 (+70% Total Physical Attack) Physical Damage to the target, stunning the target for 0.8 seconds, and inflicting 1 stack of Abyss Mark on the target."
      },
      {
        "key": "Ult",
        "name": "Ultimate",
        "desc": "Torn-Apart MemoryBurst AOEMemories are nowhere to be placed. Everything is for me to protect.Brody locks on all the targets within 8 yard(s), dealing 340–580 (+180% Extra Physical Attack) Physical Damage to them. If the target has an Abyss Mark, all Abyss Marks will be reset, dealing 136–232 (+72% Extra Physical Attack) (+target's…"
      }
    ],
    "build": {
      "spell": "Flicker",
      "emblems": [
        "Custom Assassin Emblem",
        "Thrill",
        "Weapon Master",
        "Quantum Charge"
      ],
      "items": [
        "Blade of the Heptaseas",
        "Malefic Gun",
        "Tough Boots",
        "Sky Piercer",
        "Hunter Strike",
        "Great Dragon Spear"
      ]
    }
  },
  {
    "slug": "bruno",
    "name": "Bruno",
    "title": "Altın Koridoru",
    "role": "marksman",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 2,
      "control": 2
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/bruno.png",
    "strengths": [
      "Arka hattan sürekli hasar verir",
      "Oyun sonunda takım savaşlarını taşır"
    ],
    "weaknesses": [
      "Yakın baskıya karşı kırılgandır",
      "Konum hatasında çabuk düşer"
    ],
    "emblem": "marksman",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Mecha Legs",
        "desc": "Bruno gains 2% extra Crit Chance each time he deals damage with his skills (up to 10 stacks).Bruno has higher Physical Attack but only gains 80% extra Attack Speed from all sources."
      },
      {
        "key": "Skill 1",
        "name": "Volley Shot",
        "desc": "Bruno kicks a Powerball on his next Basic Attack, dealing 145–320 (+100% Total Physical Attack) Physical Damage to the target and slowing them by 30% for 0.5 seconds.The Powerball then bounces back toward Bruno and lands on the ground. He or allied heroes can retrieve the Powerball , after which he can perform another enhanced Basic…"
      },
      {
        "key": "Skill 2",
        "name": "Flying Tackle",
        "desc": "Bruno makes a slide tackle in the target direction dealing 140–265 (+40% Total Physical Attack) Physical Damage to enemies in his path and stunning them for 0.5 seconds.If the Powerball is bouncing back, Bruno also draws the Powerball toward him."
      },
      {
        "key": "Ult",
        "name": "Worldie",
        "desc": "Bruno kicks his Energy Ball at the target enemy hero, 250–450 (+83% Total Physical Attack) Physical Damage and knocking them back. The Energy Ball then bounces between nearby enemies up to 10 times, each time dealing 150–270 (+50% Total Physical Attack) Physical Damage. Each hit also reduces the enemy's Physical Defense by 4%–8% for 8…"
      }
    ],
    "build": {
      "spell": "Aegis",
      "emblems": [
        "Custom Marksman Emblem",
        "Fatal",
        "Tenacity",
        "Quantum Charge"
      ],
      "items": [
        "Haas' Claws",
        "Demon Shoes",
        "Berserker's Fury",
        "Malefic Gun",
        "Windtalker",
        "Wind of Nature"
      ]
    }
  },
  {
    "slug": "carmilla",
    "name": "Carmilla",
    "title": "Roam",
    "role": "support",
    "difficulty": 2,
    "stats": {
      "damage": 2,
      "durability": 3,
      "control": 4
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/carmilla.png",
    "strengths": [
      "İyileştirme ve kalkanla taşıyıcıyı ayakta tutar",
      "Takım savaşında tempo belirler"
    ],
    "weaknesses": [
      "Kendi başına kırılgandır",
      "Pozisyon hatasında çabuk düşer"
    ],
    "emblem": "support",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Vampire Pact",
        "desc": "DebuffEach time Carmilla deals damage to an enemy hero, she steals 7–11 Physical Defense & Magic Defense (scales with level) from them. The stolen Physical and Magic Defense can stack up to 5 times and last 5 seconds. However, Carmilla can only steal defense from the same enemy hero once every 5 seconds."
      },
      {
        "key": "Skill 1",
        "name": "Crimson Flower",
        "desc": "Spell Vamp Ratio: 50%Carmilla summons two Crimson Flowers that circle around her for 5 seconds dealing 100–200 (+50% Total Magic Power) Magic Damage each time they hit an enemy and slowing them by 10% for 0.8 seconds (the slow effect stacks up to 50%). The circling speed of the Crimson Flowers also increases with each hit.[speed…"
      },
      {
        "key": "Skill 2",
        "name": "BloodbathSpeed Up",
        "desc": "Carmilla accumulates Bloodbath Energy, gaining 70% Movement Speed that decays over 4.5 seconds.Use Again: Carmilla unleashes the accumulated Bloodbath Energy on the target enemy hero or Creep, dealing 150–300 (+120% Total Magic Power) Magic Damage and stunning them for 0.6 seconds. The damage and stun duration scale with the…"
      },
      {
        "key": "Ult",
        "name": "Curse of Blood",
        "desc": "Spell Vamp Ratio: 50%Carmilla casts Curse of Blood on the target location, slowing enemies hit by 50%. After 0.8 seconds, enemies still within the area will take 450–750 (+130% Total Magic Power) Magic Damage, and will be immobilized for 1 seconds, slowed by 30% and linked for 5 seconds.When a linked enemy takes damage or becomes…"
      }
    ],
    "build": {
      "spell": "",
      "emblems": [
        "Custom Tank Emblem",
        "Agility",
        "Wilderness Blessing",
        "Concussive Blast"
      ],
      "items": [
        "Rapid Boots",
        "Thunder Belt",
        "Cursed Helmet",
        "Dominance Ice",
        "Chastise Pauldron",
        "Immortality"
      ]
    }
  },
  {
    "slug": "cecilion",
    "name": "Cecilion",
    "title": "Orta Koridor",
    "role": "mage",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 1,
      "control": 4
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/cecilion.png",
    "strengths": [
      "Alan hasarı ve dürtme gücü yüksektir",
      "Kalabalık kontrolüyle savaş başlatır"
    ],
    "weaknesses": [
      "Hareketsiz kalırsa hedef olur",
      "Mesafe kaybedince etkisi düşer"
    ],
    "emblem": "mage",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Overflowing",
        "desc": "Cecilion increases his Max Mana by 10 and restores the same amount of Mana his skill hits an enemy target. Cooldown: 1 second.Cecilion has higher Max Mana and Mana Regen, and his skill damage scales with his Max Mana."
      },
      {
        "key": "Skill 1",
        "name": "Bat Impact",
        "desc": "Cecilion orders a giant bat to dive in a designated direction, dealing 100–250 (+80% Total Magic Power) (+5% Total Mana) Magic Damage to enemies on the path. The giant bat will stay at its destination and launch another attack, dealing 200–500 (+160% Total Magic Power) (+10% Total Mana) Magic Damage to enemies and triggering…"
      },
      {
        "key": "Skill 2",
        "name": "Sanguine Claws",
        "desc": "Cecilion summons a pair of claws in a designated location. After a short delay, the claws will move toward each other and pull enemies along the way to the center, dealing 200–300 (+45% Total Magic Power) (+1.2% Total Mana) Magic Damage and immobilizing them for 1 second."
      },
      {
        "key": "Ult",
        "name": "Bats Feast",
        "desc": "Cecilion unleashes Blood Demon power [for 6 seconds], increasing his Movement Speed by 60% (decaying rapidly over 1.5 seconds) and gaining immunity to slow effects. Meanwhile, he shoots 40 bolts of blood energy at the enemies nearby, each dealing 35–45 (+8% Total Magic Power) (+0.3% Total Mana) Magic Damage and slowing them by 3% (up…"
      }
    ],
    "build": {
      "spell": "Sprint",
      "emblems": [
        "Custom Assassin Emblem",
        "Impure Rage",
        "Tenacity",
        "Inspire"
      ],
      "items": [
        "Demon Shoes",
        "Clock of Destiny",
        "Glowing Wand",
        "Wishing Lantern",
        "Divine Glaive",
        "Ice Queen Wand"
      ]
    }
  },
  {
    "slug": "change",
    "name": "Chang'e",
    "title": "Orta Koridor",
    "role": "mage",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 1,
      "control": 4
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/chang27e.png",
    "strengths": [
      "Alan hasarı ve dürtme gücü yüksektir",
      "Kalabalık kontrolüyle savaş başlatır"
    ],
    "weaknesses": [
      "Hareketsiz kalırsa hedef olur",
      "Mesafe kaybedince etkisi düşer"
    ],
    "emblem": "mage",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Trouble Maker",
        "desc": "DebuffEach time Chang'e deals damage to an enemy, she leaves a mark on them. Each mark reduces the target's Movement Speed by 1%, stacking up to 20%. Icon variants Stack scaling Property"
      },
      {
        "key": "Skill 1",
        "name": "Starmoon Shockwave",
        "desc": "Chang'e sends an energy sphere in the target direction, dealing 350–500 (+130% Total Magic Power) Magic Damage to enemies in its path and slowing them by 10% for 1.5 seconds.Crescent Moon: The Crescent Moon will send 4 extra energy spheres along with Chang'e's, each dealing 20% damage. The slow effect can stack (up to 20%)."
      },
      {
        "key": "Skill 2",
        "name": "Crescent Moon",
        "desc": "Attack Effects: 35%Chang'e summons the Crescent Moon, gaining a permanent 300–500 (+150% Total Magic Power) shield and 10% Movement Speed (that lasts until the shield is destroyed). Each time Chang'e casts a skill, she also gains 50% Movement Speed that decays over 2.5 seconds. Crescent Moon also allows Chang'e's Basic Attacks to deal…"
      },
      {
        "key": "Ult",
        "name": "Meteor Shower",
        "desc": "Chang'e fires 30 meteors in the target direction over 4 seconds, each dealing 60 (+33% Total Magic Power) Magic Damage to the first enemy hit. This skill deals 100% extra damage to Minions and Creeps. Chang'e also gains 10% Movement Speed for the duration.Crescent Moon: The Crescent Moon also fires meteors along with Chang'e, each…"
      }
    ],
    "build": null
  },
  {
    "slug": "chip",
    "name": "Chip",
    "title": "Roam",
    "role": "support",
    "difficulty": 2,
    "stats": {
      "damage": 2,
      "durability": 3,
      "control": 4
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/chip.png",
    "strengths": [
      "İyileştirme ve kalkanla taşıyıcıyı ayakta tutar",
      "Takım savaşında tempo belirler"
    ],
    "weaknesses": [
      "Kendi başına kırılgandır",
      "Pozisyon hatasında çabuk düşer"
    ],
    "emblem": "support",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Passive",
        "desc": "Snack Time!HealYummy...yummy...Chips starts eating potato chips when out of combat, regenerating HP equal to 150 plus 45% after finishing a whole bag (requires 5 bites). After eating a bag of chips, Chip cannot eat again for 5 seconds."
      },
      {
        "key": "Skill 1",
        "name": "Crash Course",
        "desc": "Chip rams his hovercraft into the ground, dealing Magic Damage equal to 220–370 plus target's Max HP and applying Chip's Mark on enemy heroes hit. Chip gains a 300–800 (+60% Total Magic Power) shield upon hitting an enemy hero, which increases by 20% for each additional energy hero hit. Chip's next Basic Attack will become ranged and…"
      },
      {
        "key": "Skill 2",
        "name": "Skill 2",
        "desc": "OvertimeSpeed UpSunshine and beach, I'm here!Chip rushes forward for 2 seconds, gaining speed until he reaches 65% extra Movement Speed, after which he maintains the max speed for 2 seconds. Chip's next Basic Attack will cause him to charge at the enemy, dealing 200–300 (+30% Total Magic Power) Magic Damage and knocking them back…"
      },
      {
        "key": "Ult",
        "name": "ShortcutTeleport",
        "desc": "Get it done so we can get off work.Chip drops the Main Portal on an enemy hero, dealing 200–300 (+60% Total Magic Power) Magic Damage and slowing them by 30% for 2.5 seconds. Meanwhile, he creates Connecting Portals near allied heroes (excluding allies within 8 units of Chip) and behind the allied Base. The Main Portal and Connecting…"
      }
    ],
    "build": null
  },
  {
    "slug": "chou",
    "name": "Chou",
    "title": "exp lane, roam",
    "role": "fighter",
    "difficulty": 2,
    "stats": {
      "damage": 4,
      "durability": 4,
      "control": 3
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/chou.png",
    "strengths": [
      "Uzun savaşlarda dayanıklılığı yüksektir",
      "Koridor baskısında istikrarlıdır"
    ],
    "weaknesses": [
      "Mesafe kapatmakta zorlanabilir",
      "Kalabalık kontrolle yavaşlar"
    ],
    "emblem": "fighter",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Only Fast",
        "desc": "After travelling 5 units, Chou's deals 180% damage on his next Basic Attack (cannot Crit), briefly slows the target by 80% and reduces their Physical Defense by 10(+1*Hero Level) for 3s (up to 2 stacks)."
      },
      {
        "key": "Skill 1",
        "name": "Jeet Kune Do",
        "desc": "Chou strikes in the target direction, dealing 180 (+70% Total Physical Attack) Physical Damage to enemies hit. This skill can be cast 3 times before it goes on coldown. On the 3rd cast, Chou also knocks enemies hit airborne.Hitting an enemy hero with the 3rd cast resets the cooldown of Shunpo."
      },
      {
        "key": "Skill 2",
        "name": "ShunpoMobilityChou charges in the target direction gaining",
        "desc": "Control Immunity and a 200 (+200% Extra Physical Attack) Physical Damage shield."
      },
      {
        "key": "Ult",
        "name": "The Way of Dragon",
        "desc": "Chou strikes the target enemy hero with a roundhouse kick at the target enemy hero, dealing them 400 (+200% Extra Physical Attack) Physical Damage and knocking them back.Cast this skill again to chase up the target, dealing a total of 480 (+220% Extra Physical Attack) Physical Damage."
      }
    ],
    "build": {
      "spell": "Flicker",
      "emblems": [
        "Custom Assassin Emblem",
        "Thrill",
        "Master Assassin",
        "Lethal Ignition"
      ],
      "items": [
        "Boots",
        "Blade of the Heptaseas",
        "Blade of Despair",
        "Malefic Roar",
        "Endless Battle",
        "Hunter Strike"
      ]
    }
  },
  {
    "slug": "cici",
    "name": "Cici",
    "title": "EXP Koridoru",
    "role": "fighter",
    "difficulty": 2,
    "stats": {
      "damage": 4,
      "durability": 4,
      "control": 3
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/cici.png",
    "strengths": [
      "Uzun savaşlarda dayanıklılığı yüksektir",
      "Koridor baskısında istikrarlıdır"
    ],
    "weaknesses": [
      "Mesafe kapatmakta zorlanabilir",
      "Kalabalık kontrolle yavaşlar"
    ],
    "emblem": "fighter",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Passive",
        "desc": "Performer's DelightBuffCici generates a stack of Delight after dealing damage, increasing her Movement Speed by 0.75% and Spell Vamp by 0.75% per stack up to 10 times, doubling the effects at full stacks. Stack scaling Property"
      },
      {
        "key": "Skill 1",
        "name": "Skill 1",
        "desc": "Yo-Yo BlitzBurstCici uses Yoyo to continuously attack the nearest enemy within range (prioritizing heroes) for 3.5 seconds, hitting them up to 10 times and dealing Physical Damage equal to 60–85 plus 3–4.5 (+1.2% Extra Physical Attack)% of the target's Max HP per hit. Cici can move and use other skills during this attack.If there's no…"
      },
      {
        "key": "Skill 2",
        "name": "Buoyant Bounce",
        "desc": "Cici leaps to a target location. If she lands on any unit (not including Turrets and Base), she can leap again in the Joystick's direction. If she lands on an enemy with the first leap, she deals 200–300 (+40% Total Physical Attack) Physical Damage to them."
      },
      {
        "key": "Ult",
        "name": "Curtain Call",
        "desc": "Cici throws Yoyo at the target enemy hero and links them with another nearby enemy hero, dealing 100 (+10% Total Physical Attack) Physical Damage, slowing them by 30%, and pulling them together.During this time, Cici can use Yo-Yo Blitz to attack both linked targets at the same time. If only one is within the range of Yo-Yo Blitz,…"
      }
    ],
    "build": {
      "spell": "",
      "emblems": [
        "Custom Fighter Emblem",
        "Agility",
        "Festival of Blood",
        "Impure Rage"
      ],
      "items": [
        "Rapid Boots",
        "Sky Piercer",
        "War Axe",
        "Hunter Strike",
        "Winter Crown",
        "Malefic Roar"
      ]
    }
  },
  {
    "slug": "claude",
    "name": "Claude",
    "title": "Altın Koridoru",
    "role": "marksman",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 2,
      "control": 2
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/claude.png",
    "strengths": [
      "Arka hattan sürekli hasar verir",
      "Oyun sonunda takım savaşlarını taşır"
    ],
    "weaknesses": [
      "Yakın baskıya karşı kırılgandır",
      "Konum hatasında çabuk düşer"
    ],
    "emblem": "marksman",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Deal Physical",
        "desc": "Battle Side-by-sideBuffDexter launches an extra attack each time Claude's Basic Attack lands, dealing 20 (+35% Total Physical Attack) Physical Damage to the same target. Dexter's Basic Attack can also trigger Claude's attack effects with 30% effectiveness."
      },
      {
        "key": "Skill 1",
        "name": "Art of Thievery",
        "desc": "Claude attacks enemies in a fan-shaped area ahead, dealing 160–285 (+40% Total Physical Attack) Physical Damage and reducing their Movement Speed by 20% and Attack Speed by 10%.For each target hit, Claude gains 3% extra Movement and Attack Speed (doubled if the target is an enemy hero, up to 5 stacks) for 6 seconds."
      },
      {
        "key": "Skill 2",
        "name": "Battle Mirror ImageSummon",
        "desc": "Claude leaves a mirror image of Dexter at a designated location. Dexter’s mirror image automatically attacks enemies. Lasts 5.5 seconds. Claude can activate this skill again to switch places with the mirror image.Dexter's Basic Attack deals 20 (+35% Total Physical Attack) Physical Damage and can trigger Claude's attack effects."
      },
      {
        "key": "Ult",
        "name": "Blazing Duet",
        "desc": "Claude and Dexter rapidly fire at the enemies nearby over 3 seconds, dealing 100–130 (+10% Total Physical Attack) Physical Damage to up to two targets each time they shoot. This skill benefits from Claude's Basic Attack effects and grants him a shield that can absorb 20 (+3% Total Physical Attack) damage."
      }
    ],
    "build": {
      "spell": "Flicker",
      "emblems": [
        "Custom Fighter Emblem",
        "Thrill",
        "Master Assassin",
        "Quantum Charge"
      ],
      "items": [
        "Tough Boots",
        "Demon Hunter Sword",
        "Golden Staff",
        "Corrosion Scythe",
        "Malefic Gun",
        "Wind of Nature"
      ]
    }
  },
  {
    "slug": "clint",
    "name": "Clint",
    "title": "Altın Koridoru",
    "role": "marksman",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 2,
      "control": 2
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/clint.png",
    "strengths": [
      "Arka hattan sürekli hasar verir",
      "Oyun sonunda takım savaşlarını taşır"
    ],
    "weaknesses": [
      "Yakın baskıya karşı kırılgandır",
      "Konum hatasında çabuk düşer"
    ],
    "emblem": "marksman",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Double Shot",
        "desc": "After each skill cast, Clint's next Basic Attack within 4 seconds penetrates a line of enemies, dealing 150 (+100% Total Physical Attack) Physical Damage. This damage can trigger attack effects, and the part affected by Physical Attack can critically strike."
      },
      {
        "key": "Skill 1",
        "name": "Quick Draw",
        "desc": "Clint fires 5 bullets in quick succession in the target direction, each dealing 250–400 (+85% Total Physical Attack) Physical Damage to the enemy hit.The bullets will spread evenly across enemies in a fan-shaped area. Enemies hit by multiple bullet will take [30%–50%] damage after the first bullet."
      },
      {
        "key": "Skill 2",
        "name": "Trapping Recoil",
        "desc": "Clint shoots a trap net in the target direction, slightly jumping back while dealing 140–240 (+30% Total Physical Attack) (+150% Total Magic Power) Physical Damage to the first enemy hit and immobilizing them for 1.2 seconds.Succesfuly hitting and enemy reduces the cooldown of this skill by 40%."
      },
      {
        "key": "Ult",
        "name": "Grenade Bombardment",
        "desc": "Clint launches a grenade in the target direction that explodes in the first enemy hit, dealing 280–400 (+100% Total Physical Attack) Physical Damage and slowing them by 25% for 1.2 seconds.Clint gains a grenade recharge every 12–10 seconds (up to 5)."
      }
    ],
    "build": {
      "spell": "Flicker",
      "emblems": [
        "Custom Marksman Emblem",
        "Rupture",
        "Weapon Master",
        "Quantum Charge"
      ],
      "items": [
        "Endless Battle",
        "Tough Boots",
        "Blade of the Heptaseas",
        "Berserker's Fury",
        "Blade of Despair",
        "Great Dragon Spear"
      ]
    }
  },
  {
    "slug": "cyclops",
    "name": "Cyclops",
    "title": "Orta Koridor",
    "role": "mage",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 1,
      "control": 4
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/cyclops.png",
    "strengths": [
      "Alan hasarı ve dürtme gücü yüksektir",
      "Kalabalık kontrolüyle savaş başlatır"
    ],
    "weaknesses": [
      "Hareketsiz kalırsa hedef olur",
      "Mesafe kaybedince etkisi düşer"
    ],
    "emblem": "mage",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Starlit Hourglass",
        "desc": "Each time Cyclops hits an enemy with his skills, all his skill cooldowns are reduced by 0.5s."
      },
      {
        "key": "Skill 1",
        "name": "Stardust Shock",
        "desc": "Cyclops casts two Stardust Disks, each dealing 275–400 (+60% Total Magic Power) Magic Damage to enemies in its path."
      },
      {
        "key": "Skill 2",
        "name": "Skill 2",
        "desc": "Planets AttackCyclops conjures Starlit Spheres around himself while gaining 30% Movement Speed for 2s. The spheres will automatically seek and attack nearby enemies (prioritizes enemy heroes), exploding on collision and dealing 200–350 (+50% Total Magic Power) Magic Damage to the enemy. Enemies hit by multiple sphere will take reduced…"
      },
      {
        "key": "Ult",
        "name": "Ultimate",
        "desc": "Star Power LockdownCyclops creates a Planetary Sphere and sends it after target enemy hero or Creep, dealing 500–800 (+220% Total Magic Power) Magic Damage and immobilizing them for 1-2s (increases with travel distance)."
      }
    ],
    "build": {
      "spell": "Flicker",
      "emblems": [
        "Custom Mage Emblem",
        "Agility",
        "Festival of Blood",
        "Temporal Reign"
      ],
      "items": [
        "Magic Shoes",
        "Enchanted Talisman",
        "Queen's Wings",
        "Concentrated Energy",
        "Brute Force Breastplate",
        "Clock of Destiny"
      ]
    }
  },
  {
    "slug": "diggie",
    "name": "Diggie",
    "title": "Roam",
    "role": "support",
    "difficulty": 2,
    "stats": {
      "damage": 2,
      "durability": 3,
      "control": 4
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/diggie.png",
    "strengths": [
      "İyileştirme ve kalkanla taşıyıcıyı ayakta tutar",
      "Takım savaşında tempo belirler"
    ],
    "weaknesses": [
      "Kendi başına kırılgandır",
      "Pozisyon hatasında çabuk düşer"
    ],
    "emblem": "support",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Young Again",
        "desc": "Upon death, Diggie reverses time and turns to egg form, in which he can continue to move around and gains a new set of skills. He cannot be targeted in egg form and will revive after a period of time."
      },
      {
        "key": "Skill 1",
        "name": "Skill 1",
        "desc": "DefaultEgg Form"
      },
      {
        "key": "Skill 2",
        "name": "Skill 2",
        "desc": "DefaultEgg Form"
      },
      {
        "key": "Ult",
        "name": "Ultimate",
        "desc": "DefaultEgg Form"
      }
    ],
    "build": {
      "spell": "Revitalize",
      "emblems": [
        "Custom Support Emblem",
        "Inspire",
        "Focusing Mark",
        "Pull Yourself Together"
      ],
      "items": [
        "Magic Shoes",
        "Enchanted Talisman",
        "Glowing Wand",
        "Genius Wand",
        "Guardian Helmet",
        "Immortality"
      ]
    }
  },
  {
    "slug": "dyrroth",
    "name": "Dyrroth",
    "title": "exp lane, jungle",
    "role": "fighter",
    "difficulty": 2,
    "stats": {
      "damage": 4,
      "durability": 4,
      "control": 3
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/dyrroth.png",
    "strengths": [
      "Uzun savaşlarda dayanıklılığı yüksektir",
      "Koridor baskısında istikrarlıdır"
    ],
    "weaknesses": [
      "Mesafe kapatmakta zorlanabilir",
      "Kalabalık kontrolle yavaşlar"
    ],
    "emblem": "fighter",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Wrath of the Abyss",
        "desc": "When Dyrroth's Rage reaches 50%, he will enhance Burst Strike and Spectre Step."
      },
      {
        "key": "Skill 1",
        "name": "Burst Strike",
        "desc": "Dyrroth releases a burst strike in a designated direction. Each burst deals 200–450 (+60% Extra Physical Attack) Physical Damage to enemies and slows them by 25% for 1.5 seconds. (The damage decays against the same target and decreases to only 75% on minions.)Abyss Enhanced: Burst Strike has a longer range, deals 140% of the original…"
      },
      {
        "key": "Skill 2",
        "name": "Spectre Step",
        "desc": "Dyrroth dashes in the designated direction. He will stop when he hits a [non-minion] target, dealing 230–355 (+60% Extra Physical Attack) Physical Damage to enemies. When he uses this skill again, he will lock onto a target and release a Fatal Strike, dealing [a total of] 345–570 (+120% Extra Physical Attack) Physical Damage. Enemy…"
      },
      {
        "key": "Ult",
        "name": "Abysm Strike",
        "desc": "After a short delay, Dyrroth launches a destrucive strike in the target direction (cannot be interrupted), dealing 650–1250 (+250% Extra Physical Attack) (+enemies' 20% Lost HP) Physical Damage to enemies along the way and slowing them by 55% for 0.8 seconds."
      }
    ],
    "build": {
      "spell": "Retribution",
      "emblems": [
        "Custom Fighter Emblem",
        "Thrill",
        "Festival of Blood",
        "Brave Smite"
      ],
      "items": [
        "Tough Boots",
        "War Axe",
        "Hunter Strike",
        "Blade of the Heptaseas",
        "Malefic Roar",
        "Immortality"
      ]
    }
  },
  {
    "slug": "edith",
    "name": "Edith",
    "title": "exp lane, roam",
    "role": "tank",
    "difficulty": 2,
    "stats": {
      "damage": 2,
      "durability": 5,
      "control": 5
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/edith.png",
    "strengths": [
      "Ön safta takımı korur",
      "Savaş başlatan kalabalık kontrolü vardır"
    ],
    "weaknesses": [
      "Hasarı düşüktür",
      "Kombo kaçarsa etkisi düşer"
    ],
    "emblem": "tank",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Overload",
        "desc": "After each skill cast, Edith and Phylax become Overloaded for 3 seconds, during which all Basic Attacks will trigger chain lightning, dealing extra Magic Damage equal to (+30% Total Magic Power)(+target's 4–8% Total HP) to up to 4 enemies.Chain lightning damage against Minions is increased to 150%."
      },
      {
        "key": "Skill 1",
        "name": "Skill 1",
        "desc": "PhylaxEdith"
      },
      {
        "key": "Skill 2",
        "name": "Skill 2",
        "desc": "PhylaxEdith"
      },
      {
        "key": "Ult",
        "name": "Primal WrathMorph",
        "desc": "Passive: When inside Phylax, Edith can accumulate Wrath according to the damage she receives (calculated before damage reduction).Active: Edith ejects herself forward from Phylax, knocking back nearby enemies. After that, she takes flight and can perform ranged Basic Attacks, each dealing 35–65 (+75% Total Physical Attack) (+25% Total…"
      }
    ],
    "build": {
      "spell": "Flicker",
      "emblems": [
        "Custom Tank Emblem",
        "Agility",
        "Festival of Blood",
        "Concussive Blast"
      ],
      "items": [
        "Rapid Boots",
        "Thunder Belt",
        "Dominance Ice",
        "Starlium Scythe",
        "Blade Armor",
        "Ice Queen Wand"
      ]
    }
  },
  {
    "slug": "esmeralda",
    "name": "Esmeralda",
    "title": "EXP Koridoru",
    "role": "tank",
    "difficulty": 2,
    "stats": {
      "damage": 2,
      "durability": 5,
      "control": 5
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/esmeralda.png",
    "strengths": [
      "Ön safta takımı korur",
      "Savaş başlatan kalabalık kontrolü vardır"
    ],
    "weaknesses": [
      "Hasarı düşüktür",
      "Kombo kaçarsa etkisi düşer"
    ],
    "emblem": "tank",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Starmoon Casket",
        "desc": "Esmeralda manipulates Stardust and Frostmoon: Stardust deals Physical Damage while Frostmoon deals Magic Damage and gives the target a shield equal to 135% of Frostmoon's damage dealt. Each Basic Attack deals (+100% Total Physical Attack) Physical Damage and 100 (+75% Total Magic Power) Magic Damage.The damage dealt by Esmeralda…"
      },
      {
        "key": "Skill 1",
        "name": "Frostmoon Shield",
        "desc": "Esmeralda gains 300–750 (+150% Total Magic Power) shield and 40% Movement Speed which rapidly decays over its duration for 4 seconds. Meanwhile, she gradually transforms the shields of her nearby enemies into her own shield,[amount unknown] capped at 50% of her Max HP."
      },
      {
        "key": "Skill 2",
        "name": "Stardust Dance",
        "desc": "Esmeralda waves Stardust and Frostmoon, dealing 240–440 (+60% Total Physical Attack) Physical Damage and 300–550 (+120% Total Magic Power) Magic Damage to nearby enemies. Each time she deals damage to a hero, the cooldown of Frostmoon Shield is reduced by 1.5 seconds (damaging non-hero units grants a 0.5 seconds reduction) and the…"
      },
      {
        "key": "Ult",
        "name": "Falling Starmoon",
        "desc": "Esmeralda coheres the power of Astrospace into her two weapons - Stardust and Frostmoon. The longer this skill is channeled, the longer the cast range.Use Again: Esmeralda casts the Stardust at the target location, dealing 350–650 (+90% Total Physical Attack) Physical Damage, and then blinks to target location and casts Frostmoon,…"
      }
    ],
    "build": {
      "spell": "Flicker",
      "emblems": [
        "Custom Mage Emblem",
        "Bargain Hunter",
        "Thrill",
        "Lethal Ignition"
      ],
      "items": [
        "Arcane Boots",
        "Clock of Destiny",
        "Genius Wand",
        "Winter Crown",
        "Fleeting Time",
        "Oracle"
      ]
    }
  },
  {
    "slug": "estes",
    "name": "Estes",
    "title": "Ayışığı Kralı",
    "role": "support",
    "difficulty": 2,
    "stats": {
      "damage": 2,
      "durability": 2,
      "control": 3
    },
    "gradient": "linear-gradient(150deg,#135e4b,#7dd8b0)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/estes.png",
    "strengths": [
      "Takım savaşında toplu iyileştirme yapar",
      "Sessizlik alanı savaşı bozar",
      "Ult ile düşük canlıları ayağa kaldırır"
    ],
    "weaknesses": [
      "Hareketsizdir",
      "Burst hasara karşı kırılgandır"
    ],
    "emblem": "support",
    "counters": [
      "Saber",
      "Karina"
    ],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Scripture of the Moonlight",
        "desc": "Yakındaki müttefiklerin kritik anda hayatta kalmasına yardımcı olur."
      },
      {
        "key": "Skill 1",
        "name": "Moonlight Immersion",
        "desc": "Bağlantı kurduğu müttefiki zamanla iyileştirir."
      },
      {
        "key": "Skill 2",
        "name": "Domain of Moon Goddess",
        "desc": "Ay alanı oluşturur; yavaşlatma ve sessizlik uygular."
      },
      {
        "key": "Ult",
        "name": "Blessing of Moon Goddess",
        "desc": "İyileştirmeyi güçlendirir ve takımı toparlar."
      }
    ],
    "build": {
      "spell": "Revitalize",
      "emblems": [
        "Custom Support Emblem",
        "Quantum Charge",
        "Inspire",
        "Pull Yourself Together"
      ],
      "items": [
        "Demon Shoes",
        "Thunder Belt",
        "Flask of the Oasis",
        "Fleeting Time",
        "Holy Crystal",
        "Blood Wings"
      ]
    }
  },
  {
    "slug": "eudora",
    "name": "Eudora",
    "title": "Yıldırım Kraliçesi",
    "role": "mage",
    "difficulty": 1,
    "stats": {
      "damage": 5,
      "durability": 1,
      "control": 4
    },
    "gradient": "linear-gradient(150deg,#6b4dc9,#f0c25a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/eudora.png",
    "strengths": [
      "Tek hedefe patlama hasarı çok yüksek",
      "Sersemletme kombo başlatır",
      "Yeni başlayanlar için basittir"
    ],
    "weaknesses": [
      "Hareketsizdir, üzerine binilirse düşer",
      "Mesafe kaybederse hasar veremez"
    ],
    "emblem": "mage",
    "counters": [
      "Saber",
      "Karina",
      "Zilong"
    ],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Superconductor",
        "desc": "Yıldırım isabetleri hedefi kısa süre işaretler; sonraki vuruşlar ek hasar verir."
      },
      {
        "key": "Skill 1",
        "name": "Forked Lightning",
        "desc": "İleri yıldırım gönderir, yakındaki rakiplere de sıçrayabilir."
      },
      {
        "key": "Skill 2",
        "name": "Stun",
        "desc": "Hedefi kısa süre sersemletir."
      },
      {
        "key": "Ult",
        "name": "Thunderwrath",
        "desc": "Bölgeye dev yıldırım düşürür; kombo bitiricisidir."
      }
    ],
    "build": null
  },
  {
    "slug": "fanny",
    "name": "Fanny",
    "title": "Orman",
    "role": "assassin",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 2,
      "control": 2
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/fanny.png",
    "strengths": [
      "Tek hedefi hızlı avlar",
      "Rotasyon ve baskın gücü yüksektir"
    ],
    "weaknesses": [
      "Önden başlatılırsa fokuslanır",
      "Kalabalık kontrolle durdurulur"
    ],
    "emblem": "assassin",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Air Superiority",
        "desc": "During fight, Fanny deals 10%–20% extra damage to enemies hit (scales with flying speed[speed unknown]) and applies a stack of Prey Mark to them (up to 2 stacks) on each attack. Her subsequent skill hits on marked enemy heroes restore 7 energy per stack for her. The energy restoration is reduced[amount unknown] if she hits multiple…"
      },
      {
        "key": "Skill 1",
        "name": "Tornado Strike",
        "desc": "Fanny whirls her blades, dealing 300–540 (+80% Total Physical Attack) Physical Damage to nearby enemies."
      },
      {
        "key": "Skill 2",
        "name": "Steel Cable",
        "desc": "No way I'm going on foot!Fanny shoots a cable in the target direction that pulls her to the first obstacle hit. She can cast this skill again within 2 seconds until her energy runs out. Each successive cast reduces the skill's energy cost by 2.Fanny automatically casts Tornado Strike upon hitting an enemy mid-flight, as long as her…"
      },
      {
        "key": "Ult",
        "name": "Cut Throat",
        "desc": "Fanny leaps at the target enemy hero or Creep with her blades, dealing 500–860 (+240% Extra Physical Attack) Physical Damage. Each stack of Prey Mark of the target increases this damage by 20%."
      }
    ],
    "build": {
      "spell": "Ice Retribution",
      "emblems": [
        "Custom Assassin Emblem",
        "Rupture",
        "Master Assassin",
        "Lethal Ignition"
      ],
      "items": [
        "Tough Boots",
        "Blade of the Heptaseas",
        "Hunter Strike",
        "Malefic Roar",
        "Blade of Despair",
        "Rose Gold Meteor"
      ]
    }
  },
  {
    "slug": "faramis",
    "name": "Faramis",
    "title": "Orta Koridor",
    "role": "support",
    "difficulty": 2,
    "stats": {
      "damage": 2,
      "durability": 3,
      "control": 4
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/faramis.png",
    "strengths": [
      "İyileştirme ve kalkanla taşıyıcıyı ayakta tutar",
      "Takım savaşında tempo belirler"
    ],
    "weaknesses": [
      "Kendi başına kırılgandır",
      "Pozisyon hatasında çabuk düşer"
    ],
    "emblem": "support",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Vicious Retrieval",
        "desc": "Every 4 seconds, Faramis's next skill against enemy heroes and summoned objects generates a soul fragment on the spot. Faramis can absorb the soul fragment to restore 100 (+50% Total Magic Power) HP and gain 2 extra Magic Power (up to 40 stacks). Upon death, he consumes the absorbed soul fragments to reduce the respawn timer, each…"
      },
      {
        "key": "Skill 1",
        "name": "Shadow Stampede",
        "desc": "Faramis enters the Shadow state for 3 seconds, gaining 70% extra Movement Speed, 25 extra Physical and Magic Defense, 20% cooldown reduction of this skill, and the ability to move through terrain. Enemy heroes that come into contact with Faramis in this state are dealt 250–400 (+60% Total Magic Power) Magic Damage and applied with a…"
      },
      {
        "key": "Skill 2",
        "name": "Ghost Bursters",
        "desc": "Faramis gathers Nether energy in a fan-shaped area ahead, dealing 330–480 (+144% Total Magic Power) Magic Damage to enemies within. The energy will then split and bounce to nearby enemies, dealing 200–300 (+72% Total Magic Power) Magic Damage (splits up to 2 times on enemy hero hits and 1 time on non-enemy hero hits)."
      },
      {
        "key": "Ult",
        "name": "Cult AltarDeath Immune",
        "desc": "Faramis turns his surroundings into the Nether Realm for 6s, making affected allied hero (including himself) enter the Specter state and granting them 400–800 plus 10 (+5% Total Magic Power)% extra HP and 50% extra Movement Speed for 1s. When Specter state breaks, the hero will clear all debuffs and enter a brief Resurrection state…"
      }
    ],
    "build": {
      "spell": "Flicker",
      "emblems": [
        "Custom Assassin Emblem",
        "Rupture",
        "Weapon Master",
        "Impure Rage"
      ],
      "items": [
        "Arcane Boots",
        "Glowing Wand",
        "Holy Crystal",
        "Blood Wings",
        "Lightning Truncheon",
        "Divine Glaive"
      ]
    }
  },
  {
    "slug": "floryn",
    "name": "Floryn",
    "title": "Roam",
    "role": "support",
    "difficulty": 2,
    "stats": {
      "damage": 2,
      "durability": 3,
      "control": 4
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/floryn.png",
    "strengths": [
      "İyileştirme ve kalkanla taşıyıcıyı ayakta tutar",
      "Takım savaşında tempo belirler"
    ],
    "weaknesses": [
      "Kendi başına kırılgandır",
      "Pozisyon hatasında çabuk düşer"
    ],
    "emblem": "support",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Passive",
        "desc": "Main article: Flower of Hope, Lantern of Hope DewBuffDew's Lantern will permanently increase Floryn's attributes by a small amount.After leaving combat in 5 seconds, Floryn can share the Flower of Hope with an allied hero (30 seconds cooldown), which will grant them a 150 (+80% Total Magic Power) shield each time they are healed by…"
      },
      {
        "key": "Skill 1",
        "name": "Sow",
        "desc": "Floryn tosses an Energy Seed at a target enemy, dealing 180–330 (+100% Total Magic Power) Magic Damage. Healing Fruits will then spawn and bounce to nearby allied heroes, restoring [175–225 (+90% Total Magic Power) HP]. Icon variants"
      },
      {
        "key": "Skill 2",
        "name": "Sprout",
        "desc": "Floryn casts a blob of energy ahead and explodes upon hitting an enemy, dealing 175–350 (+90% Total Magic Power) Magic Damage to nearby enemies stunning them for 0.7 seconds (and revealing their positions briefly).[duration needed]"
      },
      {
        "key": "Ult",
        "name": "Bloom",
        "desc": "Floryn resonates with Dew's power, restoring 250–450 (+100% Total Magic Power) HP to all allied heroes 2 times no matter where they are on the battlefield. This effect removes any Healing Reduction or Shield Reduction effects on allied heroes, and makes them immune to the effects for 2 seconds. Icon variants"
      }
    ],
    "build": {
      "spell": "Flicker",
      "emblems": [
        "Custom Support Emblem",
        "Agility",
        "Pull Yourself Together",
        "Focusing Mark"
      ],
      "items": [
        "Demon Shoes",
        "Flask of the Oasis",
        "Oracle",
        "Holy Crystal",
        "Fleeting Time",
        "Immortality"
      ]
    }
  },
  {
    "slug": "franco",
    "name": "Franco",
    "title": "Unutulmuş Dev",
    "role": "tank",
    "difficulty": 2,
    "stats": {
      "damage": 3,
      "durability": 5,
      "control": 5
    },
    "gradient": "linear-gradient(150deg,#263238,#8e1e46)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/franco.png",
    "strengths": [
      "Kancayla hedef seçip yakalar",
      "Ult baskılaması taşıyıcıları kilitler",
      "Kalabalık kontrolü çok güçlüdür"
    ],
    "weaknesses": [
      "Kanca tutmazsa etkisi düşer",
      "Hareket hızı düşüktür"
    ],
    "emblem": "tank",
    "counters": [
      "Layla",
      "Eudora",
      "Angela"
    ],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Wasteland",
        "desc": "Savaş dışı kaldıkça can yenilenmesi artar."
      },
      {
        "key": "Skill 1",
        "name": "Iron Hook",
        "desc": "Uzak mesafeden hedefi kendine çeker."
      },
      {
        "key": "Skill 2",
        "name": "Fury Shock",
        "desc": "Çevresine dalga hasarı ve yavaşlatma uygular."
      },
      {
        "key": "Ult",
        "name": "Bloody Hunt",
        "desc": "Hedefi baskılar ve hareket edemez hâle getirir."
      }
    ],
    "build": {
      "spell": "Flicker",
      "emblems": [
        "Custom Assassin Emblem",
        "War Cry",
        "Master Assassin",
        "Rupture"
      ],
      "items": [
        "Sky Piercer",
        "Blade of the Heptaseas",
        "Malefic Roar",
        "Blade of Despair",
        "Sea Halberd",
        "Great Dragon Spear"
      ]
    }
  },
  {
    "slug": "fredrinn",
    "name": "Fredrinn",
    "title": "Orman",
    "role": "fighter",
    "difficulty": 2,
    "stats": {
      "damage": 4,
      "durability": 4,
      "control": 3
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/fredrinn.png",
    "strengths": [
      "Uzun savaşlarda dayanıklılığı yüksektir",
      "Koridor baskısında istikrarlıdır"
    ],
    "weaknesses": [
      "Mesafe kapatmakta zorlanabilir",
      "Kalabalık kontrolle yavaşlar"
    ],
    "emblem": "fighter",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Crystalline Armor",
        "desc": "Fredrinn gains 1 Combo Point that lasts 5 seconds each time his skill hits a non-minion enemy, up to 4 Combo Points. His Ultimate costs different numbers of Combo Points at different skill levels. Fredrinn stores 100% of the damage he receives as Crystal Energy, which decays after 5 seconds at a rate of 10% Max HP per second. Fredrinn…"
      },
      {
        "key": "Skill 1",
        "name": "Piercing Strike",
        "desc": "Fredrinn thrusts his sword in the target direction, dealing 125 (+7% Total HP) Physical Damage to enemies hit and slowing them by 30% for 2 seconds. His next Basic Attack gains extra attack range and deals 85 (+100% Total Physical Attack) Physical Damage.[skill duration needed]This skill deals 150% damage to non-hero enemies. Icon…"
      },
      {
        "key": "Skill 2",
        "name": "Brave Assault",
        "desc": "Fredrinn dashes in the target direction, dealing 200 (+80% Extra Physical Attack) Physical Damage to the first non-minion enemy hit. His next Basic Attack knocks the target airborne for 0.3 seconds.[skill duration needed] Icon variants"
      },
      {
        "key": "Ult",
        "name": "Energy Eruption",
        "desc": "Fredrinn deals 300 (+100% Extra Physical Attack) Physical Damage to nearby enemies and taunts them for 1 second. Hitting a non-minion enemy grants Fredrinn 15-35 Physical and Magic Defense for 3 seconds and reduces the cooldowns of Piercing Strike and Brave Assault by 75%.This skill costs 1 Combo Point. Icon variants"
      }
    ],
    "build": {
      "spell": "Ice Retribution",
      "emblems": [
        "Custom Fighter Emblem",
        "Brave Smite",
        "Seasoned Hunter",
        "Vitality"
      ],
      "items": [
        "Tough Boots",
        "Oracle",
        "Queen's Wings",
        "Guardian Helmet",
        "Brute Force Breastplate",
        "Chastise Pauldron"
      ]
    }
  },
  {
    "slug": "freya",
    "name": "Freya",
    "title": "exp lane, jungle",
    "role": "fighter",
    "difficulty": 2,
    "stats": {
      "damage": 4,
      "durability": 4,
      "control": 3
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/freya.png",
    "strengths": [
      "Uzun savaşlarda dayanıklılığı yüksektir",
      "Koridor baskısında istikrarlıdır"
    ],
    "weaknesses": [
      "Mesafe kapatmakta zorlanabilir",
      "Kalabalık kontrolle yavaşlar"
    ],
    "emblem": "fighter",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Power of Einherjar",
        "desc": "After casting a skill, Freya gains 200% Attack Speed for her next 2 Basic Attacks (this effect can stack up to 6 times). Freya gains 1 stack of Sacred Orb on each Basic Attack and can spend Sacred Orb stacks to cast Spirit Combo consecutively."
      },
      {
        "key": "Skill 1",
        "name": "Leap of Faith",
        "desc": "Freya jumps to the target location, dealing 200–300 (+80% Extra Physical Attack) Physical Damage to enemies hit and pulling them towards her."
      },
      {
        "key": "Skill 2",
        "name": "Spirit Combo",
        "desc": "Freya strikes in the target direction, gaining a 60–260 (+70% Extra Physical Attack) shield while dealing 20–230 (+90% Extra Physical Attack) Physical Damage to enemies hit and slowing them by 30% for 0.5 seconds. Freya can cast this skill again withnin 3.5 seconds at the cost of 2 stacks of Sacred Orb. On the 3rd cast, Freya leaps…"
      },
      {
        "key": "Ult",
        "name": "Valkyrie DescentMorph",
        "desc": "My faith is my guardian!Freya gains 6 stacks of Sacred Orb and enters the Valkyrie state, gaining a 600–900 (+180% Extra Physical Attack) shield and 30&Ndash;70 Physical Attack. Meanwhile, her Basic Attacks become ranged and deal splash damage. The Valkyrie state lasts for 10 seconds."
      }
    ],
    "build": {
      "spell": "Inspire",
      "emblems": [
        "Custom Fighter Emblem",
        "Rupture",
        "Festival of Blood",
        "Brave Smite"
      ],
      "items": [
        "Rapid Boots",
        "Corrosion Scythe",
        "War Axe",
        "Queen's Wings",
        "Oracle",
        "Immortality"
      ]
    }
  },
  {
    "slug": "gatotkaca",
    "name": "Gatotkaca",
    "title": "roam, exp lane",
    "role": "tank",
    "difficulty": 2,
    "stats": {
      "damage": 2,
      "durability": 5,
      "control": 5
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/gatotkaca.png",
    "strengths": [
      "Ön safta takımı korur",
      "Savaş başlatan kalabalık kontrolü vardır"
    ],
    "weaknesses": [
      "Hasarı düşüktür",
      "Kombo kaçarsa etkisi düşer"
    ],
    "emblem": "tank",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Steel Bones",
        "desc": "Gatotkaca gains [1] Physical Defense equal to 2% of his lost HP (up to 100). For every 300 damage he takes (calculated before damage reduction), he gains 5 Rage (up to 100).Upon reaching over 25 Rage, Gatotkaca's next Basic Attack becomes enhanced, consuming all Rage to deal extra Magic Damage and recover. The extra damage scales with…"
      },
      {
        "key": "Skill 1",
        "name": "Blast Iron Fist",
        "desc": "Gatotkaca slams the ground, creating a shattered zone in the target direction while dealing 200–300 (+150% Total Magic Power) Magic Damage to enemies within. Enemies in the shattered zone will take 100–150 (+20% Total Magic Power) Magic Damage per second and be slowed by 30%."
      },
      {
        "key": "Skill 2",
        "name": "Unbreakable",
        "desc": "Impregnable!Gatotkaca begins channeling, then sprints in the target direction with a battle cry, forcing enemies on the path to attack him and deal 200–300 (+100% Total Magic Power) Magic Damage for 1.5 seconds. The sprint distance scales with the channel time. Canceling the Skill reduces 50% of the remaining Cooldown."
      },
      {
        "key": "Ult",
        "name": "Avatar of the Guardian",
        "desc": "A leap holds the world in awe.Gatotkaca jumps to the target location, dealing 500–1000 (+300% Total Magic Power) Magic Damage to nearby enemies and knocking them airborne for 1 second. Enemies near the center of the area will be knocked airborne for a longer duration, while enemies on the fringes will be pulled to the center.The…"
      }
    ],
    "build": {
      "spell": "Vengeance",
      "emblems": [
        "Custom Fighter Emblem",
        "Firmness",
        "Tenacity",
        "Lethal Ignition"
      ],
      "items": [
        "Tough Boots",
        "Starlium Scythe",
        "Concentrated Energy",
        "Holy Crystal",
        "Glowing Wand",
        "Immortality"
      ]
    }
  },
  {
    "slug": "gloo",
    "name": "Gloo",
    "title": "exp lane, roam",
    "role": "tank",
    "difficulty": 2,
    "stats": {
      "damage": 2,
      "durability": 5,
      "control": 5
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/gloo.png",
    "strengths": [
      "Ön safta takımı korur",
      "Savaş başlatan kalabalık kontrolü vardır"
    ],
    "weaknesses": [
      "Hasarı düşüktür",
      "Kombo kaçarsa etkisi düşer"
    ],
    "emblem": "tank",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Passive",
        "desc": "Stick, StickSlow BuffEnemies gain a stack of Sticky each time they're hit by Gloo's skills, decreasing their Movement Speed by 4% for 6 seconds. Stacks up to 5. Each stack of Sticky on an enemy reduces their damage dealt to Gloo by 4%."
      },
      {
        "key": "Skill 1",
        "name": "Skill 1",
        "desc": "Slam, SlamAOE CC | Spell Vamp Ratio: 50%Gloo reaches out and slams the ground, dealing 80 (+80% Total Magic Power) Magic Damage to the enemy. At the final, a Goo is left behind that explodes after 3 seconds to deal 300–450 (+12% Extra HP) Magic Damage to nearby enemies and immobilize them for 1 second. If Gloo touches the Goo, it will…"
      },
      {
        "key": "Skill 2",
        "name": "Skill 2",
        "desc": "Spread, SpreadCC AOE | Spell Vamp Ratio: 50%Gloo splits into Goos, dealing 100–200 (+80% Total Magic Power) Magic Damage to enemies in a fan-shaped area and immobilizing them for 0.5 seconds. While split, Gloo gains 10% Movement Speed and deals 80 (+15% Total Magic Power) Magic Damage every 0.25 seconds to enemies it touches, lasting…"
      },
      {
        "key": "Ult",
        "name": "Ultimate",
        "desc": "Grab, GrabAttach Heal | Spell Vamp Ratio: 50%One is all. (All is one.)Unlocked when any enemy hero has full Sticky stacks. Gloo attaches itself to the target enemy hero for up to 9 seconds, recovering 25%-30% of its Max HP. For the duration, its Basic Attacks are converted to deal 30–90 (+50% Total Magic Power) (+6% Extra HP) Magic…"
      }
    ],
    "build": {
      "spell": "Sprint",
      "emblems": [
        "Custom Common Emblem",
        "Agility",
        "Tenacity",
        "Brave Smite"
      ],
      "items": [
        "Rapid Boots",
        "Cursed Helmet",
        "Dominance Ice",
        "Clock of Destiny",
        "Radiant Armor",
        "Antique Cuirass"
      ]
    }
  },
  {
    "slug": "gord",
    "name": "Gord",
    "title": "Orta Koridor",
    "role": "mage",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 1,
      "control": 4
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/gord.png",
    "strengths": [
      "Alan hasarı ve dürtme gücü yüksektir",
      "Kalabalık kontrolüyle savaş başlatır"
    ],
    "weaknesses": [
      "Hareketsiz kalırsa hedef olur",
      "Mesafe kaybedince etkisi düşer"
    ],
    "emblem": "mage",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Mystic Favor",
        "desc": "After Gord hits an enemy 4 times with Basic Attacks or skills within a short period of time, the next attack on the target will deal an additional 140 (+60% Total Magic Power) True Damage and slow them by 20% for 1 second (the slow effect stacks up to 2 times)."
      },
      {
        "key": "Skill 1",
        "name": "Mystic Projectile",
        "desc": "Gord conjures a Mystic Orb that bounces in the target direction and explodes on the first enemy hit, dealing 270–495 (+80% Total Magic Power) Magic Damage to enemies in the area, while stunning them and revealing their locations for 1 second."
      },
      {
        "key": "Skill 2",
        "name": "Mystic Injunction",
        "desc": "Gord create an energy field in the target area, dealing 55–105 (+16% Total Magic Power) Magic Damage every 0.3 second to enemies within (up to 13 times)."
      },
      {
        "key": "Ult",
        "name": "Mystic Gush",
        "desc": "Gord unleashes an energy beam in the target direction, dealing 110–210 (+32% Total Magic Power) Magic Damage to enemies hit every 0.2 seconds (up to 16 times). The direction of the beam can be adjusted using the Joystick."
      }
    ],
    "build": {
      "spell": "Flicker",
      "emblems": [
        "Custom Mage Emblem",
        "Inspire",
        "Wilderness Blessing",
        "Impure Rage"
      ],
      "items": [
        "Magic Shoes",
        "Glowing Wand",
        "Lightning Truncheon",
        "Blood Wings",
        "Ice Queen Wand",
        "Divine Glaive"
      ]
    }
  },
  {
    "slug": "granger",
    "name": "Granger",
    "title": "Ölümün Şarkıcısı",
    "role": "marksman",
    "difficulty": 3,
    "stats": {
      "damage": 5,
      "durability": 2,
      "control": 1
    },
    "gradient": "linear-gradient(150deg,#14161c,#c3141f)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/granger.png",
    "strengths": [
      "Uzun menzilli dürtme hasarı çok yüksek",
      "Orman ve altın koridorunda oynanabilir",
      "Menzil avantajıyla arka hattı tehdit eder"
    ],
    "weaknesses": [
      "Şarjör/enerji yönetimi gerekir",
      "Yakından baskıya açıktır"
    ],
    "emblem": "marksman",
    "counters": [
      "Zilong",
      "Karina"
    ],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Capriccio / Demonic Energy",
        "desc": "Silahlar Şeytani Enerji tüketir. Kahraman ve orman yaratığı öldürmek kapasiteyi artırır."
      },
      {
        "key": "Skill 1",
        "name": "Rhapsody",
        "desc": "Hedefe mermi yağmuru göndererek fiziksel hasar verir."
      },
      {
        "key": "Skill 2",
        "name": "Death Brakes",
        "desc": "İleri atılma ve yeniden konumlanma sağlar."
      },
      {
        "key": "Ult",
        "name": "Death Sonata",
        "desc": "Çok uzak mesafeden tek atışlar gönderir."
      }
    ],
    "build": {
      "spell": "Flicker",
      "emblems": [
        "Custom Assassin Emblem",
        "Thrill",
        "Bargain Hunter",
        "Temporal Reign"
      ],
      "items": [
        "Tough Boots",
        "Sky Piercer",
        "Hunter Strike",
        "Blade of the Heptaseas",
        "Endless Battle",
        "Malefic Roar"
      ]
    }
  },
  {
    "slug": "grock",
    "name": "Grock",
    "title": "roam, exp lane",
    "role": "tank",
    "difficulty": 2,
    "stats": {
      "damage": 2,
      "durability": 5,
      "control": 5
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/grock.png",
    "strengths": [
      "Ön safta takımı korur",
      "Savaş başlatan kalabalık kontrolü vardır"
    ],
    "weaknesses": [
      "Hasarı düşüktür",
      "Kombo kaçarsa etkisi düşer"
    ],
    "emblem": "tank",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Bastion of StoneBuffGrock gains a",
        "desc": "equal to 10% of his Max HP and empowers the next Basic Attack to deal Physical Damage equal to 4 (+2% Total Physical Defense)% of the target's Max HP (capped at 300 (+20 × Hero Level) against non-hero units). This effect has a 18-12 seconds cooldown (decreases with level), which reduces by 200% when near terrain. Grock gains Control…"
      },
      {
        "key": "Skill 1",
        "name": "Mighty Swing",
        "desc": "Grock strikes forward with massive force, dealing 240–440 (+100% Extra Physical Attack) Physical Damage. Enemies with obstacle, launched airborne, and take extra Physical Damage equal to 4 (+2% Total Physical Defense)% of their Max HP (capped at 300 (+20 × Hero Level) against non-hero units). If there are no obstacles behind, enemies…"
      },
      {
        "key": "Skill 2",
        "name": "Earthen Rampart",
        "desc": "After a brief delay, Grock summons a stone wall in the target area, dealing 100–200 (+60% Extra Physical Attack) Physical Damage and knocking enemies towards him. Use Again: Cancel the wall early."
      },
      {
        "key": "Ult",
        "name": "Tectonic Charge",
        "desc": "The brave fear nothing.Grock charges forward, dealing 100 (+50% Total Physical Attack) Physical Damage to enemies in his path. Upon hitting terrain, he immediately stops and triggers a massive explosion that knocks nearby enemies airborne for 1 second and deals (+300% Total Physical Attack) . If this skill doesn't hit terrain, 50% of…"
      }
    ],
    "build": {
      "spell": "Flicker",
      "emblems": [
        "Custom Tank Emblem",
        "Brave Smite",
        "Wilderness Blessing",
        "Firmness"
      ],
      "items": [
        "Rapid Boots",
        "Thunder Belt",
        "Dominance Ice",
        "Antique Cuirass",
        "Chastise Pauldron",
        "Blade Armor"
      ]
    }
  },
  {
    "slug": "guinevere",
    "name": "Guinevere",
    "title": "EXP Koridoru",
    "role": "fighter",
    "difficulty": 2,
    "stats": {
      "damage": 4,
      "durability": 4,
      "control": 3
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/guinevere.png",
    "strengths": [
      "Uzun savaşlarda dayanıklılığı yüksektir",
      "Koridor baskısında istikrarlıdır"
    ],
    "weaknesses": [
      "Mesafe kapatmakta zorlanabilir",
      "Kalabalık kontrolle yavaşlar"
    ],
    "emblem": "fighter",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Super Magic",
        "desc": "Guinevere deals 25% extra damage to airborne enemies.Guinevere deals (+80% Total Physical Attack) (+60% Total Magic Power) Magic Damage with her Basic Attacks and accumulates Super Magic each time she deals damage. When she's fully charged, her next Basic Attack becomes guided, dealing 80 (+100% Total Physical Attack) (+120% Total…"
      },
      {
        "key": "Skill 1",
        "name": "Energy Wave",
        "desc": "Guinevere releases an energy orb in the target direction, dealing 300–525 (+130% Total Magic Power) Magic Damage to the first enemy hit and slowing them by 50% for 1.2 seconds. Successfully hitting an enemy reduces all her skill cooldowns by 1 second."
      },
      {
        "key": "Skill 2",
        "name": "Spatial Migration",
        "desc": "Guinevere thumps at the target location for 250–400 (+80% Total Magic Power) Magic Damage[, slowing enemies within it by 50% for 1 second]. Enemy heroes and creeps hit will be knocked airborne for 1 second and take 125–200 (+50% Total Magic Power) additional Magic Damage. After cast, Guinevere can reactivate the skill in 5 seconds to…"
      },
      {
        "key": "Ult",
        "name": "Violet Requiem",
        "desc": "Where to find my bosom friend?Guinevere creates a force field around her [for 2 seconds], attacking nearby enemies 11 times within 2 seconds, dealing 650–910 (+500% Total Magic Power) Magic Damage in total. If the enemy hit is already airborne, they will be knocked airborne again, up to 6 additional times. Guinevere is immune to crowd…"
      }
    ],
    "build": {
      "spell": "Flicker",
      "emblems": [
        "Custom Fighter Emblem",
        "Temporal Reign",
        "Festival of Blood",
        "Inspire"
      ],
      "items": [
        "Magic Shoes",
        "Concentrated Energy",
        "Clock of Destiny",
        "Brute Force Breastplate",
        "Queen's Wings",
        "Radiant Armor"
      ]
    }
  },
  {
    "slug": "gusion",
    "name": "Gusion",
    "title": "jungle, mid lane",
    "role": "assassin",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 2,
      "control": 2
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/gusion.png",
    "strengths": [
      "Tek hedefi hızlı avlar",
      "Rotasyon ve baskın gücü yüksektir"
    ],
    "weaknesses": [
      "Önden başlatılırsa fokuslanır",
      "Kalabalık kontrolle durdurulur"
    ],
    "emblem": "assassin",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Dagger Specialist",
        "desc": "Each skill cast adds a rune to Gusion's dagger (stacks up to 4 times). Each stack enhances Gusion's next Basic Attack to deal additional damage equal to 3% of the target's max HP and restore 50 (+25% Total Magic Power) HP to himself."
      },
      {
        "key": "Skill 1",
        "name": "Sword Spike",
        "desc": "Gusion throws a dagger in the target direction, dealing 200–300 (+50% Total Magic Power) Magic Damage to the first enemy hit and marking them.Use Again}: Gusion moves behind the marked enemy, dealing 200–300 (+100% Total Magic Power) Magic Damage to them. This skill cannot be interrupted while Gusion is moving behind the marked enemy."
      },
      {
        "key": "Skill 2",
        "name": "Shadowblade Slaughter",
        "desc": "Gusion throws a volley of [five] daggers in the target direction, each dealing 110–210 (+50% Total Magic Power) Magic Damage to enemies hit and slowing them by 6% for 2 seconds (when hit by multiple daggers, the slow effect can stack up to 30%).Use Again: Gusion recalls the daggers, each dealing 65–115 (+40% Total Magic Power) Magic…"
      },
      {
        "key": "Ult",
        "name": "Incandescence",
        "desc": "Gusion dashes to the target location, resetting the cooldown of Sword Spike and Shadowblade Slaughter. If Shadowblade Slaugther was cast once before the reset, Gusion can throw another five daggers on his next Shadowblade Slaughter, and recall a total of ten daggers afterward.Use Again: Gusion dashes a short distance in the target…"
      }
    ],
    "build": {
      "spell": "Flicker",
      "emblems": [
        "Custom Mage Emblem",
        "Inspire",
        "Bargain Hunter",
        "Lethal Ignition"
      ],
      "items": [
        "Arcane Boots",
        "Genius Wand",
        "Holy Crystal",
        "Sky Piercer",
        "Divine Glaive",
        "Wishing Lantern"
      ]
    }
  },
  {
    "slug": "hanabi",
    "name": "Hanabi",
    "title": "Altın Koridoru",
    "role": "marksman",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 2,
      "control": 2
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/hanabi.png",
    "strengths": [
      "Arka hattan sürekli hasar verir",
      "Oyun sonunda takım savaşlarını taşır"
    ],
    "weaknesses": [
      "Yakın baskıya karşı kırılgandır",
      "Konum hatasında çabuk düşer"
    ],
    "emblem": "marksman",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Passive",
        "desc": "Ninjutsu: Petal BarrageBuffHanabi's Basic Attacks and Skills will launch Petal Blades after hitting a target, bouncing up to 4 times to nearby enemies (the first bounce deals 40% of the damage, and subsequent bounces deal 85% of the previous). Bounces from her Basic Attacks inherit a portion of Attack Effects. Icon variants"
      },
      {
        "key": "Skill 1",
        "name": "Skill 1",
        "desc": "Ninjutsu: EquinoxShield BuffPassive: The secret Ninjutsu of the Scarlet Shadow makes Hanabi immune to control effects when she has a shield from any source.Active: Hanabi gains a 300–600 (+40% Total Physical Attack) shield for 5 seconds. When the shield is active, Hanabi gains 20% Movement Speed, 25% Attack Speed, and 20% of damage…"
      },
      {
        "key": "Skill 2",
        "name": "Physical",
        "desc": "Ninjutsu: Soul ScrollAOEHanabi fires the energy Kunai in the targeted direction, dealing 450–600 (+80% Total Physical Attack) Physical Damage to enemies along the way and reducing their Movement Speed by 60% for 1 second. Enemy units hit will also be marked, allowing Hanabi's next Bounce Damage from Basic Attacks to deal 30–180 (+100%…"
      },
      {
        "key": "Ult",
        "name": "Ultimate",
        "desc": "Forbidden Jutsu: HiganbanaCC AOEA sprout without flowers. A blossom without leaves.Hanabi throws Higanbana in the targeted direction, dealing 300–500 (+50% Total Physical Attack) Physical Damage to the first enemy hero hit and immobilizing them for 0.8 seconds. After 1 second, Higanbana will bloom at the location of the first hit,…"
      }
    ],
    "build": {
      "spell": "Aegis",
      "emblems": [
        "Custom Marksman Emblem",
        "Fatal",
        "Bargain Hunter",
        "Weakness Finder"
      ],
      "items": [
        "Berserker's Fury",
        "Haas' Claws",
        "Windtalker",
        "Malefic Gun",
        "Blade of Despair",
        "Wind of Nature"
      ]
    }
  },
  {
    "slug": "hanzo",
    "name": "Hanzo",
    "title": "Orman",
    "role": "assassin",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 2,
      "control": 2
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/hanzo.png",
    "strengths": [
      "Tek hedefi hızlı avlar",
      "Rotasyon ve baskın gücü yüksektir"
    ],
    "weaknesses": [
      "Önden başlatılırsa fokuslanır",
      "Kalabalık kontrolle durdurulur"
    ],
    "emblem": "assassin",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Ame No HabakiriBuff",
        "desc": "dealt by Hanzo's Basic Attacks and skills inflicts a stack of Dark Ninjutsu on the target, up to 5 stacks. Ninjutsu: Demon Feast can only be cast on targets with full stacks of Dark Ninjutsu."
      },
      {
        "key": "Skill 1",
        "name": "Skill 1",
        "desc": "HanzoHanekage"
      },
      {
        "key": "Skill 2",
        "name": "Skill 2",
        "desc": "HanzoHanekage"
      },
      {
        "key": "Ult",
        "name": "Ultimate",
        "desc": "HanzoHanekage"
      }
    ],
    "build": {
      "spell": "Ice Retribution",
      "emblems": [
        "Custom Support Emblem",
        "Wilderness Blessing",
        "War Cry",
        "Agility"
      ],
      "items": [
        "Rapid Boots",
        "Corrosion Scythe",
        "Golden Staff",
        "Demon Hunter Sword",
        "Malefic Roar",
        "Sea Halberd"
      ]
    }
  },
  {
    "slug": "harith",
    "name": "Harith",
    "title": "gold lane, mid lane",
    "role": "mage",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 1,
      "control": 4
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/harith.png",
    "strengths": [
      "Alan hasarı ve dürtme gücü yüksektir",
      "Kalabalık kontrolüyle savaş başlatır"
    ],
    "weaknesses": [
      "Hareketsiz kalırsa hedef olur",
      "Mesafe kaybedince etkisi düşer"
    ],
    "emblem": "mage",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Key Insight",
        "desc": "Harith gains insight from his Key. He gains 7% Hybrid Lifesteal for each nearby enemy hero, stacking up to 35%."
      },
      {
        "key": "Skill 1",
        "name": "Synchro Fission",
        "desc": "Harith creates a phantom of himself in a distant location. Harith and his phantom will then release Synchro Fission toward each other, dealing 236–376 (+84% Total Magic Power) Magic Damage to all enemy units on the path. When the 2 energy waves collide, an explosion occurs, dealing 590–940 (+210% Total Magic Power) Magic Damage to all…"
      },
      {
        "key": "Skill 2",
        "name": "Chrono Dash",
        "desc": "Harith dashes towards the target direction. When he arrives, he steals Magic power from enemy heroes, generates a shield that absorbs at least 185–310 (+140% Total Magic Power) damage and enhances his next Basic Attack. Harith's enhanced Basic Attack deals 225–350 (+100% Total Physical Attack) (+100% Total Magic Power) Magic Damage…"
      },
      {
        "key": "Ult",
        "name": "Zaman Force",
        "desc": "They say geniuses recognize one another!, a quote from Harley.Harith uses his Key to summon the Zaman Force. When the multidimensional rift appears, the cooldown of Chrono Dash is reduced by 4 seconds. The rift initially slows enemy heroes in the area by 70% and will continuously slows enemy heroes by 35% afterwards. If Harith comes…"
      }
    ],
    "build": {
      "spell": "Purify",
      "emblems": [
        "Custom Support Emblem",
        "Inspire",
        "Wilderness Blessing",
        "Lethal Ignition"
      ],
      "items": [
        "Magic Shoes",
        "Starlium Scythe",
        "Feather of Heaven",
        "Blood Wings",
        "Concentrated Energy",
        "Divine Glaive"
      ]
    }
  },
  {
    "slug": "harley",
    "name": "Harley",
    "title": "Orman",
    "role": "assassin",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 2,
      "control": 2
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/harley.png",
    "strengths": [
      "Tek hedefi hızlı avlar",
      "Rotasyon ve baskın gücü yüksektir"
    ],
    "weaknesses": [
      "Önden başlatılırsa fokuslanır",
      "Kalabalık kontrolle durdurulur"
    ],
    "emblem": "assassin",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Magic Master",
        "desc": "DebuffHarley's mastery of magic allows his Basic Attack to deal 60 (+50%Total Physical Attack)(+60%Total Magic Power) Magic Damage. His attacks reduce the enemy's Magic Defense by 2 for 3 seconds on hit (up to 10 stacks)."
      },
      {
        "key": "Skill 1",
        "name": "Poker Trick",
        "desc": "Harley throws 3-5 waves of cards in the target direction, each dealing 130-210 (+25%Total Magic Power) Magic Damage to the first enemy hit and granting him 10% extra Attack Speed for 3 seconds on hit (up to 5-10 stacks). Enemies hit more than 3 times will take less damage from subsequent hits."
      },
      {
        "key": "Skill 2",
        "name": "Space Escape",
        "desc": "Harley blinks in the designated direction, leaving a magic hat at his place, increasing his Movement Speed by 30% for 2 seconds."
      },
      {
        "key": "Ult",
        "name": "Deadly Magic",
        "desc": "A single spark can start a praine fireHarley casts a magic ring of fire at the target enemy hero (can be blocked by other heroes), dealing them 200-400 (+60%Total Magic Power) Magic Damage and slowing them by 40% for 1.5 seconds. The magic ring stays around the enemy for 4 seconds, during which Harley can hit the magic ring to damage…"
      }
    ],
    "build": {
      "spell": "Retribution",
      "emblems": [
        "Custom Mage Emblem",
        "Lethal Ignition",
        "Master Assassin",
        "Inspire"
      ],
      "items": [
        "Arcane Boots",
        "Lightning Truncheon",
        "Sky Piercer",
        "Genius Wand",
        "Holy Crystal",
        "Blood Wings"
      ]
    }
  },
  {
    "slug": "hayabusa",
    "name": "Hayabusa",
    "title": "Orman",
    "role": "assassin",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 2,
      "control": 2
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/hayabusa.png",
    "strengths": [
      "Tek hedefi hızlı avlar",
      "Rotasyon ve baskın gücü yüksektir"
    ],
    "weaknesses": [
      "Önden başlatılırsa fokuslanır",
      "Kalabalık kontrolle durdurulur"
    ],
    "emblem": "assassin",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Passive",
        "desc": "Ninjutsu: Trace of ShadowBuffHayabusa's attacks apply a stack of Shadow Mark on hit (up to 4 stacks). Each stack lasts 6 seconds and increases Hayabusa's damage to the enemy by 5%. Icon variants Notes Hayabusa's basic attacks and non-ultimate skills can only apply Shadow Marks."
      },
      {
        "key": "Skill 1",
        "name": "Physical",
        "desc": "Ninjutsu: Phantom ShurikenDamage BuffHayabusa throws three returning shurikens in the target direction, each dealing 150–250 (+70% Extra Physical Attack) Physical Damage to enemies hit and slowing them by 35% for 2 seconds. Enemies hit by multiple shurikens take only 30% of the damage after the first hit. Hayabusa restores 10 energy…"
      },
      {
        "key": "Skill 2",
        "name": "Skill 2",
        "desc": "Ninjutsu: Quad ShadowMobility SummonHayabusa dashes in the target direction and releases four phantoms that travel in separate directions. The phantoms will remain at the end of their paths or attach themselves to the first enemy hero hit, dealing 130–180 (+30% Extra Physical Attack) Physical Damage and slowing them by 40% for 2…"
      },
      {
        "key": "Ult",
        "name": "Physical",
        "desc": "Ougi: Shadow KillBurstI, will be Akakage.Hayabusa blends into the shadows and launches 6 single-target attacks on enemies in the area, each dealing 140 (+75% Extra Physical Attack) Physical Damage.The attacks prioritize enemies with Shadow Mark and each will consume a mark to deal 45–85 (+20% Extra Physical Attack) extra Physical…"
      }
    ],
    "build": {
      "spell": "Bloody Retribution",
      "emblems": [
        "Custom Assassin Emblem",
        "Rupture",
        "Seasoned Hunter",
        "Killing Spree"
      ],
      "items": [
        "Tough Boots",
        "Sky Piercer",
        "Hunter Strike",
        "Rose Gold Meteor",
        "Blade of Despair",
        "Malefic Roar"
      ]
    }
  },
  {
    "slug": "helcurt",
    "name": "Helcurt",
    "title": "Orman",
    "role": "assassin",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 2,
      "control": 2
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/helcurt.png",
    "strengths": [
      "Tek hedefi hızlı avlar",
      "Rotasyon ve baskın gücü yüksektir"
    ],
    "weaknesses": [
      "Önden başlatılırsa fokuslanır",
      "Kalabalık kontrolle durdurulur"
    ],
    "emblem": "assassin",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Shadow of Styx",
        "desc": "He who hides in the shadow.Helcurt remains in the Prowler state until spotted by the enemy team, gaining 15% extra Movement Speed, and continuously regenerating (+30% Total Physical Attack) HP if he has not dealt any damage. He gains 50% extra Attack Speed and 50% extra Movement Speed (decreasing over time) for 4 seconds upon being…"
      },
      {
        "key": "Skill 1",
        "name": "Hidden Terror",
        "desc": "Passive: When Helcurt is in Prowler state, the skill terrifies enemy heroes hit and its cooldown decreases 3 times as fast Active: Helcurt blinks to the target location and deals 150–300 (+70% Total Physical Attack) Physical Damage to enemies within the area, reducing their Movement Speed by 60% for 0.75s."
      },
      {
        "key": "Skill 2",
        "name": "Deadly Stinger",
        "desc": "Attack Effects: 100%He who awakes in the slaughter.Passive: Helcurt gains one Deadly Stinger for every 1.5s spent in Prowler state or on each Basic Attack. Up to 5 stingers can be stored.Active: Helcurt fires all Deadly Stingers forward, each dealing 180–280 (+42% Extra Physical Attack) Physical Damage to enemies (Minions and Creeps…"
      },
      {
        "key": "Ult",
        "name": "Dark Night Falls",
        "desc": "DebuffHe who resurrects in the night.Helcurt summons the Dark Night, reducing all enemies' sight range and making them lose sight of their allies for 3s. During Dark Night, Helcurt gains 40% Movement Speed. The Dark Night makes it easier for Helcurt to leave enemies' sight range."
      }
    ],
    "build": {
      "spell": "Execute",
      "emblems": [
        "Custom Assassin Emblem",
        "Rupture",
        "Master Assassin",
        "Lethal Ignition"
      ],
      "items": [
        "Rapid Boots",
        "Blade of the Heptaseas",
        "Demon Hunter Sword",
        "Malefic Roar",
        "Hunter Strike",
        "Sea Halberd"
      ]
    }
  },
  {
    "slug": "hilda",
    "name": "Hilda",
    "title": "roam, exp lane",
    "role": "fighter",
    "difficulty": 2,
    "stats": {
      "damage": 4,
      "durability": 4,
      "control": 3
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/hilda.png",
    "strengths": [
      "Uzun savaşlarda dayanıklılığı yüksektir",
      "Koridor baskısında istikrarlıdır"
    ],
    "weaknesses": [
      "Mesafe kapatmakta zorlanabilir",
      "Kalabalık kontrolle yavaşlar"
    ],
    "emblem": "fighter",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Blessing of Wilderness",
        "desc": "Hilda regenerates 2% of her Max HP per second while staying in the bush. When entering a bush, she gains a shield equal to 15% of her Max HP. After leaving the bush, the shield lasts for 5 seconds. This effect has a 10 seconds cooldown. Hilda's Basic Attack and Skills apply a Wilderness Mark on hit, which lasts up to 4 seconds and…"
      },
      {
        "key": "Skill 1",
        "name": "Combat RitualSpeed Up",
        "desc": "Hilda activates the runic power of her great axe, increasing her Movement Speed by 60% for 3 seconds and enhancing her next Basic Attack to deal 200 200–300 (+100% Total Physical Attack) Physical Damage and slow the target by 40% for 3 seconds. The attack will also deal 120–180 (+60% Total Physical Attack) Physical Damage to enemies…"
      },
      {
        "key": "Skill 2",
        "name": "Art of Hunting",
        "desc": "Hilda locks onto an enemy target, each time dealing 220–420 (+100% Total Physical Attack) Physical Damage. Skill can be released 3 times at most. The 2nd attack will deal damage to target's surroundings, and the 3rd attack will knock back the target and surrounding enemies temporarily."
      },
      {
        "key": "Ult",
        "name": "Power of Wildness",
        "desc": "Hilda launches a powerful slash on the target enemy, dealing 600–1000 (+250% Extra Physical Attack) Physical Damage and stunning them for 0.2 seconds. Nearby enemies also take 60% damage. Each stack of Wilderness Mark makes Power of Wildness deal 2.5% of the target's Max HP as extra damage. At max stacks, Power of Wildness deal 20% of…"
      }
    ],
    "build": {
      "spell": "Revitalize",
      "emblems": [
        "Custom Tank Emblem",
        "Vitality",
        "Tenacity",
        "Killing Spree"
      ],
      "items": [
        "Rapid Boots",
        "Chastise Pauldron",
        "Radiant Armor",
        "Antique Cuirass",
        "Athena's Shield",
        "Oracle"
      ]
    }
  },
  {
    "slug": "hylos",
    "name": "Hylos",
    "title": "Roam",
    "role": "tank",
    "difficulty": 2,
    "stats": {
      "damage": 2,
      "durability": 5,
      "control": 5
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/hylos.png",
    "strengths": [
      "Ön safta takımı korur",
      "Savaş başlatan kalabalık kontrolü vardır"
    ],
    "weaknesses": [
      "Hasarı düşüktür",
      "Kombo kaçarsa etkisi düşer"
    ],
    "emblem": "tank",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Thickened Blood",
        "desc": "Hylos gains 1.5 extra Max HP for every 1 extra Max Mana he possesses.When out of Mana, Hylos can use his HP for skill casts."
      },
      {
        "key": "Skill 1",
        "name": "Law and Order",
        "desc": "Hylos gains 50% Movement Speed and causes his next Basic Attack within 3 seconds to deal 300–550 (+80% Total Magic Power) Magic Damage to the target, knock back and stun them for 1 second.This damage counts as Skill Damage.The extra Movement Speed rapidly decays over the duration and ends after the next Basic Attack."
      },
      {
        "key": "Skill 2",
        "name": "Ring of Punishment",
        "desc": "Hylos releases the Ring of Punishment, dealing 100–300 (+20% Total Magic Power) Magic Damage to nearby enemies per second while slowing them by 4%–6% and reducing their Attack Speed by 7.5%–15% for 2.5 seconds (up to 8 stacks). Each stack also increases the enemy's damage taken from the Ring of Punishment by 5–20%. The Ring of…"
      },
      {
        "key": "Ult",
        "name": "Glorious PathwaySpeed Up",
        "desc": "Hylos creates a huge pathway in the target direction, reducing enemies' Movement by 75% for 1 second. The pathway lasts 6 seconds.When on the pathway, Hylos gains Slow Immunity and recovers 3% of his Max HP} per second. Allied heroes moving along the pathway gain 60% extra Movement Speed, while enemy heroes on the"
      }
    ],
    "build": {
      "spell": "Revitalize",
      "emblems": [
        "Custom Support Emblem",
        "Inspire",
        "Weapon Master",
        "Focusing Mark"
      ],
      "items": [
        "Warrior Boots",
        "Clock of Destiny",
        "Flask of the Oasis",
        "Radiant Armor",
        "Cursed Helmet",
        "Blade Armor"
      ]
    }
  },
  {
    "slug": "irithel",
    "name": "Irithel",
    "title": "Altın Koridoru",
    "role": "marksman",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 2,
      "control": 2
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/irithel.png",
    "strengths": [
      "Arka hattan sürekli hasar verir",
      "Oyun sonunda takım savaşlarını taşır"
    ],
    "weaknesses": [
      "Yakın baskıya karşı kırılgandır",
      "Konum hatasında çabuk düşer"
    ],
    "emblem": "marksman",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Jungle Heart",
        "desc": "Irithel and Leo's immaculate teamwork allows her to shoot while moving. Each Basic Attack will shoot 2 crossbow bolt(s) (but takes longer to refill) that deal (+55% Total Physical Attack) Physical Damage per bolt (inherits a portion [55%] of Attack Effects). Moving will build up Jungle Heart, up to a maximum of 10 units, and cause the…"
      },
      {
        "key": "Skill 1",
        "name": "Strafe",
        "desc": "DebuffIrithel launches a volley of arrows on the target area, dealing 330–530 (+60% Total Physical Attack) Physical Damage to enemies within and reducing their Physical Defense by 15–40 for 3 seconds."
      },
      {
        "key": "Skill 2",
        "name": "Force of the Queen",
        "desc": "Leo lets out a piercing roar, dealing 200–350 (+60% Total Physical Attack) Physical Damage to nearby enemies and slowing them by 40% for 2 seconds."
      },
      {
        "key": "Ult",
        "name": "Heavy Crossbow",
        "desc": "No arrow is shot in vain.Irithel order Leo to leap in the target direction and empowers her crossbow for 10 seconds. For the duration, she gains 30 extra Movement Speed and her Basic Attacks shoot enhanced crossbow bolts, dealing 120 (+60–80% Total Physical Attack) Physical Damage to the target and nearby units. Jungle Heart also…"
      }
    ],
    "build": {
      "spell": "Sprint",
      "emblems": [
        "Custom Assassin Emblem",
        "Fatal",
        "Bargain Hunter",
        "Quantum Charge"
      ],
      "items": [
        "Windtalker",
        "Haas' Claws",
        "Warrior Boots",
        "Berserker's Fury",
        "Malefic Gun",
        "Great Dragon Spear"
      ]
    }
  },
  {
    "slug": "ixia",
    "name": "Ixia",
    "title": "Altın Koridoru",
    "role": "marksman",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 2,
      "control": 2
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/ixia.png",
    "strengths": [
      "Arka hattan sürekli hasar verir",
      "Oyun sonunda takım savaşlarını taşır"
    ],
    "weaknesses": [
      "Yakın baskıya karşı kırılgandır",
      "Konum hatasında çabuk düşer"
    ],
    "emblem": "marksman",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Siphon Starlium",
        "desc": "Ixia's Basic Attacks and skills apply a stack of Starlium Charge to enemies on hit. When Ixia performs a Basic Attack on an enemy with two stacks of Starlium Charge, the attack will consume the stacks and be replaced with Siphon Starlium, dealing (+150% Total Physical Attack) (+200 × Lifesteal) plus (+10 × Hero Level) Physical Damage…"
      },
      {
        "key": "Skill 1",
        "name": "Dual Beam",
        "desc": "Ixia fires 2 Starlium-charged energy beams along the ground in the target direction, dealing 120–225 (+80% Total Physical Attack) Physical Damage to enemies in a rectangular area and slowing enemy heroes by 40%. Upon hitting an enemy hero, Ixia also gains 40% Movement Speed for 3 seconds.Enemies hit by both beams will take double damage."
      },
      {
        "key": "Skill 2",
        "name": "Star Helix",
        "desc": "Ixia launches a canister of Starlium energy in the target direction, knocking back nearby enemies, and pulling enemies in range to the center line after a short delay (approximately 0.5 seconds) and dealing 200–300 (+60% Total Physical Attack) Physical Damage."
      },
      {
        "key": "Ult",
        "name": "Full Barrage",
        "desc": "Ixia disassembles her weapon into 6 smaller weapons and enters the Barrage state for 4 seconds. In this state, Ixia's Basic Attacks and skills can hit enemies in a large fan-shaped area but not outside of it. Ixia's Basic Attacks can hit up to 6 enemy units (prioritizes heroes), and Siphon Starlium will fire simultaneously with her…"
      }
    ],
    "build": {
      "spell": "Flicker",
      "emblems": [
        "Custom Assassin Emblem",
        "Rupture",
        "Weapon Master",
        "Impure Rage"
      ],
      "items": [
        "Swift Boots",
        "Corrosion Scythe",
        "Demon Hunter Sword",
        "Blade of Despair",
        "Malefic Roar",
        "Wind of Nature"
      ]
    }
  },
  {
    "slug": "jawhead",
    "name": "Jawhead",
    "title": "roam, exp lane",
    "role": "fighter",
    "difficulty": 2,
    "stats": {
      "damage": 4,
      "durability": 4,
      "control": 3
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/jawhead.png",
    "strengths": [
      "Uzun savaşlarda dayanıklılığı yüksektir",
      "Koridor baskısında istikrarlıdır"
    ],
    "weaknesses": [
      "Mesafe kapatmakta zorlanabilir",
      "Kalabalık kontrolle yavaşlar"
    ],
    "emblem": "fighter",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Mecha Suppression",
        "desc": "Jawhead's attacks apply a stack of Mecha Suppression on hit (up to 10 stacks). Each stack lasts 3 seconds and increases the damage of Jawhead's Basic Attacks to the enemy by 8%."
      },
      {
        "key": "Skill 1",
        "name": "Smart Missiles",
        "desc": "Jawhead launches up to 12 missiles at random nearby enemies over 5 seconds, each missile dealing 135–260 (+30% Total Physical Attack) Physical Damage to the enemy hit."
      },
      {
        "key": "Skill 2",
        "name": "Ejector",
        "desc": "Jawhead gains 30% Movement Speed and a 250–600 (+180% Total Physical Attack) shield for S seconds.Use Again: Jawhead flings the nearest unit (prioritizes heroes) to the target location, dealing 300–500 (+80% Total Physical Attack) Physical Damage to enemies in the area and stunning them for 0.5 seconds. Can used on allied heroes and…"
      },
      {
        "key": "Ult",
        "name": "Unstoppable Force",
        "desc": "Jawhead charges into the target enemy hero, dealing 350–600 (+150% Total Physical Attack) Physical Damage and briefly stunning them.[duration unknown] Enemies around the target are knocked back and dealt the same amount of the damage. Jawhead is immune to control effects during the charge."
      }
    ],
    "build": {
      "spell": "Petrify",
      "emblems": [
        "Custom Assassin Emblem",
        "Swift",
        "Master Assassin",
        "Lethal Ignition"
      ],
      "items": [
        "Rapid Boots",
        "Sky Piercer",
        "Blade of the Heptaseas",
        "Sea Halberd",
        "Malefic Roar",
        "Blade of Despair"
      ]
    }
  },
  {
    "slug": "johnson",
    "name": "Johnson",
    "title": "Roam",
    "role": "tank",
    "difficulty": 2,
    "stats": {
      "damage": 2,
      "durability": 5,
      "control": 5
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/johnson.png",
    "strengths": [
      "Ön safta takımı korur",
      "Savaş başlatan kalabalık kontrolü vardır"
    ],
    "weaknesses": [
      "Hasarı düşüktür",
      "Kombo kaçarsa etkisi düşer"
    ],
    "emblem": "tank",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Electro Airbag",
        "desc": "When Johnson's HP drops below 30%, he gains a 300 (+700% Total Physical Defense) shield for 10 seconds. Cooldown: 100.0 seconds. Icon variants"
      },
      {
        "key": "Skill 1",
        "name": "Impact Wrench",
        "desc": "Spell Vamp Ratio: 50%Johnson throws his wrench toward the target location, dealing 120–220 (+220% Total Physical Defense) Magic Damage to enemies in its path. Enemies around the landing point are stunned for 0.8 seconds."
      },
      {
        "key": "Skill 2",
        "name": "Skill 2",
        "desc": "DefaultCar"
      },
      {
        "key": "Ult",
        "name": "DefaultCar Full ThrottleMorph",
        "desc": "Spell Vamp Ratio: 50%Johnson transforms into a car and begins accelerating over time. An allied hero can use Hop In when near Johnson to board the car (only 1 allied hero can ride with Johnson). The car will explode upon hitting an enemy hero or obstacle, dealing 300–400 (+160% Total Magic Power) Magic Damage–450–600 (+280% Total…"
      }
    ],
    "build": {
      "spell": "Sprint",
      "emblems": [
        "Custom Tank Emblem",
        "Brave Smite",
        "Tenacity",
        "Inspire"
      ],
      "items": [
        "Warrior Boots",
        "Fleeting Time",
        "Dominance Ice",
        "Clock of Destiny",
        "Blade Armor",
        "Oracle"
      ]
    }
  },
  {
    "slug": "joy",
    "name": "Joy",
    "title": "Orman",
    "role": "assassin",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 2,
      "control": 2
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/joy.png",
    "strengths": [
      "Tek hedefi hızlı avlar",
      "Rotasyon ve baskın gücü yüksektir"
    ],
    "weaknesses": [
      "Önden başlatılırsa fokuslanır",
      "Kalabalık kontrolle durdurulur"
    ],
    "emblem": "assassin",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Passive",
        "desc": "Humph, Joy's Angry!BuffJoy becomes Angry! each time her skill hits a non-Minion enemy, dealing 100 (+80% Total Magic Power) Magic Damage. Magic Damage and increasing her Movement Speed by 60% that decays over 4s (hitting the Leonin Crystal will also grant the Movement Speed effect). This effect has a cooldown of 4s for each…"
      },
      {
        "key": "Skill 1",
        "name": "Skill 1",
        "desc": "Look, Leonin Crystal!SummonJoy summons a Leonin Crystal at the target location, dealing 200 (+40% Total Magic Power) Magic Damage to nearby enemies and slowing them by 30% for 1s.The Leonin Crystal lasts 2 seconds and can be used as a springboard for her second skill, Meow, Rhythm of Joy!."
      },
      {
        "key": "Skill 2",
        "name": "Skill 2",
        "desc": "Meow, Rhythm of Joy!Mobility DamageJoy dashes in the target direction, dealing 120 (+40% Total Magic Power) Magic Damage to enemies in her path. Hitting an enemy or the Leonin Crystal allows Joy to cast this skill again within 0.8 seconds and gain 1 Beat Energy. Casting this skill on the beat increases the skill damage by 100% and…"
      },
      {
        "key": "Ult",
        "name": "Ultimate",
        "desc": "Ha, Electrifying Beats!AOE Speed UpJoy increases her Physical & Magic Defense by 15 (+10% Total Magic Power) Magic Damage and gains 30% Movement Speed. Over the next 4s, she pulses 8 times, dealing 120 (+40% Total Magic Power) Magic Damage each time to nearby enemies.Each Meow, Rhythm of Joy! cast on the beat increases this skill's…"
      }
    ],
    "build": {
      "spell": "Ice Retribution",
      "emblems": [
        "Custom Mage Emblem",
        "Thrill",
        "Weapon Master",
        "Lethal Ignition"
      ],
      "items": [
        "Arcane Boots",
        "Holy Crystal",
        "Concentrated Energy",
        "Wishing Lantern",
        "Divine Glaive",
        "Blood Wings"
      ]
    }
  },
  {
    "slug": "julian",
    "name": "Julian",
    "title": "Orman",
    "role": "assassin",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 2,
      "control": 2
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/julian.png",
    "strengths": [
      "Tek hedefi hızlı avlar",
      "Rotasyon ve baskın gücü yüksektir"
    ],
    "weaknesses": [
      "Önden başlatılırsa fokuslanır",
      "Kalabalık kontrolle durdurulur"
    ],
    "emblem": "assassin",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Passive",
        "desc": "Smith's LegacyBuffAfter casting two different skills, Julian enhances his third skill. Casting the enhanced skill makes all his skills go on a 9–6 seconds cooldown (decreases with his level.After casting any skill, his Basic Attacks within the next 5 seconds to deal 100 (+100% Total Physical Attack) (+100% Total Magic Power) Magic…"
      },
      {
        "key": "Skill 1",
        "name": "Skill 1",
        "desc": "DefaultEnhanced"
      },
      {
        "key": "Skill 2",
        "name": "Skill 2",
        "desc": "DefaultEnhanced"
      }
    ],
    "build": {
      "spell": "Inspire",
      "emblems": [
        "Custom Fighter Emblem",
        "Swift",
        "Festival of Blood",
        "War Cry"
      ],
      "items": [
        "Arcane Boots",
        "Feather of Heaven",
        "Windtalker",
        "Concentrated Energy",
        "Divine Glaive",
        "Holy Crystal"
      ]
    }
  },
  {
    "slug": "kadita",
    "name": "Kadita",
    "title": "Orta Koridor",
    "role": "mage",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 1,
      "control": 4
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/kadita.png",
    "strengths": [
      "Alan hasarı ve dürtme gücü yüksektir",
      "Kalabalık kontrolüyle savaş başlatır"
    ],
    "weaknesses": [
      "Hareketsiz kalırsa hedef olur",
      "Mesafe kaybedince etkisi düşer"
    ],
    "emblem": "mage",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Thalassophobia",
        "desc": "Kadita gains the Blessing of the Ocean every 30 seconds. The Blessing is triggered when she takes damage from enemy heroes and lasts 4 seconds, allowing her to recover 65% of the HP Lost within the duration afterward."
      },
      {
        "key": "Skill 1",
        "name": "Ocean Ode",
        "desc": "Spell Vamp Ratio: 50%Kadita summons an ocean wave to carry herself in the target direction and back, dealing 250–450 (+90% Total Magic Power) Magic Damage to enemies hit and slowing them by 30%. While inside the wave, she gains Control Immunity and 50% Damage Reduction. This skill can pass through obstacles and terrain.Use Again:…"
      },
      {
        "key": "Skill 2",
        "name": "Breath of the Ocean",
        "desc": "Spell Vamp Ratio: 50%After a short delay, Kadita summons an ocean wave to erupt at the target location, dealing 350–550 (+140% Total Magic Power) Magic Damage to enemies hit and knocking them airborne for 1.5 seconds.Kadita can cast this skill during Ocean Ode to summon an ocean wave beneath her with a shorter eruption delay."
      },
      {
        "key": "Ult",
        "name": "Rough Waves",
        "desc": "Invincible | Spell Vamp Ratio: 50%Kadita dives into the ground and sends ocean waves in all directions, each dealing 270–330 (+60% Total Magic Power) Magic Damage to enemies hit and slowing them by 30%. Enemies hit by multiple waves take increased damage. After a short period, the waves return to Kadita, each dealing 180–220 (+40%…"
      }
    ],
    "build": {
      "spell": "Petrify",
      "emblems": [
        "Custom Mage Emblem",
        "Inspire",
        "Pull Yourself Together",
        "Lethal Ignition"
      ],
      "items": [
        "Magic Shoes",
        "Glowing Wand",
        "Divine Glaive",
        "Wishing Lantern",
        "Lightning Truncheon",
        "Blood Wings"
      ]
    }
  },
  {
    "slug": "kagura",
    "name": "Kagura",
    "title": "Orta Koridor",
    "role": "mage",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 1,
      "control": 4
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/kagura.png",
    "strengths": [
      "Alan hasarı ve dürtme gücü yüksektir",
      "Kalabalık kontrolüyle savaş başlatır"
    ],
    "weaknesses": [
      "Hareketsiz kalırsa hedef olur",
      "Mesafe kaybedince etkisi düşer"
    ],
    "emblem": "mage",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Yin Yang Gathering",
        "desc": "Upon retrieving the Seimei Umbrella, Kagura gains a 280 (+50% Total Magic Power) shield, stuns nearby enemies for 0.5 second, and slows them by 60% for 1 second. Cooldown 4.5 seconds. Icon variants"
      },
      {
        "key": "Skill 1",
        "name": "Seimei Umbrella Open",
        "desc": "Kagura sends the Seimei Umbrella to the target location, dealing 315–590 (+105% Total Magic Power) Magic Damage to enemies in its path and slowing them by 60% for 0.5 second. The Umbrella will automatically return to Kagura when she's too far away. This skill deals 130% damage to non-hero enemies. Icon variants"
      },
      {
        "key": "Skill 2",
        "name": "With UmbrellaWithout Umbrella Rasho Umbrella Flee",
        "desc": "Remove CC MobilityKagura removes all debuffs on her and dashes in the target direction, while leaving the Seimei Umbrella behind. Icon variants"
      },
      {
        "key": "Ult",
        "name": "With UmbrellaWithout Umbrella Yin Yang Overturn",
        "desc": "Don't get too close to my Seimei Umbrella.Kagura invokes the power of the Seimei Umbrella, dealing 330–470 (+105% Total Magic Power) Magic Damage to nearby enemies, knocking them back, and slowing them by 60% for 0.5 second. Icon variants"
      }
    ],
    "build": {
      "spell": "Flameshot",
      "emblems": [
        "Custom Mage Emblem",
        "Thrill",
        "Weapon Master",
        "War Cry"
      ],
      "items": [
        "Genius Wand",
        "Glowing Wand",
        "Starlium Scythe",
        "Queen's Wings",
        "Wishing Lantern",
        "Blood Wings"
      ]
    }
  },
  {
    "slug": "kaja",
    "name": "Kaja",
    "title": "Roam",
    "role": "support",
    "difficulty": 2,
    "stats": {
      "damage": 2,
      "durability": 3,
      "control": 4
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/kaja.png",
    "strengths": [
      "İyileştirme ve kalkanla taşıyıcıyı ayakta tutar",
      "Takım savaşında tempo belirler"
    ],
    "weaknesses": [
      "Kendi başına kırılgandır",
      "Pozisyon hatasında çabuk düşer"
    ],
    "emblem": "support",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Wrath Sanction",
        "desc": "Kaja achieves Wrath Sanction every 6 seconds. His next Basic Attack will send a lightning to enemies, dealing 100 (+100% Total Magic Power) (+target's 4% Total HP) Magic Damage and paralyzing them. The lightning will hit enemies nearby as well (up to 3 times).increases damage by 200% of target's Max HP on minions and…"
      },
      {
        "key": "Skill 1",
        "name": "Ring of Order",
        "desc": "Kaja releases a Ringed Electric Blade that quickly expands and contracts, dealing 135 (+70% Total Magic Power) Magic Damage to enemies hit on its way out and back and paralyzing them.Each time an enemy is hit by the Electric Blade, Kaja's HP is restored by 100 (reduced to 30% after multiple hits)."
      },
      {
        "key": "Skill 2",
        "name": "Lightning Bomb",
        "desc": "Kaja dashes in the target direction while leaving 3 Lightning Bombs along the way. The Bombs will explode upon enemy contact, dealing 200 (+80% Total Magic Power) Magic Damage to the enemy and paralyzing them."
      },
      {
        "key": "Ult",
        "name": "Reduces",
        "desc": "Divine JudgementKaja deals 300 (+100% Total Magic Power) Magic Damage to a designated enemy hero, suppresses and paralyzes them for 1.5 seconds.During the suppression, Kaja can drag the enemy hero along with him."
      }
    ],
    "build": {
      "spell": "Flicker",
      "emblems": [
        "Custom Tank Emblem",
        "Agility",
        "Pull Yourself Together",
        "Brave Smite"
      ],
      "items": [
        "Rapid Boots",
        "Thunder Belt",
        "Dominance Ice",
        "Antique Cuirass",
        "Athena's Shield",
        "Oracle"
      ]
    }
  },
  {
    "slug": "kalea",
    "name": "Kalea",
    "title": "Roam",
    "role": "support",
    "difficulty": 2,
    "stats": {
      "damage": 2,
      "durability": 3,
      "control": 4
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/kalea.png",
    "strengths": [
      "İyileştirme ve kalkanla taşıyıcıyı ayakta tutar",
      "Takım savaşında tempo belirler"
    ],
    "weaknesses": [
      "Kendi başına kırılgandır",
      "Pozisyon hatasında çabuk düşer"
    ],
    "emblem": "support",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Surge of Life",
        "desc": "After casting a skill, Kalea creates a Water Zone on the ground. When Kalea casts a skill within this zone, she will absorb it to enhance her next three Basic Attacks with different effects:First Basic Attack: Kalea dashes to the target, dealing (+100% Total Physical Attack) Physical Damage.Second Basic Attack: Kalea unleashes a…"
      },
      {
        "key": "Skill 1",
        "name": "Wavebreaker",
        "desc": "Kalea slams her fist into the ground, creating a wave that deals 250 (+5% Total HP) Physical Damage to nearby enemies and slows them by 40% for 1.5 seconds. Icon variants"
      },
      {
        "key": "Skill 2",
        "name": "Tidal Strike",
        "desc": "Kalea charges forward and body slams the first enemy hero she encounters, knocking them airborne for 0.6s while dealing 150 (+60% Total Physical Attack) Physical Damage.If she collides with an obstacle or touches the edge of a Water Zone during her charge, Kalea will leap into the air. Cast the skill again to slam down at a target…"
      },
      {
        "key": "Ult",
        "name": "Tsunami Slam",
        "desc": "Kalea grabs an enemy hero with her tail and slams them down in the Joystick's direction, dealing 300 (+80% Total Physical Attack) Physical Damage to the target and nearby enemies. Icon variants"
      }
    ],
    "build": {
      "spell": "Flicker",
      "emblems": [
        "Custom Fighter Emblem",
        "Thrill",
        "Wilderness Blessing",
        "Brave Smite"
      ],
      "items": [
        "Warrior Boots",
        "War Axe",
        "Dominance Ice",
        "Chastise Pauldron",
        "Oracle",
        "Immortality"
      ]
    }
  },
  {
    "slug": "karina",
    "name": "Karina",
    "title": "Gölge Suikastçı",
    "role": "assassin",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 2,
      "control": 1
    },
    "gradient": "linear-gradient(150deg,#251b3d,#8e1e46)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/karina.png",
    "strengths": [
      "Düşük can hedefleri anında eritir",
      "Kısalan ult ile zincirleme av yapar",
      "Görünmezlik benzeri kaçış hissi verir"
    ],
    "weaknesses": [
      "Önden başlatırsa fokuslanır",
      "CC varsa kombo bozulur"
    ],
    "emblem": "assassin",
    "counters": [
      "Tigreal",
      "Franco"
    ],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Blade Dance",
        "desc": "Vuruşlar hedef canının bir yüzdesi kadar gerçek hasar ekleyebilir."
      },
      {
        "key": "Skill 1",
        "name": "Dance of Death",
        "desc": "Alan hasarı ve gölge etkisiyle hızlanır."
      },
      {
        "key": "Skill 2",
        "name": "Rogues Dart",
        "desc": "Hançer dalgası gönderir; isabetler ult sıfırlanmasına yardımcı olur."
      },
      {
        "key": "Ult",
        "name": "Shadow Assault",
        "desc": "Hedefe atılır; öldürürse bekleme süresi yenilenir."
      }
    ],
    "build": {
      "spell": "Retribution",
      "emblems": [
        "Custom Mage Emblem",
        "Rupture",
        "Festival of Blood",
        "Killing Spree"
      ],
      "items": [
        "Arcane Boots",
        "Sky Piercer",
        "Lightning Truncheon",
        "Holy Crystal",
        "Blood Wings",
        "Divine Glaive"
      ]
    }
  },
  {
    "slug": "karrie",
    "name": "Karrie",
    "title": "Altın Koridoru",
    "role": "marksman",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 2,
      "control": 2
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/karrie.png",
    "strengths": [
      "Arka hattan sürekli hasar verir",
      "Oyun sonunda takım savaşlarını taşır"
    ],
    "weaknesses": [
      "Yakın baskıya karşı kırılgandır",
      "Konum hatasında çabuk düşer"
    ],
    "emblem": "marksman",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Lightwheel Mark",
        "desc": "Karrie's Basic Attacks and skills apply a stack of Lightwheel Mark on hit. Once a target has 5 stacks of Lightwheel Marks, the marks will turn into a lightwheel, dealing True Damage equal to 6%-8% of the target's Max HP to them (only up to 300 damage against Creeps)."
      },
      {
        "key": "Skill 1",
        "name": "Skill 1",
        "desc": "Spinning LightwheelKarrie releases a sphere of surging energy in the target direction, dealing 250–375 (+90% Extra Physical Attack) Physical Damage to enemies in its path. The sphere will stop upon hitting an enemy hero or reaching its max travel distance, continuously dealing 150–200 (+20% Extra Physical Attack) Physical Damage to…"
      },
      {
        "key": "Skill 2",
        "name": "Phantom Step",
        "desc": "Karrie dashes in the target direction while throwing a lightwheel at the nearest enemy, dealing 150–275 (+70% Extra Physical Attack) Physical Damage and applying a stack of Lightwheel Mark on them. When in Dual Wield state, Karrie throws two lightwheels instead."
      },
      {
        "key": "Ult",
        "name": "Speedy Lightwheel",
        "desc": "Karrie enters Dual Wield state for 6s, during which she gains 20% Movement Speed and throws two lightwheels with each Basic Attack, each dealing 50-70% Basic Attack damage annd inheriting a portion of Attack Effects."
      }
    ],
    "build": {
      "spell": "",
      "emblems": [
        "Custom Marksman Emblem",
        "Swift",
        "Festival of Blood",
        "Quantum Charge"
      ],
      "items": [
        "Swift Boots",
        "Corrosion Scythe",
        "Demon Hunter Sword",
        "Golden Staff",
        "Malefic Gun",
        "Endless Battle"
      ]
    }
  },
  {
    "slug": "khaleed",
    "name": "Khaleed",
    "title": "exp lane, roam",
    "role": "fighter",
    "difficulty": 2,
    "stats": {
      "damage": 4,
      "durability": 4,
      "control": 3
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/khaleed.png",
    "strengths": [
      "Uzun savaşlarda dayanıklılığı yüksektir",
      "Koridor baskısında istikrarlıdır"
    ],
    "weaknesses": [
      "Mesafe kapatmakta zorlanabilir",
      "Kalabalık kontrolle yavaşlar"
    ],
    "emblem": "fighter",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Sand WalkSpeed Up",
        "desc": "Khaleed accumulates Desert Power while moving. After Desert Power is fully charged, he will glide on sand, increasing Movement Speed by 35%, making his next Basic Attack deal 50 (+140% Total Physical Attack) Physical Damage to the target (cannot critically strike), and reducing the target's Movement Speed by 40% for 1.5 seconds. Notes…"
      },
      {
        "key": "Skill 1",
        "name": "Desert Tornado",
        "desc": "Khaleed whirls his scimitar, dealing 200–525 (+140% Total Physical Attack) Physical Damage to enemies in the area and pulling them toward him. This skill can be used up to 3 time(s) in a row. This skill deals 50%-75% damage to Minions and Creeps."
      },
      {
        "key": "Skill 2",
        "name": "Quicksand",
        "desc": "GuardReduce DMG HealKhaleed protects himself with the power of the quicksand, restoring 60-135 plus 5%-10% of his lost HP and 10 Desert Power every 0.5 seconds, reducing damage taken by 35%-50% for up to 4 seconds. While channeling, quicksand appears under his feet, slowing the enemy by 60%. This skill is a Focused Cast. Any other…"
      },
      {
        "key": "Ult",
        "name": "Raging Sandstorm",
        "desc": "Khaleed rides the sandstorm and charges toward a designated location, dealing 100–250 (+50% Total Physical Attack) Physical Damage to enemies along the way and knocking them toward his destination. Khaleed is immune to control effects during this process. Upon reaching the destination, Khaleed will smash the ground, dealing 450–750…"
      }
    ],
    "build": {
      "spell": "Flicker",
      "emblems": [
        "Custom Tank Emblem",
        "Concussive Blast",
        "Wilderness Blessing",
        "Agility"
      ],
      "items": [
        "Rapid Boots",
        "Thunder Belt",
        "Dominance Ice",
        "Guardian Helmet",
        "Athena's Shield",
        "Immortality"
      ]
    }
  },
  {
    "slug": "khufra",
    "name": "Khufra",
    "title": "Roam",
    "role": "tank",
    "difficulty": 2,
    "stats": {
      "damage": 2,
      "durability": 5,
      "control": 5
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/khufra.png",
    "strengths": [
      "Ön safta takımı korur",
      "Savaş başlatan kalabalık kontrolü vardır"
    ],
    "weaknesses": [
      "Hasarı düşüktür",
      "Kombo kaçarsa etkisi düşer"
    ],
    "emblem": "tank",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Spell Curse",
        "desc": "Khufra activates the Spell Curse left by Esmeralda every 12 seconds, enhancing his next Basic Attack. The enhanced Basic Attack gains extra attack range [Cast Range: 4.9] and deals [(+120% Total Physical Attack) (+target's 6% Max HP) Magic Damage]. Also slows the target by 30% for 1.5 seconds and heals Khufra by 8% of his Max HP on…"
      },
      {
        "key": "Skill 1",
        "name": "Skill 1",
        "desc": "Tyrant's RevengeMobility CCKhufra pulls the bandage on his arms to launch himself in the specified direction, dealing 50–100 plus 7 (+1.5% Extra Physical Attack)% of his Max HP Physical Damage to all enemy units on the path. When blinking to the furthest distance or encountering a first enemy hero, Khufra will immediately stop,…"
      },
      {
        "key": "Skill 2",
        "name": "Bouncing Ball",
        "desc": "Khufra uses bandage to wrap himself into a magic bouncing ball, increasing his own Physical & Magic Defense by 30%–100&. Enemies trying to use blink skills to move across Khufra will be knocked airborne.[duration needed] Each time the magic bouncing ball hits the ground, it will deal Magic Damage equal to 50–100 plus 3 (+2% Extra…"
      },
      {
        "key": "Ult",
        "name": "Ultimate",
        "desc": "Tyrant's RageCC AOELet those who comply with me thrive and those who resist me perish.Khufra pulls back all enemy targets around him toward his front, dealing 300–600 (+100% Total Physical Attack) Physical Damage and slowing them down for 1.25–1.75 seconds. If the enemies are knocked against walls, extra Physical Damage equal to 150%…"
      }
    ],
    "build": {
      "spell": "Flicker",
      "emblems": [
        "Custom Tank Emblem",
        "Vitality",
        "Tenacity",
        "Concussive Blast"
      ],
      "items": [
        "Magic Shoes",
        "Thunder Belt",
        "Cursed Helmet",
        "War Axe",
        "Guardian Helmet",
        "Blade of Despair"
      ]
    }
  },
  {
    "slug": "kimmy",
    "name": "Kimmy",
    "title": "gold lane, mid lane",
    "role": "marksman",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 2,
      "control": 2
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/kimmy.png",
    "strengths": [
      "Arka hattan sürekli hasar verir",
      "Oyun sonunda takım savaşlarını taşır"
    ],
    "weaknesses": [
      "Yakın baskıya karşı kırılgandır",
      "Konum hatasında çabuk düşer"
    ],
    "emblem": "marksman",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Aerial Dominance",
        "desc": "Kimmy can move and aim in different directions when using her Spray Gun, but cannot lock on to a specific enemy. Kimmy's Spray Gun attack deals (+22%% Total Physical Attack) (+27%% Total Magic Power) Magic Damage. Hitting enemy heroes/non-hero units restores 6/3 Starlium. At max Starlium, Kimmy's Basic Attacks are enhanced to deal…"
      },
      {
        "key": "Skill 1",
        "name": "Skill 1",
        "desc": "Icon variants"
      },
      {
        "key": "Skill 2",
        "name": "Starlium Beam",
        "desc": "Spell Vamp Ratio: 50%Kimmy fires a Starlium Beam in the target direction that immobilizes enemies in its path and deals 300 (+50%% Total Physical Attack) (+60%% Total Magic Power) Magic Damage for 2 seconds.Gain 20 Starlium for each enemy hero hit."
      },
      {
        "key": "Ult",
        "name": "Traction Pulse",
        "desc": "Spell Vamp Ratio: 50%Kimmy charges and fires a Traction Pulse in a target direction. Upon hitting an enemy or reaching its max range, it explodes to deal 200 (+60%% Total Physical Attack) (+72%% Total Magic Power) Magic Damage to nearby enemies and creates a force field that slows enemies within by 75%.After 1 second, the field…"
      }
    ],
    "build": {
      "spell": "Flicker",
      "emblems": [
        "Custom Mage Emblem",
        "Rupture",
        "Weapon Master",
        "War Cry"
      ],
      "items": [
        "Genius Wand",
        "Concentrated Energy",
        "Holy Crystal",
        "Divine Glaive",
        "Wishing Lantern",
        "Berserker's Fury"
      ]
    }
  },
  {
    "slug": "lancelot",
    "name": "Lancelot",
    "title": "Orman",
    "role": "assassin",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 2,
      "control": 2
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/lancelot.png",
    "strengths": [
      "Tek hedefi hızlı avlar",
      "Rotasyon ve baskın gücü yüksektir"
    ],
    "weaknesses": [
      "Önden başlatılırsa fokuslanır",
      "Kalabalık kontrolle durdurulur"
    ],
    "emblem": "assassin",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Soul Cutter",
        "desc": "Each time Lancelot [blinks or] charges, his damage is increased by 7.5% for 4 seconds, up to 30%."
      },
      {
        "key": "Skill 1",
        "name": "Puncture",
        "desc": "Lancelot charges in a designated direction, dealing 100–250 (+50% Total Physical Attack) Physical Damage to enemies along the way and applying a Sword Mark to the first unmarked enemy hit. The Sword Mark lasts 3 seconds.If Lancelot successfully applies a Sword Mark to an enemy, the cooldown of this will reset."
      },
      {
        "key": "Skill 2",
        "name": "Thorned Rose",
        "desc": "Lancelot strikes in the target direction 3 times, each time dealing 225–400 (+100% Extra Physical Attack) Physical Damage to enemies hit (damage reduced [to 30%] when multiple enemies are hit). He's untargetable and invincible during this process.[how long?] Enemies in the center of the area will take all 3 hits and are slowed by 20%…"
      },
      {
        "key": "Ult",
        "name": "Phantom Execution",
        "desc": "I become one with the sword.After a short period[how long?] of charging, Lancelot performs an executioner's strike in the target direction, dealing 350 (+170% Total Physical Attack) Physical Damage. He is invincible throughout the process.[how long?]"
      }
    ],
    "build": {
      "spell": "Ice Retribution",
      "emblems": [
        "Custom Assassin Emblem",
        "Swift",
        "Seasoned Hunter",
        "Killing Spree"
      ],
      "items": [
        "Tough Boots",
        "War Axe",
        "Brute Force Breastplate",
        "Endless Battle",
        "Queen's Wings",
        "Malefic Roar"
      ]
    }
  },
  {
    "slug": "lapu-lapu",
    "name": "Lapu-Lapu",
    "title": "EXP Koridoru",
    "role": "fighter",
    "difficulty": 2,
    "stats": {
      "damage": 4,
      "durability": 4,
      "control": 3
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/lapu-lapu.png",
    "strengths": [
      "Uzun savaşlarda dayanıklılığı yüksektir",
      "Koridor baskısında istikrarlıdır"
    ],
    "weaknesses": [
      "Mesafe kapatmakta zorlanabilir",
      "Kalabalık kontrolle yavaşlar"
    ],
    "emblem": "fighter",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Homeland Defender",
        "desc": "Each time Lapu-Lapu deals damage, he gains 10 Bravery Blessing (halved from non-hero units). When his Bravery Blessing is full, his next Basic Attack or Justice Blades will be enhanced, granting Lapu-Lapu a shield that can absorb 250 (+65 × Hero Level) damage for 2.5 seconds. The enhanced Basic Attack) will cause him to dash toward…"
      },
      {
        "key": "Skill 1",
        "name": "DefaultHeavy Sword Stance Justice Blades",
        "desc": "Enemies have their sharp spears, but we have strong and brave souls.Lapu-Lapu releases two boomerangs in the target direction. Each boomerang dealing 175–300 (+50% Total Physical Attack) Physical Damage to enemies hit on its way out and back."
      },
      {
        "key": "Skill 2",
        "name": "Skill 2",
        "desc": "DefaultHeavy Sword Stance"
      },
      {
        "key": "Ult",
        "name": "DefaultHeavy Sword Stance Bravest FighterMorph",
        "desc": "Lapu-Lapu leaps to the target location while combining his twin blades into one, dealing 300–500 (+80% Total Physical Attack) Physical Damage upon landing and slowing them by 60% for 1 second. Lapu-Lapu Gains 3 times the Bravery Blessing from this skill and skills in transformed state For the next 10 seconds, Lapu-Lapu enters Great…"
      }
    ],
    "build": {
      "spell": "Flicker",
      "emblems": [
        "Custom Fighter Emblem",
        "Thrill",
        "Festival of Blood",
        "Brave Smite"
      ],
      "items": [
        "Tough Boots",
        "War Axe",
        "Dominance Ice",
        "Queen's Wings",
        "Brute Force Breastplate",
        "Antique Cuirass"
      ]
    }
  },
  {
    "slug": "layla",
    "name": "Layla",
    "title": "Keşif Enerjisi",
    "role": "marksman",
    "difficulty": 1,
    "stats": {
      "damage": 5,
      "durability": 1,
      "control": 3
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/layla.png",
    "strengths": [
      "Uzak mesafeden güvenli hasar verir",
      "Oyun sonuna doğru menzili ve hasarı çok artar",
      "Kombo atmak kolaydır"
    ],
    "weaknesses": [
      "Hareketsiz hedef alınırsa çabuk düşer",
      "Erken oyun zayıftır",
      "Kaçış becerisi sınırlıdır"
    ],
    "emblem": "marksman",
    "counters": [
      "Zilong",
      "Saber",
      "Karina"
    ],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Malefic Gun",
        "desc": "Uzak hedeflere temel vuruş ve yeteneklerle daha fazla hasar verir; menzili zamanla büyür."
      },
      {
        "key": "Skill 1",
        "name": "Malefic Bomb",
        "desc": "İleri yönde patlayıcı enerji gönderir. İsabet eden kahramana ek menzil ve hareket hızı kazandırır."
      },
      {
        "key": "Skill 2",
        "name": "Void Projectile",
        "desc": "Enerjiyi patlatarak rakipleri yavaşlatır; mesafeyi korumak için idealdir."
      },
      {
        "key": "Ult",
        "name": "Destruction Rush",
        "desc": "Çok uzak mesafeden yıkıcı bir ışın gönderir; bitirme ve dürtme için kullanılır."
      }
    ],
    "build": {
      "spell": "Inspire",
      "emblems": [
        "Custom Marksman Emblem",
        "Fatal",
        "Weapon Master",
        "Quantum Charge"
      ],
      "items": [
        "Swift Boots",
        "Berserker's Fury",
        "Windtalker",
        "Demon Hunter Sword",
        "Malefic Gun",
        "Sea Halberd"
      ]
    }
  },
  {
    "slug": "leomord",
    "name": "Leomord",
    "title": "Orman",
    "role": "fighter",
    "difficulty": 2,
    "stats": {
      "damage": 4,
      "durability": 4,
      "control": 3
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/leomord.png",
    "strengths": [
      "Uzun savaşlarda dayanıklılığı yüksektir",
      "Koridor baskısında istikrarlıdır"
    ],
    "weaknesses": [
      "Mesafe kapatmakta zorlanabilir",
      "Kalabalık kontrolle yavaşlar"
    ],
    "emblem": "fighter",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "The Oath Keeper",
        "desc": "Leomord's Basic Attacks are guaranteed to critically strike against enemies below 50% Max HP, dealing 200% damage.Leomord converts every 1% Crit Chance gained into 2 Physical Attack."
      },
      {
        "key": "Skill 1",
        "name": "Skill 1",
        "desc": "DefaultMounted State"
      },
      {
        "key": "Skill 2",
        "name": "Skill 2",
        "desc": "DefaultMounted State"
      },
      {
        "key": "Ult",
        "name": "Ultimate",
        "desc": "Phantom SteedSummon MorphLeomord summons Barbiel to rush to him, dealing 350–550 (+100% Total Physical Attack) Physical Damage to enemies on the path.If Barbiel comes in contact with Leomord, they will enter the Mounted State, gaining 30% Movement Speed that decays over 2 seconds.Mounted State: Leomord gains a brand-new set of skills,…"
      }
    ],
    "build": {
      "spell": "Retribution",
      "emblems": [
        "Custom Marksman Emblem",
        "Thrill",
        "Seasoned Hunter",
        "Killing Spree"
      ],
      "items": [
        "Tough Boots",
        "War Axe",
        "Endless Battle",
        "Brute Force Breastplate",
        "Queen's Wings",
        "Malefic Gun"
      ]
    }
  },
  {
    "slug": "lesley",
    "name": "Lesley",
    "title": "Altın Koridoru",
    "role": "marksman",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 2,
      "control": 2
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/lesley.png",
    "strengths": [
      "Arka hattan sürekli hasar verir",
      "Oyun sonunda takım savaşlarını taşır"
    ],
    "weaknesses": [
      "Yakın baskıya karşı kırılgandır",
      "Konum hatasında çabuk düşer"
    ],
    "emblem": "marksman",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Lethal Shot",
        "desc": "If Lesley doesn't take damage for 5 seconds, her next Basic Attack gains extra range and 50% Critical Chance and deals 50 (+100% Total Physical Attack) True Damage (20% extra damage against minions).Each point of fixed Physical Penetration Lesley acquires is converted into 0.5% Critical Damage, but her base Critical Damage is reduced…"
      },
      {
        "key": "Skill 1",
        "name": "Master of Camouflage",
        "desc": "Conceal BuffLesley enters the Camouflage state, gaining double Energy Regen, 40% extra Movement Speed, and 85–135 extra Physical Attack.The state lasts 3 seconds or until Lesley takes or deals damage. Enemies can detect Lesley's position through distortions of their surroundings."
      },
      {
        "key": "Skill 2",
        "name": "Tactical Grenade",
        "desc": "Lesley throws a tactical grenade in the target direction while slightly jumping back, dealing 150–300 to enemies in a cone and knocking them back.Lesley can cast this skill during the Ultimate Snipe to cancel the state and immediately fire a Fatal Bullet at the target. The attack is only triggered when there are unfired Fatal Bullets…"
      },
      {
        "key": "Ult",
        "name": "Ultimate Snipe",
        "desc": "Lesley [gains vision to nearby enemies and can lock] onto the target enemy hero and fires 4 Lethal Bullets in succession, each dealing 250–350 (+80% Extra Physical Attack) (+enemy's 5% Lost HP) Physical Damage and restoring 10 energy on hit. The Bullets can be blocked by other enemy heroes.If this skill is interrupted, each remaining…"
      }
    ],
    "build": {
      "spell": "Flicker",
      "emblems": [
        "Custom Fighter Emblem",
        "Fatal",
        "Weapon Master",
        "Lethal Ignition"
      ],
      "items": [
        "Berserker's Fury",
        "Sky Piercer",
        "Blade of the Heptaseas",
        "Malefic Roar",
        "Blade of Despair",
        "Endless Battle"
      ]
    }
  },
  {
    "slug": "ling",
    "name": "Ling",
    "title": "Orman",
    "role": "assassin",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 2,
      "control": 2
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/ling.png",
    "strengths": [
      "Tek hedefi hızlı avlar",
      "Rotasyon ve baskın gücü yüksektir"
    ],
    "weaknesses": [
      "Önden başlatılırsa fokuslanır",
      "Kalabalık kontrolle durdurulur"
    ],
    "emblem": "assassin",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Cloud Walker",
        "desc": "Ling's superb Lightness Skill helps him leap among walls. When resting on the wall, He gains 4 Lightness Points per second when he's on a walland 5 extra Lightness Points each time he deals damage. Ling gains 1.6 times Crit Chance from all sources but only has 150% Critical Damage."
      },
      {
        "key": "Skill 1",
        "name": "Finch Poise",
        "desc": "Passive: Ling’s Critical Chance is permanently increased by 2.5%–12.5%.Active: Ling casts his Lightness Skill, leaping onto the designated wall, entering half-stealth state, restoring Lightness Points more quickly and gaining 30% Movement Speed. If Ling receives damage, he will leave the half-stealth state. If he is controlled, he…"
      },
      {
        "key": "Skill 2",
        "name": "Defiant Sword",
        "desc": "Ling charges in a designated direction and stabs the nearby enemies at his destination, dealing 300–400 (+40% Total Physical Attack) Physical Damage.If Ling casts this skill when he is on the wall, he'll dash to the target location on the ground, dealing 300–400 (+40% Total Physical Attack) Physical Damage to enemies within a small…"
      },
      {
        "key": "Ult",
        "name": "Tempest of Blades",
        "desc": "Ling leaps into the air, becoming invincible and gaining 10% extra Movement Speed for 1.5 seconds. He can move freely when in the air. He then lands on the ground, dealing 250–450 (+100% Total Physical Attack) Physical Damage to enemies in the area, knocking those in the center airborne for 1 second, and creating a Sword Field for 8…"
      }
    ],
    "build": {
      "spell": "Ice Retribution",
      "emblems": [
        "Custom Assassin Emblem",
        "Fatal",
        "War Cry",
        "Seasoned Hunter"
      ],
      "items": [
        "Tough Boots",
        "Berserker's Fury",
        "Haas' Claws",
        "Blade of Despair",
        "Malefic Roar",
        "Immortality"
      ]
    }
  },
  {
    "slug": "lolita",
    "name": "Lolita",
    "title": "Roam",
    "role": "support",
    "difficulty": 2,
    "stats": {
      "damage": 2,
      "durability": 3,
      "control": 4
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/lolita.png",
    "strengths": [
      "İyileştirme ve kalkanla taşıyıcıyı ayakta tutar",
      "Takım savaşında tempo belirler"
    ],
    "weaknesses": [
      "Kendi başına kırılgandır",
      "Pozisyon hatasında çabuk düşer"
    ],
    "emblem": "support",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Noumenon Energy Core",
        "desc": "Every 2.5 seconds, the Noumenon Energy Core grants a 50 (+10 × Hero Level) shield to Lolita and nearby allies.This shield can stack up to 6 times and lasts 30 seconds."
      },
      {
        "key": "Skill 1",
        "name": "Power Charge",
        "desc": "Lolita dashes in the target direction. Her next Basic Attack within 4 seconds will perform a short dash to the target, dealing 300–550 (+100% Total Physical Attack) Physical Damage and stunning them for 0.5 seconds. This damage is doubled against Minions."
      },
      {
        "key": "Skill 2",
        "name": "Skill 2",
        "desc": "Guardian's ReflectionShield DamageRight back at you!Lolita raises her shield and reflects all incoming ranged Basic Attacks and Projectiles in the direction of the shield for 3 seconds. The shield will break after taking 1500–3000 (+15% Total HP) damage.The damage and effects from the Unique Passives of an attacker's equipment will…"
      },
      {
        "key": "Ult",
        "name": "Noumenon Blast",
        "desc": "Lolita begins charging for 2 seconds while slowing enemies in a fan-shaped area by 50%. When the charging is complete or is stopped, Lolita slams her hammer on the ground, dealing up to 500–900 (+100% Total Physical Attack) Physical Damage to enemies in the area and stunning them for up to 2 seconds (the damage and stun duration are…"
      }
    ],
    "build": null
  },
  {
    "slug": "lukas",
    "name": "Lukas",
    "title": "exp lane, jungle",
    "role": "fighter",
    "difficulty": 2,
    "stats": {
      "damage": 4,
      "durability": 4,
      "control": 3
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/lukas.png",
    "strengths": [
      "Uzun savaşlarda dayanıklılığı yüksektir",
      "Koridor baskısında istikrarlıdır"
    ],
    "weaknesses": [
      "Mesafe kapatmakta zorlanabilir",
      "Kalabalık kontrolle yavaşlar"
    ],
    "emblem": "fighter",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Passive",
        "desc": "Hero's ResolveBuffLukas gains 1 Resolve per second and an additional 2 Resolve when dealing damage to heroes.Lukas consumes 10 Resolve per second while in Sacred Beast form. Icon variants Notes Lukas also gains Hero's Resolve when attacking: an untargetable enemy Vexana's Eternal Guard. Zhask's Nightmaric Spawn. Sun's clones. Kupa.…"
      },
      {
        "key": "Skill 1",
        "name": "Human FormSacred Beast Form Flash Combo",
        "desc": "Spell Vamp Ratio: 50%Passive: Lukas can enhance Flash Combo with his Basic Attacks up to 2 times, lasting 4s.Lukas consumes all Vigor to unleash Pulverize, dealing 300 (+120% Total Physical Attack) Physical Damage, plus additional attacks depending on the Vigor consumed (recovers HP equal to 8% of Max HP when hitting a hero):1 Stack:…"
      },
      {
        "key": "Skill 2",
        "name": "Human FormSacred Beast Form Flash Step",
        "desc": "Lukas dashes in the target direction and turns his next Basic Attack within 4s into Flash Strike.Flash Strike: Lukas blinks behind the enemy, dealing 60 (+125% Total Physical Attack) Physical Damage. He then increases his Attack Range, gains 20% Movement Speed and 20% Attack Speed, and summons lightning storms with Basic Attacks to…"
      },
      {
        "key": "Ult",
        "name": "Human FormSacred Beast Form Unleash the BeastMorph",
        "desc": "Lukas transforms into his Sacred Beast form. While in this state, his base Movement Speed is increased by 30, all attributes are increased by 15%, and his skills gain new effects.Use Again: Lukas in Sacred Beast form fires a Shockwave Blast in the target direction that will explode upon hitting an enemy hero or reaching its maximum…"
      }
    ],
    "build": {
      "spell": "Flicker",
      "emblems": [
        "Custom Fighter Emblem",
        "Rupture",
        "Festival of Blood",
        "Temporal Reign"
      ],
      "items": [
        "Hunter Strike",
        "Tough Boots",
        "War Axe",
        "Queen's Wings",
        "Oracle",
        "Malefic Roar"
      ]
    }
  },
  {
    "slug": "lunox",
    "name": "Lunox",
    "title": "Orta Koridor",
    "role": "mage",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 1,
      "control": 4
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/lunox.png",
    "strengths": [
      "Alan hasarı ve dürtme gücü yüksektir",
      "Kalabalık kontrolüyle savaş başlatır"
    ],
    "weaknesses": [
      "Hareketsiz kalırsa hedef olur",
      "Mesafe kaybedince etkisi düşer"
    ],
    "emblem": "mage",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Dreamland Twist",
        "desc": "Lunox is twisted by the powers of Chaos and Order.When Lunox uses Power of Order, she gains 0.5% Spell Vamp for every 1% Magic Penetration.When Lunox uses Power of Chaos, she gains 0.5% Magic Penetration for every 1% of Spell Vamp."
      },
      {
        "key": "Skill 1",
        "name": "Starlight Pulse",
        "desc": "Spell Vamp Ratio: 50%Lunox summons a rain of starlight upon nearby enemies, dealing 200–350 (+110% Total Magic Power) Magic Damage. The starlight then returns to Lunox, each restoring and recovering 75–100 (+30% Total Magic Power) HP. The HP restored is doubled when hitting enemy heroes.Grants one stack of Power of Order after use."
      },
      {
        "key": "Skill 2",
        "name": "Chaos Assault",
        "desc": "Lunox unleashes Chaos Energy at an enemy, dealing Magic Damage equal to 250–350 (+120% Total Magic Power) (+target's 2.5%–5% Total HP) (1.5%–3% of Max HP against Creeps).Grants one stack of Power of Chaos after use."
      },
      {
        "key": "Ult",
        "name": "Ultimate",
        "desc": "DefaultPower of OrderPower of Chaos Order & ChaosInvincible MobilityLunox is twisted by the powers of Chaos and Order.When Lunox uses Power of Order, she gains"
      }
    ],
    "build": {
      "spell": "Flicker",
      "emblems": [
        "Custom Mage Emblem",
        "Rupture",
        "Bargain Hunter",
        "Lethal Ignition"
      ],
      "items": [
        "Arcane Boots",
        "Genius Wand",
        "Sky Piercer",
        "Glowing Wand",
        "Divine Glaive",
        "Holy Crystal"
      ]
    }
  },
  {
    "slug": "luo-yi",
    "name": "Luo Yi",
    "title": "Orta Koridor",
    "role": "mage",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 1,
      "control": 4
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/luo_yi.png",
    "strengths": [
      "Alan hasarı ve dürtme gücü yüksektir",
      "Kalabalık kontrolüyle savaş başlatır"
    ],
    "weaknesses": [
      "Hareketsiz kalırsa hedef olur",
      "Mesafe kaybedince etkisi düşer"
    ],
    "emblem": "mage",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Duality",
        "desc": "Luo Yi's skills create Sigils of Yin/Yang on the battlefield. Each Sigil lasts up to 6 seconds.Sigils opposite attributes will trigger Yin-Yang Reaction when they are within a certain distance,[how much?] dealing 365 (+20 × Hero Level) (+190% Total Magic Power) Magic Damage to the marked [enemy heroes], stunning them for 1 second, and…"
      },
      {
        "key": "Skill 1",
        "name": "Dispersion",
        "desc": "Luo Yi casts the energy of Yin/Yang in the target direction, dealing 210–410 (+120% Total Magic Power) Magic Damage to the first enemy hit ad those behind in a cone. Enemy heroes hit are marked with Sigil of Yin/Yang.Luo Yi stores up to 4 Dispersion charges and gains 1 charge every 8 seconds. She also gains 1 charge each time Yin-Yang…"
      },
      {
        "key": "Skill 2",
        "name": "Rotation",
        "desc": "Luo Yi summons Fire of Yang/Aqua of Yin at a target location, dealing 250–350 (+50% Total Magic Power) Magic Damage to enemies hit and slowing them by 60% for 0.5 seconds.Fire of Yang/Aqua of Yin then remains at the location for 6 seconds, dealing 50–70 (+10% Total Magic Power) Magic Damage every 0.7 seconds. It can also trigger…"
      },
      {
        "key": "Ult",
        "name": "Ultimate",
        "desc": "DiversionTeleportActive: Luo Yi creates a Teleport Circle around herself and marks target location (within 20 units) as its destination. After 3 seconds delay, allied heroes (including herself) within the Circle will be teleported to the location.Passive: Luo Yi’s Cooldown Reduction is increased by 6%–10%."
      }
    ],
    "build": null
  },
  {
    "slug": "lylia",
    "name": "Lylia",
    "title": "Orta Koridor",
    "role": "mage",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 1,
      "control": 4
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/lylia.png",
    "strengths": [
      "Alan hasarı ve dürtme gücü yüksektir",
      "Kalabalık kontrolüyle savaş başlatır"
    ],
    "weaknesses": [
      "Hareketsiz kalırsa hedef olur",
      "Mesafe kaybedince etkisi düşer"
    ],
    "emblem": "mage",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Angry Gloom",
        "desc": "Lylia gets power from Gloom, increasing her movement speed by 15% whenever she is within the area of Gloom. Additionally, every time Gloom is upgraded, her movement speed is increased by 5%, stacking up to 4 times or 20% for a maximum of 35% movement speed increase."
      },
      {
        "key": "Skill 1",
        "name": "Magic Shockwave",
        "desc": "Lylia sends out Gloom in a line, dealing 250 / 300 / 350 / 400 / 450 / 500 (+100%Magic Power) Magic Damage to enemies along the path and slowing them by 40% for 1.5 seconds. If Gloom touches Shadow Energy, he will devour and detonate it."
      },
      {
        "key": "Skill 2",
        "name": "Shadow Energy",
        "desc": "Lylia condenses Shadow Energy at a location, dealing 100 / 112 / 124 / 136 / 148 / 160 (+50% Total Magic Power) Magic Damage to enemies hit and slowing them by 80% for 0.5 seconds. If Shadow Energy is detonated by Gloom or Magic Shockwave, it will detonate to deal an additional 250 / 280 / 310 / 340 / 370 / 400 (+100% Magic Power)…"
      },
      {
        "key": "Ult",
        "name": "Black Shoes",
        "desc": "Lylia returns to the Black Shoes' location 4 seconds ago and restoring all 5 Shadow Energy charges, 100% of her HP and Mana to the previous state, and get an extra 10% / 15% / 20% Max HP. She also gains 20% extra Movement Speed by 20% for 2 / 3 / 4 seconds.Lylia will untargetable while teleporting."
      }
    ],
    "build": {
      "spell": "Flicker",
      "emblems": [
        "Custom Mage Emblem",
        "Inspire",
        "Bargain Hunter",
        "Impure Rage"
      ],
      "items": [
        "Magic Shoes",
        "Glowing Wand",
        "Genius Wand",
        "Lightning Truncheon",
        "Holy Crystal",
        "Winter Crown"
      ]
    }
  },
  {
    "slug": "marcel",
    "name": "Marcel",
    "title": "Roam",
    "role": "support",
    "difficulty": 2,
    "stats": {
      "damage": 2,
      "durability": 3,
      "control": 4
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/marcel.png",
    "strengths": [
      "İyileştirme ve kalkanla taşıyıcıyı ayakta tutar",
      "Takım savaşında tempo belirler"
    ],
    "weaknesses": [
      "Kendi başına kırılgandır",
      "Pozisyon hatasında çabuk düşer"
    ],
    "emblem": "support",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Platinum Snap",
        "desc": "Marcel's split soul, Clemar, enters the camera to freeze the moment. Marcel's Basic Attacks deal 50 (+40% Total Physical Attack) (+40% Total Physical Defense) (+40% Total Magic Defense) Physical Damage but cannot Crit. He cannot benefit from extra Attack Speed. Extra HP is converted into 1.5% Hybrid Defense. Clemar automatically snaps…"
      },
      {
        "key": "Skill 1",
        "name": "Framed Moment",
        "desc": "Clemar focuses on an area around Marcel, slowing enemy heroes in range by 20%. After 2.5s, he completes the shot, dealing 370–520 (+50% Total Physical Attack) (+100% Total Physical Defense) (+100% Total Magic Defense) Physical Damage to enemies within range and immobilizing them for 1s."
      },
      {
        "key": "Skill 2",
        "name": "Tracking Shot",
        "desc": "Marcel enters Tracking Haste for 3s, gaining 15%–27.5% Movement Speed (increases to 75%–112.5% when moving toward an enemy hero). Use again: Marcel dashes in the target direction, leaving a framing phantom behind. If Framed Moment is active, Clemar remains at the original location to continue shooting."
      },
      {
        "key": "Ult",
        "name": "Golden Hour",
        "desc": "Marcel and Clemar perform a joint shoot. After a short delay, Clemar takes a wide-angle shot of a designated area for 3s. During this time, Marcel enters Tracking Haste within the area. All other units are put into Frozen Moment and are immune to all effects except from Marcel. All ranged Basic Attacks and projectiles are also frozen…"
      }
    ],
    "build": {
      "spell": "Revitalize",
      "emblems": [
        "Custom Support Emblem",
        "Agility",
        "Wilderness Blessing",
        "Focusing Mark"
      ],
      "items": [
        "Rapid Boots",
        "Thunder Belt",
        "Flask of the Oasis",
        "Oracle",
        "Blood Wings",
        "Immortality"
      ]
    }
  },
  {
    "slug": "martis",
    "name": "Martis",
    "title": "Orman",
    "role": "fighter",
    "difficulty": 2,
    "stats": {
      "damage": 4,
      "durability": 4,
      "control": 3
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/martis.png",
    "strengths": [
      "Uzun savaşlarda dayanıklılığı yüksektir",
      "Koridor baskısında istikrarlıdır"
    ],
    "weaknesses": [
      "Mesafe kapatmakta zorlanabilir",
      "Kalabalık kontrolle yavaşlar"
    ],
    "emblem": "fighter",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Passive",
        "desc": "Asura's WrathBuffEach time Martis uses a skill, his Attack Speed will be increased by 30%, 120% maximum. Lasts 4 seconds. He gains (6*Hero Level) extra Attack at full stacks."
      },
      {
        "key": "Skill 1",
        "name": "Asura Aura",
        "desc": "Martis draws enemies to a fan-shaped area in front of him and deals 350–650 (+130% Extra Physical Attack) Physical Damage, slowing them by 40% for 2 seconds."
      },
      {
        "key": "Skill 2",
        "name": "Skill 2",
        "desc": "File:Mortal Coil 2.pngFile:Mortal Coil 3.png"
      },
      {
        "key": "Ult",
        "name": "Decimation",
        "desc": "Martis lunges at a designated enemy hero, dealing 800–1000 (+100% Extra Physical Attack) Physical Damage (deals True Damage if the enemy's HP is below 50%). If the enemy is killed by this skill, Martis can cast the skill again within 10 seconds and gains 100% extra Movement Speed that gradually decays over 5 seconds. Each successive…"
      }
    ],
    "build": {
      "spell": "Retribution",
      "emblems": [
        "Custom Fighter Emblem",
        "Thrill",
        "Festival of Blood",
        "Killing Spree"
      ],
      "items": [
        "Tough Boots",
        "Sky Piercer",
        "War Axe",
        "Blade of Despair",
        "Queen's Wings",
        "Malefic Roar"
      ]
    }
  },
  {
    "slug": "masha",
    "name": "Masha",
    "title": "EXP Koridoru",
    "role": "fighter",
    "difficulty": 2,
    "stats": {
      "damage": 4,
      "durability": 4,
      "control": 3
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/masha.png",
    "strengths": [
      "Uzun savaşlarda dayanıklılığı yüksektir",
      "Koridor baskısında istikrarlıdır"
    ],
    "weaknesses": [
      "Mesafe kapatmakta zorlanabilir",
      "Kalabalık kontrolle yavaşlar"
    ],
    "emblem": "fighter",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Ancient Strength",
        "desc": "Blessed by the Bear King, Masha has 3 HP bars and won't die until all of them are depleted. She can ignore an instance of damage each time she loses an HP bar. When Masha only has two HP bars left, skills will only require 50% of their original HP Cost to cast. When Masha only has one HP bar left, she doesn't need to spend HP to cast…"
      },
      {
        "key": "Skill 1",
        "name": "Wild PowerSpeed Up",
        "desc": "Passive: Masha gains Power of the Wild which causes her Basic Attacks to deal extra Physical Damage equal to 1 (+0.5% Extra Physical Attack)% of the target's HP (up to 60 against Creeps and doesn't take effect on Turrets or Base). Active: Masha spends 24% HP to increase her Movement Speed by 60% for 1.5 seconds. She also increases the…"
      },
      {
        "key": "Skill 2",
        "name": "Howl Shock",
        "desc": "Debuff AOEMasha spends 24% HP to roar at enemies, dealing 200–300 (+100% Total Physical Attack) Physical Damage and reducing their Attack Speed by 50% for 2 seconds."
      },
      {
        "key": "Ult",
        "name": "Thunderclap",
        "desc": "Masha spends 34% HP to lunge at an enemy hero (immune to control effects during the lunge), dealing 200–500 (+200% Total Physical Attack) Physical Damage, slowing them by 25% for 2 seconds, and knocking back nearby enemies. The cooldown of this skill will be reset each time Masha loses an HP bar."
      }
    ],
    "build": {
      "spell": "Flicker",
      "emblems": [
        "Custom Assassin Emblem",
        "Lethal Ignition",
        "Master Assassin",
        "Thrill"
      ],
      "items": [
        "Blade of the Heptaseas",
        "Rapid Boots",
        "Blade of Despair",
        "Malefic Roar",
        "Sea Halberd",
        "Hunter Strike"
      ]
    }
  },
  {
    "slug": "mathilda",
    "name": "Mathilda",
    "title": "Roam",
    "role": "support",
    "difficulty": 2,
    "stats": {
      "damage": 2,
      "durability": 3,
      "control": 4
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/mathilda.png",
    "strengths": [
      "İyileştirme ve kalkanla taşıyıcıyı ayakta tutar",
      "Takım savaşında tempo belirler"
    ],
    "weaknesses": [
      "Kendi başına kırılgandır",
      "Pozisyon hatasında çabuk düşer"
    ],
    "emblem": "support",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Ancestral Guidance",
        "desc": "Mathilda gains stack while moving. When it is fully charged, her next Basic Attack will be enhanced, dealing 200 (+100% Total Physical Attack) (+100% Total Magic Power) Magic Damage to the target and granting her 80 Movement Speed that will decays over 2.5 seconds."
      },
      {
        "key": "Skill 1",
        "name": "Soul Bloom",
        "desc": "Mathilda resonates with the power of her ancestors for 4 seconds, attracting wisps that as her movement distance increases (up to 6 wisps).At the end of the skill's duration, or when Mathilda cast this skill again, the wisps will seek the attack nearby enemies, each dealing 275–500 (+80% Total Magic Power) Magic Damage and revealing…"
      },
      {
        "key": "Skill 2",
        "name": "Guiding Wind",
        "desc": "Mathilda leaps in the target direction and creates a field around her, gaining a 500–1000 (+180% Total Magic Power) shield and a 25% extra Movement Speed for 3 seconds. Allied heroes who come in contact with the field will receive 60% shield and Guiding Wind. The first allied hero that triggers Guiding Wind will be guided to Mathilda,…"
      },
      {
        "key": "Ult",
        "name": "Circling Eagle",
        "desc": "Mathilda applies a Soul Mark to the target enemy hero and circles around the them for up to 3.5 seconds, during which her wisps will fly toward nearby enemy heroes, each dealing 40 (+15% Total Magic Power) Magic Damage. Soul Bloom will prioritize the target with Soul Mark.Within the duration, Mathilda can select an area to dash to. At…"
      }
    ],
    "build": {
      "spell": "Sprint",
      "emblems": [
        "Custom Support Emblem",
        "Agility",
        "Wilderness Blessing",
        "Quantum Charge"
      ],
      "items": [
        "Rapid Boots",
        "Thunder Belt",
        "Queen's Wings",
        "Flask of the Oasis",
        "Brute Force Breastplate",
        "Ice Queen Wand"
      ]
    }
  },
  {
    "slug": "melissa",
    "name": "Melissa",
    "title": "Altın Koridoru",
    "role": "marksman",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 2,
      "control": 2
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/melissa.png",
    "strengths": [
      "Arka hattan sürekli hasar verir",
      "Oyun sonunda takım savaşlarını taşır"
    ],
    "weaknesses": [
      "Yakın baskıya karşı kırılgandır",
      "Konum hatasında çabuk düşer"
    ],
    "emblem": "marksman",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Doll Buster",
        "desc": "Uh-oh, Melissa's taken apart another bunch of dolls!\"My tailor shop excels at \"fixing\" dolls and \"fixing\" dolls. Am I right?, Muddles?\"(Melissa deals 125% damage to minions, creeps and summoned units.) Icon variants Notes Additional damage dealt to summoned units and minions includes all types of damage from battle spells, talents,…"
      },
      {
        "key": "Skill 1",
        "name": "Skill 1",
        "desc": "Falling!Mobility BuffMelissa is falling… In your dreams!\"Watch me slide forward and increase my Attack Speed for 3 seconds—Ah, that was just boring…\"\"Muddles, go that way!\"\"Cuddles, come here!\"(The skill's cooldown is reduced by 0.5 seconds each time Melissa damages the enemy by attacking Muddles.)"
      },
      {
        "key": "Skill 2",
        "name": "Skill 2",
        "desc": "Eyes on You!Debuff AOEGo, Muddles!\"The plan's like this: Throw Muddles out to hold the bad guys, and then… I come on stage!\"\"I puncture the bad guys, while Giggles hit Muddles to punish the bad guys! Hee, fantastic!\"(Muddles deals 250–400 (+80% Total Physical Attack) Physical Damage on the first hit and links nearby [enemy heroes and…"
      },
      {
        "key": "Ult",
        "name": "Ultimate",
        "desc": "Go Away!Summon BuffDo you know? Hugs will give you the courage to face the darkness.\"Cuddles, protect me! For 4 seconds, let no bad guys come close. Unless I say otherwise!\"(When activated, the field knocks back Melissa creates a dome that continuously damages and repels enemies in the area and deals 500–900 (+100% Total Magic Power)…"
      }
    ],
    "build": {
      "spell": "Inspire",
      "emblems": [
        "Custom Marksman Emblem",
        "Fatal",
        "Master Assassin",
        "Weakness Finder"
      ],
      "items": [
        "Haas' Claws",
        "Windtalker",
        "Malefic Gun",
        "Berserker's Fury",
        "Sea Halberd",
        "Blade of Despair"
      ]
    }
  },
  {
    "slug": "minotaur",
    "name": "Minotaur",
    "title": "Roam",
    "role": "tank",
    "difficulty": 2,
    "stats": {
      "damage": 2,
      "durability": 5,
      "control": 5
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/minotaur.png",
    "strengths": [
      "Ön safta takımı korur",
      "Savaş başlatan kalabalık kontrolü vardır"
    ],
    "weaknesses": [
      "Hasarı düşüktür",
      "Kombo kaçarsa etkisi düşer"
    ],
    "emblem": "tank",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Rage Incarnate",
        "desc": "When Minotaur applies a control effect to an enemy hero with a skill, he will reduce their Hybrid Defense by 5 (+0.5 × Hero Level) for 2 seconds. When Minotaur heals an ally hero with a skill, he will also increase their Hybrid Defense by 5 (+0.5 × Hero Level) for 2 seconds. These effects are doubled in Enraged state."
      },
      {
        "key": "Skill 1",
        "name": "Despair Stomp",
        "desc": "Minotaur jumps to the target location, dealing 280–355 (+60% Total Physical Attack) Physical Damage to enemies in the area and briefly knocking them airborne. Enemies hit will be slowed by 40% while enhancing his Minotaur enhances his Basic Attacks to deal (+3% Total HP) extra Physical Damage for 2 seconds.Enraged: Increases the AOE…"
      },
      {
        "key": "Skill 2",
        "name": "Motivation Roar",
        "desc": "Minotaur motivates himself and nearby allied heroes, restoring 260–360 (+100% Total Magic Power) HP for them and healing himself based on his [5%][verification needed] lost HP.Enraged: Minotaur gains Enraged Regen for 2 seconds, during which he restores HP each time he's hit by a Basic Attack."
      },
      {
        "key": "Ult",
        "name": "Minoan Fury",
        "desc": "Rage grants me the power of destruction!Minotaur enters Enraged State and smashes the ground 3 times. The first 2 hits deal 180–300 (+85% Total Physical Attack) Physical Damage to nearby enemies and slow them by 70% while the final hit deals 200–300 (+85% Total Physical Attack) True Damage, while knocks targets airborne. Minotaur is…"
      }
    ],
    "build": {
      "spell": "Revitalize",
      "emblems": [
        "Custom Support Emblem",
        "Agility",
        "Wilderness Blessing",
        "Concussive Blast"
      ],
      "items": [
        "Flask of the Oasis",
        "Oracle",
        "Magic Shoes",
        "Radiant Armor",
        "Chastise Pauldron",
        "Immortality"
      ]
    }
  },
  {
    "slug": "minsitthar",
    "name": "Minsitthar",
    "title": "exp lane, roam",
    "role": "fighter",
    "difficulty": 2,
    "stats": {
      "damage": 4,
      "durability": 4,
      "control": 3
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/minsitthar.png",
    "strengths": [
      "Uzun savaşlarda dayanıklılığı yüksektir",
      "Koridor baskısında istikrarlıdır"
    ],
    "weaknesses": [
      "Mesafe kapatmakta zorlanabilir",
      "Kalabalık kontrolle yavaşlar"
    ],
    "emblem": "fighter",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Mark of the King",
        "desc": "Minsitthar's Basic Attacks and skills apply a stack of Mark of the King, up to 5 stacks. Upon reaching max stacks, the next attack detonates all Mark of the King stacks, dealing 300 (+6% Total HP) Physical Damage and stunning the target for 0.8 seconds while healing Minsitthar for 300 (+6% Total HP) HP. Can only trigger once every 6…"
      },
      {
        "key": "Skill 1",
        "name": "Spear of Glory",
        "desc": "Minsitthar thrusts forward with the Spear of Glory, dealing 175–300 (+180% Extra Physical Attack) Physical Damage and slowing enemies hit by 30%. Enemy heroes hit by the tip of the spear will be stunned for 0.6 seconds. After a short delay, Minsitthar pulls back the spear, dealing 175–300 (+180% Extra Physical Attack) Physical Damage…"
      },
      {
        "key": "Skill 2",
        "name": "Shield AssaultReduce DMG",
        "desc": "Minsitthar awakens the power in his shield and releases it, dealing 300–450 (+160% Extra Physical Attack) Physical Damage to all enemies in a rectangular area and slowing them by 80% (decaying rapidly over 2 seconds). Meanwhile, he enters Phalanx state for 3 seconds, reducing damage taken from the front by 25%–50% and enhancing his…"
      },
      {
        "key": "Ult",
        "name": "Low level",
        "desc": "King's CallingSummon CCWhere will I be?Minsitthar charges forward and calls 4 Royal Guards to form a field around him. The Royal Guards cannot move but will attack enemies in the field for (+40% Total Physical Attack) Physical Damage.Enemies in the field are slowed by 20% and cannot use movement skills."
      }
    ],
    "build": {
      "spell": "Flicker",
      "emblems": [
        "Custom Marksman Emblem",
        "Swift",
        "Pull Yourself Together",
        "Weakness Finder"
      ],
      "items": [
        "Corrosion Scythe",
        "Tough Boots",
        "Demon Hunter Sword",
        "Golden Staff",
        "Guardian Helmet",
        "Dominance Ice"
      ]
    }
  },
  {
    "slug": "miya",
    "name": "Miya",
    "title": "Ayın Okçusu",
    "role": "marksman",
    "difficulty": 1,
    "stats": {
      "damage": 4,
      "durability": 2,
      "control": 3
    },
    "gradient": "linear-gradient(150deg,#3b2d6b,#a4121c)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/miya.png",
    "strengths": [
      "Saldırı hızı açıldığında eritir",
      "Sersemletme ile kendini korur",
      "Görünmezlikle yer değiştirip kaçabilir"
    ],
    "weaknesses": [
      "Hareketsiz kalırsa hedef olur",
      "Erken oyunda hasarı düşüktür"
    ],
    "emblem": "marksman",
    "counters": [
      "Zilong",
      "Saber"
    ],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Moon Blessing",
        "desc": "Temel vuruşlar saldırı hızını artırabilir."
      },
      {
        "key": "Skill 1",
        "name": "Moonlight Arrow",
        "desc": "Bir süre ok yağmuru gibi ek vuruşlar yapar."
      },
      {
        "key": "Skill 2",
        "name": "Arrow of Eclipse",
        "desc": "Belirli alandakileri sersemletir."
      },
      {
        "key": "Ult",
        "name": "Hidden Moonlight",
        "desc": "Kısa görünmezlik ve saldırı hızı kazanır."
      }
    ],
    "build": {
      "spell": "Inspire",
      "emblems": [
        "Custom Marksman Emblem",
        "Bargain Hunter",
        "Quantum Charge",
        "Fatal"
      ],
      "items": [
        "Windtalker",
        "Berserker's Fury",
        "Haas' Claws",
        "Malefic Gun",
        "Sea Halberd",
        "Blade of Despair"
      ]
    }
  },
  {
    "slug": "moskov",
    "name": "Moskov",
    "title": "Altın Koridoru",
    "role": "marksman",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 2,
      "control": 2
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/moskov.png",
    "strengths": [
      "Arka hattan sürekli hasar verir",
      "Oyun sonunda takım savaşlarını taşır"
    ],
    "weaknesses": [
      "Yakın baskıya karşı kırılgandır",
      "Konum hatasında çabuk düşer"
    ],
    "emblem": "marksman",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Spear of Quiescence",
        "desc": "Moskov's Basic Attacks can penetrate the target and deal [(+65% (+3% × Hero Level) Physical Attack) Critical Physical Damage] to enemies behind them (inherits Attack Effects). Each Basic Attack hit reduces the cooldowns of Abyss Walker and Spear of Misery by 0.5 seconds."
      },
      {
        "key": "Skill 1",
        "name": "Abyss Walker",
        "desc": "Moskov teleports to the target location, increasing his Attack Speed to 1.15–1.5 times for 3 seconds. Meanwhile, his Basic Attack deals 10% more damage to enemies behind the primary target."
      },
      {
        "key": "Skill 2",
        "name": "Spear of Misery",
        "desc": "Moskov launches a powerful strike at the target enemy hero or Creep, dealing 300–450 (+60% Total Physical Attack) Physical Damage, knocking them back, and revealing their position for 5 seconds. If the target collides with an enemy hero when knocked back, they'll both take 200–275 (+30% Extra Physical Attack) Physical Damage and be…"
      },
      {
        "key": "Ult",
        "name": "Ultimate",
        "desc": "File:Spear of Destruction 2.png"
      }
    ],
    "build": {
      "spell": "Inspire",
      "emblems": [
        "Custom Marksman Emblem",
        "Swift",
        "Master Assassin",
        "Quantum Charge"
      ],
      "items": [
        "Corrosion Scythe",
        "Swift Boots",
        "Golden Staff",
        "Haas' Claws",
        "Malefic Gun",
        "Sea Halberd"
      ]
    }
  },
  {
    "slug": "nana",
    "name": "Nana",
    "title": "Orta Koridor",
    "role": "mage",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 1,
      "control": 4
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/nana.png",
    "strengths": [
      "Alan hasarı ve dürtme gücü yüksektir",
      "Kalabalık kontrolüyle savaş başlatır"
    ],
    "weaknesses": [
      "Hareketsiz kalırsa hedef olur",
      "Mesafe kaybedince etkisi düşer"
    ],
    "emblem": "mage",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Passive",
        "desc": "Molina's GiftDeath ImmuneUpon taking fatal damage, Nana removes all debuffs on her and transforms, becoming untargetable and invincible, and gains 70% Movement Speed for 2 seconds. She also recovers 10% Max HP over the duration.Nana can only transform once every 150 seconds and cannot cast skills in the transformed form."
      },
      {
        "key": "Skill 1",
        "name": "Magic Boomerang",
        "desc": "Nana hurls her Magical Boomerang in the target direction, dealing damage to enemies hit on its way out and back. The boomerang deals 320–440 (+100% Total Magic Power) Magic Damage to the first enemy For every additional enemy hit, the damage is reduced by 20% (max reduction of 60%)."
      },
      {
        "key": "Skill 2",
        "name": "Molina Smooch",
        "desc": "DebuffNana summons Molina at the target location. After a short delay. Molina will chase the nearest enemy hero in range for 2.5 seconds. Molina Will deal 250–375 (+50% Total Magic Power) Magic Damage to the first enemy hero it collides with and transform them for 1.5 seconds, and also slow them by 50% and reduce their Magic Defense…"
      },
      {
        "key": "Ult",
        "name": "Molina Blitz",
        "desc": "Nana summons Molina to strike the target area 3 times, each time dealing 440–660 (+160% Total Magic Power) Magic Damage to enemies within the area and slowing them by 50% for 1 second. Enemies hit consecutively will be stunned for 1 second."
      }
    ],
    "build": {
      "spell": "Flameshot",
      "emblems": [
        "Custom Mage Emblem",
        "Rupture",
        "Bargain Hunter",
        "Impure Rage"
      ],
      "items": [
        "Arcane Boots",
        "Blood Wings",
        "Lightning Truncheon",
        "Genius Wand",
        "Holy Crystal",
        "Divine Glaive"
      ]
    }
  },
  {
    "slug": "natalia",
    "name": "Natalia",
    "title": "jungle, roam",
    "role": "assassin",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 2,
      "control": 2
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/natalia.png",
    "strengths": [
      "Tek hedefi hızlı avlar",
      "Rotasyon ve baskın gücü yüksektir"
    ],
    "weaknesses": [
      "Önden başlatılırsa fokuslanır",
      "Kalabalık kontrolle durdurulur"
    ],
    "emblem": "assassin",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Assassin Instinct",
        "desc": "If Natalia stays in a bush without taking damage for 1 second, she will enter Camouflage state and gain 15% Movement Speed. In this state, Natalia's next Basic Attack will teleport her behind her target and deal 200 (+110%% Total Physical Attack) Physical Damage while silencing the target for 0.25 seconds.Dealing damage, taking damage…"
      },
      {
        "key": "Skill 1",
        "name": "Claw Dash",
        "desc": "Natalia dashes in the target direction, dealing 250–350 (+50% Total Physical Attack) Physical Damage to enemies in her path.After hitting an enemy, she can cast this skill again within 5 seconds."
      },
      {
        "key": "Skill 2",
        "name": "Smoke Bomb",
        "desc": "No one beats me in my own game.Natalia releases a Smoke Bomb at her location, slowing enemies within by 25%–75% while Natalia becomes immune to enemy Basic Attacks for 4 seconds."
      },
      {
        "key": "Ult",
        "name": "The Hunt",
        "desc": "Conceal BuffPassive: Natalia gains 15%–45% extra Crit Chance.Active: Natalia immediately enters Assassin Instinct state. Natalia can store up to 2 charges of her"
      }
    ],
    "build": {
      "spell": "",
      "emblems": [
        "Custom Assassin Emblem",
        "Fatal",
        "Lethal Ignition",
        "Master Assassin"
      ],
      "items": [
        "Rapid Boots",
        "Blade of the Heptaseas",
        "Berserker's Fury",
        "Great Dragon Spear",
        "Blade of Despair",
        "Malefic Roar"
      ]
    }
  },
  {
    "slug": "natan",
    "name": "Natan",
    "title": "Altın Koridoru",
    "role": "marksman",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 2,
      "control": 2
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/natan.png",
    "strengths": [
      "Arka hattan sürekli hasar verir",
      "Oyun sonunda takım savaşlarını taşır"
    ],
    "weaknesses": [
      "Yakın baskıya karşı kırılgandır",
      "Konum hatasında çabuk düşer"
    ],
    "emblem": "marksman",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Theory of Everything",
        "desc": "Time is nothing more than a descriptor of space…Natan gains a stack of Entanglement each time he or his Reverse-Clone hits an enemy with a skill (up to 6 stacks). Each stack lasts 2.5 seconds and grants 7.5% extra Attack Speed and 7.5% Movement Speed.Natan's Basic Attacks projectiles will return to Natan after reaching the maximum…"
      },
      {
        "key": "Skill 1",
        "name": "Superposition",
        "desc": "There is no \"collapse\".Natan shoots a dense mass of energy, dealing 225–400 (+100% Total Physical Attack) (+130% Total Magic Power) Magic Damage to enemies along its path."
      },
      {
        "key": "Skill 2",
        "name": "Skill 2",
        "desc": "Interference!CCThere is only \"decoherence\".Natan launches a Gravitational Attractor which carries enemies on contact along the path and deals 150–300 (+50% Total Physical Attack) (+65% Total Magic Power) Magic Damage to them.The attractor explodes upon reaching the end, knocking back nearby enemies, stunning them for 0.1 second, and…"
      },
      {
        "key": "Ult",
        "name": "Ultimate",
        "desc": "Entropy?Summon MobilityEntropy can decrease.Natan summons a Reverse-Clone at a target location 6 units away that lasts 10s, inherits 35% / 37.5% / 40% of his attack attributes (and 35% of Natan's attack effects), and will copy his moves and attacks in reverse.Use Again: Natan switches places with the Reverse-Clone. [Cooldown: 12…"
      }
    ],
    "build": {
      "spell": "Aegis",
      "emblems": [
        "Custom Mage Emblem",
        "Swift",
        "Bargain Hunter",
        "Weakness Finder"
      ],
      "items": [
        "Feather of Heaven",
        "Arcane Boots",
        "Concentrated Energy",
        "Windtalker",
        "Holy Crystal",
        "Divine Glaive"
      ]
    }
  },
  {
    "slug": "nolan",
    "name": "Nolan",
    "title": "Orman",
    "role": "assassin",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 2,
      "control": 2
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/nolan.png",
    "strengths": [
      "Tek hedefi hızlı avlar",
      "Rotasyon ve baskın gücü yüksektir"
    ],
    "weaknesses": [
      "Önden başlatılırsa fokuslanır",
      "Kalabalık kontrolle durdurulur"
    ],
    "emblem": "assassin",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Dimensional Rift",
        "desc": "The father who swore to protect his shining star.Nolan's skills will leave a Rift that lasts 5 seconds and slows enemies by 30%. When a rift comes into contact with another rift, they will activate and pull enemies to their center and deal 220 (+140% Extra Physical Attack) Physical Damage after a short delay.Each time a rift…"
      },
      {
        "key": "Skill 1",
        "name": "Expansion",
        "desc": "The scholar that explored the edge of the universe.Nolan cuts a rectangular area in front of him with his cosmic gauge, dealing 230–480 (+40% Total Physical Attack) Physical Damage and leaving a rift at the first enemy hit. Icon variants"
      },
      {
        "key": "Skill 2",
        "name": "Gauge",
        "desc": "The wayfinder that measured the distance of the starNolan charges in the target direction and slashes with his cosmic gauge, dealing 70–220 (+13% Total Physical Attack) Physical Damage to enemies in his path and leaving a Rift. Icon variants"
      },
      {
        "key": "Ult",
        "name": "Fracture",
        "desc": "The hero that finally returned home.Nolan slashes the target location 3 times, 120–180 (+50% Extra Physical Attack) Physical Damage with each slash while leaving 3 Rifts and slowing the target hit by 30% for 0.5s. The rifts will be activated automatically while Nolan dashes backwards. Icon variants"
      }
    ],
    "build": {
      "spell": "Retribution",
      "emblems": [
        "Custom Assassin Emblem",
        "Rupture",
        "Seasoned Hunter",
        "Killing Spree"
      ],
      "items": [
        "Blade of the Heptaseas",
        "Magic Shoes",
        "Hunter Strike",
        "Sky Piercer",
        "Malefic Gun",
        "Blade of Despair"
      ]
    }
  },
  {
    "slug": "novaria",
    "name": "Novaria",
    "title": "Orta Koridor",
    "role": "mage",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 1,
      "control": 4
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/novaria.png",
    "strengths": [
      "Alan hasarı ve dürtme gücü yüksektir",
      "Kalabalık kontrolüyle savaş başlatır"
    ],
    "weaknesses": [
      "Hareketsiz kalırsa hedef olur",
      "Mesafe kaybedince etkisi düşer"
    ],
    "emblem": "mage",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Star Trail",
        "desc": "Astral Spheres summoned by Novaria will continuously slow nearby enemies by 20% and grant vision of them [for 2 seconds]."
      },
      {
        "key": "Skill 1",
        "name": "Astral Meteor",
        "desc": "Novaria summons an Astral Sphere at the target location. continuously dealing 75–150 (+25% Total Magic Power) Magic Damage to nearby enemies [six times]. After 2 seconds, the sphere will explode, dealing 260–385 (+50% Total Magic Power) (+enemy's 4%–6% Total HP) Magic Damage to nearby enemies, and increasing Astral Sphere's slow…"
      },
      {
        "key": "Skill 2",
        "name": "Astral Recall",
        "desc": "Novaria summons an Astral Sphere at a distance and draws it towards her. At the same time, Novaria gains 20% Movement Speed and can pass through terrain. Passing through a wall will increase the Movement bonus to 60%.When the Astral Sphere reaches Novaria, she can launch it in a target direction within 5 seconds. The sphere will…"
      },
      {
        "key": "Ult",
        "name": "Astral Echo",
        "desc": "Novaria scatters Astral Echo in the target direction, briefly slowing enemy heroes hit by 50% (for approximately 0.8 seconds) while applying Astral Ring on them, increasing their hitbox by 2.5 times and revealing their surrounding area. This effect lasts 5 seconds."
      }
    ],
    "build": {
      "spell": "Flicker",
      "emblems": [
        "Custom Assassin Emblem",
        "Rupture",
        "Weapon Master",
        "Impure Rage"
      ],
      "items": [
        "Arcane Boots",
        "Sky Piercer",
        "Lightning Truncheon",
        "Holy Crystal",
        "Genius Wand",
        "Divine Glaive"
      ]
    }
  },
  {
    "slug": "obsidia",
    "name": "Obsidia",
    "title": "Altın Koridoru",
    "role": "marksman",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 2,
      "control": 2
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/obsidia.png",
    "strengths": [
      "Arka hattan sürekli hasar verir",
      "Oyun sonunda takım savaşlarını taşır"
    ],
    "weaknesses": [
      "Yakın baskıya karşı kırılgandır",
      "Konum hatasında çabuk düşer"
    ],
    "emblem": "marksman",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Return to Bone",
        "desc": "When Obsidia deals damage to enemies, she gains Bone Energy (Basic Attacks against non-hero units grant 1 Energy, against hero units grant 2 Energy, and skills grant 3 times the Energy. No Energy is gained from hitting creeps). When Bone Energy reaches 30, it forms a Bone Shard, up to 25 shards. When Obsidia uses Basic Attacks, all…"
      },
      {
        "key": "Skill 1",
        "name": "Abyssal Bone Needle",
        "desc": "Obsidia launches an Abyssal Bone Needle dealing 325 (+80% Total Physical Attack) Physical Damage to enemies hit and triggering Return to Bone on the first enemy hero attack."
      },
      {
        "key": "Skill 2",
        "name": "Skill 2",
        "desc": "Phantom ShadowmeldSpeed UpObsidia descends into the Abyss and enters Shadowmeld Form, gaining 500% Movement Speed for 0.3s."
      },
      {
        "key": "Ult",
        "name": "Hunt of Bone",
        "desc": "Obsidia shoots Bones of Wrath, in the target direction, dealing 125 (+60% Total Physical Attack) Physical Damage and briefly stunning the first enemy hero hit, and pulls herself near them. The Bones of Wrath then tether to the enemy, preventing Obsidia from moving more than 4 units away from them. The enemy cannot use displacement…"
      }
    ],
    "build": {
      "spell": "Inspire",
      "emblems": [
        "Custom Assassin Emblem",
        "Weapon Master",
        "Swift",
        "Weakness Finder"
      ],
      "items": [
        "Windtalker",
        "Corrosion Scythe",
        "Haas' Claws",
        "Golden Staff",
        "Demon Hunter Sword",
        "Blade of Despair"
      ]
    }
  },
  {
    "slug": "odette",
    "name": "Odette",
    "title": "Orta Koridor",
    "role": "mage",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 1,
      "control": 4
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/odette.png",
    "strengths": [
      "Alan hasarı ve dürtme gücü yüksektir",
      "Kalabalık kontrolüyle savaş başlatır"
    ],
    "weaknesses": [
      "Hareketsiz kalırsa hedef olur",
      "Mesafe kaybedince etkisi düşer"
    ],
    "emblem": "mage",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Lakeshore Ambience",
        "desc": "After each skill cast, Odette's next Basic Attack or skill will cast a sound wave that rebounds between her and enemies, each bounce dealing 140 (+4 × Hero Level) (+50% Total Magic Power) Magic Damage."
      },
      {
        "key": "Skill 1",
        "name": "Avian Authority",
        "desc": "Odette concentrates energy to summon a swan to attack enemies, dealing 300–550 (+150% Total Magic Power) Magic Damage and slowing them by 30%. Lasts 2 seconds."
      },
      {
        "key": "Skill 2",
        "name": "Blue Nova",
        "desc": "Odette releases a set of magic energy balls forward, dealing 250–400 (+50% Total Magic Power) Magic Damage to the enemy hit and immobilizing them for 1.5 seconds. Another energy ball will then spawn and attack a nearby enemy (prioritizes enemy heroes), dealing 250–400 (+50% Total Magic Power) Magic Damage and immobilizing them for 1.5…"
      },
      {
        "key": "Ult",
        "name": "Swan Song",
        "desc": "Odette leaps in a designated direction, gains a 1400–1800 (+150% Total Magic Power) shield, and begins gathering energy, dealing 240–320 (+90% Total Magic Power) Magic Damage to enemies within the area every 0.5 seconds for 5 seconds.Odette slows nearby enemies by 90% (decays over 2 seconds) upon casting this skill. The rebounding…"
      }
    ],
    "build": {
      "spell": "Flicker",
      "emblems": [
        "Custom Mage Emblem",
        "Festival of Blood",
        "Lethal Ignition",
        "Inspire"
      ],
      "items": [
        "Sky Piercer",
        "Arcane Boots",
        "Holy Crystal",
        "Blood Wings",
        "Concentrated Energy",
        "Queen's Wings"
      ]
    }
  },
  {
    "slug": "paquito",
    "name": "Paquito",
    "title": "Cennet Yumruğu",
    "role": "fighter",
    "difficulty": 3,
    "stats": {
      "damage": 5,
      "durability": 3,
      "control": 3
    },
    "gradient": "linear-gradient(150deg,#5b1d8e,#f0c25a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/paquito.png",
    "strengths": [
      "Kombo çeşitliliği çok yüksek",
      "Hareketli savaşta sürekli baskı kurar",
      "Erken oyunda agresiftir"
    ],
    "weaknesses": [
      "Kombo zamanlaması ister",
      "Yanlış dalışta cezalandırılır"
    ],
    "emblem": "fighter",
    "counters": [
      "Eudora",
      "Layla"
    ],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Champ Stance",
        "desc": "Yetenekler sonrası güçlendirilmiş vuruş açar."
      },
      {
        "key": "Skill 1",
        "name": "Jab",
        "desc": "İleri atılıp yumruklar; hareketlilik sağlar."
      },
      {
        "key": "Skill 2",
        "name": "Left Hook / Right Hook",
        "desc": "Hedef konumuna göre farklı kombo yumrukları açar."
      },
      {
        "key": "Ult",
        "name": "Knockout Strike",
        "desc": "Güçlü yumrukla alan hasarı ve kontrol uygular."
      }
    ],
    "build": {
      "spell": "Flicker",
      "emblems": [
        "Custom Assassin Emblem",
        "Rupture",
        "Weapon Master",
        "Impure Rage"
      ],
      "items": [
        "Tough Boots",
        "Hunter Strike",
        "War Axe",
        "Queen's Wings",
        "Malefic Roar",
        "Immortality"
      ]
    }
  },
  {
    "slug": "pharsa",
    "name": "Pharsa",
    "title": "Orta Koridor",
    "role": "mage",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 1,
      "control": 4
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/pharsa.png",
    "strengths": [
      "Alan hasarı ve dürtme gücü yüksektir",
      "Kalabalık kontrolüyle savaş başlatır"
    ],
    "weaknesses": [
      "Hareketsiz kalırsa hedef olur",
      "Mesafe kaybedince etkisi düşer"
    ],
    "emblem": "mage",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Spiritual Unity",
        "desc": "Every 8 seconds, Verri enters the Hunting state and assists Pharsa on her next attack against an enemy hero, dealing 8% extra Magic Damage equal to the target's Max HP (+1% for every 200 Magic Power owned) and slowing them by 60% for 1 second."
      },
      {
        "key": "Skill 1",
        "name": "Curse of Crow",
        "desc": "Spell Vamp Ratio: 50%Pharsa unleashes a blast of magic at the target location, dealing 300–425 (+120% Total Magic Power) Magic Damage to enemies hit and marking them for 4 seconds. Pharsa's subsequent attack against marked enemies will consume the mark and stun them for 1 second."
      },
      {
        "key": "Skill 2",
        "name": "Energy Impact",
        "desc": "Spell Vamp Ratio: 50%Pharsa releases magic energy in the target direction, dealing 525–700 (+145% Total Magic Power) Magic Damage to enemies hit."
      },
      {
        "key": "Ult",
        "name": "Feathered Air Strike",
        "desc": "Spell Vamp Ratio: 50%Pharsa takes flight for 8 seconds and bombards the target location, dealing (+160% Total Magic Power) to enemies within the area. This skill can be cast up to 4 times within the duration."
      }
    ],
    "build": {
      "spell": "Flameshot",
      "emblems": [
        "Custom Mage Emblem",
        "Wilderness Blessing",
        "Agility",
        "Lethal Ignition"
      ],
      "items": [
        "Magic Shoes",
        "Lightning Truncheon",
        "Sky Piercer",
        "Ice Queen Wand",
        "Blood Wings",
        "Holy Crystal"
      ]
    }
  },
  {
    "slug": "phoveus",
    "name": "Phoveus",
    "title": "EXP Koridoru",
    "role": "fighter",
    "difficulty": 2,
    "stats": {
      "damage": 4,
      "durability": 4,
      "control": 3
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/phoveus.png",
    "strengths": [
      "Uzun savaşlarda dayanıklılığı yüksektir",
      "Koridor baskısında istikrarlıdır"
    ],
    "weaknesses": [
      "Mesafe kapatmakta zorlanabilir",
      "Kalabalık kontrolle yavaşlar"
    ],
    "emblem": "fighter",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Demonic Force",
        "desc": "Phoveus' next Basic Attack allows him to charge at the enemy, knocking them back, dealing extra Magic Damage equal to 4% of the enemy's Max HP, and gaining a Shield equal to 8% of his Max Hp. This effect has a 26-14 seconds cooldown (based on Infernal Pursuit level). Astaros' Gaze: Whenever an enemy hero blink, dashes, or is displaced…"
      },
      {
        "key": "Skill 1",
        "name": "Demonic Impact",
        "desc": "Phoveus slams his monolith into the ground, dealing 200–500 (+120% Total Physical Attack) Physical Damage to enemies in the area and slowing them by 70% for 0.5 second. If this skills hits an enemy, Phoveus' next Demonic Impact will leave behind an Astaros Eye. Astaros Eye: Implodes after a short delay, dealing 100–250 (+60% Total…"
      },
      {
        "key": "Skill 2",
        "name": "Dark Wave",
        "desc": "Phoveus drops the stone and releases his demonic power in the target direction, knocking enemies airborne, dragging them along, and dealing 250–500 (+100% Extra Physical Attack) Magic Damage."
      },
      {
        "key": "Ult",
        "name": "Infernal Pursuit",
        "desc": "Sinner: Demonic Force, Astaros Eye, and Dark Wave can apply Sinner's Mark to the enemy hero hit. Judgement: Phoveus leaps into the air and smashes down with his monolith at the enemy hero with Sinner's Mark, dealing 250–500 (+100% Total Physical Attack) plus extra Physical Damage equal to 5% of the target's Max HP to enemies in the…"
      }
    ],
    "build": {
      "spell": "Flicker",
      "emblems": [
        "Custom Fighter Emblem",
        "Vitality",
        "Festival of Blood",
        "Brave Smite"
      ],
      "items": [
        "Thunder Belt",
        "Warrior Boots",
        "War Axe",
        "Chastise Pauldron",
        "Oracle",
        "Antique Cuirass"
      ]
    }
  },
  {
    "slug": "popol-and-kupa",
    "name": "Popol and Kupa",
    "title": "jungle, gold lane",
    "role": "marksman",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 2,
      "control": 2
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/popol_and_kupa.png",
    "strengths": [
      "Arka hattan sürekli hasar verir",
      "Oyun sonunda takım savaşlarını taşır"
    ],
    "weaknesses": [
      "Yakın baskıya karşı kırılgandır",
      "Konum hatasında çabuk düşer"
    ],
    "emblem": "marksman",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "We Are Friends",
        "desc": "Popol's good care allows Kupa to recover 10% Max HP per second after not taking damage for 5 seconds. When Kupa is down, Popol can pray for 3 seconds to bring it back to the battlefield. Cooldown: 30 seconds. After launching 3 consecutive attacks on the enemy, Kupa will enhance Popol's next attack, allowing him to deal (+220% Total…"
      },
      {
        "key": "Skill 1",
        "name": "Skill 1",
        "desc": "With KupaWithout Kupa"
      },
      {
        "key": "Skill 2",
        "name": "Skill 2",
        "desc": "With KupaWithout Kupa"
      },
      {
        "key": "Ult",
        "name": "Ultimate",
        "desc": "We Are Angry!BuffPopol and Kupa enter the Enraged state for 12 seconds:"
      }
    ],
    "build": null
  },
  {
    "slug": "rafaela",
    "name": "Rafaela",
    "title": "Roam",
    "role": "support",
    "difficulty": 2,
    "stats": {
      "damage": 2,
      "durability": 3,
      "control": 4
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/rafaela.png",
    "strengths": [
      "İyileştirme ve kalkanla taşıyıcıyı ayakta tutar",
      "Takım savaşında tempo belirler"
    ],
    "weaknesses": [
      "Kendi başına kırılgandır",
      "Pozisyon hatasında çabuk düşer"
    ],
    "emblem": "support",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Divine Resurrection",
        "desc": "At regular intervals, Rafaela can use a special skill to instantly resurrect a fallen allied hero after a brief channeling. The resurrected allied hero will respawn at the base and is granted increased Movement Speed."
      },
      {
        "key": "Skill 1",
        "name": "Light of Retribution",
        "desc": "Rafaela strikes the three nearest enemies With Light of Retribution, dealing them 225–500 (+120% Total Magic Power) Magic Damage, briefly revealing their positions, and slowing them by 40% for 1.5s. Enemies hit by Light of Retribution again within 5 seconds will take 20% extra damage (this effect stacks up to 3 times)."
      },
      {
        "key": "Skill 2",
        "name": "Holy Healing",
        "desc": "Rafaela calls upon Holy Light, restoring 100–125 (+35% Total Magic Power) HP to nearby allied heroes, plus and additional 150–250 (+45% Total Magic Power) HP to herself and the most injured allied hero in range. Also increases Movement Speed of nearby allied heroes by 30% and grants Slow Immunity for 1 seconds.Every 20 point(s) of…"
      },
      {
        "key": "Ult",
        "name": "Holy Baptism",
        "desc": "Rafaela unleashes the true power of Holy Light in the target direction, dealing 460–660 (+120% Total Magic Power) Magic Damage to enemies in a line and stunning them for 1.5 seconds."
      }
    ],
    "build": {
      "spell": "Flicker",
      "emblems": [
        "Custom Support Emblem",
        "Inspire",
        "Wilderness Blessing",
        "Focusing Mark"
      ],
      "items": [
        "Rapid Boots",
        "Enchanted Talisman",
        "Flask of the Oasis",
        "Clock of Destiny",
        "Oracle",
        "Holy Crystal"
      ]
    }
  },
  {
    "slug": "roger",
    "name": "Roger",
    "title": "Orman",
    "role": "fighter",
    "difficulty": 2,
    "stats": {
      "damage": 4,
      "durability": 4,
      "control": 3
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/roger.png",
    "strengths": [
      "Uzun savaşlarda dayanıklılığı yüksektir",
      "Koridor baskısında istikrarlıdır"
    ],
    "weaknesses": [
      "Mesafe kapatmakta zorlanabilir",
      "Kalabalık kontrolle yavaşlar"
    ],
    "emblem": "fighter",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Full Moon Curse",
        "desc": "Roger can freely switch between human and wolf forms.In human form, Roger's Basic Attacks and skills deal additional damage equal to [(+target's 4% Current HP).]In wolf form, Roger's Basic Attack and skills deal additional damage equal to [(+target's 4% Lost HP).]This effect can only deal up to 60 additional damage against Creeps."
      },
      {
        "key": "Skill 1",
        "name": "Skill 1",
        "desc": "Human FormWolf Form"
      },
      {
        "key": "Skill 2",
        "name": "Skill 2",
        "desc": "Human FormWolf Form"
      },
      {
        "key": "Ult",
        "name": "Ultimate",
        "desc": "Human FormWolf Form"
      }
    ],
    "build": {
      "spell": "Retribution",
      "emblems": [
        "Custom Assassin Emblem",
        "Swift",
        "Seasoned Hunter",
        "War Cry"
      ],
      "items": [
        "Tough Boots",
        "Thunder Belt",
        "War Axe",
        "Windtalker",
        "Haas' Claws",
        "Rose Gold Meteor"
      ]
    }
  },
  {
    "slug": "ruby",
    "name": "Ruby",
    "title": "EXP Koridoru",
    "role": "fighter",
    "difficulty": 2,
    "stats": {
      "damage": 4,
      "durability": 4,
      "control": 3
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/ruby.png",
    "strengths": [
      "Uzun savaşlarda dayanıklılığı yüksektir",
      "Koridor baskısında istikrarlıdır"
    ],
    "weaknesses": [
      "Mesafe kapatmakta zorlanabilir",
      "Kalabalık kontrolle yavaşlar"
    ],
    "emblem": "fighter",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Percentage of HP recovered from dealing Skill",
        "desc": "Let's Dance!BuffRuby gains 6%-20% Spell Vamp (based on level) and inherits 125% Spell Vamp Ratio (Basic Attacks cannot trigger Lifesteal).After each skill cast, Ruby can dash to another location, gaining 7.5 (+1.5 × Hero Level) Physical & Magic Defense (scales with level) for 4 seconds. (stacks up to 3 times)."
      },
      {
        "key": "Skill 1",
        "name": "Physical",
        "desc": "Be Good!AOE Slow | Spell Vamp Ratio: 125%Ruby swings her scythe, dealing 90 (+70%–130% Total Physical Attack) Physical Damage to enemies hit. She then unleashes a shockwave In the same direction, dealing 90 (+70%–130% Total Physical Attack) Physical Damage to enemies hit and slowing them by 40% for 1 second."
      },
      {
        "key": "Skill 2",
        "name": "Physical",
        "desc": "Don't Run, Wolf King!CC AOE | Spell Vamp Ratio: 125%Ruby swings her scythe herself twice, each swing dealing 60–185 (+55% Total Physical Attack) Physical Damage to nearby enemies, stunning them for 0.5 seconds, and slowly pulling them toward her."
      },
      {
        "key": "Ult",
        "name": "Physical",
        "desc": "I'm Offended!CC AOE | Spell Vamp Ratio: 125%Ruby sweeps scythe in the target direction, dealing 200–480 (+200% Total Physical Attack) Physical Damage to enemies hit, pulling them toward her, and stunning them for 0.5 seconds."
      }
    ],
    "build": {
      "spell": "Flicker",
      "emblems": [
        "Custom Fighter Emblem",
        "Vitality",
        "Festival of Blood",
        "Brave Smite"
      ],
      "items": [
        "Tough Boots",
        "War Axe",
        "Queen's Wings",
        "Endless Battle",
        "Sea Halberd",
        "Oracle"
      ]
    }
  },
  {
    "slug": "saber",
    "name": "Saber",
    "title": "Sıfırıncı Kesici",
    "role": "assassin",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 2,
      "control": 2
    },
    "gradient": "linear-gradient(150deg,#232a35,#c9961f)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/saber.png",
    "strengths": [
      "Tek hedefi kilitleyip infaz eder",
      "Atılma ile arka hatta sızar",
      "Erken baskın gücü yüksektir"
    ],
    "weaknesses": [
      "Kombo kaçarsa savunmasız kalır",
      "Kalabalık kontrolle durdurulur"
    ],
    "emblem": "assassin",
    "counters": [
      "Angela",
      "Estes"
    ],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Enemy's Weakness",
        "desc": "Vuruşlar hedef zırhını azaltarak takip hasarını artırır."
      },
      {
        "key": "Skill 1",
        "name": "Flying Sword",
        "desc": "Kılıçlar fırlatır ve yakın rakiplere hasar verir."
      },
      {
        "key": "Skill 2",
        "name": "Charge",
        "desc": "İleri atılır; bekleme süresi uygun vuruşlarla kısalabilir."
      },
      {
        "key": "Ult",
        "name": "Triple Sweep",
        "desc": "Hedefi kilitler, havaya kaldırır ve indirirken büyük hasar verir."
      }
    ],
    "build": {
      "spell": "Inspire",
      "emblems": [
        "Custom Assassin Emblem",
        "Thrill",
        "Bargain Hunter",
        "Weakness Finder"
      ],
      "items": [
        "Magic Shoes",
        "Hunter Strike",
        "Sky Piercer",
        "Endless Battle",
        "Blade of Despair",
        "Sea Halberd"
      ]
    }
  },
  {
    "slug": "selena",
    "name": "Selena",
    "title": "mid lane, roam",
    "role": "assassin",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 2,
      "control": 2
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/selena.png",
    "strengths": [
      "Tek hedefi hızlı avlar",
      "Rotasyon ve baskın gücü yüksektir"
    ],
    "weaknesses": [
      "Önden başlatılırsa fokuslanır",
      "Kalabalık kontrolle durdurulur"
    ],
    "emblem": "assassin",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Symbiosis",
        "desc": "Selena can switch freely between her two forms. Elven Form: Selena applies \"Abyssal Mark\" with her skills. The mark can stack up to 2 times. When \"Abyssal Trap\" hits an enemy, it immediately adds an \"Abyssal Mark\". Abyssal Form: All damage will consume 1 stack of \"Abyssal Mark\" to deal 225 (+15 × Hero Level) (+40% Total Magic Power)…"
      },
      {
        "key": "Skill 1",
        "name": "Skill 1",
        "desc": "Elven FormAbyssal Form"
      },
      {
        "key": "Skill 2",
        "name": "Skill 2",
        "desc": "Elven FormAbyssal Form"
      },
      {
        "key": "Ult",
        "name": "Ultimate",
        "desc": "Elven FormAbyssal Form"
      }
    ],
    "build": {
      "spell": "",
      "emblems": [
        "Custom Mage Emblem",
        "Inspire",
        "Weapon Master",
        "Impure Rage"
      ],
      "items": [
        "Arcane Boots",
        "Enchanted Talisman",
        "Lightning Truncheon",
        "Wishing Lantern",
        "Glowing Wand",
        "Divine Glaive"
      ]
    }
  },
  {
    "slug": "silvanna",
    "name": "Silvanna",
    "title": "EXP Koridoru",
    "role": "fighter",
    "difficulty": 2,
    "stats": {
      "damage": 4,
      "durability": 4,
      "control": 3
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/silvanna.png",
    "strengths": [
      "Uzun savaşlarda dayanıklılığı yüksektir",
      "Koridor baskısında istikrarlıdır"
    ],
    "weaknesses": [
      "Mesafe kapatmakta zorlanabilir",
      "Kalabalık kontrolle yavaşlar"
    ],
    "emblem": "fighter",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Deduction of Physical",
        "desc": "Knightess' ResolveBuff DebuffSilvanna's Basic Attacks deal 25 (+45% Total Physical Attack) (+75% Total Magic Power) Magic Damage.Silvanna's attacks apply a mark on enemy heroes for 5 seconds on hit, each mark reducing their Physical & Magic Defense by 3–6 (up to 5 stacks).Silvanna deals 30% extra damage to enemy heroes with the max…"
      },
      {
        "key": "Skill 1",
        "name": "Cometic Lance",
        "desc": "Silvanna dashes forward. Upon reaching the max range or hitting a non-minion enemy, she swings her lance, dealing 250 (+100% Total Magic Power) Magic Damage to nearby enemies and stunning them for 1 second."
      },
      {
        "key": "Skill 2",
        "name": "Spiral Strangling",
        "desc": "Silvanna thrusts her lance in the target direction and spins it 6 times while gaining a 350 (+150% Total Magic Power) shield. Each spin deals 165 (+45% Total Magic Power) Magic Damage and slightly pulls targets toward the center. Silvanna spins 1 additional time for every 50% of extra Attack Speed she possesses.The skill deals only…"
      },
      {
        "key": "Ult",
        "name": "Imperial Justice",
        "desc": "Silvanna leaps to the target location and creates a Circle of Light upon landing, dealing 350 (+110% Total Magic Power) Magic Damage to enemies in the area, slowing them by 40% for 1.5 seconds, and restraining the closest enemy hero to the area for 3.5 seconds. (This skill cannot be interrupted)Silvanna gains 100% [extra] Attack Speed…"
      }
    ],
    "build": {
      "spell": "Petrify",
      "emblems": [
        "Custom Mage Emblem",
        "Rupture",
        "Weapon Master",
        "Lethal Ignition"
      ],
      "items": [
        "Arcane Boots",
        "Genius Wand",
        "Feather of Heaven",
        "Concentrated Energy",
        "Holy Crystal",
        "Winter Crown"
      ]
    }
  },
  {
    "slug": "sora",
    "name": "Sora",
    "title": "EXP Koridoru",
    "role": "fighter",
    "difficulty": 2,
    "stats": {
      "damage": 4,
      "durability": 4,
      "control": 3
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/sora.png",
    "strengths": [
      "Uzun savaşlarda dayanıklılığı yüksektir",
      "Koridor baskısında istikrarlıdır"
    ],
    "weaknesses": [
      "Mesafe kapatmakta zorlanabilir",
      "Kalabalık kontrolle yavaşlar"
    ],
    "emblem": "fighter",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Mystic Surge",
        "desc": "Sora ascends to Thunder or Torrent via Ultimate. Dealing damage to heroes grants Cloudstep stacks (5 = True Art unlock). Thunder Form: Converts 30% Max HP into Physical Attack at 10% ratio, adopting an assassin style. Torrent Form: Converts each point of Physical Attack into 10 Max HP, adopting a tank style."
      },
      {
        "key": "Skill 1",
        "name": "Sundering Strike",
        "desc": "Default: Strikes twice (140-220 + 50% PA), lunges forward (240-440 + 5% HP). Can dash after. Thunder (Thunderflash): Strikes four times (140-220 + 50% PA), lunges forward (240-440 + 5% HP). Free movement during. Torrent (Overwhelm): Strikes twice with 40% slow (140-220 + 50% PA), lunges with 0.5s stun (240-440 + 5% HP)."
      },
      {
        "key": "Skill 2",
        "name": "Windstride",
        "desc": "Default: Leaps forward (140-200 + 55% PA), slams ground with 40% slow 0.5s (140-200 + 8% HP). CD reduced 2s on hit. Thunder (Thunder Rush): Leaps forward (140-200 + 55% PA), summons storm with 50% slow 0.5s (140-200 + 8% HP). Recastable within 4s on hit. Torrent (Skyfall): Leaps with knockback (140-200 + 55% PA), smashes ground with…"
      },
      {
        "key": "Ult",
        "name": "Shifting Skies",
        "desc": "Transformation DamageThunder Ascent: Becomes untargetable briefly, summons 3 lightning strikes (140-200 + 50% PA each). 10s duration. Torrent Ascent: Pulls nearby enemies after delay, deals damage (250-450 + 8% HP). 10s duration. Thunder True Art (Heaven's Wrath): Leaps and strikes area 15 times (60-100 + 40% PA per hit). Free…"
      }
    ],
    "build": {
      "spell": "Ice Retribution",
      "emblems": [
        "Custom Assassin Emblem",
        "Firmness",
        "Master Assassin",
        "Brave Smite"
      ],
      "items": [
        "Rapid Boots",
        "War Axe",
        "Antique Cuirass",
        "Dominance Ice",
        "Oracle",
        "Guardian Helmet"
      ]
    }
  },
  {
    "slug": "sun",
    "name": "Sun",
    "title": "exp lane, jungle",
    "role": "fighter",
    "difficulty": 2,
    "stats": {
      "damage": 4,
      "durability": 4,
      "control": 3
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/sun.png",
    "strengths": [
      "Uzun savaşlarda dayanıklılığı yüksektir",
      "Koridor baskısında istikrarlıdır"
    ],
    "weaknesses": [
      "Mesafe kapatmakta zorlanabilir",
      "Kalabalık kontrolle yavaşlar"
    ],
    "emblem": "fighter",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Simian God",
        "desc": "Debuff HealEnemies hit by Sun and his Doppelgangers will have their Physical Defense reduced by 4% (stacks up to 10 times). Sun recovers HP equal to 50% of the Doppelganger's Physical Attack each time a Doppelganger deals damage."
      },
      {
        "key": "Skill 1",
        "name": "Endless Variety",
        "desc": "Attack Effects: 40%/43%/46%/49%/52%/55%Sun hurls his Golden Staff in the target direction, dealing 200–400 (+40% Total Physical Attack) Physical Damage to enemies in its path. Upon hitting an enemy hero or Creep, or reaching the maximum range, the Golden Staff morphs into a Doppelganger that lasts 5 seconds and inherits 40%–55% of…"
      },
      {
        "key": "Skill 2",
        "name": "Swift Exchange",
        "desc": "Attack Effects: 40%/43%/46%/49%/52%/55%Sun hurls his Golden Staff in the target direction, dealing 200–400 (+40% Total Physical Attack) Physical Damage to enemies in its path.He conjures a Doppelganger at his location that lasts 5 seconds and inherits 40%–55% of his attributes (and a portion of Attack Effects), conceals himself, and…"
      },
      {
        "key": "Ult",
        "name": "Ultimate",
        "desc": "Clone TechniquesSummonNo one can tell what's false and what's real.Sun summons a Doppelganger that lasts 12 seconds and inherits 70%&nash;100% of his attributes and a portion [100%] of his Attack Effects. The Doppelganger takes increased damage."
      }
    ],
    "build": {
      "spell": "Petrify",
      "emblems": [
        "Custom Common Emblem",
        "Swift",
        "Master Assassin",
        "War Cry"
      ],
      "items": [
        "Windtalker",
        "Rapid Boots",
        "Corrosion Scythe",
        "Haas' Claws",
        "Demon Hunter Sword",
        "Sea Halberd"
      ]
    }
  },
  {
    "slug": "suyou",
    "name": "Suyou",
    "title": "Orman",
    "role": "assassin",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 2,
      "control": 2
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/suyou.png",
    "strengths": [
      "Tek hedefi hızlı avlar",
      "Rotasyon ve baskın gücü yüksektir"
    ],
    "weaknesses": [
      "Önden başlatılırsa fokuslanır",
      "Kalabalık kontrolle durdurulur"
    ],
    "emblem": "assassin",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Transient Immortal",
        "desc": "Tap-casting any skill will put Suyou in his Mortal form, grant him 40 Movement Speed and decreasing the interval between Basic Attacks. Hold-casting any skill will put Suyou in his Immortal form, increasing the damage of Basic Attacks to 125% and granting him 20% Physical Damage Reduction. In this form, for every 20 extra Physical…"
      },
      {
        "key": "Skill 1",
        "name": "Blade Surge",
        "desc": "Tap: Suyou throws his weapon in the target direction, dealing 250–330 (+100% Extra Physical Attack) Physical Damage to enemies in its path. Suyou then blinks to the weapon's location, catches it, and performs a slash in the opposite direction, dealing 375–495 (+150% Extra Physical Attack) Physical Damage. Hold: Suyou channels the…"
      },
      {
        "key": "Skill 2",
        "name": "Soul Sever",
        "desc": "Tap: Suyou performs a sweeping attack with his weapon, dealing [300–492 (+200% Extra Physical Attack) (+target's 20% Lost HP) Physical Damage] to enemies in a fan-shaped area. Hold: Suyou channels the Immortal's power to perform 3 cleaves in a fan-shaped area. The first two strikes deal 250–410 (+80% Extra Physical Attack) Physical…"
      }
    ],
    "build": {
      "spell": "Bloody Retribution",
      "emblems": [
        "Custom Marksman Emblem",
        "Thrill",
        "Seasoned Hunter",
        "Lethal Ignition"
      ],
      "items": [
        "Magic Shoes",
        "Hunter Strike",
        "War Axe",
        "Malefic Roar",
        "Brute Force Breastplate",
        "Blade of Despair"
      ]
    }
  },
  {
    "slug": "terizla",
    "name": "Terizla",
    "title": "EXP Koridoru",
    "role": "fighter",
    "difficulty": 2,
    "stats": {
      "damage": 4,
      "durability": 4,
      "control": 3
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/terizla.png",
    "strengths": [
      "Uzun savaşlarda dayanıklılığı yüksektir",
      "Koridor baskısında istikrarlıdır"
    ],
    "weaknesses": [
      "Mesafe kapatmakta zorlanabilir",
      "Kalabalık kontrolle yavaşlar"
    ],
    "emblem": "fighter",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Body of Smith",
        "desc": "Terizla gains 1% Damage Reduction for every 2.5% HP lost (up to 20% + Hero Level). He cannot gain Attack Speed and will convert every 1% attack speed he's supposed to recieve into 1 Physical Attack."
      },
      {
        "key": "Skill 1",
        "name": "Revenge Strike",
        "desc": "Terizla cracks the ground with his hammer and the fissure will spread out, dealing 300–450 (+80% Extra Physical Attack) Physical Damage. After the fissure hits the first target, it will drill into the target and slow them by 30%. At the same time, Terizla's Movement Speed will be increased by 25% for 3 seconds. The fissure on target…"
      },
      {
        "key": "Skill 2",
        "name": "Execution Strike",
        "desc": "Terizla waves his hammer in a fan-shaped area ahead. This skill can be cast up to 3 times. The first two attacks deal 135–310 (+160–185% Total Physical Attack) Physical Damage each, while the third deals 225–450 (+220–320% Total Physical Attack) Physical Damage. Enemies hit will also be slowed by 15% for 1.5 seconds (the slow effect…"
      },
      {
        "key": "Ult",
        "name": "Penalty Zone",
        "desc": "Terizla jumps to the designated area to smash down, causing 300–500 (+100% Total Physical Attack) Physical Damage[, knocking enemy heroes up for approximately 0.7 seconds] and slowing [them] by 45%-50%. Meanwhile, he summons Scaffold, which will reach out a hook to the [enemy heroes] and pull the target for [3] times, causing 150–250…"
      }
    ],
    "build": {
      "spell": "Vengeance",
      "emblems": [
        "Custom Fighter Emblem",
        "Brave Smite",
        "Festival of Blood",
        "Agility"
      ],
      "items": [
        "Tough Boots",
        "War Axe",
        "Queen's Wings",
        "Oracle",
        "Dominance Ice",
        "Guardian Helmet"
      ]
    }
  },
  {
    "slug": "thamuz",
    "name": "Thamuz",
    "title": "EXP Koridoru",
    "role": "fighter",
    "difficulty": 2,
    "stats": {
      "damage": 4,
      "durability": 4,
      "control": 3
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/thamuz.png",
    "strengths": [
      "Uzun savaşlarda dayanıklılığı yüksektir",
      "Koridor baskısında istikrarlıdır"
    ],
    "weaknesses": [
      "Mesafe kapatmakta zorlanabilir",
      "Kalabalık kontrolle yavaşlar"
    ],
    "emblem": "fighter",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Grand Lord Lava",
        "desc": "DebuffThamuz's Basic Attacks have a 10%-60% chance (based on Lava's Rage) to conjure Lava Energy beneath the target that erupts after a brief delay, dealing 55 (+8 × Hero Level) (+60% Total Physical Attack) True Damage. Basic Attacks that don't trigger Lava Energy will increase Thamuz's Lava Rage. When without Scythes, Thamuz gains…"
      },
      {
        "key": "Skill 1",
        "name": "Molten Scythes",
        "desc": "Thamuz tosses Scythes in the target direction. After travelling for a certain distance or hitting the first enemy hero, they deal 120–270 (+60% Total Physical Attack) Physical Damage. The Scythes will then slow nearby enemies by 30% and deal 45–80 (+20% Extra Physical Attack) Physical Damage every 0.5 seconds. After leaving Thamuz for…"
      },
      {
        "key": "Skill 2",
        "name": "Chasm Trample",
        "desc": "Thamuz jumps to a designated area to deal 230–355 (+60% Extra Physical Attack) Physical Damage and slow the enemy units by 25% for 2 seconds upon landing. If the scythes are still travelling, they will return to Thamuz and Molten Scythes will reset its CD instantly."
      },
      {
        "key": "Ult",
        "name": "Cauterant Inferno",
        "desc": "Thamuz spouts the lava stored in his body, dealing 300–480 (+80% Total Physical Attack) Physical Damage to nearby enemies and creating a Cauterant Inferno around him. The Cauterant Inferno lasts 9 seconds and deals 30–60 (+10% Extra Physical Attack) Physical Damage every 0.5 seconds to enemies in the area. Meanwhile, Thamuz gains 600…"
      }
    ],
    "build": {
      "spell": "Vengeance",
      "emblems": [
        "Custom Support Emblem",
        "Thrill",
        "Festival of Blood",
        "Temporal Reign"
      ],
      "items": [
        "Tough Boots",
        "Corrosion Scythe",
        "Demon Hunter Sword",
        "Oracle",
        "Golden Staff",
        "Guardian Helmet"
      ]
    }
  },
  {
    "slug": "tigreal",
    "name": "Tigreal",
    "title": "Şafak Muhafızı",
    "role": "tank",
    "difficulty": 1,
    "stats": {
      "damage": 2,
      "durability": 5,
      "control": 5
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#f0a13a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/tigreal.png",
    "strengths": [
      "Ult ile takım savaşını başlatır",
      "Ön safta çok dayanıklıdır",
      "Rakip taşıycıları bozar"
    ],
    "weaknesses": [
      "Kombo kaçarsa etkisi düşer",
      "Hasarı düşüktür"
    ],
    "emblem": "tank",
    "counters": [
      "Eudora",
      "Layla",
      "Miya"
    ],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Blessing of War",
        "desc": "Periyodik olarak kalkan kazanır."
      },
      {
        "key": "Skill 1",
        "name": "Sacred Hammer",
        "desc": "Çevresine vurarak hasar ve yavaşlatma uygular."
      },
      {
        "key": "Skill 2",
        "name": "Sacred Attack",
        "desc": "İleri atılır ve hedefleri geri savurur."
      },
      {
        "key": "Ult",
        "name": "Implosion",
        "desc": "Yakındaki rakipleri merkezde toplar; takım savaşı başlatır."
      }
    ],
    "build": {
      "spell": "Flicker",
      "emblems": [
        "Custom Common Emblem",
        "Vitality",
        "Wilderness Blessing",
        "Concussive Blast"
      ],
      "items": [
        "Rapid Boots",
        "Fleeting Time",
        "Dominance Ice",
        "Guardian Helmet",
        "Oracle",
        "Immortality"
      ]
    }
  },
  {
    "slug": "uranus",
    "name": "Uranus",
    "title": "EXP Koridoru",
    "role": "tank",
    "difficulty": 2,
    "stats": {
      "damage": 2,
      "durability": 5,
      "control": 5
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/uranus.png",
    "strengths": [
      "Ön safta takımı korur",
      "Savaş başlatan kalabalık kontrolü vardır"
    ],
    "weaknesses": [
      "Hasarı düşüktür",
      "Kombo kaçarsa etkisi düşer"
    ],
    "emblem": "tank",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Radiance",
        "desc": "Uranus absorbs the energy generated by incoming attacks to strengthen himself, regenerating a certain amount of HP every 0.8s. Each stack lasts 10s. When at max stacks (20), Uranus regenerates 48-224 HP (scales with level)."
      },
      {
        "key": "Skill 1",
        "name": "Ionic Edge",
        "desc": "Uranus releases two energy blades that orbit around him, dealing 155–255 (+30% Total Magic Power) Magic Damage to enemy targets and slowing them by 30% for 2s. Each time this skill deals damage to a target, they will be marked with stack for 6s (max of 1 stack per target per cast). Each stack increases the damage of this skill by 40%…"
      },
      {
        "key": "Skill 2",
        "name": "Transcendent Ward",
        "desc": "Uranus charges to the target location, dealing 80–200 (+20% Total Magic Power) Magic Damage to enemies along the way, and 160–400 (+80% Total Magic Power) Magic Damage to enemies at the target location and slowing them by 25%. Uranus also generates a 300–750 (+200% Total Magic Power) shield for 4s. The shield explodes at the end of…"
      },
      {
        "key": "Ult",
        "name": "Consecration",
        "desc": "Uranus unleashes the energy stored within his body, removing slow effects on himself, recovering 200-400 HP, and gaining 60% Movement Speed for 8s (decays over time). Uranus directly gains 5-15 stacks of Radiance, increasing shields received and HP Regen by 20% for 8s."
      }
    ],
    "build": {
      "spell": "Flicker",
      "emblems": [
        "Custom Common Emblem",
        "Agility",
        "Tenacity",
        "Brave Smite"
      ],
      "items": [
        "Tough Boots",
        "Oracle",
        "Chastise Pauldron",
        "Radiant Armor",
        "Antique Cuirass",
        "Guardian Helmet"
      ]
    }
  },
  {
    "slug": "vale",
    "name": "Vale",
    "title": "Orta Koridor",
    "role": "mage",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 1,
      "control": 4
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/vale.png",
    "strengths": [
      "Alan hasarı ve dürtme gücü yüksektir",
      "Kalabalık kontrolüyle savaş başlatır"
    ],
    "weaknesses": [
      "Hareketsiz kalırsa hedef olur",
      "Mesafe kaybedince etkisi düşer"
    ],
    "emblem": "mage",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Windtalk",
        "desc": "Vale gains 1 stack of Windtalk each time he gets a kill or an assist that increases his Movement Speed by 8. This effect can stack up to 10 times."
      },
      {
        "key": "Skill 1",
        "name": "Wind Blade",
        "desc": "Spell Vamp Ratio: 50%Vale unleashes two wind blades toward the left and right of a target area. each dealing 250–450 (+80% Total Magic Power) Magic Damage."
      },
      {
        "key": "Skill 2",
        "name": "Windblow",
        "desc": "Spell Vamp Ratio: 50%Vale sends a whirlwind in the target direction, dealing 300–400 (+80% Total Magic Power) Magic Damage to enemies hit and knocking them airborne for 1 second (each enemy can only be knocked airborne 1 time). When the whirlwind reaches its destination, t will remain for 1.6 seconds while continuously dealing a total…"
      },
      {
        "key": "Ult",
        "name": "Windstorm",
        "desc": "Spell Vamp Ratio: 50%Vale summons a windstorm at the target location, dealing a total of [150–300 (+30% Total Magic Power)] Magic Damage to enemies in the area and slowing them by 20% while continuously pulling them into its center. After 1.6 seconds, the windstorm will explode, dealing 1000–1400 (+200% Total Magic Power) Magic…"
      }
    ],
    "build": {
      "spell": "Flameshot",
      "emblems": [
        "Custom Mage Emblem",
        "Agility",
        "Weapon Master",
        "Lethal Ignition"
      ],
      "items": [
        "Arcane Boots",
        "Genius Wand",
        "Lightning Truncheon",
        "Blood Wings",
        "Divine Glaive",
        "Holy Crystal"
      ]
    }
  },
  {
    "slug": "valentina",
    "name": "Valentina",
    "title": "Orta Koridor",
    "role": "mage",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 1,
      "control": 4
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/valentina.png",
    "strengths": [
      "Alan hasarı ve dürtme gücü yüksektir",
      "Kalabalık kontrolüyle savaş başlatır"
    ],
    "weaknesses": [
      "Hareketsiz kalırsa hedef olur",
      "Mesafe kaybedince etkisi düşer"
    ],
    "emblem": "mage",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Primal Force",
        "desc": "Valentina gains 8–50 extra EXP each time she deals damage to an enemy hero. Cooldown: 2 seconds.If the enemy hero's level isn't higher than Valentina's, 30% of the damage dealt is converted into her HP. The EXP scales with Valentina's level."
      },
      {
        "key": "Skill 1",
        "name": "Shadow Strike",
        "desc": "Valentina casts Shadow Strike in the target direction, dealing 340–665 (+185% Total Magic Power) Magic Damage to enemies hit and slowing them by 40% for 1 second.Enemy heroes hit by Shadow Strike are marked with a Shadow Sigil for 4 seconds and will be terrified for 1s when hit by Shadow Strike again within the duration (a unit can…"
      },
      {
        "key": "Skill 2",
        "name": "Arcane Shade",
        "desc": "Valentina dashes in the target direction, firing 3 Shadow Bolts at nearby enemies that deal 125–225 (+30% Total Magic Power) Magic Damage each. Valentina can cast this skill again within 6s (costs Mana). The cooldown of Shadow Strike is reduced by 1 second each time a Shadow Bolt hits an enemy."
      },
      {
        "key": "Ult",
        "name": "I Am YouMorph",
        "desc": "Valentina slows the target enemy hero by 70% for 0.5 seconds and gains the ability to cast their Ultimate. Casting the enemy's Ultimate turns Valentina into the enemy hero's form and allows her to inherit their Basic Attack type for up to 12 seconds. Her regular skills remain unchanged, unless the enemy's Ultimate has a Morph…"
      }
    ],
    "build": {
      "spell": "Flicker",
      "emblems": [
        "Custom Common Emblem",
        "Inspire",
        "Wilderness Blessing",
        "Brave Smite"
      ],
      "items": [
        "Tough Boots",
        "Queen's Wings",
        "Oracle",
        "Brute Force Breastplate",
        "Antique Cuirass",
        "Athena's Shield"
      ]
    }
  },
  {
    "slug": "valir",
    "name": "Valir",
    "title": "Orta Koridor",
    "role": "mage",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 1,
      "control": 4
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/valir.png",
    "strengths": [
      "Alan hasarı ve dürtme gücü yüksektir",
      "Kalabalık kontrolüyle savaş başlatır"
    ],
    "weaknesses": [
      "Hareketsiz kalırsa hedef olur",
      "Mesafe kaybedince etkisi düşer"
    ],
    "emblem": "mage",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Ashing",
        "desc": "Valir's skills apply a stack of Ablaze to enemies hit, dealing them Magic Damage equal to 0.6% of their Max HP per second for 4s. At 3 stacks, the fire detonates, dealing Magic Damage euqal to 6% of the target's Max HP to the enemy and stunning them for 1s (the same target can only be stunned by Valir's skills once every 7s.)"
      },
      {
        "key": "Skill 1",
        "name": "Skill 1",
        "desc": "File:Burst Fireball - Vengeance Flame.png"
      },
      {
        "key": "Skill 2",
        "name": "Skill 2",
        "desc": "File:Searing Torrent - Vengeance Flame.png"
      },
      {
        "key": "Ult",
        "name": "Ultimate",
        "desc": "File:Vengeance Flame Buff.png Vengeance FlameRemove CC BuffValir removes all debuffs on himself and conjures 4 Vengeance Flames that last 9s. Each of his subsequent skillls consumes 1 Vengeance Flam to deal 30% extra base damage. The effects of both Burst Fireball and Searing Torrent can be enhanced. Meanwhile, Valir gains 40% extra…"
      }
    ],
    "build": {
      "spell": "Flameshot",
      "emblems": [
        "Custom Common Emblem",
        "Inspire",
        "Bargain Hunter",
        "Weakness Finder"
      ],
      "items": [
        "Magic Shoes",
        "Enchanted Talisman",
        "Ice Queen Wand",
        "Thunder Belt",
        "Wishing Lantern",
        "Brute Force Breastplate"
      ]
    }
  },
  {
    "slug": "vexana",
    "name": "Vexana",
    "title": "Orta Koridor",
    "role": "mage",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 1,
      "control": 4
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/vexana.png",
    "strengths": [
      "Alan hasarı ve dürtme gücü yüksektir",
      "Kalabalık kontrolüyle savaş başlatır"
    ],
    "weaknesses": [
      "Hareketsiz kalırsa hedef olur",
      "Mesafe kaybedince etkisi düşer"
    ],
    "emblem": "mage",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Nether TouchDamageVexana and the Eternal",
        "desc": "Guard inflict Nether Curse on enemies hit. The Curse lasts 5 seconds and will cause the affected enemy to explode upon death, dealing [108 (+38 × Hero Level) (+60% Total Magic Power) Magic Damage] to nearby enemies. Icon variants Hero"
      },
      {
        "key": "Skill 1",
        "name": "Deathly Grasp",
        "desc": "Spell Vamp Ratio: 50%Vexana unleashes a Deathly Grasp in the target direction, dealing 200–300 (+60% Total Magic Power) Magic Damage to enemies in its path. The projectile stops upon hitting an enemy hero, terrifying them and knocking them back, then it explodes, dealing 200–300 (+60% Total Magic Power) Magic Damage to nearby enemies…"
      },
      {
        "key": "Skill 2",
        "name": "Cursed Blast",
        "desc": "Spell Vamp Ratio: 50%Vexana marks the target area with the power of the undead, striking it after 0.8 seconds delay and dealing 580–850 (+160% Total Magic Power) Magic Damage to enemies hit."
      },
      {
        "key": "Ult",
        "name": "Eternal GuardSummon",
        "desc": "Spell Vamp Ratio: 50%Vexana summons an Eternal Guard at the target location, dealing 500–700 (+60% Total Magic Power) Magic Damage to enemies hit and knocking them airborne for 0.8 seconds. The Eternal Guard then joins Vexana in battle for 15 seconds. Each of Eternal Guard's attacks deals [225–275 (+40% Total Magic Power) (+enemy's 5%…"
      }
    ],
    "build": {
      "spell": "Flicker",
      "emblems": [
        "Custom Mage Emblem",
        "Impure Rage",
        "Wilderness Blessing",
        "Inspire"
      ],
      "items": [
        "Tough Boots",
        "Glowing Wand",
        "Blood Wings",
        "Lightning Truncheon",
        "Divine Glaive",
        "Holy Crystal"
      ]
    }
  },
  {
    "slug": "wanwan",
    "name": "Wanwan",
    "title": "Altın Koridoru",
    "role": "marksman",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 2,
      "control": 2
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/wanwan.png",
    "strengths": [
      "Arka hattan sürekli hasar verir",
      "Oyun sonunda takım savaşlarını taşır"
    ],
    "weaknesses": [
      "Yakın baskıya karşı kırılgandır",
      "Konum hatasında çabuk düşer"
    ],
    "emblem": "marksman",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Tiger Pace",
        "desc": "Attack Effects: 110%Enemy heroes hit by Wanwan's attacks will have their weakness[es] exposed and position revealed for 5 seconds. When hitting an enemy's weakness, Wanwan deals 67 (+3 × Hero Level) Extra True Damage and increases their damage taken from her subsequent attacks by 10% for 5 seconds.Wanwan can dash a short distance…"
      },
      {
        "key": "Skill 1",
        "name": "Skill 1",
        "desc": "Swallow's PathAOE CCWanwan throws a Fire Swallow in the target direction, triggering Tiger Pace while dealing 120 (+40% Total Physical Attack) Physical Damage to enemies in its path. The Fire Swallow then turns into 3 rotating Swallow Daggers. After a short delay, these Swallow Daggers will fly back to Wanwan one after another,…"
      },
      {
        "key": "Skill 2",
        "name": "Needles in Flowers",
        "desc": "Remove CC AOEWanwan removes all control effects on herself and triggers Tiger Pace. Meanwhile, she shoots Deadly Needles in all directions, dealing 150 (+60% Total Physical Attack) Physical Damage to enemies hit."
      },
      {
        "key": "Ult",
        "name": "Crossbow of Tang",
        "desc": "Attack Effects: 35%Wanwan leaps into the air and fires arrows at the target enemy hero for 2.5 seconds in rapid succession, dealing 60 (+35% Total Physical Attack) Physical Damage per arrow. If the target is killed during this attack, Wanwan will switch to another enemy hero in her attack range, gain 30% Attack Speed, and extend the…"
      }
    ],
    "build": {
      "spell": "Inspire",
      "emblems": [
        "Custom Marksman Emblem",
        "Weakness Finder",
        "Bargain Hunter",
        "Swift"
      ],
      "items": [
        "Corrosion Scythe",
        "Windtalker",
        "Haas' Claws",
        "Berserker's Fury",
        "Sea Halberd",
        "Rose Gold Meteor"
      ]
    }
  },
  {
    "slug": "x-borg",
    "name": "X.Borg",
    "title": "EXP Koridoru",
    "role": "fighter",
    "difficulty": 2,
    "stats": {
      "damage": 4,
      "durability": 4,
      "control": 3
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/xborg.png",
    "strengths": [
      "Uzun savaşlarda dayanıklılığı yüksektir",
      "Koridor baskısında istikrarlıdır"
    ],
    "weaknesses": [
      "Mesafe kapatmakta zorlanabilir",
      "Kalabalık kontrolle yavaşlar"
    ],
    "emblem": "fighter",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Firaga Armor",
        "desc": "X.Borg's [HP inherits (+20% Extra HP), and his Firaga Armor inherits (+120% Extra HP)] and absorbs all incoming damage when it's active. When the Armor is destroyed, X.Borg will disengage from it and roll in the direction of the Joystick (he is immune to damage [and control effects] in this process). The Armor's energy will gradually…"
      },
      {
        "key": "Skill 1",
        "name": "Fire Missiles",
        "desc": "X.Borg sprays fire, dealing 25–100 (+60% Total Physical Attack) (+40% Total Magic Power) Physical Damage 7 times over 2 seconds to enemies in range (75%–100% damage to Minions).Armorless state: The attack area becomes narrower but longer, while the damage is reduced to 60%."
      },
      {
        "key": "Skill 2",
        "name": "Fire Stake",
        "desc": "X.Borg shoots 5 Fire Stakes at the edge of the fan-shaped indicator and retrieves them after 1.7 seconds, each dealing 50–100 (+20% Total Physical Attack) Physical Damage and pulling the enemies in the path toward him. Firaga Supplies in the path will also be retrieved if touched by Fire Stakes.Armorless State: X.Borg adjusts Fire…"
      },
      {
        "key": "Ult",
        "name": "Last Insanity",
        "desc": "My hometown was once a beautiful place.X.Borg charges forward in the target direction while rotating and spraying fire, dealing 90–110 (+130% Extra Physical Attack) (+90% Total Magic Power) Physical Damage 12 times and slowing enemies by 25%. He stops upon running into an enemy hero and will slow them by an additional 40%. After 3…"
      }
    ],
    "build": null
  },
  {
    "slug": "xavier",
    "name": "Xavier",
    "title": "Orta Koridor",
    "role": "mage",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 1,
      "control": 4
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/xavier.png",
    "strengths": [
      "Alan hasarı ve dürtme gücü yüksektir",
      "Kalabalık kontrolüyle savaş başlatır"
    ],
    "weaknesses": [
      "Hareketsiz kalırsa hedef olur",
      "Mesafe kaybedince etkisi düşer"
    ],
    "emblem": "mage",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Transcendence",
        "desc": "Xavier enhances his subsequent skills each time his skill hits an enemy hero. Stage I: Increases Movement Speed by 50% when subsequent skills hit, decaying over 1.2 seconds. Stage II: Width of subsequent skills will be greatly increased. Stage III: Skill Cooldown reduced by 4 seconds (36 seconds for the Ultimate). At Stage III, Xavier…"
      },
      {
        "key": "Skill 1",
        "name": "Infinite Extension",
        "desc": "Xavier fires a Mystic Bullet that deals 480–650 (+100% Total Magic Power) Magic Damage to enemies it passes through. The Bullet's flying distance increases each time it hits an enemy or the Mystic Barrier (up to 5 times)."
      },
      {
        "key": "Skill 2",
        "name": "Mystic Field",
        "desc": "Xavier conjures a Mystic Barrier that lasts 5 seconds. Enemies that come into contact with the Barrier will take 220–340 and be slowed by 50%, while allies will gain extra Movement Speed that decays over 1.2 seconds. When hit by Xavier's other skills, the Barrier expands into a forbidden field for 3 seconds, dealing 220–340 (+65%…"
      },
      {
        "key": "Ult",
        "name": "Dawning Light",
        "desc": "Xavier unleashes a beam of Mystic magic that deals 600–1100 (+180% Total Magic Power) Magic Damage to all enemies along its path. Once cast, he also directly enters the Transcendence state and resets the state's duration. Icon variants"
      }
    ],
    "build": {
      "spell": "Flameshot",
      "emblems": [
        "Custom Mage Emblem",
        "Rupture",
        "Bargain Hunter",
        "Lethal Ignition"
      ],
      "items": [
        "Arcane Boots",
        "Glowing Wand",
        "Lightning Truncheon",
        "Wishing Lantern",
        "Holy Crystal",
        "Divine Glaive"
      ]
    }
  },
  {
    "slug": "yi-sun-shin",
    "name": "Yi Sun-shin",
    "title": "Orman",
    "role": "assassin",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 2,
      "control": 2
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/yi_sun-shin.png",
    "strengths": [
      "Tek hedefi hızlı avlar",
      "Rotasyon ve baskın gücü yüksektir"
    ],
    "weaknesses": [
      "Önden başlatılırsa fokuslanır",
      "Kalabalık kontrolle durdurulur"
    ],
    "emblem": "assassin",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Heavenly Vow",
        "desc": "Yi Sun-shin attacks with his longbow and glaive according to his distance from the target. Weapon Mastery: After each weapon switch, the next two Basic Attacks will gain extra Attack Speed, dealing 70% and 55% Crit Damage respectively, and gain 15% Movement Speed for 1 second. Notes The attack range of Glaive is 1.9 unit. The…"
      },
      {
        "key": "Skill 1",
        "name": "Traceless",
        "desc": "Yi Sun-shin dashes forward and slashes with his glaive, dealing 150–300 (+40% Total Physical Attack) Physical Damage and becoming immune to control effects for 1 second. Each Weapon Mastery triggered reduces the cooldown of Traceless by 1 second."
      },
      {
        "key": "Skill 2",
        "name": "Blood Floods",
        "desc": "Tap: Yi Sun-shin slashes swiftly with his glaive, dealing 240–340 (+80% Total Physical Attack) Physical Damage. Hold: Yi Sun-shin shoots a powerful arrow, dealing 240–340 (+80% Total Physical Attack) Physical Damage to the target. The arrow's damage scales with the hold time, up to 200%. Yi Sun-shin gains Weapon Mastery immediately…"
      },
      {
        "key": "Ult",
        "name": "Mountain Shocker",
        "desc": "Yi Sun-shin summons a turtle ship and gains sight of the whole map for 5 seconds. The turtle ship lasts for up to 15 seconds, during which Yi Sun-shin gains 70% burst Movement Speed (decay to 20% over 2 seconds). When cast again, Yi Sun-shin commands the turtle ship to ram towards the target area, dealing 160–320 (+65% Total Physical…"
      }
    ],
    "build": null
  },
  {
    "slug": "yin",
    "name": "Yin",
    "title": "jungle, exp lane",
    "role": "fighter",
    "difficulty": 2,
    "stats": {
      "damage": 4,
      "durability": 4,
      "control": 3
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/yin.png",
    "strengths": [
      "Uzun savaşlarda dayanıklılığı yüksektir",
      "Koridor baskısında istikrarlıdır"
    ],
    "weaknesses": [
      "Mesafe kapatmakta zorlanabilir",
      "Kalabalık kontrolle yavaşlar"
    ],
    "emblem": "fighter",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Leave It to Me",
        "desc": "If there are no nearby allies within 4 units, Yin's damage is increased to 120% and gains 8% Spell Vamp. Icon variants"
      },
      {
        "key": "Skill 1",
        "name": "Skill 1",
        "desc": "YinLieh"
      },
      {
        "key": "Skill 2",
        "name": "Skill 2",
        "desc": "YinLieh"
      },
      {
        "key": "Ult",
        "name": "My Turn",
        "desc": "After a short delay Yin pulls an enemy (excluding pets and clones) into his domain for up to 8 seconds and turns into Lieh. When in the domain, the two cannot be affected by other heroes' skills.Lieh has stronger skills and gains 50-80 Physical & Magic Defense that lasts for 8 seconds.The domain will end early if any of the two hero…"
      }
    ],
    "build": {
      "spell": "Retribution",
      "emblems": [
        "Custom Marksman Emblem",
        "Thrill",
        "Seasoned Hunter",
        "Lethal Ignition"
      ],
      "items": [
        "Blade of Despair",
        "Rapid Boots",
        "War Axe",
        "Hunter Strike",
        "Blade of the Heptaseas",
        "Malefic Roar"
      ]
    }
  },
  {
    "slug": "yu-zhong",
    "name": "Yu Zhong",
    "title": "EXP Koridoru",
    "role": "fighter",
    "difficulty": 2,
    "stats": {
      "damage": 4,
      "durability": 4,
      "control": 3
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/yu_zhong.png",
    "strengths": [
      "Uzun savaşlarda dayanıklılığı yüksektir",
      "Koridor baskısında istikrarlıdır"
    ],
    "weaknesses": [
      "Mesafe kapatmakta zorlanabilir",
      "Kalabalık kontrolle yavaşlar"
    ],
    "emblem": "fighter",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Cursing Touch",
        "desc": "Yu Zhong applies Sha Residue to enemy heroes every time he deals Physical damage to them. Sha Residue erupts reaching 5 stacks a and begins consuming 1 stack every 0.5 seconds. Each stack consumed deals 30 (+20% Extra Physical Attack) (+target's 2% Lost HP) Physical Damage, restores 6% of Yu Zhong's lost HP and increased his Movement…"
      },
      {
        "key": "Skill 1",
        "name": "Dragon Tail",
        "desc": "Yu Zhong infuses his power into his cloak and turns it into a weapon, which starts to attack nearby enemies after a short delay. The inner area of the cloak deals 220–400 (+100% Extra Physical Attack) Physical Damage, whereas the sharpened edge deals 275% damage and applies 2 stacks of Sha Residue."
      },
      {
        "key": "Skill 2",
        "name": "Soul Grip",
        "desc": "Yu Zhong unleashes the Dragon Soul, dealing 150–300 (+120% Extra Physical Attack) Physical Damage to all enemies in front and slowing them by 60% for 1 second.Upon target hit, Yu Zhong's next Basic Attack will be enhanced [for 5 seconds], dealing 108–216 (+100% Total Physical Attack) Physical Damage [and (+100% Total Physical Attack)…"
      },
      {
        "key": "Ult",
        "name": "Black Dragon FormMorph",
        "desc": "After channeling for 0.7 seconds, Yu Zhong transforms into the Black Dragon Form. For up to 7 seconds, he cannot use skills but can move freely and will knock back enemy heroes in this path while dealing gains 180–310 (+80% Total Physical Attack) Physical Damage. He also gains 600–1000 (+200% Extra Physical Attack) Max HP, becomes…"
      }
    ],
    "build": null
  },
  {
    "slug": "yve",
    "name": "Yve",
    "title": "Orta Koridor",
    "role": "mage",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 1,
      "control": 4
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/yve.png",
    "strengths": [
      "Alan hasarı ve dürtme gücü yüksektir",
      "Kalabalık kontrolüyle savaş başlatır"
    ],
    "weaknesses": [
      "Hareketsiz kalırsa hedef olur",
      "Mesafe kaybedince etkisi düşer"
    ],
    "emblem": "mage",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Galactic Power",
        "desc": "Yve gains a stack of Galactic Power each time she hits an enemy hero with Void Blast or Void Crystal (up to 10 stacks). Each stack of Galactic Power allows Yve to launch an extra attack on the next Real World Manipulation cast and increases the amount of shield gained by 5%. Notes Outdated"
      },
      {
        "key": "Skill 1",
        "name": "Void Blast",
        "desc": "Yve detonates Galactic Energy at the target location, dealing 350–600 (+150% Total Magic Power) Magic Damage to enemies in the area Successfully hitting an enemy grants Yve 55% extra Movement Speed (halved if a non-hero enemy is hit) that decays over 1 second."
      },
      {
        "key": "Skill 2",
        "name": "Void Crystal",
        "desc": "Yve summons a Void Crystal at the target location, dealing 220–420 (+40% Total Magic Power) Magic Damage to nearby enemies.Use Again: Yve commands the Crystal to fire materialized energy in the target direction for 2.7 seconds, dealing 105–180 (+20% Total Magic Power) Magic Damage every 0.45 seconds to enemies hit and slowing them by…"
      },
      {
        "key": "Ult",
        "name": "Real World Manipulation",
        "desc": "Yve creates a Starfield that lasts [for] 15 seconds, gaining Displacement Immunity and a 400–800 (+120% Total Magic Power) shield. Within the duration, you can Tap or Slide the screen to launch up to 15 attacks.Tap: Deals 340–540 (+120% Total Magic Power) Magic Damage to enemies in the target area.Slide: Deals 65–125 (+10% Total Magic…"
      }
    ],
    "build": {
      "spell": "Flicker",
      "emblems": [
        "Custom Mage Emblem",
        "Pull Yourself Together",
        "Impure Rage",
        "Rupture"
      ],
      "items": [
        "Arcane Boots",
        "Ice Queen Wand",
        "Clock of Destiny",
        "Divine Glaive",
        "Blood Wings",
        "Holy Crystal"
      ]
    }
  },
  {
    "slug": "zetian",
    "name": "Zetian",
    "title": "Orta Koridor",
    "role": "mage",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 1,
      "control": 4
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/zetian.png",
    "strengths": [
      "Alan hasarı ve dürtme gücü yüksektir",
      "Kalabalık kontrolüyle savaş başlatır"
    ],
    "weaknesses": [
      "Hareketsiz kalırsa hedef olur",
      "Mesafe kaybedince etkisi düşer"
    ],
    "emblem": "mage",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Celestial Armament",
        "desc": "Phoenix Crown: When Zetian hits enemy heroes with Phoenix Strike or Phoenix Descent, she gains 0.5% Spell Vamp for 5s, stacking up to 10 times.Celestial Robe: The power of the Phoenix periodically protects Zetian, knocking back and stunning any enemy hero who dares approach her while dealing 90 (+10*Hero Level) (+50% Total Magic…"
      },
      {
        "key": "Skill 1",
        "name": "Phoenix Strike",
        "desc": "Spell Vamp Ratio: 100%Zetian unleashes a Phoenix Wave in the target direction. If it hits an enemy, she automatically casts another wave, up to 3 times. While casting, Zetian can move with 10% increased Movement Speed and can use other skills.The three Phoenix Waves deal 185 (+30% Total Magic Power) Magic Damage/185 (+50% Total Magic…"
      },
      {
        "key": "Skill 2",
        "name": "Phoenix Descent",
        "desc": "Debuff | Spell Vamp Ratio: 50%Zetian summons a Phoenix Spirit at the target location, dealing 150 (+30% Total Magic Power) Magic Damage and applying a 50% Slow Effect to enemies in the area. The Phoenix Spirit hovers at the location for 3s, dealing 20 (+10% Total Magic Power) Magic Damage every 0.5s and reducing enemies' Magic Defense…"
      },
      {
        "key": "Ult",
        "name": "Fury of the Phoenix",
        "desc": "Spell Vamp Ratio: 50%Zetian calls upon her divine mandate and the hearts of her people, granting all allied heroes 60% Movement Speed that gradually decays over 3s, while bringing divine retribution upon all enemy heroes, dealing 400 (+100% Total Magic Power) Magic Damage and stunning them for 1s. Zetian gains vision of all enemy…"
      }
    ],
    "build": {
      "spell": "Flicker",
      "emblems": [
        "Custom Mage Emblem",
        "Rupture",
        "Wilderness Blessing",
        "Impure Rage"
      ],
      "items": [
        "Lightning Truncheon",
        "Arcane Boots",
        "Glowing Wand",
        "Divine Glaive",
        "Wishing Lantern",
        "Holy Crystal"
      ]
    }
  },
  {
    "slug": "zhask",
    "name": "Zhask",
    "title": "Orta Koridor",
    "role": "mage",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 1,
      "control": 4
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/zhask.png",
    "strengths": [
      "Alan hasarı ve dürtme gücü yüksektir",
      "Kalabalık kontrolüyle savaş başlatır"
    ],
    "weaknesses": [
      "Hareketsiz kalırsa hedef olur",
      "Mesafe kaybedince etkisi düşer"
    ],
    "emblem": "mage",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Passive",
        "desc": "DecimationSummon | Attack Effects: 20%Upon death, Zhask summons a frenzied Nightmaric Spawn on the spot, which gradually loses HP over time until death."
      },
      {
        "key": "Skill 1",
        "name": "Skill 1",
        "desc": "Nightmaric SpawnSummon | Attack Effects: 20%Zhask summons a Nightmaric Spawn that Inherits 55%–100% of his Attributes (HP, Hybrid Defense, Magic Power). Nightmaric Spawn will automatically attack nearby enemies by firing a Death Ray at the target, dealing 55 (+20% × Extra Attack Speed) (+20% Total Magic Power) Magic Damage and slowing…"
      },
      {
        "key": "Skill 2",
        "name": "Mind Eater",
        "desc": "Spell Vamp Ratio: 50%Zhask fires a penetrating mental missile in the designated direction, dealing 300–540 (+100% Total Magic Power) Magic Damage. Afterward, Nightmaric Spawn will attack enemies by Mind Eater for 120 (+80% Total Magic Power) Magic Damage and stun for 0.5 seconds.Fusion Enhanced: Increases the damage dealt by Mind…"
      },
      {
        "key": "Ult",
        "name": "Ultimate",
        "desc": "Dominator's DescentMorph Buff | Attack Effects: 36%Zhask selects a designated position to summon Nightmaric Spawn and fuses with it. Nightmaric Spawn can inherit 100% of his attributes and get extra of them. His skills are enhanced during the fusion period.Use Again: Zhask immediately gets off the Nightmaric Spawn and loses enhancement."
      }
    ],
    "build": {
      "spell": "Arrival",
      "emblems": [
        "Custom Tank Emblem",
        "Thrill",
        "Weapon Master",
        "Impure Rage"
      ],
      "items": [
        "Arcane Boots",
        "Lightning Truncheon",
        "Genius Wand",
        "Fleeting Time",
        "Holy Crystal",
        "Immortality"
      ]
    }
  },
  {
    "slug": "zhuxin",
    "name": "Zhuxin",
    "title": "Orta Koridor",
    "role": "mage",
    "difficulty": 2,
    "stats": {
      "damage": 5,
      "durability": 1,
      "control": 4
    },
    "gradient": "linear-gradient(150deg,#7d0d14,#e8b73a)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/zhuxin.png",
    "strengths": [
      "Alan hasarı ve dürtme gücü yüksektir",
      "Kalabalık kontrolüyle savaş başlatır"
    ],
    "weaknesses": [
      "Hareketsiz kalırsa hedef olur",
      "Mesafe kaybedince etkisi düşer"
    ],
    "emblem": "mage",
    "counters": [],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Crimson Butterflies",
        "desc": "Every time Zhuxin channels Lantern Flare, she converts the Mana spent into up to 20 Crimson Butterflies to follow her Spirit Lantern. After Zhuxin stops channeling Lantern Flare, the Crimson Butterflies will gradually disappear, each restoring 4% of her Max Mana.Zhuxin has a naturally high base Max Mana, but it doesn't scale with her…"
      },
      {
        "key": "Skill 1",
        "name": "Fluttering Grace",
        "desc": "Spell Vamp Ratio: 50%Zhuxin deals 150–210 (+30% Total Magic Power) Magic Damage to all enemies in a fan-shaped area and applies 1 stack(s) of Soul Snare. Zhuxin also slows all enemy heroes hit by 20%–40% and gains 20%–40% of extra Movement Speed herself for 1.5 seconds."
      },
      {
        "key": "Skill 2",
        "name": "Lantern Flare",
        "desc": "Spell Vamp Ratio: 50%Hold: Zhuxin can move the Spirit Lantern with the skill button, dealing 33–88 (+28% Total Magic Power) Magic Damage to all enemies within range every 0.25 seconds (damage to Minions increased by 28%) and applying Soul Snare to enemy heroes hit, each time consuming 90–120 Mana. When an enemy hero has 10 stacks of…"
      },
      {
        "key": "Ult",
        "name": "Crimson Beacon",
        "desc": "Spell Vamp Ratio: 50%Zhuxin blinks to the target location while gaining a 400–700 (+100% Total Magic Power) shield. While flying, she creates a field around her for 6 seconds. The field deals 60–90 (+20% Total Magic Power) Magic Damage and applies 1 stack of Soul Snare to enemies every 1 second."
      }
    ],
    "build": {
      "spell": "Flicker",
      "emblems": [
        "Custom Common Emblem",
        "Agility",
        "Brave Smite",
        "Pull Yourself Together"
      ],
      "items": [
        "Demon Shoes",
        "Elegant Gem",
        "Sky Piercer",
        "Lightning Truncheon",
        "Wishing Lantern",
        "Blood Wings"
      ]
    }
  },
  {
    "slug": "zilong",
    "name": "Zilong",
    "title": "Doğu Generali",
    "role": "fighter",
    "difficulty": 1,
    "stats": {
      "damage": 4,
      "durability": 4,
      "control": 3
    },
    "gradient": "linear-gradient(150deg,#0f5b5c,#c9961f)",
    "image": "https://raw.githubusercontent.com/Ceplin03/database-mlbb.Mobile-Legends-Bang-Bang/master/images-hero/zilong.png",
    "strengths": [
      "Düz vuruş ve saldırı hızı ile eritir",
      "Kule baskısında çok iyidir",
      "Ult ile baskın sonrası kaçış güçlüdür"
    ],
    "weaknesses": [
      "CC yerse ilerleyemez",
      "Erken takaslarda dikkat ister"
    ],
    "emblem": "fighter",
    "counters": [
      "Eudora",
      "Layla",
      "Miya"
    ],
    "abilities": [
      {
        "key": "Pasif",
        "name": "Dragon Flurry",
        "desc": "Atılma sonrası vuruşları hız ve hasar kazanabilir."
      },
      {
        "key": "Skill 1",
        "name": "Spear Flip",
        "desc": "Hedefi arkasına fırlatır."
      },
      {
        "key": "Skill 2",
        "name": "Dragon Flurry",
        "desc": "Hedefi takip ederken art arda vurur."
      },
      {
        "key": "Ult",
        "name": "Supreme Warrior",
        "desc": "Saldırı hızı ve hareket hızı kazanır; yavaşlamalara dirençlidir."
      }
    ],
    "build": {
      "spell": "Inspire",
      "emblems": [
        "Custom Marksman Emblem",
        "Swift",
        "Master Assassin",
        "War Cry"
      ],
      "items": [
        "Rapid Boots",
        "Demon Hunter Sword",
        "Golden Staff",
        "Corrosion Scythe",
        "Malefic Roar",
        "Queen's Wings"
      ]
    }
  }
];

export function getHero(slug) {
  return HEROES.find(hero => hero.slug === slug) || null;
}

export function getEmblem(id) {
  return EMBLEMS.find(emblem => emblem.id === id) || EMBLEMS[0];
}

export function roleLabel(id) {
  return ROLES.find(role => role.id === id)?.label || id;
}
