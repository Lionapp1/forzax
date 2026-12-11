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
    "desc": "Temel bonuslar: Hibrit Yenilenme +12 · Sağlık +275 · Uyumlu Saldırı +22",
    "talent": "Kuantum Yükü",
    "talentEn": "Kuantum Yükü",
    "talentDesc": "Yetenek kullandıktan sonra hareket hızı kazanır ve sonraki Temel Vuruşunuz sağlık yeniler."
  },
  {
    "id": "tank",
    "name": "Tank Amblemi",
    "desc": "Temel bonuslar: Sağlık +500 · Hibrit Savunma +10 · Sağlık Yenilenmesi +4",
    "talent": "Sarsıcı Patlama",
    "talentEn": "Sarsıcı Patlama",
    "talentDesc": "Temel vuruşlar yakınındaki rakiplere alan hasarı verir."
  },
  {
    "id": "assassin",
    "name": "Suikastçı Amblemi",
    "desc": "Temel bonuslar: Uyumlu Delme +14 · Uyumlu Saldırı +10 · Hareket Hızı +%3",
    "talent": "Öldürme Coşkusu",
    "talentEn": "Öldürme Coşkusu",
    "talentDesc": "Öldürme veya asistte can yenilenmesi ve hız kazanırsınız."
  },
  {
    "id": "mage",
    "name": "Büyücü Amblemi",
    "desc": "Temel bonuslar: Büyü Gücü +30 · Bekleme Süresi Azaltma +%5 · Büyü Delme +8",
    "talent": "Ölümcül Tutuşturma",
    "talentEn": "Ölümcül Tutuşturma",
    "talentDesc": "Düşük canl hedefe ek gerçek hasar uygular."
  },
  {
    "id": "fighter",
    "name": "Savaşçı Amblemi",
    "desc": "Temel bonuslar: Büyü Vampirliği +%10 · Uyumlu Saldırı +22 · Hibrit Savunma +6",
    "talent": "Cesur Saldırı",
    "talentEn": "Cesur Saldırı",
    "talentDesc": "Hasar vermek can yenilenmesi sağlar."
  },
  {
    "id": "support",
    "name": "Destek Amblemi",
    "desc": "Temel bonuslar: İyileştirme Etkisi +%12 · Bekleme Süresi Azaltma +%10 · Hareket Hızı +%6",
    "talent": "Zamansal Hüküm",
    "talentEn": "Zamansal Hüküm",
    "talentDesc": "Ulti bekleme süresi azalır."
  },
  {
    "id": "marksman",
    "name": "Nişancı Amblemi",
    "desc": "Temel bonuslar: Saldırı Hızı +%15 · Uyumlu Saldırı +16 · Can Çalma +%5",
    "talent": "Savaş Çığlığı",
    "talentEn": "Savaş Çığlığı",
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
        "desc": "Aamon bir yetenekle düşmana vurduğunda Kamuflaj durumuna girer; hedef alınamaz, her 0,6 saniyede 25 (+%15 Toplam Büyü Gücü) (+kendi %3 Kayıp HP'si) HP yeniler ve %60 ek Hareket Hızı kazanır."
      },
      {
        "key": "Yetenek 1",
        "name": "Soul Shards",
        "desc": "Yetenek kullanıldığında veya yetenek/güçlendirilmiş Temel Vuruş'la düşmana vurulduğunda zırh yükü dolar. 5 yükte sonraki vuruşta hedefe [6] parça fırlatır, her biri 40-100 (+%15 Toplam Büyü Gücü) Büyü Hasarı verir ve parçalar hedefin etrafına saçılır. Aktif kullanımda bir parçayı hedefe fırlatır..."
      },
      {
        "key": "Yetenek 2",
        "name": "Slayer Shards",
        "desc": "İleriye bir parça fırlatır; vurduğu ilk minion olmayan düşmana 120-220 (+%50 Toplam Büyü Gücü) Büyü Hasarı verir ve 2 saniye %50 yavaşlatır, parça hemen Aamon'a döner. Iska geçerse kısa gecikmeyle döner ve Kamuflaj'a girmesini sağlar."
      },
      {
        "key": "Ulti",
        "name": "Endless Shards",
        "desc": "Tüm parçaları belirlenmiş bir düşmana fırlatır ve 1,5 saniye %30 yavaşlatır. Kısa gecikme sonrası parçalar düşmanın konumuna tekrar uçar, her biri 90-110 (+%24 Toplam Büyü Gücü)-150-180 (+%40 Toplam Büyü Gücü) Büyü Hasarı verir. Parça sayısı zırh yüklerine ve yerdeki parçalara göre artar."
      }
    ],
    "build": {
      "spell": "İntikam",
      "emblems": [
        "Büyücü Amblemi",
        "Heyecan",
        "Fırsat Avcısı",
        "Kirli Öfke"
      ],
      "items": [
        "Gizemli Çizmeler",
        "Cennet Tüyü",
        "Dahi Asası",
        "Kutsal Kristal",
        "Star Shard / Concentrated Energy",
        "Kan Kanatları"
      ]
    }
  },
  {
    "slug": "akai",
    "name": "Akai",
    "title": "Dolaşım",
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
        "desc": "Her yetenek kullanımında 4 saniyeliğine 25 (+%5 Toplam HP) kalkan kazanır ve yetenekleriyle vurduğu düşman kahramanları ve yaratıkları işaretler. Temel Vuruş'ları işaretli hedeflere 25 (+%5 Toplam HP) ek Fiziksel Hasar verir."
      },
      {
        "key": "Yetenek 1",
        "name": "Headbutt",
        "desc": "Hedef yönde hücum eder, yolundaki düşmanlara 300-400 (+%50 Toplam Fiziksel Saldırı) Fiziksel Hasar verir. Kahramana çarparsa 0,5 saniye havaya savurur ve joystick yönünde bir kez daha yuvarlanabilir. Heavy Spin sırasında da kullanıp yönünü hızla ayarlayabilir."
      },
      {
        "key": "Yetenek 2",
        "name": "Body Slam",
        "desc": "Bedeniyle yere çakılır, yakındaki düşmanlara 270-420 (+%6 Toplam HP) Fiziksel Hasar verir ve 2 saniye %45 yavaşlatır."
      },
      {
        "key": "Ulti",
        "name": "Heavy Spin",
        "desc": "Üzerindeki tüm debuff'ları kaldırıp 4 saniye döner; Yavaşlatma Bağışıklığı kazanır, yakındaki düşmanlara sürekli 200-450 (+%100 Ekstra Fiziksel Saldırı) Fiziksel Hasar verip onları geri savurur. Savrulan kahramanlar çarptığı diğer kahramanları da savurur. Ayrıca giderek artar..."
      }
    ],
    "build": {
      "spell": "",
      "emblems": [
        "Tank Amblemi",
        "Heyecan",
        "Vahşi Doğanın Kutsaması",
        "Sarsıcı Patlama"
      ],
      "items": [
        "Hızlı Çizmeler",
        "Gök Gürültüsü Kemeri",
        "Buz Hakimiyeti",
        "Kadim Zırh",
        "Muhafız Miğferi",
        "Ölümsüzlük"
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
        "desc": "Her 2 vuruşta bir, sonraki Temel Vuruş'unda 3 saniyeliğine 500 (+3 x Soul Steal yük sayısı) kalkan kazanır. Bu etki 5 saniyede birden fazla tetiklenemez."
      },
      {
        "key": "Yetenek 1",
        "name": "Yetenek 1",
        "desc": "Sonraki Temel Vuruş'unu güçlendirir: 200-450 (+%100 Toplam Fiziksel Saldırı) Fiziksel Hasar + Soul Steal yükü x 5 hasar verir ve öldürdüğü düşmanın ruhunu emer. Lord/Turtle, düşman kahraman... gibi hedeflerde ek etki oluşur."
      },
      {
        "key": "Yetenek 2",
        "name": "Yetenek 2",
        "desc": "2 saniye (veya iptal edilene kadar) savunma duruşu alır: %30 Hasar Azaltma ve %20 ek Hareket Hızı. Sonra yakındaki düşmanlara 100-200 (+%20 Toplam Fiziksel Saldırı)-200-400 (+%40 Toplam Fiziksel Saldırı) Fiziksel Hasar verip 0,5-1 saniye sersemletir (süreye göre ölçeklenir)."
      },
      {
        "key": "Ulti",
        "name": "Ulti",
        "desc": "5 saniye tüm düşman kahramanların görüşünü kazanır. Bu sürede yeteneği tekrar kullanırsa seçtiği bir düşman kahramana atılır; çarptığında 400-750 (+hedefin %8 Toplam HP'si) Fiziksel Hasar verir ve hedefi 1 saniye geri savurur."
      }
    ],
    "build": {
      "spell": "Sıçrama",
      "emblems": [
        "Suikastçı Amblemi",
        "Heyecan",
        "Azim",
        "Ölümcül Tutuşturma"
      ],
      "items": [
        "Heptaseas Kılıcı",
        "Gök Gürültüsü Kemeri",
        "Umutsuzluk Kılıcı",
        "Savaş Baltası",
        "Gül Altını Meteor",
        "Ölümsüzlük"
      ]
    }
  },
  {
    "slug": "alice",
    "name": "Alice",
    "title": "EXP Koridoru, Orman",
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
        "desc": "Yetenekleri vurduğunda 4 saniyelik 1 Crimson yükü kazanır. 2 yükte Blood Banquet devreye girer: yakındaki düşmanlara 25 (+%30 Toplam Büyü Gücü) + hedefin Azami HP'sinin %0,5-%2,5'i (seviyeye göre ölçeklenir) Büyü Hasarı verir, kahramanlara vurduğunda süresi yenilenir ve HP yeniler."
      },
      {
        "key": "Yetenek 1",
        "name": "Crimson Gleam",
        "desc": "İleriye kan enerjisi ateşler, 100-200 (+%50 Toplam Büyü Gücü) Büyü Hasarı verir. Enerji dağılmadan tekrar kullanılırsa Scarlet Shadow etkinleşir ve Alice kan enerjisinin konumuna blink yapar."
      },
      {
        "key": "Yetenek 2",
        "name": "Doom Waltz",
        "desc": "Ölümcül bir dans yapar, yakındaki düşmanlara 350-550 (+%130 Toplam Büyü Gücü) Büyü Hasarı verip 1 saniye %70 yavaşlatır. Blood Banquet aktifse düşmanları yakar: Blood Banquet hasarının %300'ünü verir ve Alice'i aynı miktarda iyileştirir."
      },
      {
        "key": "Ulti",
        "name": "Throne of Ruin",
        "desc": "Kanla çevrilir; Kontrol Bağışıklığı ve %50 Hasar Azaltma kazanır ama %50 yavaşlar. 1,5 saniye sonra güçle iner, menzildeki tüm düşmanlara 500-700 (+%150 Toplam Büyü Gücü) (+%20 Ekstra HP) Büyü Hasarı verip 1 saniye hareketsiz bırakır."
      }
    ],
    "build": {
      "spell": "Sıçrama",
      "emblems": [
        "Tank Amblemi",
        "Canlılık",
        "Azim",
        "Cesur Saldırı"
      ],
      "items": [
        "Kehin",
        "Savaşçı Çizmeleri",
        "Disiplin Omuzluğu",
        "Kaba Kuvvet Göğüslüğü",
        "Parlak Zırh",
        "Buz Hakimiyeti"
      ]
    }
  },
  {
    "slug": "alpha",
    "name": "Alpha",
    "title": "Orman, EXP Koridoru",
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
        "desc": "Yetenek kullandığında Beta saldırıya çağrılır. [Minion olmayan] düşmanlar Beta'ya 2 kez vurulursa Kilitlenir. Kilitli hedefe Alpha hasar verdikten sonra Beta lazer ateşler: 80 (+8 x Kahraman Seviyesi) (+%100 Ekstra Fiziksel Saldırı) Gerçek Hasar verir ve kısa süreli ek etki uygular."
      },
      {
        "key": "Yetenek 1",
        "name": "Rotary Impact",
        "desc": "Hedef yönde enerji dalgası salır, yolundaki düşmanlara 100-200 (+%90 Ekstra Fiziksel Saldırı) Fiziksel Hasar verip 1 saniye %40 yavaşlatır. Beta aynı yolda tarayarak 60-120 (+%30 Ekstra Fiziksel Saldırı) Gerçek Hasar verir."
      },
      {
        "key": "Yetenek 2",
        "name": "Force Swing",
        "desc": "Kısa gecikmeyle kılıcını hedef yönde savurur, yelpaze şeklindeki alandaki düşmanlara 250-500 (+%100 Toplam Fiziksel Saldırı) Fiziksel Hasar verir ve vurulan her düşman için 100-200 (+%30 Ekstra Fiziksel Saldırı) HP yeniler. Beta aynı alanda 60-120 (+%30 Ekstra Fiziksel Saldırı) Gerçek Hasar verir."
      },
      {
        "key": "Ulti",
        "name": "Spear of Alpha",
        "desc": "Beta hedef konuma dalar, vurduğu düşmanlara 100-200 (+%20 Toplam Fiziksel Saldırı) Fiziksel Hasar verip 1 saniye sersemletir. Alpha aynı konuma sıçrar, yolundaki düşmanları havaya savurup iniş konumuna taşır, sonra çakılır: 250-500 (+%100 Toplam Fiziksel Saldırı) hasar verir."
      }
    ],
    "build": {
      "spell": "Buz İntikamı",
      "emblems": [
        "Savaşçı Amblemi",
        "Heyecan",
        "Kan Festivali",
        "Öldürme Coşkusu"
      ],
      "items": [
        "Sağlam Çizmeler",
        "Gökyüzü Delen",
        "Savaş Baltası",
        "Kaba Kuvvet Göğüslüğü",
        "Umutsuzluk Kılıcı",
        "Kraliçe Kanatları"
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
        "desc": "Yetenek sonrası temel vuruşları can çalma ve hız kazanabilir."
      },
      {
        "key": "Yetenek 1",
        "name": "Groundsplitter",
        "desc": "İleri sıçrar ve düştüğü alanı sersemletir."
      },
      {
        "key": "Yetenek 2",
        "name": "Whirling Smash",
        "desc": "Çevresine dönen kılıçla hasar verir."
      },
      {
        "key": "Ulti",
        "name": "Fission Wave",
        "desc": "Can çalma ve saldırı gücü kazanır."
      }
    ],
    "build": {
      "spell": "Kanlı İntikam",
      "emblems": [
        "Savaşçı Amblemi",
        "Yırtma",
        "Silah Ustası",
        "Zamansal Hüküm"
      ],
      "items": [
        "Umutsuzluk Kılıcı",
        "Sağlam Çizmeler",
        "Savaş Baltası",
        "Sonsuz Savaş",
        "Kraliçe Kanatları",
        "Gül Altını Meteor"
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
        "desc": "Yetenek kullandıkça hareket hızı kazanır."
      },
      {
        "key": "Yetenek 1",
        "name": "Love Waves",
        "desc": "Dalga gönderir; iyileştirme ve hasar verebilir."
      },
      {
        "key": "Yetenek 2",
        "name": "Puppet on a String",
        "desc": "Hedefi büyüleyerek hareketini bozar."
      },
      {
        "key": "Ulti",
        "name": "Heartguard",
        "desc": "Takım arkadaşına bağlanır; kalkan ve iyileştirme sağlar."
      }
    ],
    "build": {
      "spell": "Alev Atışı",
      "emblems": [
        "Destek Amblemi",
        "İlham",
        "Toparlan",
        "Kirli Öfke"
      ],
      "items": [
        "Şeytan Çizmeleri",
        "Geçip Giden Zaman",
        "Gökyüzü Delen",
        "Yıldırım Asası",
        "Kutsal Kristal",
        "Dahi Asası"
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
        "desc": "Kılıcı 100 Malice Enerjisi'ne ulaştığında sonraki Temel Vuruş'u Şeytani Kılıç darbesi olur: 180 (+%80 Toplam Fiziksel Saldırı) Fiziksel Hasar verir, 150 (+%10 Toplam Fiziksel Saldırı) HP yeniler ve hedefin Fiziksel Savunmasının %40'ını yok sayar."
      },
      {
        "key": "Yetenek 1",
        "name": "Demonic Grip",
        "desc": "Hedef yönde şeytani el uzatır, vurduğu ilk düşman kahramana/yaratığa 125-250 (+%60 Toplam Fiziksel Saldırı) Fiziksel Hasar verip 0,7 saniye sersemletir ve ikisini birbirine çeker. Düşmana vuramazsa Argus varış noktasına çekilir. Tekrar kullanımda Argus atılır."
      },
      {
        "key": "Yetenek 2",
        "name": "Meteoric Sword",
        "desc": "Kısa gecikmeyle Demonic Blade'i hedef yönde saplar, vurduğu düşmanlara 120-240 (+%100 Toplam Fiziksel Saldırı) Fiziksel Hasar verir (minion'lara %200 hasar) ve 0,8 saniye %80 yavaşlatır; gecikme Saldırı Hızı arttıkça azalır. Vurulan düşman kahramanlar 4 saniye Lanetlenir..."
      },
      {
        "key": "Ulti",
        "name": "Eternal EvilDeath Immune",
        "desc": "Meteoric Sword'u çeker, üzerindeki tüm debuff'ları (Baskılama hariç) kaldırır, 150-300 (+%50 Toplam Fiziksel Saldırı) Fiziksel Hasar verir ve 4 saniye Düşmüş Melek olur (kahramanlara vurmak Warmonger'ı güçlendirir). Düşmüş Melek olarak %40 Hareket Hızı kazanır..."
      }
    ],
    "build": {
      "spell": "İlham",
      "emblems": [
        "Savaşçı Amblemi",
        "Zayıflık Avcısı",
        "Usta Suikastçı",
        "Çeviklik"
      ],
      "items": [
        "Haas Pençeleri",
        "Avcı Saldırısı",
        "Büyük Ejderha Mızrağı",
        "Gül Altını Meteor",
        "Deniz Teber",
        "Umutsuzluk Kılıcı"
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
        "desc": "Arlott'a yakın, kontrol etkilerinden etkilenen düşman birimleri 7 saniyeliğine işaretler. Şeytani göz ayrıca her 7 saniyede yakındaki bir düşman kahramanı otomatik işaretler (5,5 birim menzil, görüşü olmasa da uygulanır)."
      },
      {
        "key": "Yetenek 1",
        "name": "Dauntless Strike",
        "desc": "Mızrağını ileriye savurur, alandaki hedeflere 200 (+%60 Toplam Fiziksel Saldırı) Fiziksel Hasar verip kısa süre sersemletir. AOE'nin uzak kısmına vurulanlar 1 saniye sersemler."
      },
      {
        "key": "Yetenek 2",
        "name": "Vengeance",
        "desc": "Bir düşmana hücum edip 160 (+%60 Toplam Fiziksel Saldırı) Fiziksel Hasar verir (hareket sırasında kesilemez). Hedef işaretliyse iki kat hasar verir, bekleme süresini yeniler ve Arlott'a 0 (+%90 Toplam Fiziksel Saldırı) HP verir (kahraman dışı hedeflerde bunun %50'si kadar)."
      },
      {
        "key": "Ulti",
        "name": "Final Slash",
        "desc": "Önünde keser, alandaki hedeflere 400 (+%80 Ekstra Fiziksel Saldırı) Fiziksel Hasar verip onları AOE'nin kenarına iter ve konumlarını kısa süre ortaya çıkarır."
      }
    ],
    "build": {
      "spell": "Taşlaştırma",
      "emblems": [
        "Savaşçı Amblemi",
        "Heyecan",
        "Kan Festivali",
        "Savaş Çığlığı"
      ],
      "items": [
        "Savaş Baltası",
        "Sağlam Çizmeler",
        "Kaba Kuvvet Göğüslüğü",
        "Kehin",
        "Buz Hakimiyeti",
        "Kraliçe Kanatları"
      ]
    }
  },
  {
    "slug": "atlas",
    "name": "Atlas",
    "title": "Dolaşım",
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
        "desc": "Her yetenek kullanımında 5 saniye çevresinde Frigid Breath oluşturur. Alanda 1,5 saniyeden fazla kalan düşmanların Hareket Hızı kademeli azalır, sonunda 0,5 saniye donarlar. Frigid Breath varken Atlas 16-30 ek Fiziksel ve Büyü Savunması kazanır."
      },
      {
        "key": "Yetenek 1",
        "name": "Annihilate",
        "desc": "Yere vurup 3 patlama oluşturur; her patlama düşmanlara 230-430 (+%60 Toplam Büyü Gücü) Büyü Hasarı verir. Atlas Mecha Sentry'den fırlamış durumdaysa hem kendisi hem Mecha Annihilate kullanır."
      },
      {
        "key": "Yetenek 2",
        "name": "Perfect Match",
        "desc": "Fırlama (Ejected) durumuna girer, %40 Hareket Hızı ve yavaşlatmaya bağışıklık kazanır. Mecha Sentry artan hızla pilotu takip eder (sadece Baskılamayla kontrol edilebilir). Buluştuklarında Atlas Mecha'ya döner, yakındaki düşmanlara 320-420 (+%80 Toplam Büyü Gücü) Büyü Hasarı verip sersemletir..."
      },
      {
        "key": "Ulti",
        "name": "Fatal Links",
        "desc": "Etrafına zincirler fırlatıp kanal açmaya başlar (sadece baskılamayla kesilebilir), vurduğu düşman kahramanlara 225-475 (+%75 Toplam Büyü Gücü) Büyü Hasarı verip 3 saniye %40 yavaşlatır. Kanal sırasında tekrar kullanılırsa hedefleri kendine sürükleyip belirlenmiş konuma bırakır ve ek hasar verir."
      }
    ],
    "build": {
      "spell": "Sıçrama",
      "emblems": [
        "Tank Amblemi",
        "Sarsıcı Patlama",
        "Toparlan",
        "Sağlamlık"
      ],
      "items": [
        "Hızlı Çizmeler",
        "Muhafız Miğferi",
        "Geçip Giden Zaman",
        "Buz Hakimiyeti",
        "Parlak Zırh",
        "Kadim Zırh"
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
        "desc": "Herhangi bir düşmana hasar verdikten sonra 3 saniye boyunca saniyede 1 Fighting Spirit yükü ekler (en fazla 4 yük). Her yük %9-15 ek Saldırı Hızı ve 1-4 Fiziksel Delme verir (Undying Fury seviyesine göre ölçeklenir). Ayrıca %10 ek Hareket Hızı kazanır."
      },
      {
        "key": "Yetenek 1",
        "name": "Yetenek 1",
        "desc": "Tüm yavaşlatma etkilerini kaldırır, 5 saniye %30-50 ek Hareket Hızı ve önden gelen saldırılara karşı %20-50 Hasar Azaltma kazanır."
      },
      {
        "key": "Yetenek 2",
        "name": "The Power of Axe",
        "desc": "Baltasını savurur, yelpaze alanındaki düşmanlara 150-550 (+%120 Ekstra Fiziksel Saldırı) Fiziksel Hasar verir ve düşman kahramanlara/yaratıklara vurursa 3 saniye sonraki Temel Vuruş'larını güçlendirir. Temel Vuruş başına 50-100 (+%1 Toplam HP) HP yeniler."
      },
      {
        "key": "Ulti",
        "name": "Undying Fury",
        "desc": "Pasif her yükseltildiğinde baltası sırayla yeni bir parça kazanır: Kılıç Parçası Temel Vuruş Fiziksel Hasarını kalıcı olarak +50 artırır; Sap Parçası saldırı menzilini kalıcı %65 ve Balta Gücü menzilini artırır; Çekiç Parçası Fiziksel Delmeyi kalıcı %20 artırır."
      }
    ],
    "build": {
      "spell": "Misilleme",
      "emblems": [
        "Savaşçı Amblemi",
        "Cesur Saldırı",
        "Fırsat Avcısı",
        "Heyecan"
      ],
      "items": [
        "Büyü Çizmeleri",
        "Savaş Baltası",
        "Kraliçe Kanatları",
        "Gül Altını Meteor",
        "Yıkıcı Kükreyiş",
        "Kehin"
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
        "desc": "Ölümcül hasar alınca 1,5 saniye kendini dondurur, bu sürede dokunulmaz olur ve Azami HP'sinin %30'unu kademeli yeniler. 150 saniye bekleme süresi vardır. Dondurma etkileri kulelere de işler."
      },
      {
        "key": "Yetenek 1",
        "name": "Hailstone Blast",
        "desc": "Hedef konuma buzdan meteor çağırır, 350-550 (+%90 Toplam Büyü Gücü) Büyü Hasarı verip 1 saniye %40 yavaşlatır. Sonra 5 dolu düşer, her biri 40-60 (+%10 Toplam Büyü Gücü) Büyü Hasarı verir."
      },
      {
        "key": "Yetenek 2",
        "name": "Frosty Breeze",
        "desc": "Hedef yönde yelpaze şeklinde Frosty Breeze üfler, vurduğu düşmanlara 225-375 (+%75 Toplam Büyü Gücü) Büyü Hasarı verip 1 saniye dondurur ve saldırının uzak ucunda donmuş bir alan oluşturur; bu alan düşmanlara toplam 225-375 (+%75 Toplam Büyü Gücü) Büyü Hasarı verir..."
      },
      {
        "key": "Ulti",
        "name": "Frigid Glacier",
        "desc": "Hedef yönde buz yolu oluşturur, yolundaki düşmanlara 100-200 (+%40 Toplam Büyü Gücü) Büyü Hasarı verip 1,2 saniye Hareket Hızını %80 azaltır. Buz yolu kademeli buzul oluşturarak maksimum boyuta ulaşıp parçalanır ve ek hasar verir..."
      }
    ],
    "build": {
      "spell": "Sıçrama",
      "emblems": [
        "Büyücü Amblemi",
        "Yırtma",
        "Fırsat Avcısı",
        "Ölümcül Tutuşturma"
      ],
      "items": [
        "Parlayan Asa",
        "Gizemli Çizmeler",
        "Büyülü Muska",
        "İlahi Glaive",
        "Kutsal Kristal",
        "Kan Kanatları"
      ]
    }
  },
  {
    "slug": "badang",
    "name": "Badang",
    "title": "EXP Koridoru, Dolaşım",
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
        "desc": "Her 4 Temel Vuruş'tan sonra sonraki vuruşu 50 (+%30 Ekstra Fiziksel Saldırı) hasar verir ve düşmanları geri savurur. Engellere savrulanlar 0,6 saniye sersemler (minion ve yaratıklar doğrudan sersemler). Yeteneklerin Fist Wind'i de bunu tetikleyebilir."
      },
      {
        "key": "Yetenek 1",
        "name": "Fist Wind",
        "desc": "Hedef yönde Fist Wind salar, vurduğu düşmanlara 125-225 (+%90 Ekstra Fiziksel Saldırı) Fiziksel Hasar verip 1,5 saniye %30 yavaşlatır ve geri savurur. Fist Wind engele çarpınca patlar, yakındaki düşmanlara 100-175 (+%60 Ekstra Fiziksel Saldırı) Fiziksel Hasar verir..."
      },
      {
        "key": "Yetenek 2",
        "name": "Fist Break",
        "desc": "Hedef yönde atılır, yolundaki düşmanlara 230-330 Fiziksel Hasar verirken 5 saniyelik 350-600 kalkan kazanır. Düşman kahramana çarpınca durur, hafif geri savurur ve arkalarında 4 saniyelik engel oluşturur. Engele çarpan düşmanlara 130-180 Fiziksel Hasar verilir..."
      },
      {
        "key": "Ulti",
        "name": "Fist Crack",
        "desc": "Hedef yönde yumruk yağmuru yapar, 2,5 saniyede vurduğu düşmanlara 9 kez 60-120 Fiziksel Hasar verir (saldırı etkilerini tetikleyebilir). Yumrukların Fist Wind'i engele çarpınca patlar, yakındaki düşmanlara 30-60 Fiziksel Hasar verir..."
      }
    ],
    "build": {
      "spell": "Sıçrama",
      "emblems": [
        "Destek Amblemi",
        "Sağlamlık",
        "Azim",
        "Kuantum Yükü"
      ],
      "items": [
        "Büyü Çizmeleri",
        "Gök Gürültüsü Kemeri",
        "Buz Hakimiyeti",
        "Kehin",
        "Gül Altını Meteor",
        "Bıçak Zırhı"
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
        "key": "Yetenek 1",
        "name": "Cyclone Sweep",
        "desc": "İleri atılırken baltayı savurur ve yavaşlatabilir."
      },
      {
        "key": "Yetenek 2",
        "name": "Soul Consumption",
        "desc": "Çevresinde dönerek hasar verir; vuruş başına can yenilenir."
      },
      {
        "key": "Ulti",
        "name": "Lethal Counter",
        "desc": "Uygulama hasarı verir; düşük canlı hedefleri infaz eder."
      }
    ],
    "build": {
      "spell": "Sıçrama",
      "emblems": [
        "Savaşçı Amblemi",
        "Yırtma",
        "Kan Festivali",
        "Öldürme Coşkusu"
      ],
      "items": [
        "Savaşçı Çizmeleri",
        "Savaş Baltası",
        "Gökyüzü Delen",
        "Kraliçe Kanatları",
        "Buz Hakimiyeti",
        "Gül Altını Meteor"
      ]
    }
  },
  {
    "slug": "bane",
    "name": "Bane",
    "title": "Orman, EXP Koridoru",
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
        "desc": "Her yetenek kullanımında silahına 1 Tidal Energy yükü ekler (en fazla 2). Sonraki Temel Vuruş'ları bir yük tüketir: (+%100 Toplam Fiziksel Saldırı) + hedefin Azami HP'sinin 3,5 (+0,3 x Kahraman Seviyesi) kadarı Fiziksel Hasarı yakındaki düşmanlara verir."
      },
      {
        "key": "Yetenek 1",
        "name": "Crab Claw Cannon",
        "desc": "Hedef yönde Crab Claw Cannon ateşler, vurduğu ilk düşmana 150-350 (+%160 Toplam Fiziksel Saldırı) Fiziksel Hasar verir, sonra arkasındaki rastgele bir düşmana (düşman kahramanlara öncelik) %150-200 hasar verir. Vurulanlar 1 saniye 10 (+%10 Toplam Büyü Gücü)% yavaşlar."
      },
      {
        "key": "Yetenek 2",
        "name": "Ale",
        "desc": "Birasını içer, 200 (+%150 Toplam Büyü Gücü) + kayıp HP'sinin %5-10'u (+%1,5 Toplam Büyü Gücü) kadar HP yeniler ve 2,5 saniyede azalan %50 ek Hareket Hızı kazanır. Tekrar kullanım: hedef yönde zehir tükürür, düşmanlara 250-450 (+%180 Toplam Büyü Gücü) Büyü Hasarı verir (şarj süresiyle %150'ye kadar ölçeklenir)..."
      },
      {
        "key": "Ulti",
        "name": "Deadly Catch",
        "desc": "Hedef yönde köpekbalığı sürüsü çağırır, 600-1000 (+%100 Toplam Fiziksel Saldırı) (+%170 Toplam Büyü Gücü) Büyü Hasarı verir, 0,8 saniye havaya savurur ve %65 yavaşlatır (3 saniyede azalır). Kulelere hasarın %40'ını verir."
      }
    ],
    "build": {
      "spell": "Misilleme",
      "emblems": [
        "Savaşçı Amblemi",
        "Atiklik",
        "Kan Festivali",
        "Zamansal Hüküm"
      ],
      "items": [
        "Büyü Çizmeleri",
        "Starlium Tırpanı",
        "Kan Kanatları",
        "Sonsuz Savaş",
        "Yıkıcı Kükreyiş",
        "Buz Hakimiyeti"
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
        "desc": "Detona veya Barats yetenekleriyle düşmana her hasar verdiğinde 12 saniyelik 1 Big Guy yükü kazanır (en fazla 10). Her yük Detona'nın boyutunu artırır, 4-10 ek Karma Savunma (Detona's Welcome seviyesine göre ölçeklenir) ve %5 ek Dayanıklılık verir. Azami yükte Detona'nın Temel Vuruş'u değişir..."
      },
      {
        "key": "Yetenek 1",
        "name": "Yetenek",
        "desc": "Detona hedef yönde kirli yağı tükürür, yelpaze alanındaki düşmanlara 60-160 (+%7 Toplam HP) Fiziksel Hasar verir. Barats yağı torpille ateşler, alandaki düşmanlara 120-320 (+%200 Toplam Fiziksel Saldırı) Fiziksel Hasar verir..."
      },
      {
        "key": "Yetenek 2",
        "name": "Yetenek 2",
        "desc": "Barats hedef konuma iki füze ateşler, 100-175 (+%75 Toplam Fiziksel Saldırı) Fiziksel Hasar verip 1 saniye %40 yavaşlatır. Füzeler egzozlarından duman çıkarır..."
      },
      {
        "key": "Ulti",
        "name": "Ulti",
        "desc": "Kısa gecikmeyle Detona hedef yönde hücum eder, vurduğu ilk düşmana 120-200 (+%70 Toplam Fiziksel Saldırı) (+%1,2 Toplam HP) Fiziksel Hasar verip onu 1,2 saniye yutup baskılar, sonra dışarı tükürür. Hedef tükürme sonrası düşman kahramana veya duvara çarparsa ek etki oluşur..."
      }
    ],
    "build": {
      "spell": "Sıçrama",
      "emblems": [
        "Savaşçı Amblemi",
        "Heyecan",
        "Kan Festivali",
        "Cesur Saldırı"
      ],
      "items": [
        "Savaş Baltası",
        "Sonsuz Savaş",
        "Kehin",
        "Kraliçe Kanatları",
        "Disiplin Omuzluğu",
        "Parlak Zırh"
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
        "desc": "Baxia Mark kalıcı etkin: alınan nihai hasarı 15 (+1 Kahraman Seviyesi) azaltır. Aynı zamanda yetenekleriyle vurulan düşman kahramanların Kalkanı ve HP Yenilemesi 4 saniye %50 azalır."
      },
      {
        "key": "Yetenek 1",
        "name": "Yetenek 1",
        "desc": "Kalkanına çekilip 9 saniye ileriye hızlanır. Bir birime çarparsa ona ve yakındaki düşmanlara 300-400 (+%60 Toplam Büyü Gücü) Büyü Hasarı verir, hedefi 0,8 saniye sersemletir ve diğer yakındaki düşmanları hafif geri savurur..."
      },
      {
        "key": "Yetenek 2",
        "name": "Shield of Spirit",
        "desc": "Kalkanını ileriye fırlatır, kalkan düşman kahraman/yaratığa çarpınca yok olur; hedefe ve yolundaki minion'lara 180-255 (+%120 Toplam Büyü Gücü) (+hedefin %6 Toplam HP'si) Büyü Hasarı verir, 5 saniye işaretler ve 1 saniye %50 yavaşlatır..."
      },
      {
        "key": "Ulti",
        "name": "Ulti",
        "desc": "Kalkanını öne tutup çılgınca koşmaya başlar, 10 saniye %30 ek Hareket Hızı kazanır ve arkasında lav yolu bırakır. Yoldaki düşmanlar her 0,5 saniyede 40-50 (+%30 Toplam Büyü Gücü) Büyü Hasarı alıp 0,5 saniye %15 yavaşlar..."
      }
    ],
    "build": {
      "spell": "İntikam",
      "emblems": [
        "Tank Amblemi",
        "Sağlamlık",
        "Deneyimli Avcı",
        "Zamansal Hüküm"
      ],
      "items": [
        "Büyü Çizmeleri",
        "Muhafız Miğferi",
        "Disiplin Omuzluğu",
        "Parlayan Asa",
        "Kadim Zırh",
        "Parlak Zırh"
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
        "name": "Pasif",
        "desc": "Dört silahı vardır: Renner, Bennett, Wesker ve Nibiru; her birinin saldırı ve Ulti tarzı farklıdır."
      },
      {
        "key": "Yetenek 1",
        "name": "Masterful GunnerMorph",
        "desc": "Pasif: Beatrix aynı anda 2 silah taşıyabilir ve Fiziksel Saldırısı 5-30 artar. Aktif: 0,6 saniyede sırtındaki ikincil silahla ana silahını değiştirir, tamamen yeni bir saldırı ve Ulti tarzı kazanır."
      },
      {
        "key": "Yetenek 2",
        "name": "Tactical Reposition",
        "desc": "Silaha göre yer değiştirir: Renner'da bırakıp ileriye yuvarlanır, Bennett'ta ileriye sıçrar, Wesker'da yanlara yuvarlanır, Nibiru'da ileriye kayar ve mevcut silahı tamamen yeniden doldurur."
      },
      {
        "key": "Ulti",
        "name": "Ulti",
        "desc": "Kullandığı silaha göre değişir: Renner, Bennett, Wesker veya Nibiru'nun kendi Ulti'sini ateşler."
      }
    ],
    "build": {
      "spell": "Sıçrama",
      "emblems": [
        "Nişancı Amblemi",
        "Yırtma",
        "Silah Ustası",
        "Savaş Çığlığı"
      ],
      "items": [
        "Çevik Çizmeler",
        "Altın Asa",
        "Avcı Saldırısı",
        "Yıkıcı Kükreyiş",
        "Umutsuzluk Kılıcı",
        "Deniz Teber"
      ]
    }
  },
  {
    "slug": "belerick",
    "name": "Belerick",
    "title": "Dolaşım",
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
        "desc": "Belerick'e her 50 hasarda, %25 şansla en yakındaki düşman birime vurur: 55 (+5 x Kahraman Seviyesi) + Azami HP'sinin %1,8'i (seviyeye göre ölçeklenir) Büyü Hasarı verir. 0,4 saniyede en fazla 1 kez tetiklenir. Ekipman ve Amblem'den gelen HP'si %30 artar."
      },
      {
        "key": "Yetenek 1",
        "name": "Ancient Seed",
        "desc": "Belirtilen yönde sarmaşıklar salar, yolundaki düşmanlara 200 (+%50 Toplam Büyü Gücü) Büyü Hasarı verip %25 yavaşlatır. Yolda Ancient Seed bırakır; 1 saniye sonra yollarındaki düşmanlara 200 (+%50 Toplam Büyü Gücü) Büyü Hasarı verip 1,2 saniye kışkırtır..."
      },
      {
        "key": "Yetenek 2",
        "name": "Yetenek 2",
        "desc": "Hareket Hızını %80 artırır ve sonraki Temel Vuruş'unu güçlendirir (Hareket Hızı kazancı 2 saniyede azalır). Güçlendirilmiş vuruş 300 (+%60 Toplam Büyü Gücü) Büyü Hasarı verip hedefi 1,4 saniye %60 yavaşlatır. Belerick ayrıca 240 + Azami HP'sinin %10'u kadar HP yeniler."
      },
      {
        "key": "Ulti",
        "name": "Wrath of Dryad",
        "desc": "Etrafına yayılan sarmaşıklar çıkarır, alandaki düşmanlara 4 kez 100 (+%30 Toplam Büyü Gücü) Büyü Hasarı verip 1,5 saniye kışkırtır."
      }
    ],
    "build": {
      "spell": "Misilleme",
      "emblems": [
        "Tank Amblemi",
        "Canlılık",
        "Azim",
        "Cesur Saldırı"
      ],
      "items": [
        "Hızlı Çizmeler",
        "Parlak Zırh",
        "Kadim Zırh",
        "Buz Hakimiyeti",
        "Bıçak Zırhı",
        "Ölümsüzlük"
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
        "desc": "Temel Vuruş butonunu basılı tuttuğunda Swordout durumuna girip Sword Intent şarj eder. Tam şarjda bırakılırsa baktığı yönde Swordout Slash kullanıp ileriye atılır, yolundaki düşmanlara (+%215 Toplam Fiziksel Saldırı) Fiziksel Hasar verir..."
      },
      {
        "key": "Yetenek 1",
        "name": "Phantom Slash",
        "desc": "Hızla geri çekilir ve önünde gölge bırakır. Kısa gecikmeyle gölgesi yelpaze alanında ileriye keser, 200-360 (+%75 Toplam Fiziksel Saldırı) Fiziksel Hasar verip 0,5 saniye %60 yavaşlatır. Aynı anda Benedetta ileriye atılıp keser: 75-175 (+%100 Toplam Fiziksel Saldırı) Fiziksel Hasar verir..."
      },
      {
        "key": "Yetenek 2",
        "name": "An Eye for An Eye",
        "desc": "Silahını kaldırıp savunur, 0,8 saniye Kontrol Bağışıklığı kazanıp her kaynaktan gelen hasarı engeller. Sonra belirtilen yönde saplar, 300-450 (+%80 Toplam Fiziksel Saldırı) Fiziksel Hasar verir. Savunma sırasında hasarı başarıyla savarsa tam Sword Intent kazanır..."
      },
      {
        "key": "Ulti",
        "name": "Ulti",
        "desc": "Alecto'yu sıkıp ileriye atılır (atılma sırasında hedef alınamaz), kısa gecikmeyle keser ve yol boyunca Sword Intent'i patlatır. 2,5 saniyede Sword Intent toplam 1560-2080 (+%1105 Ekstra Fiziksel Saldırı) hasara kadar çıkar..."
      }
    ],
    "build": {
      "spell": "Taşlaştırma",
      "emblems": [
        "Suikastçı Amblemi",
        "Yırtma",
        "Usta Suikastçı",
        "Ölümcül Tutuşturma"
      ],
      "items": [
        "Heptaseas Kılıcı",
        "Umutsuzluk Kılıcı",
        "Sonsuz Savaş",
        "Avcı Saldırısı",
        "Yıkıcı Kükreyiş",
        "Deniz Teber"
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
        "desc": "Temel Vuruş şarjı sırasında hareket edebilir (yetenek kullanımı şarjı böler); karşılığında animasyonu daha uzun ve Saldırı Hızı daha düşüktür. Her Temel Vuruş (+45 x Kahraman Seviyesi) (+%140 Toplam Fiziksel Saldırı) Fiziksel Hasar verir..."
      },
      {
        "key": "Yetenek 1",
        "name": "Abyss Impact",
        "desc": "Belirtilen yönde şok dalgası yollar, 150-550 (+%170 Toplam Fiziksel Saldırı) Fiziksel Hasar verir, 1,2 saniye %30 yavaşlatır ve 1 Abyss Mark yükü uygular. Dalgayken vurduğu her düşman için %10 ek hasar, %5 ek yavaşlatma ve ek işaret verir..."
      },
      {
        "key": "Yetenek 2",
        "name": "Corrosive Strike",
        "desc": "Bir düşmana atılır, hedefe 200-350 (+%70 Toplam Fiziksel Saldırı) Fiziksel Hasar verip 0,8 saniye sersemletir ve 1 Abyss Mark yükü uygular."
      },
      {
        "key": "Ulti",
        "name": "Ulti",
        "desc": "8 yard içindeki tüm hedeflere kilitlenir, 340-580 (+%180 Ekstra Fiziksel Saldırı) Fiziksel Hasar verir. Hedefin Abyss Mark'ı varsa tüm işaretler sıfırlanır, 136-232 (+%72 Ekstra Fiziksel Saldırı) (+hedefin Azami HP'sine göre) ek hasar verir..."
      }
    ],
    "build": {
      "spell": "Sıçrama",
      "emblems": [
        "Suikastçı Amblemi",
        "Heyecan",
        "Silah Ustası",
        "Kuantum Yükü"
      ],
      "items": [
        "Heptaseas Kılıcı",
        "Yıkıcı Silah",
        "Sağlam Çizmeler",
        "Gökyüzü Delen",
        "Avcı Saldırısı",
        "Büyük Ejderha Mızrağı"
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
        "desc": "Yetenekleriyle her hasarda %2 ek Kritik Şansı kazanır (en fazla 10 yük). Fiziksel Saldırısı yüksektir ama tüm kaynaklardan gelen Saldırı Hızının sadece %80'ini kazanır."
      },
      {
        "key": "Yetenek 1",
        "name": "Volley Shot",
        "desc": "Sonraki Temel Vuruş'unda Powerball'u tekmeler, hedefe 145-320 (+%100 Toplam Fiziksel Saldırı) Fiziksel Hasar verip 0,5 saniye %30 yavaşlatır. Powerball geri sekip yere düşer; Bruno veya müttefikleri onu alabilir, ardından bir güçlendirilmiş Temel Vuruş daha yapabilir."
      },
      {
        "key": "Yetenek 2",
        "name": "Flying Tackle",
        "desc": "Hedef yönde kayarak müdahale eder, yolundaki düşmanlara 140-265 (+%40 Toplam Fiziksel Saldırı) Fiziksel Hasar verip 0,5 saniye sersemletir. Powerball geri sekerek geliyorsa onu da kendine çeker."
      },
      {
        "key": "Ulti",
        "name": "Worldie",
        "desc": "Energy Ball'u hedef düşman kahramana tekmeler, 250-450 (+%83 Toplam Fiziksel Saldırı) Fiziksel Hasar verip geri savurur. Top yakındaki düşmanlar arasında 10 kez sekerek her seferinde 150-270 (+%50 Toplam Fiziksel Saldırı) Fiziksel Hasar verir ve Fiziksel Savunmayı 8 saniye %4-%8 azaltır..."
      }
    ],
    "build": {
      "spell": "Kalkan (Aegis)",
      "emblems": [
        "Nişancı Amblemi",
        "Ölümcül",
        "Azim",
        "Kuantum Yükü"
      ],
      "items": [
        "Haas Pençeleri",
        "Şeytan Çizmeleri",
        "Berserker Öfkesi",
        "Yıkıcı Silah",
        "Rüzgar Konuşmacısı",
        "Doğa Rüzgarı"
      ]
    }
  },
  {
    "slug": "carmilla",
    "name": "Carmilla",
    "title": "Dolaşım",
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
        "desc": "Bir düşman kahramana hasar verdikçe ondan 7-11 Fiziksel Savunma ve Büyü Savunması çalar (seviyeye göre ölçeklenir). Çalınan savunma 5 kez birikip 5 saniye sürer. Aynı düşman kahramandan savunma 5 saniyede birden fazla çalınamaz."
      },
      {
        "key": "Yetenek 1",
        "name": "Crimson Flower",
        "desc": "Çevresinde 5 saniye dönen iki Crimson Flower çağırır; her vuruşta 100-200 (+%50 Toplam Büyü Gücü) Büyü Hasarı verip 0,8 saniye %10 yavaşlatır (yavaşlatma %50'ye kadar birikir). Çiçeklerin dönüş hızı her vuruşta artar."
      },
      {
        "key": "Yetenek 2",
        "name": "BloodbathSpeed Up",
        "desc": "Bloodbath Energy biriktirir, 4,5 saniyede azalan %70 Hareket Hızı kazanır. Tekrar kullanım: biriken enerjiyi hedef düşman kahraman/yaratığa salar, 150-300 (+%120 Toplam Büyü Gücü) Büyü Hasarı verip 0,6 saniye sersemletir. Hasar ve sersemletme süresi biriken miktarla ölçeklenir."
      },
      {
        "key": "Ulti",
        "name": "Curse of Blood",
        "desc": "Hedef konuma Curse of Blood uygular, vurulanları %50 yavaşlatır. 0,8 saniye sonra hâlâ alandakiler 450-750 (+%130 Toplam Büyü Gücü) Büyü Hasarı alır, 1 saniye hareketsiz kalır, %30 yavaşlar ve 5 saniye bağlanır. Bağlı düşman hasar alınca ek etki oluşur..."
      }
    ],
    "build": {
      "spell": "",
      "emblems": [
        "Tank Amblemi",
        "Atiklik",
        "Vahşi Doğanın Kutsaması",
        "Sarsıcı Patlama"
      ],
      "items": [
        "Hızlı Çizmeler",
        "Gök Gürültüsü Kemeri",
        "Lanetli Miğfer",
        "Buz Hakimiyeti",
        "Disiplin Omuzluğu",
        "Ölümsüzlük"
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
        "desc": "Azami Mana'sını 10 artırır ve yeteneğinin vurduğu her düşman hedef için aynı miktarda Mana yeniler (1 saniye bekleme süresi). Daha yüksek Azami Mana ve Mana Yenilemesine sahiptir, yetenek hasarı Azami Mana'sına göre ölçeklenir."
      },
      {
        "key": "Yetenek 1",
        "name": "Bat Impact",
        "desc": "Belirtilen yönde dev yarasa daldırır, yolundaki düşmanlara 100-250 (+%80 Toplam Büyü Gücü) (+%5 Toplam Mana) Büyü Hasarı verir. Yarasa varış noktasında kalıp ikinci saldırı yapar: düşmanlara 200-500 (+%160 Toplam Büyü Gücü) (+%10 Toplam Mana) Büyü Hasarı verip ek etki tetikler..."
      },
      {
        "key": "Yetenek 2",
        "name": "Sanguine Claws",
        "desc": "Belirtilen konuma bir çift pençe çağırır. Kısa gecikmeyle pençeler birbirine hareket edip yolundaki düşmanları merkeze çeker, 200-300 (+%45 Toplam Büyü Gücü) (+%1,2 Toplam Mana) Büyü Hasarı verip 1 saniye hareketsiz bırakır."
      },
      {
        "key": "Ulti",
        "name": "Bats Feast",
        "desc": "6 saniye Blood Demon gücünü salar, Hareket Hızını %60 artırır (1,5 saniyede hızla azalır) ve yavaşlatmaya bağışıklık kazanır. Aynı anda yakındaki düşmanlara 40 kan enerjisi ışını ateşler, her biri 35-45 (+%8 Toplam Büyü Gücü) (+%0,3 Toplam Mana) Büyü Hasarı verip %3 yavaşlatır (üst üste birikir)..."
      }
    ],
    "build": {
      "spell": "Sürat",
      "emblems": [
        "Suikastçı Amblemi",
        "Kirli Öfke",
        "Azim",
        "İlham"
      ],
      "items": [
        "Şeytan Çizmeleri",
        "Kader Saati",
        "Parlayan Asa",
        "Dilek Feneri",
        "İlahi Glaive",
        "Buz Kraliçesi Asası"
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
        "desc": "Bir düşmana her hasar verdiğinde hedefe işaret bırakır. Her işaret hedefin Hareket Hızını %1 azaltır, %20'ye kadar birikir."
      },
      {
        "key": "Yetenek 1",
        "name": "Starmoon Shockwave",
        "desc": "Hedef yönde enerji küresi gönderir, yolundaki düşmanlara 350-500 (+%130 Toplam Büyü Gücü) Büyü Hasarı verip 1,5 saniye %10 yavaşlatır. Crescent Moon: 4 ek enerji küresi daha gönderir, her biri %20 hasar verir; yavaşlatma %20'ye kadar birikir."
      },
      {
        "key": "Yetenek 2",
        "name": "Crescent Moon",
        "desc": "Crescent Moon'u çağırır, kalıcı 300-500 (+%150 Toplam Büyü Gücü) kalkan ve %10 Hareket Hızı kazanır (kalkan yok olana kadar sürer). Her yetenek kullanımında ayrıca 2,5 saniyede azalan %50 Hareket Hızı kazanır. Crescent Moon, Temel Vuruş'larının ek hasar vermesini sağlar..."
      },
      {
        "key": "Ulti",
        "name": "Meteor Shower",
        "desc": "4 saniyede hedef yönde 30 meteor ateşler, her biri vurduğu ilk düşmana 60 (+%33 Toplam Büyü Gücü) Büyü Hasarı verir. Minion ve yaratıklara %100 ek hasar verir, süre boyunca %10 Hareket Hızı kazanır. Crescent Moon da meteorlar ateşler..."
      }
    ],
    "build": null
  },
  {
    "slug": "chip",
    "name": "Chip",
    "title": "Dolaşım",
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
        "name": "Pasif",
        "desc": "Savaş dışı kaldığında cips yemeye başlar; bir paketi bitirdiğinde 5 ısırık sonunda 150 + %45 HP yeniler. Bir paket yedikten sonra 5 saniye tekrar yiyemez."
      },
      {
        "key": "Yetenek 1",
        "name": "Crash Course",
        "desc": "Hovercraft'ını yere çarpar, 220-370 + hedefin Azami HP'sine eşit Büyü Hasarı verir ve vurulan düşman kahramanlara Chip's Mark uygular. Düşman kahramana vurursa 300-800 (+%60 Toplam Büyü Gücü) kalkan kazanır (ekstra enerji kahraman başına %20 artar). Sonraki Temel Vuruş'u menzilli olur ve..."
      },
      {
        "key": "Yetenek 2",
        "name": "Yetenek 2",
        "desc": "2 saniye ileriye koşar, hız kazanarak %65 ek Hareket Hızı'na ulaşır ve azami hızı 2 saniye korur. Sonraki Temel Vuruş'u düşmana hücum etmesini sağlar, 200-300 (+%30 Toplam Büyü Gücü) Büyü Hasarı verip geri savurur..."
      },
      {
        "key": "Ulti",
        "name": "ShortcutTeleport",
        "desc": "Ana Portalı bir düşman kahramana bırakır, 200-300 (+%60 Toplam Büyü Gücü) Büyü Hasarı verip 2,5 saniye %30 yavaşlatır. Aynı anda Chip'e 8 birimden uzak müttefik kahramanların yakınına ve müttefik Üssün arkasına Bağlantı Portalları oluşturur..."
      }
    ],
    "build": null
  },
  {
    "slug": "chou",
    "name": "Chou",
    "title": "EXP Koridoru, Dolaşım",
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
        "desc": "5 birim yol aldıktan sonra sonraki Temel Vuruş'u %180 hasar verir (kritik yapamaz), hedefi kısa süre %80 yavaşlatır ve Fiziksel Savunmasını 3 saniye 10 (+1 x Kahraman Seviyesi) azaltır (en fazla 2 yük)."
      },
      {
        "key": "Yetenek 1",
        "name": "Jeet Kune Do",
        "desc": "Hedef yönde vurur, vurduğu düşmanlara 180 (+%70 Toplam Fiziksel Saldırı) Fiziksel Hasar verir. Bekleme süresine girmeden 3 kez kullanılabilir; 3. kullanımda düşmanları havaya savurur. 3. kullanımla düşman kahramana vurmak Shunpo'nun bekleme süresini sıfırlar."
      },
      {
        "key": "Yetenek 2",
        "name": "ShunpoMobilityChou charges in the target direction gaining",
        "desc": "Hedef yönde hücum eder, Kontrol Bağışıklığı ve 200 (+%200 Ekstra Fiziksel Saldırı) Fiziksel Hasar kalkanı kazanır."
      },
      {
        "key": "Ulti",
        "name": "The Way of Dragon",
        "desc": "Hedef düşman kahramana döner tekme atar, 400 (+%200 Ekstra Fiziksel Saldırı) Fiziksel Hasar verip geri savurur. Yeteneği tekrar kullanırsa hedefi takip eder, toplam 480 (+%220 Ekstra Fiziksel Saldırı) Fiziksel Hasar verir."
      }
    ],
    "build": {
      "spell": "Sıçrama",
      "emblems": [
        "Suikastçı Amblemi",
        "Heyecan",
        "Usta Suikastçı",
        "Ölümcül Tutuşturma"
      ],
      "items": [
        "Çizmeler",
        "Heptaseas Kılıcı",
        "Umutsuzluk Kılıcı",
        "Yıkıcı Kükreyiş",
        "Sonsuz Savaş",
        "Avcı Saldırısı"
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
        "name": "Pasif",
        "desc": "Hasar verdikçe Delight yükü kazanır; her yük Hareket Hızını ve Spell Vamp'i %0,75 artırır (en fazla 10 yük), tam yükte etkiler iki katına çıkar."
      },
      {
        "key": "Yetenek 1",
        "name": "Yetenek 1",
        "desc": "Yo-Yo'yu kullanarak menzildeki en yakındaki düşmana (kahramanlara öncelik) 3,5 saniye sürekli saldırır, en fazla 10 vuruş yapar ve vuruş başına 60-85 + hedefin Azami HP'sinin %3-4,5'i (+%1,2 Ekstra Fiziksel Saldırı) Fiziksel Hasar verir. Bu sırada hareket edebilir ve diğer yetenekleri kullanabilir. Hedef yoksa..."
      },
      {
        "key": "Yetenek 2",
        "name": "Buoyant Bounce",
        "desc": "Hedef konuma sıçrar. Herhangi bir birimin (Kule ve Üs hariç) üzerine inerse joystick yönünde tekrar sıçrayabilir. İlk sıçramada düşmana inerse ona 200-300 (+%40 Toplam Fiziksel Saldırı) Fiziksel Hasar verir."
      },
      {
        "key": "Ulti",
        "name": "Curtain Call",
        "desc": "Yo-Yo'yu hedef düşman kahramana fırlatıp onu yakındaki başka bir düşman kahramana bağlar, 100 (+%10 Toplam Fiziksel Saldırı) Fiziksel Hasar verir, %30 yavaşlatır ve onları birbirine çeker. Bu sırada Cici Yo-Yo Blitz'i iki bağlı hedefe aynı anda kullanabilir. Sadece biri menzildeyse..."
      }
    ],
    "build": {
      "spell": "",
      "emblems": [
        "Savaşçı Amblemi",
        "Atiklik",
        "Kan Festivali",
        "Kirli Öfke"
      ],
      "items": [
        "Hızlı Çizmeler",
        "Gökyüzü Delen",
        "Savaş Baltası",
        "Avcı Saldırısı",
        "Kış Tacı",
        "Yıkıcı Kükreyiş"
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
        "desc": "Claude'un her Temel Vuruş'unda Dexter ek saldırı yapar, aynı hedefe 20 (+%35 Toplam Fiziksel Saldırı) Fiziksel Hasar verir. Dexter'ın Temel Vuruş'u Claude'un saldırı etkilerini %30 etkinlikle tetikleyebilir."
      },
      {
        "key": "Yetenek 1",
        "name": "Art of Thievery",
        "desc": "Öndeki yelpaze alanındaki düşmanlara saldırır, 160-285 (+%40 Toplam Fiziksel Saldırı) Fiziksel Hasar verip Hareket Hızını %20, Saldırı Hızını %10 azaltır. Vurulan her hedef için 6 saniye %3 ek Hareket ve Saldırı Hızı kazanır (düşman kahramanda iki katı, en fazla 5 yük)."
      },
      {
        "key": "Yetenek 2",
        "name": "Battle Mirror ImageSummon",
        "desc": "Belirtilen konuma Dexter'ın ayna görüntüsünü bırakır; görüntü 5,5 saniye otomatik düşmanlara saldırır. Claude tekrar aktive ederse görüntüyle yer değiştirir. Dexter'ın Temel Vuruş'u 20 (+%35 Toplam Fiziksel Saldırı) Fiziksel Hasar verir ve saldırı etkilerini tetikleyebilir."
      },
      {
        "key": "Ulti",
        "name": "Blazing Duet",
        "desc": "Claude ve Dexter 3 saniye yakındaki düşmanlara hızla ateş eder, her atışta en fazla iki hedefe 100-130 (+%10 Toplam Fiziksel Saldırı) Fiziksel Hasar verir. Temel Vuruş etkilerinden yararlanır ve 20 (+%3 Toplam Fiziksel Saldırı) hasarı emen kalkan kazanır."
      }
    ],
    "build": {
      "spell": "Sıçrama",
      "emblems": [
        "Savaşçı Amblemi",
        "Heyecan",
        "Usta Suikastçı",
        "Kuantum Yükü"
      ],
      "items": [
        "Sağlam Çizmeler",
        "Şeytan Avcısı Kılıcı",
        "Altın Asa",
        "Korozyon Tırpanı",
        "Yıkıcı Silah",
        "Doğa Rüzgarı"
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
        "desc": "Her yetenek kullanımından sonra 4 saniye içindeki sonraki Temel Vuruş'u bir sıra düşmanı delip geçer, 150 (+%100 Toplam Fiziksel Saldırı) Fiziksel Hasar verir. Bu hasar saldırı etkilerini tetikleyebilir, Fiziksel Saldırıdan etkilenen kısmı kritik yapabilir."
      },
      {
        "key": "Yetenek 1",
        "name": "Quick Draw",
        "desc": "Hedef yönde hızla 5 mermi ateşler, her biri vurduğu düşmana 250-400 (+%85 Toplam Fiziksel Saldırı) Fiziksel Hasar verir. Mermiler yelpaze alanda düşmanlara eşit yayılır; birden çok mermiye vurulanlar ilk mermiden sonra %30-50 hasar alır."
      },
      {
        "key": "Yetenek 2",
        "name": "Trapping Recoil",
        "desc": "Hedef yönde tuzak ağı ateşler, hafif geriye sıçrarken vurduğu ilk düşmana 140-240 (+%30 Toplam Fiziksel Saldırı) (+%150 Toplam Büyü Gücü) Fiziksel Hasar verip 1,2 saniye hareketsiz bırakır. Düşmana isabet ettirmek bu yeteneğin bekleme süresini %40 azaltır."
      },
      {
        "key": "Ulti",
        "name": "Grenade Bombardment",
        "desc": "Hedef yönde el bombası fırlatır, vurduğu ilk düşmanda patlayarak 280-400 (+%100 Toplam Fiziksel Saldırı) Fiziksel Hasar verip 1,2 saniye %25 yavaşlatır. Her 12-10 saniyede bir bomba yükü kazanır (en fazla 5)."
      }
    ],
    "build": {
      "spell": "Sıçrama",
      "emblems": [
        "Nişancı Amblemi",
        "Yırtma",
        "Silah Ustası",
        "Kuantum Yükü"
      ],
      "items": [
        "Sonsuz Savaş",
        "Sağlam Çizmeler",
        "Heptaseas Kılıcı",
        "Berserker Öfkesi",
        "Umutsuzluk Kılıcı",
        "Büyük Ejderha Mızrağı"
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
        "desc": "Yetenekleriyle bir düşmana her vuruşunda tüm yeteneklerinin bekleme süreleri 0,5 saniye azalır."
      },
      {
        "key": "Yetenek 1",
        "name": "Stardust Shock",
        "desc": "İki Stardust Disk'i gönderir, her biri yolundaki düşmanlara 275-400 (+%60 Toplam Büyü Gücü) Büyü Hasarı verir."
      },
      {
        "key": "Yetenek 2",
        "name": "Yetenek 2",
        "desc": "Çevresine Starlit Sphere'lar çağırır ve 2 saniye %30 Hareket Hızı kazanır. Küreler yakındaki düşmanları otomatik bulur (düşman kahramanlara öncelik), çarpınca patlayarak 200-350 (+%50 Toplam Büyü Gücü) Büyü Hasarı verir. Birden çok küreye vurulanlar azaltılmış hasar alır..."
      },
      {
        "key": "Ulti",
        "name": "Ulti",
        "desc": "Bir Planetary Sphere oluşturup hedef düşman kahraman/yaratığa gönderir, 500-800 (+%220 Toplam Büyü Gücü) Büyü Hasarı verip seyahat mesafesine göre 1-2 saniye hareketsiz bırakır."
      }
    ],
    "build": {
      "spell": "Sıçrama",
      "emblems": [
        "Büyücü Amblemi",
        "Atiklik",
        "Kan Festivali",
        "Zamansal Hüküm"
      ],
      "items": [
        "Büyü Çizmeleri",
        "Büyülü Muska",
        "Kraliçe Kanatları",
        "Yoğun Enerji",
        "Kaba Kuvvet Göğüslüğü",
        "Kader Saati"
      ]
    }
  },
  {
    "slug": "diggie",
    "name": "Diggie",
    "title": "Dolaşım",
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
        "desc": "Öldüğünde zamanı geri sarar ve yumurta formuna döner; bu formda hareket etmeye devam edebilir ve yeni yetenek seti kazanır. Yumurta formunda hedef alınamaz ve bir süre sonra dirilir."
      },
      {
        "key": "Yetenek 1",
        "name": "Yetenek 1",
        "desc": "Yumurta formundaki yeteneği (kaynak açıklamada ayrıntı verilmiyor)."
      },
      {
        "key": "Yetenek 2",
        "name": "Yetenek 2",
        "desc": "Yumurta formundaki yeteneği (kaynak açıklamada ayrıntı verilmiyor)."
      },
      {
        "key": "Ulti",
        "name": "Ulti",
        "desc": "Yumurta formundaki Ulti'si (kaynak açıklamada ayrıntı verilmiyor)."
      }
    ],
    "build": {
      "spell": "Yeniden Canlandırma",
      "emblems": [
        "Destek Amblemi",
        "İlham",
        "Odaklanma İşareti",
        "Toparlan"
      ],
      "items": [
        "Büyü Çizmeleri",
        "Büyülü Muska",
        "Parlayan Asa",
        "Dahi Asası",
        "Muhafız Miğferi",
        "Ölümsüzlük"
      ]
    }
  },
  {
    "slug": "dyrroth",
    "name": "Dyrroth",
    "title": "EXP Koridoru, Orman",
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
        "desc": "Öfke (Rage) %50'ye ulaştığında Burst Strike ve Spectre Step güçlenir."
      },
      {
        "key": "Yetenek 1",
        "name": "Burst Strike",
        "desc": "Belirtilen yönde patlama saldırısı yapar. Her patlama düşmanlara 200-450 (+%60 Ekstra Fiziksel Saldırı) Fiziksel Hasar verip 1,5 saniye %25 yavaşlatır (aynı hedefe karşı hasar azalır, minion'lara sadece %75). Abyss Enhanced: Burst Strike daha uzun menzilli olur, orijinalin %140'ı hasar verir..."
      },
      {
        "key": "Yetenek 2",
        "name": "Spectre Step",
        "desc": "Belirtilen yönde atılır. [Minion olmayan] hedefe çarpınca durur, düşmanlara 230-355 (+%60 Ekstra Fiziksel Saldırı) Fiziksel Hasar verir. Tekrar kullanırsa hedefe kilitlenip Fatal Strike yapar, toplam 345-570 (+%120 Ekstra Fiziksel Saldırı) Fiziksel Hasar verir. Düşman..."
      },
      {
        "key": "Ulti",
        "name": "Abysm Strike",
        "desc": "Kısa gecikmeyle (kesilemez) hedef yönde yıkıcı vuruş yapar, yolundaki düşmanlara 650-1250 (+%250 Ekstra Fiziksel Saldırı) (+düşmanların %20 Kayıp HP'si) Fiziksel Hasar verip 0,8 saniye %55 yavaşlatır."
      }
    ],
    "build": {
      "spell": "İntikam",
      "emblems": [
        "Savaşçı Amblemi",
        "Heyecan",
        "Kan Festivali",
        "Cesur Saldırı"
      ],
      "items": [
        "Sağlam Çizmeler",
        "Savaş Baltası",
        "Avcı Saldırısı",
        "Heptaseas Kılıcı",
        "Yıkıcı Kükreyiş",
        "Ölümsüzlük"
      ]
    }
  },
  {
    "slug": "edith",
    "name": "Edith",
    "title": "EXP Koridoru, Dolaşım",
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
        "desc": "Her yetenek kullanımında Edith ve Phylax 3 saniye Overloaded olur; bu sırada tüm Temel Vuruş'lar (+%30 Toplam Büyü Gücü) (+hedefin %4-8 Toplam HP'si) ek Büyü Hasarıyla zincir yıldırım tetikler (en fazla 4 düşman). Zincir yıldırımın minion'lara hasarı %150'ye çıkar."
      },
      {
        "key": "Yetenek 1",
        "name": "Yetenek 1",
        "desc": "Phylax ve Edith formlarının yeteneği (kaynakta ayrıntı verilmiyor)."
      },
      {
        "key": "Yetenek 2",
        "name": "Yetenek 2",
        "desc": "Phylax ve Edith formlarının yeteneği (kaynakta ayrıntı verilmiyor)."
      },
      {
        "key": "Ulti",
        "name": "Primal WrathMorph",
        "desc": "Pasif: Phylax içindeyken Edith aldığı hasara göre (hasar azaltmadan önce hesaplanır) Wrath biriktirir. Aktif: Kendini Phylax'tan ileriye fırlatır, yakındaki düşmanları geri savurur; sonra uçar ve menzilli Temel Vuruş'lar yapabilir, her biri 35-65 (+%75 Toplam Fiziksel Saldırı) (+%25 Toplam...) hasar verir..."
      }
    ],
    "build": {
      "spell": "Sıçrama",
      "emblems": [
        "Tank Amblemi",
        "Atiklik",
        "Kan Festivali",
        "Sarsıcı Patlama"
      ],
      "items": [
        "Hızlı Çizmeler",
        "Gök Gürültüsü Kemeri",
        "Buz Hakimiyeti",
        "Starlium Tırpanı",
        "Bıçak Zırhı",
        "Buz Kraliçesi Asası"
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
        "desc": "Stardust ve Frostmoon'u kullanır: Stardust Fiziksel Hasar, Frostmoon Büyü Hasarı verir ve hedefe Frostmoon hasarının %135'ine eşit kalkan kazandırır. Her Temel Vuruş (+%100 Toplam Fiziksel Saldırı) Fiziksel Hasar ve 100 (+%75 Toplam Büyü Gücü) Büyü Hasarı verir. Esmeralda'nın verdiği hasar..."
      },
      {
        "key": "Yetenek 1",
        "name": "Frostmoon Shield",
        "desc": "4 saniye 300-750 (+%150 Toplam Büyü Gücü) kalkan ve süresi hızla azalan %40 Hareket Hızı kazanır. Aynı anda yakındaki düşmanların kalkanlarını kademeli olarak kendi kalkanına dönüştürür, üst sınır Azami HP'sinin %50'sidir."
      },
      {
        "key": "Yetenek 2",
        "name": "Stardust Dance",
        "desc": "Stardust ve Frostmoon'u savurur, yakındaki düşmanlara 240-440 (+%60 Toplam Fiziksel Saldırı) Fiziksel Hasar ve 300-550 (+%120 Toplam Büyü Gücü) Büyü Hasarı verir. Kahramana hasar verdikçe Frostmoon Shield bekleme süresi 1,5 saniye azalır (kahraman olmayana 0,5 saniye) ve..."
      },
      {
        "key": "Ulti",
        "name": "Falling Starmoon",
        "desc": "Astrospace gücünü iki silahında birleştirir. Yetenek ne kadar uzun süre kanallanırsa atış menzili uzar. Tekrar kullanım: Stardust'u hedef konuma atar, 350-650 (+%90 Toplam Fiziksel Saldırı) Fiziksel Hasar verir, sonra hedef konuma blink yapıp Frostmoon'u kullanır..."
      }
    ],
    "build": {
      "spell": "Sıçrama",
      "emblems": [
        "Büyücü Amblemi",
        "Fırsat Avcısı",
        "Heyecan",
        "Ölümcül Tutuşturma"
      ],
      "items": [
        "Gizemli Çizmeler",
        "Kader Saati",
        "Dahi Asası",
        "Kış Tacı",
        "Geçip Giden Zaman",
        "Kehin"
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
        "key": "Yetenek 1",
        "name": "Moonlight Immersion",
        "desc": "Bağlantı kurduğu müttefiki zamanla iyileştirir."
      },
      {
        "key": "Yetenek 2",
        "name": "Domain of Moon Goddess",
        "desc": "Ay alanı oluşturur; yavaşlatma ve sessizlik uygular."
      },
      {
        "key": "Ulti",
        "name": "Blessing of Moon Goddess",
        "desc": "İyileştirmeyi güçlendirir ve takımı toparlar."
      }
    ],
    "build": {
      "spell": "Yeniden Canlandırma",
      "emblems": [
        "Destek Amblemi",
        "Kuantum Yükü",
        "İlham",
        "Toparlan"
      ],
      "items": [
        "Şeytan Çizmeleri",
        "Gök Gürültüsü Kemeri",
        "Vaha Matarası",
        "Geçip Giden Zaman",
        "Kutsal Kristal",
        "Kan Kanatları"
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
        "key": "Yetenek 1",
        "name": "Forked Lightning",
        "desc": "İleri yıldırım gönderir, yakındaki rakiplere de sıçrayabilir."
      },
      {
        "key": "Yetenek 2",
        "name": "Stun",
        "desc": "Hedefi kısa süre sersemletir."
      },
      {
        "key": "Ulti",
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
        "desc": "Savaşta uçuş hızına göre ölçeklenen %10-%20 ek hasar verir ve her saldırıda hedefe 1 Prey Mark uygular (en fazla 2). İşaretli düşman kahramana sonraki yetenek vuruşları yük başına 7 enerji yeniler. Birden çok hedefe vurursa enerji yenilemesi azalır..."
      },
      {
        "key": "Yetenek 1",
        "name": "Tornado Strike",
        "desc": "Bıçaklarını döndürür, yakındaki düşmanlara 300-540 (+%80 Toplam Fiziksel Saldırı) Fiziksel Hasar verir."
      },
      {
        "key": "Yetenek 2",
        "name": "Steel Cable",
        "desc": "Hedef yönde kablo ateşler, ilk çarptığı engele çekilir. Enerjisi bitene kadar 2 saniye içinde tekrar kullanabilir; her başarılı kullanım enerji maliyetini 2 azaltır. Uçuş sırasında düşmana çarparsa otomatik Tornado Strike yapar..."
      },
      {
        "key": "Ulti",
        "name": "Cut Throat",
        "desc": "Bıçaklarıyla hedef düşman kahraman/yaratığa sıçrar, 500-860 (+%240 Ekstra Fiziksel Saldırı) Fiziksel Hasar verir. Hedefin her Prey Mark yükü bu hasarı %20 artırır."
      }
    ],
    "build": {
      "spell": "Buz İntikamı",
      "emblems": [
        "Suikastçı Amblemi",
        "Yırtma",
        "Usta Suikastçı",
        "Ölümcül Tutuşturma"
      ],
      "items": [
        "Sağlam Çizmeler",
        "Heptaseas Kılıcı",
        "Avcı Saldırısı",
        "Yıkıcı Kükreyiş",
        "Umutsuzluk Kılıcı",
        "Gül Altını Meteor"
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
        "desc": "Her 4 saniyede bir, düşman kahramanlara ve çağrılmış nesnelere karşı kullandığı sonraki yeteneği bulunduğu noktada ruh parçası oluşturur. Faramis parçayı emerek 100 (+%50 Toplam Büyü Gücü) HP yeniler ve 2 ek Büyü Gücü kazanır (en fazla 40 yük). Ölümünde emdiği ruh parçalarını tüketerek dirilme süresini azaltır, her parça..."
      },
      {
        "key": "Yetenek 1",
        "name": "Shadow Stampede",
        "desc": "3 saniye Shadow durumuna girer; %70 ek Hareket Hızı, 25 ek Fiziksel ve Büyü Savunması, bu yeteneğe %20 bekleme süresi azaltması ve araziden geçme yeteneği kazanır. Bu durumda Faramis'le temas eden düşman kahramanlar 250-400 (+%60 Toplam Büyü Gücü) Büyü Hasarı alır ve işaretlenir..."
      },
      {
        "key": "Yetenek 2",
        "name": "Ghost Bursters",
        "desc": "Öndeki yelpaze alanda Nether enerjisi toplar, içindeki düşmanlara 330-480 (+%144 Toplam Büyü Gücü) Büyü Hasarı verir. Enerji sonra ayrılıp yakındaki düşmanlara seker: 200-300 (+%72 Toplam Büyü Gücü) Büyü Hasarı verir (düşman kahramanlara 2 kez, diğerlerine 1 kez bölünür)."
      },
      {
        "key": "Ulti",
        "name": "Cult AltarDeath Immune",
        "desc": "Çevresini 6 saniye Nether Realm'e çevirir; etkilenen müttefik kahramanlar (kendisi dahil) Specter durumuna girer ve 400-800 + %10 (+%5 Toplam Büyü Gücü) ek HP ile 1 saniye %50 ek Hareket Hızı kazanır. Specter durumu bozulunca kahraman tüm debuff'ları temizler ve kısa Dirilme durumuna girer..."
      }
    ],
    "build": {
      "spell": "Sıçrama",
      "emblems": [
        "Suikastçı Amblemi",
        "Yırtma",
        "Silah Ustası",
        "Kirli Öfke"
      ],
      "items": [
        "Gizemli Çizmeler",
        "Parlayan Asa",
        "Kutsal Kristal",
        "Kan Kanatları",
        "Yıldırım Asası",
        "İlahi Glaive"
      ]
    }
  },
  {
    "slug": "floryn",
    "name": "Floryn",
    "title": "Dolaşım",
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
        "name": "Pasif",
        "desc": "Dew's Lantern, Floryn'in niteliklerini kalıcı küçük miktarlarda artırır. 5 saniye savaş dışı kaldıktan sonra Flower of Hope'u bir müttefik kahramanla paylaşabilir (30 saniye bekleme süresi); paylaştığı kahraman Floryn tarafından iyileştirildikçe her seferinde 150 (+%80 Toplam Büyü Gücü) kalkan kazanır."
      },
      {
        "key": "Yetenek 1",
        "name": "Sow",
        "desc": "Bir hedef düşmana Energy Seed fırlatır, 180-330 (+%100 Toplam Büyü Gücü) Büyü Hasarı verir. Healing Fruit'lar oluşup yakındaki müttefik kahramanlara seker, [175-225 (+%90 Toplam Büyü Gücü) HP] yeniler."
      },
      {
        "key": "Yetenek 2",
        "name": "Sprout",
        "desc": "Öne enerji topu gönderir, düşmana çarpınca patlar; yakındaki düşmanlara 175-350 (+%90 Toplam Büyü Gücü) Büyü Hasarı verip 0,7 saniye sersemletir (ve konumlarını kısa süre ortaya çıkarır)."
      },
      {
        "key": "Ulti",
        "name": "Bloom",
        "desc": "Dew'in gücüyle yankılanır, savaş alanında nerede olursa olsun tüm müttefik kahramanlara 2 kez 250-450 (+%100 Toplam Büyü Gücü) HP yeniler. Bu etki müttefiklerdeki İyileştirme Azaltma/Kalkan Azaltma etkilerini kaldırır ve onları 2 saniye bu etkilere bağışık yapar."
      }
    ],
    "build": {
      "spell": "Sıçrama",
      "emblems": [
        "Destek Amblemi",
        "Atiklik",
        "Toparlan",
        "Odaklanma İşareti"
      ],
      "items": [
        "Şeytan Çizmeleri",
        "Vaha Matarası",
        "Kehin",
        "Kutsal Kristal",
        "Geçip Giden Zaman",
        "Ölümsüzlük"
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
        "key": "Yetenek 1",
        "name": "Iron Hook",
        "desc": "Uzak mesafeden hedefi kendine çeker."
      },
      {
        "key": "Yetenek 2",
        "name": "Fury Shock",
        "desc": "Çevresine dalga hasarı ve yavaşlatma uygular."
      },
      {
        "key": "Ulti",
        "name": "Bloody Hunt",
        "desc": "Hedefi baskılar ve hareket edemez hâle getirir."
      }
    ],
    "build": {
      "spell": "Sıçrama",
      "emblems": [
        "Suikastçı Amblemi",
        "Savaş Çığlığı",
        "Usta Suikastçı",
        "Yırtma"
      ],
      "items": [
        "Gökyüzü Delen",
        "Heptaseas Kılıcı",
        "Yıkıcı Kükreyiş",
        "Umutsuzluk Kılıcı",
        "Deniz Teber",
        "Büyük Ejderha Mızrağı"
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
        "desc": "Yetenekleri minion olmayan düşmana her vuruşunda 5 saniyelik 1 Combo Point kazanır (en fazla 4). Ulti'si farklı yetenek seviyelerinde farklı sayıda Combo Point harcar. Fredrinn aldığı hasarın %100'ünü Crystal Energy olarak depolar; bu, 5 saniye sonra saniyede Azami HP'nin %10'u hızında azalır..."
      },
      {
        "key": "Yetenek 1",
        "name": "Piercing Strike",
        "desc": "Kılıcını hedef yönde saplar, vurduğu düşmanlara 125 (+%7 Toplam HP) Fiziksel Hasar verip 2 saniye %30 yavaşlatır. Sonraki Temel Vuruş'u ek atak menzili kazanır ve 85 (+%100 Toplam Fiziksel Saldırı) Fiziksel Hasar verir. Kahraman olmayan düşmanlara %150 hasar verir."
      },
      {
        "key": "Yetenek 2",
        "name": "Brave Assault",
        "desc": "Hedef yönde atılır, vurduğu ilk minion olmayan düşmana 200 (+%80 Ekstra Fiziksel Saldırı) Fiziksel Hasar verir. Sonraki Temel Vuruş'u hedefi 0,3 saniye havaya savurur."
      },
      {
        "key": "Ulti",
        "name": "Energy Eruption",
        "desc": "Yakındaki düşmanlara 300 (+%100 Ekstra Fiziksel Saldırı) Fiziksel Hasar verip 1 saniye kışkırtır. Minion olmayan düşmana vurmak Fredrinn'e 3 saniye 15-35 Fiziksel ve Büyü Savunması verir ve Piercing Strike ile Brave Assault bekleme sürelerini %75 azaltır. Bu yetenek 1 Combo Point harcar."
      }
    ],
    "build": {
      "spell": "Buz İntikamı",
      "emblems": [
        "Savaşçı Amblemi",
        "Cesur Saldırı",
        "Deneyimli Avcı",
        "Canlılık"
      ],
      "items": [
        "Sağlam Çizmeler",
        "Kehin",
        "Kraliçe Kanatları",
        "Muhafız Miğferi",
        "Kaba Kuvvet Göğüslüğü",
        "Disiplin Omuzluğu"
      ]
    }
  },
  {
    "slug": "freya",
    "name": "Freya",
    "title": "EXP Koridoru, Orman",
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
        "desc": "Yetenek kullandıktan sonra sonraki 2 Temel Vuruş'unda %200 Saldırı Hızı kazanır (en fazla 6 kez birikir). Her Temel Vuruş'ta 1 Sacred Orb yükü kazanır ve Spirit Combo'yu ard arda kullanmak için Sacred Orb yüklerini harcayabilir."
      },
      {
        "key": "Yetenek 1",
        "name": "Leap of Faith",
        "desc": "Hedef konuma sıçrar, vurduğu düşmanlara 200-300 (+%80 Ekstra Fiziksel Saldırı) Fiziksel Hasar verir ve onları kendine çeker."
      },
      {
        "key": "Yetenek 2",
        "name": "Spirit Combo",
        "desc": "Hedef yönde vurur, 60-260 (+%70 Ekstra Fiziksel Saldırı) kalkan kazanırken vurduğu düşmanlara 20-230 (+%90 Ekstra Fiziksel Saldırı) Fiziksel Hasar verip 0,5 saniye %30 yavaşlatır. 3,5 saniye içinde 2 Sacred Orb harcayarak tekrar kullanabilir. 3. kullanımda Freya sıçrar..."
      },
      {
        "key": "Ulti",
        "name": "Valkyrie DescentMorph",
        "desc": "6 Sacred Orb yükü kazanır ve Valkyrie durumuna girer; 600-900 (+%180 Ekstra Fiziksel Saldırı) kalkan ve 30-70 Fiziksel Saldırı kazanır. Bu sırada Temel Vuruş'ları menzilli olur ve sıçrama hasarı verir. Valkyrie durumu 10 saniye sürer."
      }
    ],
    "build": {
      "spell": "İlham",
      "emblems": [
        "Savaşçı Amblemi",
        "Yırtma",
        "Kan Festivali",
        "Cesur Saldırı"
      ],
      "items": [
        "Hızlı Çizmeler",
        "Korozyon Tırpanı",
        "Savaş Baltası",
        "Kraliçe Kanatları",
        "Kehin",
        "Ölümsüzlük"
      ]
    }
  },
  {
    "slug": "gatotkaca",
    "name": "Gatotkaca",
    "title": "Dolaşım, EXP Koridoru",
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
        "desc": "Kayıp HP'sinin %2'sine eşit Fiziksel Savunma kazanır (en fazla 100). Aldığı her 300 hasar başına (hasar azaltmadan önce) 5 Öfke kazanır (en fazla 100). 25 Öfke'yi geçince sonraki Temel Vuruş'u güçlenir, tüm Öfke'yi tüketerek ek Büyü Hasarı verir ve iyileştirir; ek hasar seviyeyle ölçeklenir..."
      },
      {
        "key": "Yetenek 1",
        "name": "Blast Iron Fist",
        "desc": "Yere vurup hedef yönde parçalanmış alan oluşturur, içindeki düşmanlara 200-300 (+%150 Toplam Büyü Gücü) Büyü Hasarı verir. Parçalanmış alandaki düşmanlar saniyede 100-150 (+%20 Toplam Büyü Gücü) Büyü Hasarı alıp %30 yavaşlar."
      },
      {
        "key": "Yetenek 2",
        "name": "Unbreakable",
        "desc": "Kanal açmaya başlar, sonra savaş çığlığıyla hedef yönde koşar, yolundaki düşmanları kendisine saldırıp 1,5 saniye boyunca 200-300 (+%100 Toplam Büyü Gücü) hasar vermeye zorlar. Koşu mesafesi kanal süresiyle ölçeklenir. Yeteneği iptal etmek kalan bekleme süresinin %50'sini azaltır."
      },
      {
        "key": "Ulti",
        "name": "Avatar of the Guardian",
        "desc": "Hedef konuma sıçrar, yakındaki düşmanlara 500-1000 (+%300 Toplam Büyü Gücü) Büyü Hasarı verip 1 saniye havaya savurur. Merkeze yakın düşmanlar daha uzun havada kalır, kenardakiler merkeze çekilir..."
      }
    ],
    "build": {
      "spell": "Misilleme",
      "emblems": [
        "Savaşçı Amblemi",
        "Sağlamlık",
        "Azim",
        "Ölümcül Tutuşturma"
      ],
      "items": [
        "Sağlam Çizmeler",
        "Starlium Tırpanı",
        "Yoğun Enerji",
        "Kutsal Kristal",
        "Parlayan Asa",
        "Ölümsüzlük"
      ]
    }
  },
  {
    "slug": "gloo",
    "name": "Gloo",
    "title": "EXP Koridoru, Dolaşım",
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
        "name": "Pasif",
        "desc": "Düşmanlar Gloo'nun yetenekleriyle her vurulduğunda 1 Sticky yükü kazanır, Hareket Hızı 6 saniye %4 azalır (en fazla 5 yük). Düşmandaki her Sticky yükü, onun Gloo'ya verdiği hasarı %4 azaltır."
      },
      {
        "key": "Yetenek 1",
        "name": "Yetenek 1",
        "desc": "Uzanıp yere vurur, düşmana 80 (+%80 Toplam Büyü Gücü) Büyü Hasarı verir. Sonunda geride Goo bırakır; Goo 3 saniye sonra patlayıp yakındaki düşmanlara 300-450 (+%12 Ekstra HP) Büyü Hasarı verir ve 1 saniye hareketsiz bırakır. Gloo Goo'ya dokunursa..."
      },
      {
        "key": "Yetenek 2",
        "name": "Yetenek 2",
        "desc": "Goo'lara bölünür, yelpaze alanındaki düşmanlara 100-200 (+%80 Toplam Büyü Gücü) Büyü Hasarı verip 0,5 saniye hareketsiz bırakır. Bölünmüşken %10 Hareket Hızı kazanır ve dokunduğu düşmanlara her 0,25 saniyede 80 (+%15 Toplam Büyü Gücü) Büyü Hasarı verir..."
      },
      {
        "key": "Ulti",
        "name": "Ulti",
        "desc": "Herhangi bir düşman kahramanda tam Sticky yükü olduğunda açılır. Gloo hedef düşman kahramana en fazla 9 saniye tutunur ve Azami HP'sinin %25-%30'unu yeniler. Bu sürede Temel Vuruş'ları 30-90 (+%50 Toplam Büyü Gücü) (+%6 Ekstra HP) Büyü Hasarı vermeye dönüşür..."
      }
    ],
    "build": {
      "spell": "Sürat",
      "emblems": [
        "Genel Amblem",
        "Atiklik",
        "Azim",
        "Cesur Saldırı"
      ],
      "items": [
        "Hızlı Çizmeler",
        "Lanetli Miğfer",
        "Buz Hakimiyeti",
        "Kader Saati",
        "Parlak Zırh",
        "Kadim Zırh"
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
        "desc": "Gord kısa sürede bir düşmana Temel Vuruşlar veya yeteneklerle 4 kez vurduktan sonra hedefe sonraki saldırı 140 (+%60 Toplam Büyü Gücü) ek Gerçek Hasar verir ve 1 saniye %20 yavaşlatır (yavaşlatma 2 kez birikir)."
      },
      {
        "key": "Yetenek 1",
        "name": "Mystic Projectile",
        "desc": "Hedef yönde seken Mystic Orb çağırır; ilk düşmana çarpınca patlar, alandaki düşmanlara 270-495 (+%80 Toplam Büyü Gücü) Büyü Hasarı verip sersemletir ve konumlarını 1 saniye ortaya çıkarır."
      },
      {
        "key": "Yetenek 2",
        "name": "Mystic Injunction",
        "desc": "Hedef alanda enerji alanı oluşturur, içindeki düşmanlara her 0,3 saniyede 55-105 (+%16 Toplam Büyü Gücü) Büyü Hasarı verir (en fazla 13 kez)."
      },
      {
        "key": "Ulti",
        "name": "Mystic Gush",
        "desc": "Hedef yönde enerji ışını salar, vurduğu düşmanlara her 0,2 saniyede 110-210 (+%32 Toplam Büyü Gücü) Büyü Hasarı verir (en fazla 16 kez). Işının yönü joystick ile ayarlanabilir."
      }
    ],
    "build": {
      "spell": "Sıçrama",
      "emblems": [
        "Büyücü Amblemi",
        "İlham",
        "Vahşi Doğanın Kutsaması",
        "Kirli Öfke"
      ],
      "items": [
        "Büyü Çizmeleri",
        "Parlayan Asa",
        "Yıldırım Asası",
        "Kan Kanatları",
        "Buz Kraliçesi Asası",
        "İlahi Glaive"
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
        "key": "Yetenek 1",
        "name": "Rhapsody",
        "desc": "Hedefe mermi yağmuru göndererek fiziksel hasar verir."
      },
      {
        "key": "Yetenek 2",
        "name": "Death Brakes",
        "desc": "İleri atılma ve yeniden konumlanma sağlar."
      },
      {
        "key": "Ulti",
        "name": "Death Sonata",
        "desc": "Çok uzak mesafeden tek atışlar gönderir."
      }
    ],
    "build": {
      "spell": "Sıçrama",
      "emblems": [
        "Suikastçı Amblemi",
        "Heyecan",
        "Fırsat Avcısı",
        "Zamansal Hüküm"
      ],
      "items": [
        "Sağlam Çizmeler",
        "Gökyüzü Delen",
        "Avcı Saldırısı",
        "Heptaseas Kılıcı",
        "Sonsuz Savaş",
        "Yıkıcı Kükreyiş"
      ]
    }
  },
  {
    "slug": "grock",
    "name": "Grock",
    "title": "Dolaşım, EXP Koridoru",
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
        "desc": "Maks. HP'sinin %10'una eşit bir kalkan kazanır ve sonraki Temel Vuruşunu, hedefin Maks. HP'sinin %4 (+2% Toplam Fiziksel Savunma)'ü kadar Fiziksel Hasara (kahraman dışı birimlere karşı 300 (+20 × Kahraman Seviyesi) ile sınırlı) güçlendirir. Bu etkinin bekleme süresi 18-12 saniyedir (seviyeyle azalır) ve arazi yakınındayken %200 azalır."
      },
      {
        "key": "Yetenek 1",
        "name": "Mighty Swing",
        "desc": "Grock önüne büyük güçle vurarak 240-440 (+100% Ekstra Fiziksel Saldırı) Fiziksel Hasar verir. Engele çarpan düşmanlar havaya savrulur ve Maks. HP'lerinin %4 (+2% Toplam Fiziksel Savunma)'ü kadar ek Fiziksel Hasar alır (kahraman dışı birimlere karşı 300 (+20 × Kahraman Seviyesi) ile sınırlı)."
      },
      {
        "key": "Yetenek 2",
        "name": "Earthen Rampart",
        "desc": "Kısa bir gecikmenin ardından Grock hedef bölgede taş duvar çağırır; 100-200 (+60% Ekstra Fiziksel Saldırı) Fiziksel Hasar verir ve düşmanları kendine doğru savurur. Tekrar kullan: Duvarı erken iptal et."
      },
      {
        "key": "Ulti",
        "name": "Tectonic Charge",
        "desc": "Grock ileri hücum ederek yolundaki düşmanlara 100 (+50% Toplam Fiziksel Saldırı) Fiziksel Hasar verir. Araziye çarptığında anında durur ve yakındaki düşmanları 1 saniye havaya savuran, (+300% Toplam Fiziksel Saldırı) hasar veren büyük bir patlama tetikler."
      }
    ],
    "build": {
      "spell": "Sıçrama",
      "emblems": [
        "Tank Amblemi",
        "Cesur Saldırı",
        "Vahşi Doğanın Kutsaması",
        "Sağlamlık"
      ],
      "items": [
        "Hızlı Çizmeler",
        "Gök Gürültüsü Kemeri",
        "Buz Hakimiyeti",
        "Kadim Zırh",
        "Disiplin Omuzluğu",
        "Bıçak Zırhı"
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
        "desc": "Guinevere havadaki düşmanlara %25 ek hasar verir. Temel Vuruşları (+80% Toplam Fiziksel Saldırı) (+60% Toplam Büyü Gücü) Büyü Hasarı verir ve hasar verdikçe Super Magic biriktirir. Tam yüklendiğinde sonraki Temel Vuruşu güdümlü olur ve 80 (+100% Toplam Fiziksel Saldırı) (+120% Toplam Büyü Gücü) hasar verir."
      },
      {
        "key": "Yetenek 1",
        "name": "Energy Wave",
        "desc": "Guinevere hedef yönde bir enerji küresi bırakır; ilk vurduğu düşmana 300-525 (+130% Toplam Büyü Gücü) Büyü Hasarı verir ve onu 1,2 saniye %50 yavaşlatır. Bir düşmana başarıyla vurmak tüm yeteneklerinin bekleme süresini 1 saniye azaltır."
      },
      {
        "key": "Yetenek 2",
        "name": "Spatial Migration",
        "desc": "Guinevere hedef konuma vurarak 250-400 (+80% Toplam Büyü Gücü) Büyü Hasarı verir ve bölgedeki düşmanları 1 saniye %50 yavaşlatır. İsabet alan düşman kahramanlar ve yaratıklar 1 saniye havaya savrulur ve 125-200 (+50% Toplam Büyü Gücü) ek Büyü Hasarı alır. Kullanımdan sonra Guinevere yeteneği 5 saniye içinde tekrar etkinleştirebilir."
      },
      {
        "key": "Ulti",
        "name": "Violet Requiem",
        "desc": "Guinevere çevresinde 2 saniyelik bir kuvvet alanı oluşturur; 2 saniye içinde yakındaki düşmanlara 11 kez saldırarak toplam 650-910 (+500% Toplam Büyü Gücü) Büyü Hasarı verir. Zaten havada olan düşmanlar en fazla 6 kez daha havaya savrulur. Guinevere bu sürede kalabalık kontrolüne bağışıklıdır."
      }
    ],
    "build": {
      "spell": "Sıçrama",
      "emblems": [
        "Savaşçı Amblemi",
        "Zamansal Hüküm",
        "Kan Festivali",
        "İlham"
      ],
      "items": [
        "Büyü Çizmeleri",
        "Yoğun Enerji",
        "Kader Saati",
        "Kaba Kuvvet Göğüslüğü",
        "Kraliçe Kanatları",
        "Parlak Zırh"
      ]
    }
  },
  {
    "slug": "gusion",
    "name": "Gusion",
    "title": "Orman, Orta Koridor",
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
        "desc": "Kullanılan her yetenek Gusion'ın hançerine bir rün ekler (en fazla 4 istif). Her istif, sonraki Temel Vuruşunun hedefin maks. HP'sinin %3'ü kadar ek hasar vermesini ve Gusion'ın 50 (+25% Toplam Büyü Gücü) HP yenilemesini sağlar."
      },
      {
        "key": "Yetenek 1",
        "name": "Sword Spike",
        "desc": "Gusion hedef yöne bir hançer fırlatır; ilk vurduğu düşmana 200-300 (+50% Toplam Büyü Gücü) Büyü Hasarı verir ve onu işaretler. Tekrar kullan: İşaretli düşmanın arkasına geçerek 200-300 (+100% Toplam Büyü Gücü) Büyü Hasarı verir. İşaretli düşmanın arkasına geçiş sırasında Gusion bölünemez."
      },
      {
        "key": "Yetenek 2",
        "name": "Shadowblade Slaughter",
        "desc": "Gusion hedef yöne beş hançerlik bir salvo fırlatır; her hançer isabet ettiği düşmanlara 110-210 (+50% Toplam Büyü Gücü) Büyü Hasarı verir ve onları 2 saniye %6 yavaşlatır (birden çok hançer isabetiyle yavaşlatma en fazla %30'a istiflenir). Tekrar kullan: Hançerleri geri çağırır; her biri 65-115 (+40% Toplam Büyü Gücü) hasar verir."
      },
      {
        "key": "Ulti",
        "name": "Incandescence",
        "desc": "Gusion hedef konuma atılır ve Sword Spike ile Shadowblade Slaughter'ın bekleme süresini sıfırlar. Shadowblade Slaughter sıfırlamadan önce bir kez kullanıldıysa sonraki kullanımında beş hançer daha fırlatabilir ve ardından toplam on hançeri geri çağırabilir. Tekrar kullan: Gusion hedef yöne kısa mesafe atılır."
      }
    ],
    "build": {
      "spell": "Sıçrama",
      "emblems": [
        "Büyücü Amblemi",
        "İlham",
        "Fırsat Avcısı",
        "Ölümcül Tutuşturma"
      ],
      "items": [
        "Gizemli Çizmeler",
        "Dahi Asası",
        "Kutsal Kristal",
        "Gökyüzü Delen",
        "İlahi Glaive",
        "Dilek Feneri"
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
        "name": "Pasif",
        "desc": "Hanabi'nin Temel Vuruşları ve yetenekleri bir hedefi vurduktan sonra Petal Blade'ler fırlatır; bunlar yakındaki düşmanlara en fazla 4 kez seker (ilk sekme hasarın %40'ını, sonrakiler öncekinin %85'ini verir). Temel Vuruşlardan sekenler Saldırı Etkilerinin bir kısmını devralır."
      },
      {
        "key": "Yetenek 1",
        "name": "Yetenek 1",
        "desc": "Pasif: Hayalet Gölge'nin gizli Ninjutsusu sayesinde Hanabi, herhangi bir kaynaktan kalkanı varken kalabalık kontrolü etkilerine bağışıklıdır. Aktif: Hanabi 5 saniyeliğine 300-600 (+40% Toplam Fiziksel Saldırı) kalkan kazanır. Kalkan aktifken %20 Hareket Hızı, %25 Saldırı Hızı ve hasarın %20'si kadar ek etki kazanır."
      },
      {
        "key": "Yetenek 2",
        "name": "Yetenek",
        "desc": "Hanabi hedeflenen yöne enerji kunaileri ateşler; yolundaki düşmanlara 450-600 (+80% Toplam Fiziksel Saldırı) Fiziksel Hasar verir ve Hareket Hızlarını 1 saniye %60 azaltır. İsabet alan düşman birimler işaretlenir; Hanabi'nin Temel Vuruşlarından gelen sonraki Sekme Hasarı işaretli hedeflere 30-180 (+100% Toplam Fiziksel Saldırı) ek hasar verir."
      },
      {
        "key": "Ulti",
        "name": "Ulti",
        "desc": "Hanabi hedeflenen yöne Higanbana fırlatır; vurduğu ilk düşman kahramana 300-500 (+50% Toplam Fiziksel Saldırı) Fiziksel Hasar verir ve onu 0,8 saniye sabitler. 1 saniye sonra Higanbana ilk isabetin konumunda çiçek açar ve yakındaki düşmanları etkiler."
      }
    ],
    "build": {
      "spell": "Kalkan (Aegis)",
      "emblems": [
        "Nişancı Amblemi",
        "Ölümcül",
        "Fırsat Avcısı",
        "Zayıflık Avcısı"
      ],
      "items": [
        "Berserker Öfkesi",
        "Haas Pençeleri",
        "Rüzgar Konuşmacısı",
        "Yıkıcı Silah",
        "Umutsuzluk Kılıcı",
        "Doğa Rüzgarı"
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
        "desc": "Hanzo'nun Temel Vuruşları ve yetenekleriyle verdiği hasar, hedefe en fazla 5 istife kadar Dark Ninjutsu istifi uygular. Ninjutsu: Demon Feast yalnızca tam Dark Ninjutsu istifine sahip hedeflere kullanılabilir."
      },
      {
        "key": "Yetenek 1",
        "name": "Yetenek 1",
        "desc": "Kaynak açıklamada yalnızca 'HanzoHanekage' bilgisi yer alıyor; mekanik detayı verilmemiş."
      },
      {
        "key": "Yetenek 2",
        "name": "Yetenek 2",
        "desc": "Kaynak açıklamada yalnızca 'HanzoHanekage' bilgisi yer alıyor; mekanik detayı verilmemiş."
      },
      {
        "key": "Ulti",
        "name": "Ulti",
        "desc": "Kaynak açıklamada yalnızca 'HanzoHanekage' bilgisi yer alıyor; mekanik detayı verilmemiş."
      }
    ],
    "build": {
      "spell": "Buz İntikamı",
      "emblems": [
        "Destek Amblemi",
        "Vahşi Doğanın Kutsaması",
        "Savaş Çığlığı",
        "Atiklik"
      ],
      "items": [
        "Hızlı Çizmeler",
        "Korozyon Tırpanı",
        "Altın Asa",
        "Şeytan Avcısı Kılıcı",
        "Yıkıcı Kükreyiş",
        "Deniz Teber"
      ]
    }
  },
  {
    "slug": "harith",
    "name": "Harith",
    "title": "Altın Koridoru, Orta Koridor",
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
        "desc": "Harith anahtarından içgörü kazanır. Yakındaki her düşman kahraman için %7 Hibrit Yaşam Çalması kazanır; en fazla %35'e istiflenir."
      },
      {
        "key": "Yetenek 1",
        "name": "Synchro Fission",
        "desc": "Harith uzaktaki bir konumda kendisinin bir hayaletini oluşturur. Harith ve hayaleti birbirlerine doğru Synchro Fission bırakır; yolundaki tüm düşman birimlere 236-376 (+84% Toplam Büyü Gücü) Büyü Hasarı verir. İki enerji dalgası çarpıştığında patlama olur ve tüm düşmanlara 590-940 (+210% Toplam Büyü Gücü) Büyü Hasarı verir."
      },
      {
        "key": "Yetenek 2",
        "name": "Chrono Dash",
        "desc": "Harith hedef yöne atılır. Vardığında düşman kahramanlardan Büyü Gücü çalar, en az 185-310 (+140% Toplam Büyü Gücü) hasar emen bir kalkan oluşturur ve sonraki Temel Vuruşunu güçlendirir. Güçlendirilmiş Temel Vuruş 225-350 (+100% Toplam Fiziksel Saldırı) (+100% Toplam Büyü Gücü) Büyü Hasarı verir."
      },
      {
        "key": "Ulti",
        "name": "Zaman Force",
        "desc": "Harith Zaman Force'u çağırır. Çok boyutlu yarık belirdiğinde Chrono Dash'in bekleme süresi 4 saniye azalır. Yarık başlangıçta bölgedeki düşman kahramanları %70 yavaşlatır, ardından sürekli %35 yavaşlatır. Harith yarığa girerse ek etkiler kazanır."
      }
    ],
    "build": {
      "spell": "Arınma",
      "emblems": [
        "Destek Amblemi",
        "İlham",
        "Vahşi Doğanın Kutsaması",
        "Ölümcül Tutuşturma"
      ],
      "items": [
        "Büyü Çizmeleri",
        "Starlium Tırpanı",
        "Cennet Tüyü",
        "Kan Kanatları",
        "Yoğun Enerji",
        "İlahi Glaive"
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
        "desc": "Harley'nin Temel Vuruşu 60 (+50% Toplam Fiziksel Saldırı) (+60% Toplam Büyü Gücü) Büyü Hasarı verir. Vuruşları düşmanın Büyü Savunmasını 3 saniyeliğine 2 azaltır (en fazla 10 istif)."
      },
      {
        "key": "Yetenek 1",
        "name": "Poker Trick",
        "desc": "Harley hedef yöne 3-5 dalga kart fırlatır; her biri ilk vurduğu düşmana 130-210 (+25% Toplam Büyü Gücü) Büyü Hasarı verir ve isabette ona 3 saniyeliğine %10 ek Saldırı Hızı kazandırır (en fazla 5-10 istif). 3'ten fazla vurulan düşmanlar sonraki isabetlerden daha az hasar alır."
      },
      {
        "key": "Yetenek 2",
        "name": "Space Escape",
        "desc": "Harley belirlenen yöne ışınlanır, yerinde bir sihir şapkası bırakır ve Hareket Hızını 2 saniyeliğine %30 artırır."
      },
      {
        "key": "Ulti",
        "name": "Deadly Magic",
        "desc": "Harley hedef düşman kahramana alevden bir sihir halkası gönderir (diğer kahramanlar tarafından bloklenebilir); 200-400 (+60% Toplam Büyü Gücü) Büyü Hasarı verir ve onu 1,5 saniye %40 yavaşlatır. Sihir halkası 4 saniye düşmanın çevresinde kalır; bu sürede Harley halkaya vurarak ek hasar verebilir."
      }
    ],
    "build": {
      "spell": "İntikam",
      "emblems": [
        "Büyücü Amblemi",
        "Ölümcül Tutuşturma",
        "Usta Suikastçı",
        "İlham"
      ],
      "items": [
        "Gizemli Çizmeler",
        "Yıldırım Asası",
        "Gökyüzü Delen",
        "Dahi Asası",
        "Kutsal Kristal",
        "Kan Kanatları"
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
        "name": "Ninjutsu: Shadow Tactics",
        "desc": "Hayabusa'nın saldırıları isabette Gölge İşareti istifi uygular (en fazla 4 istif). Her istif 6 saniye sürer ve Hayabusa'nın düşmana verdiği hasarı %5 artırır. Temel vuruşları ve ulti olmayan yetenekleri Gölge İşareti uygulayabilir."
      },
      {
        "key": "Yetenek 1",
        "name": "Phantom Shuriken",
        "desc": "Hayabusa hedef yöne üç dönen shuriken fırlatır; her biri isabet ettiği düşmanlara 150-250 (+70% Ekstra Fiziksel Saldırı) Fiziksel Hasar verir ve onları 2 saniye %35 yavaşlatır. Birden çok shurikene vurulan düşmanlar ilk isabetten sonra hasarın yalnızca %30'unu alır. Hayabusa 10 enerji yeniler."
      },
      {
        "key": "Yetenek 2",
        "name": "Quad Shadow",
        "desc": "Hayabusa hedef yöne atılır ve dört ayrı yöne giden hayaletler bırakır. Hayaletler yollarının sonunda kalır veya vurdukları ilk düşman kahramana yapışır; 130-180 (+30% Ekstra Fiziksel Saldırı) Fiziksel Hasar verir ve onları 2 saniye %40 yavaşlatır."
      },
      {
        "key": "Ulti",
        "name": "Ougi: Shadow Kill",
        "desc": "Hayabusa gölgelere karışır ve bölgedeki düşmanlara 6 tek hedefli saldırı yapar; her biri 140 (+75% Ekstra Fiziksel Saldırı) Fiziksel Hasar verir. Saldırılar Gölge İşareti olan düşmanlara öncelik verir ve her biri bir işareti tüketerek 45-85 (+20% Ekstra Fiziksel Saldırı) ek Fiziksel Hasar verir."
      }
    ],
    "build": {
      "spell": "Kanlı İntikam",
      "emblems": [
        "Suikastçı Amblemi",
        "Yırtma",
        "Deneyimli Avcı",
        "Öldürme Coşkusu"
      ],
      "items": [
        "Sağlam Çizmeler",
        "Gökyüzü Delen",
        "Avcı Saldırısı",
        "Gül Altını Meteor",
        "Umutsuzluk Kılıcı",
        "Yıkıcı Kükreyiş"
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
        "desc": "Helcurt, düşman takım tarafından fark edilene kadar Prowler durumunda kalır; %15 ek Hareket Hızı kazanır ve hasar vermediyse sürekli (+30% Toplam Fiziksel Saldırı) HP yeniler. Fark edildiğinde 4 saniyeliğine %50 ek Saldırı Hızı ve %50 ek Hareket Hızı (zamanla azalan) kazanır."
      },
      {
        "key": "Yetenek 1",
        "name": "Hidden Terror",
        "desc": "Pasif: Helcurt Prowler durumunda iken bu yetenek vurduğu düşman kahramanları korkutur ve bekleme süresi 3 kat hızlı azalır. Aktif: Helcurt hedef konuma ışınlanır, bölgedeki düşmanlara 150-300 (+70% Toplam Fiziksel Saldırı) Fiziksel Hasar verir ve Hareket Hızlarını 0,75 saniye %60 azaltır."
      },
      {
        "key": "Yetenek 2",
        "name": "Deadly Stinger",
        "desc": "Pasif: Helcurt Prowler durumunda geçirdiği her 1,5 saniyede veya her Temel Vuruşta bir Deadly Stinger kazanır; en fazla 5 stinger depolanabilir. Aktif: Helcurt tüm Deadly Stinger'ları ileri ateşler; her biri düşmanlara 180-280 (+42% Ekstra Fiziksel Saldırı) Fiziksel Hasar verir."
      },
      {
        "key": "Ulti",
        "name": "Dark Night Falls",
        "desc": "Helcurt Dark Night'ı çağırarak tüm düşmanların görüş menzilini azaltır ve 3 saniyeliğine müttefiklerini görmelerini engeller. Dark Night sırasında Helcurt %40 Hareket Hızı kazanır. Dark Night, Helcurt'ın düşmanların görüş menzilinden çıkmasını kolaylaştırır."
      }
    ],
    "build": {
      "spell": "İnfaz",
      "emblems": [
        "Suikastçı Amblemi",
        "Yırtma",
        "Usta Suikastçı",
        "Ölümcül Tutuşturma"
      ],
      "items": [
        "Hızlı Çizmeler",
        "Heptaseas Kılıcı",
        "Şeytan Avcısı Kılıcı",
        "Yıkıcı Kükreyiş",
        "Avcı Saldırısı",
        "Deniz Teber"
      ]
    }
  },
  {
    "slug": "hilda",
    "name": "Hilda",
    "title": "Dolaşım, EXP Koridoru",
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
        "desc": "Hilda çalılıkta kalırken saniyede Maks. HP'sinin %2'sini yeniler. Çalılığa girdiğinde Maks. HP'sinin %15'ine eşit kalkan kazanır; çalılıktan çıktıktan sonra kalkan 5 saniye sürer. Bu etki 10 saniye bekleme süresine sahiptir. Hilda'nın Temel Vuruşu ve yetenekleri isabette en fazla 4 saniye süren Wilderness Mark uygular."
      },
      {
        "key": "Yetenek 1",
        "name": "Combat RitualSpeed Up",
        "desc": "Hilda büyük baltasının rünsel gücünü etkinleştirerek Hareket Hızını 3 saniyeliğine %60 artırır ve sonraki Temel Vuruşunu 200-300 (+100% Toplam Fiziksel Saldırı) Fiziksel Hasar verip hedefi 3 saniye %40 yavaşlatacak şekilde güçlendirir. Saldırı ayrıca yakındaki düşmanlara 120-180 (+60% Toplam Fiziksel Saldırı) Fiziksel Hasar verir."
      },
      {
        "key": "Yetenek 2",
        "name": "Art of Hunting",
        "desc": "Hilda bir düşman hedefe kilitlenir ve her seferinde 220-420 (+100% Toplam Fiziksel Saldırı) Fiziksel Hasar verir. Yetenek en fazla 3 kez kullanılabilir. İkinci saldırı hedefin çevresine hasar verir, üçüncü saldırı hedefi ve çevredeki düşmanları geçici olarak geri savurur."
      },
      {
        "key": "Ulti",
        "name": "Power of Wildness",
        "desc": "Hilda hedef düşmana güçlü bir kılıç darbesi indirerek 600-1000 (+250% Ekstra Fiziksel Saldırı) Fiziksel Hasar verir ve onu 0,2 saniye sersemletir. Yakındaki düşmanlar da %60 hasar alır. Her Wilderness Mark istifi, Power of Wildness'ın hedefin Maks. HP'sinin %2,5'i kadar ek hasar vermesini sağlar; maksimum istifte %20'si kadar hasar verir."
      }
    ],
    "build": {
      "spell": "Yeniden Canlandırma",
      "emblems": [
        "Tank Amblemi",
        "Canlılık",
        "Azim",
        "Öldürme Coşkusu"
      ],
      "items": [
        "Hızlı Çizmeler",
        "Disiplin Omuzluğu",
        "Parlak Zırh",
        "Kadim Zırh",
        "Athena Kalkanı",
        "Kehin"
      ]
    }
  },
  {
    "slug": "hylos",
    "name": "Hylos",
    "title": "Dolaşım",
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
        "desc": "Hylos, sahip olduğu her 1 ek Maks. Mana için 1,5 ek Maks. HP kazanır. Mana'sı bittiğinde Hylos yetenekleri kullanmak için HP'sini kullanabilir."
      },
      {
        "key": "Yetenek 1",
        "name": "Law and Order",
        "desc": "Hylos %50 Hareket Hızı kazanır ve 3 saniye içinde yapacağı sonraki Temel Vuruşunun hedefe 300-550 (+80% Toplam Büyü Gücü) Büyü Hasarı vermesini, onu geri savurmasını ve 1 saniye sersemletmesini sağlar. Bu hasar Yetenek Hasarı sayılır. Ek Hareket Hızı süre boyunca hızla azalır ve sonraki Temel Vuruşun ardından biter."
      },
      {
        "key": "Yetenek 2",
        "name": "Ring of Punishment",
        "desc": "Hylos Ring of Punishment'ı bırakır; yakındaki düşmanlara saniyede 100-300 (+20% Toplam Büyü Gücü) Büyü Hasarı verir, onları %4-%6 yavaşlatır ve Saldırı Hızlarını 2,5 saniyeliğine %7,5-%15 azaltır (en fazla 8 istif). Her istif ayrıca düşmanın Ring of Punishment'tan aldığı hasarı %5-%20 artırır."
      },
      {
        "key": "Ulti",
        "name": "Glorious PathwaySpeed Up",
        "desc": "Hylos hedef yönde büyük bir yol oluşturur; düşmanların Hareket Hızını 1 saniye %75 azaltır. Yol 6 saniye sürer. Yol üzerindeyken Hylos Yavaşlatma Bağışıklığı kazanır ve saniyede Maks. HP'sinin %3'ünü yeniler. Yol boyunca hareket eden müttefik kahramanlar %60 ek Hareket Hızı kazanır."
      }
    ],
    "build": {
      "spell": "Yeniden Canlandırma",
      "emblems": [
        "Destek Amblemi",
        "İlham",
        "Silah Ustası",
        "Odaklanma İşareti"
      ],
      "items": [
        "Savaşçı Çizmeleri",
        "Kader Saati",
        "Vaha Matarası",
        "Parlak Zırh",
        "Lanetli Miğfer",
        "Bıçak Zırhı"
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
        "desc": "Irithel ve Leo'nun kusursuz uyumu onun hareket ederken ateş etmesini sağlar. Her Temel Vuruş 2 tatar oku atar (yeniden dolması daha uzun sürer); her ok (+55% Toplam Fiziksel Saldırı) Fiziksel Hasar verir (Saldırı Etkilerinin %55'ini devralır). Hareket etmek Jungle Heart'ı en fazla 10 birime kadar biriktirir."
      },
      {
        "key": "Yetenek 1",
        "name": "Strafe",
        "desc": "Irithel hedef bölgeye ok salvosu fırlatır; bölgedeki düşmanlara 330-530 (+60% Toplam Fiziksel Saldırı) Fiziksel Hasar verir ve Fiziksel Savunmalarını 3 saniyeliğine 15-40 azaltır."
      },
      {
        "key": "Yetenek 2",
        "name": "Force of the Queen",
        "desc": "Leo delici bir kükreme yapar; yakındaki düşmanlara 200-350 (+60% Toplam Fiziksel Saldırı) Fiziksel Hasar verir ve onları 2 saniye %40 yavaşlatır."
      },
      {
        "key": "Ulti",
        "name": "Heavy Crossbow",
        "desc": "Irithel Leo'ya hedef yöne sıçramasını emreder ve tatar yayını 10 saniyeliğine güçlendirir. Süre boyunca 30 ek Hareket Hızı kazanır ve Temel Vuruşları güçlendirilmiş tatar okları atar; hedefe ve yakındaki birimlere 120 (+60-%80 Toplam Fiziksel Saldırı) Fiziksel Hasar verir."
      }
    ],
    "build": {
      "spell": "Sürat",
      "emblems": [
        "Suikastçı Amblemi",
        "Ölümcül",
        "Fırsat Avcısı",
        "Kuantum Yükü"
      ],
      "items": [
        "Rüzgar Konuşmacısı",
        "Haas Pençeleri",
        "Savaşçı Çizmeleri",
        "Berserker Öfkesi",
        "Yıkıcı Silah",
        "Büyük Ejderha Mızrağı"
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
        "desc": "Ixia'nın Temel Vuruşları ve yetenekleri isabette düşmanlara bir Starlium Charge istifi uygular. Ixia, Starlium Charge'ın iki istifine sahip bir düşmana Temel Vuruş yaptığında istifleri tüketir ve saldırı Siphon Starlium'a dönüşür; (+150% Toplam Fiziksel Saldırı) (+200 × Yaşam Çalması) artı (+10 × Kahraman Seviyesi) Fiziksel Hasar verir."
      },
      {
        "key": "Yetenek 1",
        "name": "Dual Beam",
        "desc": "Ixia hedef yöne yer boyunca 2 Starlium yüklü enerji ışını ateşler; dikdörtgen bölgedeki düşmanlara 120-225 (+80% Toplam Fiziksel Saldırı) Fiziksel Hasar verir ve düşman kahramanları %40 yavaşlatır. Bir düşman kahramana isabette Ixia ayrıca 3 saniyeliğine %40 Hareket Hızı kazanır. İki ışına birden vurulan düşmanlar iki kat hasar alır."
      },
      {
        "key": "Yetenek 2",
        "name": "Star Helix",
        "desc": "Ixia hedef yöne bir Starlium enerji kapsülü fırlatır; yakındaki düşmanları geri savurur ve kısa bir gecikmenin (yaklaşık 0,5 saniye) ardından menzildeki düşmanları merkez çizgisine çeker; 200-300 (+60% Toplam Fiziksel Saldırı) Fiziksel Hasar verir."
      },
      {
        "key": "Ulti",
        "name": "Full Barrage",
        "desc": "Ixia silahını 6 küçük silaha ayırır ve 4 saniyeliğine Barrage durumuna girer. Bu durumda Ixia'nın Temel Vuruşları ve yetenekleri büyük yelpaze biçimli bir bölgeyi vurabilir ancak onun dışını vuramaz. Temel Vuruşları en fazla 6 düşman birimi vurabilir (kahramanlara öncelik verir) ve Siphon Starlium Temel Vuruşlarıyla aynı anda ateşlenir."
      }
    ],
    "build": {
      "spell": "Sıçrama",
      "emblems": [
        "Suikastçı Amblemi",
        "Yırtma",
        "Silah Ustası",
        "Kirli Öfke"
      ],
      "items": [
        "Çevik Çizmeler",
        "Korozyon Tırpanı",
        "Şeytan Avcısı Kılıcı",
        "Umutsuzluk Kılıcı",
        "Yıkıcı Kükreyiş",
        "Doğa Rüzgarı"
      ]
    }
  },
  {
    "slug": "jawhead",
    "name": "Jawhead",
    "title": "Dolaşım, EXP Koridoru",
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
        "desc": "Jawhead'in saldırıları isabette Mecha Suppression istifi uygular (en fazla 10 istif). Her istif 3 saniye sürer ve Jawhead'in Temel Vuruşlarının düşmana verdiği hasarı %8 artırır."
      },
      {
        "key": "Yetenek 1",
        "name": "Smart Missiles",
        "desc": "Jawhead 5 saniye boyunca yakındaki rastgele düşmanlara en fazla 12 füze fırlatır; her füze vurduğu düşmana 135-260 (+30% Toplam Fiziksel Saldırı) Fiziksel Hasar verir."
      },
      {
        "key": "Yetenek 2",
        "name": "Ejector",
        "desc": "Jawhead %30 Hareket Hızı ve 250-600 (+180% Toplam Fiziksel Saldırı) kalkan kazanır. Tekrar kullan: En yakındaki birimi (kahramanlara öncelik verir) hedef konuma fırlatır; bölgedeki düşmanlara 300-500 (+80% Toplam Fiziksel Saldırı) Fiziksel Hasar verir ve onları 0,5 saniye sersemletir. Müttefik kahramanlarda da kullanılabilir."
      },
      {
        "key": "Ulti",
        "name": "Unstoppable Force",
        "desc": "Jawhead hedef düşman kahramana hücum ederek 350-600 (+150% Toplam Fiziksel Saldırı) Fiziksel Hasar verir ve onu kısaca sersemletir. Hedefin çevresindeki düşmanlar geri savrulur ve aynı hasarı alır. Jawhead hücum sırasında kalabalık kontrolü etkilerine bağışıklıdır."
      }
    ],
    "build": {
      "spell": "Taşlaştırma",
      "emblems": [
        "Suikastçı Amblemi",
        "Çeviklik",
        "Usta Suikastçı",
        "Ölümcül Tutuşturma"
      ],
      "items": [
        "Hızlı Çizmeler",
        "Gökyüzü Delen",
        "Heptaseas Kılıcı",
        "Deniz Teber",
        "Yıkıcı Kükreyiş",
        "Umutsuzluk Kılıcı"
      ]
    }
  },
  {
    "slug": "johnson",
    "name": "Johnson",
    "title": "Dolaşım",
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
        "desc": "Johnson'ın HP'si %30'un altına düştüğünde 10 saniyeliğine 300 (+700% Toplam Fiziksel Savunma) kalkan kazanır. Bekleme süresi: 100 saniye."
      },
      {
        "key": "Yetenek 1",
        "name": "Impact Wrench",
        "desc": "Johnson anahtarını hedef konuma fırlatır; yolundaki düşmanlara 120-220 (+220% Toplam Fiziksel Savunma) Büyü Hasarı verir. İniş noktasının çevresindeki düşmanlar 0,8 saniye sersemler."
      },
      {
        "key": "Yetenek 2",
        "name": "Yetenek 2",
        "desc": "Kaynak açıklamada yalnızca araba formu (DefaultCar) bilgisi yer alıyor; mekanik detayı verilmemiş."
      },
      {
        "key": "Ulti",
        "name": "DefaultCar Full ThrottleMorph",
        "desc": "Johnson arabaya dönüşür ve zamanla hızlanmaya başlar. Bir müttefik kahraman Johnson'a yakınken Araca Bin'i kullanarak arabaya binebilir (yalnızca 1 müttefik kahraman binebilir). Araba bir düşman kahramana veya engele çarptığında patlar ve 300-400 (+160% Toplam Büyü Gücü) Büyü Hasarı - 450-600 (+280% Toplam Büyü Gücü) hasar verir."
      }
    ],
    "build": {
      "spell": "Sürat",
      "emblems": [
        "Tank Amblemi",
        "Cesur Saldırı",
        "Azim",
        "İlham"
      ],
      "items": [
        "Savaşçı Çizmeleri",
        "Geçip Giden Zaman",
        "Buz Hakimiyeti",
        "Kader Saati",
        "Bıçak Zırhı",
        "Kehin"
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
        "name": "Pasif",
        "desc": "Joy'un yeteneği Minion olmayan bir düşmanı her vurduğunda Angry durumuna gelir ve 100 (+80% Toplam Büyü Gücü) Büyü Hasarı verir; ayrıca Hareket Hızını, 4 saniyede azalan şekilde, %60 artırır (Leonin Crystal'a vurmak da Hareket Hızı etkisini verir). Bu etkinin her kullanım için 4 saniye bekleme süresi vardır."
      },
      {
        "key": "Yetenek 1",
        "name": "Yetenek 1",
        "desc": "Joy hedef konumda Leonin Crystal çağırır; yakındaki düşmanlara 200 (+40% Toplam Büyü Gücü) Büyü Hasarı verir ve onları 1 saniye %30 yavaşlatır. Leonin Crystal 2 saniye sürer ve ikinci yeteneği Meow, Rhythm of Joy için sıçrama tahtası olarak kullanılabilir."
      },
      {
        "key": "Yetenek 2",
        "name": "Yetenek 2",
        "desc": "Joy hedef yöne atılarak yolundaki düşmanlara 120 (+40% Toplam Büyü Gücü) Büyü Hasarı verir. Bir düşmana veya Leonin Crystal'a vurmak, Joy'un bu yeteneği 0,8 saniye içinde tekrar kullanmasını ve 1 Beat Energy kazanmasını sağlar. Bu yeteneği ritminde kullanmak hasarı %100 artırır."
      },
      {
        "key": "Ulti",
        "name": "Ulti",
        "desc": "Joy Fiziksel ve Büyü Savunmasını 15 (+10% Toplam Büyü Gücü) artırır ve %30 Hareket Hızı kazanır. Sonraki 4 saniyede 8 kez puls atar; her seferinde yakındaki düşmanlara 120 (+40% Toplam Büyü Gücü) Büyü Hasarı verir. Ritminde kullanılan her Meow, Rhythm of Joy bu yeteneğin hasarını artırır."
      }
    ],
    "build": {
      "spell": "Buz İntikamı",
      "emblems": [
        "Büyücü Amblemi",
        "Heyecan",
        "Silah Ustası",
        "Ölümcül Tutuşturma"
      ],
      "items": [
        "Gizemli Çizmeler",
        "Kutsal Kristal",
        "Yoğun Enerji",
        "Dilek Feneri",
        "İlahi Glaive",
        "Kan Kanatları"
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
        "name": "Smith's Legacy",
        "desc": "İki farklı yetenek kullandıktan sonra Julian üçüncü yeteneğini güçlendirir. Güçlendirilmiş yeteneği kullanmak tüm yeteneklerini 9-6 saniye bekleme süresine sokar (seviyeyle azalır). Herhangi bir yetenek kullandıktan sonra, sonraki 5 saniye içindeki Temel Vuruşları 100 (+100% Toplam Fiziksel Saldırı) (+100% Toplam Büyü Gücü) hasar verir."
      },
      {
        "key": "Yetenek 1",
        "name": "Lunar Slash",
        "desc": "Kaynak açıklamada varsayılan ve geliştirilmiş (DefaultEnhanced) versiyonu olduğu belirtiliyor; mekanik detayı verilmemiş."
      },
      {
        "key": "Yetenek 2",
        "name": "Scythe Clash",
        "desc": "Kaynak açıklamada varsayılan ve geliştirilmiş (DefaultEnhanced) versiyonu olduğu belirtiliyor; mekanik detayı verilmemiş."
      }
    ],
    "build": {
      "spell": "İlham",
      "emblems": [
        "Savaşçı Amblemi",
        "Çeviklik",
        "Kan Festivali",
        "Savaş Çığlığı"
      ],
      "items": [
        "Gizemli Çizmeler",
        "Cennet Tüyü",
        "Rüzgar Konuşmacısı",
        "Yoğun Enerji",
        "İlahi Glaive",
        "Kutsal Kristal"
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
        "desc": "Kadita her 30 saniyede Okyanus'un Kutsaması'nı kazanır. Kutsama, düşman kahramanlardan hasar aldığında tetiklenir ve 4 saniye sürer; süre içinde kaybettiği HP'nin %65'ini sonrasında yenilemesini sağlar."
      },
      {
        "key": "Yetenek 1",
        "name": "Ocean Ode",
        "desc": "Kadita hedef yöne ve geri kendisini taşıyan bir okyanus dalgası çağırır; vurduğu düşmanlara 250-450 (+90% Toplam Büyü Gücü) Büyü Hasarı verir ve onları %30 yavaşlatır. Dalga içindeyken Kontrol Bağışıklığı ve %50 Hasar Azaltma kazanır. Bu yetenek engellerden ve araziden geçebilir. Tekrar kullan: Geri döner."
      },
      {
        "key": "Yetenek 2",
        "name": "Breath of the Ocean",
        "desc": "Kısa bir gecikmenin ardından Kadita hedef konumda patlayan bir okyanus dalgası çağırır; vurduğu düşmanlara 350-550 (+140% Toplam Büyü Gücü) Büyü Hasarı verir ve onları 1,5 saniye havaya savurur. Kadita bu yeteneği Ocean Ode sırasında, altında daha kısa patlama gecikmesiyle bir dalga çağırmak için kullanabilir."
      },
      {
        "key": "Ulti",
        "name": "Rough Waves",
        "desc": "Kadita yere dalar ve her yöne okyanus dalgaları gönderir; her dalga vurduğu düşmanlara 270-330 (+60% Toplam Büyü Gücü) Büyü Hasarı verir ve onları %30 yavaşlatır. Birden çok dalgaya vurulan düşmanlar artan hasar alır. Kısa süre sonra dalgalar Kadita'ya geri döner; her biri 180-220 (+40% Toplam Büyü Gücü) hasar verir."
      }
    ],
    "build": {
      "spell": "Taşlaştırma",
      "emblems": [
        "Büyücü Amblemi",
        "İlham",
        "Toparlan",
        "Ölümcül Tutuşturma"
      ],
      "items": [
        "Büyü Çizmeleri",
        "Parlayan Asa",
        "İlahi Glaive",
        "Dilek Feneri",
        "Yıldırım Asası",
        "Kan Kanatları"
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
        "desc": "Seimei Umbrella geri alındığında Kagura 280 (+50% Toplam Büyü Gücü) kalkan kazanır, yakındaki düşmanları 0,5 saniye sersemletir ve onları 1 saniye %60 yavaşlatır. Bekleme süresi 4,5 saniyedir."
      },
      {
        "key": "Yetenek 1",
        "name": "Seimei Umbrella Open",
        "desc": "Kagura Seimei Umbrella'yı hedef konuma gönderir; yolundaki düşmanlara 315-590 (+105% Toplam Büyü Gücü) Büyü Hasarı verir ve onları 0,5 saniye %60 yavaşlatır. Şemsiye çok uzaklaştığında Kagura'ya otomatik olarak döner. Bu yetenek kahraman olmayan düşmanlara %130 hasar verir."
      },
      {
        "key": "Yetenek 2",
        "name": "With UmbrellaWithout Umbrella Rasho Umbrella Flee",
        "desc": "Kagura üzerindeki tüm zayıflatmaları kaldırır ve hedef yöne atılırken Seimei Umbrella'yı geride bırakır."
      },
      {
        "key": "Ulti",
        "name": "With UmbrellaWithout Umbrella Yin Yang Overturn",
        "desc": "Kagura Seimei Umbrella'nın gücünü çağırır; yakındaki düşmanlara 330-470 (+105% Toplam Büyü Gücü) Büyü Hasarı verir, onları geri savurur ve 0,5 saniye %60 yavaşlatır."
      }
    ],
    "build": {
      "spell": "Alev Atışı",
      "emblems": [
        "Büyücü Amblemi",
        "Heyecan",
        "Silah Ustası",
        "Savaş Çığlığı"
      ],
      "items": [
        "Dahi Asası",
        "Parlayan Asa",
        "Starlium Tırpanı",
        "Kraliçe Kanatları",
        "Dilek Feneri",
        "Kan Kanatları"
      ]
    }
  },
  {
    "slug": "kaja",
    "name": "Kaja",
    "title": "Dolaşım",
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
        "desc": "Kaja her 6 saniyede Wrath Sanction kazanır. Sonraki Temel Vuruşu düşmanlara yıldırım gönderir; 100 (+100% Toplam Büyü Gücü) (+hedefin Toplam HP'sinin %4'ü) Büyü Hasarı verir ve onları felç eder. Yıldırım yakındaki düşmanlara da vurur (en fazla 3 kez). Minyonlara ve yaratıklara karşı hedefin Maks. HP'sinin %200'ü kadar ek hasar verir."
      },
      {
        "key": "Yetenek 1",
        "name": "Ring of Order",
        "desc": "Kaja hızla genişleyip daralan Halkalı Elektrik Kılıcı bırakır; gidiş ve dönüş yolunda vurduğu düşmanlara 135 (+70% Toplam Büyü Gücü) Büyü Hasarı verir ve onları felç eder. Elektrik Kılıcı bir düşmana her vurduğunda Kaja'nın HP'si 100 yenilenir (birden çok isabette %30'a düşer)."
      },
      {
        "key": "Yetenek 2",
        "name": "Lightning Bomb",
        "desc": "Kaja hedef yöne atılırken yol boyunca 3 Lightning Bomb bırakır. Bombalar düşman temasında patlar; düşmana 200 (+80% Toplam Büyü Gücü) Büyü Hasarı verir ve onu felç eder."
      },
      {
        "key": "Ulti",
        "name": "Reduces",
        "desc": "Kaja belirlenen bir düşman kahramana 300 (+100% Toplam Büyü Gücü) Büyü Hasarı verir, onu 1,5 saniye baskılar ve felç eder. Baskılama sırasında Kaja düşman kahramanı kendisiyle birlikte sürükleyebilir."
      }
    ],
    "build": {
      "spell": "Sıçrama",
      "emblems": [
        "Tank Amblemi",
        "Atiklik",
        "Toparlan",
        "Cesur Saldırı"
      ],
      "items": [
        "Hızlı Çizmeler",
        "Gök Gürültüsü Kemeri",
        "Buz Hakimiyeti",
        "Kadim Zırh",
        "Athena Kalkanı",
        "Kehin"
      ]
    }
  },
  {
    "slug": "kalea",
    "name": "Kalea",
    "title": "Dolaşım",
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
        "desc": "Bir yetenek kullandıktan sonra Kalea yerde Water Zone oluşturur. Bu bölge içinde yetenek kullandığında onu emerek sonraki üç Temel Vuruşunu farklı etkilerle güçlendirir: Birinci Temel Vuruş: Kalea hedefe atılarak (+100% Toplam Fiziksel Saldırı) Fiziksel Hasar verir. İkinci Temel Vuruş: Kalea bir saldırı açığa çıkarır."
      },
      {
        "key": "Yetenek 1",
        "name": "Wavebreaker",
        "desc": "Kalea yumruğunu yere vurarak dalga oluşturur; yakındaki düşmanlara 250 (+5% Toplam HP) Fiziksel Hasar verir ve onları 1,5 saniye %40 yavaşlatır."
      },
      {
        "key": "Yetenek 2",
        "name": "Tidal Strike",
        "desc": "Kalea ileri hücum eder ve karşılaştığı ilk düşman kahramana gövdeyle çarpar; onu 0,6 saniye havaya savururken 150 (+60% Toplam Fiziksel Saldırı) Fiziksel Hasar verir. Hücum sırasında bir engele çarparsa veya Water Zone'un kenarına dokunursa Kalea havaya sıçrar. Yeteneği tekrar kullan: Hedef konuma yere çakılır."
      },
      {
        "key": "Ulti",
        "name": "Tsunami Slam",
        "desc": "Kalea bir düşman kahramanı kuyruğuyla yakalar ve Joystick yönünde yere çarpar; hedefe ve yakındaki düşmanlara 300 (+80% Toplam Fiziksel Saldırı) Fiziksel Hasar verir."
      }
    ],
    "build": {
      "spell": "Sıçrama",
      "emblems": [
        "Savaşçı Amblemi",
        "Heyecan",
        "Vahşi Doğanın Kutsaması",
        "Cesur Saldırı"
      ],
      "items": [
        "Savaşçı Çizmeleri",
        "Savaş Baltası",
        "Buz Hakimiyeti",
        "Disiplin Omuzluğu",
        "Kehin",
        "Ölümsüzlük"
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
        "key": "Yetenek 1",
        "name": "Dance of Death",
        "desc": "Alan hasarı ve gölge etkisiyle hızlanır."
      },
      {
        "key": "Yetenek 2",
        "name": "Rogues Dart",
        "desc": "Hançer dalgası gönderir; isabetler ult sıfırlanmasına yardımcı olur."
      },
      {
        "key": "Ulti",
        "name": "Shadow Assault",
        "desc": "Hedefe atılır; öldürürse bekleme süresi yenilenir."
      }
    ],
    "build": {
      "spell": "İntikam",
      "emblems": [
        "Büyücü Amblemi",
        "Yırtma",
        "Kan Festivali",
        "Öldürme Coşkusu"
      ],
      "items": [
        "Gizemli Çizmeler",
        "Gökyüzü Delen",
        "Yıldırım Asası",
        "Kutsal Kristal",
        "Kan Kanatları",
        "İlahi Glaive"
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
        "desc": "Karrie'nin Temel Vuruşları ve yetenekleri isabette Lightwheel Mark istifi uygular. Bir hedef 5 Lightwheel Mark istifine ulaştığında işaretler ışık tekerleğine dönüşür ve hedefe Maks. HP'sinin %6-%8'ine eşit Gerçek Hasar verir (Yaratıklara karşı en fazla 300 hasar)."
      },
      {
        "key": "Yetenek 1",
        "name": "Yetenek 1",
        "desc": "Karrie hedef yöne kabaran enerji küresi bırakır; yolundaki düşmanlara 250-375 (+90% Ekstra Fiziksel Saldırı) Fiziksel Hasar verir. Küre bir düşman kahramana çarpınca veya maksimum yolculuk mesafesine ulaşınca durur ve sürekli 150-200 (+20% Ekstra Fiziksel Saldırı) Fiziksel Hasar verir."
      },
      {
        "key": "Yetenek 2",
        "name": "Phantom Step",
        "desc": "Karrie hedef yöne atılırken en yakındaki düşmana ışık tekerleği fırlatır; 150-275 (+70% Ekstra Fiziksel Saldırı) Fiziksel Hasar verir ve ona bir Lightwheel Mark istifi uygular. Dual Wield durumunda Karrie iki ışık tekerleği fırlatır."
      },
      {
        "key": "Ulti",
        "name": "Speedy Lightwheel",
        "desc": "Karrie 6 saniyeliğine Dual Wield durumuna girer; bu sırada %20 Hareket Hızı kazanır ve her Temel Vuruşta iki ışık tekerleği fırlatır; her biri Temel Vuruş hasarının %50-%70'ini verir ve Saldırı Etkilerinin bir kısmını devralır."
      }
    ],
    "build": {
      "spell": "",
      "emblems": [
        "Nişancı Amblemi",
        "Çeviklik",
        "Kan Festivali",
        "Kuantum Yükü"
      ],
      "items": [
        "Çevik Çizmeler",
        "Korozyon Tırpanı",
        "Şeytan Avcısı Kılıcı",
        "Altın Asa",
        "Yıkıcı Silah",
        "Sonsuz Savaş"
      ]
    }
  },
  {
    "slug": "khaleed",
    "name": "Khaleed",
    "title": "EXP Koridoru, Dolaşım",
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
        "desc": "Khaleed hareket ederken Desert Power biriktirir. Desert Power tam dolduğunda kum üzerinde süzülür; Hareket Hızı %35 artar, sonraki Temel Vuruşu hedefe 50 (+140% Toplam Fiziksel Saldırı) Fiziksel Hasar verir (kritik vuramaz) ve hedefin Hareket Hızını 1,5 saniye %40 azaltır."
      },
      {
        "key": "Yetenek 1",
        "name": "Desert Tornado",
        "desc": "Khaleed pala bıçağını döndürür; bölgedeki düşmanlara 200-525 (+140% Toplam Fiziksel Saldırı) Fiziksel Hasar verir ve onları kendine çeker. Bu yetenek üst üste en fazla 3 kez kullanılabilir. Minyonlara ve Yaratıklara %50-%75 hasar verir."
      },
      {
        "key": "Yetenek 2",
        "name": "Quicksand",
        "desc": "Khaleed kendini bataklık kumunun gücüyle korur; her 0,5 saniyede 60-135 artı kaybettiği HP'nin %5-%10'unu ve 10 Desert Power yeniler, en fazla 4 saniye %35-%50 hasar azaltma kazanır. Kanal yaparken ayaklarının altında bataklık kum belirir ve düşmanı %60 yavaşlatır. Bu yetenek Odaklanmış Kullanımdır."
      },
      {
        "key": "Ulti",
        "name": "Raging Sandstorm",
        "desc": "Khaleed kum fırtınasıyla belirlenen konuma hücum eder; yolundaki düşmanlara 100-250 (+50% Toplam Fiziksel Saldırı) Fiziksel Hasar verir ve onları varış noktasına doğru savurur. Bu sırada kalabalık kontrolü etkilerine bağışıklıdır. Varış noktasına ulaşınca yere çarpar ve 450-750 hasar verir."
      }
    ],
    "build": {
      "spell": "Sıçrama",
      "emblems": [
        "Tank Amblemi",
        "Sarsıcı Patlama",
        "Vahşi Doğanın Kutsaması",
        "Atiklik"
      ],
      "items": [
        "Hızlı Çizmeler",
        "Gök Gürültüsü Kemeri",
        "Buz Hakimiyeti",
        "Muhafız Miğferi",
        "Athena Kalkanı",
        "Ölümsüzlük"
      ]
    }
  },
  {
    "slug": "khufra",
    "name": "Khufra",
    "title": "Dolaşım",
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
        "desc": "Khufra, Esmeralda'nın bıraktığı Spell Curse'ü her 12 saniyede etkinleştirerek sonraki Temel Vuruşunu güçlendirir. Güçlendirilmiş Temel Vuruş ek saldırı menzili [Kullanım Menzili: 4,9] kazanır ve (+120% Toplam Fiziksel Saldırı) (+hedefin Maks. HP'sinin %6'sı) Büyü Hasarı verir. Ayrıca hedefi 1,5 saniye %30 yavaşlatır ve Khufra'yı Maks. HP'sinin %8'i kadar iyileştirir."
      },
      {
        "key": "Yetenek 1",
        "name": "Yetenek 1",
        "desc": "Khufra kolundaki bandajı çekerek kendini belirtilen yöne fırlatır; yolundaki tüm düşman birimlere 50-100 artı Maks. HP'sinin %7 (+1,5% Ekstra Fiziksel Saldırı)'si Fiziksel Hasar verir. En uzak mesafeye ışınlandığında veya ilk düşman kahramanla karşılaştığında Khufra anında durur."
      },
      {
        "key": "Yetenek 2",
        "name": "Bouncing Ball",
        "desc": "Khufra bandajla kendini sihirli sekme topuna sarar; kendi Fiziksel ve Büyü Savunmasını %30-%100 artırır. Khufra'nın üzerinden ışınlanma yeteneği kullanmaya çalışan düşmanlar havaya savrulur. Sihirli sekme topu her yere çarptığında 50-100 artı %3 (+2% Ekstra Fiziksel Saldırı) Büyü Hasarına eşit hasar verir."
      },
      {
        "key": "Ulti",
        "name": "Ulti",
        "desc": "Khufra çevresindeki tüm düşman hedefleri ön tarafına çeker; 300-600 (+100% Toplam Fiziksel Saldırı) Fiziksel Hasar verir ve onları 1,25-1,75 saniye yavaşlatır. Düşmanlar duvarlara çarpılırsa %150 ek Fiziksel Hasar alır."
      }
    ],
    "build": {
      "spell": "Sıçrama",
      "emblems": [
        "Tank Amblemi",
        "Canlılık",
        "Azim",
        "Sarsıcı Patlama"
      ],
      "items": [
        "Büyü Çizmeleri",
        "Gök Gürültüsü Kemeri",
        "Lanetli Miğfer",
        "Savaş Baltası",
        "Muhafız Miğferi",
        "Umutsuzluk Kılıcı"
      ]
    }
  },
  {
    "slug": "kimmy",
    "name": "Kimmy",
    "title": "Altın Koridoru, Orta Koridor",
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
        "desc": "Kimmy Spray Gun kullanırken farklı yönlere hareket edip nişan alabilir ancak belirli bir düşmana kilitlenemez. Spray Gun saldırısı (+22% Toplam Fiziksel Saldırı) (+27% Toplam Büyü Gücü) Büyü Hasarı verir. Düşman kahramanlara/kahraman olmayan birimlere vurmak 6/3 Starlium yeniler. Maksimum Starlium'da Kimmy'nin Temel Vuruşları güçlendirilir."
      },
      {
        "key": "Yetenek 1",
        "name": "Yetenek 1",
        "desc": "Kaynak açıklamada mekanik detayı verilmemiş (yalnızca ikon varyantları notu yer alıyor)."
      },
      {
        "key": "Yetenek 2",
        "name": "Starlium Beam",
        "desc": "Kimmy hedef yöne Starlium Beam ateşler; bu ışın yolundaki düşmanları 2 saniye sabitler ve 300 (+50% Toplam Fiziksel Saldırı) (+60% Toplam Büyü Gücü) Büyü Hasarı verir. Vurulan her düşman kahraman için 20 Starlium kazanır."
      },
      {
        "key": "Ulti",
        "name": "Traction Pulse",
        "desc": "Kimmy şarj olup hedef yöne Traction Pulse ateşler. Bir düşmana çarptığında veya maksimum menziline ulaştığında patlayarak yakındaki düşmanlara 200 (+60% Toplam Fiziksel Saldırı) (+72% Toplam Büyü Gücü) Büyü Hasarı verir ve içindeki düşmanları %75 yavaşlatan bir kuvvet alanı oluşturur. 1 saniye sonra alan patlar."
      }
    ],
    "build": {
      "spell": "Sıçrama",
      "emblems": [
        "Büyücü Amblemi",
        "Yırtma",
        "Silah Ustası",
        "Savaş Çığlığı"
      ],
      "items": [
        "Dahi Asası",
        "Yoğun Enerji",
        "Kutsal Kristal",
        "İlahi Glaive",
        "Dilek Feneri",
        "Berserker Öfkesi"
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
        "desc": "Lancelot her ışınlandığında veya hücum ettiğinde hasarı 4 saniyeliğine %7,5 artırır; en fazla %30'a çıkar."
      },
      {
        "key": "Yetenek 1",
        "name": "Puncture",
        "desc": "Lancelot belirlenen yöne hücum eder; yolundaki düşmanlara 100-250 (+50% Toplam Fiziksel Saldırı) Fiziksel Hasar verir ve vurduğu ilk işaretsiz düşmana Kılıç İşareti uygular. Kılıç İşareti 3 saniye sürer. Lancelot bir düşmana Kılıç İşareti uygulamayı başarırsa bu yeteneğin bekleme süresi sıfırlanır."
      },
      {
        "key": "Yetenek 2",
        "name": "Thorned Rose",
        "desc": "Lancelot hedef yöne 3 kez vurur; her seferinde vurduğu düşmanlara 225-400 (+100% Ekstra Fiziksel Saldırı) Fiziksel Hasar verir (birden çok düşman vurulduğunda hasar %30'a düşer). Bu süreçte hedef alınamaz ve dokunulmazdır. Bölgenin merkezindeki düşmanlar 3 vuruşun tamamını alır ve %20 yavaşlar."
      },
      {
        "key": "Ulti",
        "name": "Phantom Execution",
        "desc": "Kısa bir şarj süresinin ardından Lancelot hedef yöne cellat vuruşu yaparak 350 (+170% Toplam Fiziksel Saldırı) Fiziksel Hasar verir. Süreç boyunca dokunulmazdır."
      }
    ],
    "build": {
      "spell": "Buz İntikamı",
      "emblems": [
        "Suikastçı Amblemi",
        "Çeviklik",
        "Deneyimli Avcı",
        "Öldürme Coşkusu"
      ],
      "items": [
        "Sağlam Çizmeler",
        "Savaş Baltası",
        "Kaba Kuvvet Göğüslüğü",
        "Sonsuz Savaş",
        "Kraliçe Kanatları",
        "Yıkıcı Kükreyiş"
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
        "desc": "Lapu-Lapu her hasar verdiğinde 10 Bravery Blessing kazanır (kahraman olmayan birimlerden yarı yarıya). Bravery Blessing dolduğunda sonraki Temel Vuruşu veya Justice Blades'i güçlenir ve Lapu-Lapu'ya 2,5 saniyeliğine 250 (+65 × Kahraman Seviyesi) hasar emen kalkan verir. Güçlendirilmiş Temel Vuruş Lapu-Lapu'nun hedefe doğru atılmasını sağlar."
      },
      {
        "key": "Yetenek 1",
        "name": "DefaultHeavy Sword Stance Justice Blades",
        "desc": "Lapu-Lapu hedef yöne iki bumerang bırakır. Her bumerang gidiş ve dönüş yolunda vurduğu düşmanlara 175-300 (+50% Toplam Fiziksel Saldırı) Fiziksel Hasar verir."
      },
      {
        "key": "Yetenek 2",
        "name": "Yetenek 2",
        "desc": "Kaynak açıklamada yalnızca Ağır Kılıç Duruşu (Heavy Sword Stance) bilgisi yer alıyor; mekanik detayı verilmemiş."
      },
      {
        "key": "Ulti",
        "name": "DefaultHeavy Sword Stance Bravest FighterMorph",
        "desc": "Lapu-Lapu hedef konuma sıçrarken ikiz kılıçlarını birleştirir; inişte 300-500 (+80% Toplam Fiziksel Saldırı) Fiziksel Hasar verir ve düşmanları 1 saniye %60 yavaşlatır. Lapu-Lapu bu yetenekten ve dönüşmüş durumdaki yeteneklerden 3 kat Bravery Blessing kazanır. Sonraki 10 saniye Büyük Savaşçı durumuna girer."
      }
    ],
    "build": {
      "spell": "Sıçrama",
      "emblems": [
        "Savaşçı Amblemi",
        "Heyecan",
        "Kan Festivali",
        "Cesur Saldırı"
      ],
      "items": [
        "Sağlam Çizmeler",
        "Savaş Baltası",
        "Buz Hakimiyeti",
        "Kraliçe Kanatları",
        "Kaba Kuvvet Göğüslüğü",
        "Kadim Zırh"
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
        "name": "Yıkıcı Silah",
        "desc": "Uzak hedeflere temel vuruş ve yeteneklerle daha fazla hasar verir; menzili zamanla büyür."
      },
      {
        "key": "Yetenek 1",
        "name": "Malefic Bomb",
        "desc": "İleri yönde patlayıcı enerji gönderir. İsabet eden kahramana ek menzil ve hareket hızı kazandırır."
      },
      {
        "key": "Yetenek 2",
        "name": "Void Projectile",
        "desc": "Enerjiyi patlatarak rakipleri yavaşlatır; mesafeyi korumak için idealdir."
      },
      {
        "key": "Ulti",
        "name": "Destruction Rush",
        "desc": "Çok uzak mesafeden yıkıcı bir ışın gönderir; bitirme ve dürtme için kullanılır."
      }
    ],
    "build": {
      "spell": "İlham",
      "emblems": [
        "Nişancı Amblemi",
        "Ölümcül",
        "Silah Ustası",
        "Kuantum Yükü"
      ],
      "items": [
        "Çevik Çizmeler",
        "Berserker Öfkesi",
        "Rüzgar Konuşmacısı",
        "Şeytan Avcısı Kılıcı",
        "Yıkıcı Silah",
        "Deniz Teber"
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
        "desc": "Leomord'un Temel Vuruşları, Maks. HP'si %50'nin altındaki düşmanlara garantili kritik vurur ve %200 hasar verir. Leomord kazandığı her %1 Kritik Şans'ı 2 Fiziksel Saldırıya dönüştürür."
      },
      {
        "key": "Yetenek 1",
        "name": "Yetenek 1",
        "desc": "Kaynak açıklamada yalnızca Binek Durumu (Mounted State) bilgisi yer alıyor; mekanik detayı verilmemiş."
      },
      {
        "key": "Yetenek 2",
        "name": "Yetenek 2",
        "desc": "Kaynak açıklamada yalnızca Binek Durumu (Mounted State) bilgisi yer alıyor; mekanik detayı verilmemiş."
      },
      {
        "key": "Ulti",
        "name": "Ulti",
        "desc": "Leomord Barbiel'i yanına çağırır; yoldaki düşmanlara 350-550 (+100% Toplam Fiziksel Saldırı) Fiziksel Hasar verir. Barbiel Leomord ile temas ederse Binek Durumu'na girerler ve 2 saniyede azalan şekilde %30 Hareket Hızı kazanır. Binek Durumu'nda Leomord yeni bir yetenek seti kazanır."
      }
    ],
    "build": {
      "spell": "İntikam",
      "emblems": [
        "Nişancı Amblemi",
        "Heyecan",
        "Deneyimli Avcı",
        "Öldürme Coşkusu"
      ],
      "items": [
        "Sağlam Çizmeler",
        "Savaş Baltası",
        "Sonsuz Savaş",
        "Kaba Kuvvet Göğüslüğü",
        "Kraliçe Kanatları",
        "Yıkıcı Silah"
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
        "desc": "Lesley 5 saniye hasar almazsa sonraki Temel Vuruşu ek menzil ve %50 Kritik Şans kazanır; 50 (+100% Toplam Fiziksel Saldırı) Gerçek Hasar verir (minyonlara karşı %20 ek hasar). Lesley'in kazandığı her sabit Fiziksel Delme puanı %0,5 Kritik Hasara dönüştürülür ancak temel Kritik Hasarı azaltılır."
      },
      {
        "key": "Yetenek 1",
        "name": "Master of Camouflage",
        "desc": "Lesley Kamuflaj durumuna girer; çift Enerji Yenilenmesi, %40 ek Hareket Hızı ve 85-135 ek Fiziksel Saldırı kazanır. Durum 3 saniye veya Lesley hasar alıncaya ya da verinceye kadar sürer. Düşmanlar Lesley'in konumunu çevrelerindeki bozulmalar yoluyla tespit edebilir."
      },
      {
        "key": "Yetenek 2",
        "name": "Tactical Grenade",
        "desc": "Lesley hedef yöne taktik el bombası fırlatıp hafifçe geriye sıçrar; konideki düşmanlara 150-300 hasar verir ve onları geri savurur. Lesley bu yeteneği Ulti Snipe sırasında durumu iptal etmek ve anında hedefe Fatal Bullet ateşlemek için kullanabilir. Saldırı yalnızca ateşlenmemiş Fatal Bullet'lar varken tetiklenir."
      },
      {
        "key": "Ulti",
        "name": "Ultimate Snipe",
        "desc": "Lesley yakındaki düşmanlara görüş kazanır ve hedef düşman kahramana kilitlenerek arka arkaya 4 Lethal Bullet ateşler; her biri 250-350 (+80% Ekstra Fiziksel Saldırı) (+düşmanın Kayıp HP'sinin %5'i) Fiziksel Hasar verir ve isabette 10 enerji yeniler. Mermiler diğer düşman kahramanlar tarafından bloklenebilir."
      }
    ],
    "build": {
      "spell": "Sıçrama",
      "emblems": [
        "Savaşçı Amblemi",
        "Ölümcül",
        "Silah Ustası",
        "Ölümcül Tutuşturma"
      ],
      "items": [
        "Berserker Öfkesi",
        "Gökyüzü Delen",
        "Heptaseas Kılıcı",
        "Yıkıcı Kükreyiş",
        "Umutsuzluk Kılıcı",
        "Sonsuz Savaş"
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
        "desc": "Ling'in Hafiflik yeteneği duvarlar arasında sıçramasına yardımcı olur. Duvar üzerinde dinlenirken saniyede 4 Hafiflik Puanı ve hasar verdiği her seferde 5 ek Hafiflik Puanı kazanır. Ling tüm kaynaklardan 1,6 kat Kritik Şans kazanır ancak yalnızca %150 Kritik Hasarı vardır."
      },
      {
        "key": "Yetenek 1",
        "name": "Finch Poise",
        "desc": "Pasif: Ling'in Kritik Şansı kalıcı olarak %2,5-%12,5 artar. Aktif: Ling Hafiflik yeteneğini kullanarak belirlenmiş duvara sıçrar, yarı gizlilik durumuna girer, Hafiflik Puanlarını daha hızlı yeniler ve %30 Hareket Hızı kazanır. Ling hasar alırsa yarı gizlilik durumundan çıkar. Kontrol edilirse de durumdan çıkar."
      },
      {
        "key": "Yetenek 2",
        "name": "Defiant Sword",
        "desc": "Ling belirlenen yöne hücum eder ve varış noktasında yakındaki düşmanları bıçaklar; 300-400 (+40% Toplam Fiziksel Saldırı) Fiziksel Hasar verir. Ling bu yeteneği duvarda iken kullanırsa yerde hedef konuma atılır; küçük bölgedeki düşmanlara 300-400 (+40% Toplam Fiziksel Saldırı) Fiziksel Hasar verir."
      },
      {
        "key": "Ulti",
        "name": "Tempest of Blades",
        "desc": "Ling havaya sıçrayarak 1,5 saniyeliğine dokunulmaz olur ve %10 ek Hareket Hızı kazanır. Havada iken özgürce hareket edebilir. Ardından yere inerek bölgedeki düşmanlara 250-450 (+100% Toplam Fiziksel Saldırı) Fiziksel Hasar verir, merkezdekileri 1 saniye havaya savurur ve 8 saniyeliğine Kılıç Alanı oluşturur."
      }
    ],
    "build": {
      "spell": "Buz İntikamı",
      "emblems": [
        "Suikastçı Amblemi",
        "Ölümcül",
        "Savaş Çığlığı",
        "Deneyimli Avcı"
      ],
      "items": [
        "Sağlam Çizmeler",
        "Berserker Öfkesi",
        "Haas Pençeleri",
        "Umutsuzluk Kılıcı",
        "Yıkıcı Kükreyiş",
        "Ölümsüzlük"
      ]
    }
  },
  {
    "slug": "lolita",
    "name": "Lolita",
    "title": "Dolaşım",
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
        "desc": "Her 2,5 saniyede Noumenon Enerji Çekirdeği Lolita'ya ve yakındaki müttefiklere 50 (+10 × Kahraman Seviyesi) kalkan verir. Bu kalkan en fazla 6 kez istiflenebilir ve 30 saniye sürer."
      },
      {
        "key": "Yetenek 1",
        "name": "Power Charge",
        "desc": "Lolita hedef yöne atılır. 4 saniye içinde yapacağı sonraki Temel Vuruşu hedefe kısa atılma ile 300-550 (+100% Toplam Fiziksel Saldırı) Fiziksel Hasar verir ve onu 0,5 saniye sersemletir. Bu hasar Minyonlara karşı iki katına çıkar."
      },
      {
        "key": "Yetenek 2",
        "name": "Yetenek 2",
        "desc": "Lolita kalkanını kaldırır ve gelen tüm menzilli Temel Vuruşları ve Mermileri 3 saniyeliğine kalkan yönünde yansıtır. Kalkan 1500-3000 (+15% Toplam HP) hasar aldıktan sonra kırılır. Saldıranın ekipmanının Benzersiz Pasiflerinden gelen hasar ve etkiler yansımaya dahildir."
      },
      {
        "key": "Ulti",
        "name": "Noumenon Blast",
        "desc": "Lolita şarj olmaya başlar ve yelpaze biçimli bölgedeki düşmanları 2 saniye %50 yavaşlatır. Şarj tamamlandığında veya durduğunda Lolita çekicini yere vurur; bölgedeki düşmanlara en fazla 500-900 (+100% Toplam Fiziksel Saldırı) Fiziksel Hasar verir ve onları en fazla 2 saniye sersemletir (hasar ve sersemletme süresi şarj süresiyle orantılıdır)."
      }
    ],
    "build": null
  },
  {
    "slug": "lukas",
    "name": "Lukas",
    "title": "EXP Koridoru, Orman",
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
        "name": "Pasif",
        "desc": "Lukas saniyede 1 Resolve kazanır ve kahramanlara hasar verdiğinde ek 2 Resolve kazanır. Kutsal Canavar formunda iken saniyede 10 Resolve tüketir."
      },
      {
        "key": "Yetenek 1",
        "name": "Human FormSacred Beast Form Flash Combo",
        "desc": "Pasif: Lukas Flash Combo'yu Temel Vuruşlarıyla en fazla 2 kez güçlendirebilir; 4 saniye sürer. Lukas tüm Vigor'u tüketerek Pulverize'i açığa çıkarır; 300 (+120% Toplam Fiziksel Saldırı) Fiziksel Hasar verir, tüketilen Vigor'a göre ek saldırılar yapar (bir kahramana vurduğunda Maks. HP'sinin %8'i kadar HP yeniler): 1 İstif ve devamı."
      },
      {
        "key": "Yetenek 2",
        "name": "Human FormSacred Beast Form Flash Step",
        "desc": "Lukas hedef yöne atılır ve 4 saniye içinde yapacağı sonraki Temel Vuruşunu Flash Strike'a dönüştürür. Flash Strike: Lukas düşmanın arkasına ışınlanır ve 60 (+125% Toplam Fiziksel Saldırı) Fiziksel Hasar verir. Ardından Saldırı Menzilini artırır, %20 Hareket Hızı ve %20 Saldırı Hızı kazanır ve Temel Vuruşlarla yıldırım fırtınaları çağırır."
      },
      {
        "key": "Ulti",
        "name": "Human FormSacred Beast Form Unleash the BeastMorph",
        "desc": "Lukas Kutsal Canavar formuna dönüşür. Bu durumdayken temel Hareket Hızı 30 artar, tüm özellikleri %15 artar ve yetenekleri yeni etkiler kazanır. Tekrar kullan: Kutsal Canavar formundaki Lukas hedef yöne Shockwave Blast ateşler; bu, bir düşman kahramana çarpınca veya maksimum menziline ulaşınca patlar."
      }
    ],
    "build": {
      "spell": "Sıçrama",
      "emblems": [
        "Savaşçı Amblemi",
        "Yırtma",
        "Kan Festivali",
        "Zamansal Hüküm"
      ],
      "items": [
        "Avcı Saldırısı",
        "Sağlam Çizmeler",
        "Savaş Baltası",
        "Kraliçe Kanatları",
        "Kehin",
        "Yıkıcı Kükreyiş"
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
        "desc": "Lunox Kaos ve Düzen güçleri tarafından bükülür. Lunox Düzen Gücü kullandığında, kazandığı her %1 Büyü Delme için %0,5 Büyü Vampirliği kazanır. Lunox Kaos Gücü kullandığında, Büyü Vampirliğinin her %1'i için %0,5 Büyü Delme kazanır."
      },
      {
        "key": "Yetenek 1",
        "name": "Starlight Pulse",
        "desc": "Lunox yakındaki düşmanların üzerine yıldız ışığı yağmuru çağırır; 200-350 (+110% Toplam Büyü Gücü) Büyü Hasarı verir. Yıldız ışığı ardından Lunox'a döner; her biri 75-100 (+30% Toplam Büyü Gücü) HP yeniler. Düşman kahramanlara vurduğunda yenilenen HP iki katına çıkar. Kullanım sonrası bir Düzen Gücü istifi verir."
      },
      {
        "key": "Yetenek 2",
        "name": "Chaos Assault",
        "desc": "Lunox bir düşmana Kaos Enerjisi salar; 250-350 (+120% Toplam Büyü Gücü) (+hedefin Toplam HP'sinin %2,5-%5'i) Büyü Hasarına eşit hasar verir (Yaratıklara karşı Maks. HP'nin %1,5-%3'ü). Kullanım sonrası bir Kaos Gücü istifi verir."
      },
      {
        "key": "Ulti",
        "name": "Ulti",
        "desc": "Lunox Kaos ve Düzen güçleri tarafından bükülür; kaynak metin bu noktada kesiliyor ('Düzen Gücü kullandığında kazanır...' ifadesi yarım kalmış)."
      }
    ],
    "build": {
      "spell": "Sıçrama",
      "emblems": [
        "Büyücü Amblemi",
        "Yırtma",
        "Fırsat Avcısı",
        "Ölümcül Tutuşturma"
      ],
      "items": [
        "Gizemli Çizmeler",
        "Dahi Asası",
        "Gökyüzü Delen",
        "Parlayan Asa",
        "İlahi Glaive",
        "Kutsal Kristal"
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
        "desc": "Luo Yi'nin yetenekleri savaş alanında Yin/Yang Mühürleri oluşturur. Her Mühür en fazla 6 saniye sürer. Zıt nitelikli Mühürler belirli mesafe içinde olduklarında Yin-Yang Tepkimesi tetikler; işaretli düşman kahramanlara 365 (+20 × Kahraman Seviyesi) (+190% Toplam Büyü Gücü) Büyü Hasarı verir, onları 1 saniye sersemletir ve ek etki uygular."
      },
      {
        "key": "Yetenek 1",
        "name": "Dispersion",
        "desc": "Luo Yi hedef yöne Yin/Yang enerjisi kullanır; ilk vurduğu düşmana ve konide arkasındakilere 210-410 (+120% Toplam Büyü Gücü) Büyü Hasarı verir. Vurulan düşman kahramanlar Yin/Yang Mührü ile işaretlenir. Luo Yi en fazla 4 Dispersion yükü depolar ve her 8 saniyede 1 yük kazanır. Her Yin-Yang Tepkimesinde de 1 yük kazanır."
      },
      {
        "key": "Yetenek 2",
        "name": "Rotation",
        "desc": "Luo Yi hedef konuma Yang Alevi/Yin Suyu çağırır; vurduğu düşmanlara 250-350 (+50% Toplam Büyü Gücü) Büyü Hasarı verir ve onları 0,5 saniye %60 yavaşlatır. Yang Alevi/Yin Suyu ardından 6 saniye konumda kalır; her 0,7 saniyede 50-70 (+10% Toplam Büyü Gücü) Büyü Hasarı verir. Ayrıca Yin-Yang Tepkimesi tetikleyebilir."
      },
      {
        "key": "Ulti",
        "name": "Ulti",
        "desc": "Aktif: Luo Yi çevresinde Işınlanma Çemberi oluşturur ve hedef konumu (20 birim içinde) varış noktası olarak işaretler. 3 saniye gecikmenin ardından Çember içindeki müttefik kahramanlar (kendisi dahil) o konuma ışınlanır. Pasif: Luo Yi'nin Bekleme Süresi Azaltması %6-%10 artar."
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
        "desc": "Lylia, Gloom alanındayken Hareket Hızı %15 artar. Ayrıca Gloom her yükseltildiğinde Hareket Hızı %5 artar; en fazla 4 kez veya %20 istiflenir, maksimum %35 Hareket Hızı artışına ulaşır."
      },
      {
        "key": "Yetenek 1",
        "name": "Magic Shockwave",
        "desc": "Lylia hat boyunca Gloom gönderir; yolundaki düşmanlara 250 / 300 / 350 / 400 / 450 / 500 (+100% Büyü Gücü) Büyü Hasarı verir ve onları 1,5 saniye %40 yavaşlatır. Gloom Gölge Enerjisine dokunursa onu yutar ve patlatır."
      },
      {
        "key": "Yetenek 2",
        "name": "Shadow Energy",
        "desc": "Lylia bir konumda Gölge Enerjisi yoğunlaştırır; vurduğu düşmanlara 100 / 112 / 124 / 136 / 148 / 160 (+50% Toplam Büyü Gücü) Büyü Hasarı verir ve onları 0,5 saniye %80 yavaşlatır. Gölge Enerjisi Gloom veya Magic Shockwave tarafından patlatılırsa ek 250 / 280 / 310 / 340 / 370 / 400 (+100% Büyü Gücü) hasar vererek patlar."
      },
      {
        "key": "Ulti",
        "name": "Black Shoes",
        "desc": "Lylia 4 saniye önce olduğu gibi Black Shoes konumuna döner; tüm 5 Gölge Enerjisi yükünü, HP ve Mana'sının %100'ünü önceki duruma geri yükler ve ek %10 / %15 / %20 Maks. HP kazanır. Ayrıca Hareket Hızı 2 / 3 / 4 saniyeliğine %20 artar. Lylia ışınlanırken hedef alınamaz."
      }
    ],
    "build": {
      "spell": "Sıçrama",
      "emblems": [
        "Büyücü Amblemi",
        "İlham",
        "Fırsat Avcısı",
        "Kirli Öfke"
      ],
      "items": [
        "Büyü Çizmeleri",
        "Parlayan Asa",
        "Dahi Asası",
        "Yıldırım Asası",
        "Kutsal Kristal",
        "Kış Tacı"
      ]
    }
  },
  {
    "slug": "marcel",
    "name": "Marcel",
    "title": "Dolaşım",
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
        "desc": "Marcel'in bölünmüş ruhu Clemar, anı dondurmak için kameraya girer. Marcel'in Temel Vuruşları 50 (+40% Toplam Fiziksel Saldırı) (+40% Toplam Fiziksel Savunma) (+40% Toplam Büyü Savunması) Fiziksel Hasar verir ancak Kritik vuramaz. Ek Saldırı Hızından yararlanamaz. Ek HP, %1,5 Hibrit Savunmaya dönüştürülür. Clemar otomatik olarak anlık görüntü çeker."
      },
      {
        "key": "Yetenek 1",
        "name": "Framed Moment",
        "desc": "Clemar Marcel'in çevresindeki bir bölgeye odaklanır ve menzildeki düşman kahramanları %20 yavaşlatır. 2,5 saniye sonra çekimi tamamlar; menzildeki düşmanlara 370-520 (+50% Toplam Fiziksel Saldırı) (+100% Toplam Fiziksel Savunma) (+100% Toplam Büyü Savunması) Fiziksel Hasar verir ve onları 1 saniye sabitler."
      },
      {
        "key": "Yetenek 2",
        "name": "Tracking Shot",
        "desc": "Marcel 3 saniyeliğine Tracking Haste durumuna girer; %15-%27,5 Hareket Hızı kazanır (bir düşman kahramana doğru hareket ederken %75-%112,5'e çıkar). Tekrar kullan: Marcel hedef yöne atılır ve geride kadraj hayaleti bırakır. Framed Moment aktifse Clemar orijinal konumda kalarak çekime devam eder."
      },
      {
        "key": "Ulti",
        "name": "Golden Hour",
        "desc": "Marcel ve Clemar ortak çekim yapar. Kısa gecikmenin ardından Clemar belirlenen bölgeyi 3 saniyeliğine geniş açıyla çeker. Bu sürede Marcel bölge içinde Tracking Haste durumuna girer. Diğer tüm birimler Frozen Moment durumuna girer ve Marcel'den gelenler hariç tüm etkilere bağışıklı olur. Tüm menzilli Temel Vuruşlar ve mermiler de donar."
      }
    ],
    "build": {
      "spell": "Yeniden Canlandırma",
      "emblems": [
        "Destek Amblemi",
        "Atiklik",
        "Vahşi Doğanın Kutsaması",
        "Odaklanma İşareti"
      ],
      "items": [
        "Hızlı Çizmeler",
        "Gök Gürültüsü Kemeri",
        "Vaha Matarası",
        "Kehin",
        "Kan Kanatları",
        "Ölümsüzlük"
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
        "name": "Pasif",
        "desc": "Martis her yetenek kullandığında Saldırı Hızı %30 artar; en fazla %120. 4 saniye sürer. Tam istifte Martis (6 × Kahraman Seviyesi) ek Saldırı kazanır."
      },
      {
        "key": "Yetenek 1",
        "name": "Asura Aura",
        "desc": "Martis önündeki yelpaze biçimli bölgeye düşmanları çeker ve 350-650 (+130% Ekstra Fiziksel Saldırı) Fiziksel Hasar verir; onları 2 saniye %40 yavaşlatır."
      },
      {
        "key": "Yetenek 2",
        "name": "Yetenek 2",
        "desc": "Kaynak açıklamada mekanik detayı verilmemiş (yalnızca görsel dosya adları yer alıyor)."
      },
      {
        "key": "Ulti",
        "name": "Decimation",
        "desc": "Martis belirlenmiş bir düşman kahramana hamle yapar; 800-1000 (+100% Ekstra Fiziksel Saldırı) Fiziksel Hasar verir (düşmanın HP'si %50'nin altındaysa Gerçek Hasar verir). Düşman bu yetenekle öldürülürse Martis yeteneği 10 saniye içinde tekrar kullanabilir ve 5 saniyede yavaş yavaş azalan %100 ek Hareket Hızı kazanır. Her ardışık kullanımda etki artar."
      }
    ],
    "build": {
      "spell": "İntikam",
      "emblems": [
        "Savaşçı Amblemi",
        "Heyecan",
        "Kan Festivali",
        "Öldürme Coşkusu"
      ],
      "items": [
        "Sağlam Çizmeler",
        "Gökyüzü Delen",
        "Savaş Baltası",
        "Umutsuzluk Kılıcı",
        "Kraliçe Kanatları",
        "Yıkıcı Kükreyiş"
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
        "desc": "Ayı Kral tarafından kutsanan Masha'nın 3 HP barı vardır ve hepsi tükenene kadar ölmez. Bir HP barı kaybettiği her seferde bir hasar örneğini yok sayabilir. Masha'nın yalnızca iki HP barı kaldığında yetenekleri yalnızca orijinal HP Maliyetinin %50'sini gerektirir. Yalnızca bir HP barı kaldığında yetenek kullanmak için HP harcaması gerekmez."
      },
      {
        "key": "Yetenek 1",
        "name": "Wild PowerSpeed Up",
        "desc": "Pasif: Masha, Temel Vuruşlarının hedefin HP'sinin %1 (+0,5% Ekstra Fiziksel Saldırı)'ine eşit ek Fiziksel Hasar vermesini sağlayan Vahşi Güç kazanır (Yaratıklara karşı en fazla 60; Kuleler veya Üsse etki etmez). Aktif: Masha %24 HP harcayarak Hareket Hızını 1,5 saniyeliğine %60 artırır. Ayrıca Saldırı Hızını artırır."
      },
      {
        "key": "Yetenek 2",
        "name": "Howl Shock",
        "desc": "Masha %24 HP harcayarak düşmanlara kükrer; 200-300 (+100% Toplam Fiziksel Saldırı) Fiziksel Hasar verir ve Saldırı Hızlarını 2 saniye %50 azaltır."
      },
      {
        "key": "Ulti",
        "name": "Thunderclap",
        "desc": "Masha %34 HP harcayarak bir düşman kahramana hamle yapar (hamle sırasında kalabalık kontrolüne bağışıklıdır); 200-500 (+200% Toplam Fiziksel Saldırı) Fiziksel Hasar verir, onu 2 saniye %25 yavaşlatır ve yakındaki düşmanları geri savurur. Bu yeteneğin bekleme süresi Masha her HP barı kaybettiğinde sıfırlanır."
      }
    ],
    "build": {
      "spell": "Sıçrama",
      "emblems": [
        "Suikastçı Amblemi",
        "Ölümcül Tutuşturma",
        "Usta Suikastçı",
        "Heyecan"
      ],
      "items": [
        "Heptaseas Kılıcı",
        "Hızlı Çizmeler",
        "Umutsuzluk Kılıcı",
        "Yıkıcı Kükreyiş",
        "Deniz Teber",
        "Avcı Saldırısı"
      ]
    }
  },
  {
    "slug": "mathilda",
    "name": "Mathilda",
    "title": "Dolaşım",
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
        "desc": "Mathilda hareket ederken istif kazanır. Tam yüklendiğinde sonraki Temel Vuruşu güçlenir; hedefe 200 (+100% Toplam Fiziksel Saldırı) (+100% Toplam Büyü Gücü) Büyü Hasarı verir ve ona 2,5 saniyede azalan 80 Hareket Hızı kazandırır."
      },
      {
        "key": "Yetenek 1",
        "name": "Soul Bloom",
        "desc": "Mathilda 4 saniyeliğine atalarının gücüyle rezonansa girer; hareket mesafesi arttıkça ruhları çeker (en fazla 6 ruh). Yeteneğin süresi bitince veya Mathilda yeteneği tekrar kullanınca ruhlar yakındaki düşmanlara saldırır; her biri 275-500 (+80% Toplam Büyü Gücü) Büyü Hasarı verir ve konumlarını ortaya çıkarır."
      },
      {
        "key": "Yetenek 2",
        "name": "Guiding Wind",
        "desc": "Mathilda hedef yöne sıçrar ve çevresinde alan oluşturur; 3 saniyeliğine 500-1000 (+180% Toplam Büyü Gücü) kalkan ve %25 ek Hareket Hızı kazanır. Alanla temas eden müttefik kahramanlar %60 kalkan ve Guiding Wind alır. Guiding Wind'i tetikleyen ilk müttefik kahraman Mathilda'ya yönlendirilir."
      },
      {
        "key": "Ulti",
        "name": "Circling Eagle",
        "desc": "Mathilda hedef düşman kahramana Soul Mark uygular ve en fazla 3,5 saniye onun çevresinde döner; bu sırada ruhları yakındaki düşman kahramanlara uçar, her biri 40 (+15% Toplam Büyü Gücü) Büyü Hasarı verir. Soul Bloom, Soul Mark'lı hedefe öncelik verir. Süre içinde Mathilda atılacağı alanı seçebilir."
      }
    ],
    "build": {
      "spell": "Sürat",
      "emblems": [
        "Destek Amblemi",
        "Atiklik",
        "Vahşi Doğanın Kutsaması",
        "Kuantum Yükü"
      ],
      "items": [
        "Hızlı Çizmeler",
        "Gök Gürültüsü Kemeri",
        "Kraliçe Kanatları",
        "Vaha Matarası",
        "Kaba Kuvvet Göğüslüğü",
        "Buz Kraliçesi Asası"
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
        "desc": "Melissa minyonlara, yaratıklara ve çağrılmış birimlere %125 hasar verir."
      },
      {
        "key": "Yetenek 1",
        "name": "Yetenek 1",
        "desc": "Melissa ileri kayar ve 3 saniyeliğine Saldırı Hızını artırır. Melissa, Muddles'a saldırarak düşmana hasar verdiğinde bu yeteneğin bekleme süresi her seferinde 0,5 saniye azalır."
      },
      {
        "key": "Yetenek 2",
        "name": "Yetenek 2",
        "desc": "Muddles'ı kötü adamları tutması için dışarı fırlatır; ilk isabette 250-400 (+80% Toplam Fiziksel Saldırı) Fiziksel Hasar verir ve yakındaki düşman kahramanları ve birimleri Muddles'a bağlar. Ardından Melissa kötü adamları deler, Giggles de Muddles'a vurarak kötü adamları cezalandırır."
      },
      {
        "key": "Ulti",
        "name": "Ulti",
        "desc": "Melissa, Muddles'ı çevresini koruması için çağırır; 4 saniyeliğine kötü adamların yaklaşmasına izin vermez. Etkinleştirildiğinde alan Melissa'yı geri savurur, kubbe oluşturur; bölgedeki düşmanlara sürekli hasar verip onları püskürtür ve 500-900 (+100% Toplam Büyü Gücü) hasar verir."
      }
    ],
    "build": {
      "spell": "İlham",
      "emblems": [
        "Nişancı Amblemi",
        "Ölümcül",
        "Usta Suikastçı",
        "Zayıflık Avcısı"
      ],
      "items": [
        "Haas Pençeleri",
        "Rüzgar Konuşmacısı",
        "Yıkıcı Silah",
        "Berserker Öfkesi",
        "Deniz Teber",
        "Umutsuzluk Kılıcı"
      ]
    }
  },
  {
    "slug": "minotaur",
    "name": "Minotaur",
    "title": "Dolaşım",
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
        "desc": "Minotaur bir düşman kahramana yetenekle kitle kontrolü uyguladığında, hedefin Hibrit Savunmasını 2 saniyeliğine 5 (+0.5 × Kahraman Seviyesi) azaltır. Bir müttefiki yetenekle iyileştirdiğinde de Hibrit Savunmasını aynı değer kadar 2 saniyeliğine artırır. Bu etkiler Öfkeli durumda iki katına çıkar."
      },
      {
        "key": "Yetenek 1",
        "name": "Despair Stomp",
        "desc": "Minotaur hedef konuma sıçrayarak bölgedeki düşmanlara 280–355 (+%60 Toplam Fiziksel Saldırı) Fiziksel Hasar verir ve onları kısa süreliğine havaya savurur. İsabet eden düşmanlar %40 yavaşlar; Minotaur'un Temel Vuruşları 2 saniyeliğine +%3 Toplam HP kadar ek Fiziksel Hasar verir."
      },
      {
        "key": "Yetenek 2",
        "name": "Motivation Roar",
        "desc": "Minotaur kendini ve yakındaki müttefik kahramanları motive ederek onlara 260–360 (+%100 Toplam Büyü Gücü) HP kazandırır; kendisi kayıp HP'sinin %5'i kadar iyileşir. Öfkeli durumda 2 saniyeliğine Öfkeli Yenilenme kazanır; bu sürede Temel Vuruşla her vurulduğunda HP yeniler."
      },
      {
        "key": "Ulti",
        "name": "Minoan Fury",
        "desc": "Minotaur Öfkeli duruma girer ve yeri 3 kez vurur. İlk 2 vuruş yakındaki düşmanlara 180–300 (+%85 Toplam Fiziksel Saldırı) Fiziksel Hasar verir ve %70 yavaşlatır; son vuruş 200–300 (+%85 Toplam Fiziksel Saldırı) Gerçek Hasar verir ve hedefleri havaya savurur."
      }
    ],
    "build": {
      "spell": "Yeniden Canlandırma",
      "emblems": [
        "Destek Amblemi",
        "Atiklik",
        "Vahşi Doğanın Kutsaması",
        "Sarsıcı Patlama"
      ],
      "items": [
        "Vaha Matarası",
        "Kehin",
        "Büyü Çizmeleri",
        "Parlak Zırh",
        "Disiplin Omuzluğu",
        "Ölümsüzlük"
      ]
    }
  },
  {
    "slug": "minsitthar",
    "name": "Minsitthar",
    "title": "EXP Koridoru, Dolaşım",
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
        "desc": "Minsitthar'ın Temel Vuruşları ve yetenekleri Kral İşareti uygular (en fazla 5 yük). Azami yüke ulaştığında bir sonraki saldırı tüm yükleri patlatarak 300 (+%6 Toplam HP) Fiziksel Hasar verir, hedefi 0.8 saniye sersemletir ve Minsitthar'a 300 (+%6 Toplam HP) HP iyileştirir."
      },
      {
        "key": "Yetenek 1",
        "name": "Spear of Glory",
        "desc": "Minsitthar Zafer Mızrağı'nı ileri saplayarak 175–300 (+%180 Ekstra Fiziksel Saldırı) Fiziksel Hasar verir ve isabet edenleri %30 yavaşlatır. Mızrak ucunun isabet ettiği düşman kahramanlar 0.6 saniye sersemler. Kısa gecikmenin ardından mızrağı geri çeker ve yine 175–300 (+%180 Ekstra Fiziksel Saldırı) Fiziksel Hasar verir."
      },
      {
        "key": "Yetenek 2",
        "name": "Shield AssaultReduce DMG",
        "desc": "Minsitthar kalkanının gücünü serbest bırakarak dikdörtgen bölgedeki tüm düşmanlara 300–450 (+%160 Ekstra Fiziksel Saldırı) Fiziksel Hasar verir ve %80 yavaşlatır (yavaşlatma 2 saniyede hızla azalır). 3 saniyeliğine Phalanx durumuna girer; önden alınan hasar %25–%50 azalır."
      },
      {
        "key": "Ulti",
        "name": "Low level",
        "desc": "Minsitthar ileri atılır ve etrafında bir alan oluşturmak için 4 Kral Muhafızı çağırır. Muhafızlar hareket edemez ama alandaki düşmanlara (+%40 Toplam Fiziksel Saldırı) Fiziksel Hasar verir. Alandaki düşmanlar %20 yavaşlar ve hareket yeteneklerini kullanamaz."
      }
    ],
    "build": {
      "spell": "Sıçrama",
      "emblems": [
        "Nişancı Amblemi",
        "Çeviklik",
        "Toparlan",
        "Zayıflık Avcısı"
      ],
      "items": [
        "Korozyon Tırpanı",
        "Sağlam Çizmeler",
        "Şeytan Avcısı Kılıcı",
        "Altın Asa",
        "Muhafız Miğferi",
        "Buz Hakimiyeti"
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
        "key": "Yetenek 1",
        "name": "Moonlight Arrow",
        "desc": "Bir süre ok yağmuru gibi ek vuruşlar yapar."
      },
      {
        "key": "Yetenek 2",
        "name": "Arrow of Eclipse",
        "desc": "Belirli alandakileri sersemletir."
      },
      {
        "key": "Ulti",
        "name": "Hidden Moonlight",
        "desc": "Kısa görünmezlik ve saldırı hızı kazanır."
      }
    ],
    "build": {
      "spell": "İlham",
      "emblems": [
        "Nişancı Amblemi",
        "Fırsat Avcısı",
        "Kuantum Yükü",
        "Ölümcül"
      ],
      "items": [
        "Rüzgar Konuşmacısı",
        "Berserker Öfkesi",
        "Haas Pençeleri",
        "Yıkıcı Silah",
        "Deniz Teber",
        "Umutsuzluk Kılıcı"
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
        "desc": "Moskov'un Temel Vuruşları hedefi delip arkadakilere [(+%65 (+%3 × Kahraman Seviyesi) Fiziksel Saldırı) Kritik Fiziksel Hasar] verebilir (saldırı etkilerini miras alır). Her Temel Vuruş isabeti Abyss Walker ve Spear of Misery'nin bekleme süresini 0.5 saniye azaltır."
      },
      {
        "key": "Yetenek 1",
        "name": "Abyss Walker",
        "desc": "Moskov hedef konuma ışınlanır ve Saldırı Hızını 3 saniyeliğine 1.15–1.5 katına çıkarır. Bu sırada Temel Vuruşu birincil hedefin arkasındaki düşmanlara %10 daha fazla hasar verir."
      },
      {
        "key": "Yetenek 2",
        "name": "Spear of Misery",
        "desc": "Moskov hedef düşman kahramana veya yaratığa güçlü bir vuruş yaparak 300–450 (+%60 Toplam Fiziksel Saldırı) Fiziksel Hasar verir, onu geri iter ve konumunu 5 saniyeliğine belli eder. Hedef geri itilirken bir düşman kahramana çarparsa ikisi de 200–275 (+%30 Ekstra Fiziksel Saldırı) Fiziksel Hasar alır."
      },
      {
        "key": "Ulti",
        "name": "Ulti",
        "desc": "Spear of Destruction ultisidir."
      }
    ],
    "build": {
      "spell": "İlham",
      "emblems": [
        "Nişancı Amblemi",
        "Çeviklik",
        "Usta Suikastçı",
        "Kuantum Yükü"
      ],
      "items": [
        "Korozyon Tırpanı",
        "Çevik Çizmeler",
        "Altın Asa",
        "Haas Pençeleri",
        "Yıkıcı Silah",
        "Deniz Teber"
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
        "name": "Pasif",
        "desc": "Ölümcül hasar aldığında Nana tüm zayıflatmalarını temizler, dönüşerek hedef alınamaz ve yenilmez olur, %70 Hareket Hızı kazanır ve süre boyunca Maks HP'sinin %10'unu yeniler. Dönüşüm her 150 saniyede bir kez gerçekleşir; dönüşmüş haldeyken yetenek kullanamaz."
      },
      {
        "key": "Yetenek 1",
        "name": "Magic Boomerang",
        "desc": "Nana Magical Boomerang'ını hedef yönde fırlatır; gidiş ve dönüşte isabet eden düşmanlara hasar verir. İlk düşmana 320–440 (+%100 Toplam Büyü Gücü) Büyü Hasarı verir; ek isabet başına hasar %20 azalır (en fazla %60 azalma)."
      },
      {
        "key": "Yetenek 2",
        "name": "Molina Smooch",
        "desc": "Nana hedef konuma Molina'yı çağırır. Kısa gecikmenin ardından Molina, menzildeki en yakın düşman kahramanı 2.5 saniye kovalar. Çarptığı ilk düşman kahramana 250–375 (+%50 Toplam Büyü Gücü) Büyü Hasarı verir, onu 1.5 saniyeliğine dönüştürür, %50 yavaşlatır ve Büyü Savunmasını azaltır."
      },
      {
        "key": "Ulti",
        "name": "Molina Blitz",
        "desc": "Nana, Molina'yı hedef bölgeye 3 kez vurdurur; her seferinde bölgedeki düşmanlara 440–660 (+%160 Toplam Büyü Gücü) Büyü Hasarı verir ve 1 saniye %50 yavaşlatır. Arka arkaya isabet eden düşmanlar 1 saniye sersemler."
      }
    ],
    "build": {
      "spell": "Alev Atışı",
      "emblems": [
        "Büyücü Amblemi",
        "Yırtma",
        "Fırsat Avcısı",
        "Kirli Öfke"
      ],
      "items": [
        "Gizemli Çizmeler",
        "Kan Kanatları",
        "Yıldırım Asası",
        "Dahi Asası",
        "Kutsal Kristal",
        "İlahi Glaive"
      ]
    }
  },
  {
    "slug": "natalia",
    "name": "Natalia",
    "title": "Orman, Dolaşım",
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
        "desc": "Natalia bir çalıda 1 saniye hasar almadan kalırsa Kamuflaj durumuna girer ve %15 Hareket Hızı kazanır. Bu durumda bir sonraki Temel Vuruşu hedefin arkasına ışınlanır, 200 (+%110 Toplam Fiziksel Saldırı) Fiziksel Hasar verir ve hedefi 0.25 saniye susturur."
      },
      {
        "key": "Yetenek 1",
        "name": "Claw Dash",
        "desc": "Natalia hedef yönde atılarak yolundaki düşmanlara 250–350 (+%50 Toplam Fiziksel Saldırı) Fiziksel Hasar verir. Bir düşmana isabet ettikten sonra bu yeteneği 5 saniye içinde tekrar kullanabilir."
      },
      {
        "key": "Yetenek 2",
        "name": "Smoke Bomb",
        "desc": "Natalia konumunda bir Duman Bombası bırakır; içindeki düşmanları %25–%75 yavaşlatırken Natalia 4 saniyeliğine düşman Temel Vuruşlarına bağışık olur."
      },
      {
        "key": "Ulti",
        "name": "The Hunt",
        "desc": "Pasif: Natalia %15–%45 ek Kritik Şansı kazanır. Aktif: Natalia derhal Assassin Instinct durumuna girer. En fazla 2 yük depolayabilir."
      }
    ],
    "build": {
      "spell": "",
      "emblems": [
        "Suikastçı Amblemi",
        "Ölümcül",
        "Ölümcül Tutuşturma",
        "Usta Suikastçı"
      ],
      "items": [
        "Hızlı Çizmeler",
        "Heptaseas Kılıcı",
        "Berserker Öfkesi",
        "Büyük Ejderha Mızrağı",
        "Umutsuzluk Kılıcı",
        "Yıkıcı Kükreyiş"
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
        "desc": "Natan veya Reverse-Clone'ı bir düşmana yetenekle her isabet ettiğinde 1 Entanglement yükü kazanır (en fazla 6 yük). Her yük 2.5 saniye sürer ve %7.5 ek Saldırı Hızı ile %7.5 Hareket Hızı verir. Temel Vuruş mermileri azami mesafeye ulaştıktan sonra Natan'a geri döner."
      },
      {
        "key": "Yetenek 1",
        "name": "Superposition",
        "desc": "Natan yoğun bir enerji kütlesi ateşleyerek yolu boyunca düşmanlara 225–400 (+%100 Toplam Fiziksel Saldırı) (+%130 Toplam Büyü Gücü) Büyü Hasarı verir."
      },
      {
        "key": "Yetenek 2",
        "name": "Yetenek 2",
        "desc": "Natan temas halindeki düşmanları yol boyunca taşıyan bir Gravitational Attractor fırlatır ve onlara 150–300 (+%50 Toplam Fiziksel Saldırı) (+%65 Toplam Büyü Gücü) Büyü Hasarı verir. Çekici yolun sonunda patlayarak yakındaki düşmanları geri iter ve 0.1 saniye sersemletir."
      },
      {
        "key": "Ulti",
        "name": "Ulti",
        "desc": "Natan 6 birim uzaktaki hedef konuma 10 saniye süren bir Reverse-Clone çağırır; klon saldırı özelliklerinin %35 / %37.5 / %40'ını (ve saldırı etkilerinin %35'ini) miras alır ve hareketlerini ile saldırılarını ters yönde kopyalar. Tekrar kullanıldığında Natan, Reverse-Clone ile yer değiştirir."
      }
    ],
    "build": {
      "spell": "Kalkan (Aegis)",
      "emblems": [
        "Büyücü Amblemi",
        "Çeviklik",
        "Fırsat Avcısı",
        "Zayıflık Avcısı"
      ],
      "items": [
        "Cennet Tüyü",
        "Gizemli Çizmeler",
        "Yoğun Enerji",
        "Rüzgar Konuşmacısı",
        "Kutsal Kristal",
        "İlahi Glaive"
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
        "desc": "Nolan'ın yetenekleri 5 saniye süren ve düşmanları %30 yavaşlatan Riftler bırakır. Bir Rift başka bir Rifte temas ettiğinde etkinleşir, düşmanları merkezine çeker ve kısa gecikmenin ardından 220 (+%140 Ekstra Fiziksel Saldırı) Fiziksel Hasar verir."
      },
      {
        "key": "Yetenek 1",
        "name": "Expansion",
        "desc": "Nolan cosmic gauge ile önündeki dikdörtgen bölgeyi keserek 230–480 (+%40 Toplam Fiziksel Saldırı) Fiziksel Hasar verir ve ilk isabet eden düşmana bir Rift bırakır."
      },
      {
        "key": "Yetenek 2",
        "name": "Gauge",
        "desc": "Nolan hedef yönde atılır ve cosmic gauge ile keserek yolundaki düşmanlara 70–220 (+%13 Toplam Fiziksel Saldırı) Fiziksel Hasar verir ve bir Rift bırakır."
      },
      {
        "key": "Ulti",
        "name": "Fracture",
        "desc": "Nolan hedef konumu 3 kez keser; her kesik 120–180 (+%50 Ekstra Fiziksel Saldırı) Fiziksel Hasar verir, 3 Rift bırakır ve isabet eden hedefi 0.5 saniye %30 yavaşlatır. Riftler, Nolan geriye atılırken otomatik olarak etkinleşir."
      }
    ],
    "build": {
      "spell": "İntikam",
      "emblems": [
        "Suikastçı Amblemi",
        "Yırtma",
        "Deneyimli Avcı",
        "Öldürme Coşkusu"
      ],
      "items": [
        "Heptaseas Kılıcı",
        "Büyü Çizmeleri",
        "Avcı Saldırısı",
        "Gökyüzü Delen",
        "Yıkıcı Silah",
        "Umutsuzluk Kılıcı"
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
        "desc": "Novaria'nın çağırdığı Astral Sphere'ler yakındaki düşmanları sürekli %20 yavaşlatır ve 2 saniyeliğine onları görmenizi sağlar."
      },
      {
        "key": "Yetenek 1",
        "name": "Astral Meteor",
        "desc": "Novaria hedef konuma bir Astral Sphere çağırır; yakındaki düşmanlara altı kez 75–150 (+%25 Toplam Büyü Gücü) Büyü Hasarı verir. 2 saniye sonra küre patlayarak yakındaki düşmanlara 260–385 (+%50 Toplam Büyü Gücü) (+düşmanın Maks HP'sinin %4–%6'sı) Büyü Hasarı verir ve Astral Sphere'in yavaşlatmasını artırır."
      },
      {
        "key": "Yetenek 2",
        "name": "Astral Recall",
        "desc": "Novaria uzakta bir Astral Sphere çağırır ve onu kendisine çeker. Aynı anda %20 Hareket Hızı kazanır ve araziden geçebilir. Duvarlardan geçmek Hareket Hızı bonusunu %60'a çıkarır. Küre Novaria'ya ulaştığında onu 5 saniye içinde hedef yönde fırlatabilir."
      },
      {
        "key": "Ulti",
        "name": "Astral Echo",
        "desc": "Novaria hedef yönde Astral Echo saçarak isabet eden düşman kahramanları yaklaşık 0.8 saniye %50 yavaşlatır ve onlara Astral Ring uygular; bu, vuruş kutularını 2.5 katına çıkarır ve etraflarını belli eder. Etki 5 saniye sürer."
      }
    ],
    "build": {
      "spell": "Sıçrama",
      "emblems": [
        "Suikastçı Amblemi",
        "Yırtma",
        "Silah Ustası",
        "Kirli Öfke"
      ],
      "items": [
        "Gizemli Çizmeler",
        "Gökyüzü Delen",
        "Yıldırım Asası",
        "Kutsal Kristal",
        "Dahi Asası",
        "İlahi Glaive"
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
        "desc": "Obsidia düşmanlara hasar verdiğinde Kemik Enerjisi kazanır (kahraman olmayan birimlere Temel Vuruş 1 Enerji, kahramanlara Temel Vuruş 2 Enerji verir; yetenekler 3 kat Enerji verir, yaratıklardan Enerji kazanılmaz). Kemik Enerjisi 30'a ulaştığında bir Kemik Parçası oluşur (en fazla 25 parça)."
      },
      {
        "key": "Yetenek 1",
        "name": "Abyssal Bone Needle",
        "desc": "Obsidia bir Abyssal Bone Needle fırlatarak isabet eden düşmanlara 325 (+%80 Toplam Fiziksel Saldırı) Fiziksel Hasar verir ve ilk düşman kahraman vuruşunda Return to Bone'u tetikler."
      },
      {
        "key": "Yetenek 2",
        "name": "Yetenek 2",
        "desc": "Obsidia Abyss'e inerek Shadowmeld formuna girer ve 0.3 saniyeliğine %500 Hareket Hızı kazanır."
      },
      {
        "key": "Ulti",
        "name": "Hunt of Bone",
        "desc": "Obsidia hedef yönde Bones of Wrath ateşleyerek 125 (+%60 Toplam Fiziksel Saldırı) Fiziksel Hasar verir, isabet ettiği ilk düşman kahramanı kısa süreliğine sersemletir ve kendisini ona yaklaştırır. Bones of Wrath ardından düşmana bağlanır; Obsidia ondan 4 birimden fazla uzaklaşamaz ve düşman yer değiştirme yeteneklerini kullanamaz."
      }
    ],
    "build": {
      "spell": "İlham",
      "emblems": [
        "Suikastçı Amblemi",
        "Silah Ustası",
        "Çeviklik",
        "Zayıflık Avcısı"
      ],
      "items": [
        "Rüzgar Konuşmacısı",
        "Korozyon Tırpanı",
        "Haas Pençeleri",
        "Altın Asa",
        "Şeytan Avcısı Kılıcı",
        "Umutsuzluk Kılıcı"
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
        "desc": "Her yetenek kullanımının ardından Odette'in bir sonraki Temel Vuruşu veya yeteneği, Odette ile düşmanlar arasında seken bir ses dalgası çıkarır; her sekmede 140 (+4 × Kahraman Seviyesi) (+%50 Toplam Büyü Gücü) Büyü Hasarı verir."
      },
      {
        "key": "Yetenek 1",
        "name": "Avian Authority",
        "desc": "Odette enerji toplayarak düşmanlara saldırması için bir kuğu çağırır; 300–550 (+%150 Toplam Büyü Gücü) Büyü Hasarı verir ve %30 yavaşlatır. Etki 2 saniye sürer."
      },
      {
        "key": "Yetenek 2",
        "name": "Blue Nova",
        "desc": "Odette ileri doğru bir dizi büyü enerjisi topu bırakarak isabet eden düşmana 250–400 (+%50 Toplam Büyü Gücü) Büyü Hasarı verir ve 1.5 saniye hareketsiz bırakır. Ardından başka bir enerji topu yakındaki bir düşmana (düşman kahramanlara öncelik verir) saldırır; aynı hasarı verir ve 1.5 saniye hareketsiz bırakır."
      },
      {
        "key": "Ulti",
        "name": "Swan Song",
        "desc": "Odette belirlenen yönde sıçrar, 1400–1800 (+%150 Toplam Büyü Gücü) kalkan kazanır ve enerji toplamaya başlar; 5 saniye boyunca her 0.5 saniyede bölgedeki düşmanlara 240–320 (+%90 Toplam Büyü Gücü) Büyü Hasarı verir. Yetenek kullanıldığında yakındaki düşmanları %90 yavaşlatır (yavaşlatma 2 saniyede azalır)."
      }
    ],
    "build": {
      "spell": "Sıçrama",
      "emblems": [
        "Büyücü Amblemi",
        "Kan Festivali",
        "Ölümcül Tutuşturma",
        "İlham"
      ],
      "items": [
        "Gökyüzü Delen",
        "Gizemli Çizmeler",
        "Kutsal Kristal",
        "Kan Kanatları",
        "Yoğun Enerji",
        "Kraliçe Kanatları"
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
        "key": "Yetenek 1",
        "name": "Jab",
        "desc": "İleri atılıp yumruklar; hareketlilik sağlar."
      },
      {
        "key": "Yetenek 2",
        "name": "Left Hook / Right Hook",
        "desc": "Hedef konumuna göre farklı kombo yumrukları açar."
      },
      {
        "key": "Ulti",
        "name": "Knockout Strike",
        "desc": "Güçlü yumrukla alan hasarı ve kontrol uygular."
      }
    ],
    "build": {
      "spell": "Sıçrama",
      "emblems": [
        "Suikastçı Amblemi",
        "Yırtma",
        "Silah Ustası",
        "Kirli Öfke"
      ],
      "items": [
        "Sağlam Çizmeler",
        "Avcı Saldırısı",
        "Savaş Baltası",
        "Kraliçe Kanatları",
        "Yıkıcı Kükreyiş",
        "Ölümsüzlük"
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
        "desc": "Her 8 saniyede bir Verri Avlanma durumuna girer ve Pharsa'nın bir sonraki düşman kahraman saldırısına yardım eder; hedefinin Maks HP'sine eşit %8 ek Büyü Hasarı (sahip olunan her 200 Büyü Gücü için +%1) verir ve 1 saniye %60 yavaşlatır."
      },
      {
        "key": "Yetenek 1",
        "name": "Curse of Crow",
        "desc": "Pharsa hedef konuma büyü patlaması göndererek isabet eden düşmanlara 300–425 (+%120 Toplam Büyü Gücü) Büyü Hasarı verir ve onları 4 saniyeliğine işaretler. Pharsa'nın işaretli düşmanlara sonraki saldırısı işareti tüketir ve onları 1 saniye sersemletir."
      },
      {
        "key": "Yetenek 2",
        "name": "Energy Impact",
        "desc": "Pharsa hedef yönde büyü enerjisi bırakarak isabet eden düşmanlara 525–700 (+%145 Toplam Büyü Gücü) Büyü Hasarı verir."
      },
      {
        "key": "Ulti",
        "name": "Feathered Air Strike",
        "desc": "Pharsa 8 saniyeliğine uçar ve hedef konumu bombalar; bölgedeki düşmanlara (+%160 Toplam Büyü Gücü) hasar verir. Bu yetenek süre içinde en fazla 4 kez kullanılabilir."
      }
    ],
    "build": {
      "spell": "Alev Atışı",
      "emblems": [
        "Büyücü Amblemi",
        "Vahşi Doğanın Kutsaması",
        "Atiklik",
        "Ölümcül Tutuşturma"
      ],
      "items": [
        "Büyü Çizmeleri",
        "Yıldırım Asası",
        "Gökyüzü Delen",
        "Buz Kraliçesi Asası",
        "Kan Kanatları",
        "Kutsal Kristal"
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
        "desc": "Phoveus'un bir sonraki Temel Vuruşu düşmana atılmasını, onu geri itmesini, Maks HP'sinin %4'üne eşit ek Büyü Hasarı vermesini ve Maks HP'sinin %8'ine eşit Kalkan kazanmasını sağlar. Etkinin bekleme süresi 26–14 saniyedir (Infernal Pursuit seviyesine bağlıdır)."
      },
      {
        "key": "Yetenek 1",
        "name": "Demonic Impact",
        "desc": "Phoveus monolitini yere vurarak bölgedeki düşmanlara 200–500 (+%120 Toplam Fiziksel Saldırı) Fiziksel Hasar verir ve 0.5 saniye %70 yavaşlatır. Yetenek bir düşmana isabet ederse Phoveus'un bir sonraki Demonic Impact'i bir Astaros Eye bırakır. Astaros Eye kısa gecikmeyle içe patlayarak 100–250 (+%60) hasar verir."
      },
      {
        "key": "Yetenek 2",
        "name": "Dark Wave",
        "desc": "Phoveus taşı bırakır ve hedef yönde şeytani gücünü serbest bırakarak düşmanları havaya savurur, sürükler ve 250–500 (+%100 Ekstra Fiziksel Saldırı) Büyü Hasarı verir."
      },
      {
        "key": "Ulti",
        "name": "Infernal Pursuit",
        "desc": "Sinner: Demonic Force, Astaros Eye ve Dark Wave, isabet eden düşman kahramana Sinner's Mark uygular. Yargılama: Phoveus havaya sıçrar ve monolitini Sinner's Mark'lı düşman kahramanın üstüne vurur; bölgedeki düşmanlara 250–500 (+%100 Toplam Fiziksel Saldırı) hasar ve hedefin Maks HP'sinin %5'ine eşit ek Fiziksel Hasar verir."
      }
    ],
    "build": {
      "spell": "Sıçrama",
      "emblems": [
        "Savaşçı Amblemi",
        "Canlılık",
        "Kan Festivali",
        "Cesur Saldırı"
      ],
      "items": [
        "Gök Gürültüsü Kemeri",
        "Savaşçı Çizmeleri",
        "Savaş Baltası",
        "Disiplin Omuzluğu",
        "Kehin",
        "Kadim Zırh"
      ]
    }
  },
  {
    "slug": "popol-and-kupa",
    "name": "Popol and Kupa",
    "title": "Orman, Altın Koridoru",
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
        "desc": "Popol'un iyi bakımı sayesinde Kupa, 5 saniye hasar almadıktan sonra saniyede Maks HP'sinin %10'unu yeniler. Kupa yere serilirse Popol, onu savaş alanına geri getirmek için 3 saniye dua edebilir (bekleme süresi: 30 saniye). Kupa arka arkaya 3 saldırıyı düşmana yaptıktan sonra Popol'un bir sonraki saldırısını güçlendirir."
      },
      {
        "key": "Yetenek 1",
        "name": "Yetenek 1",
        "desc": "Kupa varken ve Kupa yokken farklı etkileri vardır."
      },
      {
        "key": "Yetenek 2",
        "name": "Yetenek 2",
        "desc": "Kupa varken ve Kupa yokken farklı etkileri vardır."
      },
      {
        "key": "Ulti",
        "name": "Ulti",
        "desc": "Popol ve Kupa 12 saniyeliğine Öfkeli duruma girer."
      }
    ],
    "build": null
  },
  {
    "slug": "rafaela",
    "name": "Rafaela",
    "title": "Dolaşım",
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
        "desc": "Rafaela belirli aralıklarla özel bir yetenekle, kısa süreli kanallemenin ardından düşmüş bir müttefik kahramanı anında diriltebilir. Dirilen müttefik üssünde doğar ve artırılmış Hareket Hızı kazanır."
      },
      {
        "key": "Yetenek 1",
        "name": "Light of Retribution",
        "desc": "Rafaela en yakın üç düşmana Light of Retribution ile vurarak 225–500 (+%120 Toplam Büyü Gücü) Büyü Hasarı verir, konumlarını kısa süreliğine belli eder ve 1.5 saniye %40 yavaşlatır. 5 saniye içinde Light of Retribution'a tekrar isabet eden düşmanlar %20 ek hasar alır (en fazla 3 kez birikir)."
      },
      {
        "key": "Yetenek 2",
        "name": "Holy Healing",
        "desc": "Rafaela Holy Light'ı çağırarak yakındaki müttefik kahramanlara 100–125 (+%35 Toplam Büyü Gücü) HP kazandırır; ayrıca kendisine ve menzildeki en yaralı müttefike ek olarak 150–250 (+%45 Toplam Büyü Gücü) HP verir. Yakındaki müttefik kahramanların Hareket Hızını %30 artırır ve 1 saniyeliğine yavaşlatma bağışıklığı verir."
      },
      {
        "key": "Ulti",
        "name": "Holy Baptism",
        "desc": "Rafaela Holy Light'ın gerçek gücünü hedef yönde serbest bırakarak bir hat boyunca düşmanlara 460–660 (+%120 Toplam Büyü Gücü) Büyü Hasarı verir ve onları 1.5 saniye sersemletir."
      }
    ],
    "build": {
      "spell": "Sıçrama",
      "emblems": [
        "Destek Amblemi",
        "İlham",
        "Vahşi Doğanın Kutsaması",
        "Odaklanma İşareti"
      ],
      "items": [
        "Hızlı Çizmeler",
        "Büyülü Muska",
        "Vaha Matarası",
        "Kader Saati",
        "Kehin",
        "Kutsal Kristal"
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
        "desc": "Roger insan ve kurt formları arasında özgürce geçiş yapabilir. İnsan formunda Temel Vuruşları ve yetenekleri hedefinin Mevcut HP'sinin %4'üne eşit ek hasar verir. Kurt formunda Temel Vuruşları ve yetenekleri hedefinin Kayıp HP'sinin %4'üne eşit ek hasar verir. Bu etki yaratıklara en fazla 60 ek hasar verebilir."
      },
      {
        "key": "Yetenek 1",
        "name": "Yetenek 1",
        "desc": "İnsan formu ve kurt formunda farklı etkileri vardır."
      },
      {
        "key": "Yetenek 2",
        "name": "Yetenek 2",
        "desc": "İnsan formu ve kurt formunda farklı etkileri vardır."
      },
      {
        "key": "Ulti",
        "name": "Ulti",
        "desc": "İnsan formu ve kurt formunda farklı etkileri vardır."
      }
    ],
    "build": {
      "spell": "İntikam",
      "emblems": [
        "Suikastçı Amblemi",
        "Çeviklik",
        "Deneyimli Avcı",
        "Savaş Çığlığı"
      ],
      "items": [
        "Sağlam Çizmeler",
        "Gök Gürültüsü Kemeri",
        "Savaş Baltası",
        "Rüzgar Konuşmacısı",
        "Haas Pençeleri",
        "Gül Altını Meteor"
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
        "name": "Gift of the Moon",
        "desc": "Ruby seviyeye bağlı olarak %6–%20 Büyü Vampirliği kazanır ve Büyü Vampirliği oranının %125'ini miras alır (Temel Vuruşlar Can Çalmayı tetiklemez). Her yetenek kullanımının ardından başka bir konuma atılabilir ve 4 saniyeliğine 7.5 (+1.5 × Kahraman Seviyesi) Fiziksel ve Büyü Savunması kazanır (en fazla 3 kez birikir)."
      },
      {
        "key": "Yetenek 1",
        "name": "Let's Dance",
        "desc": "Ruby tırpanını savurarak isabet eden düşmanlara 90 (+%70–%130 Toplam Fiziksel Saldırı) Fiziksel Hasar verir. Ardından aynı yönde bir şok dalgası gönderir; isabet eden düşmanlara 90 (+%70–%130 Toplam Fiziksel Saldırı) Fiziksel Hasar verir ve 1 saniye %40 yavaşlatır."
      },
      {
        "key": "Yetenek 2",
        "name": "Don't Run, Wolf King!",
        "desc": "Ruby tırpanını savurarak isabet eden düşmanlara 90 (+%70–%130 Toplam Fiziksel Saldırı) Fiziksel Hasar verir. Ardından aynı yönde bir şok dalgası gönderir; isabet eden düşmanlara 90 (+%70–%130 Toplam Fiziksel Saldırı) Fiziksel Hasar verir ve 1 saniye %40 yavaşlatır."
      },
      {
        "key": "Ulti",
        "name": "I'm Offended!",
        "desc": "Ruby tırpanını savurarak isabet eden düşmanlara 90 (+%70–%130 Toplam Fiziksel Saldırı) Fiziksel Hasar verir. Ardından aynı yönde bir şok dalgası gönderir; isabet eden düşmanlara 90 (+%70–%130 Toplam Fiziksel Saldırı) Fiziksel Hasar verir ve 1 saniye %40 yavaşlatır."
      }
    ],
    "build": {
      "spell": "Sıçrama",
      "emblems": [
        "Savaşçı Amblemi",
        "Canlılık",
        "Kan Festivali",
        "Cesur Saldırı"
      ],
      "items": [
        "Sağlam Çizmeler",
        "Savaş Baltası",
        "Kraliçe Kanatları",
        "Sonsuz Savaş",
        "Deniz Teber",
        "Kehin"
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
        "key": "Yetenek 1",
        "name": "Flying Sword",
        "desc": "Kılıçlar fırlatır ve yakın rakiplere hasar verir."
      },
      {
        "key": "Yetenek 2",
        "name": "Charge",
        "desc": "İleri atılır; bekleme süresi uygun vuruşlarla kısalabilir."
      },
      {
        "key": "Ulti",
        "name": "Triple Sweep",
        "desc": "Hedefi kilitler, havaya kaldırır ve indirirken büyük hasar verir."
      }
    ],
    "build": {
      "spell": "İlham",
      "emblems": [
        "Suikastçı Amblemi",
        "Heyecan",
        "Fırsat Avcısı",
        "Zayıflık Avcısı"
      ],
      "items": [
        "Büyü Çizmeleri",
        "Avcı Saldırısı",
        "Gökyüzü Delen",
        "Sonsuz Savaş",
        "Umutsuzluk Kılıcı",
        "Deniz Teber"
      ]
    }
  },
  {
    "slug": "selena",
    "name": "Selena",
    "title": "Orta Koridor, Dolaşım",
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
        "desc": "Selena iki formu arasında özgürce geçiş yapabilir. Elf Formu: Selena yetenekleriyle Abyssal Mark uygular (en fazla 2 yük). Abyssal Trap bir düşmana isabet ettiğinde derhal bir Abyssal Mark ekler. Abyssal Formu: Tüm hasar 1 Abyssal Mark tüketerek 225 (+15 × Kahraman Seviyesi) (+%40 Toplam Büyü Gücü) hasar verir."
      },
      {
        "key": "Yetenek 1",
        "name": "Yetenek 1",
        "desc": "Elf formu ve Abyssal formunda farklı etkileri vardır."
      },
      {
        "key": "Yetenek 2",
        "name": "Yetenek 2",
        "desc": "Elf formu ve Abyssal formunda farklı etkileri vardır."
      },
      {
        "key": "Ulti",
        "name": "Ulti",
        "desc": "Elf formu ve Abyssal formunda farklı etkileri vardır."
      }
    ],
    "build": {
      "spell": "",
      "emblems": [
        "Büyücü Amblemi",
        "İlham",
        "Silah Ustası",
        "Kirli Öfke"
      ],
      "items": [
        "Gizemli Çizmeler",
        "Büyülü Muska",
        "Yıldırım Asası",
        "Dilek Feneri",
        "Parlayan Asa",
        "İlahi Glaive"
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
        "desc": "Silvanna'nın Temel Vuruşları 25 (+%45 Toplam Fiziksel Saldırı) (+%75 Toplam Büyü Gücü) Büyü Hasarı verir. Saldırıları, isabet eden düşman kahramanlara 5 saniyeliğine bir işaret uygular; her işaret Fiziksel ve Büyü Savunmasını 3–6 azaltır (en fazla 5 yük). Azami işaretli düşman kahramanlara %30 ek hasar verir."
      },
      {
        "key": "Yetenek 1",
        "name": "Cometic Lance",
        "desc": "Silvanna ileri atılır. Azami menzile ulaştığında veya minion olmayan bir düşmana çarptığında mızrağını savurarak yakındaki düşmanlara 250 (+%100 Toplam Büyü Gücü) Büyü Hasarı verir ve 1 saniye sersemletir."
      },
      {
        "key": "Yetenek 2",
        "name": "Spiral Strangling",
        "desc": "Silvanna mızrağını hedef yönde saplayıp 6 kez döndürürken 350 (+%150 Toplam Büyü Gücü) kalkan kazanır. Her dönüş 165 (+%45 Toplam Büyü Gücü) Büyü Hasarı verir ve hedefleri hafifçe merkeze çeker. Sahip olduğu her %50 ek Saldırı Hızı için 1 ek dönüş yapar."
      },
      {
        "key": "Ulti",
        "name": "Imperial Justice",
        "desc": "Silvanna hedef konuma sıçrar ve inişte bir Işık Çemberi oluşturarak bölgedeki düşmanlara 350 (+%110 Toplam Büyü Gücü) Büyü Hasarı verir, 1.5 saniye %40 yavaşlatır ve bölgedeki en yakın düşman kahramanı 3.5 saniye kısıtlar (bu yetenek kesintiye uğratılamaz). Silvanna %100 ek Saldırı Hızı kazanır."
      }
    ],
    "build": {
      "spell": "Taşlaştırma",
      "emblems": [
        "Büyücü Amblemi",
        "Yırtma",
        "Silah Ustası",
        "Ölümcül Tutuşturma"
      ],
      "items": [
        "Gizemli Çizmeler",
        "Dahi Asası",
        "Cennet Tüyü",
        "Yoğun Enerji",
        "Kutsal Kristal",
        "Kış Tacı"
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
        "desc": "Sora, Ultisiyle Thunder veya Torrent formuna yükselir. Kahramanlara hasar vermek Cloudstep yükleri kazandırır (5 yük = True Art açılır). Thunder Formu: Maks HP'nin %30'unu %10 oranıyla Fiziksel Saldırıya dönüştürür, suikastçı tarzı benimser. Torrent Formu: Fiziksel Saldırının her puanını 10 Maks HP'ye dönüştürür, tank tarzı benimser."
      },
      {
        "key": "Yetenek 1",
        "name": "Sundering Strike",
        "desc": "Varsayılan: İki kez vurur (140–220 + %50 Fiziksel Saldırı), ileri atılır (240–440 + %5 HP); sonrasında atılabilir. Thunder (Thunderflash): Dört kez vurur (140–220 + %50 Fiziksel Saldırı), ileri atılır (240–440 + %5 HP); sırasında serbest hareket eder. Torrent (Overwhelm): %40 yavaşlatmayla iki kez vurur (140–220 + %50 Fiziksel Saldırı), 0.5 saniye sersemletmeyle atılır (240–440 + %5 HP)."
      },
      {
        "key": "Yetenek 2",
        "name": "Windstride",
        "desc": "Varsayılan: İleri sıçrar (140–200 + %55 Fiziksel Saldırı), 0.5 saniye %40 yavaşlatmalı yere vurur (140–200 + %8 HP); isabette bekleme süresi 2 saniye azalır. Thunder (Thunder Rush): İleri sıçrar (140–200 + %55 Fiziksel Saldırı), 0.5 saniye %50 yavaşlatmalı fırtına çağırır (140–200 + %8 HP); isabette 4 saniye içinde tekrar kullanılabilir. Torrent (Skyfall): Geri itmeyle sıçrar (140–200 + %55 Fiziksel Saldırı), yere vurur."
      },
      {
        "key": "Ulti",
        "name": "Shifting Skies",
        "desc": "Dönüşüm Hasarı — Thunder Ascent: Kısa süreliğine hedef alınamaz olur, 3 yıldırım çağırır (her biri 140–200 + %50 Fiziksel Saldırı). 10 saniye sürer. Torrent Ascent: Gecikmenin ardından yakındaki düşmanları çeker, hasar verir (250–450 + %8 HP). 10 saniye sürer. Thunder True Art (Heaven's Wrath): Sıçrayıp bölgeye 15 kez vurur (her vuruş 60–100 + %40 Fiziksel Saldırı)."
      }
    ],
    "build": {
      "spell": "Buz İntikamı",
      "emblems": [
        "Suikastçı Amblemi",
        "Sağlamlık",
        "Usta Suikastçı",
        "Cesur Saldırı"
      ],
      "items": [
        "Hızlı Çizmeler",
        "Savaş Baltası",
        "Kadim Zırh",
        "Buz Hakimiyeti",
        "Kehin",
        "Muhafız Miğferi"
      ]
    }
  },
  {
    "slug": "sun",
    "name": "Sun",
    "title": "EXP Koridoru, Orman",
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
        "desc": "Sun ve Doppelganger'ları tarafından vurulan düşmanların Fiziksel Savunması %4 azalır (en fazla 10 kez birikir). Bir Doppelganger hasar verdiğinde Sun, Doppelganger'ın Fiziksel Saldırısının %50'sine eşit HP yeniler."
      },
      {
        "key": "Yetenek 1",
        "name": "Endless Variety",
        "desc": "Sun Golden Staff'ını hedef yönde fırlatarak yolundaki düşmanlara 200–400 (+%40 Toplam Fiziksel Saldırı) Fiziksel Hasar verir. Bir düşman kahramana veya yaratığa isabet ettiğinde ya da azami menzile ulaştığında Golden Staff, 5 saniye süren ve özelliklerinin %40–%55'ini miras alan bir Doppelganger'a dönüşür."
      },
      {
        "key": "Yetenek 2",
        "name": "Swift Exchange",
        "desc": "Sun Golden Staff'ını hedef yönde fırlatarak yolundaki düşmanlara 200–400 (+%40 Toplam Fiziksel Saldırı) Fiziksel Hasar verir. Konumunda 5 saniye süren ve özelliklerinin %40–%55'ini (ve Saldırı Etkilerinin bir kısmını) miras alan bir Doppelganger oluşturur, kendisini gizler."
      },
      {
        "key": "Ulti",
        "name": "Ulti",
        "desc": "Sun, 12 saniye süren ve özelliklerinin %70–%100'ünü ile Saldırı Etkilerinin %100'ünü miras alan bir Doppelganger çağırır. Doppelganger artırılmış hasar alır."
      }
    ],
    "build": {
      "spell": "Taşlaştırma",
      "emblems": [
        "Genel Amblem",
        "Çeviklik",
        "Usta Suikastçı",
        "Savaş Çığlığı"
      ],
      "items": [
        "Rüzgar Konuşmacısı",
        "Hızlı Çizmeler",
        "Korozyon Tırpanı",
        "Haas Pençeleri",
        "Şeytan Avcısı Kılıcı",
        "Deniz Teber"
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
        "desc": "Herhangi bir yeteneği dokunarak kullanmak Suyou'yu Mortal formuna sokar; 40 Hareket Hızı verir ve Temel Vuruşlar arası süreyi kısaltır. Yeteneği basılı tutarak kullanmak Immortal formuna sokar; Temel Vuruş hasarını %125'e çıkarır ve %20 Fiziksel Hasar Azaltma verir."
      },
      {
        "key": "Yetenek 1",
        "name": "Blade Surge",
        "desc": "Dokun: Suyou silahını hedef yönde fırlatarak yolundaki düşmanlara 250–330 (+%100 Ekstra Fiziksel Saldırı) Fiziksel Hasar verir. Ardından silahın konumuna göz kırpar, onu yakalar ve ters yönde keserek 375–495 (+%150 Ekstra Fiziksel Saldırı) Fiziksel Hasar verir. Basılı tut: Suyou güç toplar."
      },
      {
        "key": "Yetenek 2",
        "name": "Soul Sever",
        "desc": "Dokun: Suyou silahıyla yelpaze biçimli bölgede süpürme saldırısı yaparak [300–492 (+%200 Ekstra Fiziksel Saldırı) (+hedefin Kayıp HP'sinin %20'si) Fiziksel Hasar] verir. Basılı tut: Suyou Immortal'ın gücünü toplar ve yelpaze biçimli bölgede 3 kesik yapar. İlk iki vuruş 250–410 (+%80 Ekstra Fiziksel Saldırı) Fiziksel Hasar verir."
      }
    ],
    "build": {
      "spell": "Kanlı İntikam",
      "emblems": [
        "Nişancı Amblemi",
        "Heyecan",
        "Deneyimli Avcı",
        "Ölümcül Tutuşturma"
      ],
      "items": [
        "Büyü Çizmeleri",
        "Avcı Saldırısı",
        "Savaş Baltası",
        "Yıkıcı Kükreyiş",
        "Kaba Kuvvet Göğüslüğü",
        "Umutsuzluk Kılıcı"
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
        "desc": "Terizla kaybettiği her %2.5 HP için %1 Hasar Azaltma kazanır (en fazla %20 + Kahraman Seviyesi). Saldırı Hızı kazanamaz; alması gereken her %1 saldırı hızını 1 Fiziksel Saldırıya dönüştürür."
      },
      {
        "key": "Yetenek 1",
        "name": "Revenge Strike",
        "desc": "Terizla çekiciyle yeri çatlatarak yarığı yayar ve 300–450 (+%80 Ekstra Fiziksel Saldırı) Fiziksel Hasar verir. Yarık ilk hedefe isabet ettikten sonra hedefe girer ve %30 yavaşlatır. Aynı anda Terizla'nın Hareket Hızı 3 saniyeliğine %25 artar."
      },
      {
        "key": "Yetenek 2",
        "name": "Execution Strike",
        "desc": "Terizla çekicini önündeki yelpaze biçimli bölgede savurur. Bu yetenek en fazla 3 kez kullanılabilir. İlk iki saldırı 135–310 (+%160–%185 Toplam Fiziksel Saldırı) Fiziksel Hasar verir, üçüncü saldırı 225–450 (+%220–%320 Toplam Fiziksel Saldırı) Fiziksel Hasar verir. İsabet eden düşmanlar ayrıca 1.5 saniye %15 yavaşlar."
      },
      {
        "key": "Ulti",
        "name": "Penalty Zone",
        "desc": "Terizla belirlenen bölgeye sıçrayıp yere vurarak 300–500 (+%100 Toplam Fiziksel Saldırı) Fiziksel Hasar verir, düşman kahramanları yaklaşık 0.7 saniye havaya savurur ve %45–%50 yavaşlatır. Ayrıca Scaffold çağırır; Scaffold kancasını düşman kahramanlara uzatır ve hedefi 3 kez çeker, 150–250 hasar verir."
      }
    ],
    "build": {
      "spell": "Misilleme",
      "emblems": [
        "Savaşçı Amblemi",
        "Cesur Saldırı",
        "Kan Festivali",
        "Atiklik"
      ],
      "items": [
        "Sağlam Çizmeler",
        "Savaş Baltası",
        "Kraliçe Kanatları",
        "Kehin",
        "Buz Hakimiyeti",
        "Muhafız Miğferi"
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
        "desc": "Thamuz'un Temel Vuruşlarının %10–%60 ihtimalle (Lava's Rage'e bağlı) hedefin altında Lava Energy oluşturma şansı vardır; bu, kısa gecikmeyle patlayarak 55 (+8 × Kahraman Seviyesi) (+%60 Toplam Fiziksel Saldırı) Gerçek Hasar verir. Lava Energy'i tetiklemeyen Temel Vuruşlar Thamuz'un Lava Rage'ini artırır."
      },
      {
        "key": "Yetenek 1",
        "name": "Molten Scythes",
        "desc": "Thamuz Tırpanları hedef yönde fırlatır. Belirli mesafe kat ettikten veya ilk düşman kahramana çarptıktan sonra 120–270 (+%60 Toplam Fiziksel Saldırı) Fiziksel Hasar verir. Tırpanlar ardından yakındaki düşmanları %30 yavaşlatır ve her 0.5 saniyede 45–80 (+%20 Ekstra Fiziksel Saldırı) Fiziksel Hasar verir."
      },
      {
        "key": "Yetenek 2",
        "name": "Chasm Trample",
        "desc": "Thamuz belirlenen bölgeye sıçrayarak inişte 230–355 (+%60 Ekstra Fiziksel Saldırı) Fiziksel Hasar verir ve düşman birimleri 2 saniye %25 yavaşlatır. Tırpanlar hâlâ yoldaysa Thamuz'a döner ve Molten Scythes'in bekleme süresi anında sıfırlanır."
      },
      {
        "key": "Ulti",
        "name": "Cauterant Inferno",
        "desc": "Thamuz vücudunda depoladığı lavı püskürterek yakındaki düşmanlara 300–480 (+%80 Toplam Fiziksel Saldırı) Fiziksel Hasar verir ve etrafında bir Cauterant Inferno oluşturur. Inferno 9 saniye sürer ve bölgedeki düşmanlara her 0.5 saniyede 30–60 (+%10 Ekstra Fiziksel Saldırı) Fiziksel Hasar verir."
      }
    ],
    "build": {
      "spell": "Misilleme",
      "emblems": [
        "Destek Amblemi",
        "Heyecan",
        "Kan Festivali",
        "Zamansal Hüküm"
      ],
      "items": [
        "Sağlam Çizmeler",
        "Korozyon Tırpanı",
        "Şeytan Avcısı Kılıcı",
        "Kehin",
        "Altın Asa",
        "Muhafız Miğferi"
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
        "key": "Yetenek 1",
        "name": "Sacred Hammer",
        "desc": "Çevresine vurarak hasar ve yavaşlatma uygular."
      },
      {
        "key": "Yetenek 2",
        "name": "Sacred Attack",
        "desc": "İleri atılır ve hedefleri geri savurur."
      },
      {
        "key": "Ulti",
        "name": "Implosion",
        "desc": "Yakındaki rakipleri merkezde toplar; takım savaşı başlatır."
      }
    ],
    "build": {
      "spell": "Sıçrama",
      "emblems": [
        "Genel Amblem",
        "Canlılık",
        "Vahşi Doğanın Kutsaması",
        "Sarsıcı Patlama"
      ],
      "items": [
        "Hızlı Çizmeler",
        "Geçip Giden Zaman",
        "Buz Hakimiyeti",
        "Muhafız Miğferi",
        "Kehin",
        "Ölümsüzlük"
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
        "desc": "Uranus gelen saldırıların ürettiği enerjiyi emerek kendini güçlendirir; her 0.8 saniyede belirli miktarda HP yeniler. Her yük 10 saniye sürer. Azami yükte (20) Uranus 48–224 HP yeniler (seviyeyle ölçeklenir)."
      },
      {
        "key": "Yetenek 1",
        "name": "Ionic Edge",
        "desc": "Uranus etrafında dönen iki enerji bıçağı bırakarak düşman hedeflere 155–255 (+%30 Toplam Büyü Gücü) Büyü Hasarı verir ve 2 saniye %30 yavaşlatır. Bu yetenek bir hedefe her hasar verdiğinde hedef 6 saniyeliğine bir yükle işaretlenir (kullanım başına hedef başına en fazla 1 yük). Her yük bu yeteneğin hasarını %40 artırır."
      },
      {
        "key": "Yetenek 2",
        "name": "Transcendent Ward",
        "desc": "Uranus hedef konuma atılarak yolu boyunca düşmanlara 80–200 (+%20 Toplam Büyü Gücü) Büyü Hasarı verir, hedef konumdaki düşmanlara 160–400 (+%80 Toplam Büyü Gücü) Büyü Hasarı verir ve %25 yavaşlatır. Uranus ayrıca 4 saniyeliğine 300–750 (+%200 Toplam Büyü Gücü) kalkan oluşturur. Kalkan sonunda patlar."
      },
      {
        "key": "Ulti",
        "name": "Consecration",
        "desc": "Uranus vücudunda depoladığı enerjiyi serbest bırakarak kendisine uygulanan yavaşlatmaları kaldırır, 200–400 HP yeniler ve 8 saniyeliğine %60 Hareket Hızı kazanır (hız zamanla azalır). Doğrudan 5–15 Radiance yükü kazanır; alınan kalkanları ve HP Yenilenmesini 8 saniyeliğine %20 artırır."
      }
    ],
    "build": {
      "spell": "Sıçrama",
      "emblems": [
        "Genel Amblem",
        "Atiklik",
        "Azim",
        "Cesur Saldırı"
      ],
      "items": [
        "Sağlam Çizmeler",
        "Kehin",
        "Disiplin Omuzluğu",
        "Parlak Zırh",
        "Kadim Zırh",
        "Muhafız Miğferi"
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
        "desc": "Vale her öldürme veya asistte, Hareket Hızını 8 artıran 1 Windtalk yükü kazanır. Bu etki en fazla 10 kez birikir."
      },
      {
        "key": "Yetenek 1",
        "name": "Wind Blade",
        "desc": "Vale hedef bölgenin soluna ve sağına iki rüzgar bıçağı gönderir; her biri 250–450 (+%80 Toplam Büyü Gücü) Büyü Hasarı verir."
      },
      {
        "key": "Yetenek 2",
        "name": "Windblow",
        "desc": "Vale hedef yönde bir kasırga göndererek isabet eden düşmanlara 300–400 (+%80 Toplam Büyü Gücü) Büyü Hasarı verir ve 1 saniye havaya savurur (her düşman yalnızca 1 kez havaya savrulabilir). Kasırga varış noktasına ulaştığında 1.6 saniye kalır ve sürekli toplam hasar verir."
      },
      {
        "key": "Ulti",
        "name": "Windstorm",
        "desc": "Vale hedef konuma bir rüzgar fırtınası çağırarak bölgedeki düşmanlara toplam [150–300 (+%30 Toplam Büyü Gücü)] Büyü Hasarı verir, %20 yavaşlatır ve sürekli merkezine çeker. 1.6 saniye sonra fırtına patlayarak 1000–1400 (+%200 Toplam Büyü Gücü) Büyü Hasarı verir."
      }
    ],
    "build": {
      "spell": "Alev Atışı",
      "emblems": [
        "Büyücü Amblemi",
        "Atiklik",
        "Silah Ustası",
        "Ölümcül Tutuşturma"
      ],
      "items": [
        "Gizemli Çizmeler",
        "Dahi Asası",
        "Yıldırım Asası",
        "Kan Kanatları",
        "İlahi Glaive",
        "Kutsal Kristal"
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
        "desc": "Valentina bir düşman kahramana her hasar verdiğinde 8–50 ek EXP kazanır (bekleme süresi: 2 saniye). Düşman kahramanın seviyesi Valentina'nınkinden yüksek değilse, verilen hasarın %30'u HP'sine dönüşür. EXP Valentina'nın seviyesiyle ölçeklenir."
      },
      {
        "key": "Yetenek 1",
        "name": "Shadow Strike",
        "desc": "Valentina hedef yönde Shadow Strike kullanarak isabet eden düşmanlara 340–665 (+%185 Toplam Büyü Gücü) Büyü Hasarı verir ve 1 saniye %40 yavaşlatır. İsabet eden düşman kahramanlar 4 saniyeliğine Shadow Sigil ile işaretlenir ve süre içinde Shadow Strike ile tekrar vurulduklarında 1 saniye korkarlar."
      },
      {
        "key": "Yetenek 2",
        "name": "Arcane Shade",
        "desc": "Valentina hedef yönde atılır ve yakındaki düşmanlara 125–225 (+%30 Toplam Büyü Gücü) Büyü Hasarı veren 3 Shadow Bolt ateşler. Bu yeteneği 6 saniye içinde tekrar kullanabilir (Mana harcar). Bir Shadow Bolt her isabet ettiğinde Shadow Strike'ın bekleme süresi 1 saniye azalır."
      },
      {
        "key": "Ulti",
        "name": "I Am YouMorph",
        "desc": "Valentina hedef düşman kahramanı 0.5 saniye %70 yavaşlatır ve onun Ultisini kullanma yeteneği kazanır. Düşmanın Ultisini kullanmak Valentina'yı düşman kahramanın formuna dönüştürür ve Temel Vuruş tipini en fazla 12 saniyeliğine miras almasını sağlar. Normal yetenekleri değişmez."
      }
    ],
    "build": {
      "spell": "Sıçrama",
      "emblems": [
        "Genel Amblem",
        "İlham",
        "Vahşi Doğanın Kutsaması",
        "Cesur Saldırı"
      ],
      "items": [
        "Sağlam Çizmeler",
        "Kraliçe Kanatları",
        "Kehin",
        "Kaba Kuvvet Göğüslüğü",
        "Kadim Zırh",
        "Athena Kalkanı"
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
        "desc": "Valir'in yetenekleri isabet eden düşmanlara bir Ablaze yükü uygular; bu, 4 saniye boyunca Maks HP'lerinin saniyede %0.6'sına eşit Büyü Hasarı verir. 3 yükte ateş patlayarak hedefin Maks HP'sinin %6'sına eşit Büyü Hasarı verir ve 1 saniye sersemletir (aynı hedef Valir'in yetenekleriyle 7 saniyede bir kez sersemletilebilir)."
      },
      {
        "key": "Yetenek 1",
        "name": "Yetenek 1",
        "desc": "Burst Fireball yeteneğidir."
      },
      {
        "key": "Yetenek 2",
        "name": "Yetenek 2",
        "desc": "Searing Torrent yeteneğidir."
      },
      {
        "key": "Ulti",
        "name": "Ulti",
        "desc": "Valir üzerindeki tüm zayıflatmaları kaldırır ve 9 saniye süren 4 Vengeance Flame oluşturur. Sonraki her yeteneği 1 Vengeance Flame tüketerek %30 ek temel hasar verir. Burst Fireball ve Searing Torrent'in etkileri güçlenebilir."
      }
    ],
    "build": {
      "spell": "Alev Atışı",
      "emblems": [
        "Genel Amblem",
        "İlham",
        "Fırsat Avcısı",
        "Zayıflık Avcısı"
      ],
      "items": [
        "Büyü Çizmeleri",
        "Büyülü Muska",
        "Buz Kraliçesi Asası",
        "Gök Gürültüsü Kemeri",
        "Dilek Feneri",
        "Kaba Kuvvet Göğüslüğü"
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
        "desc": "Vexana ve Eternal Guard, isabet eden düşmanlara Nether Curse uygular. Lanet 5 saniye sürer ve etkilenen düşmanın ölümünde patlayarak yakındaki düşmanlara [108 (+38 × Kahraman Seviyesi) (+%60 Toplam Büyü Gücü) Büyü Hasarı] verir."
      },
      {
        "key": "Yetenek 1",
        "name": "Deathly Grasp",
        "desc": "Vexana hedef yönde bir Deathly Grasp göndererek yolundaki düşmanlara 200–300 (+%60 Toplam Büyü Gücü) Büyü Hasarı verir. Mermi bir düşman kahramana çarpınca durur, onu korkutur ve geri iter, ardından patlayarak yakındaki düşmanlara 200–300 (+%60 Toplam Büyü Gücü) Büyü Hasarı verir."
      },
      {
        "key": "Yetenek 2",
        "name": "Cursed Blast",
        "desc": "Vexana hedef bölgeyi ölümsüzlerin gücüyle işaretler; 0.8 saniye gecikmenin ardından vurarak isabet eden düşmanlara 580–850 (+%160 Toplam Büyü Gücü) Büyü Hasarı verir."
      },
      {
        "key": "Ulti",
        "name": "Eternal GuardSummon",
        "desc": "Vexana hedef konuma bir Eternal Guard çağırarak isabet eden düşmanlara 500–700 (+%60 Toplam Büyü Gücü) Büyü Hasarı verir ve 0.8 saniye havaya savurur. Eternal Guard ardından 15 saniye Vexana ile savaşa katılır. Eternal Guard'ın her saldırısı [225–275 (+%40 Toplam Büyü Gücü) hasar verir."
      }
    ],
    "build": {
      "spell": "Sıçrama",
      "emblems": [
        "Büyücü Amblemi",
        "Kirli Öfke",
        "Vahşi Doğanın Kutsaması",
        "İlham"
      ],
      "items": [
        "Sağlam Çizmeler",
        "Parlayan Asa",
        "Kan Kanatları",
        "Yıldırım Asası",
        "İlahi Glaive",
        "Kutsal Kristal"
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
        "desc": "Wanwan'ın saldırılarıyla vurulan düşman kahramanların zayıf noktaları belli olur ve konumları 5 saniyeliğine ortaya çıkar. Bir zayıf noktaya vurmak 67 (+3 × Kahraman Seviyesi) ek Gerçek Hasar verir ve sonraki saldırılarından aldıkları hasarı 5 saniyeliğine %10 artırır. Wanwan kısa mesafeye atılabilir."
      },
      {
        "key": "Yetenek 1",
        "name": "Yetenek 1",
        "desc": "Wanwan hedef yönde bir Fire Swallow fırlatır; Tiger Pace'i tetiklerken yolundaki düşmanlara 120 (+%40 Toplam Fiziksel Saldırı) Fiziksel Hasar verir. Fire Swallow ardından 3 dönen Swallow Dagger'a dönüşür. Kısa gecikmenin ardından bu hançerler tek tek Wanwan'a geri uçar."
      },
      {
        "key": "Yetenek 2",
        "name": "Needles in Flowers",
        "desc": "Wanwan üzerindeki tüm kontrol etkilerini kaldırır ve Tiger Pace'i tetikler. Aynı anda her yöne Deadly Needles ateşleyerek isabet eden düşmanlara 150 (+%60 Toplam Fiziksel Saldırı) Fiziksel Hasar verir."
      },
      {
        "key": "Ulti",
        "name": "Crossbow of Tang",
        "desc": "Wanwan havaya sıçrar ve hedef düşman kahramana 2.5 saniye boyunca hızla oklar ateşler; her ok 60 (+%35 Toplam Fiziksel Saldırı) Fiziksel Hasar verir. Hedef saldırı sırasında ölürse Wanwan saldırı menzilindeki başka bir düşman kahramana geçer, %30 Saldırı Hızı kazanır ve süreyi uzatır."
      }
    ],
    "build": {
      "spell": "İlham",
      "emblems": [
        "Nişancı Amblemi",
        "Zayıflık Avcısı",
        "Fırsat Avcısı",
        "Çeviklik"
      ],
      "items": [
        "Korozyon Tırpanı",
        "Rüzgar Konuşmacısı",
        "Haas Pençeleri",
        "Berserker Öfkesi",
        "Deniz Teber",
        "Gül Altını Meteor"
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
        "desc": "X.Borg'un [HP'si (+%20 Ekstra HP), Firaga Armor'ı ise (+%120 Ekstra HP) miras alır] ve zırh aktifken gelen tüm hasarı emer. Zırh yok edildiğinde X.Borg zırhtan ayrılır ve joystick yönünde yuvarlanır (bu süreçte hasara [ve kontrol etkilerine] bağışıklıdır). Zırhın enerjisi zamanla yenilenir."
      },
      {
        "key": "Yetenek 1",
        "name": "Fire Missiles",
        "desc": "X.Borg ateş püskürterek menzildeki düşmanlara 2 saniye boyunca 7 kez 25–100 (+%60 Toplam Fiziksel Saldırı) (+%40 Toplam Büyü Gücü) Fiziksel Hasar verir (Minionlara %75–%100 hasar). Zırhsız durumda saldırı bölgesi daralır ama uzar ve hasar %60'a düşer."
      },
      {
        "key": "Yetenek 2",
        "name": "Fire Stake",
        "desc": "X.Borg yelpaze göstergesinin kenarına 5 Fire Stake ateşler ve 1.7 saniye sonra geri toplar; her biri 50–100 (+%20 Toplam Fiziksel Saldırı) Fiziksel Hasar verir ve yolundaki düşmanları kendisine çeker. Yoldaki Firaga Supplies da Fire Stake'ler değerse geri toplanır. Zırhsız durumda X.Borg Fire şeklini ayarlar."
      },
      {
        "key": "Ulti",
        "name": "Last Insanity",
        "desc": "X.Borg hedef yönde ileri atılırken döner ve ateş püskürtür; 90–110 (+%130 Ekstra Fiziksel Saldırı) (+%90 Toplam Büyü Gücü) Fiziksel Hasar 12 kez verir ve düşmanları %25 yavaşlatır. Bir düşman kahramana çarptığında durur ve ona ek %40 yavaşlatma uygular."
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
        "desc": "Xavier'in yeteneği bir düşman kahramana her isabet ettiğinde sonraki yetenekleri güçlenir. Aşama I: Sonraki yetenekler isabet ettiğinde %50 Hareket Hızı verir (1.2 saniyede azalır). Aşama II: Sonraki yeteneklerin genişliği büyük ölçüde artar. Aşama III: Yetenek bekleme süresi 4 saniye azalır (Ulti için 36 saniye)."
      },
      {
        "key": "Yetenek 1",
        "name": "Infinite Extension",
        "desc": "Xavier, geçtiği düşmanlara 480–650 (+%100 Toplam Büyü Gücü) Büyü Hasarı veren bir Mystic Bullet ateşler. Merminin uçuş mesafesi bir düşmana veya Mystic Barrier'a her isabet ettiğinde artar (en fazla 5 kez)."
      },
      {
        "key": "Yetenek 2",
        "name": "Mystic Field",
        "desc": "Xavier 5 saniye süren bir Mystic Barrier oluşturur. Bariyere temas eden düşmanlar 220–340 hasar alır ve %50 yavaşlar; müttefikler 1.2 saniyede azalan ek Hareket Hızı kazanır. Xavier'in diğer yetenekleri bariyere isabet ettiğinde bariyer 3 saniyeliğine yasak bölgeye genişleyerek 220–340 (+%65 Toplam Büyü Gücü) hasar verir."
      },
      {
        "key": "Ulti",
        "name": "Dawning Light",
        "desc": "Xavier yolu boyunca tüm düşmanlara 600–1100 (+%180 Toplam Büyü Gücü) Büyü Hasarı veren bir Mystic büyü ışını gönderir. Kullanıldığında doğrudan Transcendence durumuna girer ve durumun süresini sıfırlar."
      }
    ],
    "build": {
      "spell": "Alev Atışı",
      "emblems": [
        "Büyücü Amblemi",
        "Yırtma",
        "Fırsat Avcısı",
        "Ölümcül Tutuşturma"
      ],
      "items": [
        "Gizemli Çizmeler",
        "Parlayan Asa",
        "Yıldırım Asası",
        "Dilek Feneri",
        "Kutsal Kristal",
        "İlahi Glaive"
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
        "desc": "Yi Sun-shin hedefe olan mesafesine göre uzun yay ve glaive ile saldırır. Silah Ustalığı: Her silah değişiminin ardından sonraki iki Temel Vuruşu ek Saldırı Hızı kazanır; sırasıyla %70 ve %55 Kritik Hasar verir ve 1 saniye %15 Hareket Hızı kazanır. Glaive'in saldırı menzili 1.9 birimdir."
      },
      {
        "key": "Yetenek 1",
        "name": "Traceless",
        "desc": "Yi Sun-shin ileri atılır ve glaive ile keserek 150–300 (+%40 Toplam Fiziksel Saldırı) Fiziksel Hasar verir ve 1 saniye kontrol etkilerine bağışık olur. Tetiklenen her Silah Ustalığı, Traceless'ın bekleme süresini 1 saniye azaltır."
      },
      {
        "key": "Yetenek 2",
        "name": "Blood Floods",
        "desc": "Dokun: Yi Sun-shin glaive ile hızla keserek 240–340 (+%80 Toplam Fiziksel Saldırı) Fiziksel Hasar verir. Basılı tut: Hedefe güçlü bir ok ateşler; 240–340 (+%80 Toplam Fiziksel Saldırı) Fiziksel Hasar verir. Ok hasarı tutma süresine göre %200'e kadar ölçeklenir. Yi Sun-shin derhal Silah Ustalığı kazanır."
      },
      {
        "key": "Ulti",
        "name": "Mountain Shocker",
        "desc": "Yi Sun-shin bir kaplumbağa gemisi çağırır ve 5 saniyeliğine tüm haritanın görüşünü kazanır. Kaplumbağa gemisi en fazla 15 saniye sürer; bu sırada Yi Sun-shin %70 patlamalı Hareket Hızı kazanır (2 saniyede %20'ye azalır). Tekrar kullanıldığında kaplumbağa gemisinin hedef bölgeye çarpmasını emrederek 160–320 (+%65 Toplam Fiziksel Saldırı) hasar verir."
      }
    ],
    "build": null
  },
  {
    "slug": "yin",
    "name": "Yin",
    "title": "Orman, EXP Koridoru",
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
        "desc": "Yakında 4 birim içinde müttefik yoksa Yin'in hasarı %120'ye çıkar ve %8 Büyü Vampirliği kazanır."
      },
      {
        "key": "Yetenek 1",
        "name": "Yetenek 1",
        "desc": "Yin ve Lieh formlarında farklı etkileri vardır."
      },
      {
        "key": "Yetenek 2",
        "name": "Yetenek 2",
        "desc": "Yin ve Lieh formlarında farklı etkileri vardır."
      },
      {
        "key": "Ulti",
        "name": "My Turn",
        "desc": "Kısa gecikmenin ardından Yin bir düşmanı (petler ve klonlar hariç) en fazla 8 saniyeliğine kendi alanına çeker ve Lieh'e dönüşür. Alan içinde ikisi de diğer kahramanların yeteneklerinden etkilenemez. Lieh daha güçlü yeteneklere sahiptir ve 8 saniye süren 50–80 Fiziksel ve Büyü Savunması kazanır."
      }
    ],
    "build": {
      "spell": "İntikam",
      "emblems": [
        "Nişancı Amblemi",
        "Heyecan",
        "Deneyimli Avcı",
        "Ölümcül Tutuşturma"
      ],
      "items": [
        "Umutsuzluk Kılıcı",
        "Hızlı Çizmeler",
        "Savaş Baltası",
        "Avcı Saldırısı",
        "Heptaseas Kılıcı",
        "Yıkıcı Kükreyiş"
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
        "desc": "Yu Zhong düşman kahramanlara Fiziksel Hasar verdikçe Sha Residue uygular. Sha Residue 5 yüke ulaştığında patlar ve her 0.5 saniyede 1 yük tüketmeye başlar. Tüketilen her yük 30 (+%20 Ekstra Fiziksel Saldırı) (+hedefin Kayıp HP'sinin %2'si) Fiziksel Hasar verir, Yu Zhong'un kayıp HP'sinin %6'sını yeniler ve Hareket Hızını artırır."
      },
      {
        "key": "Yetenek 1",
        "name": "Dragon Tail",
        "desc": "Yu Zhong gücünü pelerinine aktararak onu bir silaha dönüştürür; pelerin kısa gecikmenin ardından yakındaki düşmanlara saldırmaya başlar. Pelerin iç bölgesi 220–400 (+%100 Ekstra Fiziksel Saldırı) Fiziksel Hasar verirken keskin kenarı %275 hasar verir ve 2 yük Sha Residue uygular."
      },
      {
        "key": "Yetenek 2",
        "name": "Soul Grip",
        "desc": "Yu Zhong Dragon Soul'u serbest bırakarak önündeki tüm düşmanlara 150–300 (+%120 Ekstra Fiziksel Saldırı) Fiziksel Hasar verir ve 1 saniye %60 yavaşlatır. İsabet eden hedeflerde Yu Zhong'un bir sonraki Temel Vuruşu 5 saniyeliğine güçlenir; 108–216 (+%100 Toplam Fiziksel Saldırı) Fiziksel Hasar verir."
      },
      {
        "key": "Ulti",
        "name": "Black Dragon FormMorph",
        "desc": "0.7 saniye kanallemenin ardından Yu Zhong Black Dragon formuna dönüşür. En fazla 7 saniye yetenek kullanamaz ama özgürce hareket edebilir; yolundaki düşman kahramanları geri iterken 180–310 (+%80 Toplam Fiziksel Saldırı) Fiziksel Hasar verir. Ayrıca 600–1000 (+%200 Ekstra Fiziksel Saldırı) Maks HP kazanır."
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
        "desc": "Yve, Void Blast veya Void Crystal ile bir düşman kahramana her isabet ettiğinde bir Galactic Power yükü kazanır (en fazla 10 yük). Her yük, bir sonraki Real World Manipulation kullanımında Yve'in ek saldırı yapmasını sağlar ve kazandığı kalkan miktarını %5 artırır."
      },
      {
        "key": "Yetenek 1",
        "name": "Void Blast",
        "desc": "Yve hedef konumda Galactic Energy'i patlatarak bölgedeki düşmanlara 350–600 (+%150 Toplam Büyü Gücü) Büyü Hasarı verir. Bir düşmana başarıyla isabet etmek Yve'e 1 saniyede azalan %55 ek Hareket Hızı kazandırır (kahraman olmayan bir düşmana isabet edilirse yarıya iner)."
      },
      {
        "key": "Yetenek 2",
        "name": "Void Crystal",
        "desc": "Yve hedef konuma bir Void Crystal çağırarak yakındaki düşmanlara 220–420 (+%40 Toplam Büyü Gücü) Büyü Hasarı verir. Tekrar kullan: Yve Kristale, hedef yönde maddileşmiş enerjiyi 2.7 saniye ateşletir; isabet eden düşmanlara her 0.45 saniyede 105–180 (+%20 Toplam Büyü Gücü) Büyü Hasarı verir ve yavaşlatır."
      },
      {
        "key": "Ulti",
        "name": "Real World Manipulation",
        "desc": "Yve 15 saniye süren bir Starfield oluşturur; Yer Değiştirme Bağışıklığı ve 400–800 (+%120 Toplam Büyü Gücü) kalkan kazanır. Süre içinde ekrana dokunarak veya kaydırarak en fazla 15 saldırı yapabilirsiniz. Dokun: Hedef bölgedeki düşmanlara 340–540 (+%120 Toplam Büyü Gücü) Büyü Hasarı verir. Kaydır: 65–125 (+%10 Toplam Büyü Gücü) hasar verir."
      }
    ],
    "build": {
      "spell": "Sıçrama",
      "emblems": [
        "Büyücü Amblemi",
        "Toparlan",
        "Kirli Öfke",
        "Yırtma"
      ],
      "items": [
        "Gizemli Çizmeler",
        "Buz Kraliçesi Asası",
        "Kader Saati",
        "İlahi Glaive",
        "Kan Kanatları",
        "Kutsal Kristal"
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
        "desc": "Phoenix Crown: Zetian, Phoenix Strike veya Phoenix Descent ile düşman kahramanlara isabet ettiğinde 5 saniyeliğine %0.5 Büyü Vampirliği kazanır (en fazla 10 kez birikir). Celestial Robe: Phoenix'in gücü periyodik olarak Zetian'ı korur; yaklaşmaya cüret eden düşman kahramanı geri iter ve sersemletirken 90 (+10 × Kahraman Seviyesi) (+%50 Toplam Büyü Gücü) hasar verir."
      },
      {
        "key": "Yetenek 1",
        "name": "Phoenix Strike",
        "desc": "Zetian hedef yönde bir Phoenix Wave gönderir. Bir düşmana isabet ederse otomatik olarak bir dalga daha gönderir (en fazla 3 kez). Kullanım sırasında %10 artırılmış Hareket Hızıyla hareket edebilir ve diğer yetenekleri kullanabilir. Üç Phoenix Wave'in hasarı 185 (+%30 Toplam Büyü Gücü) / 185 (+%50 Toplam Büyü Gücü) Büyü Hasarıdır."
      },
      {
        "key": "Yetenek 2",
        "name": "Phoenix Descent",
        "desc": "Zetian hedef konuma bir Phoenix Spirit çağırarak bölgedeki düşmanlara 150 (+%30 Toplam Büyü Gücü) Büyü Hasarı verir ve %50 yavaşlatma uygular. Phoenix Spirit konumda 3 saniye süzülür; her 0.5 saniyede 20 (+%10 Toplam Büyü Gücü) Büyü Hasarı verir ve düşmanların Büyü Savunmasını azaltır."
      },
      {
        "key": "Ulti",
        "name": "Fury of the Phoenix",
        "desc": "Zetian ilahi yetkisini ve halkının kalplerini çağırarak tüm müttefik kahramanlara 3 saniyede azalan %60 Hareket Hızı verir; tüm düşman kahramanlara ilahi karşılık getirerek 400 (+%100 Toplam Büyü Gücü) Büyü Hasarı verir ve 1 saniye sersemletir. Zetian tüm düşmanların görüşünü kazanır."
      }
    ],
    "build": {
      "spell": "Sıçrama",
      "emblems": [
        "Büyücü Amblemi",
        "Yırtma",
        "Vahşi Doğanın Kutsaması",
        "Kirli Öfke"
      ],
      "items": [
        "Yıldırım Asası",
        "Gizemli Çizmeler",
        "Parlayan Asa",
        "İlahi Glaive",
        "Dilek Feneri",
        "Kutsal Kristal"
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
        "name": "Pasif",
        "desc": "Öldüğünde Zhask, bulunduğu noktada zamanla HP kaybederek ölene kadar çılgın bir Nightmaric Spawn çağırır."
      },
      {
        "key": "Yetenek 1",
        "name": "Yetenek 1",
        "desc": "Zhask, özelliklerinin (HP, Hibrit Savunma, Büyü Gücü) %55–%100'ünü miras alan bir Nightmaric Spawn çağırır. Nightmaric Spawn, Death Ray ile hedefe ateş ederek yakındaki düşmanlara otomatik saldırır; 55 (+%20 × Ekstra Saldırı Hızı) (+%20 Toplam Büyü Gücü) Büyü Hasarı verir ve yavaşlatır."
      },
      {
        "key": "Yetenek 2",
        "name": "Mind Eater",
        "desc": "Zhask belirlenen yönde delici bir zihinsel füze ateşleyerek 300–540 (+%100 Toplam Büyü Gücü) Büyü Hasarı verir. Ardından Nightmaric Spawn, Mind Eater ile düşmanlara saldırır; 120 (+%80 Toplam Büyü Gücü) Büyü Hasarı verir ve 0.5 saniye sersemletir. Fusion Enhanced: Verilen hasarı artırır."
      },
      {
        "key": "Ulti",
        "name": "Ulti",
        "desc": "Zhask belirlenen konuma bir Nightmaric Spawn çağırır ve onunla birleşir. Nightmaric Spawn özelliklerinin %100'ünü miras alır ve ek özellikler kazanır. Yetenekleri birleşme süresince güçlenir. Tekrar kullanıldığında Zhask hemen Nightmaric Spawn'dan iner ve güçlendirmeyi kaybeder."
      }
    ],
    "build": {
      "spell": "Varış",
      "emblems": [
        "Tank Amblemi",
        "Heyecan",
        "Silah Ustası",
        "Kirli Öfke"
      ],
      "items": [
        "Gizemli Çizmeler",
        "Yıldırım Asası",
        "Dahi Asası",
        "Geçip Giden Zaman",
        "Kutsal Kristal",
        "Ölümsüzlük"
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
        "desc": "Zhuxin her Lantern Flare kanalladığında, harcanan Mana'yı Spirit Lantern'ını takip edecek en fazla 20 Crimson Butterfly'a dönüştürür. Lantern Flare'ı durdurduktan sonra Crimson Butterflies yavaşça kaybolur; her biri Maks Mana'sının %4'ünü yeniler. Zhuxin'in doğal olarak yüksek bir temel Maks Mana'sı vardır."
      },
      {
        "key": "Yetenek 1",
        "name": "Fluttering Grace",
        "desc": "Zhuxin yelpaze biçimli bölgede tüm düşmanlara 150–210 (+%30 Toplam Büyü Gücü) Büyü Hasarı verir ve 1 yük Soul Snare uygular. Ayrıca isabet eden tüm düşman kahramanları %20–%40 yavaşlatır ve kendisi 1.5 saniyeliğine %20–%40 ek Hareket Hızı kazanır."
      },
      {
        "key": "Yetenek 2",
        "name": "Lantern Flare",
        "desc": "Basılı tut: Zhuxin Spirit Lantern'ı yetenek düğmesiyle hareket ettirebilir; menzildeki tüm düşmanlara her 0.25 saniyede 33–88 (+%28 Toplam Büyü Gücü) Büyü Hasarı verir (Minionlara hasar %28 artar) ve isabet eden düşman kahramanlara Soul Snare uygular; her seferinde 90–120 Mana tüketir."
      },
      {
        "key": "Ulti",
        "name": "Crimson Beacon",
        "desc": "Zhuxin hedef konuma göz kırpar ve 400–700 (+%100 Toplam Büyü Gücü) kalkan kazanır. Uçarken etrafında 6 saniyelik bir alan oluşturur. Alan her 1 saniyede düşmanlara 60–90 (+%20 Toplam Büyü Gücü) Büyü Hasarı verir ve 1 yük Soul Snare uygular."
      }
    ],
    "build": {
      "spell": "Sıçrama",
      "emblems": [
        "Genel Amblem",
        "Atiklik",
        "Cesur Saldırı",
        "Toparlan"
      ],
      "items": [
        "Şeytan Çizmeleri",
        "Zarif Mücevher",
        "Gökyüzü Delen",
        "Yıldırım Asası",
        "Dilek Feneri",
        "Kan Kanatları"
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
        "key": "Yetenek 1",
        "name": "Spear Flip",
        "desc": "Hedefi arkasına fırlatır."
      },
      {
        "key": "Yetenek 2",
        "name": "Dragon Flurry",
        "desc": "Hedefi takip ederken art arda vurur."
      },
      {
        "key": "Ulti",
        "name": "Supreme Warrior",
        "desc": "Saldırı hızı ve hareket hızı kazanır; yavaşlamalara dirençlidir."
      }
    ],
    "build": {
      "spell": "İlham",
      "emblems": [
        "Nişancı Amblemi",
        "Çeviklik",
        "Usta Suikastçı",
        "Savaş Çığlığı"
      ],
      "items": [
        "Hızlı Çizmeler",
        "Şeytan Avcısı Kılıcı",
        "Altın Asa",
        "Korozyon Tırpanı",
        "Yıkıcı Kükreyiş",
        "Kraliçe Kanatları"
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
