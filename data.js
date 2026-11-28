/* Food + workout library.
   FOOD row: "Name|cat|kcal per 100 g (or 100 ml)|unit|piece grams or custom portions|piece label|search aliases"
   cat:  I Indian · S Salads · T Italian · N Snacks · W Sweets · D Drinks · F Fruits & nuts · O Other
   unit: B bowl (150/250/350 g) · P piece (w grams; small/normal/large) · C cup (100/150/250 ml)
         G glass (200/250/350 ml) · S plate (200/300/400 g) · T spoon (5 g tsp / 15 g tbsp)
         X custom portions: "Label:grams;Label:grams"
   Values are typical home/restaurant estimates — approx by design. */
window.FOOD_ROWS = `
Roti|I|264|P|40|roti|chapati phulka fulka
Roti with ghee|I|300|P|45|roti|chapati chapatti
Phulka|I|260|P|30|phulka|roti fulka
Tandoori roti|I|270|P|60|roti|
Missi roti|I|280|P|50|roti|
Bajra roti|I|300|P|50|roti|bajre ki roti millet
Makki ki roti|I|300|P|60|roti|corn roti maize
Jowar roti|I|290|P|45|roti|bhakri
Plain paratha|I|300|P|80|paratha|parantha
Aloo paratha|I|230|P|120|paratha|parantha potato
Gobi paratha|I|220|P|120|paratha|parantha cauliflower
Paneer paratha|I|250|P|130|paratha|parantha
Methi thepla|I|300|P|50|thepla|
Lachha paratha|I|330|P|90|paratha|laccha
Plain naan|I|290|P|90|naan|nan
Butter naan|I|320|P|100|naan|nan
Garlic naan|I|310|P|100|naan|nan
Kulcha|I|300|P|80|kulcha|amritsari
Puri|I|380|P|25|puri|poori
Bhatura|I|360|P|80|bhatura|bhature
Steamed rice|I|130|B|||chawal plain rice white rice
Jeera rice|I|160|B|||chawal
Brown rice|I|120|B|||
Veg pulao|I|150|B|||pulav
Veg biryani|I|170|S|||biriyani
Chicken biryani|I|190|S|||biriyani
Mutton biryani|I|210|S|||biriyani
Egg biryani|I|180|S|||biriyani
Curd rice|I|130|B|||dahi chawal thayir sadam
Lemon rice|I|170|B|||chitranna
Khichdi|I|120|B|||khichri
Dal khichdi|I|125|B|||khichri
Rajma chawal|I|140|B|||rajma rice
Chole chawal|I|150|B|||chana rice
Kadhi chawal|I|120|B|||kadhi rice
Dal tadka|I|110|B|||daal
Dal fry|I|120|B|||daal
Dal makhani|I|150|B|||daal
Moong dal|I|95|B|||daal
Masoor dal|I|100|B|||daal
Toor dal|I|105|B|||arhar daal
Chana dal|I|120|B|||daal
Sambar|I|70|B|||sambhar
Rasam|I|35|B|||
Rajma|I|140|B|||rajma curry kidney beans
Chole|I|150|B|||chana masala chickpea curry
Kadhi pakora|I|110|B|||kadhi
Lobia curry|I|120|B|||black eyed beans
Paneer butter masala|I|230|B|||paneer makhani
Palak paneer|I|160|B|||
Kadai paneer|I|200|B|||karahi
Matar paneer|I|170|B|||mutter
Shahi paneer|I|240|B|||
Paneer bhurji|I|230|B|||
Paneer tikka|I|220|P|30|piece|
Aloo gobi|I|110|B|||sabzi
Aloo matar|I|115|B|||sabzi
Bhindi masala|I|120|B|||okra sabzi
Baingan bharta|I|100|B|||brinjal
Mix veg|I|100|B|||sabzi mixed vegetable
Jeera aloo|I|140|B|||sabzi potato
Dum aloo|I|150|B|||
Malai kofta|I|230|B|||
Methi malai matar|I|190|B|||
Lauki sabzi|I|60|B|||bottle gourd ghiya
Tinda sabzi|I|60|B|||
Cabbage sabzi|I|80|B|||patta gobi
Beans poriyal|I|90|B|||sabzi
Avial|I|110|B|||
Veg kurma|I|140|B|||korma
Soya chunks curry|I|130|B|||nutrela
Mushroom masala|I|110|B|||
Navratan korma|I|180|B|||
Kaju curry|I|260|B|||cashew
Sarson ka saag|I|100|B|||
Butter chicken|I|200|B|||murgh makhani
Chicken curry|I|160|B|||
Chicken tikka masala|I|180|B|||
Kadai chicken|I|170|B|||karahi
Chicken tikka|I|165|P|35|piece|
Tandoori chicken|I|160|P|120|leg piece|
Chicken 65|I|250|B|||
Chicken korma|I|190|B|||
Egg curry|I|140|B|||anda curry
Egg bhurji|I|180|B|||anda bhurji scrambled
Fish curry|I|130|B|||
Fish fry|I|220|P|80|piece|
Prawn curry|I|140|B|||shrimp
Mutton curry|I|200|B|||rogan josh goat
Keema|I|220|B|||kheema mince
Idli|I|145|P|40|idli|
Plain dosa|I|210|P|80|dosa|
Masala dosa|I|190|P|180|dosa|
Rava dosa|I|220|P|100|dosa|
Uttapam|I|170|P|150|uttapam|uthappam
Medu vada|I|300|P|50|vada|vadai
Upma|I|140|B|||rava upma
Pongal|I|140|B|||
Appam|I|170|P|60|appam|
Pesarattu|I|170|P|100|pesarattu|
Neer dosa|I|140|P|50|dosa|
Poha|I|130|B|||pohe
Sabudana khichdi|I|190|B|||sago
Besan chilla|I|190|P|80|chilla|cheela
Moong dal chilla|I|160|P|80|chilla|cheela
Dhokla|I|160|P|30|piece|khaman
Sprouts chaat|I|80|B|||moong sprouts
Oats upma|I|100|B|||
Vermicelli upma|I|140|B|||seviyan
Pav bhaji|I|160|S|||
Chole bhature|I|250|S|||
Aloo puri|I|220|S|||
Samosa|N|310|P|60|samosa|
Kachori|N|400|P|60|kachori|
Pakora|N|320|P|20|piece|bhajiya pakoda bhaji
Vada pav|N|250|P|130|vada pav|wada pav
Pani puri|N|170|P|18|piece|golgappa puchka
Bhel puri|N|180|B|||bhelpuri
Sev puri|N|250|P|25|piece|
Dahi puri|N|200|P|30|piece|
Aloo tikki|N|220|P|60|tikki|
Dabeli|N|250|P|120|dabeli|
Veg kathi roll|N|210|P|180|roll|frankie
Chicken roll|N|230|P|200|roll|kathi frankie
Veg momos (steamed)|N|160|P|25|momo|dumpling
Chicken momos (steamed)|N|180|P|25|momo|dumpling
Fried momos|N|270|P|25|momo|dumpling
Khandvi|N|160|P|20|piece|
Bhujia namkeen|N|540|P|30|handful|mixture sev
Mathri|N|500|P|15|mathri|
Roasted chana|N|360|P|30|handful|chickpeas
Roasted makhana|N|370|P|10|handful|fox nuts lotus seeds
Murmura|N|400|P|15|handful|puffed rice
Chakli|N|500|P|15|piece|murukku
Khakhra|N|400|P|15|khakhra|
Roasted peanuts|N|580|P|30|handful|moongfali
Banana chips|N|520|P|30|handful|
Peanut chikki|N|500|P|25|piece|
Gulab jamun|W|300|P|50|piece|
Rasgulla|W|186|P|50|piece|rosogolla
Jalebi|W|380|P|30|piece|
Kaju katli|W|450|P|13|piece|kaju barfi
Besan ladoo|W|450|P|40|ladoo|laddu
Barfi|W|400|P|30|piece|burfi
Kheer|W|150|B|||rice pudding
Gajar halwa|W|260|B|||carrot halwa
Suji halwa|W|300|B|||sooji sheera
Rasmalai|W|200|P|60|piece|
Shrikhand|W|250|B|||
Kulfi|W|250|P|70|kulfi|
Mysore pak|W|500|P|30|piece|
Payasam|W|160|B|||
Sandesh|W|300|P|30|piece|
Plain curd|I|60|B|||dahi yogurt
Raita|I|70|B|||
Boondi raita|I|110|B|||
Roasted papad|I|300|P|12|papad|papadum
Fried papad|I|500|P|12|papad|papadum
Pickle|I|250|T|||achar
Green chutney|I|60|T|||pudina hari
Ghee|I|900|T|||
Butter|O|717|T|||amul
Kachumber salad|S|25|B|||onion tomato cucumber
Masala chai|D|50|C|||tea chai with sugar
Chai (less sugar)|D|40|C|||tea
Chai (no sugar)|D|30|C|||tea
Black coffee|D|2|C|||americano
Filter coffee|D|60|C|||south indian coffee
Coffee with milk|D|50|C|||nescafe
Cappuccino|D|45|C|||
Latte|D|54|C|||
Green tea|D|1|C|||
Hot chocolate|D|80|C|||
Toned milk|D|58|G|||doodh
Full cream milk|D|66|G|||doodh
Haldi doodh|D|80|G|||turmeric milk
Cold coffee|D|90|G|||
Mango shake|D|110|G|||
Banana shake|D|95|G|||
Smoothie|D|70|G|||
Orange juice (fresh)|D|45|G|||
Sugarcane juice|D|70|G|||ganne ka ras
Coconut water|D|19|G|||nariyal pani
Nimbu pani|D|25|G|||lemonade shikanji
Sweet lassi|D|100|G|||
Salted lassi|D|60|G|||
Buttermilk|D|25|G|||chaas chhaas mattha
Jaljeera|D|20|G|||
Aam panna|D|50|G|||
Cola|D|42|G|||coke pepsi soft drink
Diet cola|D|0|G|||coke zero diet coke
Iced tea|D|30|G|||
Kombucha|D|15|G|||
Beer|D|43|G|||
Wine|D|85|C|||red wine white wine
Protein shake|D|400|P|30|scoop|whey
Apple|F|52|P|180|apple|
Banana|F|89|P|120|banana|kela
Orange|F|47|P|140|orange|santra
Mango|F|60|P|200|mango|aam
Papaya|F|43|B|||papita
Watermelon|F|30|B|||tarbooz
Grapes|F|69|B|||angoor
Pomegranate|F|83|B|||anar
Guava|F|68|P|100|guava|amrood
Pear|F|57|P|170|pear|nashpati
Chikoo|F|83|P|100|chikoo|sapota
Pineapple|F|50|B|||ananas
Strawberries|F|32|B|||
Kiwi|F|61|P|75|kiwi|
Muskmelon|F|34|B|||kharbuja
Fruit chaat|F|60|B|||fruit salad
Dates|F|280|P|8|date|khajoor
Raisins|F|300|T|||kishmish
Almonds|F|580|P|1.2|almond|badam
Walnuts|F|654|P|5|walnut|akhrot
Cashews|F|553|P|1.5|cashew|kaju
Pistachios|F|560|P|0.7|pistachio|pista
Mixed nuts|F|600|P|30|handful|dry fruits
Peanut butter|F|590|T|||
Chia seeds|F|486|T|||
Flax seeds|F|534|T|||alsi
Greek salad|S|95|B|||feta
Caesar salad|S|150|B|||
Chicken caesar salad|S|160|B|||
Green salad (no dressing)|S|20|B|||lettuce garden
Green salad with vinaigrette|S|70|B|||
Sprouts salad|S|80|B|||
Chickpea salad|S|140|B|||chana
Quinoa salad|S|130|B|||
Pasta salad|S|160|B|||
Cobb salad|S|170|B|||
Grilled chicken salad|S|110|B|||
Tuna salad|S|130|B|||
Paneer salad|S|150|B|||
Russian salad|S|180|B|||
Caprese salad|S|170|B|||mozzarella tomato
Waldorf salad|S|160|B|||
Coleslaw|S|150|B|||
Corn salad|S|100|B|||
Beetroot salad|S|50|B|||chukandar
Cucumber salad|S|30|B|||kheera
Tofu salad|S|100|B|||
Egg salad|S|160|B|||
Watermelon feta salad|S|70|B|||
Asian sesame salad|S|90|B|||
Mexican bean salad|S|130|B|||
Avocado salad|S|140|B|||
Lentil salad|S|120|B|||
Thai papaya salad|S|60|B|||som tam
Olive oil|S|884|T|||dressing
Mayonnaise|S|680|T|||mayo
Ranch dressing|S|430|T|||
Honey mustard dressing|S|300|T|||
Balsamic vinaigrette|S|290|T|||
Hummus|S|166|T|||
Feta cheese|S|264|X|Small serving:30;Large serving:60||
Pasta in red sauce|T|140|S|||arrabbiata penne tomato
Pasta in white sauce|T|190|S|||alfredo
Pink sauce pasta|T|165|S|||
Pesto pasta|T|200|S|||
Spaghetti aglio olio|T|180|S|||
Spaghetti bolognese|T|150|S|||meat sauce
Mac and cheese|T|160|S|||macaroni
Fettuccine alfredo|T|200|S|||
Spaghetti carbonara|T|210|S|||
Ravioli|T|180|S|||
Gnocchi|T|150|S|||
Mushroom risotto|T|140|B|||
Veg lasagna|T|140|P|250|slice|lasagne
Chicken lasagna|T|160|P|250|slice|lasagne
Margherita pizza|T|250|P|100|slice|
Veg pizza|T|240|P|110|slice|farmhouse
Paneer pizza|T|250|P|110|slice|
Chicken pizza|T|260|P|110|slice|
Pepperoni pizza|T|280|P|110|slice|
Thin crust pizza|T|260|P|80|slice|
Garlic bread|T|350|P|30|slice|
Cheesy garlic bread|T|330|P|40|slice|
Bruschetta|T|200|P|40|piece|
Focaccia|T|270|P|60|piece|
Calzone|T|250|P|250|calzone|
Arancini|T|260|P|50|ball|
Mozzarella sticks|T|300|P|20|stick|
Minestrone soup|T|40|B|||
Tiramisu|T|280|P|120|piece|
Panna cotta|T|220|P|120|cup|
Gelato|T|200|P|70|scoop|
Veg burger|O|230|P|150|burger|
Chicken burger|O|260|P|180|burger|
French fries|O|312|X|Small:80;Medium:115;Large:155||fries chips
Veg sandwich|O|170|P|150|sandwich|
Grilled cheese sandwich|O|300|P|130|sandwich|
Paneer sandwich|O|230|P|160|sandwich|
Chicken sandwich|O|220|P|180|sandwich|
Club sandwich|O|230|P|250|sandwich|
Veg wrap|O|190|P|200|wrap|
Chicken wrap|O|210|P|220|wrap|
White bread|O|265|P|25|slice|
Brown bread|O|250|P|28|slice|
Multigrain bread|O|250|P|30|slice|
Toast with butter|O|350|P|30|slice|
Peanut butter toast|O|380|P|45|slice|
Avocado toast|O|220|P|100|slice|
Oats with milk|O|100|B|||porridge oatmeal
Overnight oats|O|140|B|||
Cornflakes with milk|O|95|B|||cereal
Muesli with milk|O|110|B|||cereal
Granola|O|470|X|¼ cup:30;½ cup:60||
Pancake|O|230|P|60|pancake|
Waffle|O|290|P|75|waffle|
French toast|O|230|P|65|slice|
Boiled egg|O|155|P|50|egg|anda
Omelette|O|170|P|120|2-egg omelette|omelet anda
Scrambled eggs|O|165|P|60|egg|
Poached egg|O|143|P|50|egg|
Egg white|O|52|P|33|egg white|
Grilled chicken breast|O|165|P|120|breast|
Tofu|O|76|X|50 g:50;100 g:100;150 g:150||
Paneer (raw)|O|265|X|50 g:50;100 g:100||cottage cheese
Greek yogurt|O|97|X|Small cup:100;Large cup:170||
Flavoured yogurt|O|100|X|Small cup:100;Large cup:170||
Boiled sweet corn|O|96|X|Small cup:100;Large cup:200||bhutta
Cheese slice|O|300|P|20|slice|
Veg fried rice|O|160|B|||chinese
Chicken fried rice|O|175|B|||chinese
Hakka noodles|O|160|B|||chowmein chinese
Chicken chow mein|O|170|B|||noodles chinese
Schezwan noodles|O|180|B|||chinese
Veg manchurian|O|150|B|||chinese gravy
Chilli paneer|O|230|B|||chinese
Chilli chicken|O|220|B|||chinese
Spring roll|O|250|P|50|roll|chinese
Instant noodles|O|443|P|70|packet|maggi
Sushi|O|150|P|30|piece|
Burrito bowl|O|150|B|||
Tacos|O|220|P|80|taco|
Nachos with cheese|O|330|X|Small plate:100;Large plate:200||
Quesadilla|O|280|P|150|quesadilla|
Tomato soup|O|50|B|||
Cream of mushroom soup|O|70|B|||
Chicken clear soup|O|30|B|||
Hot and sour soup|O|40|B|||
Sweet corn soup|O|60|B|||
Manchow soup|O|45|B|||
Lentil soup|O|70|B|||dal shorba
Pumpkin soup|O|50|B|||
Potato chips|N|536|X|Handful:15;Small pack (30 g):30;Medium pack (52 g):52||lays crisps
Kurkure|N|550|X|Handful:15;Small pack (30 g):30;Medium pack (75 g):75||
Popcorn|N|480|X|Small tub:30;Medium tub:60;Large tub:90||
Marie biscuit|N|440|P|7|biscuit|
Digestive biscuit|N|480|P|15|biscuit|
Cream biscuit|N|480|P|11|biscuit|oreo bourbon
Cookie|N|490|P|15|cookie|good day
Rusk|N|410|P|10|rusk|toast
Dark chocolate|W|550|P|10|square|
Milk chocolate|W|535|X|1 square:6;Small bar (13 g):13;Regular bar (50 g):50||dairy milk
Protein bar|N|350|P|60|bar|
Granola bar|N|450|P|40|bar|
Ice cream|W|207|P|65|scoop|
Cake|W|350|P|80|slice|
Pastry|W|330|P|90|pastry|
Brownie|W|450|P|60|brownie|
Donut|W|420|P|60|donut|doughnut
Muffin|W|380|P|100|muffin|cupcake
`;

/* WORKOUTS
   t: tread (distance/time + speed + incline, ACSM equations) · met (minutes + intensity, mets [light, moderate, vigorous])
      lift (weight × reps × sets; rom metres, met) · bw (bodyweight reps; bw = share of body moved, s = seconds per rep)
      hold (seconds × sets) */
window.WORKOUTS = [
  { n: 'Treadmill incline walk', c: 'Cardio', t: 'tread', run: false, speed: 5, incline: 5 },
  { n: 'Treadmill walk', c: 'Cardio', t: 'tread', run: false, speed: 5, incline: 0 },
  { n: 'Walking (outdoor)', c: 'Cardio', t: 'tread', run: false, speed: 4.5, incline: 0 },
  { n: 'Brisk walk', c: 'Cardio', t: 'tread', run: false, speed: 6, incline: 0 },
  { n: 'Jogging', c: 'Cardio', t: 'tread', run: true, speed: 8, incline: 0 },
  { n: 'Running', c: 'Cardio', t: 'tread', run: true, speed: 10, incline: 0 },
  { n: 'Treadmill run', c: 'Cardio', t: 'tread', run: true, speed: 9, incline: 1 },
  { n: 'Cycling (outdoor)', c: 'Cardio', t: 'met', mets: [4, 6.8, 10] },
  { n: 'Stationary bike', c: 'Cardio', t: 'met', mets: [3.5, 6.8, 8.8], a: 'cycle' },
  { n: 'Spinning class', c: 'Cardio', t: 'met', mets: [6.8, 8.5, 10] },
  { n: 'Elliptical', c: 'Cardio', t: 'met', mets: [4, 5, 7], a: 'cross trainer' },
  { n: 'Rowing machine', c: 'Cardio', t: 'met', mets: [4.8, 7, 8.5] },
  { n: 'Stair climber', c: 'Cardio', t: 'met', mets: [5, 8.8, 9], a: 'stairmaster' },
  { n: 'Climbing stairs', c: 'Cardio', t: 'met', mets: [4, 8, 8.8] },
  { n: 'Skipping rope', c: 'Cardio', t: 'met', mets: [8.8, 11.8, 12.3], a: 'jump rope' },
  { n: 'Swimming', c: 'Cardio', t: 'met', mets: [5.8, 8.3, 9.8] },
  { n: 'HIIT', c: 'Cardio', t: 'met', mets: [6, 8, 10] },
  { n: 'Circuit training', c: 'Cardio', t: 'met', mets: [4.3, 6, 8] },
  { n: 'CrossFit', c: 'Cardio', t: 'met', mets: [5.6, 8, 9] },
  { n: 'Zumba', c: 'Cardio', t: 'met', mets: [5, 6.5, 8], a: 'dance' },
  { n: 'Aerobics', c: 'Cardio', t: 'met', mets: [5, 7.3, 8] },
  { n: 'Dancing', c: 'Cardio', t: 'met', mets: [3, 4.5, 5.5] },
  { n: 'Boxing (bag)', c: 'Cardio', t: 'met', mets: [5.5, 7.8, 9.5] },
  { n: 'Kickboxing', c: 'Cardio', t: 'met', mets: [5.5, 7.8, 10] },
  { n: 'Hiking', c: 'Cardio', t: 'met', mets: [5.3, 6, 7.8], a: 'trek' },
  { n: 'Trampoline', c: 'Cardio', t: 'met', mets: [3.5, 4.5, 6] },
  { n: 'Yoga (hatha)', c: 'Yoga & more', t: 'met', mets: [2.3, 2.5, 4] },
  { n: 'Power yoga', c: 'Yoga & more', t: 'met', mets: [3.3, 4, 5] },
  { n: 'Surya namaskar', c: 'Yoga & more', t: 'met', mets: [3.3, 4, 5.5], a: 'sun salutation' },
  { n: 'Pilates', c: 'Yoga & more', t: 'met', mets: [2.8, 3, 4] },
  { n: 'Stretching', c: 'Yoga & more', t: 'met', mets: [2.3, 2.3, 2.8] },
  { n: 'House cleaning', c: 'Yoga & more', t: 'met', mets: [2.8, 3.5, 4] },
  { n: 'Gardening', c: 'Yoga & more', t: 'met', mets: [3.5, 3.8, 4.5] },
  { n: 'Badminton', c: 'Sports', t: 'met', mets: [4.5, 5.5, 7] },
  { n: 'Tennis', c: 'Sports', t: 'met', mets: [5, 7.3, 8] },
  { n: 'Pickleball', c: 'Sports', t: 'met', mets: [4, 4.5, 6] },
  { n: 'Table tennis', c: 'Sports', t: 'met', mets: [4, 4, 5] },
  { n: 'Squash', c: 'Sports', t: 'met', mets: [7.3, 10, 12] },
  { n: 'Football', c: 'Sports', t: 'met', mets: [7, 8, 10], a: 'soccer' },
  { n: 'Basketball', c: 'Sports', t: 'met', mets: [6, 6.5, 8] },
  { n: 'Volleyball', c: 'Sports', t: 'met', mets: [3, 4, 6] },
  { n: 'Cricket', c: 'Sports', t: 'met', mets: [4.8, 4.8, 6] },
  { n: 'Lat pulldown', c: 'Strength', t: 'lift', rom: 0.6, met: 3.5 },
  { n: 'Seated cable row', c: 'Strength', t: 'lift', rom: 0.45, met: 3.5 },
  { n: 'Dumbbell row', c: 'Strength', t: 'lift', rom: 0.45, met: 4 },
  { n: 'Barbell row', c: 'Strength', t: 'lift', rom: 0.45, met: 5 },
  { n: 'T-bar row', c: 'Strength', t: 'lift', rom: 0.45, met: 5 },
  { n: 'Face pull', c: 'Strength', t: 'lift', rom: 0.4, met: 3.5 },
  { n: 'Bench press', c: 'Strength', t: 'lift', rom: 0.4, met: 5 },
  { n: 'Incline bench press', c: 'Strength', t: 'lift', rom: 0.4, met: 5 },
  { n: 'Dumbbell chest press', c: 'Strength', t: 'lift', rom: 0.4, met: 5 },
  { n: 'Chest press machine', c: 'Strength', t: 'lift', rom: 0.4, met: 4 },
  { n: 'Cable fly', c: 'Strength', t: 'lift', rom: 0.5, met: 3.5 },
  { n: 'Pec deck', c: 'Strength', t: 'lift', rom: 0.5, met: 3.5, a: 'butterfly' },
  { n: 'Shoulder press', c: 'Strength', t: 'lift', rom: 0.5, met: 4, a: 'overhead press' },
  { n: 'Arnold press', c: 'Strength', t: 'lift', rom: 0.5, met: 4 },
  { n: 'Lateral raise', c: 'Strength', t: 'lift', rom: 0.5, met: 3.5, a: 'side raise' },
  { n: 'Front raise', c: 'Strength', t: 'lift', rom: 0.5, met: 3.5 },
  { n: 'Upright row', c: 'Strength', t: 'lift', rom: 0.4, met: 3.5 },
  { n: 'Shrugs', c: 'Strength', t: 'lift', rom: 0.1, met: 3.5 },
  { n: 'Bicep curl', c: 'Strength', t: 'lift', rom: 0.4, met: 3.5, a: 'biceps' },
  { n: 'Hammer curl', c: 'Strength', t: 'lift', rom: 0.4, met: 3.5 },
  { n: 'Preacher curl', c: 'Strength', t: 'lift', rom: 0.4, met: 3.5 },
  { n: 'Tricep pushdown', c: 'Strength', t: 'lift', rom: 0.35, met: 3.5, a: 'triceps' },
  { n: 'Overhead tricep extension', c: 'Strength', t: 'lift', rom: 0.4, met: 3.5 },
  { n: 'Skull crushers', c: 'Strength', t: 'lift', rom: 0.35, met: 3.5 },
  { n: 'Tricep kickbacks', c: 'Strength', t: 'lift', rom: 0.3, met: 3.5 },
  { n: 'Barbell squat', c: 'Strength', t: 'lift', rom: 0.6, met: 6 },
  { n: 'Smith machine squat', c: 'Strength', t: 'lift', rom: 0.55, met: 5 },
  { n: 'Goblet squat', c: 'Strength', t: 'lift', rom: 0.55, met: 5 },
  { n: 'Leg press', c: 'Strength', t: 'lift', rom: 0.5, met: 5 },
  { n: 'Leg extension', c: 'Strength', t: 'lift', rom: 0.4, met: 3.5 },
  { n: 'Leg curl', c: 'Strength', t: 'lift', rom: 0.4, met: 3.5, a: 'hamstring' },
  { n: 'Deadlift', c: 'Strength', t: 'lift', rom: 0.6, met: 6 },
  { n: 'Romanian deadlift', c: 'Strength', t: 'lift', rom: 0.5, met: 5, a: 'rdl' },
  { n: 'Hip thrust', c: 'Strength', t: 'lift', rom: 0.3, met: 5 },
  { n: 'Weighted glute bridge', c: 'Strength', t: 'lift', rom: 0.25, met: 4 },
  { n: 'Dumbbell lunges', c: 'Strength', t: 'lift', rom: 0.5, met: 5 },
  { n: 'Bulgarian split squat', c: 'Strength', t: 'lift', rom: 0.5, met: 5 },
  { n: 'Weighted step-ups', c: 'Strength', t: 'lift', rom: 0.45, met: 5 },
  { n: 'Calf raises', c: 'Strength', t: 'lift', rom: 0.1, met: 3.5 },
  { n: 'Hip abductor machine', c: 'Strength', t: 'lift', rom: 0.2, met: 3.5, a: 'abduction' },
  { n: 'Hip adductor machine', c: 'Strength', t: 'lift', rom: 0.2, met: 3.5, a: 'adduction' },
  { n: 'Kettlebell swing', c: 'Strength', t: 'lift', rom: 0.8, met: 8 },
  { n: 'Cable crunch', c: 'Strength', t: 'lift', rom: 0.3, met: 3.5 },
  { n: 'Push-ups', c: 'Bodyweight', t: 'bw', rom: 0.3, bw: 0.64, met: 3.8, s: 3, a: 'pushups' },
  { n: 'Knee push-ups', c: 'Bodyweight', t: 'bw', rom: 0.3, bw: 0.49, met: 3.5, s: 3 },
  { n: 'Bodyweight squats', c: 'Bodyweight', t: 'bw', rom: 0.5, bw: 0.8, met: 5, s: 3 },
  { n: 'Lunges', c: 'Bodyweight', t: 'bw', rom: 0.45, bw: 0.8, met: 4, s: 3 },
  { n: 'Jump squats', c: 'Bodyweight', t: 'bw', rom: 0.5, bw: 0.8, met: 8, s: 2 },
  { n: 'Burpees', c: 'Bodyweight', t: 'bw', rom: 0.8, bw: 0.8, met: 8, s: 3 },
  { n: 'Jumping jacks', c: 'Bodyweight', t: 'bw', rom: 0.1, bw: 1, met: 8, s: 1 },
  { n: 'Mountain climbers', c: 'Bodyweight', t: 'bw', rom: 0.1, bw: 0.3, met: 8, s: 1 },
  { n: 'High knees', c: 'Bodyweight', t: 'bw', rom: 0.15, bw: 0.3, met: 8, s: 1 },
  { n: 'Box jumps', c: 'Bodyweight', t: 'bw', rom: 0.5, bw: 1, met: 8, s: 3 },
  { n: 'Crunches', c: 'Bodyweight', t: 'bw', rom: 0.2, bw: 0.3, met: 3, s: 2 },
  { n: 'Sit-ups', c: 'Bodyweight', t: 'bw', rom: 0.3, bw: 0.5, met: 3.8, s: 3 },
  { n: 'Bicycle crunches', c: 'Bodyweight', t: 'bw', rom: 0.15, bw: 0.3, met: 3.8, s: 1.5 },
  { n: 'Russian twists', c: 'Bodyweight', t: 'bw', rom: 0.1, bw: 0.3, met: 3.8, s: 1.5 },
  { n: 'Leg raises', c: 'Bodyweight', t: 'bw', rom: 0.3, bw: 0.35, met: 3, s: 3 },
  { n: 'Glute bridges', c: 'Bodyweight', t: 'bw', rom: 0.25, bw: 0.5, met: 3.5, s: 2 },
  { n: 'Donkey kicks', c: 'Bodyweight', t: 'bw', rom: 0.2, bw: 0.2, met: 3, s: 2 },
  { n: 'Fire hydrants', c: 'Bodyweight', t: 'bw', rom: 0.15, bw: 0.2, met: 3, s: 2 },
  { n: 'Superman', c: 'Bodyweight', t: 'bw', rom: 0.15, bw: 0.3, met: 3, s: 3 },
  { n: 'Pull-ups', c: 'Bodyweight', t: 'bw', rom: 0.5, bw: 0.95, met: 8, s: 3, a: 'pullups' },
  { n: 'Chin-ups', c: 'Bodyweight', t: 'bw', rom: 0.5, bw: 0.95, met: 8, s: 3 },
  { n: 'Dips', c: 'Bodyweight', t: 'bw', rom: 0.35, bw: 0.9, met: 5, s: 3 },
  { n: 'Step-ups', c: 'Bodyweight', t: 'bw', rom: 0.4, bw: 1, met: 5, s: 2 },
  { n: 'Plank', c: 'Bodyweight', t: 'hold', met: 3.8 },
  { n: 'Side plank', c: 'Bodyweight', t: 'hold', met: 3.8 },
  { n: 'Wall sit', c: 'Bodyweight', t: 'hold', met: 4 }
];
