export const ROLES = [
  { id: "marksman", label: "Nişancı" },
  { id: "mage", label: "Büyücü" },
  { id: "assassin", label: "Suikastçı" },
  { id: "fighter", label: "Savaşçı" },
  { id: "tank", label: "Tank" },
  { id: "support", label: "Destek" }
];

export const EMBLEMS = [
  { id: "marksman", name: "Nişancı Amblemi", desc: "Temel vuruş odaklı kahramanların saldırı hızı ve hareketli hasarını güçlendirir.", talent: "Weakness Finder", talentDesc: "Temel vuruşlar hedefi yavaşlatır ve kısa süre saldırı hızını çalar." },
  { id: "mage", name: "Büyücü Amblemi", desc: "Büyü hasarı ve mana odaklı kahramanlar için patlama ile alan kontrolü sağlar.", talent: "Hellfire", talentDesc: "Skill hasarından sonra hedef kısa süre yanar ve ek büyü hasarı alır." },
  { id: "assassin", name: "Suikastçı Amblemi", desc: "Tek hedefi hızlı düşürmeye yönelik hasar ve takip yeteneği verir.", talent: "Master Assassin", talentDesc: "Yakınınızdaki tek hedefe karşı ek hasar verir." },
  { id: "fighter", name: "Savaşçı Amblemi", desc: "Uzun dövüşlerde dayanıklılık, can çalma ve sürekli hasar için dengeli güç verir.", talent: "High and Dry", talentDesc: "Yakınında başka düşman olmayan hedefe ek hasar verir." },
  { id: "tank", name: "Tank Amblemi", desc: "Dayanıklılık, kalkan ve kalabalık kontrol direnciyle ön safta tutunmayı kolaylaştırır.", talent: "Tenacity", talentDesc: "Kalabalık kontrol sürelerine karşı direnç kazandırır." },
  { id: "jungle", name: "Roam Amblemi", desc: "Orman/roam rolünde dolaşım, görüş ve takım desteğini güçlendirir.", talent: "Wilderness Blessing", talentDesc: "Nehir ve ormanda yenilenme ile hareket hızı kazandırır." },
  { id: "support", name: "Destek Amblemi", desc: "İyileştirme, kalkan ve hedef işaretleme ile takım arkadaşlarını ayakta tutar.", talent: "Focusing Mark", talentDesc: "Hasar verdiğiniz hedef bir süre takım hasarına daha açık olur." }
];

function hero(obj) { return obj; }

export const HEROES = [
  hero({
    slug: "layla", name: "Layla", title: "Keşif Enerjisi", role: "marksman", difficulty: 1,
    stats: { damage: 5, durability: 1, control: 3 },
    gradient: "linear-gradient(150deg,#7d0d14,#e8b73a)",
    strengths: ["Uzak mesafeden güvenli hasar verir", "Oyun sonuna doğru menzili ve hasarı çok artar", "Kombo atmak kolaydır"],
    weaknesses: ["Hareketsiz hedef alınırsa çabuk düşer", "Erken oyun zayıftır", "Kaçış becerisi sınırlıdır"],
    emblem: "marksman",
    counters: ["Zilong", "Saber", "Karina"],
    abilities: [
      { key: "Pasif", name: "Malefic Gun", desc: "Uzak hedeflere temel vuruş ve yeteneklerle daha fazla hasar verir; menzili zamanla büyür." },
      { key: "Skill 1", name: "Malefic Bomb", desc: "İleri yönde patlayıcı enerji gönderir. İsabet eden kahramana ek menzil ve hareket hızı kazandırır." },
      { key: "Skill 2", name: "Void Projectile", desc: "Enerjiyi patlatarak rakipleri yavaşlatır; mesafeyi korumak için idealdir." },
      { key: "Ult", name: "Destruction Rush", desc: "Çok uzak mesafeden yıkıcı bir ışın gönderir; bitirme ve dürtme için kullanılır." }
    ]
  }),
  hero({
    slug: "miya", name: "Miya", title: "Ayın Okçusu", role: "marksman", difficulty: 1,
    stats: { damage: 4, durability: 2, control: 3 },
    gradient: "linear-gradient(150deg,#3b2d6b,#a4121c)",
    strengths: ["Saldırı hızı açıldığında eritir", "Sersemletme ile kendini korur", "Görünmezlikle yer değiştirip kaçabilir"],
    weaknesses: ["Hareketsiz kalırsa hedef olur", "Erken oyunda hasarı düşüktür"],
    emblem: "marksman",
    counters: ["Zilong", "Saber"],
    abilities: [
      { key: "Pasif", name: "Moon Blessing", desc: "Temel vuruşlar saldırı hızını artırabilir." },
      { key: "Skill 1", name: "Moonlight Arrow", desc: "Bir süre ok yağmuru gibi ek vuruşlar yapar." },
      { key: "Skill 2", name: "Arrow of Eclipse", desc: "Belirli alandakileri sersemletir." },
      { key: "Ult", name: "Hidden Moonlight", desc: "Kısa görünmezlik ve saldırı hızı kazanır." }
    ]
  }),
  hero({
    slug: "granger", name: "Granger", title: "Ölümün Şarkıcısı", role: "marksman", difficulty: 3,
    stats: { damage: 5, durability: 2, control: 1 },
    gradient: "linear-gradient(150deg,#14161c,#c3141f)",
    strengths: ["Uzun menzilli dürtme hasarı çok yüksek", "Orman ve altın koridorunda oynanabilir", "Menzil avantajıyla arka hattı tehdit eder"],
    weaknesses: ["Şarjör/enerji yönetimi gerekir", "Yakından baskıya açıktır"],
    emblem: "jungle",
    counters: ["Zilong", "Karina"],
    abilities: [
      { key: "Pasif", name: "Capriccio / Demonic Energy", desc: "Silahlar Şeytani Enerji tüketir. Kahraman ve orman yaratığı öldürmek kapasiteyi artırır." },
      { key: "Skill 1", name: "Rhapsody", desc: "Hedefe mermi yağmuru göndererek fiziksel hasar verir." },
      { key: "Skill 2", name: "Death Brakes", desc: "İleri atılma ve yeniden konumlanma sağlar." },
      { key: "Ult", name: "Death Sonata", desc: "Çok uzak mesafeden tek atışlar gönderir." }
    ]
  }),
  hero({
    slug: "eudora", name: "Eudora", title: "Yıldırım Kraliçesi", role: "mage", difficulty: 1,
    stats: { damage: 5, durability: 1, control: 4 },
    gradient: "linear-gradient(150deg,#6b4dc9,#f0c25a)",
    strengths: ["Tek hedefe patlama hasarı çok yüksek", "Sersemletme kombo başlatır", "Yeni başlayanlar için basittir"],
    weaknesses: ["Hareketsizdir, üzerine binilirse düşer", "Mesafe kaybederse hasar veremez"],
    emblem: "mage",
    counters: ["Saber", "Karina", "Zilong"],
    abilities: [
      { key: "Pasif", name: "Superconductor", desc: "Yıldırım isabetleri hedefi kısa süre işaretler; sonraki vuruşlar ek hasar verir." },
      { key: "Skill 1", name: "Forked Lightning", desc: "İleri yıldırım gönderir, yakındaki rakiplere de sıçrayabilir." },
      { key: "Skill 2", name: "Stun", desc: "Hedefi kısa süre sersemletir." },
      { key: "Ult", name: "Thunderwrath", desc: "Bölgeye dev yıldırım düşürür; kombo bitiricisidir." }
    ]
  }),
  hero({
    slug: "karina", name: "Karina", title: "Gölge Suikastçı", role: "assassin", difficulty: 2,
    stats: { damage: 5, durability: 2, control: 1 },
    gradient: "linear-gradient(150deg,#251b3d,#8e1e46)",
    strengths: ["Düşük can hedefleri anında eritir", "Kısalan ult ile zincirleme av yapar", "Görünmezlik benzeri kaçış hissi verir"],
    weaknesses: ["Önden başlatırsa fokuslanır", "CC varsa kombo bozulur"],
    emblem: "assassin",
    counters: ["Tigreal", "Franco"],
    abilities: [
      { key: "Pasif", name: "Blade Dance", desc: "Vuruşlar hedef canının bir yüzdesi kadar gerçek hasar ekleyebilir." },
      { key: "Skill 1", name: "Dance of Death", desc: "Alan hasarı ve gölge etkisiyle hızlanır." },
      { key: "Skill 2", name: "Rogues Dart", desc: "Hançer dalgası gönderir; isabetler ult sıfırlanmasına yardımcı olur." },
      { key: "Ult", name: "Shadow Assault", desc: "Hedefe atılır; öldürürse bekleme süresi yenilenir." }
    ]
  }),
  hero({
    slug: "saber", name: "Saber", title: "Sıfırıncı Kesici", role: "assassin", difficulty: 2,
    stats: { damage: 5, durability: 2, control: 2 },
    gradient: "linear-gradient(150deg,#232a35,#c9961f)",
    strengths: ["Tek hedefi kilitleyip infaz eder", "Atılma ile arka hatta sızar", "Erken baskın gücü yüksektir"],
    weaknesses: ["Kombo kaçarsa savunmasız kalır", "Kalabalık kontrolle durdurulur"],
    emblem: "assassin",
    counters: ["Angela", "Estes"],
    abilities: [
      { key: "Pasif", name: "Enemy's Weakness", desc: "Vuruşlar hedef zırhını azaltarak takip hasarını artırır." },
      { key: "Skill 1", name: "Flying Sword", desc: "Kılıçlar fırlatır ve yakın rakiplere hasar verir." },
      { key: "Skill 2", name: "Charge", desc: "İleri atılır; bekleme süresi uygun vuruşlarla kısalabilir." },
      { key: "Ult", name: "Triple Sweep", desc: "Hedefi kilitler, havaya kaldırır ve indirirken büyük hasar verir." }
    ]
  }),
  hero({
    slug: "zilong", name: "Zilong", title: "Doğu Generali", role: "fighter", difficulty: 1,
    stats: { damage: 4, durability: 4, control: 3 },
    gradient: "linear-gradient(150deg,#0f5b5c,#c9961f)",
    strengths: ["Düz vuruş ve saldırı hızı ile eritir", "Kule baskısında çok iyidir", "Ult ile baskın sonrası kaçış güçlüdür"],
    weaknesses: ["CC yerse ilerleyemez", "Erken takaslarda dikkat ister"],
    emblem: "fighter",
    counters: ["Eudora", "Layla", "Miya"],
    abilities: [
      { key: "Pasif", name: "Dragon Flurry", desc: "Atılma sonrası vuruşları hız ve hasar kazanabilir." },
      { key: "Skill 1", name: "Spear Flip", desc: "Hedefi arkasına fırlatır." },
      { key: "Skill 2", name: "Dragon Flurry", desc: "Hedefi takip ederken art arda vurur." },
      { key: "Ult", name: "Supreme Warrior", desc: "Saldırı hızı ve hareket hızı kazanır; yavaşlamalara dirençlidir." }
    ]
  }),
  hero({
    slug: "alucard", name: "Alucard", title: "Lanetin Kılıcı", role: "fighter", difficulty: 2,
    stats: { damage: 4, durability: 4, control: 2 },
    gradient: "linear-gradient(150deg,#3a0d14,#a4121c)",
    strengths: ["Uzun savaşta can çalmasıyla ayakta kalır", "Takım savaşında hasarı büyür", "Teke tek düelloda güçlüdür"],
    weaknesses: ["Kalabalık kontrolle durdurulur", "Sıçrama yeteneği sınırlıdır"],
    emblem: "fighter",
    counters: ["Eudora", "Layla"],
    abilities: [
      { key: "Pasif", name: "Pursuit", desc: "Skill sonrası temel vuruşları can çalma ve hız kazanabilir." },
      { key: "Skill 1", name: "Groundsplitter", desc: "İleri sıçrar ve düştüğü alanı sersemletir." },
      { key: "Skill 2", name: "Whirling Smash", desc: "Çevresine dönen kılıçla hasar verir." },
      { key: "Ult", name: "Fission Wave", desc: "Can çalma ve saldırı gücü kazanır." }
    ]
  }),
  hero({
    slug: "balmond", name: "Balmond", title: "Barbar Kral", role: "fighter", difficulty: 1,
    stats: { damage: 4, durability: 5, control: 1 },
    gradient: "linear-gradient(150deg,#4a2b12,#c3141f)",
    strengths: ["Dönen baltayla alan temizler", "Öldürme/Asist ile yenilenir", "Cephanelik hasarı ult ile çok yüksektir"],
    weaknesses: ["Mesafe kapatmakta zorlanır", "CC’ye karşı kırılgandır"],
    emblem: "fighter",
    counters: ["Layla", "Miya"],
    abilities: [
      { key: "Pasif", name: "Bloodthirst", desc: "Kill/assist sonrası can yenilenmesi kazanır." },
      { key: "Skill 1", name: "Cyclone Sweep", desc: "İleri atılırken baltayı savurur ve yavaşlatabilir." },
      { key: "Skill 2", name: "Soul Consumption", desc: "Çevresinde dönerek hasar verir; vuruş başına can yenilenir." },
      { key: "Ult", name: "Lethal Counter", desc: "Uygulama hasarı verir; düşük canlı hedefleri infaz eder." }
    ]
  }),
  hero({
    slug: "paquito", name: "Paquito", title: "Cennet Yumruğu", role: "fighter", difficulty: 3,
    stats: { damage: 5, durability: 3, control: 3 },
    gradient: "linear-gradient(150deg,#5b1d8e,#f0c25a)",
    strengths: ["Kombo çeşitliliği çok yüksek", "Hareketli savaşta sürekli baskı kurar", "Erken oyunda agresiftir"],
    weaknesses: ["Kombo zamanlaması ister", "Yanlış dalışta cezalandırılır"],
    emblem: "fighter",
    counters: ["Eudora", "Layla"],
    abilities: [
      { key: "Pasif", name: "Champ Stance", desc: "Yetenekler sonrası güçlendirilmiş vuruş açar." },
      { key: "Skill 1", name: "Jab", desc: "İleri atılıp yumruklar; hareketlilik sağlar." },
      { key: "Skill 2", name: "Left Hook / Right Hook", desc: "Hedef konumuna göre farklı kombo yumrukları açar." },
      { key: "Ult", name: "Knockout Strike", desc: "Güçlü yumrukla alan hasarı ve kontrol uygular." }
    ]
  }),
  hero({
    slug: "tigreal", name: "Tigreal", title: "Şafak Muhafızı", role: "tank", difficulty: 1,
    stats: { damage: 2, durability: 5, control: 5 },
    gradient: "linear-gradient(150deg,#7d0d14,#f0a13a)",
    strengths: ["Ult ile takım savaşını başlatır", "Ön safta çok dayanıklıdır", "Rakip taşıycıları bozar"],
    weaknesses: ["Kombo kaçarsa etkisi düşer", "Hasarı düşüktür"],
    emblem: "tank",
    counters: ["Eudora", "Layla", "Miya"],
    abilities: [
      { key: "Pasif", name: "Blessing of War", desc: "Periyodik olarak kalkan kazanır." },
      { key: "Skill 1", name: "Sacred Hammer", desc: "Çevresine vurarak hasar ve yavaşlatma uygular." },
      { key: "Skill 2", name: "Sacred Attack", desc: "İleri atılır ve hedefleri geri savurur." },
      { key: "Ult", name: "Implosion", desc: "Yakındaki rakipleri merkezde toplar; takım savaşı başlatır." }
    ]
  }),
  hero({
    slug: "franco", name: "Franco", title: "Unutulmuş Dev", role: "tank", difficulty: 2,
    stats: { damage: 3, durability: 5, control: 5 },
    gradient: "linear-gradient(150deg,#263238,#8e1e46)",
    strengths: ["Kancayla hedef seçip yakalar", "Ult baskılaması taşıyıcıları kilitler", "Kalabalık kontrolü çok güçlüdür"],
    weaknesses: ["Kanca tutmazsa etkisi düşer", "Hareket hızı düşüktür"],
    emblem: "tank",
    counters: ["Layla", "Eudora", "Angela"],
    abilities: [
      { key: "Pasif", name: "Wasteland", desc: "Savaş dışı kaldıkça can yenilenmesi artar." },
      { key: "Skill 1", name: "Iron Hook", desc: "Uzak mesafeden hedefi kendine çeker." },
      { key: "Skill 2", name: "Fury Shock", desc: "Çevresine dalga hasarı ve yavaşlatma uygular." },
      { key: "Ult", name: "Bloody Hunt", desc: "Hedefi baskılar ve hareket edemez hâle getirir." }
    ]
  }),
  hero({
    slug: "angela", name: "Angela", title: "Sevginin Meleği", role: "support", difficulty: 2,
    stats: { damage: 2, durability: 2, control: 4 },
    gradient: "linear-gradient(150deg,#d63384,#f6b73c)",
    strengths: ["Taşıyıcıya bağlanıp sürekli iyileştirir", "Ult ile uzak takım arkadaşını kurtarır", "Büyüleme ile savaş başlatır"],
    weaknesses: ["Kendi başına kırılgandır", "Bağlantı koparsa etkisi düşer"],
    emblem: "support",
    counters: ["Saber"],
    abilities: [
      { key: "Pasif", name: "Smart Heart", desc: "Skill kullandıkça hareket hızı kazanır." },
      { key: "Skill 1", name: "Love Waves", desc: "Dalga gönderir; iyileştirme ve hasar verebilir." },
      { key: "Skill 2", name: "Puppet on a String", desc: "Hedefi büyüleyerek hareketini bozar." },
      { key: "Ult", name: "Heartguard", desc: "Takım arkadaşına bağlanır; kalkan ve iyileştirme sağlar." }
    ]
  }),
  hero({
    slug: "estes", name: "Estes", title: "Ayışığı Kralı", role: "support", difficulty: 2,
    stats: { damage: 2, durability: 2, control: 3 },
    gradient: "linear-gradient(150deg,#135e4b,#7dd8b0)",
    strengths: ["Takım savaşında toplu iyileştirme yapar", "Sessizlik alanı savaşı bozar", "Ult ile düşük canlıları ayağa kaldırır"],
    weaknesses: ["Hareketsizdir", "Burst hasara karşı kırılgandır"],
    emblem: "support",
    counters: ["Saber", "Karina"],
    abilities: [
      { key: "Pasif", name: "Scripture of the Moonlight", desc: "Yakındaki müttefiklerin kritik anda hayatta kalmasına yardımcı olur." },
      { key: "Skill 1", name: "Moonlight Immersion", desc: "Bağlantı kurduğu müttefiki zamanla iyileştirir." },
      { key: "Skill 2", name: "Domain of Moon Goddess", desc: "Ay alanı oluşturur; yavaşlatma ve sessizlik uygular." },
      { key: "Ult", name: "Blessing of Moon Goddess", desc: "İyileştirmeyi güçlendirir ve takımı toparlar." }
    ]
  })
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
