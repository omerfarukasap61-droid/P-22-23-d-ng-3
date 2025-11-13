// DOM Elementlerini Seçme
const questionContainerElement = document.getElementById('quiz-container');
const questionElement = document.getElementById('question-text');
const answerButtonsElement = document.getElementById('answer-buttons');
const nextButton = document.getElementById('next-btn');
const resultsContainerElement = document.getElementById('results-container');
const scoreElement = document.getElementById('score-text');
const restartButton = document.getElementById('restart-btn');

// Soruları ve Cevapları Tanımlama (Çocuk Sağlığı 3. Döngü Testi 2022-2023)
const questions = [
  {
    "qNumber": "1",
    "question": "Febril Konvulzyonla ile ilişkili aşağıdaki ifadelerden hangisi doğrudur?",
    "options": [
      "Febril nöbetler, Temporal lop epilepsi (mezial temporal skleroza bağlı) epilepsi ile ilişkilidir",
      "Uzamış febril nöbetlere sahip çocukların, rolandik epilepsi gelişimi açısından dikkatli olunmalıdır",
      "Ateşli haldeki nöbet, jeneralize nöbet şeklindedir",
      "Nöbet sırasında, menenjitin varlığı, hastanın febril konvulziyon tanısını dışlamaz",
      "İki yaşından küçük çocukların febril konvulzyon geçirmişi, febril nöbet tekrarı açısından risk faktörüdür"
    ],
    "correctAnswer": "Febril nöbetler, Temporal lop epilepsi (mezial temporal skleroza bağlı) epilepsi ile ilişkilidir"
  },
  {
    "qNumber": "2",
    "question": "Çok sayıda febril status nedeni ile yoğun bakıma yatırılan 2 yaşındaki kız çocuğunda ...... sendromu düşünülmelidir.\nBoşluğu aşağıdaki sendromlardan hangisi gelmelidir?",
    "options": [
      "Dravet Sendromu",
      "Otahara sendromu",
      "Absans Sendromu",
      "Landau Kleffner syndrome",
      "Lennox-Gastaut sendromu"
    ],
    "correctAnswer": "Dravet Sendromu"
  },
  {
    "qNumber": "3",
    "question": "Çocukluk çağı zehirlenmeleri ile ilgili aşağıdaki zehirlenme-antidot eşleştirmelerinden hangisi yanlıştır?",
    "options": [
      "salisilat-desmopressin",
      "organofosfat-atropin",
      "izoniazid-piridoksin",
      "metanol-fomepizol",
      "beta blokör-glukagon"
    ],
    "correctAnswer": "salisilat-desmopressin"
  },
  {
    "qNumber": "4",
    "question": "Metabolik asidozda ve kan gazında bikarbonat değeri 8 mmol/L olan 10 kg ağırlığındaki hastaya verilmesi gereken bikarbonat miktarı aşağıdakilerden hangisidir?",
    "options": [
      "24 mmol",
      "12 mg",
      "32 mmol",
      "10 mg",
      "20 mg"
    ],
    "correctAnswer": "24 mmol"
  },
  {
    "qNumber": "5",
    "question": "Sekiz yaşında erkek hasta bel ve kalça ağrısı yakınması ile başvuruyor. Çiğ sütten yapılmış peynir yeme öyküsü olan hastada en olası tanınız aşağıdakilerden hangisidir?",
    "options": [
      "Brusella artriti",
      "Oligoartiküler jüvenil idyopatik artrit",
      "Lyme artriti",
      "Kırım Kongo kanamalı ateşi hastalığı",
      "Sistemik jüvenil idyopatik artrit"
    ],
    "correctAnswer": "Brusella artriti"
  },
  {
    "qNumber": "6",
    "question": "Son altı aydır her 17 günde bir 5-6 gün süren ateş, tonsillerde beyazlık, ağızda aft yakınması olan hastada en olası tanınız aşağıdakilerden hangisidir?",
    "options": [
      "Perdiyodik ateş, aftöz stomatit, farenjit ve adenit (PFAPA) sendromu",
      "İmmün yetmezlik (B hücre tipi)",
      "İmmün yetmezlik (T hücre tipi)",
      "İmmün yetmezlik (B ve T hücre tipi)",
      "Ailesel Akdeniz Ateşi"
    ],
    "correctAnswer": "Perdiyodik ateş, aftöz stomatit, farenjit ve adenit (PFAPA) sendromu"
  },
  {
    "qNumber": "7",
    "question": "Aşağıdakilerden hangisinde alt ekstremitelerde ürtiker benzeri döküntü görülebilir?",
    "options": [
      "İmmünglobülin A vasküliti",
      "Soğuk ürtikeri",
      "Takayasu arteriti",
      "Behçet Hastalığı",
      "Kutanöz polianjiitis"
    ],
    "correctAnswer": "İmmünglobülin A vasküliti"
  },
  {
    "qNumber": "8",
    "question": "Aiağıdakilerden inatçı kuru öksürük yan etkisi olan antihipertansifi işaretleyiniz.",
    "options": [
      "Enalapril",
      "Amlodipin",
      "Nifedipin",
      "Sodyum niroprussid",
      "Esmolol"
    ],
    "correctAnswer": "Enalapril"
  },
  {
    "qNumber": "9",
    "question": "Aşağıdakilerden hipertansiyon gelişme riski olan durum/hastalığı işaretleyiniz.",
    "options": [
      "Prematürite",
      "Pnömoni",
      "Bronşiolit",
      "Brakial kateter uygulaması",
      "Addison Hastalığı"
    ],
    "correctAnswer": "Prematürite"
  },
  {
    "qNumber": "10",
    "question": "Aşağıdaki elektrolit bozukluklarından hangisine bağlı poliüri görülebilir?",
    "options": [
      "Hipokalemi",
      "Hipokalsemi",
      "Hiponatremi",
      "Hipokloremi",
      "Hipomagnezemi"
    ],
    "correctAnswer": "Hipokalemi"
  },
  {
    "qNumber": "11",
    "question": "Antenatal Bartter Sendromu'nda antenatal öyküde aşağıdakilerden hangisi tespit edilir?",
    "options": [
      "Polihidramniyoz",
      "Oligohidramniyoza bağlı akciğerde hipoplazi",
      "Böbreklerde hipoplazi",
      "Mesanede hipoplazi",
      "Karaciğerde küçülme"
    ],
    "correctAnswer": "Polihidramniyoz"
  },
  {
    "qNumber": "12",
    "question": "Aşağıdakilerden hangisi sistemik lupus eritematozusta görülebilen klinik bulgudur?",
    "options": [
      "Göğüs ağrısı",
      "Pastia çizgileri",
      "Erizipel benzeri eritem",
      "Akciğerde kistik lezyonlar",
      "Astım"
    ],
    "correctAnswer": "Göğüs ağrısı"
  },
  {
    "qNumber": "13",
    "question": "Yedi yaşında erkek hasta beş gündür olan bol miktarda sulu dışkılama yakınması ile başvurdu. Olası kan gazı bulgusu aşağıdakilerden hangisidir?",
    "options": [
      "pH. 7,31, bikarbonat: 12 mmol/L, pCO2: 35 mmHg",
      "pH. 7,29, bikarbonat: 10 mmol/L, pCO2: 65 mmHg",
      "pH. 7,51, bikarbonat: 29 mmol/L, pCO2: 34 mmHg",
      "pH. 7,60, bikarbonat: 44 mmol/L, pCO2: 25 mmHg",
      "pH. 7,42, bikarbonat: 32 mmol/L, pCO2: 75 mmHg"
    ],
    "correctAnswer": "pH. 7,31, bikarbonat: 12 mmol/L, pCO2: 35 mmHg"
  },
  {
    "qNumber": "14",
    "question": "Akut böbrek hasarı tanısı olan hastada hangi bulgu-tanı eşleştirmesi yanlıştır?",
    "options": [
      "1 hafta önce öksürük, burun akıntısı, baş ağrısı, boğazda yanma yakınmalarıyla amoksisilin/klavunat ve ibuprofen reçetelenmiş olan hastada akut poststreptokokkal glomerulonefrit",
      "Fizik incelemede eş zamanlı artrit olan hastada IgA vasküliti",
      "Ani komplet anüri olan hastada ürolitiyazise bağlı üretral obstrüksiyon",
      "3 gün önce kontrastlı akciğer tomografisi çekilmiş hastada akut tubuler nekroz",
      "Bol sarı sulu İshal, kusma, beslenememe yakınması olan bebekte dehidratasyon, prerenal azotemi"
    ],
    "correctAnswer": "1 hafta önce öksürük, burun akıntısı, baş ağrısı, boğazda yanma yakınmalarıyla amoksisilin/klavunat ve ibuprofen reçetelenmiş olan hastada akut poststreptokokkal glomerulonefrit"
  },
  {
    "qNumber": "15",
    "question": "Aşağıdakilerden hangisi ateşli bebeklerde üriner enfeksiyon riskinin arttığını gösteren durumlardan değildir?",
    "options": [
      "Sünnetli erkek bebek",
      "Ateşin > 39°C olması",
      "Kız bebeğin 1 yaşından küçük olması",
      "Fizik incelemede ateşi açıklayacak odak saptanmamış olması",
      "Erkek bebekte ateşin 24 saatten uzun sürmesi"
    ],
    "correctAnswer": "Sünnetli erkek bebek"
  },
  {
    "qNumber": "16",
    "question": "Aşağıdakilerden hangisi non-glomeruler hematüri nedenlerinden değildir?",
    "options": [
      "Immunglobulin A nefropatisi",
      "Willms tümörü",
      "Von Willebrand hastalığı",
      "Otozomal dominant polikistik böbrek hastalığı",
      "Nefrolitiyazis"
    ],
    "correctAnswer": "Immunglobulin A nefropatisi"
  },
  {
    "qNumber": "17",
    "question": "Akut karaciğer yetmezliği ile ilgili aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Beyin ödemi nedeni ile hasta hiponatremik tutulmalıdır.",
      "Hastada sıvı kısıtlaması yapılmalıdır.",
      "Hasta hipoglisemi ve hiperglisemiden korunmalıdır.",
      "Hasta hipofofatemiden korunmalıdır.",
      "Kanaması yoksa taze donmuş plazma verilmemelidir."
    ],
    "correctAnswer": "Beyin ödemi nedeni ile hasta hiponatremik tutulmalıdır."
  },
  {
    "qNumber": "18",
    "question": "Aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Hipokalsemi ve hiperkalemi kabızlık yapar.",
      "İlk 3 ayda anne sütü alanlarda ortalama günlük dışkılama sayısı 3 iken, 3 yaşından büyük çocuklarda bu sayı günde bire düşmektedir.",
      "İki aydan uzun süren kabızlığa kronik kabızlık denir.",
      "Çocuklarda kabızlığın en sık nedeni fonksiyonel kabızlıktır.",
      "Kabızlık ile gelen 5 yaşındaki bir çocukta ilk tercih edilen ilaç polietilen glikol olmalıdır."
    ],
    "correctAnswer": "Hipokalsemi ve hiperkalemi kabızlık yapar."
  },
  {
    "qNumber": "19",
    "question": "Aşağıdakilerden hangisi pretermler için hipokalsemiyi tanımlar?",
    "options": [
      "Serum total kalsiyum <7.0 mg/dl",
      "Serum total kalsiyum <8.0 mg/dl",
      "Serum total kalsiyum <8.5 mg/dl",
      "Serum total kalsiyum <7.0 nmol/l",
      "Serum total kalsiyum <8.0 nmol/l"
    ],
    "correctAnswer": "Serum total kalsiyum <7.0 mg/dl"
  },
  {
    "qNumber": "20",
    "question": "Aşağıdaki genlerden hangisinin mutasyonu \"herediter hiperkalsiürik hipofosfatemik rikets\"e neden olur?",
    "options": [
      "SLC34A3",
      "FGF23",
      "CYP21A2",
      "WNT4",
      "INSL3"
    ],
    "correctAnswer": "SLC34A3"
  },
  {
    "qNumber": "21",
    "question": "Aşağıdakilerden hangisi diyabetik ketoasidoz tablosuna özgü klinik bulgularından birisidir?",
    "options": [
      "Dehidratasyon",
      "Hipertansiyon",
      "Enürezis nokturnal",
      "Nefeste akçaağaç şurubu kokusu",
      "Hipotermi"
    ],
    "correctAnswer": "Dehidratasyon"
  },
  {
    "qNumber": "22",
    "question": "Yüksek ateş yakınması ile polikliniğe getirilen 7 yaşındaki bir erkek çocuğun fizik muayenesinde; genel durum iyi, ateş 38°C, kan basıncı normal, beden kitle indeksinin persentili 92, bilateral tonsiller hiperemik, bilateral testis volümü 6ml, pubik ve aksiller kıllanma yok, diğer sistemlerde patolojik bulgu saptanmıyor. Bu çocuk için aşağıdakilerden hangisi doğrudur?",
    "options": [
      "Kemik yaşı tayini yapılmalıdır",
      "Ateşi olan bir çocuğun testis volümü ölçülmemelidir",
      "Oral glukoz tolerans testi yapılmalıdır",
      "ACTH uyarı testi yapılmalıdır",
      "Tonsillektomi ve sünnet edilmelidir"
    ],
    "correctAnswer": "Kemik yaşı tayini yapılmalıdır"
  },
  {
    "qNumber": "23",
    "question": "Aşağıda otoinflamatuvar hastalıklar ile bu hastalıklarda görülebilecek döküntüler eşleştirilmiştir. Doğruyu işaretleyiniz.\nI. Ailesel Akdeniz Ateşi - erizipel benzeri döküntü\nII. Periyodik ateş aftöz stomatit farenjit adenit (PFAPA) sendromu - Koplik lekesi\nIII. Sistemik jüvenil idyopatik artrit - livedo retikülaris\nIV. Oligoartiküler jüvenil idyopatik artrit - somon rengi döküntü",
    "options": [
      "Yalnız I",
      "Yalnız I ve III",
      "Yalnız I ve IV",
      "Yalnız I ve II",
      "I, II, III ve IV"
    ],
    "correctAnswer": "Yalnız I"
  },
  {
    "qNumber": "24",
    "question": "Aşağıdakilerden hangisinde ödemin sebebi hipervolemi değildir?",
    "options": [
      "Minimal değişim hastalığı",
      "Akut poststreptokokkal glomerulonefrit",
      "Akut tubuler nekroz",
      "Bud-chiari hastalığı",
      "Sağ kalp yetmezliği"
    ],
    "correctAnswer": "Minimal değişim hastalığı"
  },
  {
    "qNumber": "25",
    "question": "Aşağıdakilerden hangisi hızlı etkili insülin analoğudur?",
    "options": [
      "İnsulin glulisin",
      "İnsülin detemir",
      "İnsülin glarjin",
      "Kristalize insülin",
      "İnsülin lente"
    ],
    "correctAnswer": "İnsulin glulisin"
  },
  {
    "qNumber": "26",
    "question": "Hızlı nefes alma, halsizlik ve kusma yakınması ile getirilen 7 yaşındaki bir erkek çocuğun muayenesinde genel durumu orta, bilinç açık, orta derecede dehidratasyonu mevcut. Laboratuvarında serum glukoz 450 mg/dl, sodyum 133 mEq/L, klorür 101 mEq/L potasyum 4.4 mEq/L, kan gazında pH 7.14, HCO3 12 mmol/l, idrarda keton 3+ ve glukozüri saptanıyor. Bu hasta için aşağıdakilerden hangisi doğrudur?",
    "options": [
      "Anyon açığı 20'dir",
      "Ağır diyabetik ketoasidoz tablosundadır",
      "Efektif osmolalitesi 350 mosm/kg H2O",
      "Hiperosmolalitesi nedeniyle insülin tedavisi verilmemelidir",
      "Hiperglisemi ve ketozis tablosundadır"
    ],
    "correctAnswer": "Anyon açığı 20'dir"
  },
  {
    "qNumber": "27",
    "question": "Aşağıdaki hastalıklardan hangisi gecikmiş ergenliğe neden olmaz?",
    "options": [
      "McCune Albright sendromu",
      "Kallman sendromu",
      "Turner sendromu",
      "Çölyak hastalığı",
      "Anoreksi nervoza"
    ],
    "correctAnswer": "McCune Albright sendromu"
  },
  {
    "qNumber": "28",
    "question": "Aşağıdakilerden hangisi tekrarlayan akciğer enfeksiyonu nedenleri arasında yer almaz?",
    "options": [
      "Sol persistan vena cava superior",
      "Kistik Fibrozis",
      "Aspirasyon sendromu",
      "Pulmoner Sekestrasyon",
      "Kistik adenomatoid malformasyon"
    ],
    "correctAnswer": "Sol persistan vena cava superior"
  },
  {
    "qNumber": "29",
    "question": "Aşağıdakilerden hangisi boğmaca hastalığına neden olan toksinlerden biri değildir?",
    "options": [
      "Eksfolyatif toksin",
      "Pertussis toksini",
      "Filamantöz hemaglutinin",
      "Adenilat siklaz",
      "Pertaktin"
    ],
    "correctAnswer": "Eksfolyatif toksin"
  },
  {
    "qNumber": "30",
    "question": "Meningokok hastalığında temaslı profilaksisinde çocuk hastalara aşağıdaki antibiyotiklerden hangisi önerilir?",
    "options": [
      "Rifampisin",
      "Meropenem",
      "Ciprofloksasin",
      "Trimetoprim sulfametoksazol",
      "Amoksisilin klavulonik asit"
    ],
    "correctAnswer": "Rifampisin"
  },
  {
    "qNumber": "31",
    "question": "Akut odağı olmayan hastaların değerlendirilmesi ile İlgili aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Her hastadan ateş odağı saptamak için idrar örneği alınmalıdır.",
      "Ateşi > 39°C, > 3 ay, beyaz küre >20000 mm3 olan hastaya arka ön akciğer grafisi çekilmelidir.",
      "<1 ay olan her bebek hastaneye yatırılarak tetkik tedavi edilmelidir.",
      "Toksik olan her bebek hastaneye yatırılarak tedavi edilmelidir.",
      "1-3 aylık bebekler risk kriterleri belirlenerek takip tedavi edilmelidir."
    ],
    "correctAnswer": "Her hastadan ateş odağı saptamak için idrar örneği alınmalıdır."
  },
  {
    "qNumber": "32",
    "question": "Aşağıdaki bilgilerden hangisi yanlıştır?",
    "options": [
      "Kızamık hastalığı damlacık yolu ile bulaşır.",
      "Kızamıktaki enanteme Koplik lekesi denilmektedir",
      "Kızamık virüsü Paramyxoviridea ailesinden bir RNA virüsüdür",
      "Kızamık enfeksiyonunun bulaştırıcılık süresi döküntü öncesi ve sonrası 4 gündür.",
      "Kızamık enfeksiyonunun inkübasyon süresi 8-12 gündür."
    ],
    "correctAnswer": "Kızamık hastalığı damlacık yolu ile bulaşır."
  },
  {
    "qNumber": "33",
    "question": "Akut gastroenteritle gelen hastayla ile ilgili aşağıdakilerden hangisi doğrudur?",
    "options": [
      "Kusma duruma eşlik ediyorsa duruma göre ondansetron verilebilinir.",
      "Hafif dehidratasyonu olan hastadan elektrolit, HCO3, üre ve kreatinin bakılmalıdır.",
      "Her hastadan gayta kültürü gönderilmelidir.",
      "İshali olan hastanın oral alımı durdurulmalıdır.",
      "İshal sıklığı çok fazla ise antimotilitik ilaç kullanılabilinir."
    ],
    "correctAnswer": "Kusma duruma eşlik ediyorsa duruma göre ondansetron verilebilinir."
  },
  {
    "qNumber": "34",
    "question": "6 yaşında kız hasta bir ay önce akut immun trombositopeni tanısı almış. Acile vücudunda yaygın peteşiel döküntüleri olması nedeni ile başvurdu. bakılan tam kan sayımında HB 12 mg/dl beyaz küre 7500/mm3, trombosit sayısı 9000/mm3 olarak ölçüldü. Kan grubu 0 rh negatif olduğu görüldü. Bu hastanın tedavisi için verilen bilgilerden hangisi doğrudur?",
    "options": [
      "Hastaya intravenöz immun globulin veririm",
      "Hastanın trombositi kendiliğinden yükselir tedavi vermem.",
      "Hastaya trombosit süspansiyonu veririm.",
      "Hastaya splenektomi öneririm.",
      "Hastaya anti D (Whin ro) veririm."
    ],
    "correctAnswer": "Hastaya intravenöz immun globulin veririm"
  },
  {
    "qNumber": "35",
    "question": "Hiperlökositoz tanısı ile acile gelen hasta için aşağıda verilen bilgilerden hangisi en doğru cevap olabilir?",
    "options": [
      "Hastanın elektrolitlerine ve böbrek fonksiyon testlerine hızlıca bakılmalıdır.",
      "Hastanın klinik bulgusu yoksa eve gönderilebilr.",
      "Hastadan tam kan sayımı dışında tetkik istenmesine gerek yoktur",
      "Hastanın solunum sıkıntısı varsa akciğer enfeksiyonu ilk tanı olarak düşünülebilir",
      "Ateş eşlik ediyorsa viral enfeksiyon olabilir."
    ],
    "correctAnswer": "Hastanın elektrolitlerine ve böbrek fonksiyon testlerine hızlıca bakılmalıdır."
  },
  {
    "qNumber": "36",
    "question": "Konjenital trombofili taramasında aşağıda verilen tetkiklerden hangisi istenmez?",
    "options": [
      "Kolesterol",
      "Homosistein",
      "MTHFR",
      "Protein C",
      "Protein S"
    ],
    "correctAnswer": "Kolesterol"
  },
  {
    "qNumber": "37",
    "question": "Ürtiker tipi ve tanı yöntemleri ile ilgili eşleştirmelerin hangisi yanlıştır?",
    "options": [
      "Kolinerjik ürtiker - Atropin uyarı testi",
      "Soğuk ürtikeri - Buz küpü testi",
      "Dermatografizm - dil basacağı ile derinin çizilmesi",
      "Ürtikeryal vaskülit - Anti Nükleer Antikor düzey tayini",
      "Kronik idiopatik ürtiker - otolog serum deri testi"
    ],
    "correctAnswer": "Kolinerjik ürtiker - Atropin uyarı testi"
  },
  {
    "qNumber": "38",
    "question": "Aşağıdakilerden hangisi endotrakeal yolla uygulanamaz?",
    "options": [
      "Sodyum bikarbonat",
      "Adrenalin",
      "Lidokain",
      "Atropin",
      "Nalokson"
    ],
    "correctAnswer": "Sodyum bikarbonat"
  },
  {
    "qNumber": "39",
    "question": "1 yaşında ekek hasta kansızlık şikayeti ile getirliyor. sadece anne sütü ile beslenen hastanın fizik muayenesinde solukluk ve apatisi de mevcut. Laboratuvar testlerinde; Hb:7.5 g/dl, trombosit: 170.000/mm3, lökosit. 7.500/mm3, retikülosit:% 1, MCV:98 fl, RDW: %16hastada en muhtemel tanınız nedir?",
    "options": [
      "vitamin B12 eksikliği",
      "konjenital saf eritrositer anemi",
      "demir eksikliği anemisi",
      "sideroblastik anemi",
      "beta talasemi major"
    ],
    "correctAnswer": "vitamin B12 eksikliği"
  },
  {
    "qNumber": "40",
    "question": "Tekrarlayan burun kanamaları şikayeti olan 7 yaşında erkek hasta vücudunda morarmalar ile getiriliyor. Öyküsünde ailenin tek çocuğu ve ailesinde kanama öyküsü yok. Fizik muayene de hastanın vücudunda yer yer en büyüğü 4x4 cm çağında 10-12 adet ekimozu var. Aşağıdaki hastalıklardan hangisini düşünmezsiniz?",
    "options": [
      "FVIII eksikliği",
      "FVII eksikliği",
      "Kronik ITP",
      "FX eksikliği",
      "FV eksikliği"
    ],
    "correctAnswer": "FVIII eksikliği"
  },
  {
    "qNumber": "41",
    "question": "Aşağıdakilerden hangisi demir eksikliği anemisi (DEA) için yanlıştır?",
    "options": [
      "Retikülositoz",
      "II.evre DEA'de hemoglobin normaldir",
      "MCV/Eritrosit (meisner indeksi)> 13",
      "hastalarda splenomegali tepit edilebilir",
      "DEA'li çocuklarda katılma nöbeti görülebilir"
    ],
    "correctAnswer": "Retikülositoz"
  },
  {
    "qNumber": "42",
    "question": "Nutrisyonel Vitamnin B12 eksikliğinde aşağıdaki tetkiklerden hangisini istemezsiniz?",
    "options": [
      "Gaitada gizli kan",
      "tam idrar tetkiki",
      "serum homosistein seviyesi",
      "İdrarda metil malonik asit",
      "Kan gazı"
    ],
    "correctAnswer": "Gaitada gizli kan"
  },
  {
    "qNumber": "43",
    "question": "2 yaşında erkek hasta travma sonrası ilk defa sağ dizinde şişlik ve ağrı şikayeti ile getiriliyor. Öyküsünde daha önceleri de travmaya bağlı cildinde morarmaları mevcut. Dayısında kanama şikayeti olan hastanın fizik muayenesinde sağ dizinde şişlik, kızarıklık, hareket kısıtlılığı ve lokal ısı artışı mevcut. Hastada en muhtemel tanıya yönelik aşağıdakilerden hangisini istemezsiniz?",
    "options": [
      "Kanama zamanı tayini",
      "aPTT",
      "PTT",
      "Diz ultrasonografisi",
      "aile ağacı çıkarılması"
    ],
    "correctAnswer": "Kanama zamanı tayini"
  },
  {
    "qNumber": "44",
    "question": "Konjenital adrenal hiperplazi nedenlerinden 21-OHlaz eksikliği için verilen bilgilerden hangisi yanlıştır?",
    "options": [
      "Hipertansiyon izlenir.",
      "Kız çocuklarında ambigus genitalya nedenlerindendir.",
      "Sıklıkla tuz kaybı ile seyreder.",
      "Tuz kaybettiren formda hiponatremi ve hiperpotasemi izlenir.",
      "Tarama testi ile erken tanı konulabilir."
    ],
    "correctAnswer": "Hipertansiyon izlenir."
  },
  {
    "qNumber": "45",
    "question": "Aşağıdakilerden hangisi hipertiroidi bulgularından değildir?",
    "options": [
      "Kuru cilt",
      "Hipertansiyon",
      "Taşikardi",
      "Canlı bakış",
      "Tremor"
    ],
    "correctAnswer": "Kuru cilt"
  },
  {
    "qNumber": "46",
    "question": "Aşağıdakilerden hangisi hipokalsemi bulgularından değildir?",
    "options": [
      "EKG'de kısa QT",
      "Kardiyak kontraktilite bozukluğu",
      "Tetani",
      "Konvülsiyon",
      "Chvostek bulgusu"
    ],
    "correctAnswer": "EKG'de kısa QT"
  },
  {
    "qNumber": "47",
    "question": "Aşağıdaki boy kısalığı etiyolojilerinden hangisinde kemik yaşı takvim yaşına eşittir?",
    "options": [
      "Ailesel boy kısalığı",
      "Konstitusyonel büyüme ve ergenlik gecikmesi",
      "Konjenital hipotiroidi",
      "Büyüme hormonu eksikliği",
      "Puberte prekoks"
    ],
    "correctAnswer": "Ailesel boy kısalığı"
  },
  {
    "qNumber": "48",
    "question": "Komplet atriyoventriküler septal defektler ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "Sekundum atriyal septal defekt, atriyoventriküler septal defektin bir komponentidir",
      "Mitral kleft ve hastalarda genellikle mitral yetmezlik bulunur",
      "Downsendromlu hastalarda bulunduğunda pulmoner hipertansiyon gelişimi hızlı olur",
      "Tek atriyoventrikülerorifis bulunur",
      "Down sendromlu hastalarda sık görülür"
    ],
    "correctAnswer": "Sekundum atriyal septal defekt, atriyoventriküler septal defektin bir komponentidir"
  },
  {
    "qNumber": "49",
    "question": "Aşağıdakilerden hangisi Fallot tetralojisi bileşenlerinden biri değildir?",
    "options": [
      "Sekundum atriyal septal defekt",
      "Sağ Ventrikül hipertrofisi",
      "Pulmoner (infundibuler) darlık",
      "Subaortik perimembranöz ventriküler septal defekt",
      "Aortun dekstrapozisyonu"
    ],
    "correctAnswer": "Sekundum atriyal septal defekt"
  },
  {
    "qNumber": "50",
    "question": "1. Akut romatizmal ateş (ARA) ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "Başka bir nedene bağlanamayan Sydenham koreasınd benzatin penisilin (penadür) proflaksisi verilmesine gerek yoktur",
      "Sydenham koreası kızlarda daha sık görülür",
      "Kapak tutulumu majör bulgu olarak alınırsa, EKG de PR mesafesindeki uzama minör kriter olarak alınmaz",
      "Aile hikayesi olması hastalığa yatkınlık oluşturur",
      "Son güncelleme ile ülkemiz için başka bir nedene bağlanamayan aseptik monoartirit majör bulgu olarak alınır"
    ],
    "correctAnswer": "Başka bir nedene bağlanamayan Sydenham koreasınd benzatin penisilin (penadür) proflaksisi verilmesine gerek yoktur"
  },
  {
    "qNumber": "51",
    "question": "1. Çocuklarda supraventriküler taşikardiler ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "Taşikardiyi sonlandırmak amacıyla ilk tercih edilecek İlaç lidokaindir",
      "Çocuklarda en sık görülen taşikardilerdir",
      "Wolff-Parkinson-White sendromunun en sık eşlik ettiği doğumsal kalp hastalığı triküspit kapağın Ebstein anomalisi dir",
      "Wolff-Parkinson-White sendromunda düşük de olsa ani ölüm riski vardır",
      "Wolff-Parkinson-White sendromunda nihai tedavi olarak ablasyon yapılır"
    ],
    "correctAnswer": "Taşikardiyi sonlandırmak amacıyla ilk tercih edilecek İlaç lidokaindir"
  },
  {
    "qNumber": "52",
    "question": "Hangisinin nedensel bir durumdan dolayı allerjik rinite eşlik etmesi beklenmez?",
    "options": [
      "İlaç allerjisi",
      "Bronşial astım",
      "Atopik dermatit",
      "Seröz otitis media",
      "Besin allerjisi"
    ],
    "correctAnswer": "İlaç allerjisi"
  },
  {
    "qNumber": "53",
    "question": "İntrauterin büyüme kısıtlılığı olan bebeklerde, hipogliseminin patogenezinde hangisi yer almaz?",
    "options": [
      "Azalmış insülin seviyesi",
      "Azalmış kortizol seviyesi",
      "Glikojen depolarının yetersiz olması",
      "Yağ depolarının yetersiz olması",
      "Glukagona yanıtsızlık"
    ],
    "correctAnswer": "Azalmış insülin seviyesi"
  },
  {
    "qNumber": "54",
    "question": "1. Atriyal septal defektler (ASD) ile ilgili aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "En sık primum tip ASD görülür",
      "Eşlik eden patoloji yoksa akım yönü soldan sağa doğrudur+",
      "Kalbin sağ boşlukları büyüyebilir",
      "İkinci kalp sesinde sabit çiftleşme duyulabilir ASD",
      "Pulmoner odakta sistolikejeksiyon üfürümü duyulabilir+"
    ],
    "correctAnswer": "En sık primum tip ASD görülür"
  },
  {
    "qNumber": "55",
    "question": "Aşağıdakilerden hangisinin, Dekompanse Hipovolemik Şokta olan hastada görülmesi beklenmez 2",
    "options": [
      "Hipertansiyon",
      "Taşikardi",
      "Takipne",
      "Anüri",
      "Kapiller dolum zamanının uzaması"
    ],
    "correctAnswer": "Hipertansiyon"
  },
  {
    "qNumber": "56",
    "question": "Doğum travmasına bağlı mortalitesi en yüksek olan patoloji aşağıdakilerden hangisidir?",
    "options": [
      "Subgaleal hematom",
      "Sefal hematom",
      "Kaput suksadeneum",
      "Ciddi ekimoz",
      "SCM kas hematomu"
    ],
    "correctAnswer": "Subgaleal hematom"
  },
  {
    "qNumber": "57",
    "question": "Yürüme kaybı yakınmasıyla gelen 7 yaş erkek hastada, aşağıdakilerden hangisi Guillain Barre sendromu tanısını desteklemez?",
    "options": [
      "Lomber bölgede ağrı sonrasında, iki saat içinde ortaya çıkan yürüme kaybı",
      "Yürüme kaybının iki tarafta simetrik olması ve derin tendon reflekslerinin alınamaması",
      "Güçsüzlüğün üst ekstremitelere doğru asendan karakter göstererek ilerlemesi",
      "EMG'de sinir ileti hızının yavaşlaması",
      "Beyin omurilik sıvısında albuminositolojik disosiasyonla uyumlu bulgular"
    ],
    "correctAnswer": "Lomber bölgede ağrı sonrasında, iki saat içinde ortaya çıkan yürüme kaybı"
  },
  {
    "qNumber": "58",
    "question": "Sarılıkla başvuran bir yenidoğanda hemolize bağlı patolojik sarılık düşünülmektedir. Aşağıdakilerden hangisi hemolizde görülen bulgulardan biri değildir?",
    "options": [
      "Wright boyası ile yapılan yaymada retikülositoz görülmesi",
      "Periferik yaymada normoblast görülmesi",
      "Direkt Coombs pozitifliği",
      "İlk 24 saat içinde başlayan sarılık",
      "Bilirubin düzeyinde saatte > 0,2 mg/dL artış"
    ],
    "correctAnswer": "Wright boyası ile yapılan yaymada retikülositoz görülmesi"
  },
  {
    "qNumber": "59",
    "question": "Hiponatremik dehidratasyon tedavisi için aşağıdakilerden hangisi doğru değildir?",
    "options": [
      "Hiponatremi hızlı düzeltilirse beyin ödemi gelişir",
      "Hiponatremiye bağlı konvülzyon durumunda % 3 NaCL 4-6 ml/kg iv uygulanır",
      "Hiponatremik dehidratasyonda serum Na<135 mEq/L olur",
      "Oral alamayan hiponatremik ağır dehidratasyonu olan hastada ilk tercih paranteral sıvı % 0.9 NaCl (Serum Fizyolojik) ya da Ringer Laktat olmalıdır",
      "Kronik hiponatremisi olan hastanın tedavisinde serum Na yükseltme hızı Na 10-12 mEq/gün den fazla olmamalıdır"
    ],
    "correctAnswer": "Hiponatremi hızlı düzeltilirse beyin ödemi gelişir"
  },
  {
    "qNumber": "60",
    "question": "Aşağıdaki durumların hangisinde transkütan bilirubin cihazı ile bilirubin ölçmek doğru olmaz?",
    "options": [
      "Fototerapi alan bebeklerde sarılığın düşüp düşmediğini belirlemede",
      "Bilirubin seviyesi <13 mg/dl olanlarda",
      "İlk 24 saatten sonra sarılığı gözlenen bebeklerde",
      "Bhutani eğrisine göre 75. persentilin altında bilirubin değeri olanlarda",
      "Açık tenli bebeklerde"
    ],
    "correctAnswer": "Fototerapi alan bebeklerde sarılığın düşüp düşmediğini belirlemede"
  },
  {
    "qNumber": "61",
    "question": "Diyabetik anne bebekleri (DAB) ile ilgili olarak aşağıda verilen bilgilerden hangisi yanlıştır?",
    "options": [
      "DAB'lerinde surfaktanın fosfatidil inositol komponentinin eksik olmasına sekonder respiratuvar distres sendromu gelişebilir.",
      "DAB'lerinde en sık görülen siyanotik konjenital kalp hastalığı büyük arter transpozisyonudur.",
      "DAB'lerinde nöral tüp defekti görülme olasılığı artmıştır.",
      "DAB'lerinde sol mikrokolon görülme riski artmıştır.",
      "DAB'leri makrozomik ve iri bebek olarak doğabilir."
    ],
    "correctAnswer": "DAB'lerinde surfaktanın fosfatidil inositol komponentinin eksik olmasına sekonder respiratuvar distres sendromu gelişebilir."
  },
  {
    "qNumber": "62",
    "question": "Nörolojik muayene bulgusu ve size düşündürdüğü patoloji eşleştirmelerinden hangisi doğrudur?",
    "options": [
      "Romberg pozitifliği - Serebellar sistemde problem",
      "Dismetri - 6. sinir paralizisi",
      "Babinski cevabının dorsal fleksiyon olması - 2. motor nöron tutulumu",
      "Stepaj yürüyüş - muskuler distrofi",
      "sol gözde direkt ışık refleksi (-), indirekt ışık refleksi (+) - sağ göz optik sinirde problem"
    ],
    "correctAnswer": "Romberg pozitifliği - Serebellar sistemde problem"
  },
  {
    "qNumber": "63",
    "question": "Aşağıdakilerden hangisi çocukluk çağında nöromuskuler hastalık belirteçlerinden birisi değildir?",
    "options": [
      "Klonus varlığı",
      "Gastrokinemius hipertrofisi",
      "Ördekvari yürüyüş",
      "Kolay yorulma",
      "Dilde fasikülasyon"
    ],
    "correctAnswer": "Klonus varlığı"
  },
  {
    "qNumber": "64",
    "question": "11 aylık erkek çocuk size destekli oturamadığı için getirildi. 35 haftalık doğum sonrası 20 gün kadar yoğun bakımda kaldığını öğrendiniz. Bir aylıkken başını dik tutabiliyormuş, 5-6 aylıkken (düzeltilmiş yaşı) destekli oturmaya başlamış. Bu sırada nöbet benzeri kasılmalarının olduğu ve bu aylardan sonra gelişim basamaklarında gerileme olduğunu öğrendiniz. Tekli kelimelerle konuşması yok. Soygeçmişte, birinci derece akrabalık öyküsü mevcut. Ablası serebral palsi nedeni ile fizik tedavi ile yürümeye başlamış. Çevreye ilgisiz. Zayıf bir ağlaması var. Mikrosefalik. Başını geriye doğru tutarak ve alt ekstremite tonusunda artışla kendini gösteren bir yatış postürü mevcut, Derin tendon refleksleri canlı, traksiyon tutuşta baş tutması yok. Bu hastada serebral/santral hipotoni ve serebral palsi için ortak olabilecek bulgular mevcut. Sizi serebral palsi tanısından uzaklaştırması gereken iki bulgu hangi seçenekte birlikte verilmiştir?",
    "options": [
      "5-6 aya kadar normal olan nöro-motor gelişim basamakları - Ablada serebral palsi öyküsü",
      "Prematür doğum öyküsü - Nöbetlerle başlayan bir ensefalopati dönemi sonrası motor gelişim geriliği olması",
      "Derin tendon reflekslerinin canlı olması - Mikrosefalik olması",
      "Zayıf ağlama ve çevreye ilgisiz oluşu - Alt ekstremitede tonus artışı",
      "Anne baba arasında akrabalık öyküsü - Traksiyona hipotonik yanıt"
    ],
    "correctAnswer": "5-6 aya kadar normal olan nöro-motor gelişim basamakları - Ablada serebral palsi öyküsü"
  },
  {
    "qNumber": "65",
    "question": "Bilinç kaybı ve nöbet ile getirilen 10 yaşındaki çocuğun muayenesinde, sağda Babinski pozitifliği ve DTR'lerinde artış bulunyor. Kranyal BT'sinde, sol hemisfer frontal bölgede kanama alanı saptanıyor. Bu hasta ile ilgili aşağıdakilerden hangisi uygun olmaz?",
    "options": [
      "Koagülopati ve hemoglobinopatiler önemli bir risk faktörüdür.",
      "Baş orta hatta ve 30 derece yüksekte tutulur.",
      "Destek tedavisi ABC ile başlar. Vital bulgular stabilize edilerek, normotermi, normovolemi, normogliseminin sağlanması gerekir.",
      "Oksijen saturasyonu %95'in üzerinde tutulmalıdır.",
      "Hasta hemorajik inme olarak değerlendirilir, etiyolojik neden açısından beyin MR, MR anjio ve MR venografi incelemeleri gereklidir."
    ],
    "correctAnswer": "Koagülopati ve hemoglobinopatiler önemli bir risk faktörüdür."
  },
  {
    "qNumber": "66",
    "question": "On dört aylık siyanoz ve çomak parmağı olan hastanın muayenesinde pulmoner odakta sistolikejeksiyon üfürümü alınmıştır. Spell atakları da tanımlayan hastada öncelikli tanınız hangisidir?",
    "options": [
      "Fallot tetralojisi",
      "Hipoplastik sol kalp sendromu",
      "Triküspit kapağın Ebsteinanomalisi",
      "Trunkusarteriyozus",
      "Büyük arter transpozisyonu"
    ],
    "correctAnswer": "Fallot tetralojisi"
  },
  {
    "qNumber": "66",
    "question": "On dört aylık siyanoz ve çomak parmağı olan hastanın muayenesinde pulmoner odakta sistolikejeksiyon üfürümü alınmıştır. Spell atakları da tanımlayan hastada öncelikli tanınız hangisidir?",
    "options": [
      "Fallot tetralojisi",
      "Hipoplastik sol kalp sendromu",
      "Triküspit kapağın Ebsteinanomalisi",
      "Trunkusarteriyozus",
      "Büyük arter transpozisyonu"
    ],
    "correctAnswer": "Fallot tetralojisi"
  },
  {
    "qNumber": "67",
    "question": "Aşağıda, nörofibromatozis tip 1 tanısı için, iki ya da daha fazlasının tanı koydurucu olduğu bulgular listelenmiştir. Bu tanımlamaya uymayan bulgu hangisidir?",
    "options": [
      "Kardiyak rabdomiyom",
      "Prepubertal dönemde 5 mm, pubertal dönemde 1.5 cm'den büyük en az 6 tane cafe au lait döküntüsü",
      "En az iki adet nörofibrom veya en az 1 adet pleksiform nörofibrom",
      "Gözde, en az iki adet iris hamartomu (Lish nodülü)",
      "Optik gliom"
    ],
    "correctAnswer": "Kardiyak rabdomiyom"
  },
  {
    "qNumber": "68",
    "question": "Aşağıdaki önerilerden hangisi anafilaksi tedavisi için yanlıştır?",
    "options": [
      "Bifazik reaksiyonları önlemek için antihistamin + kortikosteroid kombinasyonu kullanılmalıdır",
      "Ilk seçenek adrenalin olmalıdır",
      "Adrenalin, uyluk anterolateral kısmına, intramüsküler olarak uygulanmalıdır",
      "Adrenaline yanıt vermeyen yada yetersiz yanıt veren hastalarda beta-blokür kullanımı sorgulanmalıdır",
      "Hastalar, tedavi sonuçlanıncaya kadar yatırılarak izlenmelidir"
    ],
    "correctAnswer": "Bifazik reaksiyonları önlemek için antihistamin + kortikosteroid kombinasyonu kullanılmalıdır"
  },
  {
    "qNumber": "69",
    "question": "Aşağıdakilerden hangisi idame tedavi almakta olan 12 yaşındaki bir kız çocuğunda astım kontrolünün bozulduğunu gösterir?",
    "options": [
      "Haftada 1-2 defa geceleri uyandıran kuru öksürük atakları",
      "Haftada 1 defa sabahları tekrarlayan hışıltı",
      "Haftada 1 defa kısa etkili beta agonist ihtiyacı",
      "PEF değeri beklenenin %85'i",
      "FEV1 değeri beklenenin %80'i"
    ],
    "correctAnswer": "Haftada 1-2 defa geceleri uyandıran kuru öksürük atakları"
  },
  {
    "qNumber": "70",
    "question": "Hangisi hastanın çok ağır astım atağında olduğunu gösteren bir belirtidir?",
    "options": [
      "Sessiz göğüs",
      "Bilateral hışıltı (vizing)",
      "Egzersiz intoleransı",
      "Nöbet şeklinde kuru öksürük atakları",
      "Ekspiryum uzaması"
    ],
    "correctAnswer": "Sessiz göğüs"
  },
  {
    "qNumber": "71",
    "question": "3 gündür günde 6 kez bol sulu, mukussuz, kan içermeyen ishal ve 2 kez kusma yakınmasıyla gelen hastanın değerlendirilmesi ve tedavisiyle ilgili hangisi doğru değildir?",
    "options": [
      "Hastanın hafif dehiratasyonu bile olsa gaita tetkikleri mutlaka yapılmalı ve etkene yönelik tedavi verilmelidir.",
      "Hastanın muayenesinde ağır dehidratasyon bulguları yoksa ve oral alabilecek bir hastaysa hidrasyon için öncelikli tercih Oral Rehidratasyon Sıvısı olmalıdır",
      "Hastanın hipotansiyonu varsa, kapiller dolum zamanı 3 saniye üzerindeyse 20 ml/kg Serum Fizyolojik iv hızlı verilmelidir",
      "Hastanın idrar çıkışının 0.5 ml/kg/ saat altında olması ağır dehidratasyon lehinedir",
      "Hafif dehidratasyonu olan ama kusma yakınması devam eden hastaya antiemetik (ondansetron) verilebilir"
    ],
    "correctAnswer": "Hastanın hafif dehiratasyonu bile olsa gaita tetkikleri mutlaka yapılmalı ve etkene yönelik tedavi verilmelidir."
  },
  {
    "qNumber": "72",
    "question": "Primer immün yetmezliklerde, yetmezliğin türüne göre bazı mikroorganizmalarla enfeksiyonlar daha sık görülebilirken bazı mikroorganizmalarla da enfeksiyon beklenmez. Aşağıdaki \"primer immün yetmezlik - beklenen enfeksiyon ajanı\" eşleştirmelerinden hangisi yanlıştır?",
    "options": [
      "Fagositer sistem defekti - Enteroviral enfeksiyonlar",
      "Kombine immün yetmezlikler - Enteroviral enfeksiyonlar",
      "Antikor eksiklikleri - Enteroviral enfeksiyonlar",
      "Antikor eksiklikleri - Giardia lamblia",
      "Fagositer sistem defekti - Tüberküloz dışı mikobakteriler (BCG dahil)"
    ],
    "correctAnswer": "Fagositer sistem defekti - Enteroviral enfeksiyonlar"
  },
  {
    "qNumber": "73",
    "question": "Aşağıdakilerden hangisi Neonatal pnömoniye neden olan mikroorganizmalardan biri değildir?",
    "options": [
      "Sterptokokus piyogenes",
      "Escherichia coli",
      "Klamidya trahomatis",
      "Klebsiella pnömonia",
      "Sitomegalovirs"
    ],
    "correctAnswer": "Sterptokokus piyogenes"
  },
  {
    "qNumber": "74",
    "question": "30 haftalık bir yenidoğan bebeğe doğumda canlandırma uygulanmış ve kordon kanından bakılan kan gazlarında pH: 6.85, BE: -18 ölçülmüştür. Canlandırma sonrası yapılan muayenesinde Arteriyel Kan Basıncı ve Nabzının Normal olduğu, uyaranlara hafif ekstremite hareketleri ile cevap verdiği, hipotonisinin var olduğu ve yenidoğan reflekslerinin zayıf olarak alındığı belirlenmiştir. Postnatal 20. dakikasında klonik konvülsiyonu başlayan hastadan alınan laboratuvar analizlerinde Na: 116 mEq/L, K: 4.6 mEq/L, Glukoz 76 mg/dl, İdrar dansitesi 1025 olarak saptanan bu bebeğin tanı ve tedavisinde aşağıda verilen bilgilerden hangisi doğrudur?",
    "options": [
      "Hastada Evre-2 Hipoksik iskemik ensefalopati vardır",
      "En geç 6 saat içinde Hipotermi tedavisi başlanmalıdır",
      "Beyin kanaması gelişirse en sık subdural kanama şelinde olur",
      "Hastada adrenal yetmezlik düşünülüp Hidrokortizon verilmelidir",
      "Konvülsiyonu durdurmak için İV diazepam verilmelidir"
    ],
    "correctAnswer": "Hastada Evre-2 Hipoksik iskemik ensefalopati vardır"
  },
  {
    "qNumber": "75",
    "question": "Yenidoğan konvülsiiyonları için aşağıda verilen bilgilerden hangisi yanlıştır?",
    "options": [
      "Generalize tonik klonik konvülsiyon yenidoğanlarda nadiren görülen konvülsiyon tiplerinden biridir",
      "Hipoksik beyin hasarı olan ve beslenmeyen bir bebekte hıçkırık atakları subtle konvülsiyon olarak değerlendirilir",
      "Klasik antikonvülsif ilaçlar eksitatör nörotransmitter etkisini azalttığı için yenidoğanda beyin gelişimini olumsuz etkileyebilir",
      "Yenidoğan konvülsiyonlarının idame tedavisinde bütün dünyada en sık kullanılan ilaç fenobarbitaldir",
      "Konvülsiyon geçirmekte olan bir yenidoğan bebekte acilen ve sırası ile kan şekeri ve iyonize kalsiyum ölçülmelidir"
    ],
    "correctAnswer": "Generalize tonik klonik konvülsiyon yenidoğanlarda nadiren görülen konvülsiyon tiplerinden biridir"
  },
  {
    "qNumber": "76",
    "question": "Doğum anında solunumu olmayan ve kas tonusu zayıf olan 35 haftalık bir yenidoğan bebeğin Doğum odasındaki canlandırmasında, sıcaklığın korunması sonrasındaki başlangıç basamakları için aşağıda veren sıralamalardan hangisi doğrudur?",
    "options": [
      "Cildi ve saçlı deriyi kurulama, taktil uyaran verme, baş ve boyuna pozisyon verme, gerekli ise salgıları temizleme",
      "Gerekli ise salgıları temizleme, baş ve boyuna pozisyon verme, cildi ve saçlı deriyi kurulama, taktil uyaran verme",
      "Taktil uyaran verme, baş ve boyuna pozisyon verme, gerekli ise salgıları temizleme, cildi ve saçlı deriyi kurulama",
      "Pozisyon verme, taktil uyaran verme, cildi ve saçlı deriyi kurulama, gerekli ise salgıları temizleme",
      "Taktil uyaran verme, cildi ve saçlı deriyi kurulama, gerekli ise salgıları temizleme, pozisyon verme"
    ],
    "correctAnswer": "Cildi ve saçlı deriyi kurulama, taktil uyaran verme, baş ve boyuna pozisyon verme, gerekli ise salgıları temizleme"
  },
  {
    "qNumber": "77",
    "question": "Yenidoğan fizik muayenesi için aşağıdan verilen bilgilerden hangisi yanlıştır?",
    "options": [
      "Obstruktif üropatisi olan bir fetüste doğum sonrası yaş akciğer hastalığı gelişir",
      "Gebeliğin 27. haftasında doğurtulan bir bebek aşrı preterm olarak kabul edilir",
      "Doğum ağırlığı 1250 gram olan bebek çok düşük doğum ağırlıklı olarak kabul edilir",
      "Kırmızı göz refleksi muayenesi retinoblastom ve katarakt tanısında önemlidir",
      "Doğumdan itibaren ağız köpürmesi olan hastada trakeoezofageal fistül düşünülmelidir"
    ],
    "correctAnswer": "Obstruktif üropatisi olan bir fetüste doğum sonrası yaş akciğer hastalığı gelişir"
  },
  {
    "qNumber": "78",
    "question": "6-12 aylık bebeklerin tamamlayıcı beslenmesinde aşağıdaki gıdalardan hangisi veya hangilerini tercih etmemeliyiz?\nI. Tuzlu, baharatlı yiyecekler\nII. Nitrit, nitratlı gıdalar\nIII. Bal\nIV. İnek sütü\nV. Yumurta sarısı",
    "options": [
      "I-II-III-IV",
      "I-II- IV",
      "I-II-III-IV-V",
      "III-IV-V",
      "I-II-III"
    ],
    "correctAnswer": "I-II-III-IV"
  },
  {
    "qNumber": "79",
    "question": "10 yaşında kız hasta boy kısalığı şikayeti ile başvuruyor. Hastanın tartı: 23 kg (3p) (-1,8 SDS), boy: 115 cm (<3p) (-3.5 SDS) saptanıyor. Fizik muayenesinde inspeksiyon ile değerlendirmesinde yele boyun, düşük saç çizgisi, ayrık meme başları saptanıyor. Kardiyak incelemesinde aort koarktasyonu tespit ediliyor. Hastadaki ön tanınız nedir?",
    "options": [
      "Turner Sendromu",
      "Hurler Sendromu",
      "Hipotiroidi",
      "Klippel Feil Sendromu",
      "Çölyak Hastalığı"
    ],
    "correctAnswer": "Turner Sendromu"
  },
  {
    "qNumber": "80",
    "question": "Aşı ile bağışıklamada aşağıdaki bilgilerden hangisi yanlıştır?",
    "options": [
      "Tüm aşılar 0-4 C'de saklanmalıdır.",
      "Genel kural olarak aşılar buzdolabında 1 ay, nakil kabında ise 1 günden fazla saklanamaz",
      "Canlı-inaktif veya inaktif -inaktif aşılar arasında bırakılması gereken bir süre yoktur.",
      "BCG, Tifo, KKK, Su Çiçeği, Rotavirüs, Oral Polio, Influenza canlı aşılardır.",
      "KKK, Suçiçeği ve İPV aşıları subkutan uygulanır."
    ],
    "correctAnswer": "Tüm aşılar 0-4 C'de saklanmalıdır."
  },
  {
    "qNumber": "81",
    "question": "Wilson hastalığında aşağıdakilerden hangisi beklenmez?",
    "options": [
      "D-penisilamin ile idrar bakırında azalma",
      "Karaciğerde bakır depolanması",
      "Kayser-Fleischer halkası",
      "Serum bakırında artış",
      "Serum seruloplazmin düzeyinde azalma"
    ],
    "correctAnswer": "D-penisilamin ile idrar bakırında azalma"
  },
  {
    "qNumber": "82",
    "question": "Kistik fibrozisli bir bebekte (infantta) aşağıdaki gastrointestinal bulgulardan hangisi beklenmez?",
    "options": [
      "Kolelitiyazis ve biliyer kolik",
      "Yenidoğan döneminde mekonyum ileusu",
      "Rektal prolapsus",
      "Anteanatal ultrasonografide fetal ekojenik bağırsaklar",
      "Rektal prolapsus"
    ],
    "correctAnswer": "Kolelitiyazis ve biliyer kolik"
  },
  {
    "qNumber": "83",
    "question": "2 yaş kız hasta, karında şişlik ve vücutta döküntü nedeni ile acil servise başvuruyor. Hasta ile ilgili aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Bu yaş grubunda en sık beklenen maliğn tümör karaciğer kanseridir, bu nedenle etyolojiye yönelik araştırma yapılmalıdır.",
      "(ÖKB) Bu yaş grubunda nöroblastom ve wilms tümörü sık görülür, hasta mutlaka bu açıdan tetkik edilmelidir.",
      "Vücuttaki döküntüler peteşi ise, hasta kemik iliğini tutan maliniteler açısından tetkik edilmelidir.",
      "Nöroblastom karında şişlik ve kemik iliği tutulumuna bağlı kanama ile başvurabilir.",
      "Hastanın mutlaka periferik yayma incelemesi yapılmalıdır."
    ],
    "correctAnswer": "Bu yaş grubunda en sık beklenen maliğn tümör karaciğer kanseridir, bu nedenle etyolojiye yönelik araştırma yapılmalıdır."
  },
  {
    "qNumber": "84",
    "question": "Hepatoslenomegaliye yaklaşımda aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "İmmüntrombositopenik purpurada hepatosplenomegali beklenen bir bulgudur.",
      "Aplastik anemilerde hepatosplenomegali beklenen bir bulgu değildir.",
      "Hepatosplenomegalisi olan hastalarda malinite ayırıcı tanıya girer",
      "Hemofagositik lenfohistiyozda splenomegali beklenir",
      "Brucella, salmonella gibi hastalıklarda hepatosplenomegali beklenir."
    ],
    "correctAnswer": "İmmüntrombositopenik purpurada hepatosplenomegali beklenen bir bulgudur."
  },
  {
    "qNumber": "85",
    "question": "Anemiye yaklaşımda aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Pansitopenik hastada MCV<80 fl ise hasta mutlaka aplastika nemi açısından tetkik edilmelidir.",
      "Pansitopenik hastada MCV>90 ise hasta B 12 eksikliği açısından tetkik edilmelidir.",
      "Miks anemiler normokromnormositer olabilir.",
      "Mikrositer anemilerde demir eksikliği anemisi ile talasemi taşıyıcılığı ayırıcı tanısı yapılmalıdır.",
      "Fankoni aplastik anemisi makrositer anemi ile giden bir sitopeni nedenidir."
    ],
    "correctAnswer": "Pansitopenik hastada MCV<80 fl ise hasta mutlaka aplastika nemi açısından tetkik edilmelidir."
  },
  {
    "qNumber": "86",
    "question": "Aşağıda ifade edilen çocukluk çağı nonepileptik olaylarla ilişkili cümlelerden hangisi yanlıştır?",
    "options": [
      "Çocukluk çağında haz fenomeninde, ailede senkop ve ölüm öyküsü varsa uzun QT düşünülmelidir.",
      "Non-epileptik nöbetlerde, tanı açısından altın standart, uyku monitorizasyonudur",
      "Hiperekspleksia-startle hastalığı, uykuda görülmez",
      "Jitternes, yenidoğan döneminde epilepsi ile karışan bir durumdur, genelde hafif hipoksi geçiren yenidoğanlarda görülebilen, uykuda olmayan, uyarı ile tetiklenen ayak ve ellerde titreme şeklinde görülebilen ve tutunca titremenin durduğu bir durumdur",
      "Senkop, çocukluk çağında, nöbet ile karışabilen önemli bir non-epileptik paroksismal olaydır"
    ],
    "correctAnswer": "Çocukluk çağında haz fenomeninde, ailede senkop ve ölüm öyküsü varsa uzun QT düşünülmelidir."
  },
  {
    "qNumber": "87",
    "question": "1. Çocukluk çağı epilepsileri ile ilişkili aşağıdaki cümlelerden hangisi doğrudur?",
    "options": [
      "Absans epilepsi, EEG de 3 Hz diken dalga deşarjı ile tanınabilen, çocukluk çağı epieptik sendromlarından biridir",
      "Rolandik epilepsi, genellikle 8-9 yaş döneminde döneminde düzelebilen, genellikle iyi huylu olarak bilinen bir epilepsi türüdür",
      "Gestaut epileptik sendromu, bir temporal lop epilepsisidir. Baş ağrısı, bulantı kusma semptomları oluşturabilir. Bu bulgularla nadiren migren ile karıştırılabilen bir çocukluk çağı epileptik sendromudur",
      "ESES (yavaş uykuda biyoelektrik status), süt çocukluğu dönemi ile ilişkili, yaş ile kendini sınırlayan bir sendromdur, ancak nöropsikiyatrik yetersizlik oluşturması, ancak tedaviye yanıtın çok iyi olması önemili bir avantajdır",
      "Dravet Sendromunda, sözel işitsel ağnozi gelişir."
    ],
    "correctAnswer": "Absans epilepsi, EEG de 3 Hz diken dalga deşarjı ile tanınabilen, çocukluk çağı epieptik sendromlarından biridir"
  },
  {
    "qNumber": "88",
    "question": "Aşağıdakilerden hangisi infantil döneminde görülen alt gastrointestinal kanama nedeni değildir?",
    "options": [
      "Nekrotizan enterokolit",
      "Invajinasyon",
      "Anal fissür",
      "Polipler",
      "Enfeksiyöz rektal kanama"
    ],
    "correctAnswer": "Nekrotizan enterokolit"
  },
  {
    "qNumber": "89",
    "question": "Üç haftalık erkek bebek, projektil safrasız kusma şikayeti ile çocuk acil servisine başvuruyor. Bakılan kan gazında metabolik alkolozu olan hastada öncelikli tanınız nedir?",
    "options": [
      "Konjenital hipertrofik pilor stenozu",
      "Anal atrezi",
      "Volvulus",
      "Nekrotizan enterokolit",
      "İdrar yolu enfeksiyonu"
    ],
    "correctAnswer": "Konjenital hipertrofik pilor stenozu"
  },
  {
    "qNumber": "90",
    "question": "Aşağıdakilerden hangisi çocuklarda görülen akut apandisit ile ilgili doğru değildir?",
    "options": [
      "Kesin tanısı ultrasonografi ile konulur.",
      "Akut karın nedeni ile hastaneye hastaların çocukların 1/3'ini oluşturur.",
      "Erkek çocuklarda daha sık görülür ve <6 yaş genetik yatkınlık vardır.",
      "Etiyolojisinde lenfoid hiperplazi, fekoloid, yutulmuş yabancı cisim ya da parazitlerin yol açtığı lümende obstrüksiyon vardır.",
      "Kliniğinde göbek çevresinde başlayıp, sağ alt kadrana ilerleyen ağrı, iştahsızlık, bulantı ve kusma olabilir."
    ],
    "correctAnswer": "Kesin tanısı ultrasonografi ile konulur."
  },
  {
    "qNumber": "91",
    "question": "Hangisi koroziv madde değildir?",
    "options": [
      "Sıvı sabun",
      "Çamaşır beyazlatıcı",
      "Tablet bulaşık deterjanı",
      "Kireç çözücü",
      "Lavabo açıcı"
    ],
    "correctAnswer": "Sıvı sabun"
  },
  {
    "qNumber": "92",
    "question": "Aspirasyonun en acil durumu hangisidir, tedavisi nasıl yapılmalıdır?",
    "options": [
      "Üst hava yolu tıkanıklığı, hemlik manvrası",
      "Trakeal yabancı cisim, hemlik manvrası",
      "Bronşial yabancı cisim, bronkoskopi",
      "Karinal yabancı cisim, bronkoskopi",
      "Hiçbirisi"
    ],
    "correctAnswer": "Üst hava yolu tıkanıklığı, hemlik manvrası"
  },
  {
    "qNumber": "93",
    "question": "Bir yaşında kız bebekte boyun orta hatta ele gelen 2x1cm'lik sert, mobil kitle mevcuttur. USG'de, tiroid sol lob süperior kesiminde, orta hatta 17x8mm boyutunda posteriorda akustik güçlenmesi bulunan anekoik kistik lezyon görülen hastada tanı ve tedaviniz nasıl olmalıdır?",
    "options": [
      "Tiroglossal kist, 2 yaşında cerrahi",
      "Brakial kleft artığı, 1 yaşında cerrahi",
      "Ektopik tiroid dokusu, izlem",
      "Tortikollis, boyun egzersizleri ile izlem",
      "Servikal nöroblastom, cerrahi eksizyon"
    ],
    "correctAnswer": "Tiroglossal kist, 2 yaşında cerrahi"
  },
  {
    "qNumber": "94",
    "question": "3 kez ateşli idrar yolu enfeksiyonu geçirme nedeni ile polikliniğe başvuran 10 aylık erkek bebeğin antenal hidronefrozu olduğu ancak doğum sonrası kontrole getirilmediği öğreniliyor. Fizik muayenede fimozis saptanmayan hastada bundan sonra yapılması gereken tetkik ve tedavi nasıl olmalıdır?",
    "options": [
      "Renal USG ve Voiding Sistoüretrografi istenir.",
      "Tekrar enfeksiyon geçirirse başvurması söylenir, ek tetkik istenmez.",
      "Profilaktik antibiyotik başlanır, ek tetkik istenmez.",
      "MAG3 sintigrafisi istenir.",
      "Sünnet yapılır."
    ],
    "correctAnswer": "Renal USG ve Voiding Sistoüretrografi istenir."
  },
  {
    "qNumber": "95",
    "question": "Aşağıdakilerden hangisi Overian/Adneksial Torsiyonu'nun ayırıcı tanısın da dikkate alınması gereken bir hastalık değildir?",
    "options": [
      "Testis Torsiyonu",
      "Apandisit",
      "Mezenterik Lenfadenit",
      "Yersinia Enterocolitica Gastroenteritis",
      "Kolesistit"
    ],
    "correctAnswer": "Testis Torsiyonu"
  },
  {
    "qNumber": "96",
    "question": "Enürezis etyolojisine yönelik hangisi yanlıştır?",
    "options": [
      "Çocukta enürezis riski, babasında enürezis varsa 4 kat annesinde enürezis varsa 2 kat artar.",
      "Enürezis nokturna genelde uykunun birinci yarısında gözlenir",
      "Sık sık, sıkışarak idrara çıkma, damlama tarzı idrar kaçırma mesane fizyolojisi sorunu olabilir",
      "Tuvalet eğitimi sırasında cezalandırıcı, aşırı titiz tutumlar enürezise yol açabilir",
      "Çocuk ihmal/istismarı sekonder enürezis tablosuna yol açabilir."
    ],
    "correctAnswer": "Çocukta enürezis riski, babasında enürezis varsa 4 kat annesinde enürezis varsa 2 kat artar."
  },
  {
    "qNumber": "97",
    "question": "Enürezis etyolojisine yönelik hangisi yanlıştır?",
    "options": [
      "EN genelde uykunun ikinci yarısında gözlenir",
      "Çocukta enürezis riski, babasında enürezis varsa 2 kat annesinde enürezis varsa 4 kat artar.",
      "Sık sık, sıkışarak idrara çıkma, damlama tarzı idrar kaçırma mesane fizyolojisi sorunu olabilir",
      "Tuvalet eğitimi sırasında cezalandırıcı, aşırı titiz tutumlar enürezise yol açabilir",
      "Çocuk ihmal/istismarı sekonder enürezis tablosuna yol açabilir."
    ],
    "correctAnswer": "EN genelde uykunun ikinci yarısında gözlenir"
  },
  {
    "qNumber": "98",
    "question": "Timus ile ilgili olarak aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Hava bronkogramı ya da yağ, kalsifikasyon içerebilir.",
      "Komşu organlarda basıya neden olmaz.",
      "Kostaların timusa basısı nedeni ile akciğer grafisinde dalga işareti izlenir",
      "Akciğer grafisinde kardiyotimik çentik işaretine neden olur.",
      "Akciğer grafisinde yelken işaretine neden olur."
    ],
    "correctAnswer": "Hava bronkogramı ya da yağ, kalsifikasyon içerebilir."
  },
  {
    "qNumber": "99",
    "question": "Aşağıdakilerden hangisi çocuk istismarında izlenen yüksek spesifisitesi olan kırıklardan değildir?",
    "options": [
      "Klavikula kırığı",
      "Posterior kosta kırığı",
      "Spinöz proses kırığı",
      "Sternum kırığı",
      "Skapula kırığı"
    ],
    "correctAnswer": "Klavikula kırığı"
  },
  {
    "qNumber": "100",
    "question": "Aşağıda ateşin süresine göre romatolojik hastalıklar eşleştirilmiştir. Doğruyu işaretleyiniz.\nI. Sistemik jüvenil idyopatik artrit - 2 hafta\nII. Tümör nekrozis faktörü reseptörü ilişkili periyodik sendrom (TRAPS) - 3-4 hafta\nIII. Ailesel Akdeniz Ateşi - 5-7 gün",
    "options": [
      "Yalnız I ve II",
      "I, II ve III",
      "Yalnız I",
      "Yalnız II",
      "Yalnız III"
    ],
    "correctAnswer": "Yalnız I ve II"
  }
];


// --- Test Mantığı ---
// (Bir öncekiyle aynı, değişiklik yok)

let currentQuestionIndex = 0;
let score = 0;
let shuffledQuestions = [];

// Testi başlatan fonksiyon
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    questionContainerElement.classList.remove('hide');
    resultsContainerElement.classList.add('hide');
    nextButton.classList.add('hide');
    
    // Soruları ve her sorunun seçeneğini karıştır
    shuffledQuestions = [...questions].sort(() => Math.random() - 0.5);
    shuffledQuestions.forEach(q => {
        // Seçenekleri karıştır
        q.options.sort(() => Math.random() - 0.5);
    });
    
    showQuestion(shuffledQuestions[currentQuestionIndex]);
}

// Soruyu ekrana getiren fonksiyon
function showQuestion(question) {
    resetState();
    
    // Soru numarasını, toplam soru sayısını ve soru metnini göster
    questionElement.innerHTML = `<strong>Soru ${currentQuestionIndex + 1} / ${questions.length} (Orijinal No: ${question.qNumber}):</strong><br>${question.question.replace(/\n/g, '<br>')}`;
    
    // Karıştırılmış seçenekler için buton oluştur
    question.options.forEach(optionText => {
        const button = document.createElement('button');
        button.innerText = optionText;
        button.classList.add('btn');
        button.addEventListener('click', () => selectAnswer(button, optionText, question.correctAnswer));
        answerButtonsElement.appendChild(button);
    });
}

// Bir önceki sorunun durumunu sıfırlayan fonksiyon
function resetState() {
    nextButton.classList.add('hide');
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

// Cevap seçildiğinde çalışan fonksiyon
function selectAnswer(selectedButton, selectedAnswer, correctAnswer) {
    // Tüm butonları devre dışı bırak
    Array.from(answerButtonsElement.children).forEach(button => {
        button.disabled = true;
        // Doğru cevabı yeşil yap
        if (button.innerText === correctAnswer) {
            button.classList.add('correct');
        }
    });

    // Seçilen cevap yanlışsa kırmızı yap
    if (selectedAnswer !== correctAnswer) {
        selectedButton.classList.add('incorrect');
    } else {
        // Doğruysa skoru artır
        score++;
    }

    // "Sonraki Soru" butonunu göster
    if (shuffledQuestions.length > currentQuestionIndex + 1) {
        nextButton.innerText = `Sonraki Soru (${currentQuestionIndex + 2} / ${questions.length})`;
        nextButton.classList.remove('hide');
    } else {
        // Test bittiyse sonuçları göster
        showResults();
    }
}

// Sonuçları gösteren fonksiyon
function showResults() {
    questionContainerElement.classList.add('hide');
    resultsContainerElement.classList.remove('hide');
    scoreElement.innerText = `${score} / ${questions.length}`;
}

// "Sonraki Soru" butonuna tıklandığında
nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    showQuestion(shuffledQuestions[currentQuestionIndex]);
});

// "Tekrar Başla" butonuna tıklandığında
restartButton.addEventListener('click', startQuiz);

// Testi Başlat
startQuiz();
