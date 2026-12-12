/* Galatasaray haberleri – statik, düzenlenmiş içerik. Canlı akış news.json dosyasından gelir. */
export const CATS = {
  mac:     { ad: "Maç",      ikon: "i-ball",  aciklama: "Karşılaşma sonuçları, özetleri ve değerlendirmeler" },
  transfer: { ad: "Transfer", ikon: "i-swaps", aciklama: "Transfer gelişmeleri ve kadro planlaması" },
  gundem:  { ad: "Gündem",   ikon: "i-news",  aciklama: "Teknik heyet, yönetim ve kulüp gündemindeki gelişmeler" },
  u19:     { ad: "U19",      ikon: "i-star",  aciklama: "U19 takımı haberleri, maçları ve oyuncu gelişmeleri" }
};

export const ART = [
{
id: "osimhen-fransa", cat: "gundem", badge: "Sakatlık", badgeCls: "gold", renk: "cover-gold",
title: "Osimhen'den yeni gelişme: Rehabilitasyon için Fransa'ya gidiyor",
dek: "Sakatlığı nedeniyle ilk yarıyı kapatan Nijeryalı forvet, tedavi sürecini Fransa'da sürdürecek; Süper Kupa'da forma giyemeyecek.",
date: "2026-12-09T12:00:00",
quote: "Sağlık heyeti, oyuncunun iyileşme sürecini riske atmayacak.",
quoteBy: "Sabah'ta yer alan habere göre",
body: [
 "Galatasaray'da sakatlığı nedeniyle uzun süredir forma giyemeyen Victor Osimhen'in rehabilitasyon sürecine ilişkin yeni bir gelişme kaydedildi. Fanatik'in aktardığına göre Nijeryalı yıldız, tedavi ve rehabilitasyon süreci için Fransa'ya gidecek; oyuncunun Süper Kupa maçlarında da forma giyemeyeceği belirtiliyor.",
 "Internethaber'de yer alan habere göre Osimhen bu sezon sakatlık nedeniyle 8 maçta forma giyemedi; 11 karşılaşmada boy gösteren forvet 10 gol atarken 3 asist de üretti. Oyuncunun sezonun ilk yarısını kapattığı ifade edildi.",
 "Osimhen'in tedavi yerleşimiyle ilgili ilk haberler Almanya'daki Bayern Münih tesislerini işaret etmiş, bu durum taraftarı tedirgin etmişti. Sondakika ve Haberler.com'daki son gelişme haberlerinde ise tedirginliğin gereksiz olduğu, oyuncunun iyileşme sürecinin planlandığı şekilde ilerlediği vurgulandı.",
 "Sağlık heyetinin risk almama kararının ardından Rizespor ve AEK maçlarında da kadroya alınmayan forvetin dönüş tarihi için resmi bir açıklama kulüpten gelmedi; yeni gelişmeler bu sayfada takip edilecek."
],
facts: [ ["Durum", "Rehabilitasyon için Fransa'ya gidiyor"], ["Kaçıracağı turnuva", "Süper Kupa (4 Ocak 2027)"], ["Bu sezon", "11 maç · 10 gol · 3 asist"], ["Sakatlık nedeniyle", "8 maç forma giyemedi"] ],
sources: [
 ["Fanatik – Fransa haberi", "https://www.fanatik.com.tr/galatasaray/galeri-fransaya-gidiyor-galatasarayda-victor-osimhen-soku-2647176"],
 ["Internethaber – sezon istatistiği", "https://www.internethaber.com/galatasarayda-victor-osimhen-soku-ilk-yariyi-kapatti-2471244h.htm"],
 ["Gercekgundem – ilk yarı haberi", "https://www.gercekgundem.com/spor/osimhenden-galatasaraya-sok-haber-584098"],
 ["Sondakika – tedirginlik sona erdi", "https://www.sondakika.com/spor/haber-galatasaray-taraftari-bosuna-endiselenmemis-20507879"]
]
},
{
id: "super-kupa-konyaspor", cat: "mac", badge: "Süper Kupa", badgeCls: "gold", renk: "cover-mix",
title: "Süper Kupa yolu belli oldu: Rakip Konyaspor, 4 Ocak'ta Adana'da",
dek: "Kura çekimi sonrası yarı final eşleşmesi belli oldu; final 9 Ocak'ta Antalya Stadyumu'nda oynanacak.",
date: "2026-12-09T11:00:00",
score: { a: "Galatasaray", b: "Konyaspor", n: "04.01.2027", lig: "Süper Kupa · Yarı final · 20.30" },
body: [
 "Turkcell Süper Kupa'da yarı final eşleşmeleri kura çekimiyle belli oldu. beIN Sports'ın aktardığına göre Galatasaray, yarı finalde Tümosan Konyaspor ile karşılaşacak; maç 4 Ocak 2027 Pazartesi günü saat 20.30'da Adana'daki Yeni Adana Stadyumu'nda oynanacak.",
 "Diğer yarı finalde Trabzonspor ile Fenerbahçe, 5 Ocak 2027 Salı günü İzmir'de karşı karşıya gelecek. Yarı finalleri kazanan takımlar, 9 Ocak Cumartesi günü Antalya Stadyumu'nda oynanacak finalde kupaya uzanmak için mücadele edecek.",
 "Galatasaray bu eşleşmeyle son yıllarda gücünü gösterdiği Süper Kupa serisine yeni bir sayfa açacak; kupayı müzesine götürmek isteyen sarı-kırmızılılar ilk adımda Süper Lig'in orta sıra ekiplerinden Konyaspor'u geçmek zorunda.",
 "Osimhen'in sakatlığı nedeniyle kupada forma giyemeyecek olması, Okan Buruk'un ileri uçtaki planlarını etkileyebilecek bir detay olarak dikkat çekiyor."
],
facts: [ ["Eşleşme", "Galatasaray - Tümosan Konyaspor"], ["Tarih", "4 Ocak 2027, Pazartesi 20.30"], ["Yer", "Yeni Adana Stadyumu"], ["Final", "9 Ocak 2027, Antalya Stadyumu"] ],
sources: [
 ["beIN Sports – kura açıklaması", "https://beinsports.com.tr/haber/galatasaray-ile-tumosan-konyaspordan-super-kupa-aciklamasi"],
 ["Galatasaray.no – eşleşme haberi", "https://www.galatasaray.no/tr/galatasaray-super-kupada-konyasporla-karsilasacak"],
 ["Mackolik – maç sayfası", "https://www.mackolik.com/mac/galatasaray-vs-konyaspor/macko17907683683489153926"],
 ["Memleket – maç tarihi", "https://www.memleket.com.tr/super-kupada-konyasporun-mac-tarihi-ve-yeri-belli-oldu-2368345h.htm"]
]
},
{
id: "turkiye-kupasi-mus", cat: "mac", badge: "Türkiye Kupası", badgeCls: "", renk: "",
title: "Ziraat Türkiye Kupası'nda eşleşme: Galatasaray, Muş Spor'la karşılaşacak",
dek: "5. Eleme Turu'nda Muş Spor'a konuk olacak sarı-kırmızılılar; maç 23 Aralık'ta 20.30'da oynanacak.",
date: "2026-12-08T14:00:00",
score: { a: "Muş Spor", b: "Galatasaray", n: "23.12.2026", lig: "Ziraat Türkiye Kupası · 5. Eleme Turu · 20.30" },
body: [
 "Ziraat Türkiye Kupası 5. Eleme Turu'nun maç programı belli oldu. Galatasaray, Muş Spor Kulübü ile karşılaşacak; maç 23 Aralık 2026 Çarşamba günü saat 20.30'da oynanacak.",
 "Kulübün kupaya yaklaşımı net: irthaber'de yer alan habere göre Galatasaray, hedefinin yine kupayı kazanmak olduğunu açıkladı. Sarı-kırmızılılar, geçen sezonlardaki kupalarla müzesindeki Türkiye Kupası sayısını artırmıştı.",
 "Lig ve Avrupa temposunun ortasında oynanacak tek maçlık eleme turunda rotasyon beklentisi öne çıkıyor; kupada sürpriz sonuçların yaşanabildiği bir tur olduğu da hatırlatılıyor."
],
facts: [ ["Eşleşme", "Muş Spor - Galatasaray"], ["Tarih", "23 Aralık 2026, Çarşamba 20.30"], ["Tur", "Ziraat Türkiye Kupası 5. Eleme Turu"] ],
sources: [
 ["Irthaber – eşleşme haberi", "https://www.irthaber.com/haber/galatasaray-turkiye-kupasinda-musspor-ile-eslesti-hedef-yine-kupayi-kazanmak"],
 ["Worldfootball – maç programı", "https://www.worldfootball.net/match-report/co130/turkey-tuerkiye-kupasi/ma12707059/galatasaray_musspor"]
]
},
{
id: "ziyech-alfateh", cat: "transfer", badge: "Transfer", badgeCls: "", renk: "cover-gold",
title: "Ziyech için yeni adım: Suudi kulübü Al Fateh devreye girdi",
dek: "Fas basınındaki habere göre Hakim Ziyech'i isteyen takımlar listesine Suudi Arabistan'dan bir isim eklendi.",
date: "2026-12-09T10:00:00",
body: [
 "Galatasaray'da Hakim Ziyech'in geleceğine ilişkin gelişmeler sürüyor. Fanatik'in Fas basınındaki Bladi'ye dayandırdığı habere göre Ziyech'le ilgilenen takımlar listesine şimdi de Suudi kulübü Al Fateh eklendi; Suudi kulübünün ara transfer döneminde oyuncu için girişimde bulunacağı aktarıldı.",
 "Faslı kanat oyuncusu Galatasaray'da beklenen verimi sergileyememesi nedeniyle devre arasında ayrılık gündemine gelmişti; basında zaten Ugochukwu ve Sara isimleriyle ilgili ayrılık haberleri öne çıkıyordu.",
 "Ziyech konusunun netleşmesi için resmi bir açıklama kulüpten gelmedi; devre arası dönemin açılmasıyla birlikte transferde gelişmelerin hızlanması bekleniyor."
],
facts: [ ["Oyuncu", "Hakim Ziyech"], ["İlgi gösteren", "Al Fateh (Suudi Arabistan)"], ["Kaynak", "Fas basını (Bladi)"], ["Zaman", "Ara transfer dönemi beklentisi"] ],
sources: [
 ["Fanatik – Al Fateh haberi", "https://www.fanatik.com.tr/galatasaray/galeri-galatasaray-son-dakika-transfer-haberi-hakim-ziyechin-yeni-adresini-duyurdular-galatasarayda-son-dakika-tran-2569250"]
]
},
{
id: "colak-vlahovic-iddia", cat: "transfer", badge: "İddia", badgeCls: "dark", renk: "cover-slate",
title: "Tanju Çolak'tan bomba iddia: \"Osimhen 105 milyon euroya Bayern'e, Vlahoviç geliyor\"",
dek: "Eski golcümüzün iddiasına göre Galatasaray, Osimhen satışından gelen parayla Vlahoviç'i transfer edecek.",
date: "2026-12-09T09:00:00",
quote: "Osimhen 105 milyon Euro karşılığında Bayern Münih'e gidiyor; Galatasaray ise Vlahoviç'i alıyor.",
quoteBy: "Tanju Çolak (iddia)",
body: [
 "Galatasaray efsanesi Tanju Çolak, Osimhen'in geleceğine ilişkin dikkat çeken bir iddia ortaya attı. Odatv'nin haberine göre Çolak, Osimhen'in 105 milyon euro karşılığında Bayern Münih'e transfer olacağını, Galatasaray'ın ise bu satıştan gelen parayla Vlahoviç'i alacağını öne sürdü.",
 "Nefes gazetesindeki haberde de aynı çizgi yer aldı: Çolak'ın iddiasına göre sarı-kırmızılılar Osimhen'i Bayern Münih'e satacak ve gelen parayla hücum hattına transfer yapacak.",
 "Bu iddialar şimdilik yalnızca Çolak'ın kişisel değerlendirmesi olarak öne çıkıyor; Almanya'daki tedavi haberlerinin ardından ortaya atılan bu senaryolara kulüpten ve oyuncu çevrelerinden resmi bir açıklama gelmedi. Osimhen'in rehabilitasyon sürecini Fransa'da sürdürecek olması, bu iddiayla birlikte gündemi daha da hareketli hale getirdi."
],
facts: [ ["İddia sahibi", "Tanju Çolak"], ["Savunulan senaryo", "Osimhen → Bayern Münih (105 M€)"], ["Alternatif isim", "Vlahoviç"], ["Durum", "Kulüpten resmi açıklama yok"] ],
sources: [
 ["Odatv – Çolak iddiası", "https://www.odatv.com/spor/galatasarayda-osimhen-gidiyor-vlahovic-geliyor-120174731"],
 ["Nefes – aynı iddia", "https://www.nefes.com.tr/galatasaray-osimheni-105-milyon-euroya-satiyor-yerine-besiktasin-yildizini-aliyor-tanju-colaktan-olay-iddia-169884"]
]
},
{
id: "aek-galatasaray-3-3", cat: "mac", badge: "Şampiyonlar Ligi", badgeCls: "gold", renk: "cover-mix",
title: "Atina'da galibiyet son dakikada kaçtı: AEK 3-3 Galatasaray",
dek: "Barış Alper Yılmaz'ın iki golüne rağmen sarı-kırmızılılar deplasmanda 3-3'lük beraberlikle yetindi; puan 10 oldu.",
date: "2026-12-09T01:15:00",
score: { a: "Galatasaray", b: "AEK", n: "3 - 3", lig: "Lig aşaması · 6. hafta" },
body: [
 "UEFA Şampiyonlar Ligi lig aşamasının 6. haftasında Galatasaray, deplasmanda AEK ile 3-3 berabere kaldı. Karşılaşmayı 8 Aralık 2026 Salı günü Türkiye saatiyle 23.00'te oynanan mücadelede temsilcimiz, son dakikada kalesinde gördüğü golle galibiyetten oldu.",
 "Sarı-kırmızılıların gollerini 41. dakikada Lucas Torreira ile 49 ve 69. dakikalarda Barış Alper Yılmaz kaydetti. İki golle takımının hücum yükünü çeken Barış Alper, dört gün önce Rizespor maçında sergilediği golcü kimliğini Avrupa sahnesinde de sürdürdü.",
 "AEK'in gollerinde ise Luka Jovic ve Zini öne çıktı; maç anlatımlarında gol dakikaları 25, 66 ve 90+2 olarak verilirken Jovic'in golünün penaltıdan geldiği kaydedildi.",
 "Beraberlikle Galatasaray puanını 10'a çıkardı; AEK'in puanı 4'te kaldı. Kalan programda lig aşamasının son haftasında deplasmanda Paris Saint-Germain maçı ve 19 Ocak'ta evinde Feyenoord karşılaşması bulunuyor."
],
facts: [ ["Maç", "AEK 3 - 3 Galatasaray"], ["Organizasyon", "Şampiyonlar Ligi, lig aşaması 6. hafta"], ["Tarih", "8 Aralık 2026, 23.00 (TSİ)"], ["Galatasaray'ın golleri", "41' Torreira, 49' ve 69' Barış Alper Yılmaz"], ["AEK'in golleri", "25' Jovic (P), 66' ve 90+2' Zini"] ],
sources: [
 ["Habertürk – maç sonucu", "https://www.haberturk.com/spor/aek-galatasaray-maci-canli-anlatim-aek-gs-maci-ne-zaman-saat-kacta-ve-hangi-kanalda-iste-ilk-11-ler-ve-mac-kadrosu-3933175"],
 ["Ajansspor – yazılı özet", "https://ajansspor.com/haber/aek-galatasaray-3-3-mac-sonucu-yazili-ozet-740324"],
 ["Fanatik – maç özeti", "https://www.fanatik.com.tr/galatasaray/live-aek-galatasaray-maci-canli-anlatim-aek-gs-maci-kadrosu-skoru-ve-istatistikleri-2647314"]
]
},
{
id: "buruk-aek-sonrasi", cat: "gundem", badge: "Basın toplantısı", badgeCls: "", renk: "cover-slate",
title: "Okan Buruk'tan AEK sonrası sert tepki: \"Köy liginde miyiz belli değil\"",
dek: "Teknik direktör, hakem kararları ve tribün olaylarını eleştirdi; \"Yukarıda saldırdılar, sahada saldırdılar\" dedi.",
date: "2026-12-09T01:45:00",
quote: "Hakem hataları, VAR çalışmadı! Rakip başkan sahaya girdi! Yukarıda saldırıyorlar, aşağıda saldırıyorlar.",
quoteBy: "Okan Buruk, AEK maçı sonrası",
body: [
 "AEK deplasmanında 3-3'lük beraberlikle biten maçın ardından Okan Buruk, açıklamalarında hem hakem yönetimini hem de stadyumdaki güvenlik olaylarını dillendirdi. Son dakikalarda kaçan galibiyet için üzgün olduklarını söyleyen Buruk, \"Bu organizasyon Şampiyonlar Ligi mi yoksa bir köy ligi mi?\" sözleriyle yaşananlara \"yakışmadı\" dedi.",
 "Dördüncü hakemin taç çizgisiyle ilgili uyarısına rağmen oyunun devam ettirilmesini eleştiren Buruk, Barış Alper Yılmaz'a yönelik darbeye de değindi; \"30 kişi sahaya girdi\" tespiti akşamın en çok alıntılanan cümlelerinden biri oldu.",
 "Maçın ardından kulübe yakın kaynaklarda da tepki yer aldı; bir haberde \"Okan Buruk'a saldırmaya çalışıldığı\" ifadesi kullanıldı."
],
sources: [
 ["Milliyet – sert açıklamalar", "https://www.milliyet.com.tr/skorer/okan-buruktan-aek-maci-sonrasi-sert-aciklamalar-yukarida-saldirdilar-sahada-saldirdilar-7717633"],
 ["BirGün – \"köy ligi\" sözleri", "https://www.birgun.net/haber/okan-buruk-aek-maci-sonrasi-konustu-bu-organizasyon-sampiyonlar-ligi-mi-yoksa-bir-koy-ligi-mi-750986"],
 ["Cumhuriyet", "https://www.cumhuriyet.com.tr/spor/okan-buruk-tan-aek-maci-sonrasi-sert-tepki-koy-liginde-miyiz-belli-degil-2563293"]
]
},
{
id: "buruk-oglu", cat: "gundem", badge: "Gündem", badgeCls: "", renk: "cover-slate",
title: "Maç bitimine ait iddia: Okan Buruk'un oğlu Ali Yiğit Buruk için güvenlik müdahalesi",
dek: "Sözcü'nün 9 Aralık'ta aktardığı iddiaya göre olay anlarına ait görüntüler ortaya çıktı.",
date: "2026-12-09T09:40:00",
body: [
 "Galatasaray, AEK ile 3-3 berabere kaldığı maçın ardından bir güvenlik tartışmasıyla gündeme geldi. Sözcü'nün 9 Aralık'ta aktardığına göre Okan Buruk'un oğlu Ali Yiğit Buruk'a, maç bitiminde Yunan güvenlik görevlilerinin müdahale ettiği öne sürüldü; olay anlarına ait görüntülerin ortaya çıktığı belirtildi.",
 "Konu, teknik direktörün maç sonu basın açıklamalarında öne çıkan güvenlik eleştirisinin bir uzantısı olarak değerlendiriliyor. İddialara ilişkin kulüpten ya da UEFA'dan ayrıntılı bir açıklama bu derlemenin hazırlandığı sırada kaynaklarda yer almıyor."
],
sources: [ ["Sözcü – haber", "https://www.sozcu.com.tr/okan-burukun-ogluna-saldirdilar-o-anlar-ortaya-cikti-p388061"] ]
},
{
id: "rizespor-3-2", cat: "mac", badge: "Süper Lig", badgeCls: "", renk: "",
title: "Barış Alper'den iki gol: Galatasaray, Çaykur Rizespor'u 3-2 yendi",
dek: "Lider sarı-kırmızılılar 14. hafta açılışında sahasında gol düellosundan galip ayrıldı, puanını 35'e yükseltti.",
date: "2026-12-04T21:10:00",
score: { a: "Galatasaray", b: "Ç. Rizespor", n: "3 - 2", lig: "Süper Lig · 14. hafta" },
body: [
 "Trendyol Süper Lig'in 14. hafta açılış maçında Galatasaray, Rams Park'ta konuk ettiği Çaykur Rizespor'u 3-2 mağlup etti. Liderlikteki sarı-kırmızılılar bu sonuçla puanını 35'e yükselterek zirvedeki yerini korudu.",
 "Maçın ilk yarısında iki gol birden kaydeden Barış Alper Yılmaz'ın golleri 10 ve 27. dakikalarda geldi. Rizespor skoru dengeleyince galibiyeti getiren golü 65. dakikada Deniz Gül kaydetti; genç forvet, 3-2'lik sonucu belirleyen isim oldu.",
 "İki golle galibiyetin mimarı olarak gösterilen Barış Alper, maç bitiminde \"Rizespor iyi oynadı\" dedi; kendi performansından çok takımın üç puanına odaklandı.",
 "Victor Osimhen'in yokluğunda ileri uçta forma şansı bulan Deniz Gül ve Barış Alper'in ürettiği üç gol, kadronun derinliği açısından Okan Buruk'a önemli bir seçenek sundu."
],
facts: [ ["Maç", "Galatasaray 3 - 2 Çaykur Rizespor"], ["Organizasyon", "Süper Lig, 14. hafta"], ["Goller", "10' ve 27' Barış Alper Yılmaz, 65' Deniz Gül"], ["Puan durumu", "Galatasaray 35 puanla 1. sırada"] ],
sources: [
 ["Evrensel – maç haberi", "https://www.evrensel.net/haber/6012560/super-lig-de-14-hafta-galatasaray-caykur-rizespor-u-3-2-yendi"],
 ["Sofascore – haber", "https://www.sofascore.com/news/yilmaz-scores-twice-as-galatasaray-hold-off-caykur-rizespor-3-2"],
 ["Mynet – özet", "https://www.mynet.com/galatasaray-rizespor-u-3-2-yendi-baris-alper-yilmaz-2-golle-galibiyetin-mimari-oldu-528395-myspor"]
]
},
{
id: "osimhen-durum", cat: "gundem", badge: "Sakatlık", badgeCls: "gold", renk: "cover-gold",
title: "Osimhen'in dönüşü için gün gün takip: \"Doktor onayı gerekli\"",
dek: "Dizinden ameliyat olan forvet dört maçtır formdan uzak; Okan Buruk dönüş için şartları saydı.",
date: "2026-12-05T15:00:00",
body: [
 "Galatasaray'ın Nijeryalı golcüsü Victor Osimhen, dizinden geçirdiği operasyonun ardından dört maçtır forma giyemiyor. 23 Kasım'daki kaynaklarda bu nedenle takımını Aston Villa maçında yalnız bırakacağı yazılırken, 2 Aralık'taki haberlerde tedavisinin tamamlandığı belirtildi.",
 "Okan Buruk, 5 Aralık'taki açıklamalarında oyuncunun durumunu gün gün takip ettiklerini söyledi. Nijeryalı forvetin sahalara dönmesi için doktor onayının gerekli olduğunu vurgulayan Buruk, bunun tek başına yeterli olmadığını da belirtti.",
 "Osimhen'in yokluğunda ileri uçta Deniz Gül ya da Barış Alper Yılmaz'a şans verilmesi bekleniyordu; Rizespor maçında atılan üç golün tamamı bu iki isimden geldi. 9 Aralık'taki haberlerde ise yıldız oyuncuyla ilgili yeni bir gelişme gündeme getirildi."
],
sources: [
 ["A Haber – Buruk açıklaması", "https://www.ahaber.com.tr/spor/galatasaray/2026/12/05/okan-buruktan-victor-osimhen-aciklamasi-sahalara-ne-zaman-donecek"],
 ["Medyaradar – tedavi haberi", "https://www.medyaradar.net/galatasarayda-osimhen-alarmi-sona-eriyor-iste-sahalara-donecegi-mac-haberi-2256239"],
 ["Halk TV – kadro planı", "https://halktv.com.tr/spor/galatasarayi-yikan-osimhen-karari-planlar-degisti-1062879h"],
 ["Fanatik – gündem", "https://www.fanatik.com.tr/takim/galatasaray/futbol"]
]
},
{
id: "ayriliklar", cat: "transfer", badge: "Kadro", badgeCls: "gold", renk: "cover-gold",
title: "Kadroda değişim kapıda: Ugochukwu kararı menajere iletildi, ikinci ayrılık bekleniyor",
dek: "Devre arası öncesi kadro planlaması hızlandı; basında iki isimle yolun ayrılması gündemde.",
date: "2026-12-03T10:20:00",
body: [
 "Devre arası transfer dönemi öncesinde Galatasaray'da kadro planlaması hız kazandı. 11 Kasım'da Mynet'in aktardığına göre kulüp, genç orta saha Lesley Ugochukwu ile yolları ayırma kararını oyuncunun menajerine iletti; haberde \"devre arası veda\" ifadesi kullanıldı.",
 "3 Aralık'ta Halk TV'nin haberinde ise iki ayrılığın aynı anda kapıda olduğu ve Okan Buruk'un onay verdiği öne sürüldü. Bir diğer ayrılığın Brezilyalı orta saha Gabriel Sara olması bekleniyor; performansıyla Avrupa kulüplerinin dikkatini çektiği yazılan Sara için gelişmeler takip ediliyor.",
 "Bu haberler basın iddialarına dayanıyor; kulüpten resmi açıklama gelmesi bekleniyor."
],
sources: [
 ["Mynet – Ugochukwu haberi", "https://www.mynet.com/galatasaray-da-ayrilik-kesinlesti-menajerine-iletildi-devre-arasi-veda-526494-myspor"],
 ["Halk TV – iki ayrılık", "https://halktv.com.tr/spor/galatasarayda-2-ayrilik-birden-kapida-okan-buruktan-onay-cikti-1062488h"],
 ["Haber7", "https://m.haber7.com/galatasaray/haber/3681835-galatasarayda-2-veda-ayriliklar-kesinlesti"]
]
},
{
id: "puan-durumu", cat: "mac", badge: "Analiz", badgeCls: "dark", renk: "cover-slate",
title: "İki ayrı yarış: Süper Lig'de 35 puanla zirve, Avrupa'da 10 puan",
dek: "Galatasaray ligde liderliğini korurken Şampiyonlar Ligi'nde 12. sırada; önümüzdeki iki hafta kritik.",
date: "2026-12-09T08:30:00",
body: [
 "9 Aralık 2026 itibarıyla Galatasaray, iki ayrı yarışta farklı konumlarda bulunuyor. Mynet'in lig sayfasına göre Trendyol Süper Lig 2026/27 sezonunda 35 puanla 1. sırada; Şampiyonlar Ligi lig aşamasında ise AEK beraberliği sonrası 10 puanla 12. sırada yer alıyor.",
 "Süper Lig'deki son iki sonuç şöyle: 30 Kasım'da deplasmanda Beşiktaş ile 1-1, 4 Aralık'ta sahasında Rizespor'u 3-2. Avrupa'daki son iki maç ise UEFA'nın maç listesine göre Aston Villa karşısında 1-0'lık galibiyet ve Atina'daki 3-3.",
 "Avrupa'da kalan iki maç belli: lig aşamasının son haftasında deplasmanda Paris Saint-Germain ve 19 Ocak'ta evinde Feyenoord. Sarı-kırmızılılar altı maçta 10 puana ulaştı; sıralamanın son haftaya kadar netleşmeyeceği açık."
],
facts: [ ["Süper Lig", "35 puan · 1. sıra"], ["Şampiyonlar Ligi", "10 puan · 12. sıra"], ["Son lig maçı", "Rizespor 3-2 (4 Aralık)"], ["Son Avrupa maçı", "AEK 3-3 (8 Aralık)"] ],
sources: [
 ["Mynet – Galatasaray sayfası", "https://www.mynet.com/spor/galatasaray"],
 ["UEFA – Galatasaray maçları", "https://www.uefa.com/uefachampionsleague/clubs/50067--galatasaray/matches"],
 ["Galatasaray.org – rakipler", "https://www.galatasaray.org/haber/futbol/sampiyonlar-ligi/galatasarayin-sampiyonlar-ligi-rakipleri-belli-oldu/60827"]
]
},
{
id: "analiz-batrakov-sane-singo", cat: "gundem", badge: "Analiz", badgeCls: "dark", renk: "cover-slate",
title: "Batrakov–Sané–Singo üçlüsü: Galatasaray'ın yeni sağ koridor sistemi",
dek: "Sezonun en pahalı üç yatırımı aynı koridorda buluştu: Singo taşıyor, Sané kat ediyor, Batrakov bağlıyor. Rakamlar ve rolleriyle Galatasaray'ın sağ tarafı mercek altında.",
date: "2026-12-12T07:30:00",
body: [
 "Galatasaray'ın yaz ve sonbahar yatırımlarının merkezinde tek bir fikir var: sağ koridoru ligin en üretken hattına çevirmek. Wilfried Singo'nun topla çıkışları, Leroy Sané'nin içe kat edişi ve Aleksey Batrakov'un yarı alanlardaki bağlantıları, Okan Buruk'un oyununda birbirini tamamlayan parçalar hâline geldi.",
 "Singo, Monaco'dan 30,8 milyon euro bonservisle geldi ve bek rolünden çok bir oyun kurucu gibi davranıyor: topu geriden alıp taşımak yerine savunmayı aşan pasları ve zamanında bindirmeleriyle hücumun ilk halkası oluyor.",
 "Sané ise Bayern Münih'ten bonservissiz geldi; ters ayaklı kanat profilini Galatasaray'da iç koridoru kullanarak sürdürüyor. Onun en büyük katkısı şut tehdidi kadar savunmayı üzerine çekmesi: rakip bekler ona yakın durunca Batrakov'a yarı alanda boşluk doğuyor.",
 "Batrakov, Lokomotiv Moskova'dan 25 milyon euro + bonuslarla transfer edildi. 10 numara rolünde klasik 'pasör' değil; topu alıp taşıyan, üçüncü bölgede son pası ve şutu bulan bir bağlantı oyuncusu. Takımın ligde attığı 33 golün oluşumunda sağ koridor zinciri Singo→Sané→Batrakov hattı belirleyici oldu.",
 "Denge sorunu da burada: Singo ileri çıktığında arkasında boşluk kalıyor; Sané'nin savunma yardımı sınırlı. Okan Buruk bu yüzden Torreira'yı sağ içe yakın konumlandırarak koridorun arkasını emniyete alıyor. Üçlünün uyumu arttıkça Galatasaray'ın hücum verimliliği de sezonun kalanı için belirleyici olacak."
],
facts: [ ["Batrakov", "Lokomotiv Moscow → €25M + bonus"], ["Sané", "Bayern Münih'ten bonservissiz"], ["Singo", "Monaco → €30,8M"], ["Ligdeki goller", "33 (ligde 3. sırada)"] ],
sources: [
 ["Galatasaray.org – Batrakov", "https://www.galatasaray.org/p/83-aleksey-batrakov/3740"],
 ["Galatasaray.org – Sané", "https://www.galatasaray.org/p/10-leroy-aziz-sane/3525"],
 ["Galatasaray.org – Singo", "https://www.galatasaray.org/p/90-wilfried-stephane-singo/3546"]
]
},
{
id: "analiz-deniz-gul", cat: "gundem", badge: "Analiz", badgeCls: "dark", renk: "cover-gold",
title: "Deniz Gül: Osimhen'in arkasındaki sessiz plan",
dek: "Porto'dan 10 milyon euroya gelen 22 yaşındaki forvet, Osimhen'in yokluğunda Galatasaray'ın B planı. Fizik gücü, sırtı dönük oyunu ve duran top tehdidiyle mercek altında.",
date: "2026-12-12T08:00:00",
body: [
 "Galatasaray'ın sezon başında Porto'dan kadrosuna kattığı Deniz Gül, transfer döneminin sessiz ama stratejik hamlelerinden biriydi. 22 yaşındaki forvet için 10 milyon euro bonservis ödendi ve 21 numaralı forma ona emanet edildi.",
 "Deniz Gül'ün profili, Victor Osimhen'den farklı bir tehdit sunuyor: pivot özellikli, sırtı kaleye dönük oynayabilen, ceza sahası içinde fizik gücüyle alan açan bir santrfor. Bu profil, özellikle geriye yaslanan rakiplere karşı duvar pasları ve duran toplarda ikinci hamle tehdidi olarak değerli.",
 "Osimhen'in olmadığı maçlarda Okan Buruk'un elindeki en doğal alternatif olan Deniz Gül'ün önüne geçmesi gereken aşamalar belli: oyun görüşü, ilk dokunuş kalitesi ve Galatasaray'ın hızlı hücum temposuna uyum. Antrenman performansı ve rotasyonda aldığı süreler bu gelişimi gösteriyor.",
 "Uzun vadede hesabı net: Osimhen gibi bir yıldızın arkasında öğrenen, süre buldukça güçlenen bir forvet. Deniz Gül'ün dakikaları arttıkça Galatasaray'ın forvet rotasyonu Avrupa temposuna da dayanacak şekilde genişliyor."
],
facts: [ ["Kulüp", "Porto → Galatasaray"], ["Bonservis", "€10.000.000"], ["Forma numarası", "21"], ["Yaş", "22"] ],
sources: [
 ["Galatasaray.org – Deniz Gül", "https://www.galatasaray.org/p/21-deniz-gul/3757"]
]
},
{
id: "osimhen-efekt", cat: "gundem", badge: "Analiz", badgeCls: "dark", renk: "cover-mix",
title: "Osimhen varsa başka, yoksa başka: Galatasaray'ın en büyük farkı",
dek: "9 gol, presin ilk halkası, savunmaların korkulu rüyası... Osimhen'in varlığı Galatasaray'ın oyununu nasıl değiştiriyor, yokluğunda takım nasıl adapte oluyor? Rakamlarla analiz.",
date: "2026-12-12T08:30:00",
body: [
 "Victor Osimhen, bu sezon ligde 9 gol kaydetti ve gol krallığı yarışında zirvenin 2 gol gerisinde bulunuyor. Ancak onun etkisi gol sayısından ibaret değil: Galatasaray'ın presinin ilk halkası, savunma çizgisini geriye iten derin koşularıyla tüm hücum düzenini değiştiriyor.",
 "Osimhen varken sarı-kırmızılılar önde baskıyı onun koşularıyla başlatıyor; kanatlar (özellikle Sané ve Leão) onun açtığı alanlara daha rahat giriyor, Batrakov ikinci topları toplayıp hücumu sürdürüyor. Takımın ligdeki 33 golünün 9'unun doğrudan Osimhen'den gelmesi, bu etkini skor tablosuna da yansıtıyor.",
 "Osimhen yokken tablo değişiyor: Okan Buruk, Deniz Gül'ü pivot olarak kullanıp oyunu daha çok kanatlardan kurmaya yöneliyor; pres yoğunluğu ilk hatta düşüyor ve takım orta sahada daha temkinli diziliyor. Ligde 14 maçta 35 puan toplanırken yaşanan tek yenilgi, rakibin oyun planını bozacak bir baskı forvetinin değerini net biçimde gösteriyor.",
 "Sonuç: Galatasaray'ın tavanı, Osimhen'in sahada olduğu maçlarda belirgin biçimde yukarı çıkıyor. Onun dönüşü yalnızca bir forvetin değil, tüm takımın oyun kimliğinin geri dönüşü demek."
],
facts: [ ["Osimhen golü", "9"], ["Takım golü", "33"], ["Gollerdeki payı", "%27"], ["Lig sırası", "1. (35 puan)"] ],
sources: [
 ["Galatasaray.org – Osimhen", "https://www.galatasaray.org/p/45-victor-osimhen/3314"],
 ["Galatasaray.org – Derbi galibiyeti", "https://www.galatasaray.org/haber/futbol/derbide-uc-puan-bizim/61231"]
]
},

{
id: "analiz-gol-kralligi", cat: "gundem", badge: "Analiz", badgeCls: "dark", renk: "cover-gold",
title: "Gol krallığında Orban zirvede: Osimhen verimlilikte kral",
dek: "Amedsporlu Gift Orban 14 golle zirvede, Vlahović 13 golle peşinde. Victor Osimhen ise 8 maçta 9 golle maç başına en verimli golcü konumunda.",
date: "2026-12-12T09:00:00",
body: [
 "Süper Lig'de gol krallığı yarışı 15. hafta maçlarıyla yeniden şekillendi. Amedspor'un Nijeryalı forveti Gift Orban, Çorum FK deplasmanında attığı iki golle toplamını 14'e taşıdı ve Beşiktaşlı Duşan Vlahović'i (13 gol) geride bırakarak zirveye oturdu.",
 "Üçüncü basamakta Trabzonspor'un Mısırlı yıldızı Mohamed Salah 10 golle yer alıyor. Onu 9'ar golle dört isim takip ediyor: Galatasaray'dan Victor Osimhen, Fenerbahçe'den Mason Greenwood, Kasımpaşa'dan Adrian Benedyczak ve Başakşehir'den Eldor Shomurodov.",
 "Listenin en dikkat çeken ismi Osimhen: 8 lig maçında 9 gole ulaşan Nijeryalı yıldız, maç başına 1,13 gol ortalamasıyla listenin en verimli golcüsü. Sakatlığı nedeniyle kaçırdığı maçlara rağmen zirve yarışından kopmaması, onun Galatasaray için farkını sayısal olarak da gösteriyor.",
 "Gol krallığı tablosu TFF'nin resmî verileriyle her hafta güncelleniyor. Orban'ın 15 maçta 14 golü, Vlahović'in 12 maçta 13 golü (maç başına 1,08) ve Osimhen'in verimliliği, sezonun ikinci yarısı için yarışın ne kadar yakın geçeceğini işaret ediyor."
],
facts: [ ["Lider", "Gift Orban · 14 gol"], ["2. sıra", "Dušan Vlahović · 13 gol"], ["Osimhen", "9 gol · 8 maç"], ["Verimlilik", "Osimhen 1,13 gol/maç"] ],
sources: [
 ["TFF – Gol Krallığı", "https://www.tff.org/Default.aspx?pageID=821"]
]
},
{
id: "analiz-trabzonspor", cat: "gundem", badge: "Analiz", badgeCls: "dark", renk: "cover-slate",
title: "Trabzonspor'un sessiz yükselişi: 34 puan ve ligin en iyi savunması",
dek: "Galatasaray'ın 1 puan gerisindeki Trabzonspor, ligin en az gol yiyen takımı. Salah'ın 10 golü ve +23 averajla şampiyonluk yarışındaki en ciddi tehdit mercek altında.",
date: "2026-12-12T09:30:00",
body: [
 "Süper Lig'de zirve yarışının en dikkat çeken takımlarından biri Trabzonspor. Bordo-mavililer 14 maçta 11 galibiyet, 1 beraberlik ve 2 mağlubiyetle 34 puan topladı; Galatasaray'ın yalnızca 1 puan gerisinde ikinci sırada geliyor.",
 "Trabzonspor'u rakiplerinden ayıran en büyük özellik savunma disiplini: 14 maçta kalesinde yalnızca 8 gol gören Karadeniz ekibi, ligin en az gol yiyen takımı konumunda. 31 gol atıp +23 averaj yakalamaları, hücum-san savunma dengesinin şampiyonluk için ne kadar ideal olduğunu gösteriyor.",
 "Bu dengenin hücumdaki karşılığı Mohamed Salah: Mısırlı yıldız 10 golle gol krallığı yarışında üçüncü sırada. Salah'ın skor katkısı, Trabzonspor'un düşük tempolu ama sonuç odaklı oyununu tamamlıyor.",
 "İki takımın karşılaştırması şampiyonluk yarışının kalanını belirleyecek: Galatasaray hücum gücüyle (33 gol) öne çıkarken Trabzonspor savunma güvenliğiyle fark yaratıyor. 1 puanlık fark, kalan haftalarda her sonucun zirveyi değiştirebileceğini gösteriyor."
],
facts: [ ["Trabzonspor", "34 puan · 2. sıra"], ["Averaj", "+23 (31-8)"], ["Yenilen gol", "8 (ligin en azı)"], ["Salah", "10 gol"] ],
sources: [
 ["TFF – Puan Durumu", "https://www.tff.org/Default.aspx?pageID=198"],
 ["Wikipedia – 2026/27 Süper Lig", "https://en.wikipedia.org/wiki/2026%E2%80%9327_S%C3%BCper_Lig"]
]
},

{
id: "analiz-sane", cat: "gundem", badge: "Analiz", badgeCls: "dark", renk: "cover-gold",
title: "Leroy Sané: Ters kanadın yıkıcı gücü",
dek: "Bayern Münih'ten bonservissiz gelen Alman yıldız, sağ kanatta içe kat ederek Galatasaray hücumunun en keskin silahı. Sané'nin oyunu, rakamları ve sistemi nasıl değiştirdiği mercek altında.",
date: "2026-12-12T10:00:00",
body: [
 "Galatasaray'ın son yıllardaki en dikkat çekici imzalarından biri hiç kuşkusuz Leroy Sané. Bayern Münih'ten bonservissiz transfer edilen Alman yıldız, 10 numaralı formayla sağ kanatta görev yapıyor ve ters ayağıyla içe kat ederek şut tehdidi yaratıyor.",
 "Sané'nin oyununun merkezinde üç özellik var: derin koşularla savunma arkasına sarkmak, bire birde hız ve dripling, ceza sahası dışından sol ayakla şut. Okan Buruk, Sané'yi çizgiye yapıştırmak yerine yarı alanlarda topla buluşturarak onun bu özelliklerini Batrakov'un bağlantı oyunuyla birleştiriyor.",
 "Savunma tarafında ise beklenti değişti: Sané'nin presin ilk halkasına katılması, Singo'nun bindirmeleriyle oluşan koridor dengesini koruyor. Genç yaşından bu yana büyük maç oyuncuları arasında gösterilen Alman yıldızın, sezonun kırılma anlarında sahneye çıkması bekleniyor.",
 "Sané'nin süre yönetimi de sezon planının parçası: yoğun fikstürde rotasyona girmesi teknik heyetin bilinçli tercihi. Oyuna sonradan girdiğinde bile rakip bekleri geriye iten etkisi, Galatasaray'ın kenar hücumlarında fark yaratmaya devam edecek."
],
facts: [ ["Önceki kulüp", "Bayern Münih"], ["Bonservis", "Serbest transfer"], ["Mevki", "Sağ kanat"], ["Forma", "10"] ],
sources: [
 ["Galatasaray.org – Sané", "https://www.galatasaray.org/p/10-leroy-aziz-sane/3525"]
]
},
{
id: "analiz-dortlu", cat: "gundem", badge: "Analiz", badgeCls: "dark", renk: "cover-mix",
title: "Sané–Batrakov–Singo–Deniz Gül dörtlüsü: Hücum makinesinin parçaları",
dek: "Singo taşıyor, Sané kat ediyor, Batrakov bağlıyor, Deniz bitiriyor. Galatasaray'ın sağ tarafındaki bu dörtlünün uyumu, hücumun nasıl bir zincir hâline geldiğini anlatıyor.",
date: "2026-12-12T10:30:00",
body: [
 "Galatasaray'ın hücumlarının büyük bölümü sağ koridorda şekilleniyor. Zincirin ilk halkası Wilfried Singo: geriden topla çıkışları ve bindirmeleriyle koridoru açıyor. İkinci halka Leroy Sané; içe kat edip savunmayı üzerine çekiyor. Üçüncü halka Aleksey Batrakov, yarı alanlara yerleşip son pas ve şutlarla zinciri tamamlıyor.",
 "Dörtlünün son parçası Deniz Gül: Osimhen'in olduğu maçlarda ikinci forvet gibi öne çıkıp koridoru genişletiyor, olmadığı maçlarda pivot rolünü üstleniyor. Sırtı dönük oyunu ve fizik gücü, Sané ile Batrakov'un ürettiği boşlukları skora çeviriyor.",
 "30 Ekim'deki Konyaspor maçındaki 4-0'lık galibiyet bu zincirin özetiydi: Osimhen, Yunus Akgün, Batrakov ve Leão penaltıdan skora katkı verdi. Sağ koridordaki bu çok katmanlı hücum, rakip savunmaların bir oyuncuya odaklanmasını imkânsızlaştırıyor.",
 "Dengenin sırrı roller arası mesafede: Singo ne kadar çıkarsa Torreira o kadar geride kalıyor; Sané ne kadar içe kat ederse Batrakov o kadar serbest kalıyor. Dörtlü arasındaki bu otomatik rotasyon, Galatasaray'ı ligin en üretken hücum takımlarından biri hâline getirdi."
],
facts: [ ["Zincir", "Singo → Sané → Batrakov → Deniz"], ["Toplam bonservis", "≈ €74M (Sané serbest)"], ["Takım golleri", "33 (14 maç)"] ],
sources: [
 ["Galatasaray.org – Singo", "https://www.galatasaray.org/p/90-wilfried-stephane-singo/3546"],
 ["Galatasaray.org – Batrakov", "https://www.galatasaray.org/p/83-aleksey-batrakov/3740"],
 ["Galatasaray.org – Deniz Gül", "https://www.galatasaray.org/p/21-deniz-gul/3757"]
]
},
{
id: "analiz-takim-oyunu", cat: "gundem", badge: "Analiz", badgeCls: "dark", renk: "cover-slate",
title: "Okan Buruk'un sistemi: Pres, sabır ve kolektif akıl",
dek: "14 maçta 35 puan, liderlik ve son 8 lig maçında yenilmezlik... Galatasaray'ın oyun planı nasıl işliyor? Baskıdan oyun kurulumuna, rotasyondan skor dağılımına takım oyunu analizi.",
date: "2026-12-12T11:00:00",
body: [
 "Galatasaray'ın 2026/27 sezonundaki liderliği tesadüf değil; arkasında net bir oyun kimliği var. Okan Buruk'un takımı, önde baskıyı Osimhen'in koşularıyla başlatıyor, kazandığı topları hızlı kanat geçişleriyle üçüncü bölgeye taşıyor. 14 maçta 11 galibiyet ve 35 puan bu planın karşılığı.",
 "Geriden oyun kurulumunda Abdülkerim Bardakcı liderliğindeki savunma hattı, Kaan Ayhan'ın sakin paslarıyla ilk pası temiz çıkarıyor; Torreira ve Sara ikinci bölgede topu dolaştırıp rakibin dengesini bozuyor. Batrakov'un serbest rolü, bu yapının kilit taşı.",
 "Skor dağılımı da sistemin kanıtı: Osimhen 9 golle önde ama takımın 33 golü farklı ayaklardan geliyor. Barış Alper'in çok yönlülüğü, Yunus Akgün'ün rotasyondaki katkısı ve Leão'nun dönüşü hücumun tek oyuncuya bağımlı olmadığını gösteriyor.",
 "Zayıf karne küçük: Trabzonspor deplasmanındaki 0-4'lük yenilgi, baskının kırıldığı günlerde takımın nasıl açıldığını ortaya koydu. Buna rağmen son 8 lig maçında yenilmezlik serisi ve derbi galibiyeti (Fenerbahçe 2-1), sistemin olgunluğunu kanıtlıyor. Zirvedeki 1 puanlık farkın korunması, bu kolektif oyunun sürdürülebilirliğine bağlı."
],
facts: [ ["Lig durumu", "1. sıra · 35 puan"], ["Son 8 lig maçı", "Yenilmezlik serisi"], ["Gol", "33 (14 maç)"], ["Derbi", "Fenerbahçe 2-1"] ],
sources: [
 ["Galatasaray.org – Okan Buruk", "https://www.galatasaray.org/haber/futbol/teknik-direktorumuz-okan-buruk-futbol-adina-uzuluyoruz/61590"]
]
}
];
