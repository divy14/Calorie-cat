/* Food + workout library.
   FOOD row: "Name|cat|kcal per 100 g (or 100 ml)|unit|piece grams or custom portions|piece label|search aliases|protein g per 100 g"
   cat:  I Indian · S Salads · T Italian · N Snacks · W Sweets · D Drinks · F Fruits & nuts · O Other
   unit: B bowl (150/250/350 g) · P piece (w grams; small/normal/large) · C cup (100/150/250 ml)
         G glass (200/250/350 ml) · S plate (200/300/400 g) · T spoon (5 g tsp / 15 g tbsp)
         X custom portions: "Label:grams;Label:grams" · Q protein shake builder
   Values are typical home/restaurant estimates — approx by design. */
window.FOOD_ROWS = `
Roti|I|264|P|40|roti|chapati phulka fulka|9.5
Roti with ghee|I|300|P|45|roti|chapati chapatti|8.5
Phulka|I|260|P|30|phulka|roti fulka|9.5
Tandoori roti|I|270|P|60|roti||9
Missi roti|I|280|P|50|roti||11
Bajra roti|I|300|P|50|roti|bajre ki roti millet|9
Makki ki roti|I|300|P|60|roti|corn roti maize|7
Jowar roti|I|290|P|45|roti|bhakri|9
Plain paratha|I|300|P|80|paratha|parantha|7.5
Aloo paratha|I|230|P|120|paratha|parantha potato|5.5
Gobi paratha|I|220|P|120|paratha|parantha cauliflower|5.5
Paneer paratha|I|250|P|130|paratha|parantha|9
Methi thepla|I|300|P|50|thepla||8
Lachha paratha|I|330|P|90|paratha|laccha|7
Plain naan|I|290|P|90|naan|nan|9
Butter naan|I|320|P|100|naan|nan|8.5
Garlic naan|I|310|P|100|naan|nan|8.5
Kulcha|I|300|P|80|kulcha|amritsari|8
Puri|I|380|P|25|puri|poori|7
Bhatura|I|360|P|80|bhatura|bhature|8
Steamed rice|I|130|B|||chawal plain rice white rice|2.7
Jeera rice|I|160|B|||chawal|3
Brown rice|I|120|B||||2.6
Veg pulao|I|150|B|||pulav|3.2
Veg biryani|I|170|S|||biriyani|3.8
Chicken biryani|I|190|S|||biriyani|8.5
Mutton biryani|I|210|S|||biriyani|8.5
Egg biryani|I|180|S|||biriyani|6
Curd rice|I|130|B|||dahi chawal thayir sadam|3.5
Lemon rice|I|170|B|||chitranna|3
Khichdi|I|120|B|||khichri|4.5
Dal khichdi|I|125|B|||khichri|5
Rajma chawal|I|140|B|||rajma rice|5
Chole chawal|I|150|B|||chana rice|5
Kadhi chawal|I|120|B|||kadhi rice|3.5
Dal tadka|I|110|B|||daal|6
Dal fry|I|120|B|||daal|6
Dal makhani|I|150|B|||daal|6
Moong dal|I|95|B|||daal|6.5
Masoor dal|I|100|B|||daal|6.5
Toor dal|I|105|B|||arhar daal|6
Chana dal|I|120|B|||daal|7
Sambar|I|70|B|||sambhar|3
Rasam|I|35|B||||1
Rajma|I|140|B|||rajma curry kidney beans|7
Chole|I|150|B|||chana masala chickpea curry|7
Kadhi pakora|I|110|B|||kadhi|3.5
Lobia curry|I|120|B|||black eyed beans|6.5
Paneer butter masala|I|230|B|||paneer makhani|8
Palak paneer|I|160|B||||7
Kadai paneer|I|200|B|||karahi|9
Matar paneer|I|170|B|||mutter|7.5
Shahi paneer|I|240|B||||8
Paneer bhurji|I|230|B||||13
Paneer tikka|I|220|P|30|piece||15
Aloo gobi|I|110|B|||sabzi|2.5
Aloo matar|I|115|B|||sabzi|3
Bhindi masala|I|120|B|||okra sabzi|2.5
Baingan bharta|I|100|B|||brinjal|2
Mix veg|I|100|B|||sabzi mixed vegetable|2.5
Jeera aloo|I|140|B|||sabzi potato|2
Dum aloo|I|150|B||||2.5
Malai kofta|I|230|B||||5
Methi malai matar|I|190|B||||5
Lauki sabzi|I|60|B|||bottle gourd ghiya|1
Tinda sabzi|I|60|B||||1
Cabbage sabzi|I|80|B|||patta gobi|1.5
Beans poriyal|I|90|B|||sabzi|2.5
Avial|I|110|B||||2.5
Veg kurma|I|140|B|||korma|3
Soya chunks curry|I|130|B|||nutrela|10
Mushroom masala|I|110|B||||3
Navratan korma|I|180|B||||4.5
Kaju curry|I|260|B|||cashew|6
Sarson ka saag|I|100|B||||3
Butter chicken|I|200|B|||murgh makhani|13
Chicken curry|I|160|B||||14
Chicken tikka masala|I|180|B||||13
Kadai chicken|I|170|B|||karahi|15
Chicken tikka|I|165|P|35|piece||25
Tandoori chicken|I|160|P|120|leg piece||25
Chicken 65|I|250|B||||20
Chicken korma|I|190|B||||13
Egg curry|I|140|B|||anda curry|8
Egg bhurji|I|180|B|||anda bhurji scrambled|11
Fish curry|I|130|B||||13
Fish fry|I|220|P|80|piece||20
Prawn curry|I|140|B|||shrimp|13
Mutton curry|I|200|B|||rogan josh goat|14
Keema|I|220|B|||kheema mince|15
Idli|I|145|P|40|idli||4.5
Plain dosa|I|210|P|80|dosa||4
Masala dosa|I|190|P|180|dosa||4
Rava dosa|I|220|P|100|dosa||4
Uttapam|I|170|P|150|uttapam|uthappam|4.5
Medu vada|I|300|P|50|vada|vadai|8
Upma|I|140|B|||rava upma|3.5
Pongal|I|140|B||||4.5
Appam|I|170|P|60|appam||3
Pesarattu|I|170|P|100|pesarattu||8
Neer dosa|I|140|P|50|dosa||2.5
Poha|I|130|B|||pohe|2.5
Sabudana khichdi|I|190|B|||sago|2.5
Besan chilla|I|190|P|80|chilla|cheela|10
Moong dal chilla|I|160|P|80|chilla|cheela|10
Dhokla|I|160|P|30|piece|khaman|7
Sprouts chaat|I|80|B|||moong sprouts|6
Oats upma|I|100|B||||3.5
Vermicelli upma|I|140|B|||seviyan|3.5
Pav bhaji|I|160|S||||4
Chole bhature|I|250|S||||7
Aloo puri|I|220|S||||4.5
Samosa|N|310|P|60|samosa||5
Kachori|N|400|P|60|kachori||7
Pakora|N|320|P|20|piece|bhajiya pakoda bhaji|7
Vada pav|N|250|P|130|vada pav|wada pav|6
Pani puri|N|170|P|18|piece|golgappa puchka|4
Bhel puri|N|180|B|||bhelpuri|5
Sev puri|N|250|P|25|piece||5
Dahi puri|N|200|P|30|piece||4.5
Aloo tikki|N|220|P|60|tikki||4
Dabeli|N|250|P|120|dabeli||5
Veg kathi roll|N|210|P|180|roll|frankie|6
Chicken roll|N|230|P|200|roll|kathi frankie|11
Veg momos (steamed)|N|160|P|25|momo|dumpling|5
Chicken momos (steamed)|N|180|P|25|momo|dumpling|9
Fried momos|N|270|P|25|momo|dumpling|6
Khandvi|N|160|P|20|piece||7
Bhujia namkeen|N|540|P|30|handful|mixture sev|14
Mathri|N|500|P|15|mathri||8
Roasted chana|N|360|P|30|handful|chickpeas|20
Roasted makhana|N|370|P|10|handful|fox nuts lotus seeds|9.7
Murmura|N|400|P|15|handful|puffed rice|6.5
Chakli|N|500|P|15|piece|murukku|8
Khakhra|N|400|P|15|khakhra||12
Roasted peanuts|N|580|P|30|handful|moongfali|26
Banana chips|N|520|P|30|handful||2.3
Peanut chikki|N|500|P|25|piece||13
Gulab jamun|W|300|P|50|piece||4
Rasgulla|W|186|P|50|piece|rosogolla|4
Jalebi|W|380|P|30|piece||2
Kaju katli|W|450|P|13|piece|kaju barfi|8
Besan ladoo|W|450|P|40|ladoo|laddu|8
Barfi|W|400|P|30|piece|burfi|9
Kheer|W|150|B|||rice pudding|4
Gajar halwa|W|260|B|||carrot halwa|4
Suji halwa|W|300|B|||sooji sheera|3.5
Rasmalai|W|200|P|60|piece||6
Shrikhand|W|250|B||||6
Kulfi|W|250|P|70|kulfi||5
Mysore pak|W|500|P|30|piece||5
Payasam|W|160|B||||3.5
Sandesh|W|300|P|30|piece||9
Plain curd|I|60|B|||dahi yogurt|3.5
Raita|I|70|B||||3
Boondi raita|I|110|B||||4
Roasted papad|I|300|P|12|papad|papadum|20
Fried papad|I|500|P|12|papad|papadum|15
Pickle|I|250|T|||achar|1.5
Green chutney|I|60|T|||pudina hari|2
Ghee|I|900|T||||0
Butter|O|717|T|||amul|0.9
Kachumber salad|S|25|B|||onion tomato cucumber|1
Masala chai|D|50|C|||tea chai with sugar|1.8
Chai (less sugar)|D|40|C|||tea|1.8
Chai (no sugar)|D|30|C|||tea|1.8
Black coffee|D|2|C|||americano|0.3
Filter coffee|D|60|C|||south indian coffee|2
Coffee with milk|D|50|C|||nescafe|1.8
Cappuccino|D|45|C||||2.5
Latte|D|54|C||||3
Green tea|D|1|C||||0
Hot chocolate|D|80|C||||3
Toned milk|D|58|G|||doodh|3.1
Full cream milk|D|66|G|||doodh|3.2
Haldi doodh|D|80|G|||turmeric milk|3.1
Cold coffee|D|90|G||||3
Mango shake|D|110|G||||2.5
Banana shake|D|95|G||||3
Smoothie|D|70|G||||2
Orange juice (fresh)|D|45|G||||0.7
Sugarcane juice|D|70|G|||ganne ka ras|0.2
Coconut water|D|19|G|||nariyal pani|0.7
Nimbu pani|D|25|G|||lemonade shikanji|0.1
Sweet lassi|D|100|G||||3
Salted lassi|D|60|G||||3
Buttermilk|D|25|G|||chaas chhaas mattha|1.5
Jaljeera|D|20|G||||0.3
Aam panna|D|50|G||||0.2
Cola|D|42|G|||coke pepsi soft drink|0
Diet cola|D|0|G|||coke zero diet coke|0
Iced tea|D|30|G||||0
Kombucha|D|15|G||||0
Beer|D|43|G||||0.5
Wine|D|85|C|||red wine white wine|0.1
Protein shake|D|0|Q|||whey protein powder shake scoop|0
Apple|F|52|P|180|apple||0.3
Banana|F|89|P|120|banana|kela|1.1
Orange|F|47|P|140|orange|santra|0.9
Mango|F|60|P|200|mango|aam|0.8
Papaya|F|43|B|||papita|0.5
Watermelon|F|30|B|||tarbooz|0.6
Grapes|F|69|B|||angoor|0.7
Pomegranate|F|83|B|||anar|1.7
Guava|F|68|P|100|guava|amrood|2.6
Pear|F|57|P|170|pear|nashpati|0.4
Chikoo|F|83|P|100|chikoo|sapota|0.4
Pineapple|F|50|B|||ananas|0.5
Strawberries|F|32|B||||0.7
Kiwi|F|61|P|75|kiwi||1.1
Muskmelon|F|34|B|||kharbuja|0.8
Fruit chaat|F|60|B|||fruit salad|0.8
Dates|F|280|P|8|date|khajoor|2.5
Raisins|F|300|T|||kishmish|3
Almonds|F|580|P|1.2|almond|badam|21
Walnuts|F|654|P|5|walnut|akhrot|15
Cashews|F|553|P|1.5|cashew|kaju|18
Pistachios|F|560|P|0.7|pistachio|pista|20
Mixed nuts|F|600|P|30|handful|dry fruits|18
Peanut butter|F|590|T||||25
Chia seeds|F|486|T||||17
Flax seeds|F|534|T|||alsi|18
Greek salad|S|95|B|||feta|3
Caesar salad|S|150|B||||4.5
Chicken caesar salad|S|160|B||||9
Green salad (no dressing)|S|20|B|||lettuce garden|1.2
Green salad with vinaigrette|S|70|B||||1.2
Sprouts salad|S|80|B||||5
Chickpea salad|S|140|B|||chana|6
Quinoa salad|S|130|B||||4
Pasta salad|S|160|B||||4
Cobb salad|S|170|B||||9
Grilled chicken salad|S|110|B||||11
Tuna salad|S|130|B||||10
Paneer salad|S|150|B||||8
Russian salad|S|180|B||||3
Caprese salad|S|170|B|||mozzarella tomato|10
Waldorf salad|S|160|B||||2.5
Coleslaw|S|150|B||||1.2
Corn salad|S|100|B||||2.5
Beetroot salad|S|50|B|||chukandar|1.5
Cucumber salad|S|30|B|||kheera|0.8
Tofu salad|S|100|B||||6
Egg salad|S|160|B||||9
Watermelon feta salad|S|70|B||||2.5
Asian sesame salad|S|90|B||||3
Mexican bean salad|S|130|B||||6
Avocado salad|S|140|B||||2.5
Lentil salad|S|120|B||||7
Thai papaya salad|S|60|B|||som tam|1.5
Olive oil|S|884|T|||dressing|0
Mayonnaise|S|680|T|||mayo|1
Ranch dressing|S|430|T||||1
Honey mustard dressing|S|300|T||||1
Balsamic vinaigrette|S|290|T||||0.3
Hummus|S|166|T||||8
Feta cheese|S|264|X|Small serving:30;Large serving:60|||14
Pasta in red sauce|T|140|S|||arrabbiata penne tomato|5
Pasta in white sauce|T|190|S|||alfredo|6
Pink sauce pasta|T|165|S||||5.5
Pesto pasta|T|200|S||||6
Spaghetti aglio olio|T|180|S||||5
Spaghetti bolognese|T|150|S|||meat sauce|8
Mac and cheese|T|160|S|||macaroni|7
Fettuccine alfredo|T|200|S||||7
Spaghetti carbonara|T|210|S||||9
Ravioli|T|180|S||||7
Gnocchi|T|150|S||||3.5
Mushroom risotto|T|140|B||||3
Veg lasagna|T|140|P|250|slice|lasagne|6
Chicken lasagna|T|160|P|250|slice|lasagne|10
Margherita pizza|T|250|P|100|slice||11
Veg pizza|T|240|P|110|slice|farmhouse|9.5
Paneer pizza|T|250|P|110|slice||11
Chicken pizza|T|260|P|110|slice||12
Pepperoni pizza|T|280|P|110|slice||12
Thin crust pizza|T|260|P|80|slice||11
Garlic bread|T|350|P|30|slice||8
Cheesy garlic bread|T|330|P|40|slice||11
Bruschetta|T|200|P|40|piece||5.5
Focaccia|T|270|P|60|piece||7
Calzone|T|250|P|250|calzone||11
Arancini|T|260|P|50|ball||6
Mozzarella sticks|T|300|P|20|stick||13
Minestrone soup|T|40|B||||1.5
Tiramisu|T|280|P|120|piece||4.5
Panna cotta|T|220|P|120|cup||3
Gelato|T|200|P|70|scoop||4
Veg burger|O|230|P|150|burger||6.5
Chicken burger|O|260|P|180|burger||12
French fries|O|312|X|Small:80;Medium:115;Large:155||fries chips|3.4
Veg sandwich|O|170|P|150|sandwich||5
Grilled cheese sandwich|O|300|P|130|sandwich||11
Paneer sandwich|O|230|P|160|sandwich||10
Chicken sandwich|O|220|P|180|sandwich||13
Club sandwich|O|230|P|250|sandwich||11
Veg wrap|O|190|P|200|wrap||5
Chicken wrap|O|210|P|220|wrap||11
White bread|O|265|P|25|slice||8
Brown bread|O|250|P|28|slice||9
Multigrain bread|O|250|P|30|slice||10
Toast with butter|O|350|P|30|slice||7
Peanut butter toast|O|380|P|45|slice||12
Avocado toast|O|220|P|100|slice||5
Oats with milk|O|100|B|||porridge oatmeal|4
Overnight oats|O|140|B||||6
Cornflakes with milk|O|95|B|||cereal|3
Muesli with milk|O|110|B|||cereal|4
Granola|O|470|X|¼ cup:30;½ cup:60|||10
Pancake|O|230|P|60|pancake||6
Waffle|O|290|P|75|waffle||7.5
French toast|O|230|P|65|slice||8
Boiled egg|O|155|P|50|egg|anda|13
Omelette|O|170|P|120|2-egg omelette|omelet anda|11
Scrambled eggs|O|165|P|60|egg||10
Poached egg|O|143|P|50|egg||12.5
Egg white|O|52|P|33|egg white||11
Grilled chicken breast|O|165|P|120|breast||31
Tofu|O|76|X|50 g:50;100 g:100;150 g:150|||8
Paneer (raw)|O|265|X|50 g:50;100 g:100||cottage cheese|18
Greek yogurt|O|97|X|Small cup:100;Large cup:170|||9
Flavoured yogurt|O|100|X|Small cup:100;Large cup:170|||3.5
Boiled sweet corn|O|96|X|Small cup:100;Large cup:200||bhutta|3.4
Cheese slice|O|300|P|20|slice||18
Veg fried rice|O|160|B|||chinese|3.5
Chicken fried rice|O|175|B|||chinese|7
Hakka noodles|O|160|B|||chowmein chinese|4
Chicken chow mein|O|170|B|||noodles chinese|8
Schezwan noodles|O|180|B|||chinese|4
Veg manchurian|O|150|B|||chinese gravy|3.5
Chilli paneer|O|230|B|||chinese|10
Chilli chicken|O|220|B|||chinese|15
Spring roll|O|250|P|50|roll|chinese|5
Instant noodles|O|443|P|70|packet|maggi|8.5
Sushi|O|150|P|30|piece||6
Burrito bowl|O|150|B||||7
Tacos|O|220|P|80|taco||9
Nachos with cheese|O|330|X|Small plate:100;Large plate:200|||8
Quesadilla|O|280|P|150|quesadilla||12
Tomato soup|O|50|B||||1
Cream of mushroom soup|O|70|B||||1.5
Chicken clear soup|O|30|B||||4
Hot and sour soup|O|40|B||||2
Sweet corn soup|O|60|B||||1.5
Manchow soup|O|45|B||||2
Lentil soup|O|70|B|||dal shorba|4.5
Pumpkin soup|O|50|B||||1
Potato chips|N|536|X|Handful:15;Small pack (30 g):30;Medium pack (52 g):52||lays crisps|6.5
Kurkure|N|550|X|Handful:15;Small pack (30 g):30;Medium pack (75 g):75|||6
Popcorn|N|480|X|Small tub:30;Medium tub:60;Large tub:90|||9
Marie biscuit|N|440|P|7|biscuit||7.5
Digestive biscuit|N|480|P|15|biscuit||7
Cream biscuit|N|480|P|11|biscuit|oreo bourbon|5
Cookie|N|490|P|15|cookie|good day|6
Rusk|N|410|P|10|rusk|toast|11
Dark chocolate|W|550|P|10|square||8
Milk chocolate|W|535|X|1 square:6;Small bar (13 g):13;Regular bar (50 g):50||dairy milk|7.5
Protein bar|N|350|P|60|bar||33
Granola bar|N|450|P|40|bar||8
Ice cream|W|207|P|65|scoop||3.5
Cake|W|350|P|80|slice||5
Pastry|W|330|P|90|pastry||4.5
Brownie|W|450|P|60|brownie||6
Donut|W|420|P|60|donut|doughnut|5
Muffin|W|380|P|100|muffin|cupcake|6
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
