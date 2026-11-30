export type OfflineTranslation = { ar: string; en: string; es: string };

const rows = `bonjour|صباح الخير؛ مرحبًا|hello; good morning|hola; buenos días
quelqu'un|شخص ما|someone|alguien
bonsoir|مساء الخير|good evening|buenas noches
salut|مرحبًا؛ أهلًا|hi; bye|hola; adiós
bienvenue|مرحبًا بك|welcome|bienvenido
merci|شكرًا|thank you|gracias
pardon|عذرًا؛ آسف|sorry; excuse me|perdón
désolé|آسف|sorry|lo siento
excusez|اعذر؛ عذرًا|excuse|disculpe
s'il|من فضلك|please|por favor
plait|يعجب؛ يسر|please|agradar
au|إلى؛ في الـ|to; at; in the|a; en el
revoir|أراك لاحقًا|see again|volver a ver
bientôt|قريبًا|soon|pronto
demain|غدًا|tomorrow|mañana
hier|أمس|yesterday|ayer
aujourd|اليوم|today|hoy
matin|الصباح|morning|mañana
soir|المساء|evening|tarde
soirée|أمسية|evening|velada
nuit|الليل|night|noche
jour|يوم|day|día
journée|نهار؛ يوم|daytime; day|jornada
semaine|أسبوع|week|semana
mois|شهر|month|mes
année|سنة|year|año
heure|ساعة|hour|hora
heures|ساعات|hours|horas
minute|دقيقة|minute|minuto
minutes|دقائق|minutes|minutos
seconde|ثانية|second|segundo
secondes|ثوانٍ|seconds|segundos
midi|الظهر؛ منتصف النهار|noon|mediodía
minuit|منتصف الليل|midnight|medianoche
quart|ربع|quarter|cuarto
demie|النصف|half|media
aujourd'hui|اليوم|today|hoy
lundi|الاثنين|Monday|lunes
mardi|الثلاثاء|Tuesday|martes
mercredi|الأربعاء|Wednesday|miércoles
jeudi|الخميس|Thursday|jueves
vendredi|الجمعة|Friday|viernes
samedi|السبت|Saturday|sábado
dimanche|الأحد|Sunday|domingo
janvier|جانفي؛ يناير|January|enero
février|فيفري؛ فبراير|February|febrero
mars|مارس|March|marzo
avril|أفريل؛ أبريل|April|abril
mai|ماي؛ مايو|May|mayo
juin|جوان؛ يونيو|June|junio
juillet|جويلية؛ يوليو|July|julio
août|أوت؛ أغسطس|August|agosto
septembre|سبتمبر|September|septiembre
octobre|أكتوبر|October|octubre
novembre|نوفمبر|November|noviembre
décembre|ديسمبر|December|diciembre
printemps|الربيع|spring|primavera
été|الصيف|summer|verano
automne|الخريف|autumn|otoño
hiver|الشتاء|winter|invierno
soleil|الشمس|sun|sol
pluie|المطر|rain|lluvia
vent|الرياح|wind|viento
nuage|سحابة|cloud|nube
neige|الثلج|snow|nieve
temps|الطقس؛ الوقت|weather; time|tiempo
température|درجة الحرارة|temperature|temperatura
ensoleillé|مشمس|sunny|soleado
nuageux|غائم|cloudy|nublado
pluvieux|ممطر|rainy|lluvioso
chaud|حار|hot|caliente
froid|بارد|cold|frío
bon|جيد|good|bueno
bonne|جيدة|good|buena
bien|جيدًا|well|bien
mal|سيئًا|badly|mal
grand|كبير؛ طويل|big; tall|grande
petit|صغير|small|pequeño
beau|جميل|beautiful|bonito
belle|جميلة|beautiful|bonita
joli|جميل|pretty|bonito
nouveau|جديد|new|nuevo
nouvelle|جديدة|new|nueva
vieux|عجوز؛ قديم|old|viejo
jeune|شاب؛ صغير السن|young|joven
long|طويل|long|largo
longue|طويلة|long|larga
court|قصير|short|corto
courte|قصيرة|short|corta
haut|عالٍ|high|alto
bas|منخفض|low|bajo
large|عريض|wide|ancho
étroit|ضيق|narrow|estrecho
mince|نحيف|slim|delgado
gros|سمين؛ كبير|fat; large|gordo
fort|قوي|strong|fuerte
faible|ضعيف|weak|débil
rapide|سريع|fast|rápido
lent|بطيء|slow|lento
facile|سهل|easy|fácil
difficile|صعب|difficult|difícil
important|مهم|important|importante
intéressant|مثير للاهتمام|interesting|interesante
intelligent|ذكي|intelligent|inteligente
sympathique|لطيف|nice|simpático
gentil|طيب|kind|amable
calme|هادئ|calm|tranquilo
bruyant|صاخب|noisy|ruidoso
propre|نظيف|clean|limpio
sale|متسخ|dirty|sucio
lumineux|مضيء|bright|luminoso
spacieux|واسع|spacious|espacioso
cher|غالٍ؛ عزيز|expensive; dear|caro
gratuit|مجاني|free|gratis
seul|وحيد|alone|solo
heureux|سعيد|happy|feliz
triste|حزين|sad|triste
content|مسرور|pleased|contento
fatigué|متعب|tired|cansado
malade|مريض|ill|enfermo
peur|خوف|fear|miedo
joie|فرح|joy|alegría
colère|غضب|anger|ira
tristesse|حزن|sadness|tristeza
surprise|مفاجأة|surprise|sorpresa
fierté|فخر|pride|orgullo
futur|المستقبل|future|futuro
présent|الحاضر؛ حاضر|present|presente
passé|الماضي|past|pasado
premier|الأول|first|primero
prochain|القادم|next|próximo
dernier|الأخير|last|último
autre|آخر|other|otro
même|نفس؛ ذاته|same|mismo
chaque|كلّ|each|cada
quelques|بعض|some|algunos
beaucoup|كثيرًا|a lot|mucho
peu|قليلًا|little|poco
assez|بما يكفي|enough|bastante
trop|أكثر من اللازم|too much|demasiado
très|جدًا|very|muy
plus|أكثر|more|más
moins|أقل|less|menos
souvent|غالبًا|often|a menudo
parfois|أحيانًا|sometimes|a veces
toujours|دائمًا|always|siempre
jamais|أبدًا|never|nunca
vite|بسرعة|quickly|rápido
lentement|ببطء|slowly|lentamente
maintenant|الآن|now|ahora
après|بعد|after|después
avant|قبل|before|antes
pendant|أثناء|during|durante
depuis|منذ|since|desde
près|قريب|near|cerca
loin|بعيد|far|lejos
devant|أمام|in front of|delante de
derrière|خلف|behind|detrás de
entre|بين|between|entre
dans|في؛ داخل|in; inside|en; dentro de
sur|على|on|sobre
sous|تحت|under|debajo de
chez|عند|at someone's place|en casa de
avec|مع|with|con
sans|بدون|without|sin
pour|من أجل؛ لـ|for|para
par|بواسطة؛ عبر|by; through|por
contre|ضد|against|contra
vers|نحو|towards|hacia
autour|حول|around|alrededor
côté|جانب|side|lado
gauche|اليسار|left|izquierda
droite|اليمين؛ مستقيم|right; straight|derecha
nord|الشمال|north|norte
sud|الجنوب|south|sur
est|الشرق|east|este
ouest|الغرب|west|oeste
ici|هنا|here|aquí
là|هناك|there|allí
où|أين|where|dónde
quand|متى|when|cuándo
comment|كيف|how|cómo
pourquoi|لماذا|why|por qué
combien|كم|how much; how many|cuánto
quel|أيّ؛ ما|which; what|cuál
quelle|أيّة؛ ما|which; what|cuál
qui|من|who|quién
quoi|ماذا|what|qué
et|و|and|y
ou|أو|or|o
mais|لكن|but|pero
parce|لأن|because|porque
donc|إذًا|therefore|por lo tanto
si|إذا؛ نعم|if; yes|si
ne|لا (جزء من النفي)|not (part of negation)|no
pas|لا|not|no
rien|لا شيء|nothing|nada
personne|شخص؛ لا أحد|person; nobody|persona; nadie
tout|كل شيء؛ كل|everything; all|todo
toute|كلّ؛ كاملة|all; whole|toda
tous|الجميع؛ كلّ|everyone; all|todos
ce|هذا|this|este
cette|هذه|this|esta
ces|هؤلاء؛ هذه|these|estos
un|واحد؛ أداة نكرة|one; a|uno; un
une|واحدة؛ أداة نكرة|one; a|una
le|الـ (مذكر)|the (masculine)|el
la|الـ (مؤنث)|the (feminine)|la
les|الـ (جمع)|the (plural)|los; las
du|من الـ؛ بعض|of the; some|del; algo de
des|بعض؛ أداة جمع|some; plural article|unos; unas
de|من؛ لـ|of; from|de
à|إلى؛ في|to; at|a; en
en|في؛ إلى|in; into|en
aujourd'hui|اليوم|today|hoy
je|أنا|I|yo
tu|أنتَ|you (informal)|tú
il|هو|he; it|él
elle|هي|she|ella
nous|نحن|we|nosotros
vous|أنتم؛ حضرتك|you|vosotros; usted
ils|هم|they (masculine)|ellos
elles|هنّ|they (feminine)|ellas
me|ني؛ نفسي|me|me
moi|أنا|me|mí
toi|أنت|you|ti
lui|له؛ هو|him; to him|él; le
leur|لهم|their; to them|su; les
mon|لي؛ خاصتي|my|mi
ma|لي؛ خاصتي|my|mi
mes|لي؛ خاصتي (جمع)|my|mis
ton|لك|your|tu
ta|لك|your|tu
tes|لك (جمع)|your|tus
son|له؛ لها|his; her|su
sa|له؛ لها|his; her|su
ses|له؛ لها (جمع)|his; her|sus
ceux|أولئك|those|aquellos
cinq|خمسة|five|cinco
six|ستة|six|seis
sept|سبعة|seven|siete
huit|ثمانية|eight|ocho
neuf|تسعة|nine|nueve
dix|عشرة|ten|diez
douze|اثنا عشر|twelve|doce
vingt|عشرون|twenty|veinte
trente|ثلاثون|thirty|treinta
quarante|أربعون|forty|cuarenta
cinquante|خمسون|fifty|cincuenta
cent|مئة|one hundred|cien
zéro|صفر|zero|cero
deux|اثنان|two|dos
trois|ثلاثة|three|tres
quatre|أربعة|four|cuatro
onze|أحد عشر|eleven|once
famille|عائلة|family|familia
parents|الوالدان|parents|padres
père|أب|father|padre
mère|أم|mother|madre
frère|أخ|brother|hermano
sœur|أخت|sister|hermana
fils|ابن|son|hijo
fille|ابنة؛ فتاة|daughter; girl|hija; chica
enfant|طفل|child|niño
enfants|أطفال|children|niños
mari|زوج|husband|marido
femme|زوجة؛ امرأة|wife; woman|esposa; mujer
ami|صديق|friend|amigo
amie|صديقة|friend|amiga
amis|أصدقاء|friends|amigos
oncle|عم؛ خال|uncle|tío
tante|عمة؛ خالة|aunt|tía
cousin|ابن العم؛ قريب|cousin|primo
cousine|ابنة العم؛ قريبة|cousin|prima
neveu|ابن الأخ أو الأخت|nephew|sobrino
nièce|ابنة الأخ أو الأخت|niece|sobrina
grand|جدّ (اختصار حسب السياق)|grand|abuelo (según contexto)
bébé|رضيع|baby|bebé
personne|شخص|person|persona
homme|رجل|man|hombre
femme|امرأة|woman|mujer
monsieur|السيد|Mister|señor
madame|السيدة|Madam|señora
élève|تلميذ|pupil|alumno
étudiant|طالب|student|estudiante
professeur|أستاذ|teacher|profesor
directeur|مدير|director|director
collègue|زميل|colleague|colega
voisin|جار|neighbour|vecino
voisine|جارة|neighbour|vecina
médecin|طبيب|doctor|médico
dentiste|طبيب أسنان|dentist|dentista
infirmier|ممرض|nurse|enfermero
pharmacien|صيدلي|pharmacist|farmacéutico
vétérinaire|طبيب بيطري|veterinarian|veterinario
police|شرطة|police|policía
pompier|رجل إطفاء|firefighter|bombero
vendeur|بائع|seller|vendedor
serveur|نادل|waiter|camarero
facteur|ساعي البريد|mail carrier|cartero
mécanicien|ميكانيكي|mechanic|mecánico
électricien|كهربائي|electrician|electricista
agriculteur|مزارع|farmer|agricultor
coiffeur|حلاق|hairdresser|peluquero
acteur|ممثل|actor|actor
chanteur|مغنٍ|singer|cantante
joueur|لاعب|player|jugador
artiste|فنان|artist|artista
ami|صديق|friend|amigo
adresse|عنوان|address|dirección
nom|اسم|name|nombre
prénom|الاسم الشخصي|first name|nombre
âge|العمر|age|edad
ans|سنوات|years|años
pays|بلد|country|país
ville|مدينة|city|ciudad
village|قرية|village|pueblo
capitale|عاصمة|capital|capital
algérie|الجزائر|Algeria|Argelia
alger|الجزائر العاصمة|Algiers|Argel
oran|وهران|Oran|Orán
laghouat|الأغواط|Laghouat|Laghouat
france|فرنسا|France|Francia
paris|باريس|Paris|París
canada|كندا|Canada|Canadá
ottawa|أوتاوا|Ottawa|Ottawa
afrique|إفريقيا|Africa|África
arabe|عربي|Arabic|árabe
français|فرنسي؛ اللغة الفرنسية|French|francés
anglais|إنجليزي؛ اللغة الإنجليزية|English|inglés
espagnol|إسباني|Spanish|español
algérien|جزائري|Algerian|argelino
américain|أمريكي|American|estadounidense
canadien|كندي|Canadian|canadiense
étranger|أجنبي|foreign|extranjero
langue|لغة|language|idioma
dialecte|لهجة|dialect|dialecto
université|جامعة|university|universidad
école|مدرسة|school|escuela
lycée|ثانوية|high school|instituto
classe|قسم؛ صف|class|clase
cours|درس؛ حصة|lesson; class|clase
examen|امتحان|exam|examen
exercice|تمرين|exercise|ejercicio
question|سؤال|question|pregunta
réponse|إجابة|answer|respuesta
phrase|جملة|sentence|frase
mot|كلمة|word|palabra
mots|كلمات|words|palabras
verbe|فعل|verb|verbo
adjectif|صفة|adjective|adjetivo
féminin|مؤنث|feminine|femenino
masculin|مذكر|masculine|masculino
pluriel|جمع|plural|plural
singulier|مفرد|singular|singular
infinitif|المصدر|infinitive|infinitivo
vocabulaire|مفردات|vocabulary|vocabulario
prononciation|نطق|pronunciation|pronunciación
expression|تعبير|expression|expresión
explication|شرح|explanation|explicación
instruction|تعليمة|instruction|instrucción
consigne|تعليمة؛ توجيه|instruction|consigna
document|وثيقة|document|documento
fichier|ملف|file|archivo
texte|نص|text|texto
livre|كتاب|book|libro
cahier|كراس|notebook|cuaderno
stylo|قلم|pen|bolígrafo
crayon|قلم رصاص|pencil|lápiz
règle|مسطرة؛ قاعدة|ruler; rule|regla
craie|طبشور|chalk|tiza
tableau|سبورة؛ جدول|board; table|pizarra; tabla
feuille|ورقة|sheet|hoja
papier|ورق|paper|papel
ordinateur|حاسوب|computer|ordenador
écran|شاشة|screen|pantalla
clavier|لوحة مفاتيح|keyboard|teclado
souris|فأرة|mouse|ratón
imprimante|طابعة|printer|impresora
téléphone|هاتف|telephone|teléfono
portable|هاتف محمول|mobile phone|móvil
tablette|لوحة إلكترونية|tablet|tableta
application|تطبيق|application|aplicación
image|صورة|image|imagen
vidéo|فيديو|video|vídeo
web|الويب|web|web
message|رسالة|message|mensaje
courriel|بريد إلكتروني|email|correo electrónico
lien|رابط|link|enlace
site|موقع|website|sitio web
liste|قائمة|list|lista
bibliothèque|مكتبة|library|biblioteca
librairie|مكتبة لبيع الكتب|bookshop|librería
magasin|متجر|shop|tienda
marché|سوق|market|mercado
banque|بنك|bank|banco
poste|مكتب البريد|post office|oficina de correos
mairie|بلدية|town hall|ayuntamiento
pharmacie|صيدلية|pharmacy|farmacia
hôpital|مستشفى|hospital|hospital
laboratoire|مخبر|laboratory|laboratorio
gare|محطة|station|estación
aéroport|مطار|airport|aeropuerto
métro|مترو|metro|metro
bus|حافلة|bus|autobús
train|قطار|train|tren
tramway|ترامواي|tram|tranvía
avion|طائرة|airplane|avión
bateau|قارب؛ سفينة|boat|barco
voiture|سيارة|car|coche
vélo|دراجة|bicycle|bicicleta
moto|دراجة نارية|motorcycle|moto
taxi|سيارة أجرة|taxi|taxi
billet|تذكرة|ticket|billete
ticket|تذكرة|ticket|billete
passeport|جواز سفر|passport|pasaporte
valise|حقيبة سفر|suitcase|maleta
bagage|أمتعة|luggage|equipaje
voyage|رحلة|trip|viaje
voyager|يسافر|to travel|viajar
vacances|عطلة|holidays|vacaciones
départ|مغادرة|departure|salida
arrivée|وصول|arrival|llegada
embarquement|الصعود إلى الطائرة|boarding|embarque
quai|رصيف المحطة|platform|andén
direction|اتجاه|direction|dirección
chemin|طريق|path|camino
route|طريق|road|carretera
rue|شارع|street|calle
avenue|جادة|avenue|avenida
place|ساحة؛ مكان|square; place|plaza; lugar
parc|حديقة|park|parque
jardin|حديقة|garden|jardín
plage|شاطئ|beach|playa
mer|بحر|sea|mar
rivière|نهر|river|río
forêt|غابة|forest|bosque
montagne|جبل|mountain|montaña
désert|صحراء|desert|desierto
pont|جسر|bridge|puente
centre|مركز|centre|centro
centre-ville|وسط المدينة|town centre|centro de la ciudad
entrée|مدخل|entrance|entrada
sortie|مخرج|exit|salida
ascenseur|مصعد|elevator|ascensor
escalier|درج|stairs|escalera
guichet|شباك التذاكر|counter|taquilla
indication|إشارة؛ دلالة|indication|indicación
panneau|لافتة|sign|señal
feu|إشارة؛ نار|traffic light; fire|semáforo; fuego
piéton|راجل|pedestrian|peatón
passage|ممر|passage|paso
distance|مسافة|distance|distancia
logement|مسكن|accommodation|vivienda
maison|منزل|house|casa
appartement|شقة|apartment|apartamento
immeuble|عمارة|building|edificio
pièce|غرفة؛ قطعة|room; piece|habitación; pieza
chambre|غرفة نوم|bedroom|dormitorio
salon|غرفة الجلوس|living room|salón
cuisine|مطبخ|kitchen|cocina
salle|قاعة؛ غرفة|room|sala
salle de bains|حمام|bathroom|baño
toilettes|مرحاض|toilet|baño
couloir|ممر|corridor|pasillo
garage|مرآب|garage|garaje
balcon|شرفة|balcony|balcón
fenêtre|نافذة|window|ventana
porte|باب|door|puerta
mur|جدار|wall|pared
plafond|سقف داخلي|ceiling|techo
toit|سطح؛ سقف|roof|tejado
sol|أرضية|floor|suelo
lit|سرير|bed|cama
canapé|أريكة|sofa|sofá
fauteuil|كرسي بذراعين|armchair|sillón
chaise|كرسي|chair|silla
table|طاولة|table|mesa
bureau|مكتب|desk; office|escritorio; oficina
armoire|خزانة|wardrobe|armario
étagère|رف|shelf|estante
meuble|أثاث|furniture|mueble
miroir|مرآة|mirror|espejo
lampe|مصباح|lamp|lámpara
rideau|ستارة|curtain|cortina
tapis|سجادة|carpet|alfombra
couverture|غطاء|blanket|manta
tiroir|درج|drawer|cajón
clé|مفتاح|key|llave
clé|مفتاح|key|llave
clés|مفاتيح|keys|llaves
objet|غرض|object|objeto
machine|آلة|machine|máquina
aspirateur|مكنسة كهربائية|vacuum cleaner|aspiradora
balai|مكنسة|broom|escoba
brosse|فرشاة|brush|cepillo
seau|دلو|bucket|cubo
arrosoir|مرشّة ماء|watering can|regadera
lavabo|مغسلة|washbasin|lavabo
évier|حوض المطبخ|sink|fregadero
réfrigérateur|ثلاجة|refrigerator|refrigerador
four|فرن|oven|horno
casserole|قدر|saucepan|cacerola
poêle|مقلاة|frying pan|sartén
couteau|سكين|knife|cuchillo
assiette|صحن|plate|plato
verre|كأس|glass|vaso
tasse|فنجان|cup|taza
bouteille|قارورة|bottle|botella
boîte|علبة|box|caja
sachet|كيس صغير|small bag|bolsita
panier|سلة|basket|cesta
poubelle|سلة المهملات|bin|basura
serviette|منشفة|towel|toalla
savon|صابون|soap|jabón
dentifrice|معجون أسنان|toothpaste|pasta de dientes
douche|دش|shower|ducha
linge|غسيل|laundry|ropa para lavar
machine à laver|غسالة|washing machine|lavadora
fer|مكواة|iron|plancha
vêtement|قطعة ملابس|clothing item|prenda
vêtements|ملابس|clothes|ropa
chemise|قميص|shirt|camisa
tee-shirt|قميص قصير الأكمام|T-shirt|camiseta
pantalon|سروال|trousers|pantalones
jean|جينز|jeans|vaqueros
jupe|تنورة|skirt|falda
robe|فستان|dress|vestido
manteau|معطف|coat|abrigo
veste|سترة|jacket|chaqueta
pull|كنزة|jumper|jersey
pyjama|بيجاما|pyjamas|pijama
short|سروال قصير|shorts|pantalones cortos
maillot|لباس رياضي؛ لباس سباحة|sports shirt; swimsuit|camiseta; bañador
chaussure|حذاء|shoe|zapato
chaussures|أحذية|shoes|zapatos
basket|حذاء رياضي|trainer|zapatilla
baskets|أحذية رياضية|trainers|zapatillas
bottes|أحذية طويلة|boots|botas
sandales|صنادل|sandals|sandalias
chaussettes|جوارب|socks|calcetines
bottes|أحذية طويلة|boots|botas
écharpe|وشاح|scarf|bufanda
ceinture|حزام|belt|cinturón
chapeau|قبعة|hat|sombrero
casquette|قبعة رياضية|cap|gorra
lunettes|نظارات|glasses|gafas
montre|ساعة يد|watch|reloj
taille|مقاس؛ طول|size; waist|talla; cintura
couleur|لون|colour|color
blanc|أبيض|white|blanco
noir|أسود|black|negro
rouge|أحمر|red|rojo
bleu|أزرق|blue|azul
vert|أخضر|green|verde
jaune|أصفر|yellow|amarillo
gris|رمادي|grey|gris
rose|وردي|pink|rosa
orange|برتقالي؛ برتقالة|orange|naranja
violet|بنفسجي|purple|violeta
brun|بني|brown|marrón
marron|بني|brown|marrón
aliment|غذاء|food|alimento
nourriture|طعام|food|comida
repas|وجبة|meal|comida
petit-déjeuner|فطور|breakfast|desayuno
déjeuner|غداء|lunch|almuerzo
dîner|عشاء|dinner|cena
pain|خبز|bread|pan
lait|حليب|milk|leche
eau|ماء|water|agua
café|قهوة|coffee|café
thé|شاي|tea|té
jus|عصير|juice|zumo
sucre|سكر|sugar|azúcar
sel|ملح|salt|sal
poivre|فلفل|pepper|pimienta
fromage|جبن|cheese|queso
beurre|زبدة|butter|mantequilla
œuf|بيضة|egg|huevo
œufs|بيض|eggs|huevos
viande|لحم|meat|carne
poulet|دجاج|chicken|pollo
poisson|سمك|fish|pescado
riz|أرز|rice|arroz
pâtes|معكرونة|pasta|pasta
soupe|حساء|soup|sopa
salade|سلطة|salad|ensalada
sandwich|شطيرة|sandwich|sándwich
pizza|بيتزا|pizza|pizza
tomate|طماطم|tomato|tomate
carotte|جزر|carrot|zanahoria
pomme|تفاحة|apple|manzana
poire|كمثرى|pear|pera
banane|موزة|banana|plátano
orange|برتقالة|orange|naranja
fraise|فراولة|strawberry|fresa
raisin|عنب|grape|uva
fruit|فاكهة|fruit|fruta
fruits|فواكه|fruits|frutas
légume|خضار|vegetable|verdura
légumes|خضروات|vegetables|verduras
gâteau|كعكة|cake|pastel
chocolat|شوكولاتة|chocolate|chocolate
miel|عسل|honey|miel
confiture|مربى|jam|mermelada
plat|طبق|dish|plato
plats|أطباق|dishes|platos
menu|قائمة الطعام|menu|menú
addition|فاتورة المطعم|bill|cuenta
restaurant|مطعم|restaurant|restaurante
serveur|نادل|waiter|camarero
commande|طلب|order|pedido
prix|سعر|price|precio
caisse|صندوق الدفع|checkout|caja
rayon|قسم المتجر|aisle|sección
courses|مشتريات|shopping|compras
achat|شراء|purchase|compra
achats|مشتريات|purchases|compras
monnaie|نقود معدنية؛ الباقي|coins; change|monedas; cambio
dinar|دينار|dinar|dinar
euro|يورو|euro|euro
euros|يوروهات|euros|euros
espèces|نقدًا|cash|efectivo
chèque|شيك|cheque|cheque
carte|بطاقة|card|tarjeta
carte bancaire|بطاقة مصرفية|bank card|tarjeta bancaria
facture|فاتورة|invoice|factura
reçu|إيصال|receipt|recibo
réduction|تخفيض|discount|descuento
cher|غالي|expensive|caro
gratuit|مجاني|free|gratis
quantité|كمية|quantity|cantidad
kilo|كيلوغرام|kilo|kilo
gramme|غرام|gram|gramo
grammes|غرامات|grams|gramos
litre|لتر|litre|litro
paquet|علبة؛ حزمة|packet|paquete
pot|مرطبان|jar|tarro
bocal|مرطبان|jar|frasco
sachet|كيس|bag|bolsa
corps|جسم|body|cuerpo
tête|رأس|head|cabeza
cheveux|شعر|hair|pelo
œil|عين|eye|ojo
yeux|عيون|eyes|ojos
nez|أنف|nose|nariz
bouche|فم|mouth|boca
oreille|أذن|ear|oreja
cou|عنق|neck|cuello
épaule|كتف|shoulder|hombro
bras|ذراع|arm|brazo
main|يد|hand|mano
doigt|إصبع|finger|dedo
dos|ظهر|back|espalda
ventre|بطن|belly|vientre
jambe|ساق|leg|pierna
genou|ركبة|knee|rodilla
pied|قدم|foot|pie
pieds|قدمان؛ أقدام|feet|pies
cheville|كاحل|ankle|tobillo
coude|مرفق|elbow|codo
menton|ذقن|chin|mentón
front|جبهة|forehead|frente
dent|سن|tooth|diente
dents|أسنان|teeth|dientes
cœur|قلب|heart|corazón
santé|صحة|health|salud
maladie|مرض|illness|enfermedad
rhume|زكام|cold|resfriado
fièvre|حمى|fever|fiebre
toux|سعال|cough|tos
stress|توتر|stress|estrés
médicament|دواء|medicine|medicamento
médicaments|أدوية|medicines|medicamentos
ordonnance|وصفة طبية|prescription|receta
pansement|ضمادة|bandage|vendaje
urgence|حالة طوارئ|emergency|urgencia
urgences|الطوارئ|emergency department|urgencias
consultation|استشارة طبية|consultation|consulta
dentiste|طبيب أسنان|dentist|dentista
pharmacie|صيدلية|pharmacy|farmacia
hôpital|مستشفى|hospital|hospital
animaux|حيوانات|animals|animales
animal|حيوان|animal|animal
chat|قط|cat|gato
chien|كلب|dog|perro
oiseau|طائر|bird|pájaro
poisson|سمكة|fish|pez
lapin|أرنب|rabbit|conejo
cheval|حصان|horse|caballo
vache|بقرة|cow|vaca
mouton|خروف|sheep|oveja
poule|دجاجة|hen|gallina
renard|ثعلب|fox|zorro
loup|ذئب|wolf|lobo
lion|أسد|lion|león
girafe|زرافة|giraffe|jirafa
éléphant|فيل|elephant|elefante
dauphin|دلفين|dolphin|delfín
baleine|حوت|whale|ballena
requin|قرش|shark|tiburón
tortue|سلحفاة|turtle|tortuga
écureuil|سنجاب|squirrel|ardilla
hamster|هامستر|hamster|hámster
perroquet|ببغاء|parrot|loro
papillon|فراشة|butterfly|mariposa
animal|حيوان|animal|animal
arbre|شجرة|tree|árbol
fleur|زهرة|flower|flor
fleurs|زهور|flowers|flores
plante|نبتة|plant|planta
graine|بذرة|seed|semilla
étoile|نجمة|star|estrella
ciel|سماء|sky|cielo
soleil|الشمس|sun|sol
ombre|ظل|shadow|sombra
sable|رمل|sand|arena
coquillage|صدفة بحرية|seashell|concha
cascade|شلال|waterfall|cascada
vallée|وادي|valley|valle
champ|حقل|field|campo
grange|حظيرة|barn|granero
rivière|نهر|river|río
forêt|غابة|forest|bosque
musique|موسيقى|music|música
chanson|أغنية|song|canción
instrument|آلة موسيقية|instrument|instrumento
guitare|غيتار|guitar|guitarra
violon|كمان|violin|violín
piano|بيانو|piano|piano
jazz|جاز|jazz|jazz
cinéma|سينما|cinema|cine
film|فيلم|film|película
documentaire|فيلم وثائقي|documentary|documental
théâtre|مسرح|theatre|teatro
scène|مشهد؛ خشبة المسرح|scene; stage|escena
comédie|كوميديا|comedy|comedia
concert|حفل موسيقي|concert|concierto
musée|متحف|museum|museo
dessin|رسم|drawing|dibujo
lecture|قراءة|reading|lectura
roman|رواية|novel|novela
loisir|هواية؛ وقت فراغ|leisure|ocio
sport|رياضة|sport|deporte
football|كرة القدم|football|fútbol
basketball|كرة السلة|basketball|baloncesto
tennis|تنس|tennis|tenis
volleyball|كرة الطائرة|volleyball|voleibol
ski|تزلج|skiing|esquí
natation|سباحة|swimming|natación
randonnée|تنزه|hiking|senderismo
ballon|كرة|ball|balón
raquette|مضرب|racket|raqueta
équipe|فريق|team|equipo
club|نادي|club|club
jeu|لعبة|game|juego
jouer|يلعب|to play|jugar
danser|يرقص|to dance|bailar
chanter|يغني|to sing|cantar
dessiner|يرسم|to draw|dibujar
lire|يقرأ|to read|leer
écrire|يكتب|to write|escribir
écouter|يستمع|to listen|escuchar
regarder|يشاهد|to watch|mirar
visiter|يزور|to visit|visitar
promenade|نزهة|walk|paseo
cadeau|هدية|gift|regalo
anniversaire|عيد ميلاد|birthday|cumpleaños
fête|احتفال|party|fiesta
invitation|دعوة|invitation|invitación
invité|ضيف|guest|invitado
joie|فرح|joy|alegría
réunion|اجتماع|meeting|reunión
rendez-vous|موعد|appointment|cita
travail|عمل|work|trabajo
emploi|وظيفة|job|empleo
entreprise|شركة|company|empresa
salaire|راتب|salary|salario
projet|مشروع|project|proyecto
promotion|ترقية؛ عرض ترويجي|promotion|promoción
activité|نشاط|activity|actividad
activité|نشاط|activity|actividad
pause|استراحة|break|pausa
déjeuner|يتناول الغداء|to have lunch|almorzar
dormir|ينام|to sleep|dormir
sommeil|نوم|sleep|sueño
réveil|منبه؛ استيقاظ|alarm clock; waking|despertador; despertar
coucher|ذهاب إلى النوم|bedtime|acostarse
lever|ينهض|to get up|levantarse
marcher|يمشي|to walk|caminar
courir|يجري|to run|correr
nager|يسبح|to swim|nadar
parler|يتحدث|to speak|hablar
demander|يسأل؛ يطلب|to ask|preguntar; pedir
dire|يقول|to say|decir
répondre|يجيب|to answer|responder
écouter|يستمع|to listen|escuchar
entendre|يسمع|to hear|oír
voir|يرى|to see|ver
regarder|ينظر؛ يشاهد|to look; watch|mirar
trouver|يجد|to find|encontrar
chercher|يبحث|to look for|buscar
donner|يعطي|to give|dar
prendre|يأخذ|to take|tomar
mettre|يضع؛ يرتدي|to put; wear|poner
faire|يفعل؛ يصنع|to do; make|hacer
aller|يذهب|to go|ir
venir|يأتي|to come|venir
arriver|يصل|to arrive|llegar
partir|يغادر|to leave|salir
sortir|يخرج|to go out|salir
entrer|يدخل|to enter|entrar
rester|يبقى|to stay|quedarse
habiter|يسكن|to live|vivir
vivre|يعيش|to live|vivir
travailler|يعمل|to work|trabajar
étudier|يدرس|to study|estudiar
apprendre|يتعلم|to learn|aprender
connaître|يعرف|to know|conocer
savoir|يعرف|to know|saber
comprendre|يفهم|to understand|comprender
aimer|يحب|to like; love|gustar; amar
préférer|يفضل|to prefer|preferir
détester|يكره|to hate|odiar
vouloir|يريد|to want|querer
pouvoir|يستطيع|can; to be able to|poder
devoir|يجب عليه|must; have to|deber
falloir|يجب|to be necessary|hacer falta
être|يكون|to be|ser; estar
avoir|يملك؛ لديه|to have|tener
manger|يأكل|to eat|comer
boire|يشرب|to drink|beber
cuisiner|يطبخ|to cook|cocinar
acheter|يشتري|to buy|comprar
vendre|يبيع|to sell|vender
payer|يدفع|to pay|pagar
coûter|يكلف|to cost|costar
commander|يطلب|to order|pedir
essayer|يجرب|to try|probar
choisir|يختار|to choose|elegir
utiliser|يستعمل|to use|utilizar
ouvrir|يفتح|to open|abrir
fermer|يغلق|to close|cerrar
commencer|يبدأ|to begin|empezar
continuer|يواصل|to continue|continuar
finir|ينهي|to finish|terminar
arrêter|يوقف|to stop|parar
attendre|ينتظر|to wait|esperar
aider|يساعد|to help|ayudar
apporter|يحضر؛ يجلب|to bring|traer
emporter|يأخذ معه|to take away|llevar
envoyer|يرسل|to send|enviar
recevoir|يتلقى|to receive|recibir
écrire|يكتب|to write|escribir
lire|يقرأ|to read|leer
imprimer|يطبع|to print|imprimir
cliquer|ينقر|to click|hacer clic
taper|يكتب على لوحة المفاتيح|to type|teclear
enregistrer|يسجل؛ يحفظ|to save; record|guardar; grabar
installer|يثبت|to install|instalar
confirmer|يؤكد|to confirm|confirmar
vérifier|يتحقق|to check|verificar
organiser|ينظم|to organize|organizar
préparer|يحضّر|to prepare|preparar
nettoyer|ينظف|to clean|limpiar
laver|يغسل|to wash|lavar
ranger|يرتب|to tidy|ordenar
repasser|يكوي|to iron|planchar
conduire|يقود|to drive|conducir
traverser|يعبر|to cross|cruzar
tourner|ينعطف|to turn|girar
monter|يصعد|to go up|subir
descendre|ينزل|to go down|bajar
circuler|يسير؛ يتنقل|to circulate|circular
visiter|يزور|to visit|visitar
voyager|يسافر|to travel|viajar
promener|يتنزه|to take for a walk|pasear
pousser|يدفع؛ ينمو|to push; grow|empujar; crecer
planter|يزرع|to plant|plantar
cultiver|يزرع|to cultivate|cultivar
arroser|يسقي|to water|regar
éclairer|ينير|to light|iluminar
protéger|يحمي|to protect|proteger
créer|ينشئ|to create|crear
construire|يبني|to build|construir
réparer|يصلح|to repair|reparar
tomber|يسقط|to fall|caer
pleuvoir|تمطر|to rain|llover
souffler|يهب|to blow|soplar
sonner|يرن|to ring|sonar
sourire|يبتسم|to smile|sonreír
rire|يضحك|to laugh|reír
pleurer|يبكي|to cry|llorar
ressentir|يشعر|to feel|sentir
ressembler|يشبه|to resemble|parecerse
se sentir|يشعر|to feel|sentirse
s'appeler|يسمى|to be called|llamarse
se lever|ينهض|to get up|levantarse
se coucher|يذهب للنوم|to go to bed|acostarse
s'asseoir|يجلس|to sit down|sentarse
s'habiller|يرتدي ملابسه|to get dressed|vestirse
se laver|يغتسل|to wash oneself|lavarse
tousser|يسعل|to cough|toser
hurler|يصرخ|to howl; shout|gritar
pondre|يبيض|to lay eggs|poner huevos
aboyer|ينبح|to bark|ladrar
nager|يسبح|to swim|nadar
chanter|يغني|to sing|cantar
marche|يمشي؛ مشية|walk; works|camina; marcha
adresse|عنوان|address|dirección
addition|جمع؛ فاتورة|addition; bill|suma; cuenta
contrôle|مراقبة؛ تفتيش|check; inspection|control
confidentialité|خصوصية|privacy|privacidad
documentaire|وثائقي|documentary|documental
expédition|إرسال؛ بعثة|shipment; expedition|expedición
expérience|تجربة|experience|experiencia
obligation|التزام|obligation|obligación
obligation|ضرورة|requirement|obligación
activité|نشاط|activity|actividad
article|مقال؛ مادة|article|artículo
cause|سبب|cause|causa
caractère|صفة؛ طابع|character|carácter
bilan|حصيلة|summary|balance
déconnexion|انقطاع الاتصال|disconnection|desconexión
décoration|زينة|decoration|decoración
destinataire|مستلم|recipient|destinatario
document|وثيقة|document|documento
dossier|ملف|file|expediente
fichier|ملف|file|archivo
formulaire|استمارة|form|formulario
information|معلومة|information|información
indication|إشارة|indication|indicación
indications|إرشادات|directions|indicaciones
instruction|تعليمات|instruction|instrucción
invitation|دعوة|invitation|invitación
lien|رابط|link|enlace
liste|قائمة|list|lista
mot|كلمة|word|palabra
note|ملاحظة|note|nota
notes|ملاحظات|notes|notas
ordre|ترتيب؛ أمر|order|orden
passage|مقطع؛ مرور|passage|paso
question|سؤال|question|pregunta
rappel|تذكير|reminder|recordatorio
rangement|ترتيب|storage; tidying|orden
recherche|بحث|search|búsqueda
réservation|حجز|reservation|reserva
réception|استقبال|reception|recepción
révision|مراجعة|revision|repaso
réussite|نجاح|success|éxito
sécurité|أمان|safety|seguridad
signe|إشارة|sign|signo
situation|وضعية|situation|situación
taille|حجم؛ مقاس|size|tamaño
téléchargement|تنزيل|download|descarga
total|المجموع|total|total
travail|عمل|work|trabajo
visite|زيارة|visit|visita
vol|سرقة؛ رحلة جوية|theft; flight|robo; vuelo
vocal|صوتي|vocal|vocal
voyageur|مسافر|traveller|viajero
zéro|صفر|zero|cero
Good|جيد|good|bueno
morning|صباح|morning|mañana
goodbye|وداعًا|goodbye|adiós
watch|ساعة يد؛ يشاهد|watch|reloj; mirar
to|إلى|to|a
xs|مقاس XS|size XS|talla XS
taha|طه|Taha|Taha
lina|لينا|Lina|Lina
eiffel|إيفل|Eiffel|Eiffel

aboie|ينبح|barks|ladra
accompagne|يرافق|accompanies|acompaña
accompagner|يرافق|to accompany|acompañar
achète|يشتري|buys|compra
affiche|ملصق؛ يعرض|poster; displays|cartel; muestra
affichée|معروضة|displayed|mostrada
afficher|يعرض|to display|mostrar
agréable|ممتع|pleasant|agradable
aide|مساعدة؛ يساعد|help; helps|ayuda
allô|ألو|hello (on the phone)|diga
animé|متحرك؛ نشيط|animated; lively|animado
appel|مكالمة؛ نداء|call|llamada
appeler|يتصل؛ ينادي|to call|llamar
appelé|مسمّى؛ اتصل|called|llamado
applaudissement|تصفيق|applause|aplauso
apporte|يجلب|brings|trae
appétit|شهية|appetite|apetito
arrivant|واصل؛ قادم|arriving|llegando
arrête|يتوقف؛ أوقف|stops; stop|para
arrêtez|توقفوا|stop|paren
artistique|فني|artistic|artístico
asseoir|يجلس|to sit down|sentarse
assistons|نحضر|we attend|asistimos
assois|أجلس|sit down|siéntate
assoit|يجلس|sits down|se sienta
aversion|نفور|aversion|aversión
bain|حمام|bath|baño
bancaire|مصرفي|banking|bancario
bel|جميل (قبل اسم مذكر)|handsome; beautiful|bello
boucherie|ملحمة|butcher's shop|carnicería
bouché|مسدود|blocked|atascado
bougie|شمعة|candle|vela
boulanger|خباز|baker|panadero
boulangerie|مخبزة|bakery|panadería
bruit|ضجيج|noise|ruido
calendrier|تقويم|calendar|calendario
carré|مربع|square|cuadrado
carton|ورق مقوى؛ صندوق|cardboard; box|cartón
cas|حالة|case|caso
casque|خوذة|helmet|casco
cercle|دائرة|circle|círculo
certains|بعض|some; certain|algunos
chaleur|حرارة|heat|calor
changez|غيّروا|change|cambien
chante|يغني|sings|canta
chariot|عربة|cart|carrito
cicatrice|ندبة|scar|cicatriz
circule|يتنقل|moves; circulates|circula
classique|كلاسيكي|classic|clásico
clique|ينقر|clicks|hace clic
colis|طرد بريدي|parcel|paquete
commandez|اطلبوا|order|pidan
complétez|أكملوا|complete|completen
compte|حساب؛ يعدّ|account; counts|cuenta
compteur|عداد|meter; counter|contador
confirme|يؤكد|confirms|confirma
conseille|ينصح|advises|aconseja
conseiller|ينصح|to advise|aconsejar
conserve|يحفظ|keeps; preserves|conserva
conserver|يحفظ|to preserve|conservar
construit|يبني|builds|construye
consulte|يستشير؛ يراجع|consults|consulta
consulter|يستشير|to consult|consultar
contient|يحتوي|contains|contiene
continuez|واصلوا|continue|continúen
contraire|عكس|opposite|contrario
conversation|محادثة|conversation|conversación
convient|يناسب|is suitable|conviene
correcte|صحيح|correct|correcto
coucou|مرحبًا (غير رسمي)|hey; hi|hola
coule|يسيل|flows|fluye
couler|يسيل|to flow|fluir
coupe|يقطع؛ كأس|cuts; cup|corta; copa
couper|يقطع|to cut|cortar
cour|ساحة|courtyard|patio
couvre|يغطي|covers|cubre
couvrir|يغطي|to cover|cubrir
crée|ينشئ|creates|crea
cuire|يطبخ|to cook|cocinar
cuisson|طهي|cooking|cocción
cultivent|يزرعون|they cultivate|cultivan
date|تاريخ|date|fecha
donne|يعطي|gives|da
double|مزدوج؛ يضاعف|double|doble
droit|حق؛ مستقيم|right; straight|derecho
dure|يدوم؛ صعب|lasts; hard|dura
décrit|يصف|describes|describe
décrire|يصف|to describe|describir
déjeune|يتناول الغداء|has lunch|almuerza
délivrés|مُسلَّمة|delivered|entregados
délivrer|يسلّم|to deliver|entregar
dépêche|إرسال عاجل|dispatch|despacho
dépêcher|يستعجل|to hurry|apresurarse
désigne|يشير إلى|designates|designa
désigner|يعيّن؛ يشير إلى|to designate|designar
désirez|ترغبون|would you like|desean
désirer|يرغب|to desire|desear
détend|يريح|relaxes|relaja
détendre|يريح|to relax|relajar
emporte|يأخذ معه|takes away|se lleva
emprunte|يستعير|borrows|toma prestado
emprunter|يستعير|to borrow|pedir prestado
enchanté|تشرفت بلقائك|delighted to meet you|encantado
enlever|يزيل؛ يخلع|to remove; take off|quitar
enregistre|يسجل|records|registra
entendez|تسمعون|you hear|oyen
enveloppe|ظرف رسالة|envelope|sobre
envoie|يرسل|sends|envía
exact|دقيق؛ صحيح|exact|exacto
exprime|يعبر|expresses|expresa
exprimer|يعبر عن|to express|expresar
face|وجه؛ جانب|face; side|cara
familière|مألوفة|familiar|familiar
fatigue|تعب|tiredness|cansancio
fatiguer|يتعب|to tire|cansar
ferme|يغلق؛ مزرعة|closes; farm|cierra; granja
fermé|مغلق|closed|cerrado
fois|مرة|time; occasion|vez
forme|شكل|shape; form|forma
formule|صيغة|formula|fórmula
formuler|يصوغ|to formulate|formular
gamelle|وعاء طعام|bowl|cuenco
garde|يحرس؛ يحتفظ|keeps; guards|guarda
garder|يحتفظ|to keep|guardar
généralement|عادةً|generally|generalmente
hauteur|ارتفاع|height|altura
hurle|يعوي؛ يصرخ|howls; shouts|aúlla; grita
imprime|يطبع|prints|imprime
incendie|حريق|fire|incendio
indique|يشير|indicates|indica
indiquer|يشير|to indicate|indicar
installe|يثبّت؛ يركّب|installs|instala
installons|نثبّت|we install|instalamos
intense|شديد|intense|intenso
interdit|ممنوع|forbidden|prohibido
interdire|يمنع|to forbid|prohibir
interviennent|يتدخلون|intervene|intervienen
intervenir|يتدخل|to intervene|intervenir
intérieur|داخل؛ داخلي|inside; interior|interior
jointe|مرفقة|attached|adjunta
joindre|يرفق؛ يصل|to attach; join|adjuntar
laisse|يترك|leaves|deja
laisser|يترك|to leave|dejar
laitiers|ألبان|dairy products|lácteos
lancer|يرمي؛ يطلق|to throw; launch|lanzar
largeur|عرض|width|anchura
lettre|رسالة؛ حرف|letter|carta; letra
libre|حر|free|libre
lieu|مكان|place|lugar
ligne|خط؛ سطر|line|línea
longueur|طول|length|longitud
lumière|ضوء|light|luz
mammifère|حيوان ثديي|mammal|mamífero
manière|طريقة|way; manner|manera
marin|بحري|marine|marino
maternelle|روضة؛ أمومي|nursery; maternal|infantil; materna
mauvaise|سيئة|bad|mala
mesure|قياس|measurement|medida
mesurer|يقيس|to measure|medir
mixeur|خلاط|blender|batidora
moitié|نصف|half|mitad
montent|يصعدون|go up|suben
moteur|محرك|engine|motor
municipale|بلدية|municipal|municipal
métal|معدن|metal|metal
nage|يسبح|swims|nada
nettoie|ينظف|cleans|limpia
numéro|رقم|number|número
nus|عارون|naked|desnudos
obtient|يحصل على|obtains|obtiene
obtenir|يحصل على|to obtain|obtener
on|نحن؛ المرء|one; we|uno; se
oral|شفهي|oral|oral
organise|ينظم|organizes|organiza
organisons|ننظم|we organize|organizamos
paiement|دفع|payment|pago
parapluie|مظلة مطر|umbrella|paraguas
parasol|مظلة شمسية|sunshade|sombrilla
part|جزء؛ يغادر|part; leaves|parte; sale
partage|يشارك|shares|comparte
partager|يشارك|to share|compartir
participe|يشارك|participates|participa
participer|يشارك|to participate|participar
permet|يسمح|allows|permite
permettre|يسمح|to allow|permitir
permis|رخصة؛ مسموح|licence; allowed|permiso
personnelles|شخصية|personal|personales
piscine|مسبح|swimming pool|piscina
plaisir|متعة|pleasure|placer
plantons|نزرع|we plant|plantamos
plateforme|منصة|platform|plataforma
plaît|يعجب|pleases|agrada
plaire|يعجب|to please|agradar
plie|يطوي|folds|dobla
plier|يطوي|to fold|doblar
polie|مهذبة|polite|educada
poliment|بأدب|politely|educadamente
pond|يبيض|lays eggs|pone huevos
portefeuille|محفظة نقود|wallet|cartera
pose|يضع|puts|pone
poser|يضع|to put|poner
possède|يمتلك|owns|posee
posséder|يمتلك|to own|poseer
possèdent|يمتلكون|they own|poseen
possédons|نمتلك|we own|poseemos
pousse|ينمو؛ يدفع|grows; pushes|crece; empuja
poussent|ينمون|they grow|crecen
poussière|غبار|dust|polvo
pratique|عملي؛ يمارس|practical; practises|práctico; practica
prises|مأخوذة؛ مقابس|taken; sockets|tomadas; enchufes
proche|قريب|near|cercano
produit|منتج؛ ينتج|product; produces|producto; produce
produire|ينتج|to produce|producir
promène|يتنزه|takes a walk|pasea
protège|يحمي|protects|protege
provoque|يسبب|causes|provoca
provoquer|يسبب|to cause|provocar
préfecture|محافظة|prefecture|prefectura
préférence|تفضيل|preference|preferencia
préparation|تحضير|preparation|preparación
public|عام؛ الجمهور|public|público
pédale|دواسة|pedal|pedal
pédaler|يقود الدراجة|to pedal|pedalear
que|أنّ؛ ماذا|that; what|que
quelqu|شخص ما (من quelqu'un)|someone (part of quelqu'un)|alguien
quitter|يغادر|to leave|dejar
quittant|مغادرًا|leaving|saliendo
quitte|يغادر|leaves|deja
rails|قضبان|rails|rieles
rail|سكة حديد|rail|riel
range|يرتب|puts away|ordena
rappeler|يذكّر؛ يعاود الاتصال|to remind; call back|recordar; devolver la llamada
recette|وصفة|recipe|receta
regardé|شاهد|watched|mirado
rendez|تعطون؛ موعد|give; appointment|dan; cita
rendre|يعيد؛ يجعل|to return; make|devolver; hacer
rendu|أعاد|returned|devuelto
rentrée|عودة؛ دخول مدرسي|return; school year start|regreso; vuelta al colegio
ressemble|يشبه|resembles|se parece
ressens|أشعر|I feel|siento
ressent|يشعر|feels|siente
retard|تأخر|delay|retraso
retarder|يؤخر|to delay|retrasar
roi|ملك|king|rey
roue|عجلة|wheel|rueda
récréation|استراحة مدرسية|school break|recreo
réduit|يقلل؛ مخفّض|reduces; reduced|reduce; reducido
réduire|يقلل|to reduce|reducir
répare|يصلح|repairs|repara
réponds|أجيب|I answer|respondo
répéter|يكرر|to repeat|repetir
réserve|يحجز؛ احتياطي|reserves; reserve|reserva
réserver|يحجز|to reserve|reservar
sac|حقيبة|bag|bolso
saluer|يحيي|to greet|saludar
salutation|تحية|greeting|saludo
salé|مالح|salty|salado
scolaire|مدرسي|school|escolar
se|نفسه؛ ضمير انعكاسي|oneself|se
sec|جاف|dry|seco
selon|حسب|according to|según
sert|يخدم؛ يُستعمل|serves|sirve
servi|مُقدّم|served|servido
servir|يخدم؛ يقدم|to serve|servir
signifie|يعني|means|significa
signifier|يعني|to mean|significar
simple|بسيط|simple|simple
sirop|شراب|syrup|jarabe
sonne|يرن|rings|suena
sonnerie|جرس؛ نغمة رنين|ringtone|tono de llamada
souffle|نَفَس؛ يهب|breath; blows|aliento; sopla
souhaite|يتمنى|wishes|desea
souhaiter|يتمنى|to wish|desear
sourit|يبتسم|smiles|sonríe
souvenir|ذكرى|memory|recuerdo
sucré|حلو|sweet|dulce
suivi|متابعة؛ تابع|follow-up; followed|seguimiento; seguido
suivre|يتبع|to follow|seguir
surveillant|مراقب|supervisor|supervisor
séance|جلسة|session|sesión
sûr|متأكد؛ آمن|sure; safe|seguro
tape|ينقر؛ يطبع|taps; types|teclea
timbre|طابع بريدي؛ جرس|stamp; bell|sello; timbre
tombe|يسقط|falls|cae
touches|أزرار؛ مفاتيح|keys; buttons|teclas
touche|يلمس|touches|toca
toucher|يلمس|to touch|tocar
tour|دور؛ برج|turn; tower|turno; torre
tournez|انعطفوا|turn|giren
traditionnelle|تقليدية|traditional|tradicional
traditionnel|تقليدي|traditional|tradicional
traverse|يعبر|crosses|cruza
triangle|مثلث|triangle|triángulo
utilise|يستخدم|uses|utiliza
vague|موجة؛ غامض|wave; vague|ola; vago
vaste|واسع|vast|vasto
vestiaire|غرفة تبديل الملابس|changing room|vestuario
vie|حياة|life|vida
ça|هذا؛ ذلك|that; this|eso; esto
électrique|كهربائي|electric|eléctrico
électriques|كهربائية؛ كهربائيون|electric|eléctricos
épice|بهار|spice|especia
épices|توابل|spices|especias
étrangère|أجنبية|foreign|extranjera
étudions|ندرس|we study|estudiamos
étudié|درس|studied|estudiado
hui|اليوم (في تركيب aujourd'hui)|today (in aujourd'hui)|hoy
lance|يرمي؛ يطلق|throws; launches|lanza
`.trim().split("\n");
const dictionary: Record<string, OfflineTranslation> = {};

for (const row of rows) {
  const [word, ar, en, es] = row.split("|");
  if (word && ar && en && es) {
    dictionary[word.trim().toLocaleLowerCase("fr")] = {
      ar: ar.trim(),
      en: en.trim(),
      es: es.trim(),
    };
  }
}

const aliases: Record<string, string> = {};
for (const row of `ai|avoir
as|avoir
a|avoir
avons|avoir
avez|avoir
ont|avoir
suis|être
es|être
est|être
sommes|être
êtes|être
sont|être
vais|aller
vas|aller
va|aller
allons|aller
allez|aller
vont|aller
viens|venir
vient|venir
venez|venir
venons|venir
peux|pouvoir
peut|pouvoir
pouvez|pouvoir
pourriez|pouvoir
veux|vouloir
veut|vouloir
voudrais|vouloir
dois|devoir
doit|devoir
faut|falloir
fais|faire
fait|faire
faits|faire
faisons|faire
font|faire
prends|prendre
prend|prendre
prenons|prendre
mets|mettre
mettons|mettre
met|mettre
dis|dire
dit|dire
dites|dire
dors|dormir
dort|dormir
dormez|dormir
appelle|s'appeler
appelles|s'appeler
appellent|s'appeler
appelez|s'appeler
appele|s'appeler
habite|habiter
habites|habiter
habitent|habiter
habitez|habiter
habitons|habiter
aime|aimer
aimes|aimer
aiment|aimer
aimez|aimer
aimons|aimer
préfère|préférer
préfères|préférer
préfèrent|préférer
préférez|préférer
préférons|préférer
prépare|préparer
prépares|préparer
préparent|préparer
préparez|préparer
préparons|préparer
parle|parler
parles|parler
parlent|parler
parlez|parler
parlons|parler
travaille|travailler
travailles|travailler
travaillent|travailler
travaillez|travailler
travaillons|travailler
joue|jouer
joues|jouer
jouent|jouer
jouez|jouer
jouons|jouer
écoute|écouter
écoutes|écouter
écoutent|écouter
écoutez|écouter
écoutons|écouter
regarde|regarder
regardes|regarder
regardent|regarder
regardez|regarder
regardons|regarder
cherche|chercher
cherches|chercher
cherchent|chercher
cherchez|chercher
cherchons|chercher
demande|demander
demandes|demander
demandent|demander
demandez|demander
demandons|demander
commence|commencer
commences|commencer
commencent|commencer
commencez|commencer
commençons|commencer
trouve|trouver
trouves|trouver
trouvent|trouver
trouvez|trouver
trouvons|trouver
ajoute|ajouter
ajoutes|ajouter
ajoutent|ajouter
ajoutez|ajouter
ajoutons|ajouter
ouvre|ouvrir
ouvres|ouvrir
ouvrent|ouvrir
ouvrez|ouvrir
ouvrons|ouvrir
prend|prendre
reçois|recevoir
reçoit|recevoir
reçoivent|recevoir
reçu|recevoir
reçue|recevoir
apprends|apprendre
apprend|apprendre
apprennent|apprendre
apprenez|apprendre
apprenons|apprendre
arrive|arriver
arrives|arriver
arrivent|arriver
arrivez|arriver
arrivons|arriver
passe|passer
passes|passer
passent|passer
passez|passer
passons|passer
mange|manger
manges|manger
mangent|manger
mangez|manger
mangeons|manger
bois|boire
boit|boire
buvons|boire
buvez|boire
boivent|boire
écris|écrire
écrit|écrire
écrivez|écrire
écrivons|écrire
lis|lire
lit|lire
lisez|lire
lisons|lire
conduit|conduire
conduis|conduire
conduisez|conduire
choisis|choisir
choisit|choisir
choisissez|choisir
choisissons|choisir
vérifie|vérifier
vérifies|vérifier
vérifient|vérifier
vérifiez|vérifier
prépare|préparer
préparons|préparer
préparent|préparer
préparez|préparer
paie|payer
paies|payer
paient|payer
payez|payer
coûte|coûter
coûtent|coûter
vend|vendre
vends|vendre
vendent|vendre
vendez|vendre
veut|vouloir
peut|pouvoir
dort|dormir
sortent|sortir
sort|sortir
sors|sortir
vit|vivre
vit|vivre
vivent|vivre
s'appelle|s'appeler
allées|allée
amis|ami
animaux|animal
bains|bain
bananes|banane
baskets|basket
blanche|blanc
blanches|blanc
blancs|blanc
bleue|bleu
bleus|bleu
bottes|botte
boissons|boisson
chambres|chambre
chaussures|chaussure
cheveux|cheveu
clés|clé
colis|colis
documents|document
dents|dent
frères|frère
fleurs|fleur
fruits|fruit
grandes|grand
grands|grand
grande|grand
grande|grand
intelligentes|intelligent
intelligents|intelligent
journées|journée
jours|jour
livres|livre
légumes|légume
noire|noir
noires|noir
noirs|noir
oranges|orange
petites|petit
petits|petit
personnes|personne
pommes|pomme
produits|produit
questions|question
réels|réel
rouges|rouge
salles|salle
sandales|sandale
étudiantes|étudiant
étudiants|étudiant
élèves|élève
œils|œil
œufs|œuf
vêtements|vêtement
voitures|voiture
voyageurs|voyageur
`.trim().split("\n")) {
  const [form, lemma] = row.split("|");
  if (form && lemma) aliases[form.trim().toLocaleLowerCase("fr")] = lemma.trim();
}

const feminineOrPluralCandidates = (word: string) => {
  const candidates: string[] = [];
  if (word.endsWith("es")) candidates.push(word.slice(0, -1), word.slice(0, -2));
  if (word.endsWith("s") || word.endsWith("x")) candidates.push(word.slice(0, -1));
  if (word.endsWith("e")) candidates.push(word.slice(0, -1));
  return candidates;
};

export function lookupOfflineTranslation(
  sourceWord: string,
  language: string,
): string | null {
  const word = sourceWord
    .toLocaleLowerCase("fr")
    .normalize("NFC")
    .replace(/[’']/g, "'")
    .replace(/^[^\p{L}\p{M}]+|[^\p{L}\p{M}]+$/gu, "");

  if (!word) return null;

  const lookup = (candidate: string) => {
    const entry = dictionary[candidate];
    return entry?.[language as keyof OfflineTranslation] ?? entry?.ar ?? null;
  };

  const exact = lookup(word);
  if (exact) return exact;

  // French elision: l'école, d'accord, j'aime, qu'il, etc.
  const elided = word.match(/^(?:l|d|j|m|t|s|n|c|qu)'(.+)$/u);
  if (elided?.[1]) {
    const afterElision = lookup(elided[1]);
    if (afterElision) return afterElision;
  }

  const lemma = aliases[word];
  if (lemma && dictionary[lemma]) {
    return dictionary[lemma][language as keyof OfflineTranslation] ?? dictionary[lemma].ar;
  }

  for (const candidate of feminineOrPluralCandidates(word)) {
    const direct = dictionary[candidate];
    if (direct) return direct[language as keyof OfflineTranslation] ?? direct.ar;
    const mapped = aliases[candidate];
    if (mapped && dictionary[mapped]) {
      return dictionary[mapped][language as keyof OfflineTranslation] ?? dictionary[mapped].ar;
    }
  }

  return null;
}

export const OFFLINE_DICTIONARY_META = {
  name: "Readdy A1 offline glossary",
  languages: ["ar", "en", "es"] as const,
  entries: Object.keys(dictionary).length,
  attribution: "Locally curated learning glossary for Readdy A1 course content.",
};
