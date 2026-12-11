
(function(){
"use strict";
/*__IMG__*/
/* ================= content ================= */
var CATS={
  music:{n:"Music",e:"music",c:"#E0408F",d:"songs, singers, bands and soundtracks across eras and styles"},
  movies:{n:"Movies",e:"film",c:"#C62839",d:"characters, plots, actors and famous moments from popular films"},
  tv:{n:"TV shows",e:"screen",c:"#7C4DFF",d:"popular series on TV and streaming, cartoons and anime"},
  sports:{n:"Pro sports",e:"sports",c:"#1B7F45",d:"the Green Bay Packers first, then the NFL, NBA, MLB and NHL"},
  animals:{n:"Animals",e:"paw",c:"#5A9A1F",d:"animals, insects, sea life, birds and dinosaurs"},
  games:{n:"Games",e:"dice",c:"#F08A00",d:"board games, card games, video games and toys"},
  sci:{n:"Science",e:"sci",c:"#0FA3B1",d:"the human body, space, weather, technology and how things work"},
  world:{n:"World",e:"world",c:"#2F80ED",d:"countries, states, cities, landmarks and maps"},
  history:{n:"History",e:"history",c:"#9A5B2E",d:"famous people, inventions, presidents and big events"},
  food:{n:"Food",e:"food",c:"#E2572B",d:"food, drinks, restaurants, candy and cooking"},
  riddles:{n:"Riddles",e:"keyic",c:"#B0379B",d:"riddles, trick questions and brain teasers; the question is the riddle and the choices are possible answers"},
  life:{n:"Smarts",e:"life",c:"#4B5BD6",d:"words, spelling, math, money and everyday know-how"}
};
var CAT_IDS=["music","movies","tv","sports","animals","games","sci","world","history","food","riddles","life"];
var TYPES={
  start:{n:"Start",e:"🏁"},
  bonus:{n:"Bonus",e:"🎁"},
  tod:{n:"Truth or dare",e:"flame"},
  wheel:{n:"Prize wheel",e:"wheel"},
  mystery:{n:"Mystery",e:"question"},
  challenge:{n:"Challenge",e:"flag"},
  duel:{n:"Duel",e:"swords"},
  act:{n:"Act it out",e:"face"},
  speed:{n:"Speed round",e:"bolt"},
  plinko:{n:"Plinko",e:"plinko"},
  know:{n:"Who knows who",e:"people"},
  vote:{n:"Most likely to",e:"hand"},
  hilo:{n:"High or low",e:"cardsic"},
  wordp:{n:"Word puzzle",e:"abc"},
  simon:{n:"Copy cat",e:"pads"},
  stopc:{n:"Stop the clock",e:"clock"},
  wyr:{n:"Would you rather",e:"scale"},
  closest:{n:"Closest guess",e:"target"},
  survey:{n:"Survey",e:"📊"},
  picture:{n:"Pictures",e:"🖼️"},
  nobrainer:{n:"No-brainer",e:"🧠"},
  bet:{n:"Big bet",e:"🎰"},
  free:{n:"Your pick",e:"⭐"}
};
var BOARD=[
  {t:"start"},{t:"cat",c:"music"},{t:"wheel"},{t:"cat",c:"animals"},{t:"wordp"},{t:"cat",c:"movies"},{t:"know"},{t:"cat",c:"sports"},{t:"mystery"},
  {t:"cat",c:"sci"},{t:"tod"},{t:"cat",c:"games"},{t:"simon"},{t:"cat",c:"tv"},{t:"plinko"},{t:"cat",c:"world"},{t:"picture"},{t:"cat",c:"food"},
  {t:"closest"},{t:"cat",c:"history"},{t:"speed"},{t:"cat",c:"riddles"},{t:"wheel"},{t:"cat",c:"life"},{t:"act"},{t:"vote"},{t:"survey"},
  {t:"stopc"},{t:"hilo"},{t:"mystery"},{t:"bet"},{t:"challenge"},{t:"wyr"},{t:"nobrainer"},{t:"picture"},{t:"duel"}
];
var CHARS=["e_crown","e_bolt","e_star","e_diamond","e_heart","e_spade","e_club","e_moon","e_sun","e_flame","e_anchor","e_rocket","e_shield","e_key","e_note","e_leaf"];
var WORTH={easy:100,medium:200,hard:300};
var LABEL={easy:"Easy",medium:"Medium",hard:"Hard"};

var BANK={
kid:{
"Animals":[
 ["What is the tallest animal in the world?","Giraffe","Elephant","Horse"],
 ["How many legs does a spider have?","8","6","10"],
 ["What is a baby dog called?","Puppy","Kitten","Cub"],
 ["Which animal sleeps hanging upside down?","Bat","Owl","Squirrel"]],
"Colors and shapes":[
 ["What color do you get when you mix red and yellow?","Orange","Green","Purple"],
 ["How many sides does a triangle have?","3","4","5"],
 ["What color do you get when you mix blue and yellow?","Green","Orange","Pink"],
 ["How many sides does a square have?","4","3","6"]],
"Numbers":[
 ["What is 5 + 3?","8","7","9"],
 ["What number comes right after 19?","20","18","21"],
 ["How many days are in a week?","7","5","10"],
 ["What is 10 take away 4?","6","5","7"]],
"Food":[
 ["What fruit do raisins come from?","Grapes","Plums","Blueberries"],
 ["What do bees make?","Honey","Milk","Jelly"],
 ["Which food comes from a chicken?","Eggs","Cheese","Apples"],
 ["What do you carve into a jack-o’-lantern?","A pumpkin","A carrot","A potato"]],
"Fairy tales":[
 ["Who left a glass slipper at the ball?","Cinderella","Snow White","Rapunzel"],
 ["How many little pigs built houses?","3","2","5"],
 ["What did Jack climb to reach the giant?","A beanstalk","A ladder","A mountain"],
 ["Who ate the porridge that was just right?","Goldilocks","Little Red Riding Hood","Gretel"]],
"Nature":[
 ["What season comes right after winter?","Spring","Summer","Fall"],
 ["What do caterpillars turn into?","Butterflies","Bees","Birds"],
 ["What is frozen water called?","Ice","Steam","Sand"],
 ["What can you see in the sky when it rains while the sun is out?","A rainbow","The moon","Snow"]],
"My body":[
 ["How many fingers do you have on two hands?","10","8","12"],
 ["What part of your body do you smell with?","Nose","Ears","Elbow"],
 ["What pumps blood around your body?","Heart","Stomach","Knees"],
 ["What do you use to chew your food?","Teeth","Eyebrows","Toes"]],
"Space and sky":[
 ["What planet do we live on?","Earth","Mars","Jupiter"],
 ["What gives us light during the day?","The Sun","The Moon","A comet"],
 ["What do astronauts ride into space?","A rocket","A submarine","A hot air balloon"],
 ["Which of these is the biggest?","The Sun","The Earth","The Moon"]]
},
teen:{
"Sports":[
 ["How many players does a soccer team have on the field at once?","11","9","10","12"],
 ["In basketball, how many points is a free throw worth?","1","2","3","4"],
 ["Which sport uses the words birdie and eagle for scores?","Golf","Tennis","Bowling","Baseball"]],
"Video games":[
 ["In Minecraft, which pickaxe is the weakest one that can mine diamonds?","Iron","Wooden","Stone","Gold"],
 ["Which company makes the Switch console?","Nintendo","Sony","Microsoft","Sega"],
 ["In Mario Kart, which item goes after the racer in first place?","Blue shell","Red shell","Green shell","Banana"]],
"Science":[
 ["What gas do plants take in from the air?","Carbon dioxide","Oxygen","Nitrogen","Helium"],
 ["What is the chemical symbol for gold?","Au","Ag","Go","Gd"],
 ["Which part of a cell is known as the powerhouse?","Mitochondria","Nucleus","Ribosome","Cell membrane"]],
"Geography":[
 ["What is the largest ocean on Earth?","Pacific","Atlantic","Indian","Arctic"],
 ["What is the capital of Australia?","Canberra","Sydney","Melbourne","Perth"],
 ["Which continent has the most countries?","Africa","Asia","Europe","South America"]],
"Space":[
 ["Which planet is the largest in our solar system?","Jupiter","Saturn","Neptune","Earth"],
 ["Which planet is closest to the Sun?","Mercury","Venus","Mars","Earth"],
 ["About how long does sunlight take to reach Earth?","8 minutes","8 seconds","8 hours","1 day"]],
"History":[
 ["In what year was the Declaration of Independence signed?","1776","1492","1812","1865"],
 ["Which ship sank on its first voyage in 1912?","Titanic","Lusitania","Mayflower","Bismarck"],
 ["Who was the first person to walk on the Moon?","Neil Armstrong","Buzz Aldrin","John Glenn","Yuri Gagarin"]],
"Movies and TV":[
 ["In Star Wars, who is Luke Skywalker’s father?","Darth Vader","Obi-Wan Kenobi","Yoda","Han Solo"],
 ["In the Harry Potter stories, what sport is played on broomsticks?","Quidditch","Gobstones","Wizard chess","Broomball"],
 ["What kind of animal is Simba in The Lion King?","Lion","Tiger","Cheetah","Leopard"]],
"Math and logic":[
 ["What is 12 × 12?","144","124","132","156"],
 ["How many degrees are in a right angle?","90","45","180","360"],
 ["What is the next prime number after 7?","11","9","10","13"]]
},
grown:{
"Movies and TV":[
 ["What is the name of the coffee shop in Friends?","Central Perk","Java Joe’s","The Grind","Monk’s Café"],
 ["In The Office, what paper company do the characters work for?","Dunder Mifflin","Initech","Vandelay Industries","Pied Piper"],
 ["Which 1975 movie made people afraid to go in the ocean?","Jaws","The Abyss","Piranha","Deep Blue Sea"]],
"Music":[
 ["Freddie Mercury was the lead singer of which band?","Queen","The Who","Led Zeppelin","Aerosmith"],
 ["How many strings does a standard guitar have?","6","4","5","8"],
 ["Which artist released the album 1989?","Taylor Swift","Katy Perry","Adele","Lady Gaga"]],
"Geography":[
 ["What is the smallest U.S. state by area?","Rhode Island","Delaware","Connecticut","Hawaii"],
 ["Which river carved the Grand Canyon?","Colorado River","Rio Grande","Snake River","Missouri River"],
 ["Which U.S. state has the longest coastline?","Alaska","Florida","California","Hawaii"]],
"Science":[
 ["What is the hardest natural substance?","Diamond","Quartz","Granite","Titanium"],
 ["How many bones are in the adult human body?","206","186","226","256"],
 ["What is the most common gas in Earth’s atmosphere?","Nitrogen","Oxygen","Carbon dioxide","Hydrogen"]],
"Food and drink":[
 ["Which pasta is shaped like little bow ties?","Farfalle","Penne","Fusilli","Orzo"],
 ["What is the most expensive spice in the world by weight?","Saffron","Vanilla","Cardamom","Cinnamon"],
 ["What is the main ingredient in hummus?","Chickpeas","Lentils","White beans","Peas"]],
"History":[
 ["In what year did World War II end?","1945","1918","1939","1950"],
 ["Who painted the ceiling of the Sistine Chapel?","Michelangelo","Leonardo da Vinci","Raphael","Donatello"],
 ["In what year did the Berlin Wall come down?","1989","1979","1985","1991"]],
"Sports":[
 ["Who is the Super Bowl trophy named after?","Vince Lombardi","George Halas","Pete Rozelle","Curly Lambeau"],
 ["How long is a marathon, in miles?","26.2","13.1","24","30"],
 ["How many holes are in a full round of golf?","18","9","12","21"]],
"Wisconsin":[
 ["What is the capital of Wisconsin?","Madison","Milwaukee","Green Bay","Appleton"],
 ["In what year were the Green Bay Packers founded?","1919","1909","1929","1939"],
 ["Which Great Lake borders Wisconsin to the east?","Lake Michigan","Lake Superior","Lake Huron","Lake Erie"],
 ["What is Wisconsin’s official state animal?","Badger","Wolf","Black bear","Moose"]],
"2010s throwbacks":[
 ["Which app, shut down in 2017, was known for 6-second looping videos?","Vine","Musical.ly","Snapchat","Periscope"],
 ["Which mobile game had people outside catching creatures in summer 2016?","Pokémon GO","Angry Birds","Clash of Clans","Temple Run"],
 ["Which viral 2014 challenge had people dumping cold water on their heads?","Ice Bucket Challenge","Mannequin Challenge","Harlem Shake","Planking"]],
"Internet and tech":[
 ["What does URL stand for?","Uniform Resource Locator","Universal Reference Link","Unified Routing Line","User Request Language"],
 ["Which company owns YouTube?","Google","Meta","Amazon","Microsoft"],
 ["What does GIF stand for?","Graphics Interchange Format","General Image File","Graphic Internet Frame","Grouped Image Format"]],
"90s and 2000s throwbacks":[
 ["Which handheld digital pet was a craze in the late 1990s?","Tamagotchi","Furby","Game Boy","Pogs"],
 ["In what year did the first iPhone come out?","2007","2003","2005","2009"],
 ["Which boy band sang Bye Bye Bye?","*NSYNC","Backstreet Boys","98 Degrees","O-Town"]],
"General knowledge":[
 ["How many teaspoons are in a tablespoon?","3","2","4","6"],
 ["How many U.S. senators are there?","100","50","102","435"],
 ["How many keys are on a standard piano?","88","76","92","100"]]
}
};



/* age ranges */
var BANDS=[{id:"k1",l:"Under 8",age:6,from:0},{id:"k2",l:"8 to 12",age:10,from:8},{id:"k3",l:"13 to 17",age:15,from:13},{id:"k4",l:"18 to 29",age:24,from:18},{id:"k5",l:"30 and up",age:40,from:30}];
var OLD_BANDS={b1:"k1",b2:"k2",b3:"k2",b4:"k3",b5:"k4",b6:"k5",b7:"k5",a5:"k1",a7:"k1",a9:"k2",a11:"k2",a14:"k3",a17:"k3",a25:"k4",a35:"k5",a45:"k5",a55:"k5",a65:"k5"};
function bandFor(age){var b=BANDS[0];BANDS.forEach(function(x){if(age>=x.from)b=x;});return b;}
function bandById(id){return BANDS.filter(function(b){return b.id===id;})[0]||BANDS[4];}

/* topics the question writer rotates through, so games don't keep circling the same ground */
var SUBS={   // "topic|youngest age|oldest age"
  music:["Disney songs|4","songs from movies|6","KPop Demon Hunters and K-pop|6","1990s hits|16","2000s hits|14","hip hop|13","heavy metal and hard rock|13","today’s pop stars|8","classic rock|16","musical instruments|4","one-hit wonders|25","country music|16","boy bands and girl groups|14","kids’ songs and nursery rhymes|4|8"],
  movies:["Disney animated movies|4","Pixar movies|4","The Lord of the Rings and The Hobbit|10","Star Wars|6","popular sports movies|10","crime and mob movies|17","Twilight|12","superhero movies|6","Harry Potter|8","blockbuster action movies|13","comedies|13","movie villains|8","DreamWorks and Illumination animated movies|4","hit movies of the 1980s and 1990s|25","famous movie lines|16"],
  tv:["Bluey|4","The Walking Dead|16","Breaking Bad|17","anime|10","Game of Thrones|17","Stranger Things|12","popular Netflix shows|13","popular Disney+ shows|6","popular HBO, Hulu and Prime Video shows|17","cartoons|4","sitcoms|14","game shows and reality TV|12","TV theme songs|16","hit TV of the 1990s and 2000s|25","kids’ TV shows|4|10"],
  sports:["the Green Bay Packers|4","Packers history and legends|12","the NFL|8","the NBA|8","Major League Baseball|8","the NHL|8","the Milwaukee Bucks and Brewers|10","Super Bowl history|12","sports rules and equipment|4","the Olympics|8","famous athletes|8","the Wisconsin Badgers and college sports|14","sports records|13"],
  animals:["pets|4","insects and bugs|4","sea creatures|4","dinosaurs|4","birds|4","jungle and safari animals|4","reptiles and amphibians|6","animal babies and families|4|9","animal records: fastest, biggest, oldest|8","Wisconsin wildlife|8","spiders and creepy crawlies|6","farm animals|4|8","strange animal facts|10"],
  games:["classic board games|6","card games|8","video games|6","Minecraft and Roblox|6|17","Nintendo and Mario|6","chess and checkers|8","playground and backyard games|4|10","Pokémon|6","puzzles and toys|4","party games|12","arcade and retro video games|16"],
  sci:["the human body|4","space and planets|4","weather|4","plants and trees|4","oceans|6","inventions and machines|8","kitchen chemistry|8","rocks, volcanoes and earthquakes|6","energy and electricity|8","the five senses|4|8","famous scientists|12","technology and computers|10","medicine and health|14"],
  world:["U.S. states and capitals|8","world capitals|12","famous landmarks|6","rivers, lakes and mountains|8","flags|8","languages and greetings|8","islands and oceans|8","famous cities|10","national parks|8","deserts, jungles and the poles|4","Wisconsin and the Midwest|8","world wonders|10","countries and continents|4"],
  history:["U.S. presidents|8","inventors and inventions|8","ancient Egypt, Greece and Rome|8","explorers|8","the American Revolution|10","the 1900s|14","famous firsts|8","kings, queens and castles|4","the space race|10","famous artists and writers|12","Wisconsin history|12","pirates, knights and cowboys|4","how people traveled long ago|4","holidays and how they started|6","pop culture of the 1980s, 1990s and 2000s|20"],
  food:["fruits and vegetables|4","candy and desserts|4","fast food and restaurants|8","pizza, burgers and tacos|4","cooking and baking|10","foods of the world|10","breakfast|4","Wisconsin foods: cheese, brats and custard|8","snacks and cereal|4","drinks|12","food brands and mascots|8","where food comes from|4|10","kitchen tools and terms|14"],
  riddles:["classic riddles|4","what-am-I riddles|4","trick questions|8","word puzzles|10","number puzzles|8","logic puzzles|12","rhymes and wordplay|4|9","lateral thinking puzzles|14"],
  life:["word meanings|8","spelling|6","math|4","money|6","holidays and traditions|4","cars and tools|12","things around the house|4","famous brands and logos|8","time, calendars and measurement|6","jobs people do|4","manners and common sense|4","colors, shapes and patterns|4|7","everyday technology|10","sayings and superstitions|12"]
};
function topicFor(cat,age){
  var ok=SUBS[cat].map(function(x){return x.split("|");}).filter(function(x){return age>=Number(x[1])&&(!x[2]||age<=Number(x[2]));});
  return (ok.length?rnd(ok):SUBS[cat][0].split("|"))[0];
}

/* built-in questions sorted by difficulty: tier -> category -> level -> [question, right answer, wrong answers...] */
var NB={
kid:{
 sci:{easy:[["Which animal has a long trunk?","Elephant","Giraffe","Zebra"],["What do plants need to grow?","Water and sunlight","Candy","Toys"]],
  medium:[["What do you call an animal that eats only plants?","Herbivore","Carnivore","Dinosaur"],["Which planet has big rings around it?","Saturn","Mars","Earth"]],
  hard:[["What is a baby frog called?","Tadpole","Cub","Calf"],["What kind of animal is a whale?","Mammal","Fish","Reptile"]]},
 world:{easy:[["Where do polar bears live?","Where it is icy and cold","In the desert","In the jungle"],["What do you call land with water all around it?","An island","A hill","A cave"]],
  medium:[["Which ocean is the biggest?","Pacific Ocean","Atlantic Ocean","Arctic Ocean"],["In which country are the great pyramids?","Egypt","Canada","Japan"]],
  hard:[["What is the tallest mountain in the world?","Mount Everest","Mount Rushmore","Pikes Peak"],["Which continent is also a country?","Australia","Africa","Europe"]]},
 screen:{easy:[["What kind of fish is Nemo?","Clownfish","Shark","Goldfish"],["Which instrument has black and white keys?","Piano","Drum","Trumpet"]],
  medium:[["In Toy Story, what kind of toy is Woody?","A cowboy","A robot","A dinosaur"],["How many strings does a violin have?","4","6","10"]],
  hard:[["In The Lion King, what is the name of Simba’s father?","Mufasa","Scar","Timon"],["What do you call the person who leads an orchestra?","Conductor","Captain","Pilot"]]},
 sports:{easy:[["Which sport uses a hoop and an orange ball?","Basketball","Golf","Hockey"],["In hide-and-seek, what does the seeker do first?","Count","Run","Hide"]],
  medium:[["How many bases are on a baseball field?","4","3","6"],["What do hockey players hit with their sticks?","A puck","A ball","A birdie"]],
  hard:[["How many players are on the court for one basketball team?","5","7","9"],["Which game has a king, a queen and pawns?","Chess","Checkers","Go Fish"]]},
 history:{easy:[["Who lives in a castle and wears a crown?","A king or queen","A pilot","A farmer"],["What did people use for light before light bulbs?","Candles","Flashlights","Televisions"]],
  medium:[["Which president is on the penny?","Abraham Lincoln","George Washington","Thomas Jefferson"],["Who were the first people to fly an airplane?","The Wright brothers","The Mario brothers","The Jonas brothers"]],
  hard:[["What ship did the Pilgrims sail on?","The Mayflower","The Titanic","The Santa Maria"],["In which country were the first Olympic Games held?","Greece","Mexico","China"]]},
 life:{easy:[["How many legs does a cat have?","4","2","6"],["What do we use to tell time?","A clock","A spoon","A pillow"]],
  medium:[["How many cents is a dime worth?","10","5","25"],["How many months are in a year?","12","10","7"]],
  hard:[["What is half of 20?","10","5","40"],["How many minutes are in one hour?","60","30","100"]]}
},
teen:{
 sci:{easy:[["What force pulls objects toward Earth?","Gravity","Magnetism","Friction","Inertia"],["What is H2O better known as?","Water","Salt","Oxygen","Peroxide"]],
  medium:[["What is the largest organ of the human body?","Skin","Liver","Brain","Lungs"],["What type of rock forms from cooled lava?","Igneous","Sedimentary","Metamorphic","Limestone"]],
  hard:[["What is the most abundant element in the universe?","Hydrogen","Helium","Oxygen","Carbon"],["What is the pH of pure water?","7","0","10","14"]]},
 world:{easy:[["What is the capital of France?","Paris","Lyon","Nice","Marseille"],["Which country is home to the kangaroo?","Australia","South Africa","Brazil","India"]],
  medium:[["What is the longest river in South America?","Amazon","Orinoco","Paraná","Magdalena"],["Which U.S. state is the largest by area?","Alaska","Texas","California","Montana"]],
  hard:[["What is the capital of Canada?","Ottawa","Toronto","Vancouver","Montreal"],["What is the largest hot desert in the world?","Sahara","Gobi","Mojave","Kalahari"]]},
 screen:{easy:[["Which superhero is known as the Dark Knight?","Batman","Superman","Iron Man","Thor"],["How many lines are on a musical staff?","5","4","6","7"]],
  medium:[["In The Hunger Games, what is Katniss’s weapon of choice?","Bow and arrow","Sword","Spear","Slingshot"],["Which instrument family does the trumpet belong to?","Brass","Woodwind","Percussion","Strings"]],
  hard:[["Who directed Jurassic Park?","Steven Spielberg","George Lucas","James Cameron","Tim Burton"],["Which band recorded Bohemian Rhapsody?","Queen","The Beatles","Pink Floyd","The Rolling Stones"]]},
 sports:{easy:[["How many points is a touchdown worth before the extra point?","6","3","7","2"],["In which sport do you serve, volley and smash?","Tennis","Golf","Bowling","Swimming"]],
  medium:[["Counting the goalie, how many players does a hockey team have on the ice at full strength?","6","5","7","11"],["How often are the Summer Olympics held?","Every 4 years","Every 2 years","Every year","Every 5 years"]],
  hard:[["In bowling, what are three strikes in a row called?","A turkey","A hat trick","A triple","An eagle"],["How many squares are on a chessboard?","64","81","100","48"]]},
 history:{easy:[["Who was the 16th president of the United States?","Abraham Lincoln","Ulysses S. Grant","Andrew Jackson","Theodore Roosevelt"],["Which ancient people built the pyramids at Giza?","Egyptians","Romans","Greeks","Vikings"]],
  medium:[["Which document begins with the words We the People?","The U.S. Constitution","The Declaration of Independence","The Bill of Rights","The Gettysburg Address"],["Who is credited with inventing the telephone?","Alexander Graham Bell","Thomas Edison","Nikola Tesla","Samuel Morse"]],
  hard:[["In what year did the United States enter World War II?","1941","1939","1943","1945"],["Who was the first woman to fly solo across the Atlantic?","Amelia Earhart","Sally Ride","Harriet Quimby","Bessie Coleman"]]},
 life:{easy:[["How many sides does a hexagon have?","6","5","7","8"],["How many ounces are in a pound?","16","8","12","20"]],
  medium:[["What is 15 percent of 200?","30","15","20","45"],["Which word means the same as enormous?","Huge","Tiny","Quick","Quiet"]],
  hard:[["What is the square root of 169?","13","11","12","14"],["How many feet are in a mile?","5,280","3,600","1,760","6,000"]]}
},
grown:{
 sci:{easy:[["What does DNA carry?","Genetic information","Oxygen","Electrical signals","Calcium"],["How many chambers does the human heart have?","4","2","3","5"]],
  medium:[["What is the chemical symbol for sodium?","Na","So","Sd","Nm"],["Which planet is known for its Great Red Spot?","Jupiter","Mars","Saturn","Neptune"]],
  hard:[["Which blood type is known as the universal donor?","O negative","AB positive","A positive","B negative"],["To the nearest thousand, how many miles does light travel in one second?","186,000","86,000","286,000","18,600"]]},
 world:{easy:[["Which country gave the United States the Statue of Liberty?","France","England","Spain","Italy"],["What is the capital of Italy?","Rome","Milan","Venice","Florence"]],
  medium:[["Which U.S. state has the most people?","California","Texas","Florida","New York"],["What is the smallest country in the world?","Vatican City","Monaco","San Marino","Liechtenstein"]],
  hard:[["What is the capital of Turkey?","Ankara","Istanbul","Izmir","Antalya"],["Which African country was once known as Abyssinia?","Ethiopia","Ghana","Zimbabwe","Sudan"]]},
 screen:{easy:[["Who played Jack in the movie Titanic?","Leonardo DiCaprio","Brad Pitt","Matt Damon","Johnny Depp"],["Which band was known as the Fab Four?","The Beatles","The Monkees","The Beach Boys","The Who"]],
  medium:[["Which TV show was set in a bar where everybody knows your name?","Cheers","Frasier","Seinfeld","Taxi"],["Who sang Purple Rain?","Prince","Michael Jackson","David Bowie","Stevie Wonder"]],
  hard:[["Which film won the first Academy Award for Best Animated Feature?","Shrek","Toy Story","Monsters, Inc.","Finding Nemo"],["Who composed the music for Star Wars?","John Williams","Hans Zimmer","Danny Elfman","Ennio Morricone"]]},
 sports:{easy:[["How many players does a baseball team have on the field?","9","8","10","11"],["Which sport is played at Wimbledon?","Tennis","Golf","Cricket","Polo"]],
  medium:[["Which quarterback led the Packers to victory in Super Bowl XLV?","Aaron Rodgers","Brett Favre","Bart Starr","Don Majkowski"],["How many periods are in a regulation hockey game?","3","2","4","5"]],
  hard:[["Who was the Packers’ quarterback in the first two Super Bowls?","Bart Starr","Brett Favre","Lynn Dickey","Paul Hornung"],["In golf, what is three under par on a single hole called?","Albatross","Eagle","Condor","Birdie"]]},
 history:{easy:[["Who was the main author of the Declaration of Independence?","Thomas Jefferson","Benjamin Franklin","John Adams","James Madison"],["Which American war was fought between the North and the South?","The Civil War","The Revolutionary War","The War of 1812","World War I"]],
  medium:[["In what year did the Titanic sink?","1912","1905","1918","1923"],["Who was president for most of World War II?","Franklin D. Roosevelt","Harry Truman","Herbert Hoover","Dwight Eisenhower"]],
  hard:[["In what year did Wisconsin become a state?","1848","1836","1858","1867"],["Who was the first woman to win a Nobel Prize?","Marie Curie","Mother Teresa","Jane Addams","Rosalind Franklin"]]},
 life:{easy:[["How many cups are in a quart?","4","2","3","8"],["What does a thermometer measure?","Temperature","Pressure","Speed","Weight"]],
  medium:[["How many tablespoons are in a quarter cup?","4","2","3","6"],["Which U.S. coin shows Franklin D. Roosevelt?","Dime","Nickel","Quarter","Penny"]],
  hard:[["Which is the only U.S. state name you can type using one row of a keyboard?","Alaska","Ohio","Utah","Iowa"],["What is 12 squared plus 5 squared?","169","144","289","149"]]}
}
};

/* built-in questions for the newer categories */
var NB2={
kid:{
 music:{easy:[["In Frozen, who sings Let It Go?","Elsa","Anna","Olaf"]],medium:[["Which movie has the song Hakuna Matata?","The Lion King","Frozen","Moana"]],hard:[["Which movie has the song We Don’t Talk About Bruno?","Encanto","Coco","Tangled"]]},
 movies:{easy:[["In Frozen, what is the snowman’s name?","Olaf","Sven","Kristoff"]],medium:[["In Star Wars, what color is Yoda?","Green","Blue","Purple"]],hard:[["In Encanto, what is the family’s last name?","Madrigal","Rivera","Mirabel"]]},
 tv:{easy:[["What kind of animal is Bluey?","A dog","A cat","A bunny"]],medium:[["What is the name of Bluey’s little sister?","Bingo","Bandit","Chilli"]],hard:[["What is the name of Bluey’s dad?","Bandit","Bingo","Lucky"]]},
 sports:{easy:[["Which team plays football in Green Bay?","The Packers","The Bears","The Vikings"]],medium:[["What colors do the Packers wear?","Green and gold","Red and blue","Purple and gold"]],hard:[["What is the name of the Packers’ stadium?","Lambeau Field","Soldier Field","Wrigley Field"]]},
 animals:{easy:[["Which insect makes honey?","Bee","Ant","Fly"]],medium:[["How many legs does an insect have?","6","8","10"]],hard:[["What do you call animals that are awake at night?","Nocturnal","Hibernating","Migrating"]]},
 games:{easy:[["In tic-tac-toe, how many in a row do you need to win?","3","4","5"]],medium:[["In Candy Land, what do you draw to move?","A card","A straw","A coin"]],hard:[["If you add up all the dots on one die, what do you get?","21","18","24"]]},
 riddles:{easy:[["What has hands but cannot clap?","A clock","A fish","A tree"]],medium:[["What gets wetter the more it dries?","A towel","A candle","A rock"]],hard:[["What has a neck but no head?","A bottle","A snake","A river"]]}
},
teen:{
 music:{easy:[["Which singer is known for the Eras Tour?","Taylor Swift","Ariana Grande","Billie Eilish","Dua Lipa"]],medium:[["Which rapper’s real name is Marshall Mathers?","Eminem","Drake","Jay-Z","50 Cent"]],hard:[["Which metal band released the album Master of Puppets?","Metallica","Slayer","Megadeth","Iron Maiden"]]},
 movies:{easy:[["In Twilight, what kind of creature is Edward Cullen?","Vampire","Werewolf","Wizard","Ghost"]],medium:[["In The Hobbit, what is the name of the dragon?","Smaug","Sauron","Gollum","Shelob"]],hard:[["In The Lord of the Rings, what is the name of Aragorn’s reforged sword?","Andúril","Sting","Glamdring","Orcrist"]]},
 tv:{easy:[["In Stranger Things, what is the other dimension called?","The Upside Down","The Dark Zone","The Void","The Shadow Realm"]],medium:[["In the anime One Piece, what does Luffy want to become?","King of the Pirates","Hokage","The strongest hero","A Pokémon master"]],hard:[["Who is the main character of Attack on Titan?","Eren Yeager","Levi Ackerman","Light Yagami","Edward Elric"]]},
 sports:{easy:[["How many points is a field goal worth in the NFL?","3","2","6","7"]],medium:[["Which NBA team did Michael Jordan win six titles with?","Chicago Bulls","Los Angeles Lakers","Boston Celtics","Miami Heat"]],hard:[["Which trophy goes to the NHL champion?","Stanley Cup","Lombardi Trophy","Larry O’Brien Trophy","Commissioner’s Trophy"]]},
 animals:{easy:[["What is the fastest land animal?","Cheetah","Lion","Pronghorn","Greyhound"]],medium:[["Which bird can fly backward?","Hummingbird","Eagle","Owl","Swallow"]],hard:[["How many hearts does an octopus have?","3","1","2","4"]]},
 games:{easy:[["In Monopoly, how much do you collect for passing Go?","$200","$100","$500","$50"]],medium:[["In chess, which piece moves only diagonally?","Bishop","Rook","Knight","Queen"]],hard:[["In Scrabble, how many points is the letter Q worth?","10","8","5","12"]]},
 food:{easy:[["Which fruit is the main ingredient in guacamole?","Avocado","Lime","Mango","Papaya"]],medium:[["Which country did sushi come from?","Japan","China","Korea","Thailand"]],hard:[["What is tofu made from?","Soybeans","Rice","Wheat","Chickpeas"]]},
 riddles:{easy:[["What has keys but can’t open locks?","A piano","A map","A river","A clock"]],medium:[["What comes once in a minute, twice in a moment, but never in a thousand years?","The letter M","A second","A blink","A heartbeat"]],hard:[["A farmer has 17 sheep and all but 9 run away. How many are left?","9","8","17","26"]]}
},
grown:{
 music:{easy:[["Which band recorded Smells Like Teen Spirit?","Nirvana","Pearl Jam","Soundgarden","Green Day"]],medium:[["Which rapper released The Marshall Mathers LP in 2000?","Eminem","Dr. Dre","Nelly","DMX"]],hard:[["Which band’s self-titled 1991 record is known as The Black Album?","Metallica","Megadeth","Pantera","Anthrax"]]},
 movies:{easy:[["In Star Wars, who is Luke Skywalker’s twin sister?","Leia","Padmé","Rey","Jyn"]],medium:[["Which movie tells the story of the 1980 U.S. Olympic hockey team?","Miracle","Slap Shot","Goon","The Mighty Ducks"]],hard:[["In The Lord of the Rings, how many rings were given to the race of Men?","9","3","7","1"]]},
 tv:{easy:[["In Breaking Bad, what subject did Walter White teach?","Chemistry","Physics","Biology","Math"]],medium:[["In Game of Thrones, what are the words of House Stark?","Winter Is Coming","Fire and Blood","Hear Me Roar","We Do Not Sow"]],hard:[["In Breaking Bad, what is the name of Gus Fring’s chicken restaurant?","Los Pollos Hermanos","Pollo Loco","Casa Tranquila","El Pollo Rey"]]},
 animals:{easy:[["What is a group of lions called?","A pride","A pack","A herd","A colony"]],medium:[["Which is the only mammal capable of true flight?","Bat","Flying squirrel","Sugar glider","Colugo"]],hard:[["How many legs does a lobster have?","10","6","8","12"]]},
 games:{easy:[["Which board game has Park Place and Boardwalk?","Monopoly","Life","Risk","Sorry!"]],medium:[["In poker, which hand beats a full house?","Four of a kind","A flush","A straight","Three of a kind"]],hard:[["How many tiles are in a standard English Scrabble set?","100","98","104","120"]]},
 riddles:{easy:[["What has to be broken before you can use it?","An egg","A window","A promise","A record"]],medium:[["Which month has 28 days?","All of them","February","None of them","Only February in leap years"]],hard:[["If you have me, you want to share me. If you share me, you no longer have me. What am I?","A secret","A pizza","Money","A cold"]]}
}
};
NB2.grown.riddles.easy=NB2.grown.riddles.easy.concat(NB2.teen.riddles.easy);
NB2.grown.riddles.medium=NB2.grown.riddles.medium.concat(NB2.teen.riddles.medium);
NB2.grown.riddles.hard=NB2.grown.riddles.hard.concat(NB2.teen.riddles.hard);

var KNOWS=["What is {N}’s favorite food?","What is {N}’s favorite movie?","What would {N} order at a drive-through?","Where would {N} go on a dream vacation?","What is {N} most afraid of?","What song does {N} always sing along to?","What is {N}’s favorite ice cream flavor?","What is {N}’s favorite animal?","What is {N}’s favorite holiday?","What is {N}’s favorite season?","What game does {N} like playing the most?","What was the last show {N} binged?","What is {N}’s biggest pet peeve?","What is {N}’s favorite candy?","What does {N} put on a pizza?","What would {N} buy first with a million dollars?","What is {N}’s hidden talent?","What is {N}’s favorite restaurant?","What is {N}’s middle name?","What is {N}’s favorite color?","If {N} could have any superpower, what would it be?","What is {N}’s favorite thing to do on a Saturday?","What chore does {N} hate the most?","What is {N}’s go-to snack?","Which famous person would {N} most like to meet?","What is {N}’s favorite thing about this family?"];
var VOTES=["fall asleep during a movie","eat the last cookie and deny it","survive a zombie apocalypse","become famous","forget where they parked","laugh at the wrong moment","win a dance-off","talk their way out of a speeding ticket","stay up all night playing video games","cry at a commercial","burn dinner","be late to their own party","sing the loudest in the shower","adopt ten dogs","get lost with the GPS on","binge a whole show in one day","win a hot dog eating contest","become president","forget someone’s birthday","start a food fight","trip over nothing","spend all their money on snacks"];

var STATES={"Alabama":"M19.2,3.8L19.2,3.6L32,2.6L41.4,2L58.1,0.3L61.6,0L62.3,2.5L65.2,12.7L73.4,42.2L74,42.5L73.8,43.1L74.7,43.8L75.2,46.4L76,47.6L77.2,48.6L77.5,50L78.2,50.6L77.7,52.7L78.9,53L79.7,53.7L79.2,54.6L77.9,55.6L77.2,56.6L77.5,57.5L77.6,59L77.3,60.6L76.5,62.7L77.1,64.8L77.1,65.6L78.4,67L78.9,69L78.6,70L78.7,70.8L78.4,72.2L78.6,73.6L78.3,74L78.6,75.8L80,77.2L80.8,79.3L65.6,81.2L54.8,82.3L44.1,83.2L36.2,84L36.5,84.6L35.9,86.7L37.4,88.2L37.8,89L40.1,90.2L40.4,91L39.7,93.6L40.4,94.6L41.2,95L40.3,95.6L40,96.9L39.2,97.5L39.8,97.8L38.9,98.3L36.6,99.1L33.5,99.9L31.3,100L31.7,99.3L32.5,99.7L34.6,99L34.8,98.4L33.1,96.8L32,96.3L31.4,94.8L31.8,93.7L31.5,92.1L31,91.3L29.7,90.9L28.9,91.8L29.1,92.4L28.4,94.6L28.5,97.2L28.1,98.4L27.2,98.6L27.2,97.9L25.9,97.3L24.9,97.7L24.6,97.3L23.6,97.8L22.4,87.8L20.2,71.1L19.8,67.1L20,57.2L20.5,29.8L20.9,14.6L21.1,5.8L20.1,5.3L19.2,3.8Z","Alaska":"M2.7,33.7L12.3,30.6L14.8,33.8L16.8,32.2L15.5,29.2L16.5,29.7L12.6,25.8L9.3,20.1L15.7,15.7L21.4,11.6L27.4,8.4L29.3,10.8L31.8,11.1L36,12.1L39.9,12.1L44.1,13.5L49.8,13L65.7,60.6L70.5,61.6L76.9,63.3L80,60.9L84.2,64.1L89.4,69L92.8,72.7L98.2,73.3L99.1,80.6L96.6,75.9L95.2,78.5L94.2,78.1L92.8,75.6L91.3,74.6L89.9,72.4L86.2,68.9L84.3,66.9L79,62.8L80.7,66.9L77.4,65.5L77.9,66.1L76.8,68L71.6,65.4L68.3,62.3L64.1,62.5L56.2,64.1L54.7,62.5L51.7,62L52.1,60.7L50.4,60.4L48.4,60.3L46,61.1L47.7,64.6L44.4,65.2L43,67.1L40.8,68.3L37.9,69.8L38.5,67.3L39.4,61.4L42.5,60.1L41.9,59L37.5,61.1L35.7,65.2L32.8,68.5L34,71.4L31.5,75.1L28.6,77.1L25.1,79.2L22.7,81.3L20,83.1L18.9,85.7L16.1,86.2L11.3,88.1L8.9,88.5L7.2,87.9L5.3,88.9L4,91L0,90.5L5.2,88.5L12.8,84.8L14.4,86L19.1,81.4L23,74.7L21.2,72.3L19.1,73.3L15.6,70.1L11.3,71.2L11.6,64.6L7.6,64.8L4.5,61L5.3,58.2L3.4,55.8L3.4,53.7L7.8,47.9L12.4,47.8L16.7,43.9L17.3,41.4L13.5,41.3L11.9,41.4L5.5,38.3L3.8,35.2Z","Arizona":"M9.1,65.6L9.6,65.4L10.6,65.6L11.8,65.5L11.8,64.9L12.8,64.2L13.1,63.3L12.7,61.2L11.6,61.1L10.8,60.7L10.5,59.7L11,58.8L11.4,57.1L10.8,56.4L11.4,55.6L11.2,54.8L12.5,54.7L12.7,54.3L13.8,53.3L14.3,53L14.6,51L15.1,50.8L15.1,48.4L15.5,48.1L15.3,47L16.9,45.8L17.4,44.6L18.7,44.3L19.6,43.9L21.1,42.9L21.5,42.2L21.2,41.4L20.6,41L19.5,39.4L18.8,39.2L19.1,38L18.7,36.9L18.8,36.7L18.5,34.9L17.7,33.9L17.4,32.7L17,32L17.4,30L18,28.9L17.5,28.5L18.5,28.1L18.7,27.6L18.9,25L18.7,23.6L18.3,22.2L19,20.4L18.7,19.7L18.7,18.7L18.9,18L18.9,17.2L19.2,16.4L19.7,16.2L19.1,15L19.4,13.6L19.2,12.6L19.5,12.4L21.1,12.3L21.7,12.1L22.5,12.2L22.5,12.6L24.2,12.7L24.8,13.9L24.7,14.2L25.5,15.1L26.5,15.1L28.1,12.9L28.4,12.7L29,9.6L29.7,5.4L30.8,0L36.9,1.2L49.5,3.4L63.4,5.8L74.7,7.5L75.1,7.7L85.6,9.2L92.8,10.3L89.2,36.2L87.9,45.6L84.5,69.7L83.5,77.2L80.3,100L67.6,98.2L61.5,97.2L53.3,96L31,83.1L27.8,81.3L7.2,68.8L7.6,68L7.7,66.9L8.3,66.5L9.1,65.6Z","Colorado":"M9.5,10.4L16.3,11.3L27.9,12.8L43,14.5L46.1,14.9L52.4,15.6L63.7,16.7L66,16.9L74.1,17.6L81.3,18.2L89.9,18.8L100,19.5L98.9,36.9L97.6,58.8L96.8,71.2L96.3,78.9L95.7,89.6L86.7,89L82.5,88.6L64.2,87.2L55.2,86.4L53.5,86.2L38.7,84.7L29.6,83.7L29.5,83.6L21.3,82.6L10.8,81.3L0,79.9L0.9,73.3L1.3,70.6L2.8,59.6L2.9,57.7L3.9,50L5,42.9L8.3,19.1L8.6,17L9.5,10.4Z","Florida":"M30.9,13.2L31.9,15.6L49.2,15.9L64.3,15.2L65.4,17.6L66.9,14.5L66.9,11.5L68.1,11.1L70.7,11.4L73.2,11.5L73.8,14.1L76.4,21.4L79,26.8L86.2,36.9L88.4,41.4L89.4,45.6L94.1,53.2L96.5,57.5L99.3,65.3L99.5,72L99.7,77L98.5,78.4L98.1,80L98.7,81.9L98.2,83.4L99.9,81.3L96.3,88.3L97.1,86.9L96.1,84.8L92.8,85.6L89.6,87.1L88.3,84.3L87.2,82.1L86.1,80.7L84.4,78.8L80.4,78.3L77.7,72.6L75.1,70.2L74.6,70.3L72.6,67.9L74,66.1L73.4,64L72.9,66.4L71.4,66.7L68.6,63.3L64.9,58.4L65.2,57.3L67.4,53.6L66.4,51.6L66,52.2L63.9,51.2L64.8,52L65.1,54.7L64,56.2L62.5,53.5L61.8,50.1L61.9,49.2L62.5,49.3L63.1,44.9L62.7,41.3L61.7,39.3L61.1,36.9L60.2,35.3L57.3,36L55.6,34L53.8,32.1L52.2,29.9L50.4,28.6L48.9,26.5L45.1,24.9L42.4,24.8L40,25.9L39.4,27.4L36.7,28.9L34.3,29.9L31.5,31L32.9,32.2L36.5,29.8L30.4,31.7L28.2,31.1L28.2,30.4L29.3,31.2L27.8,28.4L25.2,27L21.7,25.2L15.7,23.6L9.1,24.3L4.7,25.3L2.3,25.6L3.7,23.9L3.1,21.2L1.1,19.2L0.3,16.3L20.4,14.4Z","Georgia":"M2.3,5.8L6.2,5.5L14.2,4.4L25.2,3.1L37.8,1.5L37.7,1.4L46.8,0L46.8,1.3L44.9,3.1L44.5,4.4L43.6,5.2L43.3,6.6L43.7,7.6L45.8,8.9L47,8.9L48.7,10.7L50.3,11.4L51.4,11L52.9,11.4L53.7,13.4L54.5,13.9L55.6,15.4L56.1,17.3L57.2,18.2L58.1,19.5L59.1,20.2L60,22L60.6,21.9L62.7,23.4L64.1,23.9L66.1,25.3L67.5,28L68.8,28.7L69.3,28.5L70.5,29.1L71.8,30.6L73.3,31.4L73,33.2L73.7,34L74.9,34.2L75,35.4L76,36.2L76.7,36L76.9,37.2L78.2,38L79.9,38.2L80.8,39L82.4,39.8L82.4,41.4L83.3,42.2L83.1,42.6L84.3,43.4L84.3,44.6L84.8,45.4L84.6,46.4L85.4,47.4L85,47.9L86.2,48.9L87.8,49.2L89.7,50.9L89.6,51.6L91.7,54.6L91.2,55.7L92.1,56.8L92.3,58.3L93.4,58.8L94.4,58.4L96.1,59.5L96.9,59.5L97.7,59.6L97.6,60.8L96.8,61.6L96,61.4L95.8,62.3L96.4,62.4L95.5,63.7L94.1,63.5L94.1,64.6L94.8,64.6L94.5,65.9L93.5,67.1L92.3,67L93,67.8L93.5,67.7L93.8,69.3L93.3,70.9L91.7,71.1L91.6,71.6L92.8,71.3L93.3,71.7L91.9,75.3L92.3,77L92.2,78.9L91.8,78.9L91.1,80.6L90.5,80.8L90.5,83.4L89.2,84.5L90.6,84.8L90.8,84.2L91.1,85.8L90.7,88L90.7,89.6L91.1,90.2L90.2,90L89.3,90.4L87.1,90.1L85.8,90.3L84,89.5L82.8,89.6L82.2,89.1L81.2,89.1L80.9,90.2L79.9,90.2L79.9,93.1L81,95L81.1,96.9L80.9,99.6L78.6,100L77.6,98.7L77.6,97.3L76.7,96.1L77,95.5L59.6,96.7L52.6,97.2L26.7,99L25.7,98.2L25,96.8L24.8,95.3L23.8,94.3L23.3,92.9L22.4,90.6L20.9,89L20.5,87L20.9,86.6L20.7,85.1L21,83.5L20.8,82.7L21.2,81.5L20.7,79.3L19.2,77.8L19.3,77L18.6,74.6L19.5,72.3L19.8,70.6L19.7,68.9L19.4,67.9L20.1,66.8L21.5,65.8L22.1,64.7L21.3,64L19.9,63.7L20.4,61.4L19.7,60.7L19.3,59.2L18,58L17.2,56.7L16.6,53.9L15.6,53.2L15.8,52.5L15.2,52.1L6.2,19.8L3,8.6L2.3,5.8Z","Indiana":"M23.5,6.1L24.5,6.9L25.7,6.7L25.4,7.5L28.3,7.8L30.7,7L33.7,5.2L35.5,3.8L53.5,2L70.6,0L70.8,1.5L73.5,24.4L74.7,34.4L75.9,46L77.7,62.7L76.5,64.1L77.7,65.5L77.9,66.2L77.4,67.7L78.9,67.9L78.4,69L78.7,70.3L77.4,70.2L75.8,70.8L72.5,73.3L71.1,72.5L70,72.3L67.7,72.9L67.4,73.9L68.5,77.2L67.2,79.2L65.3,80.1L64.7,82.9L63.3,84.4L62.3,84L61.7,84.4L61.4,85.7L60.5,87.3L60.8,89.1L60.6,90.4L60.1,91L58.7,91.6L58.6,92.4L57.2,91.2L56,91.3L54.1,90.2L54,88.5L52.4,87.3L52.1,88.1L52.9,88.2L51.6,89.5L50.5,89.3L51.1,90L50.9,90.9L49.7,91.2L49.7,93L50.2,93.9L48.7,94.2L48.5,95.8L47.5,95.9L47.6,94.6L46.4,95.1L45.7,94.7L44.7,93L43.6,93.2L42.9,94.2L40.5,95.4L40.1,97.9L39.1,98.4L38.3,97.2L37.6,97.2L34.1,95.3L32.8,95.3L31.8,96.2L30.1,94.7L29.6,95.7L30.4,96.8L30.1,98.1L29,98.3L28.6,96.5L26,97.4L24.5,96.4L24,97.2L24.7,99.2L24.1,100L22.5,99.6L21.1,97.1L22.6,97.3L21.6,96.8L22.4,95.3L21.8,93.9L23.1,93.1L23.1,92.3L22.4,92.8L23,91.6L23.7,91.3L22.5,89.7L23.4,87.6L23.8,88.2L24.2,87.4L24.7,88L25.4,85.8L25.9,85.6L26.7,83.7L26.4,83.1L27.9,82.2L27.7,81.4L28.3,79L28.7,78.3L30,77.5L30.2,75.5L29,73.7L29.5,71.3L28.3,70.6L28.2,69L27.1,67.9L26.8,66.5L27.9,65.2L27.2,64.2L27.5,62.3L28.4,62L27.3,51.1L26.1,35.6L24.3,15.8L23.5,6.1Z","Kansas":"M3.2,22.9L11.4,23.4L24.6,24.1L32.1,24.5L40.4,24.7L48.3,25L56.4,25.2L67.8,25.4L79.4,25.5L90.3,25.4L91.7,27L92.5,27.2L92.7,27.6L93.8,27.7L94.2,27.1L95.2,27.3L95.1,27.8L95.9,28.4L95.3,29L95.5,29.5L96,29.3L95.9,30.1L94.9,29.8L94.7,30.8L94,31.2L93.5,32.7L93,32.7L93,33.4L93.7,34L93.9,34.6L94.6,35L95.3,36L95.9,35.8L95.6,36.5L95.7,37.4L96.4,38L96.8,39L97.4,39.1L97.9,39.6L98.5,39.4L98.9,39.8L99.8,39.9L99.6,40.5L99.7,49.3L99.8,60.6L99.8,63.6L100,77L88,77.1L74.6,77.1L61.7,76.9L52,76.8L40.3,76.4L32.2,76.1L29.2,76L18.4,75.5L9.2,75.1L0,74.6L0.7,64L1.1,56.5L1.9,44.4L3.2,22.9Z","Maine":"M36.8,100L34.2,97.2L30.4,93.7L29.8,90.3L24.8,74.3L18.3,54.2L19.1,53.1L21.4,54.8L22.3,53.2L21.5,51.2L23.3,51L23.9,49.6L22.4,48.4L24,44.5L25.3,41.3L27,38.7L25.8,37.4L25.4,36.2L25.3,35.2L24.8,32.5L25.4,29.9L25.9,28.4L26.9,26.8L32.7,1.7L35.4,1.6L36.6,5.4L41.2,4.1L42.9,3.2L43.7,2.2L45.4,0.6L48.7,0L52.4,1.8L55.5,3.8L60.6,20.1L63.4,27.4L63.9,29.4L64.1,32.7L65.5,32.2L69.1,33.2L70.9,34.5L70.5,36.4L71.7,38L72.3,40.4L74.4,42.1L74.8,40.5L76.9,40.5L80,44.4L81.7,46.9L78.6,52.2L76.3,51.6L76.9,53.4L75.9,54.6L74.9,55.5L75.2,57.3L73.6,55.8L71.9,56L71.4,57.6L70.4,59.1L69.2,60L68.1,61.5L66.7,61.3L66.8,64L65.7,65.2L62.9,63.4L64.1,61.9L63.2,62.1L61,62.8L61.4,64.4L62.6,66.2L61.8,68.8L62.8,70.9L61.4,69.9L60.1,68.3L60.1,66L58.5,65L57.1,63.6L56.8,61.6L55.3,63.1L55.5,65.3L55.1,66.8L55.1,69.6L55.1,71.6L55.4,72.2L55.9,73.8L54.2,75.7L53.5,77L52.9,75.7L51.7,76.5L50.8,75.7L50.4,77.6L49.5,77.8L49,79.5L48.4,80.4L47.2,81.6L45.2,81.4L43.6,83.3L42.4,84.5L41,85.8L41.2,87.9L39.3,88.7L39.8,90.6L39.4,92.4L37.4,95.5L37.6,98.1L36.8,100Z","Massachusetts":"M0.6,44.2L22.3,39.5L35.1,36.8L53.5,32.6L54.4,30.6L56.1,30.3L55.5,28.4L56.6,26.9L58.6,27L58.9,24.8L61.4,23.1L63.7,23.4L64.4,22.8L67.2,29L70,29.9L70.8,28.2L72.4,28.9L71.6,32.2L70.8,31.9L67.5,34.5L66.2,35.1L67.3,35.8L66.5,38.4L65.2,39L64.4,41L66,42.8L64.6,43.3L65.3,45.7L66.7,45.8L66.9,44.5L68.3,43.8L69.5,45.1L71.8,45.2L73.5,46.4L74.1,47.7L76.9,50.1L77,53.1L75.8,53.6L77.6,55L80.9,55.3L82.3,57.7L82.3,59.4L84.7,60.8L87.5,60.9L89.8,60.5L90.9,61L92.4,59.1L96.4,56.6L96.8,55.6L94.8,51.4L93.9,52.8L93,49.7L92,48.1L90.3,47.5L89.3,48.6L87.7,48.1L89,47L93,47.6L95.8,50.4L98.6,55.1L100,59.3L99.9,62.1L99.4,64.3L99.1,61.1L97.9,60.7L93.4,63L92.1,64L89.6,64.4L87.2,66.3L86.2,68.6L82.6,70.2L79.3,74.7L75.4,77.2L75.7,76.3L78.8,74.2L81.9,70.2L81.9,68.6L80.4,65.1L81.2,64.3L78.3,63.6L78.8,65.4L77.8,65.4L78,67.4L76.7,67.1L77,68.3L74.3,69.3L74.2,73.4L72,74.7L69.9,75.2L68,69.4L66.1,69.3L65,68.2L63.6,66.9L61.5,66.4L60.1,62.1L59,62.6L57.8,58L46.7,61.4L46.5,60.8L20.7,66.9L20.7,68.2L19.4,68.7L19.1,67.2L13.9,68.5L0.9,71.2L0,70L0.6,44.2Z","Minnesota":"M5.7,6.4L26.8,6.5L29.1,0L31.4,0.2L32.9,1.5L33.7,4.7L34.4,9.2L35.1,10.8L37.4,11.5L39.4,11.4L42.3,12.3L44.6,13.5L46.5,14.3L48.5,13L49.8,12.4L51.8,12.4L56.9,13.6L58,14.3L57.2,14.9L59.5,15.1L60,16.7L62.3,18.3L62.4,16.5L64.7,16.4L65.3,17.9L66.7,18.3L68.7,18.9L69.7,20.6L70.5,21.5L72.1,21.3L74.2,20.6L77.2,18.2L78.7,17.7L79.5,19L79.7,20.1L81.8,19.5L86.9,19.4L88.9,20.9L90.6,20.8L92,20.9L94.4,20.6L92.1,22L89.6,23.5L85.9,25.2L83.8,26L80.5,28L77.3,30.9L75.5,33.1L72.3,36.9L70.2,38.9L68.6,40.4L65.4,43L65.4,43.6L64.2,45.3L63.5,55.2L62.9,56.2L61.5,57L60.5,57.4L58.7,58.4L57.9,60.7L56.7,62.8L58.1,64L59.7,66.8L58.5,68.7L58.7,71.8L58.5,73.2L58.5,75.5L58.2,78L61.1,80.4L63.9,81.1L64.7,82.4L67.5,83.6L69.8,86.9L71.9,88.2L75.4,90.2L77.9,93.8L77.7,96.6L78.1,97.7L72,98.8L46.7,99.7L22.8,100L14.2,79.4L13.8,68.2L11.4,67.3L10.5,65.5L9.7,63.2L12.7,60.4L12.8,56.6L12.6,53.5L11.7,50.9L10.9,47.6L10.5,44.9L10.5,42L10,37.6L9.9,34.6L9.8,30.3L7.9,24.7L7.3,22.4L6.5,20.5L6.5,17.2L6.5,14L7.1,11.7L6.3,8.9L5.7,6.4Z","New Jersey":"M28.2,75.8L29.2,73.2L30.1,69.6L31.1,67.9L33.3,65.4L35.1,65L38.5,62.8L38.4,59.6L43.4,53.8L45.4,52.8L46.3,50.7L47.5,50.6L49,48.6L47,46.7L44.5,45.8L43.3,44.2L40.8,42.9L39.4,40.7L36.5,40.6L35.7,39.1L35,35.5L33.8,34.7L31,35.1L29.6,30.4L29.8,26.6L30.9,26.6L32.5,22L29.2,18.6L29.1,17.8L31.8,15.1L33,12.9L32.5,12L34.8,8.4L35.6,3.4L37.1,0.9L38.8,0L52.2,4.8L65.6,8.9L66.1,9L66.1,13.6L64.5,22.5L64,23.8L60.3,26L60.6,29L59.8,31.6L60.1,33.1L62.4,33.6L64.1,32.5L68.6,33.4L68.7,31.8L70.3,37.8L70.4,45.3L71,54.2L71.8,60.3L71.1,63.6L68.2,73.6L65.9,78.8L63,81.5L60.8,85L58.8,90.7L57.6,96.4L55.9,99L53.8,100L52.5,99.8L52.5,97.2L53.4,92.2L53.1,90.3L50.6,89.6L48.5,89.9L48.4,89.1L45.8,89.7L45.2,91.1L43.4,89L39.6,87.8L37.4,85.8L36.8,86.2L33.9,84.3L32.8,83L30.4,82.6L29.8,79.3L30.1,77.6L28.5,76.8L28.2,75.8Z","North Carolina":"M27.5,39.1L33.3,38.4L38.7,37.7L52.4,35.7L81.9,30.1L93.8,27.5L95.9,31.8L97.8,34.6L99.6,37.5L97.7,35L96.3,32.9L94.8,30.9L94.4,29.4L92.6,28.6L92,28.5L93.2,29.6L93.8,30.3L96.1,34.2L95.1,33.1L93.6,32L94.6,33.1L91.6,31.9L92,32.9L92.9,33.7L90.3,33.7L91.2,34.9L89.4,34.9L90.1,35.3L88.7,36.5L87.4,37L86.1,36.7L85.2,34.6L85.3,33.4L85,35.4L86.3,37.4L86.5,38.3L89.5,36.9L92,36.2L94,36.3L93.7,38L94.5,40.7L94.9,39L95,36.4L95.8,35.7L97.7,37.7L98.2,39.4L98.3,40.4L96.5,41.6L95.5,44.3L95.1,44.9L93.3,45.6L90.3,45.9L88.8,44.2L90.1,43.3L88.5,43.8L88.7,44.9L87.6,45.6L86.1,45.6L83.7,45.1L84.6,46.1L88.4,46.7L90.9,47.5L90.4,49.6L87.9,52.5L85.7,52.4L88.5,53.1L91.2,51.2L91.9,50.3L92.6,51.4L92.8,50.5L94,51.6L92.7,53.1L92,55.9L91,54.8L90.8,55.7L92.1,56.3L93.8,52.9L96,49.2L95.5,50.6L92.4,56.1L91.8,56.5L89.1,56.3L84.2,58.7L81.6,61.2L78.9,64.7L77.5,70.3L77,71.2L74.8,70.8L70.7,72.5L59.3,64.3L52.6,61.5L41.6,61.4L38.3,60.3L30.2,59.6L23.6,60.3L22.2,60.2L21.2,61L18,63.1L14.3,64.5L8.3,65.5L0,63.1L1,62.7L3,61.6L3,60.5L3.1,59.5L4.2,58.2L5.4,57.4L9.1,56.2L10.3,55.2L11.3,54.2L12.2,53.5L14.1,53.1L14.9,51.5L15.3,50.3L16.1,50.2L17.7,48.3L18.1,49.7L19.8,48.8L21.5,46.7L22.2,46.3L23.4,46.8L25.5,43.6L27.7,42.8L27.6,40.8L27.5,39.1Z","North Dakota":"M4.9,18.6L13.4,19.3L28.2,20.4L42.1,21.2L50.9,21.6L62.4,22.1L70.8,22.4L82.5,22.7L91.7,22.8L91.6,23.4L92.4,25.6L92.8,28L93.3,28.8L93.2,29.8L92.6,31.4L92.8,33.1L92.6,35L93,36.5L92.6,38.7L93.1,40.5L93.5,40.9L93.6,42.6L94.2,43.4L94.7,45.6L96.3,49.7L96.1,53.1L96.5,54.6L96.4,57.1L96.6,58L96.6,61.6L97.2,63L96.8,64.4L97.1,66.2L96.8,67.4L97.5,69.3L97.6,71L98.5,72.9L99.4,73.8L99.5,75.9L100,78.5L99.7,79.4L99.9,81.4L89.8,81.3L75.1,81L60.7,80.5L51.7,80L35,79.2L27.6,78.7L17.9,78.1L6.5,77.2L0,76.7L0.7,68.3L2.3,50L3.1,40.2L3.3,37.6L4.9,18.6Z","Oklahoma":"M0.5,23.6L4,24L11.6,24.5L19.5,24.9L27.4,25.3L36.7,25.7L39.3,25.8L46.2,26.1L56.3,26.3L64.6,26.5L75.7,26.6L87.1,26.6L97.4,26.5L97.6,33.9L98,36.8L100,50.2L99.9,58.5L99.8,76.1L99.3,76.4L98.5,75.5L97.8,75.6L97.7,75.3L97,75.4L96.2,74.4L95.4,74.6L94.5,73.9L93.9,72.8L92.9,72.8L91.9,71.7L90.7,71.4L90.1,72.6L88.6,72.8L86.9,72.6L86.8,71.9L84.9,72.6L84.4,72.4L84.4,73L83.9,72.9L83.3,73.2L82.2,72.5L82.2,72.9L81.6,72.8L81.2,73.2L80.3,73.1L79.3,73.6L79.4,74.3L78.8,74.6L78.1,74.3L77.7,75.1L77.3,75.5L76.4,74.2L75.4,74.2L75.1,73.5L74.6,73.5L73.9,73L74.4,72.5L73.3,72.2L73.1,73L72.3,73.4L71.9,72.8L71.2,73.1L70.8,72.8L70.6,71.6L69.5,71.5L69.6,72.5L68.3,73.6L68.2,74.8L67.3,74.6L66.9,73.7L67.4,73.1L67.3,72.4L66.9,72L66.3,72.8L65.4,72.6L64.9,73.4L64.3,73.4L63.8,73.1L63.9,72.1L63.4,71.9L62.8,72.2L62.2,72L62.3,71.4L61.8,71L61.1,70.9L60.8,71.5L59.4,72.7L59,72.9L57.6,72.1L58,70.8L57.7,70.5L57.1,70.7L56.3,70.5L56,69.3L56.4,68.7L56,68.3L55.4,68.9L53.8,68.5L53.1,68.2L52.4,69.3L51.6,69.6L50.5,68.3L49.7,68L49.2,68.4L48.4,68.5L47.8,68.1L46.5,67.7L45.7,67.1L44.9,67.4L43.8,67L43.2,67.1L43,65.3L41,63.4L40.8,64.6L40.3,64.6L39.4,64L38.6,63.9L38.4,64.5L37.2,64.4L36.5,63.8L35,61.7L34.4,61.4L33.7,61.6L34.9,33L28.5,32.7L22.3,32.4L16,32.1L8.7,31.6L0,31L0.5,23.6Z","Pennsylvania":"M0,33.7L2.8,31.9L5.3,29.7L5.7,28.5L6.6,28.9L8.5,27.2L10.9,25.4L11.9,31.2L25.9,28.7L30.3,27.9L42.3,25.6L53.4,23.4L56.6,22.7L65.7,20.9L75.1,18.9L81.1,17.6L82.6,18.6L83.3,20.2L84.6,19.6L86.3,20.6L86.2,21.5L87.1,21.8L87.8,24.7L87.4,25L88.4,25.7L89.5,27.4L90.6,27.2L91,27.9L92.4,27.5L92.8,27.9L93.6,27.5L93.7,28.2L94.6,28.9L93.8,29.4L92.9,30.8L92.5,33.4L91.3,35.3L91.6,35.7L90.9,36.9L89.5,38.3L89.5,38.8L91.3,40.6L90.5,43L89.9,43L89.7,45L90.5,47.5L92,47.3L92.6,47.7L93,49.6L93.4,50.3L95,50.4L95.7,51.6L97,52.3L97.6,53.1L99,53.6L100,54.6L99.2,55.7L98.6,55.7L98.1,56.8L97.1,57.3L94.4,60.4L94.5,62.1L92.7,63.2L91.7,63.5L90.6,64.8L89.1,64.4L87.9,64.5L86.5,65.2L85.6,66.2L84.9,67.8L77.7,69.3L65.4,71.9L57.7,73.5L40.3,76.7L25,79.5L18.9,80.6L8,82.4L4.8,62.6L0,33.7Z","South Dakota":"M3,33.5L3.2,33.5L3.8,27.5L4.6,16.5L10.7,17L21.4,17.8L30.6,18.4L37.6,18.9L53.3,19.7L61.8,20L75.4,20.5L89.1,20.8L98.6,20.9L98.4,23L97.5,24.3L95.2,26L94.9,26.8L96.1,28.5L96.5,29.6L97.1,30.4L97.9,30.4L99.5,31.4L100,32.4L99.9,43.2L99.8,65L97.9,65L98,66.2L98.9,67.1L98.9,68.5L98.1,68.7L98.4,70L99.4,70L99.6,71.4L100,71.9L99.7,73L99,73.2L99.2,74.9L98.6,75.5L98.6,76.8L97.4,78.3L97.4,79.4L98.6,80.4L99.4,82.2L99.2,82.8L99.8,83.4L99.1,83.5L98.7,82.9L97.7,83.1L97.3,82.2L96.3,81.2L96.6,80.5L96.1,80.1L95.1,80L95.1,79.5L93.8,78.9L93,79.1L92.8,78.4L90.8,78.2L89.8,77.5L89.7,76.8L88.5,76.4L87.1,76.4L86.8,76.8L84.6,76.5L83.8,76.8L82.4,76.6L81.7,76.3L81,76.5L80.8,77.2L80,78.1L78.9,78.1L77.7,77.1L76,76.1L73.3,74.7L72.9,73.7L66,73.5L54.9,73.1L44.9,72.7L30.7,71.9L28.9,71.8L20.5,71.2L8.5,70.3L0,69.6L0.8,59.5L1.7,49L3,33.5Z","Texas":"M30.7,1L52.2,2.2L53.6,21.6L55.8,21.7L58.4,23.4L61,24.1L63.4,23.9L65.2,24.6L66.2,26.3L68.8,25.6L70.1,26.4L71.6,26.7L72.2,27.9L74.2,26L75.8,26.9L77,27.2L78.8,27.7L80.7,27L82.4,26.8L84.3,26.6L88,26.8L90.5,28.3L92.2,28.8L93.6,29.3L95.5,29.5L96.8,44.5L97.4,47.1L98.8,49.3L99.8,51.8L99.8,54.1L98.5,56.4L98.2,58.6L98.8,61.1L97.8,64.5L90.9,67.4L92.1,65.9L91,65.1L89.7,64.7L88.6,65.8L89.6,68L87.6,69.9L90.9,67.7L85.8,72L78.5,75.8L73.8,79.5L70.5,84.8L70.4,92.1L71.1,95.4L69.6,89.6L71.4,82.5L72.8,80.2L76.1,77.1L75.4,76.9L74.5,77.7L71.2,78.9L71.4,81.3L69.3,80.8L69.7,81.6L69.9,85L68.9,85.4L69.2,86.3L69.2,92.1L70.2,95.5L71.5,97.1L69.7,99L68,98.1L64.8,97.1L62.5,96.8L60.5,95.5L57.9,94L55.6,93.5L54.9,91.4L54,89.1L53.2,87.4L52.8,85.5L52.7,83.2L51.2,82.3L49.4,79.7L48.4,77.8L46.5,75L46,73.7L45,72.1L44.2,70L42.6,67.3L40.3,65L39.3,64.3L37.7,62.6L35.2,62.2L32.6,61.6L30.2,62L28.2,63.1L27.2,65.6L25.8,67.2L23.5,68.7L21.4,67L18.3,65.5L14.7,62.3L13.3,58.9L12.3,55.1L11.4,52.3L9.5,51.1L6.8,47.9L4.4,45.2L2.3,42.9L0.2,40.8L13.2,40.5L28.7,23.5Z","Wyoming":"M100,19.3L98.7,34.7L97.8,45.3L97,55.4L93.9,91.6L85.5,90.9L83.1,90.7L71.4,89.6L64.8,88.9L61.6,88.5L45.8,86.6L33.7,85.1L26.7,84.2L20.2,83.3L7.3,81.4L0,80.2L2.9,62.2L4.3,53.1L5,49.2L9.9,17.8L10.3,15.1L11.4,8.4L14.8,8.9L15.8,9.2L22.1,10.1L23.3,10.2L27.8,10.9L36,12L36.3,12.1L43.6,13.1L60.9,15.3L61.5,15.4L72,16.6L76.2,17.1L76.4,17L91,18.4L100,19.3Z","Connecticut":"M0,20.9L25.2,15.6L35.5,13.2L36,16.1L38.5,15L38.5,12.5L88.6,0.7L89,1.8L96.1,26.7L100,43.9L97.9,44.8L99.7,49.5L98.5,51.6L93.7,51.5L90.1,54.1L86.7,54.7L84.4,56.8L81.7,55.8L80.5,58.5L71.8,62.9L68.1,62.6L63.5,65.9L61.9,64.9L56.6,66.4L55.8,68.2L52.3,67.4L44.7,70.7L43.7,67.4L39.6,75.3L37.6,75.4L34.5,81L31.6,80.1L28,84.8L26.5,84.3L22.4,87.1L22.4,90.6L17,92.7L13,97.2L11.7,96.5L9.3,99.3L9,97.4L3.6,91.9L14.7,80.8L9.6,75.7L5.7,52.1L0,20.9Z","Missouri":"M0,8.3L23.9,8.3L35.7,7.9L52.3,6.9L58.2,7.6L59.2,8.4L60.5,9.3L61.2,10.7L61.6,11.4L61.1,15.6L62.5,19.3L62.5,21L63.5,23.1L66.2,25.3L67.5,26.5L71.5,30.1L74,34.8L74.1,36.5L75.7,38.9L77.5,36.9L80.5,37.6L82.5,39.9L81.9,42.9L80.8,45.1L79.8,47.9L79.8,51.2L81.5,53L83.3,53.9L84.4,54.7L86.4,55.7L86.1,57.2L87.7,56.6L89.3,57.6L90.5,59.2L91.8,60L92.9,61.4L92.9,62.5L94.3,65.2L94.5,66.9L93.3,68.1L94.3,69.7L95.7,72.7L97.5,72.9L97.4,72.1L98.6,73.6L100,73.8L99,76.9L99.3,77.8L99.5,79.6L98.6,81.5L97,80.4L95.8,83L94.8,83.1L94.8,81.7L93.5,82.2L94.3,83.6L94.6,85.4L93.1,86.3L94.4,87.5L92,88L93.2,89.3L92.4,91.2L91.7,92.9L82.7,91.7L84.1,89.8L86.1,88L86,85.6L84.8,83.8L52.3,85.4L28.2,86.1L17.4,76.8L17.1,58.5L16.9,36.2L16.1,35.5L15,35.3L13.8,34.5L12.6,32.8L12.8,31L11.4,30.1L10.4,29.1L9.6,27.6L10.7,25.9L11.7,24.3L13,23.8L12.2,23.5L11.9,22.1L10.9,21.4L9.2,21.9L8.1,21.2L6,19L5,18.4L4.1,16L3,14.3L2.2,13.5L0.9,9.9L1.3,8.8L0,9.4Z","West Virginia":"M0.2,68.7L4.2,67.7L6.1,63.4L8.2,62.6L7.9,59.5L8.2,55.6L8.8,51.6L11.2,50.8L13,52.1L13.5,53.9L16,52.1L15.6,49.8L15.6,47.1L16.2,43.3L18.6,41.8L20.6,37.4L23,38.9L25.5,37.4L27,35.5L30.6,30L31.7,27.8L31.4,25.9L31.8,23.3L31.9,21.5L33.1,19.4L33.1,15.7L33.7,11.4L34.4,9.2L33.8,4.9L31.9,2.3L34.6,0L52.9,23.3L63.1,36.3L64.9,34.2L66.8,32.9L69.4,29.3L71.4,27.3L75.7,22.6L77,22L79,24L83.2,23.6L83.2,21.6L84.9,19.8L88.3,17.6L92.2,19.5L96,18.8L95.2,20.1L97.9,22.4L99,25.9L99.4,27.2L85.9,24.7L85.4,30.7L85.3,32.5L83.4,37.6L83.1,39.6L81,41.7L79.5,42.6L75.3,44.3L74,48.8L73.6,50.1L72.5,55.1L67,57.1L62.6,54L62.6,58.6L60.6,62.6L60.1,64.6L59,68.6L56.6,73.7L53.5,79.6L53,81.5L54.9,83L53,86L53.8,86.6L49.3,88.1L45.5,91.3L42,90.8L42.5,93.1L37.1,95.9L31.4,95.1L29.8,97.3L25.1,100L20.9,98.2L18.5,94.3L18.4,92.1L14,91.4L11.7,89.9L9.7,88.9L6.2,84.3L4.9,83L4.7,80.6L2.5,78.4L0.1,76.1L0.5,74L1.1,71.6L0.2,68.7Z","Illinois":"M23,41L23.6,38.8L23.7,36.8L25.9,36.2L27,33.8L28.1,31.2L28.8,28.8L28,26.8L26.3,25.3L27,22.2L28.5,22L31.1,21.3L32.9,20.1L35.2,19L36.1,16.9L36.8,15.3L38.3,12.7L38.3,11L37.9,9L34.8,7.2L34.4,5.5L32.6,4L31.2,3L38.6,1.9L55.4,1L68.2,0L68,3.4L69.5,6.4L70.6,8.1L71.8,11.6L73.6,21L75.9,47.5L76.1,56L76.3,58.2L75.7,60.2L76.6,62.3L77.2,64.6L77.9,67.4L76.6,68.6L76.3,71L75.4,72.2L74.5,73.7L73.5,74.9L72.9,75L73.1,77.8L72.2,79L72.7,79.2L72.2,80.9L72.3,82.4L72.3,84.1L71.1,85.8L71.1,88.2L72,90L68.2,91.6L66.6,92L67.3,95.2L67.3,97.5L64.9,96.9L62.3,95.9L59.5,95.4L58.1,97.4L57.3,99.3L57.2,100L56.1,98.6L56.2,99.3L54.5,99.1L53.1,96.3L52.2,94.8L53.3,93.7L53.1,92.1L51.8,89.6L51.8,88.6L50.8,87.3L49.6,86.5L48.5,85L47,84L45.5,84.5L45.8,83.1L43.9,82.3L42.8,81.5L41.2,80.7L39.6,79L39.5,75.9L40.5,73.3L41.5,71.1L42.1,68.3L40.2,66.2L37.4,65.5L35.7,67.4L34.3,65.2L34.2,63.6L31.8,59.2L28,55.8L26.8,54.7L24.2,52.6L23.3,50.7L23.4,49L22,45.5L22.4,41.6Z","New Mexico":"M15.5,0L26.3,1.5L36.8,2.7L45.1,3.7L45.2,3.9L54.3,4.9L69.1,6.3L70.8,6.5L79.8,7.4L98.2,8.7L97.5,17.5L97,17.4L96.4,25.2L93.7,61L92.2,77.9L90.8,96.1L81.2,95.3L72.3,94.6L63.7,93.8L56.2,93.1L38.8,91.2L38.6,92.7L38.2,93L38.7,94.3L39.7,95.2L26.7,93.6L15.2,92.2L14.2,100L1.8,98.4L5.3,73.3L6.5,65.2L10.1,38.7L11.5,28.4L15.5,0Z","Arkansas":"M0,7.9L14.2,7.6L29.7,7.3L46,6.7L69.5,5.6L88.9,4.5L89.2,6.4L90.5,6.9L90.9,8L90.6,10.1L89.8,11.3L88,12.5L87.8,13.7L86.2,15L85.2,17.5L98.1,16.5L98.4,17.3L100,18.8L99.4,19.4L98.6,18.9L97.6,19.3L97.7,20.2L98.9,21.1L97.4,21.5L96.8,22.7L95.6,23.3L95,22.8L94.1,23.4L94.1,24.6L94.8,25.5L96.1,25.1L96.2,25.9L94.2,27.3L95.3,28.2L95.1,29L93.6,28L92.7,28.3L92.5,29.5L93.2,30.4L92.5,32L92.2,30.4L91.2,30.4L90.2,31.7L90.1,32.6L91,32.8L91.3,31.9L92.2,32.5L91.6,34.6L90.5,34.8L90.8,35.8L91.9,35.9L92.5,36.9L91.6,37.5L92.8,38.6L92.1,39.3L91.3,38.9L90.6,39.3L90,41.7L88.3,41.4L88.1,42.6L89.3,43.6L89.4,44.7L87.6,46L86,46.8L85.6,45.5L84.8,45.6L85.3,47.1L85.5,48.9L85.2,49.6L84.3,49.5L84.2,47.7L83.2,49.5L83.7,50.3L85.1,50.2L85.3,50.9L84.5,51.9L83.7,52L83.6,50.6L82.9,51.1L83,52.5L83.9,54.4L83.1,55.8L83.7,57L83.4,57.6L81.9,58.6L81.9,59.8L81.2,60L81.3,58.8L79.7,59L80.3,60.5L79.8,61.1L78.4,61.5L78.2,63.1L77,62.2L76.5,63L77.4,63.8L78.9,63.7L78.5,64.8L77,64.2L76.1,64.9L76.3,65.6L77.9,66.2L77.6,67.6L75.6,68L76.2,68.9L75.4,69.3L75,68.4L73.6,69.2L73.8,69.7L75.2,70.3L74.1,71.9L74.7,73.2L75.9,73.9L72.7,74.3L72.7,75.5L73.3,76L74.3,75.7L75.1,76.7L73.9,77.2L72.4,76L71.1,76.8L73,78L73.1,78.8L71.2,79.7L72.2,81.3L71.2,82.8L72.6,82.4L72.6,81.3L73.5,81.9L73.4,82.9L71.9,83.4L72.7,84.2L73.8,83.9L74.3,82.4L74.9,82.9L73.3,84.9L73.4,86.2L74.3,87.7L74.9,86.5L75.4,86.9L74.5,88.2L74.7,90.1L74.3,90.4L72.7,90.3L72.3,91.1L74,92.1L73.2,93.7L56.9,94.4L51.2,94.6L27.1,95.2L13.3,95.5L13,82L11.7,81.6L11.3,82.1L10.1,81.1L9.2,82.1L7.7,81.5L6.4,82.4L6,81.6L4.4,81L4.3,79.9L3.8,80L4,50L4.2,35.7L0.7,12.9L0,7.9Z","California":"M26.5,0L32.1,1.7L34.1,2.2L38.5,3.4L47.2,6L54,7.8L50.5,21.2L47.5,32.6L51.7,41.6L60.5,54.9L71.8,71.8L76.6,80.6L77,81.7L77.6,83.3L77.8,84.1L78,84.8L79,86L79,86.8L77.6,87.7L76.5,88.5L75.7,89.9L75.5,91.4L75,92.7L74.1,93.4L73.2,93.8L73,94.7L73.1,96L73,97.2L74.1,97.5L74.1,99.2L73.5,99.9L72.3,99.9L53.6,97.8L53.4,96.3L53.1,95.1L53.3,94.5L53.3,92.2L51.8,89.3L51.1,88.4L50.2,87L49.4,86.2L48.3,84.9L47.6,85.3L46.5,84.4L46.9,83.8L46.4,81.9L44.7,81.5L43.9,81.3L42.4,80.3L41.5,79.6L40.8,77.8L40.3,77.1L38.8,76.4L37.9,76.1L36.5,75.3L34.4,74.7L33,73.8L32.7,72.1L33,70.8L32.7,70.1L33.5,68.1L32.7,67.7L31.9,66.6L32.5,65.3L31.7,64.5L30.9,62.6L30,61.6L29.4,59.8L29,58.4L28.4,56.5L27.4,55.1L27.5,53.5L27.6,52.6L28.2,52.6L29.4,51L28.8,49.1L27.5,49L26.5,47.2L26.3,46.5L26.1,45.8L26.4,44L26.1,43.1L26.8,40.8L27.6,41.5L27.3,42.4L28,43.2L28.7,44L29.2,44.6L28.8,43.3L28.5,41.9L28.1,41.2L28.4,40.1L27.8,39.4L28.4,39.1L29.2,39L28.5,37.8L27.5,38.7L27.4,39.2L27.6,40.1L27.2,40.4L26.6,40.1L25.8,39.4L25.2,38.3L24.5,37.7L23.9,37.8L24.8,36.5L24.9,35.6L24.4,35.1L24.3,33.6L23.2,32.2L21.8,29.1L21.5,27.9L22.1,27.1L22,24.1L22.9,22.6L23.1,21.3L23.1,19.9L22.7,19.1L22.1,17.7L21.6,16.6L21.1,14.6L21,13.4L22,12L24.1,9.6L24.3,8.5L25.1,7L26.1,4.2L25.9,2.4L26.2,1Z","Delaware":"M20,11.3L22.4,6.2L25.3,2.8L29.9,0.4L33.8,0L38.9,1.2L37,4.3L35.6,10.6L31.9,14L31.5,18.1L34.6,20L34.3,26.3L41.9,34.8L45.2,36.3L49.4,43.5L49.2,47.1L51.5,53.9L56.8,58L58.1,62.4L66.6,69.3L70.1,70.4L72.2,68.8L75.7,78.2L80,92.8L61.1,97L44.6,100L23.1,23.4L20,11.3Z","Hawaii":"M74.9,67.8L75,67L76.7,65.4L77.5,65.3L78.2,63.7L79.3,62.8L79.5,61.5L78.7,60.6L78,59.2L77.9,57.9L78.2,56.8L78.9,56.5L81.1,57.3L81.4,57.9L83,58.7L84,59.6L84.9,59.4L86.7,60L90.7,61.9L93.5,64.2L94.5,65.4L94.3,67.8L96.1,67.7L96.6,68.8L96.6,69.8L98.2,71.3L100,72.2L99.8,73.2L96.7,76L93.6,77.6L92.1,78L90.3,77.9L89,79.1L87.9,79.6L87.1,80.3L86.1,80.6L85,81.8L85.1,82.4L84.1,84.2L82.7,85.4L81.6,84.3L80,83.3L78.5,82.8L77.7,81L78.3,76.4L77.6,73.4L77,73.2L76.5,70.6L74.7,68L74.9,67.8ZM61.8,42.7L62.5,40.9L64,40.3L64.9,40.9L66.4,43.3L68.2,42.7L69.4,42.1L71.3,42.5L71.3,42.8L73.2,44L73.6,44.7L75.9,45.3L76.2,46.9L74.9,48.4L73.1,49L72.1,48.8L69.8,49.8L68.3,50L67,49.2L66.6,45.7L65.7,45.3L65.1,45.7L63.2,44.8L62.3,43.8L61.8,42.7ZM54.5,43.1L56,42.5L57.9,42.8L59.1,43.9L59.6,45.1L59.1,46L57.6,46.6L56.5,46.7L55.6,44.1L54.5,43.1ZM49.6,38.9L50.7,37.4L50.5,36.3L55.8,37.2L56.5,36.5L56.9,37.3L58.5,37.5L60.4,37.2L61.6,37.7L61,38.7L59.8,39.6L58.3,40L53.9,38.8L50.7,39.2L49.6,38.9ZM30.2,28.7L33.2,28.5L35.4,26.1L36.4,25.9L37.3,27.6L39,29.7L38.9,31.2L40.2,32.3L40.5,31.2L41.3,31.3L41,32.4L41.6,33.5L42.7,34.7L41.6,35.4L40.4,35.1L39.3,35.5L37.9,34.5L36.1,34.3L33.5,34.6L32.9,33L32.1,32.4L31.9,31.5L31.1,30.6L31.1,29.5L30.2,28.7ZM0,18.9L0.1,18.1L0.9,17.4L1.2,16.5L4.6,14.7L5.6,15.2L6.1,14.7L7.8,14.6L8.8,15L9.9,16.5L9.9,17.4L9.1,18.5L9.2,20.4L8,21.6L6.8,22.3L6.2,22.1L3.7,21.8L2.4,20.5L0.4,19.8L0,18.9Z","Iowa":"M2.8,18.9L13.6,18.9L26,18.8L42.9,18.5L56.9,18.2L74,17.5L81.8,17.1L81.6,18L82.2,18.9L82,19.9L83.7,20.9L84.5,22.1L82.8,24.8L83,26.8L83.5,28.3L83.6,29.5L84.3,30L85.1,33L87,34L90.3,34.7L91.3,36.2L91.7,37.5L91.6,38.2L92.8,38.8L93.2,39.4L94.5,40L95.4,41.2L95.2,42.1L95.9,43.2L98.6,44.5L99.5,45.3L99.6,46.8L100,47.6L99.7,48.5L99.9,49.7L99.5,51.9L98.2,52.7L97.6,53.4L97.4,54.6L97.4,56.5L96.3,57.1L95.6,58L93.6,58.3L92.7,59.5L91.4,59.8L89.6,59.8L88.5,60.6L87.8,60.3L86.7,60.9L86.4,63.1L85.8,64.5L87,66L87.9,66.2L88.6,67.4L88.7,68.6L88.5,71L88,71.4L86.6,73.5L86.6,74.5L86.3,76.5L85.4,77.3L84.4,77.3L82.8,78L82,79.4L82.7,80.3L82.6,82.6L81.9,82.9L80.9,82.8L80.3,82.3L80.1,81.3L79.6,81.3L78.7,80.4L78.5,79.6L77.6,79.4L76.8,78.2L71.1,78.7L60.7,79.3L52.8,79.8L48.3,79.9L39.7,80.2L31.2,80.4L13.3,80.3L13.6,79.8L13,78.7L12.1,78.3L11.4,77.2L12.1,76.4L12.1,74.4L12.5,74.1L12.2,72.8L12.3,72.1L11.7,71.3L11.8,69.7L11.5,68.3L12.1,67.7L11.1,67.7L10.8,65.5L11.4,65.7L11.6,65L10.5,64.5L10.9,61.9L9.6,61.6L9.8,60.7L9.2,60.1L8.8,60.8L8.2,60L8.4,59.4L7.9,58.4L8.1,58.1L7.8,56.9L8.6,54.6L8.1,54.3L7.2,52.5L7.7,51.1L6.1,50.6L6.2,49.7L5.5,49.5L5.5,48.1L4.4,47.1L4.2,45.9L4.7,45.6L4,44L3.2,43.1L3.3,42L3.8,41.1L3.6,40.3L2.8,40.1L2.1,39.5L2.4,38.7L1.4,36.7L0,35.6L0,34.3L1.4,32.5L1.4,31L2,30.3L1.9,28.4L2.6,28.1L3,26.9L2.6,26.3L2.3,24.7L1.2,24.7L0.9,23.1L1.7,22.9L1.8,21.3L0.7,20.3L0.6,18.9L2.8,18.9Z","Kentucky":"M3.3,67.4L2.9,65.6L3.7,64.1L5.8,62.9L8.6,64.2L11.3,65.3L12.8,63.7L11.4,61.5L12.6,58.9L14.3,58.3L17.2,56.9L15.7,54.5L16.9,53L18.5,52.2L18.4,50.2L19.9,50.3L22.1,51L23.1,49.8L22.9,48.3L24.9,48.7L28.4,50.1L29.5,51.1L30.6,48.8L32.9,47.2L34.4,48.3L35.9,48.3L36.5,49.1L37.7,47.7L37.4,45.8L38.4,44.9L38.8,44.5L39.1,43.4L40.5,43.8L42,45.8L43.9,46.6L45.1,45.6L45.6,44.1L46,41.7L46.7,40.4L48.5,39.6L50.3,36.9L50.4,32.9L52.4,31.8L54.3,32.5L57.8,30.2L58.6,29.3L57.9,28.3L58.1,26.7L58.1,24.7L59.9,24.6L62.3,24.4L63.2,24.1L64.6,25.1L65.5,26.4L66.8,28.9L70,28.9L72,29.7L73,30.8L75.1,30L77.1,29.9L79.7,30.9L81.5,30.2L82.6,28.8L83.5,28.2L85.7,30.4L87.3,30.6L89.4,32.7L89.9,34.6L89.6,36L89.3,37.3L90.8,38.8L92.2,40.1L92.2,41.6L93.1,42.4L95.3,45.3L96.5,45.9L97.9,46.8L95.4,52.4L92.9,53.9L91,57L89.2,58.4L89.2,60L86.7,61L86.1,63L83.8,63.9L80.8,65.1L79,66.5L74.7,67.2L62.9,68.4L58.1,68.6L49.3,69.6L42.4,69.9L39.2,70.5L31.6,71.1L21.4,72.1L18.4,71.6L18.9,74.8L1.6,75.9L0.4,74.1L2.1,74.9L2.9,73.7L2.7,72.1L3.8,71.1L3.4,69.8L3.3,67.4Z","Maryland":"M0,40.1L41.9,32.3L67.6,27L78,29.7L92.7,58.1L100,60.2L99.1,67L90.6,71.8L88.8,72.7L86,75L84.9,73.6L86.2,70.9L85.4,68.9L83.1,70L84.6,66.9L83.3,62.8L81.8,66.4L81.4,64.3L79.7,65.2L80.2,66.9L78.3,67.6L75.8,65.6L74,60.7L73.1,57.8L74.5,57.6L75.6,57.6L78.7,57.9L75.7,56.5L72.9,54.2L71.6,54.7L71.2,56L71.9,51.1L73.7,51.4L72.2,48.5L70.2,49.9L69.7,51.6L70.1,46.1L72.6,47.5L72.6,45.4L71.9,44.4L71.4,46.1L70,43.1L71.2,37.5L74.5,35.7L74.5,33.4L74,30.4L71.3,32.7L72,34.3L69.2,36.5L68.8,34.6L69.3,37.7L68.1,36.7L68,38.6L68,40.3L65,42.3L62.9,41.2L66.9,44.1L68.4,47.3L67.6,50.4L66.6,51.9L66.3,54.7L67.4,57.1L68.6,61.1L72.1,64.4L70.7,66.4L72.2,66.6L72.6,68L75,71L75.5,73.6L72.3,70.9L71.8,72.6L69.7,70.7L66.9,69.9L63.9,69.2L63.2,70.1L59.9,68.1L54.9,68.7L52.8,65.7L55,60.8L56.4,58.2L58.2,52.8L53.5,52.5L50.5,51.7L48.2,49.9L44.1,49.1L44.8,45.8L42.1,44.1L38.8,44.3L37.6,41.7L34.8,39.6L35.1,37.9L32.5,37.1L28.8,35.9L25.8,38.3L23.3,39.7L22.8,40.6L20.1,42.2L15.2,40.8L14.7,39.9L12.3,45.9L9.1,45.6L6.5,49.4L5.4,51L3.2,53.9L0,40.1Z","Michigan":"M48.9,96.9L51.2,94.5L53.8,88.1L54.7,84.2L54.4,76.9L53.2,73.3L50.2,67.2L49.2,65.2L50,63.4L49.6,59.6L49.8,57.1L51.3,53.2L51.3,50.9L50.9,48.1L52.7,46.4L52.7,43.6L54.2,42.4L55.7,42.6L56.9,40.1L58.3,37.9L57.6,39.4L57.5,42L58.1,42.7L57.7,44.3L58.5,45.3L58.6,43.2L59.5,41.5L58.8,44.6L59.3,45.6L60.5,39.2L60.2,36.7L62.6,34.8L65.2,34.1L63.7,33.5L62.5,31.4L63.6,29.9L63.4,28.1L66.1,27.3L70,29.2L71.5,28.8L74,30.2L76.7,31.1L79,32L81.8,32.6L83,34.3L84.3,36.1L83.5,37.2L83.3,38.3L84,40L85.2,41L85.8,42.9L85.8,45.8L85.6,49.3L84,50.6L83.6,54.3L82.6,55.4L80.1,57.1L79.9,59.9L81.3,61.5L81.9,61.5L83.4,62.1L84.8,60L85.3,58.8L86,57.6L86,56.3L87.6,55.1L90,54.1L91.5,53L93.7,54L95.3,56.5L96.3,60.2L98.1,66.3L100,70.2L99.6,73.2L99.6,76.6L98.3,77.6L97.7,77.4L98.2,75.7L96.1,76.3L96.5,77.7L95.5,78.5L95.3,81.5L93.1,83.7L92.7,86.7L92,88.9L91.3,90L90.3,91.7L90.3,92.7L73.8,95.3L61.6,95.7ZM0,20.2L4.4,18.2L6.3,16L8.2,15.3L10.1,15L13,13.8L15.9,12L16.9,10.2L19.3,7.9L21,6.7L24.4,3.7L28.7,3.1L29.8,4.1L27.1,4.6L26.1,6.2L24.4,7.8L23.6,9.2L23,10.3L22.1,11.9L22.2,15.5L24.4,12.5L25.5,12.1L24.1,14.1L26.3,12.5L28.4,12.5L30.4,13.6L32,14.3L33,15.7L34,17.1L35,18.6L38,18.5L39.5,17.8L40.7,19.1L41.7,18.4L42.8,19L42.5,17.3L43.5,17.3L44.1,18.5L46.6,16.3L49.3,14.7L52.7,13.9L56.3,13.5L59.7,11.8L62.2,11.4L61.5,14.3L61.4,15.5L62.9,16L65.8,15.7L66.9,16.7L68.7,15.1L70.9,14.3L72.3,14.6L72.6,17.7L71.6,19.2L72.8,20L74,20.6L74.6,22.2L76.1,22.6L77,22.5L76.4,20.8L78.6,20.5L79.9,21.9L80.4,23.2L78.6,23.1L76,23.1L73.4,23.3L70.4,24.4L68.5,24L67.5,23.2L66.6,23.3L66.2,24.7L66.3,26.5L65.1,25.6L63,24.1L60.7,23.7L58.5,23.3L56.1,24.4L55.1,25.7L52.9,25.8L51.1,26.1L48.5,26.7L47.7,29.3L47,29.8L45.8,30.9L45.3,31.6L45.1,32.7L43.8,31.5L44.7,29.8L45.7,28.5L45,27.8L42.8,28.7L42.5,30.2L41.2,31.6L40.5,29.7L39.7,29.8L38.6,32.4L37,36.1L36.5,37.5L34.3,41.6L33.7,42.1L33.1,39L32.9,37.4L31.3,38.2L30.9,36.9L31.6,35.6L31.5,34.7L31,33.3L31.1,32.2L29.3,31.6L27.7,31.3L27.8,29.9L25.7,28.5L24.1,28.1L22.6,27.8L21.4,28.4L19.5,28.1L15.7,26.3L3,22.1L1.2,20.9L0.3,20.8Z","Mississippi":"M27.6,44L26.9,41.9L28.5,41.4L28.6,39.5L29,38.2L27.7,38L29,35.3L28.1,36L26.6,35.6L27.8,34.4L27.1,34.9L26.8,33.9L27.5,31.9L25.9,30.3L28.1,30.6L28.5,29.4L27.2,29.2L29.8,27.9L28.3,26.3L28.1,24.5L29,23.5L30,23.9L31.2,22.8L30.1,21.2L30.7,20L32.2,19.6L30.3,19.1L31.7,19.2L33,17.6L32.9,15.8L34.1,16.6L34.6,15.5L36.1,14.2L36.3,12.1L35.5,9.4L36.2,10.2L37.5,9.2L36.1,8.7L36.5,6.6L37.4,8.1L37.5,6.1L37.7,4.9L39.3,5.3L40.7,3.3L54.1,1.6L74.5,0L76.3,2L75.7,26.2L75,63.7L77.6,84.6L77,95.8L75.6,95.7L74.1,95.2L71.5,94.9L69.6,94.9L63.2,97.2L62.7,95.7L62.6,97.2L60.7,99.7L58.5,100L57.1,97.9L56.2,95.5L54.8,93.6L53.6,91.1L53.3,89.2L53.6,87.8L54.7,83.6L42.4,84.3L21.5,85.4L22.7,83.9L22.2,81.7L21.2,79.9L23.3,79.6L22.2,77.2L23.3,77.7L24,77.1L23.1,74.4L24.9,73.6L23.6,73.3L23.3,72.1L25,72.5L25.7,70L27.2,69.4L25.9,67.7L28.5,66.2L30.2,64.1L29.2,63L30.8,62.4L30.5,60.8L28.6,61.8L30.9,59.6L31.8,59.2L32.3,58.4L31.4,57.2L31.6,55.8L30.5,55.6L29.2,53.8L31.2,54.3L30.8,51.7L30,52.1L28.2,51.5L29.8,49.6L27.9,48L29.4,46.3L28.2,44.5L28,46.1L27.6,44Z","Montana":"M2.6,18.2L9.4,19.7L16.1,21L21.6,22.1L27.1,23.1L39.3,25.2L43.3,25.9L49.7,26.8L59.6,28.3L65.8,29.1L72.3,29.9L80.1,30.8L86.9,31.5L93.2,32.1L100,32.7L99,45L98.9,46.6L98.3,53L97.3,64.7L96.9,70.1L96.3,77.6L95.9,81.8L95.8,81.8L89.6,81.2L79.6,80.2L79.5,80.3L76.6,80L69.5,79.1L69,79L57.2,77.6L52.2,76.9L52,76.8L46.4,76L43.3,75.6L42.5,75.5L38.2,74.9L37.5,74.7L35.2,74.3L34.4,78.9L34.2,80.8L33.6,80.4L33.5,79.9L32.9,79.2L33,78.7L32.3,77.3L31.7,76.9L31.5,77.4L30.9,77.3L30.9,77.8L30.3,78.5L30.7,79.2L30.4,79.3L29.7,78.9L29.4,79.1L28.7,78.8L28.5,79L27.5,79.2L27.2,78.5L26.2,78.7L25.8,78.5L25.1,78.7L24.5,78.4L24,77.9L23.7,77.8L22.9,78.2L22.5,79.2L21.8,78.6L21.6,78.8L21.2,78.5L20.2,78.3L19.8,78L19.2,78.1L18.6,78.8L18.7,79.4L18.4,79.6L18.1,79L17.2,78.2L17.1,77.6L17.3,77.3L16.8,76.2L17.1,76L17.1,75.3L16.9,75L16.8,74.1L15.9,73.3L15,73.6L15,73.1L14.2,72.4L14.1,71.3L14.5,71.3L14.7,70.1L14.2,69.5L14.3,69.3L13.8,69L13.7,68.2L13.1,67.3L12.9,66.4L13,65.6L12.7,64.7L13.1,63.9L12.5,63.8L12.9,62.9L12.2,62.2L11.6,61.4L11.3,61.4L11.2,62L10.7,62.2L10,62.9L9.5,63.1L9,62.9L8.8,63.4L8.1,63.8L7.5,63L7.2,62.3L6.5,62.2L6.7,61.6L6.6,61.2L7.2,60.9L7.2,60.3L6.9,59.6L7.6,58.7L8.4,58.9L8.6,58.5L8.4,57.8L8.7,57.6L8.2,57L8.1,56.4L8.5,55.8L8.1,55.4L8.2,54.9L8.8,54.9L8.8,53.7L9.2,53.7L9.5,53L9.5,52.4L10,51.8L10,51.1L10.4,51L11,49.4L10.7,49.1L10.2,49.1L9.7,49.3L8.5,49L8.4,48.5L8.6,48.2L8.1,47.7L7.4,48.1L7.4,47L6.6,46.5L6.3,45.8L6.6,45.1L6.1,44.4L5.7,44.3L5.6,43.3L4.9,42.1L4.5,41.8L4.1,40.4L3.4,40.1L2.6,39.5L2.5,38.9L1.1,37.4L2,37.4L1.7,37L1.7,36.5L1.4,36.1L2,35.7L1.7,34.9L1.9,34.4L1.3,33.6L1.2,32.8L0.9,32.3L0.1,30.5L0,30.5L2.6,18.2Z","New Hampshire":"M35.2,13L34.8,11L36,8.4L36,5.6L34.6,4.8L36,4.5L37.9,1.4L39.8,2.9L42.2,2.4L42.8,0L49.1,19L53.7,33.4L59.5,52.6L62,60.3L62.7,60.8L63.1,65.9L64.6,68.5L69.3,71.7L69.9,74.9L73.7,76.4L72.5,81.3L72.6,83.8L71.9,84.5L69.7,84.1L67.3,85.8L66.9,87.9L65,87.8L63.9,89.3L64.5,91.1L62.9,91.4L62.1,93.3L44.3,97.3L31.9,100L29,97.7L28,95L27.9,92.4L29.3,91.4L29.7,89.9L28.7,88.4L29,85.9L28.2,85.1L27.7,81L28.2,78.8L27.3,77.2L27.1,73L26.4,71.8L26.3,69.5L27.4,68.1L27.1,64.4L28.9,61.4L28.6,58.3L29.9,54.1L29.1,52.9L30.4,49L28.7,45.7L28.7,43.9L27.9,42.9L28.3,40.9L31.3,39.1L33.5,38.3L33.2,37.3L35.6,35.5L36.6,32.9L38,31.5L37,29.8L37.9,29.2L37.4,26.8L36.4,26L34.4,23L35.4,21.5L35.4,18.6L36.3,16.6L34.6,14.3L35.2,13Z","New York":"M0,73.4L3.6,70.1L5.5,67.9L6.9,66.3L7.4,64.9L9.5,62.9L8,60.2L6.7,58.6L6.1,57.4L8.1,54L12,52.3L16.6,51.5L20.8,51.3L23.8,52.5L28.7,50.6L30.6,50.5L32.4,49.5L33.9,47.4L37.6,44.9L38.4,43.7L37.3,39.9L36.7,38.7L37.5,38.9L38,37.6L36.2,37.5L35.5,36.4L34.7,35.4L35.8,33.4L36.5,31.9L39.1,29.9L40.3,27.1L45.1,20L47.8,17.4L49.3,16.5L51,16.4L57.3,15.1L66.4,12.6L66.7,15.5L67.2,17L68.9,20.8L69.1,23L69.7,25L69.2,28.6L69.9,30.3L70.6,32.1L70.9,35.3L71.5,36.3L72.4,35.1L73.4,36.5L75.8,47.9L76.3,49.3L76.5,61.4L78.7,73.9L77.3,77.6L78.6,79.3L77.7,80.8L77.2,82.1L78.4,81.4L79.2,80.7L80.8,79.5L81.8,79.1L84.1,79.4L85,78.1L89.4,77L92.7,74.7L95.1,72.3L95.3,74.2L96.5,73.7L98.9,73.2L100,72.4L97.4,74.9L92.5,78.9L87.2,82.8L84.3,84.3L81.4,85.7L76.9,87.4L75.9,87.1L75.5,85.7L75.7,81.7L75.4,79.8L64.5,76.2L63.7,75.1L62.8,75.1L61.5,74.8L59.7,73.7L59.3,72.9L58,70.4L56.8,69L55.3,68.2L49.5,68.4L35.3,71.4L24.2,73.6L11.6,76L0,73.4Z","Ohio":"M6.3,19.1L14.9,17.8L32.3,14.8L32.6,15.5L34,15.8L34.9,15.3L36.9,16.6L40.3,17.4L41.8,18.8L43.2,19.2L44.6,18.1L44.9,17L46,18.1L47.3,17.9L47.3,18.6L49.7,20.6L52.5,21.5L54.6,19.9L56.7,19.4L57.7,18.5L61.1,16.6L62.6,17L66.4,16.6L68.9,14.2L71.5,10.8L74.1,8.1L74.8,7.9L79.1,4.8L81.1,4L88,0L93.7,35.1L91.6,36.1L91.1,37.3L92.1,38.2L93,39.7L92.9,41.6L93.5,43.8L93.3,45.3L92.8,45.9L92.2,48.4L92.3,49.9L91.8,50.6L92.3,53.3L92.2,54.9L91.2,55.3L91.7,56.3L91.1,57L91.3,58.1L90.7,59.5L91.5,60.2L91,61.2L91,62.8L89.9,63.3L87.6,66.4L86.6,68.5L85.7,69L85.1,70.2L84.2,70.4L82.8,71.7L81.8,71.7L80.6,70.3L78.6,72.5L78.7,74.4L76.6,74.5L76.4,75.9L75.3,77.3L75.8,79.4L74.6,80L75.8,81.9L75.6,83L76.2,84.1L75.1,83.6L73.8,85.8L73,85.2L73.4,84.1L72.5,82.9L71.7,82.9L70.9,82L69.4,83.7L68.6,85.9L68.8,87.4L67.5,88.8L68.6,91.1L69.1,93.3L68.9,94L67.2,94.3L66.9,94.7L66.7,98.2L65.1,98.7L62.7,100L61.4,99.7L60.8,98.5L58.2,96.5L56.7,96.6L55.8,96.1L54.1,91.8L52.4,92.8L51.4,93L51.1,93.8L49.9,94.6L49.5,95.9L47.5,96.1L46.7,97L44.9,95.7L42.8,95.5L41.6,94.9L39.7,95.6L38.9,97.3L36.7,96.8L36.3,95.8L35,95.2L34.6,94.4L32.1,93.9L30.2,94.6L27.3,94L26.5,91.7L25.3,90.2L24.8,88.9L23.8,88.2L22.1,87.9L21.8,86.7L21,86.3L20.3,87.1L18.6,87.9L16.8,87.4L15.5,86.3L14.1,87.5L12,68.9L10.6,55.9L9.4,44.6L6.3,19.1Z","Oregon":"M27.6,8.9L28.3,8.9L28.7,9.7L28.5,10.4L28.9,11.1L29.9,11.4L31.3,11.1L31.8,11.3L33.5,13.5L33.6,14.3L33.9,15.6L33.8,17.1L33.5,17.9L33.6,18.5L33.1,20.3L33.9,21.2L35.8,22.4L36.8,22.7L37.2,23.3L38.1,23.5L38.9,23.3L39.8,23.4L42.2,22.9L42.8,22.5L43.4,22.4L44.2,22.8L46.4,22.9L47.7,23.8L48.4,23.8L49.6,24.7L49.6,25.8L50.2,25.9L50.8,25.4L52.4,25.7L52.8,26L53.4,25.7L55.3,25.5L56,25.2L56.8,25.5L57.2,26.3L58.3,26.6L60.4,26.7L61,26.3L62.1,26.2L63.4,25.9L65.2,26L66.7,26.2L67.4,25.6L68,25.4L68.8,25.9L71.4,26L72.7,26.5L74.1,26.1L74.5,25.8L83.6,28L96.4,31.1L96.7,32.4L97.5,34.2L98.2,34.3L98.4,34.9L99.2,35.2L99.6,35.7L99.5,36.8L100,38L98.7,39.4L98.5,40.1L98.1,40.3L96.7,42L95.5,44.6L94.5,45.7L93.8,46.1L93.6,46.8L93.7,47.6L92.1,49.6L90.5,50.1L89.1,52.4L88.9,52.9L87.9,53.5L87.8,54.4L87.4,54.8L87.8,55.9L87.3,56.3L87.7,57.1L88.5,56.9L89,57.8L89.8,57.9L89.7,58.5L90.2,58.7L90.3,59.4L89.8,60.1L89.2,60.2L89.5,61.3L88.6,62.8L88.4,63.5L88,63.6L87.7,64.3L81.5,92.2L74.7,90.7L64.8,88.4L62.6,87.9L56.9,86.5L51.1,85L48,84.2L44.8,83.4L36.4,81.2L25.7,78L21.5,76.8L18.6,76L14,74.7L12.9,74.3L10.6,73.8L6.4,72.6L1.1,70.9L0.3,69.8L-0,68.7L0.3,67.6L0,66.4L0.2,65.1L0.6,63.5L1.8,61.6L1.9,60.3L1.6,59.9L1.6,58.9L1.2,58.7L1.2,57L3,55L3.8,53.3L4.5,52.4L5.1,51.1L5,50.5L5.9,50.1L6.9,49L8,47.3L9.9,43.7L11.7,39.4L12.8,36.3L13.7,34.5L14,33.6L15,31.3L15.7,28.7L16.3,27.7L18.1,24.2L18.8,22.3L19,21.1L19.5,20L19.6,19.1L19.9,18.8L20.8,16.6L21,15.5L20.8,15L21.4,13.9L21.6,12.8L21.5,12.2L22.2,11.9L22.5,11.4L22.8,9.8L22.6,7.9L22.8,7.8L23.5,9.1L23.9,9.4L24,8.9L25.2,8.9L25.5,9.4L26.2,9.1L26.6,9.3L27.6,8.9Z","Tennessee":"M5.9,52L6.2,52L6.5,50.7L7.5,50L7.1,49.2L6,48.5L6.1,48.2L7.4,48.3L8,47.8L7.1,47.3L7,46.8L7.9,46.8L8.2,46.2L7.7,45.4L8,44.7L7.7,44.4L8.4,44.4L8.8,44.9L9.2,44.3L10.5,44.1L16,43.8L25.2,43.1L25.4,42.4L24.8,40.4L27.4,40.4L27.4,40.9L32.4,40.3L36,40L42.2,39.2L42.5,39.5L43.1,39.1L45.2,39L48.7,38.9L51.1,38.8L55.1,38.4L58.5,37.9L60.6,37.7L62.7,37.7L66.2,37.4L72.7,36.7L76.2,36.4L76.4,36.1L81,35.5L81.2,35.5L87.8,34.6L96.7,33.3L96.8,33L100,32.6L99.7,33L99.5,33.9L99.8,34.8L99.4,35.7L99.9,36.8L98.8,36.6L97.6,37.6L96.6,40.5L95.5,40.9L95.2,40.3L94.3,40.3L94,40.7L93.5,40.7L92.3,41.6L91.8,42.9L90.8,43.9L90.1,43.8L90.2,42.8L89.7,42.3L88.1,43.6L88.1,44.3L87.7,44.8L87.3,44.4L86.8,44.6L86.9,45.6L86.3,47L86,47.3L85,47.2L84.1,47.7L83.8,48.2L83.2,48.4L82.7,49.5L82.2,49.4L81.9,49.9L81,50.4L80.6,51.1L77.2,51.6L76.7,52.3L76,52.5L75.7,53.1L74.8,53.8L74.6,54.3L74.8,54.8L74.5,55.2L74.7,56L74,56.8L72.8,57L72.6,56.7L71.7,57.4L71.8,61L64.4,61.9L59.1,62.5L56.4,62.8L53.8,63L41.6,64.2L34.6,64.7L25.3,65.4L25.3,65.6L17.8,66.2L10.5,66.8L0,67.4L0.2,66.7L1.2,66.9L1.5,65.5L1.9,65.2L2.4,65.5L2.8,65.1L2.1,64.4L2.6,64L2.3,63.5L1.7,63.4L1.5,62.8L2.1,62.7L2.5,61.5L1.9,61.1L1.7,61.6L1.2,61.5L1.3,61L1.9,60.2L2.5,60.2L2.7,61.2L3,60.2L2.7,59.7L2.7,59L3.3,58.8L4.2,59.4L4.3,58.9L3.7,58.4L4.8,57.6L4.8,57L4,57.3L3.6,56.8L3.6,56.1L4.1,55.7L4.5,56L5.2,55.7L5.5,55L6.4,54.7L5.7,54.1L5.7,53.7L6.2,53.4L6.7,53.7L7.1,53.4L6.1,52.5L5.9,52Z","Utah":"M27.3,0L29.2,0.5L51.3,4.2L51.6,4.4L60.2,5.8L66.2,6.7L63.4,24.6L70.6,25.7L83.4,27.6L89.8,28.4L88.9,35.3L88.6,37.4L85.2,61.9L84.1,69.2L83,77.1L82.9,79.2L81.4,90.5L80.9,93.3L80,100L71.9,98.9L60.1,97.1L59.7,96.9L46.9,95L31.2,92.3L17,89.8L10.2,88.4L10.5,86.6L13.6,70.7L15.3,61.9L21.9,27.8L23,22.4L27,1.9L27.3,0Z","Virginia":"M95.1,39.4L95.5,38.6L100,37.1L99.2,39.8L98.9,40.2L98.2,40.1L97.7,40.8L97.1,42.5L96.9,44.6L97.2,45.3L96.6,47.1L96.9,47.2L96.4,49.2L95.7,50L95.9,50.8L95.9,51.7L95.2,52.9L94.4,53.2L94.2,53.7L94,52.7L93.1,51.2L93,50L93.2,49.4L93,48.3L93.3,45.2L94.1,42.7L93.8,42.3L94.7,41.9L95.1,40.9L94.8,40.3L94.2,40.4L95.1,39.4ZM19.2,60L19,61L19.9,62.5L22,63.7L25,64.5L26.6,63.2L29.1,63.4L32.9,61.5L32.9,60.4L34.4,60.4L36.8,58.3L37.9,59L40,56.8L39.3,56.4L39.8,55L39.8,53.6L40,52.3L42.2,49L42.5,46.7L44,44.2L44.3,42.7L44.6,40.7L46.3,39.1L49.4,40.9L50.4,38.9L51.4,36.5L51.6,34.3L53.8,34.4L55.1,31.4L56.2,30.3L56.9,29.6L58.2,26.9L58,25.7L58.4,23.9L65.2,26.2L66,23L67.8,22.8L69.3,23.8L69,25.6L71.3,26.1L72.6,27.1L74.3,27.6L75.7,28.7L76,30.8L75.2,32.4L73.8,32.6L73.4,35L74.3,37.4L76.6,36.4L77.4,36.2L78.4,37.9L80.2,39.1L81.7,39.2L83,38.7L84.2,39.8L85.2,40.5L86.9,41.2L88.4,42.8L88.3,45.2L88.6,46L86.3,46L84.6,44.6L81.5,42.7L80.7,42.1L80,42.2L82.6,44.5L84.2,45.1L85.8,47L87.3,47.1L88.1,48L89.1,48L90,49.8L88.9,50.4L87.6,50.6L89.1,51.8L87.7,53L88.8,53.7L90.2,54L90.5,56L89.3,56.9L87.1,55.4L86.3,54.3L84.6,53.7L83.7,53.6L82.7,53.3L82.4,54.3L84.6,54.8L85.2,53.8L85.8,55.9L86.9,56.3L88.7,58.1L90.2,57.3L90.4,56.7L91.6,56.7L94.3,56.3L95.7,58.8L97.4,61.9L84.4,64.7L52.2,70.9L37.3,73.1L31.3,73.8L25,74.6L21.9,74.6L12.3,76.3L5,77.3L0.3,77.5L3,76.4L5.7,74.9L6.4,74.1L8.3,72.6L9.5,71.3L10.3,69.9L10.8,68L13.9,65.6L19.2,60Z","Washington":"M100,31.4L92.5,64.4L89.5,80.8L89.2,86.5L62.4,80.5L56,80.3L53.5,80.6L48,80.6L43.4,81.1L40.7,79.5L36.9,80.4L33.7,80.2L31.6,77.8L26.5,76.6L24.1,76.7L19.2,77.4L16.5,76.1L13.8,71.3L14.2,67.9L11.6,62.8L8.2,62.5L7.5,59.9L4.6,58.4L2.4,59L1,57.1L1.5,53.7L1.9,53.8L2.1,54.9L3.8,53.6L5.5,50.5L3.3,50.2L2.8,46L4.8,46.3L4.7,44.9L3.2,43.9L3.2,43L3,37.3L3.4,29.3L2.2,26.6L2.5,21.2L3.7,17.5L7.4,20.5L10.4,22.7L13,24.7L18,26.5L21.5,27L24.1,29.2L24.1,31.1L24.5,29.7L26.3,29.4L26.8,29.8L26.3,32.5L25.6,34L24.2,36L24.1,35L20.9,37.6L18.8,42.1L18.6,41.7L22.5,37.4L25.4,35.3L27.1,33.1L26.7,36.7L26.6,39.8L26.2,41.2L25,43.4L23.4,46L22.5,43.6L22.8,46.1L21,46.4L21.6,43.1L19.9,46.1L21.9,47.8L24.7,45L26.1,44.9L27.5,40.2L28.8,37.7L30.8,33.9L31.6,32.2L31.1,28.6L30.1,30.2L29.2,29.9L30.5,27.6L31.5,26.8L30.3,24.3L29.1,22.6L30.6,23.9L32.3,22.3L32.1,19.5L31.5,18.2L30.2,17.5L30.5,14.8L38.7,15.8L55.3,20.4L85.8,28.1Z","Wisconsin":"M15.9,6.5L18.9,6.7L23.7,5L28.9,2.8L31.8,0.5L33.8,0L34.6,3L33.9,5.8L32.5,8.2L35.5,6.9L38.2,7.8L41.2,9.1L42.4,9.3L44.9,11L62.1,16.6L67.2,19L69.7,19.4L71.4,18.6L73.4,19.1L75.6,19.5L78.4,21.5L78.3,23.3L80.4,23.8L82.8,24.6L82.8,26.1L83.3,27.9L83.5,29.2L82.6,30.9L83.2,32.7L85.3,31.6L85.6,33.7L86.4,37.9L87.1,39.3L84.2,41.7L83.1,44.6L82,47.1L82,49.6L82,51.2L83.5,50.1L85.8,48.4L87.7,43.9L90.9,43.1L91.4,40.2L92.9,36L94.8,35.3L95.5,32.9L96.8,34.5L96.1,37.5L94.8,39.3L94.5,41.2L94.1,42.5L92.6,44.2L90.6,50.1L90.6,57.5L88.6,60.5L87.9,67.2L88.5,70.1L87.3,75.2L86,80.1L86.4,82.6L86.7,84.7L87.7,86.9L88.2,89.3L89.1,92.1L89.3,97L73.1,98.4L51.8,99.4L42.1,98.7L37.4,96.3L34.5,91.9L33.7,90.2L33,86.4L33.9,82.2L32.3,80L31.9,78.1L31.6,76.2L30.8,73.4L30.4,70.3L25.4,66.5L21.5,63.5L19.6,59.8L14.8,57.6L13.2,55.4L9.4,54.9L6.3,51.6L5.7,48.9L5.9,46.7L5.1,43.5L5.4,41L6.4,37.7L7,35L3.3,32.4L3.4,29.2L5,26.7L6.9,24.2L8.7,23L10,22.1L11.6,21.1L11.7,7.6L13.2,6.4L15.9,6.5Z","Nebraska":"M2.6,25L9.8,25.6L20,26.4L27,26.8L28.5,27L40.5,27.6L49,28L58.4,28.3L64.2,28.5L64.5,29.3L66.8,30.4L68.3,31.3L69.3,32.2L70.2,32.1L70.9,31.4L71.1,30.8L71.6,30.6L72.2,30.9L73.4,31.1L74.1,30.8L76,31L76.2,30.8L77.4,30.7L78.4,31.1L78.5,31.7L79.4,32.2L81,32.4L81.2,33.1L81.9,32.9L83,33.3L83,33.8L83.9,33.9L84.3,34.2L84,34.8L84.8,35.7L85.2,36.4L86,36.2L86.4,36.7L87,36.6L87.5,36.7L87.7,37.3L87.3,38L87.3,38.8L87.8,39.4L88.3,40.6L88,40.9L88.1,41.7L89,42.5L88.9,43.5L89.4,43.6L89.4,44.3L90.5,44.6L90.1,45.6L90.8,47L91.2,47.2L90.6,48.9L90.9,49.7L90.7,50L91.1,50.7L90.9,51.2L91.4,51.7L91.7,51.2L92.1,51.7L91.9,52.3L92.9,52.6L92.6,54.4L93.4,54.8L93.2,55.3L92.8,55.2L93,56.7L93.8,56.8L93.3,57.2L93.5,58.2L93.5,59.4L93.9,60L93.8,60.5L94.1,61.4L93.7,61.6L93.8,63.1L93.3,63.7L93.8,64.6L94.4,64.8L94.8,65.6L94.7,66L94.7,66.8L95.5,66.8L95.8,66.3L95.9,67L95.4,67.2L95.5,67.8L96.4,70.1L97.1,70.5L97.1,70.8L98.1,71.5L98,72.1L98.9,73L98.7,74.1L98.9,74.5L99.6,74.5L100,75L90.2,75L79.8,74.9L69.6,74.7L62.3,74.6L55.2,74.4L47.8,74.1L41.1,73.8L29.2,73.2L21.8,72.7L22.8,57.3L14,56.7L6.3,56.2L0,55.7L2.6,25Z","South Carolina":"M4,21.6L10.2,18.6L10.4,19.1L11.3,18.2L15.8,15.6L16.8,15.6L17.5,14.3L17.8,15L19.9,14.3L23.6,14L31.1,13.2L44.5,11.9L45,14.5L46.8,12.6L50.6,16.3L50.7,19.2L69.2,16.5L73.1,15.9L80.5,21.1L83.2,23.2L100,35.2L96.8,37.1L95,38.9L93,41.9L91.6,44.8L90.7,46.3L89.9,49.1L89.8,52.2L90,54.3L89,55.7L87.5,56.8L87.2,59L85.9,59L84.7,59.5L83.8,58.8L82.7,59.8L82.2,61.4L83.2,61.5L83.2,62.2L81,64L80.6,65.2L78.3,66.9L77.4,66.2L76.7,67.2L78,67.5L77.9,68.8L76.2,70.2L75.8,71.1L74.3,71.4L72.9,72.3L72.4,73.3L71.9,73L69.6,75.4L68.8,75L67.9,75.8L67.6,75.2L66.6,75.4L66.5,76.3L67.9,77.9L67.5,79.7L65.5,81.2L64.2,81.9L63.9,81L62.3,80.4L61.4,81.4L62.5,81.9L63.7,82.9L62.9,84.5L61.2,86L60.3,86.4L59.5,87.8L60,88.1L59.1,88.1L57.2,86.9L56,87.4L54.9,86.9L54.6,85.1L53.6,83.9L54.2,82.7L51.7,79.3L51.9,78.6L49.8,76.6L48,76.3L46.7,75.2L47.1,74.7L46.2,73.5L46.4,72.4L45.9,71.5L45.8,70.2L44.6,69.3L44.7,68.8L43.8,67.9L43.8,66.1L41.9,65.2L40.9,64.4L39,64.1L37.7,63.2L37.4,61.9L36.6,62.1L35.5,61.3L35.4,59.9L34.1,59.6L33.2,58.7L33.5,56.7L31.9,55.8L30.4,54.1L29.1,53.5L28.5,53.7L27.1,52.9L25.5,49.9L23.3,48.3L21.7,47.8L19.4,46.1L18.7,46.2L17.6,44.2L16.6,43.4L15.6,41.9L14.4,41L13.8,38.8L12.5,37.1L11.7,36.6L10.8,34.4L9.1,33.9L7.9,34.4L6,33.6L4.1,31.6L2.8,31.6L0.5,30.2L0,29L0.4,27.4L1.4,26.5L1.8,25.1L3.9,23.1L4,21.6Z","Idaho":"M31.6,38.3L32.1,36L31.4,33.5L33.9,22.9L37.3,7.9L47.5,1.8L44.9,14.8L46,17.2L46.8,18.9L46.8,20.3L46.5,21.1L46.9,22.1L47.3,23.6L48.3,25L49.5,26.7L50.6,28.3L51.2,29.4L51.3,31L52.5,32.3L53.2,32.9L53.6,33.8L55,34.7L56,34.4L55.7,36.5L55.3,37.3L54.7,38.6L54.1,39.4L53.4,40.6L53.7,41.6L53.4,42.8L53.6,43.7L53.6,44.8L52,45.5L52.3,47L51.8,47.7L52.4,48.4L53.3,50L54.2,49L55.3,49L56.5,48.1L57,47.4L58.3,49L58.5,50.1L58.5,51.8L58.6,53.7L59.3,55.5L59.7,56.1L60.1,57.9L59.7,59.1L60.6,60.3L62.5,60.8L62.8,62.1L62.5,63.1L62.8,64.6L63.8,66.1L64.5,66.4L65,65.1L66.1,65.3L67.5,65.8L68.5,66.2L69.7,64.8L70.6,65.4L72,65.5L73.5,65.5L74.9,66L75.8,66.1L76.8,66.4L76.8,65.5L77.3,64.3L78.3,63.8L79.6,65.7L80.1,67L80.9,67.9L76.8,93.5L71.4,99.3L64.9,98.2L47.3,95.1L39.9,93.5L35.3,92.7L19.1,89.2L24.6,65.3L25.1,64.7L25.6,62.5L26.5,61.8L26,61.1L25.4,60.5L24.3,59.9L24.4,58.9L24.4,57.7L25.3,56.5L26.7,54.1L29.3,52L29.5,50.8L30.8,49.5L33,46L33.5,45.2L34.2,43L33.9,41.7L33.1,40.9L31.8,39.4Z","Nevada":"M27.4,0L29.9,0.6L34.6,1.9L39.3,3L41.1,3.4L49.2,5.3L54.7,6.5L60.8,7.9L70.5,10L73.1,10.5L75,10.8L77.2,11.4L82.3,12.4L82.1,13.8L79.2,28.4L78.5,32.3L73.7,56.7L72.5,63.1L70.3,74.5L70.1,75.8L69.2,80.2L68.6,83.5L68.1,86L67.9,86.2L66.6,88L65.7,87.9L65.1,87.2L65.2,87L64.7,86L63.4,85.9L63.3,85.7L62.7,85.5L62.2,85.7L61,85.8L60.7,86L60.8,86.8L60.6,87.9L61.1,88.9L60.7,89.1L60.4,89.6L60.5,90.3L60.3,90.9L60.3,91.7L60.6,92.2L60,93.7L60.3,94.8L60.4,96L60.3,98.1L60.1,98.5L59.4,98.8L59.7,99.1L59.2,100L52.2,89.4L45.2,79L36.5,65.8L27.9,52.9L24.2,47.2L17.7,37.5L18.4,34.7L20.8,25.5L22.6,18.7L23.7,14L27.4,0Z","Vermont":"M23.4,12.8L36.9,9.2L51.6,6.1L73.5,0L72.8,1.4L74.7,3.9L73.7,6.2L73.7,9.3L72.6,10.9L74.7,14.2L75.9,15L76.5,17.6L75.5,18.3L76.6,20.2L75,21.7L73.9,24.6L71.3,26.6L71.6,27.6L69.3,28.5L65.9,30.5L65.5,32.6L66.3,33.7L66.3,35.7L68.2,39.3L66.9,43.6L67.7,44.9L66.3,49.5L66.6,52.9L64.6,56.2L64.9,60.3L63.7,61.7L63.8,64.3L64.6,65.6L64.9,70.2L65.9,72L65.3,74.4L65.8,78.8L66.7,79.7L66.4,82.5L67.5,84L67,85.7L65.5,86.8L65.6,89.6L66.7,92.5L69.8,95.1L47,100L45.7,98L45.7,96.5L42.3,80L40.1,69.6L38.1,67.6L37.6,66.1L35.7,66.7L35.5,69L34.5,68.6L34,66.6L34.9,60.8L33.2,59.1L33.3,57L31.8,54.9L30.8,51.3L29.9,50.8L29.8,44.8L31.2,42.3L31.2,41.1L29.7,37.4L30.2,35L29.2,32.3L26.3,29.3L25.4,23.3L25.6,20.7L24.1,19.7L24.4,16.4L23.4,12.8Z","Louisiana":"M0,7L38.9,6.1L53.9,7.7L55,6L53.8,9.7L55.5,12.4L56.2,14.2L55.6,15.4L55.3,16.1L57.4,17.7L57.6,19.9L57.9,21.1L57.1,22.5L56.7,25.1L57,25.6L54.7,26.6L54.5,29.8L51.2,33.3L51.4,33.9L50.1,36.9L49.1,37.5L49.8,38.6L49.6,41.8L48.1,41L48.8,44.5L46.5,45.6L48.1,49.2L57.8,50.3L83.2,48.9L81.6,54.1L82,57.1L84.9,61L85.9,64.6L88.3,66.8L85.5,68.6L84.9,70.5L82.6,72.5L84.5,73.2L87.7,71.8L89.3,69L90.4,71.2L92.8,72.3L94.4,72.1L94.3,72.9L92.9,75.3L91.6,75.4L90.3,78.5L88.9,78.7L87.7,80.3L86.2,80.8L89.4,83L93.6,84.8L95.9,84.9L99.5,87.6L98.3,89.4L98.1,90.1L96.1,92.2L93.3,93.7L94.2,91.3L94.6,88.8L92.2,90.1L87.5,86.8L79.5,89.7L75.2,90.9L73.6,87.4L72,86.5L69.7,88L68.2,89.7L67.1,91.8L64.9,93.7L61.9,90.8L58.6,90.2L54.5,88.5L57.2,88.3L58.7,89.4L56.6,85.4L54.4,86.5L54.5,84.5L51.1,83.3L48,81.4L46.2,78.9L43.4,78.8L44.3,77.2L41.6,77.2L38.4,78.8L39.1,80.4L40.5,81.7L38.2,82.9L29.3,83.2L21.1,80.1L15,79.7L5.5,81.5L6.3,74.8L8.2,71.4L6.6,67.1L7.5,63L8.1,61.1L9.2,57.9L10.8,53.5L10.4,50.3L8.8,46.1L7.2,42.4L4.9,39.8L4.6,35.5L3,32.3L0.5,29.9Z","Rhode Island":"M76.6,38.2L82.9,38.7L89.4,58.4L84.1,65.1L79.3,54.7L76.3,44.8L74.3,46.2L79.2,63L73.8,64.3L73.9,68.2L68.4,68.9L71.7,52.5L71.1,47L76.6,38.2ZM27.3,98.3L29.3,94.6L26.2,86.4L29.9,84.8L23.1,54.8L10.6,11.3L48.3,0L52.4,15.6L56.1,13.9L61,28.3L68,30.2L72.7,34.5L73.1,39.5L69.7,45.1L66.9,37.1L55.2,29.4L58.5,41.8L53,42.8L57.4,44.9L60.4,53.9L56.7,56.1L60.9,61L62.9,68.8L60.2,82.9L47.6,87.6L39.8,93.6L28,100L27.3,98.3Z"};
var TFS={
 big:[["A spider has eight legs.",1],["The Great Wall of China is in Japan.",0],["Sharks are mammals.",0],["Lambeau Field is in Green Bay.",1],["Honey never spoils.",1],["A triangle has four sides.",0],["Bats are blind.",0],["Venus is the hottest planet in our solar system.",1],["An octopus has three hearts.",1],["The Statue of Liberty was a gift from Spain.",0],["A leap year has 366 days.",1],["Australia is both a country and a continent.",1],["The Atlantic is the largest ocean.",0],["A tomato is a fruit.",1],["Lightning is hotter than the surface of the Sun.",1],["Penguins live at the North Pole.",0],["Adults have 206 bones.",1],["Wisconsin touches Lake Michigan.",1],["Goldfish only remember things for three seconds.",0],["Milwaukee is the capital of Wisconsin.",0],["A hexagon has six sides.",1],["Sound travels faster than light.",0],["Darth Vader is Luke Skywalker’s father.",1],["Frodo carries the One Ring to Mordor.",1],["Mario’s brother is named Luigi.",1],["A baseball game has nine innings.",1],["A touchdown alone is worth seven points.",0],["The Stanley Cup is a hockey trophy.",1],["Pluto is called a dwarf planet.",1],["Ice floats on water.",1],["There are 50 states in the U.S.",1],["The Moon makes its own light.",0],["Camels store water in their humps.",0],["A group of crows is called a murder.",1],["The human heart has four chambers.",1],["Spaghetti grows on trees.",0],["Hawaii was the last state to join the U.S.",1],["The Nile River is in South America.",0],["Elsa’s sister is named Anna.",1],["A dozen is 12.",1],["Chicago is the capital of Illinois.",0],["Butterflies taste with their feet.",1],["The Titanic sank in the Pacific Ocean.",0],["Koalas are bears.",0],["Walter White is a character in Breaking Bad.",1],["Bluey is a cat.",0],["A marathon is about 26 miles.",1],["Gandalf is a hobbit.",0]],
 kid:[["Fish live in water.",1],["Cats can fly.",0],["The sun is hot.",1],["Dogs say moo.",0],["A week has seven days.",1],["Ice is cold.",1],["Birds have fur.",0],["A square has four sides.",1],["Fire trucks are usually red.",1],["Elephants are tiny.",0],["We have ten fingers.",1],["Bluey is a cat.",0],["Elsa has ice powers.",1],["Bananas are blue.",0],["Cows give milk.",1],["The moon comes out at night.",1],["Snakes have legs.",0],["Two plus two is five.",0],["Frogs can jump.",1],["Winter is the hot season.",0],["A triangle has three sides.",1],["Fish can climb trees.",0],["Bees make honey.",1],["Cars have wings.",0]]
};
var ODDSETS=[
 ["fruits",1,["apple","banana","grape","orange","pear","peach","mango","cherry"]],["vegetables",1,["carrot","broccoli","celery","spinach","onion","potato"]],
 ["colors",1,["red","blue","green","yellow","purple","orange"]],["farm animals",1,["cow","pig","horse","sheep","goat","chicken"]],
 ["ocean animals",1,["shark","dolphin","octopus","whale","crab","jellyfish"]],["shapes",1,["circle","square","triangle","oval","star","heart"]],
 ["things with wheels",1,["car","bus","truck","train","bike","scooter"]],["Disney princesses",1,["Ariel","Belle","Moana","Mulan","Jasmine","Cinderella"]],
 ["planets",0,["Mars","Venus","Saturn","Jupiter","Neptune","Mercury"]],["instruments",0,["guitar","piano","drums","violin","flute","trumpet"]],
 ["NFL teams",0,["Packers","Bears","Vikings","Lions","Cowboys","Chiefs"]],["NBA teams",0,["Bucks","Lakers","Celtics","Bulls","Heat","Knicks"]],
 ["Star Wars characters",0,["Yoda","Chewbacca","Leia","Han Solo","Luke","Darth Vader"]],["Lord of the Rings characters",0,["Frodo","Gandalf","Legolas","Gimli","Aragorn","Samwise"]],
 ["birds",0,["eagle","robin","owl","penguin","parrot","crow"]],["sports",0,["soccer","hockey","tennis","golf","baseball","football"]],
 ["Pokémon",0,["Pikachu","Charizard","Eevee","Squirtle","Bulbasaur","Snorlax"]],["U.S. states",0,["Texas","Ohio","Maine","Utah","Iowa","Idaho"]],
 ["countries",0,["France","Japan","Brazil","Egypt","Canada","Mexico"]],["months",0,["March","June","August","October","January","May"]]
];
var SPELL=[["definitely","definately"],["separate","seperate"],["calendar","calender"],["restaurant","restaraunt"],["necessary","neccessary"],["tomorrow","tommorow"],["weird","wierd"],["receive","recieve"],["believe","beleive"],["friend","freind"],["beautiful","beatiful"],["February","Febuary"],["Wednesday","Wensday"],["embarrass","embarass"],["occasion","occassion"],["rhythm","rythm"],["surprise","suprise"],["library","libary"],["grammar","grammer"],["until","untill"],["different","diffrent"],["favorite","favrite"],["awkward","akward"],["tongue","tounge"]];
var INKS=[["Red","#E5383B"],["Blue","#3A86FF"],["Green","#2DC653"],["Yellow","#FFD60A"],["Purple","#9D4EDD"],["Orange","#FB8500"]];
var LOOKALIKE=[["🙂","🙃"],["😺","😸"],["🍎","🍅"],["🌲","🎄"],["⚽","🏐"],["🕐","🕑"],["🌕","🌖"],["🔒","🔓"],["🙈","🙉"],["🐭","🐹"],["🍊","🍑"],["🚗","🚙"],["🧁","🍰"],["😀","😃"],["🌞","🌝"],["🐶","🐻"],["⭐","🌟"],["🍋","🍌"]];
var CLOSEST=[["How many feet tall is the Statue of Liberty, from the ground to the tip of the torch?",305],["How many bones are in an adult human body?",206],["How many keys are on a standard piano?",88],["How many teeth does an adult normally have, counting wisdom teeth?",32],["How many countries are members of the United Nations?",193],["How many steps lead to the top of the Eiffel Tower?",1665],["How many feet long is a football field, counting both end zones?",360],["How many time zones does Russia have?",11],["How many minutes are in one day?",1440],["In what year did the first iPhone go on sale?",2007],["In what year did the Packers win the first Super Bowl?",1967],["About how many miles is it from Earth to the Moon?",238855],["How many elements are on the periodic table?",118],["How many feet tall is Mount Everest?",29032],["How many dots are on a pair of dice, all sides added up?",42],["How many spaces are on a Monopoly board?",40],["How many years did the Hundred Years’ War actually last?",116],["How many feet high is a regulation basketball hoop?",10],["About how many miles long is the Mississippi River?",2340],["How many strings does a full-size concert harp have?",47],["In what year did Wisconsin become a state?",1848],["How many miles around is the Earth at the equator, to the nearest thousand?",25000],["How many seconds are in one hour?",3600],["How many squares are on a checkerboard?",64]];
var WYRS=["have a pet dragon|have a pet unicorn","eat only pizza forever|eat only tacos forever","be able to fly|be invisible","live in a treehouse|live on a houseboat","never have to sleep|never have to do chores","have summer all year|have winter all year","be the funniest person alive|be the smartest person alive","sing everything you say|dance everywhere you walk","give up dessert for a year|give up screens for a month","meet your favorite athlete|meet your favorite singer","travel to the past|travel to the future","have a rewind button for life|have a pause button for life","be a famous movie star|be a famous athlete","eat a bug|sing in front of a thousand people","have super strength|have super speed","live without music|live without movies","always be ten minutes late|always be twenty minutes early","have a personal chef|have a personal driver","go to space|go to the bottom of the ocean","talk to animals|speak every language","win the Super Bowl|win an Oscar","have a robot butler|have a talking dog"];
var WORDS={
 big:[["GREEN BAY PACKERS","Sports team"],["THE LORD OF THE RINGS","Movie"],["STRANGER THINGS","TV show"],["MACARONI AND CHEESE","Food"],["HAPPY BIRTHDAY","Something you say"],["LAMBEAU FIELD","Place"],["THE LION KING","Movie"],["CHEESE CURDS","Food"],["STAR WARS","Movie"],["ROLLER COASTER","Thing"],["PEANUT BUTTER AND JELLY","Food"],["BREAKING BAD","TV show"],["ONCE UPON A TIME","Phrase"],["HIDE AND SEEK","Game"],["GAME OF THRONES","TV show"],["THE WALKING DEAD","TV show"],["BETTER LATE THAN NEVER","Saying"],["A PIECE OF CAKE","Saying"],["HOME SWEET HOME","Saying"],["MILWAUKEE BUCKS","Sports team"],["FAMILY GAME NIGHT","Event"],["CHOCOLATE CHIP COOKIES","Food"],["FRIDAY NIGHT LIGHTS","Phrase"],["THE HOBBIT","Movie"],["HEAVY METAL","Music"],["HIP HOP","Music"],["BOARD GAMES","Thing"],["SUPER BOWL SUNDAY","Event"]],
 kid:[["BLUEY","TV show"],["PIZZA","Food"],["PUPPY","Animal"],["ELSA","Movie character"],["RAINBOW","Thing in the sky"],["MONKEY","Animal"],["COOKIE","Food"],["UNICORN","Magical animal"],["PACKERS","Football team"],["BANANA","Fruit"],["DRAGON","Magical animal"],["BUTTERFLY","Bug"]]
};
var HUMS=["Happy Birthday","Twinkle, Twinkle, Little Star","Jingle Bells","Let It Go","Baby Shark","Take Me Out to the Ball Game","Old MacDonald Had a Farm","the Star Wars theme","We Will Rock You","Row, Row, Row Your Boat","the Jeopardy thinking music","the Imperial March from Star Wars","Under the Sea","Rudolph the Red-Nosed Reindeer","the Mario theme","Eye of the Tiger"];
var DESCRIBE=["toothbrush","rainbow","snowman","pizza","elephant","basketball","birthday cake","airplane","swimming pool","Santa Claus","dinosaur","ice cream","campfire","roller coaster","school bus","the Moon","popcorn","a cheesehead hat","refrigerator","spider web","lawn mower","trampoline","fireworks","the Packers","video game controller","umbrella"];
var COLORS=["#D7263D","#E8632B","#E09A00","#1FA971","#12A5BF","#2F6FED","#8E5CF7","#D9498F","#6B7890","#0F766E"];
var ANIMALS=["🦊","🐼","🦖","🦄","🐙","🤖","🐸","🦁","🐧","👽","🐯","🐨","🦉","🐲","🦈","🐵","👻","🐶","🐱","🐰","🐝","🦩","🐢","🚀"];

var CHALLENGES={
 kid:[["Name 5 animals.",15],["Name 4 colors.",10],["Hop on one foot the whole time.",10],["Count to 20 as fast as you can.",15],["Name 4 fruits.",15],["Do 8 jumping jacks.",15],["Name 3 things that fly.",15],["Touch your toes 5 times.",10],["Name 3 words that rhyme with cat.",20],["Stand like a statue. No moving!",15],["Name 4 things you see at a zoo.",15],["Sing the first line of any song.",15]],
 big:[["Name 7 U.S. states that touch an ocean.",20],["Name 6 pizza toppings.",12],["Say the alphabet backward from M to A.",20],["Name 8 animals that live in water.",20],["Count backward from 50 by threes, down to 20.",25],["Name 5 movies with a number in the title.",20],["Say “Unique New York” three times fast without a slip.",10],["Balance on one foot with your arms crossed.",20],["Do 15 jumping jacks.",15],["Name 6 things in this room that start with S.",20],["Name 5 countries in Europe.",15],["Spell your first name backward out loud.",15],["Hold a wall sit the whole time.",25],["Name 6 breakfast foods.",12],["Name 5 words that rhyme with cake.",15],["Keep a straight face while everyone tries to make you laugh.",20]]
};
var DUELS=["Rock, paper, scissors. Best of three.","Staring contest. First to blink loses.","Thumb war. One round.","Take turns naming animals. First one stuck for five seconds loses.","Take turns naming foods. First one stuck for five seconds loses.","First to touch something blue wins.","Who can balance on one foot longer?","On three, both hold up 1 to 5 fingers. Higher number wins. Ties go again.","Quiet game. First to make a sound loses.","Take turns naming things that are red. First one stuck loses.","Who can hold the silliest face without laughing the longest?","Take turns naming movies. First one stuck for five seconds loses."];
var ACTS=["a monkey","brushing your teeth","a robot","swimming","riding a bike","an elephant","baking a cake","a cowboy","fishing","a ballerina","driving a bus","a chicken","playing guitar","a snowball fight","walking a dog","surfing","a firefighter","eating spaghetti","a kangaroo","mowing the lawn","a magician","skiing","building a snowman","a T. rex","washing a car","flying a kite","a penguin","taking a selfie","shoveling snow","a rock star"];
var WHEEL=[
 {l:"50",k:"pts",v:50,c:"#2F80ED"},{l:"Roll again",k:"again",c:"#7C4DFF"},{l:"150",k:"pts",v:150,c:"#1B7F45"},{l:"Steal 100",k:"steal",c:"#E0408F"},{l:"100",k:"pts",v:100,c:"#2F80ED"},{l:"Prize bag",k:"prize",c:"#C9A44C"},
 {l:"2x next",k:"double",c:"#F08A00"},{l:"300",k:"pts",v:300,c:"#C62839"},{l:"All +50",k:"party",c:"#1B7F45"},{l:"200",k:"pts",v:200,c:"#7C4DFF"},{l:"Plinko",k:"plinko",c:"#E2572B"},{l:"250",k:"pts",v:250,c:"#0FA3B1"}
];
function wheelSegs(){return WHEEL.map(function(s){return s.k==="prize"&&!(G.prizes>0)?{l:"300",k:"pts",v:300,c:s.c}:s;});}

/* where the starter questions land on the new board */
var MAP={
  kid:{"Animals":"animals","Colors and shapes":"life","Numbers":"life","Food":"food","Fairy tales":"life","Nature":"sci","My body":"sci","Space and sky":"sci"},
  teen:{"Sports":"sports","Video games":"games","Science":"sci","Geography":"world","Space":"sci","History":"history","Movies and TV":"movies","Math and logic":"life"},
  grown:{"Movies and TV":"tv","Music":"music","Geography":"world","Science":"sci","Food and drink":"food","History":"history","Sports":"sports","Wisconsin":"world","2010s throwbacks":"life","Internet and tech":"life","90s and 2000s throwbacks":"life","General knowledge":"life"}
};
/* single questions that belong somewhere other than their group */
var OV={"Which 1975 movie made people afraid to go in the ocean?":"movies","Which mobile game had people outside catching creatures in summer 2016?":"games","Which handheld digital pet was a craze in the late 1990s?":"games","Which boy band sang Bye Bye Bye?":"music","In what year were the Green Bay Packers founded?":"sports",
  "Which animal has a long trunk?":"animals","What do you call an animal that eats only plants?":"animals","What is a baby frog called?":"animals","What kind of animal is a whale?":"animals","Where do polar bears live?":"animals","Which animal lives in Australia and hops?":"animals","Which giant animals lived long ago and are now gone?":"animals",
  "Which instrument has black and white keys?":"music","How many strings does a violin have?":"music","What do you call the person who leads an orchestra?":"music","How many lines are on a musical staff?":"music","Which instrument family does the trumpet belong to?":"music","Which band recorded Bohemian Rhapsody?":"music","Which band was known as the Fab Four?":"music","Who sang Purple Rain?":"music",
  "In hide-and-seek, what does the seeker do first?":"games","Which game has a king, a queen and pawns?":"games","How many squares are on a chessboard?":"games","Which TV show was set in a bar where everybody knows your name?":"tv"};
var KID_EXTRA={
  world:[["Which icy place is home to penguins?","Antarctica","The desert","The jungle"],["What do we call a huge body of salt water?","An ocean","A puddle","A pond"],["Which animal lives in Australia and hops?","Kangaroo","Zebra","Polar bear"]],
  sports:[["In which sport do you kick a ball into a net?","Soccer","Baseball","Golf"],["How many wheels does a bicycle have?","2","3","4"],["What do you hit with a bat in baseball?","A ball","A puck","A birdie"]],
  history:[["Who was the first President of the United States?","George Washington","Abraham Lincoln","Benjamin Franklin"],["Which giant animals lived long ago and are now gone?","Dinosaurs","Elephants","Whales"],["What did people ride before there were cars?","Horses","Airplanes","Scooters"]]
};

var TRUTHS={
kid:["What is the silliest thing you have ever done?","If you could be any animal for a day, which one and why?","What food do you wish you never had to eat again?","Who in this room is the funniest?","What would you do if you were the boss of the house for a day?","What is the best dream you can remember?","What is something that scares you a little?","If you could have any superpower, what would it be?","What is the best present you ever got?","What is one thing you want to learn to do this year?","What makes you laugh the hardest?","What is your favorite thing about the person on your left?"],
big:["What is the most embarrassing thing that ever happened to you at school or work?","What food do you pretend to like but secretly don’t?","Who in this room would last longest in a zombie movie, and who goes first?","What is the worst gift you ever got and had to act happy about?","What song do you sing when you think nobody is listening?","Which house rule would you get rid of?","What was your most ridiculous fear as a little kid?","What is the last thing you searched for on your phone?","Who in this room is the worst driver or the worst passenger?","What is the biggest fib you ever told to get out of something?","What is your most useless talent?","If you had to swap lives with someone in this room for a week, who and why?","What is the weirdest thing you have ever eaten?","What are you weirdly competitive about?","What is something this family does that you thought every family did?","What is a story about you the family has never heard?"]
};
var DARES={
kid:["Hop on one foot while singing Happy Birthday.","Walk like a penguin across the room and back.","Make your best animal sound and let everyone guess the animal.","Do 10 jumping jacks while counting out loud.","High-five everyone in the room in under 10 seconds.","Talk like a robot until your next turn.","Do your best silly dance for 15 seconds.","Pretend to be a cat until someone pets your head.","Balance on one foot for 20 seconds.","Tell everyone a joke. If nobody laughs, tell another.","Spin around 5 times, then walk in a straight line.","Sing the alphabet in your quietest whisper."],
big:["Do an impression of someone in this room until somebody guesses who.","Speak in an accent the group picks until your next turn.","Do 10 push-ups or 20 jumping jacks. The group picks.","Let the youngest player give you a new hairstyle.","Sing the chorus of a song the group picks.","Narrate the next player’s turn like a sports announcer.","Dance for 20 seconds with no music.","Hold a plank for 30 seconds.","Give a 30-second speech on why you deserve to win.","Talk without showing your teeth until your next turn.","Act out a movie with no words until someone guesses it.","The group picks a word. Use it every time you talk until your next turn.","Do your best runway walk across the room.","Balance a spoon on your nose for 10 seconds.","Try to lick your elbow while everyone watches.","Give a real compliment to every player."]
};

var SURVEYS=[
 {q:"Name something people do right after they wake up.",answers:[["Check their phone",30,["phone","text","alarm"]],["Brush teeth",22,["teeth","brush"]],["Use the bathroom",18,["bathroom","pee","potty","toilet"]],["Drink coffee",14,["coffee"]],["Stretch or yawn",9,["stretch","yawn"]]]},
 {q:"Name something you bring to the beach.",answers:[["Towel",32,["towel"]],["Sunscreen",26,["sunscreen","sunblock","lotion"]],["Swimsuit",16,["swimsuit","bathing suit","trunks","swim suit"]],["Umbrella",10,["umbrella"]],["Cooler or snacks",8,["cooler","snack","food","drink"]]]},
 {q:"Name a popular pizza topping.",answers:[["Pepperoni",40,["pepperoni"]],["Sausage",18,["sausage"]],["Mushrooms",14,["mushroom"]],["Extra cheese",12,["cheese"]],["Pineapple",8,["pineapple"]]]},
 {q:"Name an animal you would see at the zoo.",answers:[["Lion",28,["lion"]],["Elephant",22,["elephant"]],["Giraffe",18,["giraffe"]],["Monkey",16,["monkey","ape","gorilla","chimp"]],["Zebra",8,["zebra"]]]},
 {q:"Name something kids hate doing.",answers:[["Chores",30,["chore","clean","dishes","room"]],["Homework",28,["homework","school work","study"]],["Going to bed",18,["bed","sleep","nap"]],["Eating vegetables",12,["vegetable","veggie","broccoli"]],["Brushing teeth",8,["teeth","brush"]]]},
 {q:"Name something you find in a refrigerator.",answers:[["Milk",34,["milk"]],["Eggs",20,["egg"]],["Cheese",14,["cheese"]],["Leftovers",12,["leftover"]],["Butter",8,["butter"]]]}
];

var PUZZLES=[
 ["🦁👑","The Lion King","a movie"],["🧊❄️👸","Frozen","a movie"],["🕷️🧑","Spider-Man","a movie"],["🏠🎈🎈","Up","a movie"],
 ["🐠🔍","Finding Nemo","a movie"],["👻🚫","Ghostbusters","a movie"],["🦖🏞️","Jurassic Park","a movie"],["⭐⚔️","Star Wars","a movie"],
 ["🚢🧊💔","Titanic","a movie"],["🧸🤠🚀","Toy Story","a movie"],["🌧️🐱🐶","Raining cats and dogs","a saying"],["🐘🚪🏠","Elephant in the room","a saying"],
 ["⏰🪰","Time flies","a saying"],["🥶🦶","Cold feet","a saying"],["🌽🐶","Corn dog","a food"],["🔥🐶","Hot dog","a food"],
 ["🍯🌙","Honeymoon","one word"],["☀️🌼","Sunflower","one word"],["🌧️🏹","Rainbow","one word"],["⭐🐟","Starfish","one word"],
 ["🦶⚽","Football","one word"],["🧈🪰","Butterfly","one word"],["📚🐛","Bookworm","one word"],["🍎🥧","Apple pie","a food"],
 ["🐝🏠","Beehive","one word"],["👂💍","Earring","one word"],["🌊🐴","Seahorse","one word"],["🔥🚒👨","Firefighter","a job"]
];
var BLUR={
 kid:[["🐘","Elephant"],["🦒","Giraffe"],["🐢","Turtle"],["🍌","Banana"],["🚒","Fire truck"],["🍓","Strawberry"],["🐙","Octopus"],["🦋","Butterfly"],["🚲","Bicycle"],["🍕","Pizza"],["🐧","Penguin"],["🌈","Rainbow"],["🎈","Balloon"],["🦁","Lion"],["🐸","Frog"],["🚀","Rocket"],["🍦","Ice cream"],["🐬","Dolphin"],["⚽","Soccer ball"],["🦖","Dinosaur"],["🍉","Watermelon"],["🚂","Train"],["🐝","Bee"],["🎂","Birthday cake"]],
 big:[["🦔","Hedgehog"],["🦥","Sloth"],["🧭","Compass"],["🦩","Flamingo"],["🥨","Pretzel"],["🎻","Violin"],["🦞","Lobster"],["🛶","Canoe"],["🧲","Magnet"],["🪂","Parachute"],["🦚","Peacock"],["🥑","Avocado"],["🎷","Saxophone"],["🔭","Telescope"],["🦜","Parrot"],["🧇","Waffle"],["⛵","Sailboat"],["🦦","Otter"],["🌋","Volcano"],["🥐","Croissant"],["🛹","Skateboard"],["🎡","Ferris wheel"],["🦀","Crab"],["🪁","Kite"]]
};
/* flags drawn in the page: v = vertical bands, h = horizontal bands (optional weights), dot = circle, cross = Nordic cross */
var FLAGS=[
 ["France",{k:"v",c:["#0055A4","#FFFFFF","#EF4135"]}],["Italy",{k:"v",c:["#009246","#FFFFFF","#CE2B37"]}],
 ["Ireland",{k:"v",c:["#169B62","#FFFFFF","#FF883E"]}],["Belgium",{k:"v",c:["#000000","#FDDA24","#EF3340"]}],
 ["Germany",{k:"h",c:["#000000","#DD0000","#FFCE00"]}],["Netherlands",{k:"h",c:["#AE1C28","#FFFFFF","#21468B"]}],
 ["Poland",{k:"h",c:["#FFFFFF","#DC143C"]}],["Ukraine",{k:"h",c:["#0057B7","#FFD700"]}],
 ["Austria",{k:"h",c:["#ED2939","#FFFFFF","#ED2939"]}],["Colombia",{k:"h",c:["#FCD116","#003893","#CE1126"],w:[2,1,1]}],
 ["Indonesia",{k:"h",c:["#FF0000","#FFFFFF"]}],["Nigeria",{k:"v",c:["#008751","#FFFFFF","#008751"]}],
 ["Peru",{k:"v",c:["#D91023","#FFFFFF","#D91023"]}],["Japan",{k:"dot",bg:"#FFFFFF",c:"#BC002D",x:.5}],
 ["Bangladesh",{k:"dot",bg:"#006A4E",c:"#F42A41",x:.45}],["Sweden",{k:"cross",bg:"#006AA7",c:"#FECC00"}],
 ["Denmark",{k:"cross",bg:"#C8102E",c:"#FFFFFF"}],["Finland",{k:"cross",bg:"#FFFFFF",c:"#003580"}],
 ["Thailand",{k:"h",c:["#A51931","#F4F5F8","#2D2A4A","#F4F5F8","#A51931"],w:[1,1,2,1,1]}],["Hungary",{k:"h",c:["#CE2939","#FFFFFF","#477050"]}]
];
var BONUS=[
 {id:"jackpot",e:"💰",n:"Jackpot",d:"You found 150 points."},
 {id:"double",e:"⭐",n:"Double up",d:"Your next trivia question is worth double."},
 {id:"robin",e:"🏹",n:"Robin Hood",d:""},
 {id:"again",e:"🎲",n:"Roll again",d:"Take another turn right now."},
 {id:"party",e:"🎉",n:"Party favors",d:"Everybody gets 50 points."},
 {id:"comeback",e:"🚑",n:"Comeback kit",d:""},
 {id:"plinko",e:"🎯",n:"Plinko drop",d:""},
 {id:"plinko",e:"🎯",n:"Plinko drop",d:""}
];


/* ================= icons (drawn here, no image files) ================= */
var IC={
  sci:['<circle cx="12" cy="12" r="1.4" fill="currentColor"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>'],
  world:['<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.2" ry="10"/><path d="M2 12h20M4.2 6.5h15.6M4.2 17.5h15.6"/>'],
  screen:['<rect x="2.5" y="4" width="19" height="14" rx="1.5"/><path d="M10 8.2v5.6l5-2.8z" fill="currentColor"/><path d="M8 21h8"/>'],
  sports:['<circle cx="12" cy="12" r="10"/><path d="M12 2v20M2 12h20M5 5c3.5 3.5 3.5 10.5 0 14M19 5c-3.5 3.5-3.5 10.5 0 14"/>'],
  history:['<path d="M2.5 10L12 3l9.5 7zM3 21h18M5.5 10v8M9.8 10v8M14.2 10v8M18.5 10v8M4 18h16"/>'],
  life:['<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/>'],
  flag:['<path d="M5 21V4h13l-2.5 4 2.5 4H5"/>'],
  gift:['<rect x="3" y="8" width="18" height="4.5" rx="1"/><path d="M5 12.5V21h14v-8.5M12 8v13M12 8c-1.5-4.5-6-4.5-6-2s3.5 2 6 2zM12 8c1.5-4.5 6-4.5 6-2s-3.5 2-6 2z"/>'],
  bolt:['<path d="M13 2L4 14h6.5L10 22l9.5-12.5H13z"/>'],
  bars:['<path d="M2 21h20M5.5 21v-8M12 21V4M18.5 21v-11"/>'],
  image:['<rect x="3" y="4" width="18" height="16" rx="1.5"/><circle cx="8.5" cy="9.5" r="1.7"/><path d="M21 16l-5-5-9 9"/>'],
  alert:['<path d="M12 3l10 17.5H2zM12 10v4.5"/><circle cx="12" cy="17.3" r=".6" fill="currentColor"/>'],
  coins:['<ellipse cx="12" cy="6.5" rx="8" ry="3"/><path d="M4 6.5v5.5c0 1.7 3.6 3 8 3s8-1.3 8-3V6.5M4 12v5.5c0 1.7 3.6 3 8 3s8-1.3 8-3V12"/>'],
  star:['<path d="M12 2.5l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8-6.1-3.5-6.1 3.5 1.4-6.8-5.1-4.7 6.9-.8z"/>'],
  dice:['<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><circle cx="8.5" cy="8.5" r="1.1" fill="currentColor"/><circle cx="15.5" cy="8.5" r="1.1" fill="currentColor"/><circle cx="12" cy="12" r="1.1" fill="currentColor"/><circle cx="8.5" cy="15.5" r="1.1" fill="currentColor"/><circle cx="15.5" cy="15.5" r="1.1" fill="currentColor"/>'],
  trophy:['<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 5.5H4.5a3.5 3.5 0 0 0 3.8 4.3M16 5.5h3.5a3.5 3.5 0 0 1-3.8 4.3M12 13v4M9.5 17h5M7.5 20.5h9"/>'],
  crown:['<path d="M3 18.5h18M4 18.5L2.5 7l5.5 4.5L12 4.5l4 7L21.5 7 20 18.5"/>'],
  flame:['<path d="M12 2.5c1 4 6 5.5 6 11.5a6 6 0 0 1-12 0c0-2 .9-3.8 2.3-5 .5 2 1.4 3 2.5 3 0-3.8-.8-6 1.2-9.5z"/>'],
  swap:['<path d="M4 8h15l-4-4M20 16H5l4 4"/>'],
  up:['<path d="M12 21V4M5 11l7-7 7 7"/>'],
  plinko:['<circle cx="12" cy="4" r="1.3" fill="currentColor"/><circle cx="8" cy="10" r="1.3" fill="currentColor"/><circle cx="16" cy="10" r="1.3" fill="currentColor"/><circle cx="4" cy="16" r="1.3" fill="currentColor"/><circle cx="12" cy="16" r="1.3" fill="currentColor"/><circle cx="20" cy="16" r="1.3" fill="currentColor"/><path d="M2 21h20"/>'],
  mic:['<rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3.5M8.5 21.5h7"/>'],
  camera:['<path d="M3 7.5h4l1.5-2.5h7L17 7.5h4V20H3z"/><circle cx="12" cy="13.5" r="3.5"/>'],
  clock:['<circle cx="12" cy="13.5" r="8"/><path d="M12 13.5V9M10 2.5h4M12 2.5v3"/>'],
  speaker:['<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4zM15.5 9a4.5 4.5 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>'],
  wheel:['<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19"/>'],
  question:['<path d="M8.5 8.5a3.6 3.6 0 1 1 5.6 3c-1.3.9-2.1 1.6-2.1 3.3"/><circle cx="12" cy="18.8" r=".8" fill="currentColor"/><circle cx="12" cy="12" r="10.5"/>'],
  swords:['<path d="M4 4l12.5 12.5M20 4L7.5 16.5M4 4v3.5M4 4h3.5M20 4v3.5M20 4h-3.5M14 18.5l4.5-4.5M10 18.5L5.5 14M17.5 17.5L20.5 20.5M6.5 17.5L3.5 20.5"/>'],
  face:['<circle cx="12" cy="12" r="10"/><circle cx="8.5" cy="9.5" r="1.1" fill="currentColor"/><circle cx="15.5" cy="9.5" r="1.1" fill="currentColor"/><path d="M7.5 14a5 5 0 0 0 9 0"/>'],
  music:['<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>'],
  film:['<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7.5 3v18M16.5 3v18M3 8h4.5M3 12h4.5M3 16h4.5M16.5 8H21M16.5 12H21M16.5 16H21"/>'],
  paw:['<circle cx="5.5" cy="10.5" r="1.9"/><circle cx="9.5" cy="6" r="1.9"/><circle cx="14.5" cy="6" r="1.9"/><circle cx="18.5" cy="10.5" r="1.9"/><path d="M12 11.5c-3 0-5.5 3.3-5.5 5.8 0 1.7 1.4 2.7 3 2.7 1 0 1.5-.5 2.5-.5s1.5.5 2.5.5c1.6 0 3-1 3-2.7 0-2.5-2.5-5.8-5.5-5.8z"/>'],
  food:['<path d="M6 3v6.5a2 2 0 0 0 4 0V3M8 3v18M17.5 3c-2.2 2-3.3 5-3.3 8.5h3.3zM17.5 11.5V21"/>'],
  people:['<circle cx="8.5" cy="8" r="3.2"/><circle cx="16.8" cy="9" r="2.5"/><path d="M2.5 20.5c0-3.5 2.7-6 6-6s6 2.5 6 6M15.5 14.8c3.3-.6 6 1.7 6 5.2"/>'],
  hand:['<path d="M9 11V4.5a1.5 1.5 0 0 1 3 0V10M12 10V3.5a1.5 1.5 0 0 1 3 0V10M15 10V5a1.5 1.5 0 0 1 3 0v9c0 4-2.5 7-6.5 7-3 0-4.5-1.5-6-4L3.5 13a1.5 1.5 0 0 1 2.6-1.5L9 15V11"/>'],
  cardsic:['<rect x="3.5" y="5" width="10" height="14" rx="1.5" transform="rotate(-10 8.5 12)"/><rect x="10.5" y="5" width="10" height="14" rx="1.5" transform="rotate(10 15.5 12)"/>'],
  keyic:['<circle cx="8" cy="8" r="4.5"/><path d="M11.2 11.2L20.5 20.5M17 17l2.5-2.5M14 14l2-2"/>'],
  abc:['<rect x="2.5" y="6" width="8" height="12" rx="1.5"/><rect x="13.5" y="6" width="8" height="12" rx="1.5"/><path d="M5 15l1.5-5 1.5 5M5.6 13.4h1.8M16 10v5h1.8a1.3 1.3 0 0 0 0-2.6H16M17.6 12.4a1.2 1.2 0 0 0 0-2.4H16"/>'],
  pads:['<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="8" rx="1.5" fill="currentColor"/><rect x="3" y="13" width="8" height="8" rx="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5"/>'],
  target:['<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2" fill="currentColor"/>'],
  scale:['<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 7a3.2 3.2 0 0 0 6 0zM19 7l-3 7a3.2 3.2 0 0 0 6 0z"/>'],
  check:['<path d="M4 12.5l5.5 5.5L20 6.5"/>'],
  xmark:['<path d="M6 6l12 12M18 6L6 18"/>'],
  dots:['<circle cx="5" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="19" cy="12" r="1.6" fill="currentColor"/>'],
  /* player emblems (solid) */
  e_crown:['<path d="M3 18.5h18l1.3-10.5-5.3 4L12 5l-5 7-5.3-4z"/>',1],
  e_bolt:['<path d="M13.5 2L4 14h6.5L9.5 22 20 9.5h-6.5z"/>',1],
  e_star:['<path d="M12 2.5l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8-6.1-3.5-6.1 3.5 1.4-6.8-5.1-4.7 6.9-.8z"/>',1],
  e_diamond:['<path d="M12 2l9 10-9 10-9-10z"/>',1],
  e_heart:['<path d="M12 21C5 15 2 12 2 8.5A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 10 2.5C22 12 19 15 12 21z"/>',1],
  e_spade:['<path d="M12 2C8 7 3 10 3 14a4 4 0 0 0 7.5 2c0 2-1 4-2.5 5h8c-1.5-1-2.5-3-2.5-5A4 4 0 0 0 21 14c0-4-5-7-9-12z"/>',1],
  e_club:['<circle cx="12" cy="7" r="4"/><circle cx="7" cy="13.5" r="4"/><circle cx="17" cy="13.5" r="4"/><path d="M10.8 13L9 21.5h6L13.2 13z"/>',1],
  e_moon:['<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/>',1],
  e_sun:['<circle cx="12" cy="12" r="4.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" stroke-width="2.2"/>',1],
  e_flame:['<path d="M12 2.5c1 4 6 5.5 6 11.5a6 6 0 0 1-12 0c0-2 .9-3.8 2.3-5 .5 2 1.4 3 2.5 3 0-3.8-.8-6 1.2-9.5z"/>',1],
  e_anchor:['<circle cx="12" cy="5" r="2.2" fill="none" stroke-width="2.2"/><path d="M12 7.5V21M5 13a7 7 0 0 0 14 0M8.5 11h7" fill="none" stroke-width="2.2"/>',1],
  e_rocket:['<path d="M12 2c4 3 5 8 4 13H8C7 10 8 5 12 2zM8 15l-3.5 4.5L8 18zM16 15l3.5 4.5L16 18zM10.5 17h3L12 22z"/>',1],
  e_shield:['<path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z"/>',1],
  e_key:['<circle cx="8" cy="8" r="4" fill="none" stroke-width="2.4"/><path d="M11 11l9.5 9.5M16.5 16.5l2.5-2.5M13.5 13.5l2-2" fill="none" stroke-width="2.4"/>',1],
  e_note:['<path d="M9 4.5l11-2.5v13.2a3.2 3.2 0 1 1-2-3V6.7L11 8.3v9.4a3.2 3.2 0 1 1-2-3z"/>',1],
  e_leaf:['<path d="M20.5 3C10 3 4 8 4 15c0 1.5.3 3 1 4.5 2-6 6-9.5 11-11.5-4 3-7 7-8.5 12.5C13.5 21.5 20.5 17 20.5 3z"/>',1]
};
var EM2IC={"🔬":"sci","🌍":"world","🎬":"screen","🏈":"sports","🏛️":"history","💡":"life","🏁":"flag","🎁":"gift","🎭":"bolt","📊":"bars","🖼️":"image","🧠":"alert","🎰":"coins","⭐":"star","🎲":"dice","🏆":"trophy","👑":"crown","🔥":"flame","💰":"coins","🏹":"swap","🎉":"gift","🚑":"up","🎯":"plinko","🗣️":"mic","📷":"camera","⏱️":"clock"};
function icon(name,cls){
  var d=IC[name], w=document.createElement("span");
  w.innerHTML='<svg class="pic'+(cls?" "+cls:"")+'" viewBox="0 0 24 24" fill="'+(d[1]?"currentColor":"none")+'" stroke="currentColor" stroke-width="'+(d[1]?"1":"1.7")+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d[0]+'</svg>';
  return w.firstChild;
}

/* every built-in question, filed under its category once at startup */
var INDEX={kid:[],teen:[],grown:[]};
(function(){
  function add(bt,cat,diff,row,group){INDEX[bt].push({cat:OV[row[0]]||cat,diff:diff,row:row,group:group||""});}
  ["kid","teen","grown"].forEach(function(bt){
    Object.keys(BANK[bt]).forEach(function(name){BANK[bt][name].forEach(function(r){add(bt,MAP[bt][name],null,r,name);});});
    [NB,NB2].forEach(function(src,which){
      Object.keys(src[bt]||{}).forEach(function(c){["easy","medium","hard"].forEach(function(d){((src[bt][c]||{})[d]||[]).forEach(function(r){add(bt,which===0&&c==="screen"?"movies":c,d,r);});});});
    });
  });
  Object.keys(KID_EXTRA).forEach(function(c){KID_EXTRA[c].forEach(function(r){add("kid",c,null,r);});});
})();

/* ================= helpers ================= */
var REDUCED=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var PCOL=["#D7263D","#2F6FED","#1FA971","#E09A00","#8E5CF7","#E8632B","#12A5BF","#D9498F"];
function load(k,f){try{var v=localStorage.getItem(k);return v?JSON.parse(v):f;}catch(e){return f;}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
function rnd(a){return a[Math.floor(Math.random()*a.length)];}
function el(tag,attrs,kids){
  var n=document.createElement(tag);
  if(attrs)for(var k in attrs){
    var v=attrs[k];
    if(v==null||v===false)continue;
    if(k==="class")n.className=v;
    else if(k==="text")n.textContent=v;
    else if(k==="on"){for(var ev in v)n.addEventListener(ev,v[ev]);}
    else n.setAttribute(k,v===true?"":v);
  }
  (kids||[]).forEach(function(c){if(c)n.appendChild(typeof c==="string"?document.createTextNode(c):c);});
  return n;
}
/* art: the embedded 3D picture when there is one, otherwise the emoji itself */
function pic(e,cls){
  var k=EM2IC[e]||(IC[e]?e:null);
  if(k)return icon(k,cls);
  if(IMG[e])return el("img",{class:"pic"+(cls?" "+cls:""),src:IMG[e],alt:"",draggable:"false"});
  return el("span",{class:"pic"+(cls?" "+cls:""),text:e,"aria-hidden":"true"});
}
function tok(p,cls){return el("span",{class:"tok"+(cls?" "+cls:""),style:"--pc:"+(p.col||"#B9A8FF")},[IC[p.ch]?icon(p.ch):pic(p.ch)]);}
/* status mark shown beside result messages */
function host(mood){
  var name=mood==="happy"?"check":mood==="sad"?"xmark":mood==="wow"?"dots":"mic";
  return el("span",{class:"host "+(mood||"idle"),"aria-hidden":"true"},[icon(name)]);
}
var QUIP={
  good:["Nailed it!","That’s how it’s done.","Somebody’s been studying.","Smooth.","The crowd goes wild!","Look at you go.","Big brain energy."],
  bad:["So close.","Tough one.","Shake it off.","You’ll get the next one.","Ooh, that stings.","The board is cruel tonight."],
  turn:["You’re up!","Your roll!","Step right up!","Let’s see it!","Spin… I mean roll!","Show us what you’ve got!"]
};
function ban(kind,mood,big,quip){
  var t=el("div",null,[el("p",{class:"big",text:big})]);
  if(quip)t.appendChild(el("p",{class:"quip",text:quip}));
  return {box:el("div",{class:"banner withhost "+kind,role:"status"},[host(mood),t]),text:t};
}
function tier(age){return age<=9?"kid":age<=12?"tween":age<=17?"teen":age<=29?"ya":"adult";}
function bankTier(t){return t==="kid"?"kid":(t==="tween"||t==="teen")?"teen":"grown";}
function pk(age){return bandFor(age).id;}          // question pools are kept per age range
function tierOfKey(k){return tier(bandById(k).age);}
function nm(p){return p.name||"Player";}
var TS=1;                                           // timer scale, shortened only by the test hook

var seen=load("bt-seen",{});
(function(){                       // older versions kept a separate list per age group; fold them into one
  var all=seen.q||[];
  Object.keys(seen).forEach(function(k){if(k.indexOf("q-")===0){(seen[k]||[]).forEach(function(x){if(all.indexOf(x)<0)all.push(x);});delete seen[k];}});
  seen.q=all;
})();
function wasSeen(group,id){return (seen[group]||[]).indexOf(id)>=0;}
function markSeen(group,id,cap){
  var l=seen[group]||(seen[group]=[]);
  if(l.indexOf(id)<0)l.push(id);
  if(l.length>(cap||150))l.splice(0,l.length-(cap||150));
  save("bt-seen",seen);
}
function fresh(group,list,idOf){
  var f=list.filter(function(x){return !wasSeen(group,idOf(x));});
  if(!f.length){seen[group]=[];f=list;}
  var x=rnd(f);markSeen(group,idOf(x),list.length);return x;
}

/* ================= sound ================= */
var opts=load("bt-opts",{sound:true,read:true});
var AC=null, noiseBuf=null;
function ac(){
  if(!opts.sound)return null;
  try{
    AC=AC||new (window.AudioContext||window.webkitAudioContext)();
    if(AC.state==="suspended")AC.resume();
    return AC;
  }catch(e){return null;}
}
function note(f,at,dur,type,vol,slideTo){
  var c=ac();if(!c)return;
  var o=c.createOscillator(),g=c.createGain(),t=c.currentTime+at;
  o.type=type||"triangle";o.frequency.setValueAtTime(f,t);
  if(slideTo)o.frequency.exponentialRampToValueAtTime(slideTo,t+dur);
  g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(vol||.16,t+.012);
  g.gain.exponentialRampToValueAtTime(.0008,t+dur);
  o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+dur+.03);
}
function noise(at,dur,freq,vol,q){
  var c=ac();if(!c)return;
  if(!noiseBuf){noiseBuf=c.createBuffer(1,c.sampleRate,c.sampleRate);var d=noiseBuf.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1;}
  var s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),t=c.currentTime+at;
  s.buffer=noiseBuf;s.loop=true;f.type="bandpass";f.frequency.value=freq||2500;f.Q.value=q||1;
  g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(vol||.12,t+.005);g.gain.exponentialRampToValueAtTime(.0008,t+dur);
  s.connect(f);f.connect(g);g.connect(c.destination);s.start(t,Math.random()*.5);s.stop(t+dur+.02);
}
var sfx={
  tap:function(){note(660,0,.05,"square",.05);},
  dice:function(){var t=0;for(var i=0;i<11;i++){noise(t,.03,2200+Math.random()*1800,.16,2);t+=.05+i*.012;}},
  hop:function(i){note(400*Math.pow(1.06,i||0),0,.09,"triangle",.14,700*Math.pow(1.06,i||0));},
  card:function(){noise(0,.12,1200,.1,.8);note(392,.02,.09);note(587,.1,.14);},
  drum:function(sec){var n=Math.floor(sec*22);for(var i=0;i<n;i++)noise(i/22,.04,1500,.04+.1*(i/n),1.5);},
  good:function(){[1047,1319,1568,2093].forEach(function(f,i){note(f,i*.07,.16,"triangle",.16);});noise(.25,.25,6500,.05,.7);},
  bad:function(){note(185,0,.5,"sawtooth",.1,90);note(196,0,.5,"sawtooth",.1,95);},
  tick:function(hi){note(hi?1400:1000,0,.03,"square",.05);},
  coin:function(){note(1319,0,.06,"square",.05);note(1760,.05,.1,"square",.05);},
  strike:function(){note(140,0,.45,"square",.14,110);note(147,0,.45,"sawtooth",.1,115);},
  ding:function(){note(1568,0,.5,"sine",.2);note(2093,.02,.5,"sine",.1);},
  sting:function(){[262,330,392].forEach(function(f){note(f,0,.3,"sawtooth",.06);});note(523,.12,.4,"sawtooth",.07);},
  applause:function(sec){var n=Math.floor((sec||2)*130);for(var i=0;i<n;i++){var t=Math.random()*(sec||2);noise(t,.012+Math.random()*.02,1200+Math.random()*3800,.05*(1-t/(sec||2)*.7),.6);}},
  win:function(){[523,698,784,1047].forEach(function(f,i){note(f,i*.16,i===3?.9:.2,"sawtooth",.09);note(f*1.5,i*.16,i===3?.9:.2,"triangle",.07);});sfx.applause(3);}
};
var voiceList=[];
function loadVoices(){
  try{
    var all=(window.speechSynthesis&&window.speechSynthesis.getVoices())||[];
    voiceList=all.filter(function(v){return /^en/i.test(v.lang);}).map(function(v){
      var n=v.name||"", sc=0;
      if(/natural|neural|premium|enhanced|siri/i.test(n))sc+=6;
      if(/Google US English|Samantha|Ava|Allison|Evan|Zoe|Nicky|Aria|Jenny|Guy|Michelle|Emma|Brian/i.test(n))sc+=3;
      if(/en[-_]US/i.test(v.lang))sc+=2;
      if(/compact|eloquence|espeak|albert|bad news|bahh|bells|boing|bubbles|cellos|jester|organ|trinoids|whisper|zarvox|wobble|fred|junior|ralph|kathy|superstar|good news/i.test(n))sc-=8;
      return {v:v,sc:sc};
    }).sort(function(a,b){return b.sc-a.sc;}).map(function(x){return x.v;});
  }catch(e){voiceList=[];}
}
if(window.speechSynthesis){loadVoices();try{window.speechSynthesis.addEventListener("voiceschanged",loadVoices);}catch(e){}}
function currentVoice(){
  if(!voiceList.length)loadVoices();
  var want=opts.voice, m=voiceList.filter(function(v){return v.name===want;})[0];
  return m||voiceList[0]||null;
}
function say(text){
  try{
    if(!window.speechSynthesis||!opts.read)return;
    window.speechSynthesis.cancel();
    var u=new SpeechSynthesisUtterance(String(text).replace(/_/g," ")), v=currentVoice();
    if(v){u.voice=v;u.lang=v.lang;}
    u.rate=1;u.pitch=1;
    window.speechSynthesis.speak(u);
  }catch(e){}
}
function nextVoice(){
  if(!voiceList.length)loadVoices();
  if(!voiceList.length)return;
  var cur=currentVoice(), i=(voiceList.indexOf(cur)+1)%voiceList.length;
  opts.voice=voiceList[i].name;opts.read=true;save("bt-opts",opts);
  say("This is how I sound. Tap again to hear another voice.");
}
function speakOnce(ev,text){if(!ev||ev.said===text||!opts.read)return;ev.said=text;setTimeout(function(){if(G.event===ev)say(text);},450);}
function hush(){try{if(window.speechSynthesis)window.speechSynthesis.cancel();}catch(e){}}

/* ================= confetti ================= */
var fx=document.getElementById("fx"), fctx=fx.getContext("2d"), parts=[], fxOn=false;
var CONF=["#F6DE9C","#E3C16F","#FFFFFF","#2F80ED","#E0408F","#10B981","#8257F0","#F08A00"];
function burst(n,x,y,power){
  if(REDUCED)return;
  fx.width=window.innerWidth;fx.height=window.innerHeight;
  for(var i=0;i<n;i++){
    var a=-Math.PI/2+(Math.random()-.5)*Math.PI*1.1, v=(power||14)*(.45+Math.random()*.75);
    parts.push({x:x*fx.width,y:y*fx.height,vx:Math.cos(a)*v,vy:Math.sin(a)*v,w:6+Math.random()*9,h:4+Math.random()*7,r:Math.random()*6,vr:(Math.random()-.5)*.5,c:rnd(CONF),life:0,max:90+Math.random()*70});
  }
  if(!fxOn){fxOn=true;requestAnimationFrame(fxStep);}
}
function fxStep(){
  fctx.clearRect(0,0,fx.width,fx.height);
  parts=parts.filter(function(p){return p.life<p.max&&p.y<fx.height+40;});
  parts.forEach(function(p){
    p.life++;p.vy+=.32;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;
    fctx.save();fctx.translate(p.x,p.y);fctx.rotate(p.r);fctx.globalAlpha=Math.min(1,(p.max-p.life)/25);
    fctx.fillStyle=p.c;fctx.fillRect(-p.w/2,-p.h/2*Math.cos(p.life*.2),p.w,p.h*Math.cos(p.life*.2));fctx.restore();
  });
  if(parts.length)requestAnimationFrame(fxStep);else{fxOn=false;fctx.clearRect(0,0,fx.width,fx.height);}
}
function cheer(size){
  if(size==="small")burst(45,.5,.62,13);
  else if(size==="medium"){burst(90,.3,.7,17);burst(90,.7,.7,17);}
  else{burst(140,.2,.75,20);burst(140,.8,.75,20);burst(120,.5,.6,22);}
}
function flash(color){
  if(REDUCED)return;
  var f=el("div",{class:"flashfx",style:"background:radial-gradient(circle at 50% 45%,"+color+",transparent 70%)"});
  document.body.appendChild(f);setTimeout(function(){f.remove();},650);
}
(function twinkles(){
  var host=document.querySelector(".lights");
  for(var i=0;i<0;i++){
    var t=el("i",{class:"tw"});
    t.style.left=(Math.random()*100)+"%";t.style.top=(Math.random()*100)+"%";
    t.style.animationDelay=(Math.random()*4)+"s";t.style.animationDuration=(2.4+Math.random()*3)+"s";
    host.appendChild(t);
  }
})();
function shake(node){
  if(REDUCED||!node||!node.animate)return;
  node.animate([{transform:"translateX(0)"},{transform:"translateX(-1.2vmin)"},{transform:"translateX(1.2vmin)"},{transform:"translateX(-.8vmin)"},{transform:"translateX(.8vmin)"},{transform:"translateX(0)"}],{duration:360,easing:"ease-out"});
}

/* ================= questions from Claude ================= */
var sampleP=(window.claude&&typeof window.claude.use==="function")
  ? window.claude.use("sample").catch(function(){return null;})
  : Promise.resolve(null);
var aiOff=false, queue=[], running=0;
function enqueue(job){queue.push(job);pump();}
function pump(){
  while(running<2&&queue.length){
    running++;
    var done=function(){running--;pump();};
    queue.shift()().then(done,done);
  }
}
function fatal(e){
  var c=(e&&e.code)||"";
  if(c==="not_granted"||c==="sampling_disabled"||c==="not_declared"||c==="capability_disabled"||c==="capability_removed")aiOff=true;
}
function streamLines(prompt,onLine){
  var pending="";
  return sampleP.then(function(sample){
    if(!sample){aiOff=true;return;}
    return sample(prompt,{cache:false,onText:function(u){
      var lines=(pending+u.delta).split("\n");pending=lines.pop();
      lines.forEach(onLine);
    }}).then(function(){if(pending)onLine(pending);});
  }).catch(fatal);
}
function parseLine(line){
  line=String(line).trim().replace(/,$/,"");
  if(line.charAt(0)!=="{")return null;
  try{return JSON.parse(line);}catch(e){return null;}
}
var pool=load("bt-pool",{}), fetching={};
(function(){Object.keys(pool).forEach(function(k){if(!BANDS.some(function(b){return b.id===k;}))delete pool[k];});})();
function savePool(){save("bt-pool",pool);}
function poolCount(){
  var n=0,keys={};
  G.players.forEach(function(p){keys[pk(p.age)]=1;});
  Object.keys(keys).forEach(function(k){var p=poolOf(k);CAT_IDS.forEach(function(c){["easy","medium","hard"].forEach(function(d){n+=p[c][d].length;});});});
  return n;
}
function statusText(){
  if(aiOff)return "Live questions: off";
  var busy=Object.keys(fetching).some(function(k){return fetching[k];});
  return "Live questions: "+poolCount()+" ready"+(busy?", writing more":"");
}
function refreshStatus(){var e=document.querySelector("[data-status]");if(e)e.textContent=statusText();}
function poolOf(t){
  var p=pool[t]||(pool[t]={});
  CAT_IDS.forEach(function(c){var x=p[c]||(p[c]={});["easy","medium","hard"].forEach(function(d){if(!Array.isArray(x[d]))x[d]=[];});});
  return p;
}
function shortfall(t){
  var p=poolOf(t), n=0;
  CAT_IDS.forEach(function(c){["easy","medium","hard"].forEach(function(d){n+=Math.max(0,2-p[c][d].length);});});
  return n;
}
function ageFor(k){return bandById(k).age;}
function triviaPrompt(t){
  var a=ageFor(t), p=poolOf(t), want=[], tr=tierOfKey(t);
  [0,1].forEach(function(have){["medium","easy","hard"].forEach(function(d){shuffle(CAT_IDS).forEach(function(c){if(p[c][d].length===have&&want.length<20)want.push(c+" "+d+" (topic: "+topicFor(c,a)+")");});});});
  var avoid=(seen.q||[]).slice(-90), used=[];
  CAT_IDS.forEach(function(c){used=used.concat((seen["a-"+c]||[]).slice(-12));});
  var L=[
    "You write questions for a family trivia board game played on a TV.",
    "Write "+want.length+" multiple-choice questions for a "+a+"-year-old player, one for each of these category, difficulty and topic entries, in this order: "+want.join("; ")+". Stay on the topic given for each entry, and pick a fresh angle a quiz writer would not reach for first.",
    "Categories: "+CAT_IDS.map(function(c){return c+" = "+CATS[c].n+" ("+CATS[c].d+")";}).join("; ")+".",
    "Difficulty is relative to a "+a+"-year-old. Easy: about 8 in 10 would get it. Medium: about half would. Hard: about 1 in 4 would, yet still fair and never obscure. Make the three levels clearly different.",
    tr==="kid" ? "This is a sharp young child who gets most questions right, so pitch higher than those percentages suggest: easy is grade "+Math.max(1,a-5)+" level, medium is grade "+Math.max(2,a-4)+", hard is grade "+Math.max(3,a-3)+". Use short simple words and keep questions under 15 words. Find a kid-friendly angle on every topic (cartoons and picture books for movies, playground games for sports, and so on). For animal questions skip the basics and ask about habitats, diets, animal groups and life cycles."
    : tr==="tween" ? "Judge difficulty for a bright upper-elementary student."
    : tr==="teen" ? "Judge difficulty for a middle-schooler or early high-schooler, and lean on things teens actually know."
    : "Judge difficulty for an adult. Even the easy ones should not be things a grade-schooler knows. Lean on references someone aged "+a+" grew up with.",
    "Each question has exactly 4 answer choices with exactly one clearly correct. Wrong choices must be the same kind of thing as the right answer and sound believable. Never put the answer in the question.",
    "Write questions people enjoy answering out loud: about characters, plots, famous moments, players, records and surprising facts, never dry textbook wording. When a topic names a movie, show, band or team, ask about that exact title; if you are not fully certain of the facts for it, switch to another very well-known title of the same kind. Do not quote song lyrics.",
    "Only use facts you are certain of and that do not change over time. Nothing about current records, standings, prices or anything \"latest\".",
    "Keep everything family-friendly. Vary the topics widely; do not write two questions about the same thing.",
    "For each one add a one-sentence fun fact about the answer, and one emoji that pictures the topic without giving the answer away."
  ];
  L.push("Skip the first question anyone would think of for a topic. Reach for the second or third most interesting fact, so the same famous questions do not come up game after game.");
  if(avoid.length)L.push("Do not repeat or closely resemble these already-asked questions:\n- "+avoid.join("\n- "));
  if(used.length)L.push("These answers have been used recently, so do not write a question with any of them as the answer: "+used.join("; ")+".");
  L.push("Reply with one JSON object per line and nothing else, no array brackets and no code fence. Each line: {\"c\":\"sci\",\"d\":\"easy\",\"q\":\"question\",\"choices\":[\"a\",\"b\",\"c\",\"d\"],\"answer\":0,\"fact\":\"fun fact\",\"e\":\"🔬\"} where c is the category id, d is easy, medium or hard, and answer is the index of the correct choice.");
  return L.join("\n");
}
function ensureTrivia(t,need){
  if(aiOff||fetching[t]||!(need||shortfall(t)>=14))return;
  fetching[t]=true;
  enqueue(function(){
    return streamLines(triviaPrompt(t),function(line){
      var d=parseLine(line);
      if(!d||typeof d.q!=="string"||!Array.isArray(d.choices)||d.choices.length<2)return;
      var i=Number(d.answer);
      if(!(i>=0&&i<d.choices.length)||i!==Math.floor(i))return;
      if(!CATS[d.c]||!WORTH[d.d]||wasSeen("q",d.q))return;
      var ch=d.choices.map(String), an=norm(ch[i]);
      if(an.length>=4&&!/^[0-9 ]+$/.test(an)){          // the same answer again usually means the same question again
        if(wasSeen("a-"+d.c,an))return;
        var dup=false;["easy","medium","hard"].forEach(function(dd){poolOf(t)[d.c][dd].forEach(function(x){if(norm(x.answer)===an)dup=true;});});
        if(dup)return;
      }
      poolOf(t)[d.c][d.d].push({q:d.q,answer:ch[i],choices:shuffle(ch),fact:typeof d.fact==="string"?d.fact:"",e:typeof d.e==="string"?d.e.slice(0,8):""});
      savePool();
      wakeTrivia(t,false);
    }).then(function(){fetching[t]=false;savePool();wakeTrivia(t,true);if(G.phase==="play"&&!G.event)refreshStatus();});
  });
}
function builtin(k,cat,diff,again){
  var t=tierOfKey(k), bt=bankTier(t);
  var rows=INDEX[bt].filter(function(x){
    if(x.cat!==cat||(!again&&wasSeen("q",x.row[0])))return false;
    if(t==="ya"&&x.group==="90s and 2000s throwbacks")return false;
    if(t==="adult"&&x.group==="2010s throwbacks")return false;
    return true;
  });
  if(!rows.length)return null;
  var exact=rows.filter(function(x){return x.diff===diff;}), loose=rows.filter(function(x){return !x.diff;});
  var r=rnd(exact.length?exact:loose.length?loose:rows).row;
  return {q:r[0],answer:r[1],choices:shuffle(r.slice(1)),fact:"",e:""};
}
function takeTrivia(t,cat,diff,loose){
  var p=poolOf(t)[cat], q=null;
  function pull(d){while(!q&&p[d].length){var x=p[d].shift();if(!wasSeen("q",x.q))q=x;}}
  pull(diff);
  if(!q)q=builtin(t,cat,diff);
  if(!q&&loose)["medium","easy","hard"].forEach(pull);
  if(!q&&loose)q=builtin(t,cat,diff,true);      // with no live questions, a repeat beats a dead turn
  if(q){
    markSeen("q",q.q,2500);
    var an=norm(q.answer);if(an.length>=4&&!/^[0-9 ]+$/.test(an))markSeen("a-"+cat,an,300);
    savePool();
  }
  return q;
}
function wakeTrivia(t,finished){
  var ev=G.event;
  if(!ev||ev.type!=="trivia"||ev.phase!=="q"||ev.q||pk(cur().age)!==t)return;
  var q=takeTrivia(t,ev.cat,ev.diff,finished);
  if(q){ev.q=q;ev.spoken=false;renderStage();}
  else if(finished){ev.failed=true;renderStage();}
}
var surveyPool=[], surveyFetching=false;
function ensureSurveys(){
  if(aiOff||surveyFetching||surveyPool.length>=2)return;
  surveyFetching=true;
  var ages=G.players.map(function(p){return p.age;});
  var avoid=(seen.survey||[]).slice(-30);
  var L=[
    "You write survey rounds for a family game night. Players aged "+Math.min.apply(null,ages)+" to "+Math.max.apply(null,ages)+" take turns guessing the most popular answers.",
    "Write 4 survey questions of the form \"Name something...\" that everyone at the table, including the youngest, can take a guess at. Family-friendly, fun, about everyday life.",
    "Give each one the 5 most popular answers with points (how many people out of 100 said it), highest first, adding up to between 85 and 100.",
    "For each answer add 3 to 6 short alternate words or phrasings a player might say that should count as the same answer. Use single key words in lowercase where possible."
  ];
  if(avoid.length)L.push("Do not reuse these questions:\n- "+avoid.join("\n- "));
  L.push("Reply with one JSON object per line and nothing else. Each line: {\"q\":\"Name something...\",\"answers\":[{\"a\":\"Towel\",\"pts\":32,\"alt\":[\"towel\",\"beach towel\"]}]}");
  enqueue(function(){
    return streamLines(L.join("\n"),function(line){
      var d=parseLine(line);
      if(!d||typeof d.q!=="string"||!Array.isArray(d.answers)||d.answers.length<3||wasSeen("survey",d.q))return;
      var ans=d.answers.slice(0,6).map(function(x){return [String(x.a),Math.max(1,Math.round(Number(x.pts))||5),(Array.isArray(x.alt)?x.alt:[]).map(String)];});
      surveyPool.push({q:d.q,answers:ans});
    }).then(function(){surveyFetching=false;});
  });
}


/* ---------- party prompts written fresh by Claude, so dares and challenges don't repeat ---------- */
var party=load("bt-party",{}), partyFetching=false;
var PKINDS=["truthKid","truthBig","dareKid","dareBig","chalKid","chalBig","duel","know","vote","act"];
function partyTake(kind){
  var l=party[kind]||[];
  while(l.length){
    var x=l.shift();save("bt-party",party);
    if(x&&typeof x.t==="string"&&!wasSeen("p-"+kind,x.t)){markSeen("p-"+kind,x.t,300);return x;}
  }
  return null;
}
function ensureParty(){
  var have=0;PKINDS.forEach(function(k){have+=(party[k]||[]).length;});
  if(aiOff||partyFetching||have>=30)return;
  partyFetching=true;
  var ages=G.players.map(function(p){return bandById(pk(p.age)).l;}), kids=G.players.some(function(p){return tier(p.age)==="kid";});
  var L=[
    "You write party prompts for a family game night played on one shared TV. The players’ age groups are: "+ages.join(", ")+".",
    "Everything must be family-safe and kind, doable in a living room in under a minute, with no phones, no food or drink, no leaving the room, and nothing about bodies, romance, money or school grades. Make them funny and specific, never generic.",
    "Write these, one JSON object per line and nothing else:",
    (kids?"4 lines {\"k\":\"truthKid\",\"t\":\"a truth question for a child under 8\"}; 4 lines {\"k\":\"dareKid\",\"t\":\"a silly dare for a child under 8\"}; 4 lines {\"k\":\"chalKid\",\"t\":\"a beat-the-clock task for a child under 8, such as naming 4 things in an easy category\",\"s\":15}; ":"")+
    "6 lines {\"k\":\"truthBig\",\"t\":\"a truth question for teens and adults\"}; 6 lines {\"k\":\"dareBig\",\"t\":\"a dare for teens and adults\"}; 6 lines {\"k\":\"chalBig\",\"t\":\"a beat-the-clock task, such as naming a number of things in a category or a quick physical feat\",\"s\":20} where s is the seconds allowed, from 10 to 30; "+
    "5 lines {\"k\":\"duel\",\"t\":\"a quick head-to-head contest between two players with an obvious winner\"}; "+
    "8 lines {\"k\":\"know\",\"t\":\"a question about another player that they can answer about themselves, written with {N} where their name goes, such as What is {N}’s favorite pizza topping?\"}; "+
    "8 lines {\"k\":\"vote\",\"t\":\"an ending for the sentence Who is most likely to ..., in lowercase with no question mark\"}; "+
    "8 lines {\"k\":\"act\",\"t\":\"something to act out silently, one to four words, in lowercase\"}."
  ];
  enqueue(function(){
    return streamLines(L.join("\n"),function(line){
      var d=parseLine(line);
      if(!d||PKINDS.indexOf(d.k)<0||typeof d.t!=="string"||d.t.length<3||d.t.length>160)return;
      if(d.k==="know"&&d.t.indexOf("{N}")<0)return;
      if(wasSeen("p-"+d.k,d.t))return;
      var it={t:d.t};
      if(d.k==="chalKid"||d.k==="chalBig")it.s=Math.min(40,Math.max(8,Math.round(Number(d.s))||20));
      (party[d.k]||(party[d.k]=[])).push(it);
      save("bt-party",party);
    }).then(function(){partyFetching=false;});
  });
}

/* ================= game state ================= */
var DEFAULT_SETUP={rounds:8,final:true,prizes:2,players:[{ch:"e_crown",band:"k5",name:""},{ch:"e_shield",band:"k5",name:""},{ch:"e_diamond",band:"k4",name:""},{ch:"e_bolt",band:"k4",name:""},{ch:"e_rocket",band:"k3",name:""},{ch:"e_star",band:"k1",name:""}]};
var setup=load("bt-setup",null)||DEFAULT_SETUP;
setup.players.forEach(function(p){        // older saves stored an exact age
  if(!p.band)p.band=bandFor(typeof p.age==="number"?p.age:40).id;
  if(OLD_BANDS[p.band])p.band=OLD_BANDS[p.band];
  if(typeof p.name!=="string")p.name="";
  delete p.age;
});
setup.players.forEach(function(p,i){   // older saves used emoji characters
  if(typeof p.col!=="string")p.col=PCOL[i%PCOL.length];
  if(IC[p.ch]||IMG[p.ch])return;
  p.ch=CHARS.filter(function(c){return !setup.players.some(function(o){return o.ch===c;});})[0]||CHARS[i%CHARS.length];
});
var G={phase:"setup",players:[],turn:0,round:1,rounds:8,step:"roll",roll:null,opts:[],event:null,extra:false};
var ui={picker:-1,rolling:false,moving:false,hops:0,line:"You’re up!"};
var app=document.getElementById("app");
function cur(){return G.players[G.turn];}
function give(p,n){p.score=Math.max(0,p.score+n);}

function startGame(){
  save("bt-setup",setup);
  G={phase:"play",prizes:typeof setup.prizes==="number"?setup.prizes:2,turn:0,round:1,rounds:setup.rounds,step:"roll",roll:null,opts:[],event:null,extra:false,
     players:setup.players.map(function(p,i){return {ch:p.ch,age:bandById(p.band).age,name:(p.name||"").trim()||"Player "+(i+1),col:p.col||PCOL[i%PCOL.length],score:0,shown:0,pos:0,dbl:false,streak:0};})};
  var tiers={};
  G.players.forEach(function(p){tiers[pk(p.age)]=1;});
  Object.keys(tiers).forEach(function(t){ensureTrivia(t,false);});
  ensureSurveys();ensureParty();
  sfx.sting();
  render();
}

/* ---------- turn flow ---------- */
var FACE={1:[0,0],2:[0,-90],3:[-90,0],4:[90,0],5:[0,90],6:[0,180]};
function doRoll(){
  if(ui.rolling||G.step!=="roll")return;
  ui.rolling=true;G.roll=1+Math.floor(Math.random()*6);
  render();
  sfx.dice();
  var die=document.querySelector(".die"), f=FACE[G.roll], dur=REDUCED?150:1250;
  var finish=function(){
    ui.rolling=false;
    var p=cur().pos, N=BOARD.length;
    G.opts=[(p+G.roll)%N,(p-G.roll+N)%N];
    G.step="choose";sfx.ding();render();
  };
  if(die&&die.animate&&!REDUCED){
    var end="rotateX("+(f[0]+720)+"deg) rotateY("+(f[1]+1080)+"deg)";
    die.animate([
      {transform:"translateY(0) rotateX(-20deg) rotateY(25deg)",offset:0},
      {transform:"translateY(-55%) rotateX("+(f[0]+300)+"deg) rotateY("+(f[1]+420)+"deg)",offset:.35},
      {transform:"translateY(0) "+end,offset:.8},
      {transform:"translateY(-12%) "+end,offset:.9},
      {transform:"translateY(0) "+end,offset:1}
    ],{duration:dur,easing:"cubic-bezier(.2,.7,.3,1)",fill:"forwards"});
  }
  setTimeout(finish,dur+80);
}
function moveTo(target){
  if(G.step!=="choose"||G.opts.indexOf(target)<0||ui.moving)return;
  var P=cur(), N=BOARD.length, dir=((P.pos+G.roll)%N===target)?1:-1, left=G.roll;
  G.step="moving";ui.moving=true;G.opts=[];ui.hops=0;
  var iv=setInterval(function(){
    P.pos=(P.pos+dir+N)%N;left--;sfx.hop(ui.hops++);render();
    if(left<=0){clearInterval(iv);ui.moving=false;setTimeout(land,460);}
  },REDUCED?90:250);
}
function makeEvent(t,c){
  var P=cur(), kid=tier(P.age)==="kid";
  if(t==="cat")return {type:"trivia",mode:"normal",cat:c,phase:"pick"};
  if(t==="free")return {type:"trivia",mode:"normal",cat:null,phase:"cat"};
  if(t==="nobrainer")return {type:"trivia",mode:"nobrainer",cat:rnd(CAT_IDS),phase:"intro"};
  if(t==="bet")return {type:"trivia",mode:"bet",cat:rnd(CAT_IDS),phase:"pick"};
  if(t==="tod")return {type:"tod",phase:"pick"};
  if(t==="survey")return newSurvey();
  if(t==="picture")return newPicture();
  if(t==="plinko")return {type:"plinko",phase:"aim",pts:0};
  if(t==="wheel")return {type:"wheel",phase:"ready",turns:0,segs:wheelSegs()};
  if(t==="hilo")return {type:"hilo",phase:"play",cards:[ri(3,13)],won:0};
  if((t==="know"||t==="vote")&&G.players.length<2)t="challenge";
  var pp;
  if(t==="know"){var sub=rnd(G.players.filter(function(x){return x!==P;}));pp=partyTake("know");return {type:"know",phase:"show",sub:sub,text:(pp?pp.t:fresh("know",KNOWS,function(x){return x;})).split("{N}").join(nm(sub))};}
  if(t==="vote"){pp=partyTake("vote");return {type:"vote",phase:"show",text:pp?pp.t.replace(/\?+$/,""):fresh("vote",VOTES,function(x){return x;})};}
  if(t==="speed")return {type:"speed",phase:"ready",score:0,n:0,mode:fresh("speedmode-"+(kid?"k":"b"),kid?["math","tf","odd","match"]:["math","tf","odd","spell","ink"],function(x){return x;})};
  if(t==="wordp"){var wp=fresh("wordp-"+(kid?"k":"b"),WORDS[kid?"kid":"big"],function(x){return x[0];});return {type:"wordp",phase:"play",phrase:wp[0],hint:wp[1],got:{},tried:{},miss:0,max:kid?8:6};}
  if(t==="simon")return {type:"simon",phase:"ready",level:0,lens:kid?[2,3,4]:[3,4,5],seq:[],input:[],won:0};
  if(t==="stopc")return {type:"stopc",phase:"ready"};
  if((t==="wyr"||t==="closest")&&G.players.length<2)t="challenge";
  if(t==="wyr"){var wy=fresh("wyr",WYRS,function(x){return x;}).split("|");return {type:"wyr",phase:"predict",a:wy[0],b:wy[1]};}
  if(t==="closest"){var cl=fresh("closest",CLOSEST,function(x){return x[0];});return {type:"closest",phase:"ask",q:cl[0],ans:cl[1]};}
  if(t==="act"){
    var am=kid?"act":fresh("actmode",["act","describe","hum","act"],function(x,i){return x;});
    if(am==="hum")return {type:"act",mode:"hum",phase:"eyes",word:fresh("hum",HUMS,function(x){return x;})};
    if(am==="describe")return {type:"act",mode:"describe",phase:"eyes",word:fresh("desc",DESCRIBE,function(x){return x;})};
    pp=partyTake("act");return {type:"act",mode:"act",phase:"eyes",word:pp?pp.t:fresh("act",ACTS,function(x){return x;})};
  }
  if(t==="duel"&&G.players.length>1){
    var others=G.players.filter(function(x){return x!==P;});
    pp=partyTake("duel");
    return {type:"duel",phase:"show",opp:rnd(others),text:pp?pp.t:fresh("duel",DUELS,function(x){return x;})};
  }
  if(t==="challenge"||t==="duel"){
    pp=partyTake(kid?"chalKid":"chalBig");
    var ch=pp?[pp.t,pp.s||20]:fresh("chal-"+(kid?"kid":"big"),CHALLENGES[kid?"kid":"big"],function(x){return x[0];});
    return {type:"challenge",phase:"show",text:ch[0],secs:ch[1]};
  }
  if(t==="mystery")return {type:"mystery",next:fresh("mystery",["wheel","plinko","challenge","duel","act","speed","tod","survey","picture","bet","know","vote","hilo","wordp","simon","stopc","wyr","closest","free"],function(x){return x;})};
  give(P,100);sfx.coin();
  return {type:"start"};
}
function land(){
  var sp=BOARD[cur().pos];
  G.step="event";
  G.event=makeEvent(sp.t,sp.c);
  sfx.card();
  render();
}
function startFinal(){
  var order=G.players.map(function(p,i){return i;}).sort(function(a,b){return G.players[a].score-G.players[b].score||a-b;});
  G.final={order:order,i:-1};G.turn=order[0];G.step="event";G.event={type:"finalintro"};
  sfx.sting();render();
}
function nextFinal(){
  var F=G.final;F.i++;
  if(F.i>=F.order.length){G.phase="over";render();return;}
  G.turn=F.order[F.i];G.step="event";
  G.event={type:"trivia",mode:"final",cat:rnd(CAT_IDS),phase:"pick"};
  ensureTrivia(pk(cur().age),false);
  sfx.card();render();
}
function endTurn(){
  hush();clearInterval(revealTimer);clearInterval(gameTimer);clearInterval(clockTimer);clearTimeout(padTimer);clearTimeout(wheelTimer);cancelAnimationFrame(plinkoRaf);
  G.event=null;G.roll=null;
  if(G.final){nextFinal();return;}
  if(G.extra){G.extra=false;}
  else{
    G.turn++;
    if(G.turn>=G.players.length){G.turn=0;G.round++;}
    if(G.round>G.rounds){
      G.round=G.rounds;
      if(setup.final!==false){startFinal();return;}
      G.phase="over";render();return;
    }
  }
  ui.line=rnd(QUIP.turn);
  G.step="roll";
  var t=pk(cur().age);ensureTrivia(t,false);ensureSurveys();ensureParty();
  render();
}

/* ---------- trivia ---------- */
function askTrivia(ev,diff,worth){
  var P=cur(), t=pk(P.age);
  ev.diff=diff;ev.worth=worth;ev.phase="q";ev.q=null;ev.failed=false;ev.picked=null;ev.locked=null;ev.spoken=false;
  if(ev.mode==="normal"&&P.dbl){ev.worth*=2;ev.doubled=true;P.dbl=false;}
  ev.q=takeTrivia(t,ev.cat,diff,false);
  ensureTrivia(t,!ev.q);
  if(!ev.q&&!fetching[t]){ev.q=takeTrivia(t,ev.cat,diff,true);if(!ev.q)ev.failed=true;}
  sfx.tap();
  renderStage();
}
function answerTrivia(choice){
  var ev=G.event;
  if(!ev||ev.locked!==null||ev.picked!==null)return;
  ev.locked=choice;hush();
  var wait=REDUCED?150:(tier(cur().age)==="kid"?850:1250);
  sfx.drum(wait/1000);
  renderStage();
  setTimeout(function(){if(G.event===ev)resolveTrivia(choice);},wait);
}
function resolveTrivia(choice){
  var ev=G.event, P=cur();
  ev.picked=choice;ev.right=choice===ev.q.answer;ev.phase="result";
  if(ev.mode==="nobrainer")ev.delta=ev.right?50:-Math.min(100,P.score);
  else if(ev.mode==="bet"||ev.mode==="final")ev.delta=ev.right?ev.worth:-Math.min(ev.worth,P.score);
  else ev.delta=ev.right?ev.worth:0;
  give(P,ev.delta);
  if(ev.right){
    P.streak++;
    if(P.streak>=3){P.streak=0;ev.hot=true;give(P,100);}
    sfx.good();flash("rgba(59,224,143,.9)");cheer(ev.hot||ev.worth>=300?"big":"medium");if(ev.hot)sfx.applause(1.5);
  }else{P.streak=0;sfx.bad();flash("rgba(240,96,122,.85)");}
  ev.quip=rnd(ev.right?QUIP.good:QUIP.bad);
  renderStage();
  if(G.final)tweenScores();
  if(!ev.right)shake(document.querySelector(".stage"));
}
function readQuestion(ev){
  if(!ev.q)return;
  say(ev.q.q+" "+ev.q.choices.map(function(c,i){return "ABCD".charAt(i)+": "+c+".";}).join(" "));
}

/* ---------- bonus ---------- */
function drawBonus(){
  var P=cur(), card=rnd(BONUS), text=card.d, others=G.players.filter(function(x){return x!==P;});
  if(card.id==="plinko")return {type:"plinko",phase:"aim",pts:0};
  if(card.id==="jackpot")give(P,150);
  else if(card.id==="double")P.dbl=true;
  else if(card.id==="again")G.extra=true;
  else if(card.id==="party")G.players.forEach(function(x){give(x,50);});
  else if(card.id==="robin"){
    var top=others.slice().sort(function(a,b){return b.score-a.score;})[0];
    if(top&&top.score>P.score){var amt=Math.min(100,top.score);give(top,-amt);give(P,amt);text="You take "+amt+" points from the player ahead of you.";card={id:card.id,e:card.e,n:card.n,victim:top};}
    else{give(P,100);text="Nobody is ahead of you to rob, so the bank gives you 100.";}
  }else if(card.id==="comeback"){
    var low=G.players.slice().sort(function(a,b){return a.score-b.score;})[0];
    give(low,100);text=(low===P?"You are in last place, so you get 100 points.":"The player in last place gets 100 points.");card={id:card.id,e:card.e,n:card.n,victim:low===P?null:low};
  }
  setTimeout(function(){sfx.coin();if(card.id==="jackpot"||card.id==="party"){flash("rgba(246,222,156,.9)");cheer("medium");}},350);
  return {type:"bonus",card:card,text:text};
}

/* ---------- countdown shared by the timed activities ---------- */
var gameTimer=0, wheelTimer=0;
function startCount(ev,secs,onDone){
  ev.t0=Date.now();ev.secs=secs*TS;ev.last=-1;
  clearInterval(gameTimer);
  gameTimer=setInterval(function(){
    if(G.event!==ev){clearInterval(gameTimer);return;}
    var left=Math.max(0,Math.ceil((ev.secs-(Date.now()-ev.t0)/1000)/TS)), c=document.querySelector(".count");
    if(c)c.textContent=String(left);
    if(left!==ev.last){ev.last=left;sfx.tick(left<=5);}
    if(Date.now()-ev.t0>=ev.secs*1000){clearInterval(gameTimer);onDone();}
  },100);
}
function timerBar(ev){
  var gone=Math.max(0,(Date.now()-ev.t0)/1000);
  return el("div",{class:"tbar"},[el("i",{style:"animation-duration:"+ev.secs+"s;animation-delay:-"+gone.toFixed(2)+"s"})]);
}
function countNow(ev){return String(Math.max(0,Math.ceil((ev.secs-(Date.now()-ev.t0)/1000)/TS)));}

/* ---------- prize wheel ---------- */
function spinWheel(ev){
  if(ev.phase!=="ready")return;
  var P=cur(), W=ev.segs, i=Math.floor(Math.random()*W.length), seg=360/W.length;
  ev.phase="spin";ev.idx=i;ev.turns=360*5+(360-(i+.5)*seg)+(Math.random()-.5)*seg*.6;
  renderStage();
  var w=document.querySelector(".wheel");
  if(w){w.getBoundingClientRect();w.style.transform="rotate("+ev.turns+"deg)";}
  var t=0,gap=60;(function tk(){if(G.event!==ev||ev.phase!=="spin")return;sfx.tick(false);gap*=1.13;t+=gap;if(t<3900*(REDUCED?.05:1))setTimeout(tk,gap);})();
  clearTimeout(wheelTimer);
  wheelTimer=setTimeout(function(){
    if(G.event!==ev)return;
    var s=W[i], others=G.players.filter(function(x){return x!==P;});
    ev.phase="done";ev.seg=s;
    if(s.k==="pts"){give(P,s.v);ev.text="You win "+s.v+" points!";ev.mood=s.v>=200?"happy":"idle";}
    else if(s.k==="again"){G.extra=true;ev.text="Roll again! You get another turn.";ev.mood="happy";}
    else if(s.k==="double"){P.dbl=true;ev.text="Your next trivia question is worth double.";ev.mood="happy";}
    else if(s.k==="party"){G.players.forEach(function(x){give(x,50);});ev.text="Everybody gets 50 points.";ev.mood="happy";}
    else if(s.k==="steal"){
      var top=others.slice().sort(function(a,b){return b.score-a.score;})[0];
      if(top&&top.score>0){var amt=Math.min(100,top.score);give(top,-amt);give(P,amt);ev.text="You steal "+amt+" points from "+nm(top)+".";}
      else{give(P,100);ev.text="Nobody has points to steal, so the bank pays you 100.";}
      ev.mood="happy";
    }else if(s.k==="prize"){G.prizes--;ev.text=nm(P)+" picks a prize from the prize bag!";ev.mood="happy";}
    else{ev.text="Plinko! Drop a chip for up to 500.";ev.mood="wow";}
    if(s.k==="prize"){sfx.win();flash("rgba(246,222,156,.95)");cheer("big");setTimeout(function(){if(G.event===ev)cheer("big");},700);}
    else if(s.k==="pts"&&s.v>=200||s.k==="party"){sfx.good();flash("rgba(246,222,156,.9)");cheer(s.v>=300?"big":"medium");}else sfx.ding();
    renderStage();
  },REDUCED?250:4500);
}
function stageWheel(ev,P,body,next){
  var W=ev.segs, seg=360/W.length;
  var grad=W.map(function(s,i){return s.c+" "+(i*seg)+"deg "+((i+1)*seg)+"deg";}).join(",");
  var wheel=el("div",{class:"wheel",style:"background:conic-gradient("+grad+");transform:rotate("+(ev.phase==="ready"?0:ev.phase==="spin"?0:ev.turns)+"deg)"+(ev.phase==="done"?";transition:none":"")},
    W.map(function(s,i){return el("span",{style:"transform:rotate("+((i+.5)*seg)+"deg)"},[el("b",{class:s.k==="pts"?"num":"",text:s.l})]);}));
  body.appendChild(el("div",{class:"wheelwrap"},[el("i",{class:"ptr"}),wheel,el("i",{class:"hubcap"})]));
  if(ev.phase==="ready")body.appendChild(el("div",{class:"foot",style:"justify-content:center"},[el("button",{class:"btn big",type:"button",text:"Spin",on:{click:function(){spinWheel(ev);}}})]));
  if(ev.phase==="done"){
    if(ev.seg.k==="prize")body.appendChild(el("p",{class:"prize",text:"Prize bag!"}));
    body.appendChild(ban(ev.mood==="happy"?"good":"note",ev.mood,ev.text).box);
    if(ev.seg.k==="plinko")body.appendChild(el("div",{class:"foot"},[el("button",{class:"btn",type:"button",text:"Drop the chip",on:{click:function(){G.event=makeEvent("plinko");sfx.card();renderStage();}}})]));
    else body.appendChild(next(ev.seg.k==="again"?"Roll again":null));
  }
}

/* ---------- challenge: beat the clock ---------- */
function stageChallenge(ev,P,body,next){
  body.appendChild(el("p",{class:"kicker",text:ev.phase==="show"?"Beat the clock for 150 points. You get "+ev.secs+" seconds.":"Challenge"}));
  body.appendChild(el("p",{class:"prompt",text:ev.text}));
  if(ev.phase==="show"){
    body.appendChild(el("div",{class:"foot"},[el("button",{class:"btn",type:"button",text:"Start the clock",on:{click:function(){
      ev.phase="run";startCount(ev,ev.secs,function(){ev.phase="judge";sfx.strike();renderStage();});renderStage();
    }}})]));
  }else if(ev.phase==="run"){
    body.appendChild(el("p",{class:"count",text:countNow(ev)}));
    body.appendChild(timerBar(ev));
    body.appendChild(el("div",{class:"foot"},[el("button",{class:"btn",type:"button",text:"Done!",on:{click:function(){clearInterval(gameTimer);ev.phase="judge";renderStage();}}})]));
  }else if(ev.phase==="judge"){
    body.appendChild(ban("note","wow","Family decides: did "+nm(P)+" pull it off?").box);
    body.appendChild(el("div",{class:"foot"},[
      el("button",{class:"btn ghost",type:"button",text:"Missed it",on:{click:function(){ev.phase="done";ev.did=false;sfx.bad();renderStage();}}}),
      el("button",{class:"btn",type:"button",text:"Nailed it! +150",on:{click:function(){ev.phase="done";ev.did=true;give(P,150);sfx.good();flash("rgba(59,224,143,.9)");cheer("medium");renderStage();}}})
    ]));
  }else{
    body.appendChild(ban(ev.did?"good":"bad",ev.did?"happy":"sad",ev.did?"Challenge beaten. +150 points":"Out of time. No points.",rnd(ev.did?QUIP.good:QUIP.bad)).box);
    body.appendChild(next());
  }
}

/* ---------- duel: two players, winner takes the points ---------- */
function stageDuel(ev,P,body,next){
  body.appendChild(el("p",{class:"kicker",text:nm(P)+" versus "+nm(ev.opp)+". Winner takes 150 points."}));
  body.appendChild(el("p",{class:"prompt",text:ev.text}));
  if(ev.phase==="show"){
    body.appendChild(el("p",{class:"kicker",style:"text-align:center",text:"Tap the winner"}));
    var mk=function(who,i){return el("button",{class:"pick",type:"button",style:"--i:"+i,on:{click:function(){ev.winner=who;ev.phase="done";give(who,150);sfx.good();flash("rgba(246,222,156,.9)");cheer("medium");renderStage();}}},[tok(who),el("span",{class:"pname",text:nm(who)})]);};
    body.appendChild(el("div",{class:"vs"},[mk(P,0),el("b",{text:"VS"}),mk(ev.opp,1)]));
  }else{
    body.appendChild(ban("good","happy",nm(ev.winner)+" wins the duel. +150 points").box);
    body.appendChild(next());
  }
}

/* ---------- act it out: charades, describe it, or hum it ---------- */
var ACTMODES={
  act:{h:"Act it out",rule:"acts it out with no talking",go:"is acting. No words, no sounds."},
  describe:{h:"Describe it",rule:"describes it without saying the word or any part of it",go:"is describing. They can’t say the word."},
  hum:{h:"Hum it",rule:"hums the tune with no words",go:"is humming. No words allowed."}
};
function stageAct(ev,P,body,next){
  var M=ACTMODES[ev.mode||"act"];
  if(ev.phase==="eyes"){
    body.appendChild(el("div",{class:"cardface"},[pic("face"),el("h3",{text:M.h+": everyone but "+nm(P)+" close your eyes"}),el("p",{text:nm(P)+" gets a secret "+(ev.mode==="hum"?"song":"word")+" and "+M.rule+". Get someone to guess it for 150 points. The guesser earns 100."})]));
    body.appendChild(el("div",{class:"foot"},[el("button",{class:"btn",type:"button",text:"Show me",on:{click:function(){
      ev.phase="word";renderStage();
      startCount(ev,4,function(){ev.phase="run";startCount(ev,45,function(){ev.phase="done";ev.got=false;sfx.strike();renderStage();});sfx.sting();renderStage();});
    }}})]));
  }else if(ev.phase==="word"){
    body.appendChild(el("p",{class:"kicker",style:"text-align:center",text:"Only "+nm(P)+" looks. It disappears in a few seconds."}));
    body.appendChild(el("p",{class:"secret",text:ev.word}));
    body.appendChild(timerBar(ev));
  }else if(ev.phase==="run"){
    body.appendChild(el("p",{class:"prompt",text:"Eyes open! "+nm(P)+" "+M.go}));
    body.appendChild(el("p",{class:"count",text:countNow(ev)}));
    body.appendChild(timerBar(ev));
    body.appendChild(el("div",{class:"foot"},[
      el("button",{class:"btn ghost",type:"button",text:"Give up",on:{click:function(){clearInterval(gameTimer);ev.phase="done";ev.got=false;sfx.bad();renderStage();}}}),
      el("button",{class:"btn",type:"button",text:"Someone got it!",on:{click:function(){clearInterval(gameTimer);ev.phase=G.players.length>1?"who":"done";ev.got=true;if(ev.phase==="done"){give(P,150);sfx.good();}renderStage();}}})
    ]));
  }else if(ev.phase==="who"){
    body.appendChild(el("p",{class:"kicker",style:"text-align:center",text:"It was “"+ev.word+"”. Who guessed it?"}));
    var g=el("div",{class:"grid4"});
    G.players.filter(function(x){return x!==P;}).forEach(function(w,i){
      g.appendChild(el("button",{class:"pick",type:"button",style:"--i:"+i,on:{click:function(){ev.guesser=w;ev.phase="done";give(P,150);give(w,100);sfx.good();flash("rgba(59,224,143,.9)");cheer("medium");renderStage();}}},[tok(w),el("span",{class:"pname",text:nm(w)})]));
    });
    body.appendChild(g);
  }else{
    body.appendChild(ban(ev.got?"good":"bad",ev.got?"happy":"sad",ev.got?nm(P)+" +150"+(ev.guesser?", "+nm(ev.guesser)+" +100":""):"Nobody got it. It was “"+ev.word+"”.").box);
    body.appendChild(next());
  }
}

/* ---------- speed round: quick math that fits the player's age ---------- */
function ri(a,b){return a+Math.floor(Math.random()*(b-a+1));}
function mathQ(age){
  var a,b,ans,txt,k=Math.random();
  if(age<=6){a=ri(1,6);b=ri(1,4);if(k<.7){ans=a+b;txt=a+" + "+b;}else{a=ri(4,9);b=ri(1,3);ans=a-b;txt=a+" − "+b;}}
  else if(age<=9){if(k<.4){a=ri(6,15);b=ri(3,9);ans=a+b;txt=a+" + "+b;}else if(k<.7){a=ri(10,20);b=ri(2,9);ans=a-b;txt=a+" − "+b;}else{a=ri(2,5);b=ri(2,6);ans=a*b;txt=a+" × "+b;}}
  else if(age<=12){if(k<.5){a=ri(3,10);b=ri(3,10);ans=a*b;txt=a+" × "+b;}else if(k<.8){a=ri(15,60);b=ri(11,39);ans=a+b;txt=a+" + "+b;}else{b=ri(2,9);ans=ri(2,10);a=b*ans;txt=a+" ÷ "+b;}}
  else if(age<=17){if(k<.4){a=ri(6,12);b=ri(6,12);ans=a*b;txt=a+" × "+b;}else if(k<.7){a=ri(40,99);b=ri(15,39);ans=a-b;txt=a+" − "+b;}else{a=ri(11,19);b=ri(3,6);ans=a*b;txt=a+" × "+b;}}
  else{if(k<.35){a=ri(12,25);b=ri(3,9);ans=a*b;txt=a+" × "+b;}else if(k<.65){a=ri(100,400);b=ri(35,99);ans=a+b;txt=a+" + "+b;}else if(k<.85){b=rnd([10,20,25,50]);a=ri(2,12)*20;ans=a*b/100;txt=b+"% of "+a;}else{a=ri(101,300);b=ri(25,99);ans=a-b;txt=a+" − "+b;}}
  var wrong=[],guard=0,spread=ans>40?[10,-10,1,-1,2,-2,20,-20]:[1,-1,2,-2,3,-3];
  while(wrong.length<2&&guard++<50){var w=ans+rnd(spread);if(w>=0&&w!==ans&&wrong.indexOf(w)<0)wrong.push(w);}
  return {txt:txt,ans:ans,choices:shuffle([ans].concat(wrong))};
}
var SPEEDS={math:["Quick math","Solve as many as you can."],tf:["True or false","Is it true or false? Go fast."],odd:["Odd one out","Three belong together. Tap the one that doesn’t."],spell:["Spelling bee","Tap the word that is spelled right."],ink:["Color clash","Tap the color of the ink, not the word it spells."],match:["Match it","Tap the picture that matches."]};
function speedQ(ev,P){
  var kid=tier(P.age)==="kid", m=ev.mode;
  if(m==="tf"){var r=rnd(TFS[kid?"kid":"big"]);return {text:r[0],choices:["True","False"],ans:r[1]?"True":"False"};}
  if(m==="odd"){
    var sets=ODDSETS.filter(function(x){return !kid||x[1];}), A=rnd(sets), B=rnd(sets.filter(function(x){return x!==A;})), odd=rnd(B[2]);
    return {text:"Which one does not belong?",choices:shuffle(shuffle(A[2]).slice(0,3).concat([odd])),ans:odd};
  }
  if(m==="spell"){var pr=rnd(SPELL);return {text:"Which is spelled right?",choices:shuffle(pr.slice()),ans:pr[0]};}
  if(m==="ink"){
    var w=rnd(INKS), ink=rnd(INKS.filter(function(x){return x!==w;})), third=rnd(INKS.filter(function(x){return x!==w&&x!==ink;}));
    return {stroop:[w[0],ink[1]],choices:shuffle([ink[0],w[0],third[0]]),ans:ink[0]};
  }
  if(m==="match"){
    var three=shuffle(KARTS).slice(0,3), t=rnd(three);
    return {pic:t[0],picChoices:true,choices:shuffle(three.map(function(x){return x[0];})),ans:t[0]};
  }
  var q=mathQ(P.age);return {big:q.txt+" = ?",choices:q.choices.map(String),ans:String(q.ans)};
}
function stageSpeed(ev,P,body,next){
  var S=SPEEDS[ev.mode];
  if(ev.phase==="ready"){
    body.appendChild(el("div",{class:"cardface"},[pic("bolt"),el("h3",{text:"Speed round: "+S[0]}),el("p",{text:S[1]+" 30 seconds, 25 points for each one right. No penalty for a miss."})]));
    body.appendChild(el("div",{class:"foot"},[el("button",{class:"btn",type:"button",text:"Go!",on:{click:function(){
      ev.phase="run";ev.q=speedQ(ev,P);
      startCount(ev,30,function(){ev.phase="done";give(P,ev.score);if(ev.score>=100){sfx.good();flash("rgba(59,224,143,.9)");cheer(ev.score>=200?"big":"medium");}else sfx.sting();renderStage();});
      renderStage();
    }}})]));
  }else if(ev.phase==="run"){
    var q=ev.q;
    body.appendChild(el("div",{style:"display:flex;justify-content:space-between;align-items:center"},[el("span",{class:"tally",text:ev.n+" right, "+ev.score+" points"}),el("span",{class:"count",style:"font-size:2.2em",text:countNow(ev)})]));
    body.appendChild(timerBar(ev));
    if(q.big)body.appendChild(el("p",{class:"math",text:q.big}));
    if(q.text)body.appendChild(el("p",{class:"prompt",style:"padding:.2em 0 .4em",text:q.text}));
    if(q.stroop)body.appendChild(el("p",{class:"stroop",style:"color:"+q.stroop[1],text:q.stroop[0]}));
    if(q.pic)body.appendChild(el("div",{class:"picrow",style:"margin-bottom:.2em"},[pic(q.pic)]));
    var g=el("div",{class:q.choices.length===2?"grid2":q.choices.length===4?"grid4":"grid3"});
    q.choices.forEach(function(c){
      g.appendChild(el("button",{class:"pick"+(q.picChoices?" imgpick":""),type:"button",style:"animation:none",on:{click:function(){
        if(c===q.ans){ev.n++;ev.score+=25;sfx.coin();}else{sfx.bad();shake(document.querySelector(".stage"));}
        var nq,guard=0;do{nq=speedQ(ev,P);}while(guard++<5&&JSON.stringify(nq)===JSON.stringify(q));
        ev.q=nq;renderStage();
      }}},[q.picChoices?pic(c):el(ev.mode==="math"?"b":"span",{class:ev.mode==="math"?"":"pname",style:ev.mode==="math"?null:"font-size:1.25em;letter-spacing:.04em",text:c})]));
    });
    body.appendChild(g);
  }else{
    body.appendChild(ban(ev.score>=100?"good":"note",ev.score>=100?"happy":"idle",ev.n+" right. +"+ev.score+" points",ev.score>=175?"Lightning fast!":"").box);
    body.appendChild(next());
  }
}

/* ---------- word puzzle: guess letters, solve the phrase ---------- */
function stageWordp(ev,P,body,next){
  var letters=ev.phrase.replace(/[^A-Z]/g,"").split(""), over=ev.phase==="done";
  body.appendChild(el("p",{class:"kicker",text:"Clue: "+ev.hint+". Pick letters to solve it for 250 points. "+(ev.max-ev.miss)+" misses left."}));
  var wp=el("div",{class:"wordp","aria-label":"Puzzle"});
  ev.phrase.split(" ").forEach(function(word){
    wp.appendChild(el("span",{class:"w"},word.split("").map(function(ch){var show=over||ev.got[ch];return el("i",{class:ev.got[ch]?"on":"",text:show?ch:""});})));
  });
  body.appendChild(wp);
  if(!over){
    var kb=el("div",{class:"kb"});
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").forEach(function(ch){
      var used=ev.tried[ch];
      var b=el("button",{type:"button",class:used&&ev.got[ch]?"ok":"",text:ch,on:{click:function(){
        if(ev.tried[ch]||ev.phase!=="play")return;
        ev.tried[ch]=true;
        if(letters.indexOf(ch)>=0){ev.got[ch]=true;sfx.ding();if(letters.every(function(x){return ev.got[x];})){ev.phase="done";ev.won=true;give(P,250);sfx.good();flash("rgba(59,224,143,.9)");cheer("big");}}
        else{ev.miss++;sfx.bad();if(ev.miss>=ev.max){ev.phase="done";ev.won=false;}}
        renderStage();
      }}});
      if(used)b.disabled=true;
      kb.appendChild(b);
    });
    body.appendChild(kb);
  }else{
    body.appendChild(ban(ev.won?"good":"bad",ev.won?"happy":"sad",ev.won?"Solved! +250 points":"Out of guesses. No points.").box);
    body.appendChild(next());
  }
}

/* ---------- copy cat: repeat the pattern of lights ---------- */
var PADCOL=["#E5383B","#3A86FF","#2DC653","#FFD60A"], PADNOTE=[330,415,494,659], padTimer=0;
function padFlash(i,ms){
  var b=document.querySelectorAll(".pads button")[i];
  if(b){b.classList.add("on");setTimeout(function(){b.classList.remove("on");},ms);}
  note(PADNOTE[i],0,ms/1000,"triangle",.2);
}
function padPlay(ev){
  ev.seq=[];for(var i=0;i<ev.lens[ev.level];i++)ev.seq.push(Math.floor(Math.random()*4));
  ev.phase="show";ev.input=[];renderStage();
  var k=0, gap=REDUCED?120:620;
  clearTimeout(padTimer);
  (function step(){
    if(G.event!==ev)return;
    if(k>=ev.seq.length){ev.phase="input";renderStage();return;}
    padFlash(ev.seq[k++],gap*.6);padTimer=setTimeout(step,gap);
  })();
}
function stageSimon(ev,P,body,next){
  body.appendChild(el("p",{class:"kicker",text:ev.phase==="ready"?"Watch the lights, then tap them back in the same order. Three rounds, 75 points each. One slip ends it.":ev.phase==="show"?"Watch…":ev.phase==="input"?"Your turn. Tap the pattern. Round "+(ev.level+1)+" of 3.":""}));
  var pads=el("div",{class:"pads"});
  PADCOL.forEach(function(c,i){
    pads.appendChild(el("button",{type:"button",style:"--pc:"+c,"aria-label":"Pad "+(i+1),on:{click:function(){
      if(ev.phase!=="input")return;
      padFlash(i,180);
      if(ev.seq[ev.input.length]!==i){ev.phase="done";ev.slip=true;give(P,ev.won);sfx.bad();renderStage();shake(document.querySelector(".stage"));return;}
      ev.input.push(i);
      if(ev.input.length===ev.seq.length){
        ev.won+=75;ev.level++;sfx.ding();
        if(ev.level>=ev.lens.length){ev.phase="done";give(P,ev.won);sfx.good();flash("rgba(59,224,143,.9)");cheer("big");renderStage();}
        else{ev.phase="show";setTimeout(function(){if(G.event===ev)padPlay(ev);},REDUCED?60:700);}
      }
    }}}));
  });
  body.appendChild(pads);
  if(ev.phase==="ready")body.appendChild(el("div",{class:"foot",style:"justify-content:center"},[el("button",{class:"btn",type:"button",text:"Start",on:{click:function(){padPlay(ev);}}})]));
  if(ev.phase==="done"){
    body.appendChild(ban(ev.won>=225?"good":ev.won?"note":"bad",ev.won>=225?"happy":ev.won?"idle":"sad",ev.won>=225?"Perfect memory! +225 points":ev.won?"You keep "+ev.won+" points.":"Missed the first one. No points.").box);
    body.appendChild(next());
  }
}

/* ---------- stop the clock at exactly 5 seconds ---------- */
var clockTimer=0;
function stageStopc(ev,P,body,next){
  body.appendChild(el("p",{class:"kicker",text:"Stop the clock as close to 5.00 seconds as you can. The numbers disappear after 2 seconds. Dead on is 300 points."}));
  if(ev.phase==="ready"){
    body.appendChild(el("p",{class:"bigclock",text:"0.00"}));
    body.appendChild(el("div",{class:"foot",style:"justify-content:center"},[el("button",{class:"btn big",type:"button",text:"Start",on:{click:function(){
      ev.phase="run";ev.t0=Date.now();renderStage();
      clearInterval(clockTimer);
      clockTimer=setInterval(function(){
        if(G.event!==ev||ev.phase!=="run"){clearInterval(clockTimer);return;}
        var t=(Date.now()-ev.t0)/1000, c=document.querySelector(".bigclock");
        if(c)c.textContent=t<2?t.toFixed(2):"?.??";
        if(t>12){clearInterval(clockTimer);ev.got=t;ev.pts=0;ev.phase="done";renderStage();}
      },40);
    }}})]));
  }else if(ev.phase==="run"){
    body.appendChild(el("p",{class:"bigclock",text:"0.00"}));
    body.appendChild(el("div",{class:"foot",style:"justify-content:center"},[el("button",{class:"btn big",type:"button",text:"Stop!",on:{click:function(){
      clearInterval(clockTimer);
      var t=(Date.now()-ev.t0)/1000, d=Math.abs(t-5);
      ev.got=t;ev.pts=d<=.1?300:d<=.25?200:d<=.5?150:d<=1?75:25;ev.phase="done";give(P,ev.pts);
      if(ev.pts>=150){sfx.good();flash("rgba(59,224,143,.9)");cheer(ev.pts>=300?"big":"medium");}else sfx.sting();
      renderStage();
    }}})]));
  }else{
    body.appendChild(el("p",{class:"bigclock",text:ev.got.toFixed(2)}));
    body.appendChild(ban(ev.pts>=150?"good":"note",ev.pts>=150?"happy":"idle",(ev.pts?"Off by "+Math.abs(ev.got-5).toFixed(2)+" seconds. +"+ev.pts+" points":"Too slow. No points."),ev.pts>=300?"Bullseye!":"").box);
    body.appendChild(next());
  }
}

/* ---------- would you rather: predict how the family votes ---------- */
function stageWyr(ev,P,body,next){
  var sides=[ev.a,ev.b];
  body.appendChild(el("p",{class:"kicker",text:"Would you rather…"}));
  var two=function(onPick,mark){
    var g=el("div",{class:"versus"});
    sides.forEach(function(t,i){
      var b=el("button",{class:"pick"+(mark===i?" right":""),type:"button",style:"--i:"+i,on:{click:function(){if(onPick)onPick(i);}}},[el("span",{class:"badge",text:"12".charAt(i)}),el("span",{class:"pname",style:"font-size:1.25em;letter-spacing:.04em;text-align:center",text:t})]);
      if(!onPick)b.disabled=true;
      g.appendChild(b);
    });
    return g;
  };
  if(ev.phase==="predict"){
    body.appendChild(el("p",{class:"prompt",style:"font-size:1.2em",text:nm(P)+", which one will most of the family pick? Call it right for 150 points."}));
    body.appendChild(two(function(i){ev.pred=i;ev.phase="vote";sfx.tap();renderStage();}));
  }else if(ev.phase==="vote"){
    body.appendChild(el("p",{class:"prompt",style:"font-size:1.2em",text:"Everyone else: on three, hold up 1 finger or 2. Then tap the side that got more votes."}));
    body.appendChild(two(function(i){ev.actual=i;ev.phase="done";ev.right=i===ev.pred;if(ev.right){give(P,150);sfx.good();flash("rgba(59,224,143,.9)");cheer("medium");}else sfx.bad();renderStage();}));
    body.appendChild(el("div",{class:"foot",style:"justify-content:center"},[el("button",{class:"btn ghost",type:"button",text:"It was a tie",on:{click:function(){ev.actual=-1;ev.phase="done";ev.right=false;ev.tie=true;give(P,50);sfx.ding();renderStage();}}})]));
  }else{
    body.appendChild(two(null,ev.actual));
    body.appendChild(ban(ev.right?"good":ev.tie?"note":"bad",ev.right?"happy":ev.tie?"idle":"sad",ev.right?nm(P)+" knows this family. +150 points":ev.tie?"A tie. 50 points for the trouble.":"The family went the other way.").box);
    body.appendChild(next());
  }
}

/* ---------- closest guess: everybody plays ---------- */
function stageClosest(ev,P,body,next){
  body.appendChild(el("p",{class:"kicker",text:"Everybody plays. Closest guess wins 150 points."}));
  body.appendChild(el("p",{class:"prompt",text:ev.q}));
  if(ev.phase==="ask"){
    body.appendChild(el("p",{class:"kicker",style:"text-align:center",text:"Everyone says a number out loud, youngest first. No changing it."}));
    body.appendChild(el("div",{class:"foot",style:"justify-content:center"},[el("button",{class:"btn",type:"button",text:"Show the answer",on:{click:function(){ev.phase="reveal";sfx.sting();renderStage();}}})]));
  }else{
    body.appendChild(el("p",{class:"bigclock",style:"font-size:3.6em",text:ev.ans.toLocaleString("en-US")}));
    if(ev.phase==="reveal"){
      body.appendChild(el("p",{class:"kicker",style:"text-align:center",text:"Who was closest?"}));
      var g=el("div",{class:"grid4"});
      G.players.forEach(function(w,i){
        g.appendChild(el("button",{class:"pick",type:"button",style:"--i:"+i,on:{click:function(){ev.who=w;ev.phase="done";give(w,150);sfx.good();flash("rgba(246,222,156,.9)");cheer("medium");renderStage();}}},[tok(w),el("span",{class:"pname",text:nm(w)})]));
      });
      body.appendChild(g);
    }else{
      body.appendChild(ban("good","happy",nm(ev.who)+" was closest. +150 points").box);
      body.appendChild(next());
    }
  }
}

/* ---------- who knows who: guess a fact about another player ---------- */
function stageKnow(ev,P,body,next){
  body.appendChild(el("p",{class:"kicker",text:"How well does "+nm(P)+" know "+nm(ev.sub)+"? Worth 200 points."}));
  body.appendChild(el("p",{class:"prompt",text:ev.text}));
  if(ev.phase==="show"){
    body.appendChild(el("p",{class:"kicker",style:"text-align:center",text:nm(P)+" guesses out loud first. Then "+nm(ev.sub)+" tells the truth."}));
    body.appendChild(el("div",{class:"foot"},[
      el("button",{class:"btn ghost",type:"button",text:"Wrong",on:{click:function(){ev.phase="done";ev.right=false;sfx.bad();renderStage();}}}),
      el("button",{class:"btn",type:"button",text:"Right! +200",on:{click:function(){ev.phase="done";ev.right=true;give(P,200);sfx.good();flash("rgba(59,224,143,.9)");cheer("medium");renderStage();}}})
    ]));
  }else{
    body.appendChild(ban(ev.right?"good":"bad",ev.right?"happy":"sad",ev.right?nm(P)+" knows "+nm(ev.sub)+". +200 points":"Not quite. Now you know.",rnd(ev.right?QUIP.good:QUIP.bad)).box);
    body.appendChild(next());
  }
}
/* ---------- most likely to: everyone points, the pick gets the points ---------- */
function stageVote(ev,P,body,next){
  body.appendChild(el("p",{class:"kicker",text:"Everybody plays. On three, everyone points at one person."}));
  body.appendChild(el("p",{class:"prompt",text:"Who is most likely to "+ev.text+"?"}));
  if(ev.phase==="show"){
    body.appendChild(el("p",{class:"kicker",style:"text-align:center",text:"Tap whoever got the most fingers. They earn 100 points for the honor."}));
    var g=el("div",{class:"grid4"});
    G.players.forEach(function(w,i){
      g.appendChild(el("button",{class:"pick",type:"button",style:"--i:"+i,on:{click:function(){ev.who=w;ev.phase="done";give(w,100);sfx.good();cheer("medium");renderStage();}}},[tok(w),el("span",{class:"pname",text:nm(w)})]));
    });
    body.appendChild(g);
  }else{
    body.appendChild(ban("good","happy","The family has spoken: "+nm(ev.who)+". +100 points").box);
    body.appendChild(next());
  }
}
/* ---------- high or low: call the next card ---------- */
var FACES={11:"J",12:"Q",13:"K",14:"A"};
function stageHilo(ev,P,body,next){
  body.appendChild(el("p",{class:"kicker",text:"Is the next card higher or lower? 100 points for each right call, up to three. One miss ends it, and you keep what you won."}));
  var row=el("div",{class:"cards"});
  ev.cards.forEach(function(c,i){row.appendChild(el("div",{class:"pcard"+(ev.phase==="done"&&ev.missed&&i===ev.cards.length-1?" bad":""),text:FACES[c]||String(c)}));});
  for(var k=ev.cards.length;k<4;k++)row.appendChild(el("div",{class:"pcard back",text:"?"}));
  body.appendChild(row);
  if(ev.phase==="play"){
    var call=function(hi){return function(){
      var last=ev.cards[ev.cards.length-1], n;
      do{n=ri(2,14);}while(n===last);
      ev.cards.push(n);
      if((n>last)===hi){ev.won+=100;sfx.ding();if(ev.cards.length>=4){ev.phase="done";give(P,ev.won);sfx.good();flash("rgba(59,224,143,.9)");cheer("big");}}
      else{ev.missed=true;ev.phase="done";give(P,ev.won);sfx.bad();}
      renderStage();
      if(ev.missed)shake(document.querySelector(".stage"));
    };};
    body.appendChild(el("div",{class:"grid2"},[
      el("button",{class:"pick",type:"button",style:"animation:none",on:{click:call(true)}},[pic("up"),el("span",{text:"Higher"})]),
      el("button",{class:"pick",type:"button",style:"animation:none",on:{click:call(false)}},[el("span",{style:"display:grid;transform:rotate(180deg)"},[pic("up")]),el("span",{text:"Lower"})])
    ]));
    body.appendChild(el("p",{class:"tally",style:"text-align:center;margin-top:.6em",text:"Won so far: "+ev.won}));
  }else{
    body.appendChild(ban(ev.won>=300?"good":ev.won?"note":"bad",ev.won>=300?"happy":ev.won?"idle":"sad",ev.won>=300?"Three for three! +300 points":ev.won?"You keep "+ev.won+" points.":"No luck this time.").box);
    body.appendChild(next());
  }
}

/* ---------- plinko ---------- */
var PK={W:560,H:520,slots:[100,300,50,500,50,300,100],slotW:80,top:95,gap:45,rows:8,r:17,pr:7,floor:440}, plinkoRaf=0;
function pkPegs(){
  var a=[];
  for(var r=0;r<PK.rows;r++){
    var odd=r%2===1;
    for(var i=0;i<(odd?7:8);i++)a.push([(odd?40:0)+i*80,PK.top+r*PK.gap]);
  }
  return a;
}
function drawPlinko(ev,cv){
  if(!cv)return;
  var x=cv.getContext("2d"),P=cur();
  if(cv.width!==PK.W){cv.width=PK.W;cv.height=PK.H;}
  x.clearRect(0,0,PK.W,PK.H);
  PK.slots.forEach(function(v,i){
    x.fillStyle=v>=500?"#C9A44C":v>=300?"#27408F":v>=100?"#18265A":"#0C1330";
    x.fillRect(i*80+3,PK.floor+6,74,PK.H-PK.floor-10);
    x.fillStyle=v>=500?"#1A1200":"#F4F1E8";x.font="700 30px \"Barlow Condensed\", Arial, sans-serif";x.textAlign="center";x.textBaseline="middle";
    x.fillText(String(v),i*80+40,PK.floor+42);
    if(ev.slot===i&&ev.phase==="done"){x.strokeStyle="#FFFFFF";x.lineWidth=5;x.strokeRect(i*80+4,PK.floor+7,72,PK.H-PK.floor-12);}
  });
  x.fillStyle="#C9A44C";
  for(var d=0;d<=7;d++)x.fillRect(d*80-3,PK.floor,6,PK.H-PK.floor);
  pkPegs().forEach(function(p){
    x.beginPath();x.arc(p[0],p[1],PK.pr,0,6.3);x.fillStyle="#E3C16F";x.fill();
    x.beginPath();x.arc(p[0]-2,p[1]-2,2.5,0,6.3);x.fillStyle="#FFFFFF";x.fill();
  });
  if(ev.phase==="aim"){
    x.fillStyle="rgba(255,255,255,.9)";x.font="600 26px \"Barlow Condensed\", Arial, sans-serif";x.textAlign="center";
    x.fillText("TAP ALONG THE TOP TO DROP YOUR CHIP",PK.W/2,40);
  }
  var b=ev.ball;
  if(b){
    x.beginPath();x.arc(b.x,b.y,PK.r,0,6.3);x.fillStyle=P.col;x.fill();x.lineWidth=3;x.strokeStyle="#FFFFFF";x.stroke();x.beginPath();x.arc(b.x,b.y,PK.r*.55,0,6.3);x.lineWidth=1.5;x.strokeStyle="rgba(255,255,255,.6)";x.stroke();
    if(ev.img&&ev.img.complete&&ev.img.naturalWidth)x.drawImage(ev.img,b.x-PK.r*.85,b.y-PK.r*.85,PK.r*1.7,PK.r*1.7);
  }
}
function dropPlinko(ev,fx0){
  if(ev.phase!=="aim")return;
  var P=cur();
  ev.phase="drop";ev.ball={x:Math.min(PK.W-PK.r-4,Math.max(PK.r+4,fx0*PK.W)),y:34,vx:(Math.random()-.5)*.6,vy:0};
  if(IMG[P.ch]){ev.img=new Image();ev.img.src=IMG[P.ch];}
  var pegs=pkPegs(), frames=0, lastHit=0, last=Date.now(), owed=0;
  sfx.tap();renderStage();
  (function step(){
    if(G.event!==ev)return;
    var b=ev.ball, now=Date.now();
    owed=Math.min(40,owed+(now-last)/8);last=now;
    for(;owed>=1&&frames<1800;owed--){
      frames++;
      b.vy+=.16;b.x+=b.vx;b.y+=b.vy;
      if(b.x<PK.r){b.x=PK.r;b.vx=Math.abs(b.vx)*.6;}
      if(b.x>PK.W-PK.r){b.x=PK.W-PK.r;b.vx=-Math.abs(b.vx)*.6;}
      if(b.y<PK.floor-4){
        for(var i=0;i<pegs.length;i++){
          var dx=b.x-pegs[i][0],dy=b.y-pegs[i][1],d=Math.sqrt(dx*dx+dy*dy),min=PK.r+PK.pr;
          if(d<min&&d>0){
            var nx=dx/d,ny=dy/d,dot=b.vx*nx+b.vy*ny;
            b.x=pegs[i][0]+nx*min;b.y=pegs[i][1]+ny*min;
            if(dot<0){b.vx=(b.vx-2*dot*nx)*.55+(Math.random()-.5)*.9;b.vy=(b.vy-2*dot*ny)*.55;}
            if(frames-lastHit>8){lastHit=frames;sfx.tick(Math.random()<.5);}
          }
        }
      }else{
        if(ev.slot==null)ev.slot=Math.min(6,Math.max(0,Math.floor(b.x/80)));
        var cx=ev.slot*80+40;b.vx=(cx-b.x)*.12;
        if(b.y>=PK.H-PK.r-6){b.y=PK.H-PK.r-6;frames=9999;}
      }
    }
    drawPlinko(ev,document.querySelector(".plinko"));
    if(frames<1800){plinkoRaf=requestAnimationFrame(step);return;}
    if(ev.slot==null)ev.slot=Math.min(6,Math.max(0,Math.floor(b.x/80)));
    ev.pts=PK.slots[ev.slot];ev.phase="done";give(P,ev.pts);
    if(ev.pts>=300){sfx.good();flash("rgba(246,222,156,.9)");cheer(ev.pts>=500?"big":"medium");if(ev.pts>=500)sfx.applause(1.5);}else sfx.coin();
    renderStage();
  })();
}
function stagePlinko(ev,P,body,next){
  body.appendChild(el("p",{class:"kicker",text:ev.phase==="done"?"":"Plinko drop! Pick your spot. Wherever your chip lands is what you win."}));
  var cv=el("canvas",{class:"plinko","aria-label":"Plinko board",role:"img"});
  cv.addEventListener("click",function(e){var r=cv.getBoundingClientRect();dropPlinko(ev,(e.clientX-r.left)/r.width);});
  body.appendChild(cv);
  drawPlinko(ev,cv);
  if(ev.phase==="aim")body.appendChild(el("div",{class:"foot"},[el("button",{class:"btn ghost",type:"button",text:"Drop it for me",on:{click:function(){dropPlinko(ev,.15+Math.random()*.7);}}})]));
  if(ev.phase==="done"){
    body.appendChild(ban(ev.pts>=300?"good":"note",ev.pts>=300?"happy":ev.pts<=50?"sad":"idle","It lands on "+ev.pts+" points!",ev.pts>=500?"Jackpot slot!":ev.pts<=50?"The pegs were not kind.":"").box);
    body.appendChild(next());
  }
}

/* ---------- survey ---------- */
function newSurvey(){
  var s=surveyPool.length?surveyPool.shift():fresh("survey",SURVEYS,function(x){return x.q;});
  markSeen("survey",s.q,60);
  ensureSurveys();
  return {type:"survey",q:s.q,answers:s.answers.map(function(a){return {a:a[0],pts:a[1],alt:[a[0]].concat(a[2]||[]),open:false,by:null};}),strikes:0,guesser:G.turn,msg:"",over:false,justOpen:-1,justStrike:false};
}
function norm(s){return String(s).toLowerCase().replace(/[^a-z0-9 ]/g," ").replace(/\s+/g," ").trim();}
function stem(w){return w.length>4?w.replace(/(ies|es|s|ing)$/,""):w;}
function matches(guess,alias){
  var g=norm(guess), a=norm(alias);
  if(!g||!a)return false;
  if(g===a)return true;
  if(Math.min(g.length,a.length)>=3&&(a.indexOf(g)>=0||g.indexOf(a)>=0))return true;
  var gs=g.split(" ").map(stem), as=a.split(" ").map(stem);
  return gs.some(function(x){return x.length>=3&&as.indexOf(x)>=0;});
}
function guessSurvey(text){
  var ev=G.event;
  if(ev.over)return;
  var who=G.players[ev.guesser], hit=-1;
  ev.justOpen=-1;ev.justStrike=false;
  if(norm(text))ev.answers.forEach(function(a,i){if(hit<0&&!a.open&&a.alt.some(function(x){return matches(text,x);}))hit=i;});
  if(hit>=0){var h=ev.answers[hit];h.open=true;h.by=who;give(who,h.pts);ev.justOpen=hit;ev.msg="“"+h.a+"” is on the board for "+h.pts+" points!";sfx.ding();if(hit===0)cheer("small");}
  else{ev.strikes++;ev.justStrike=true;ev.msg=(norm(text)?"“"+text.trim()+"” is not on the board.":"Passed.")+" Strike "+ev.strikes+".";sfx.strike();}
  if(ev.strikes>=3||ev.answers.every(function(a){return a.open;}))ev.over=true;
  else ev.guesser=(ev.guesser+1)%G.players.length;
  renderStage();
  if(ev.justStrike)shake(document.querySelector(".stage"));
}

/* ---------- pictures ---------- */
var revealTimer=0;
var ARTS=BLUR.kid.concat(BLUR.big).filter(function(x){return IMG[x[0]];});
var KARTS=BLUR.kid.filter(function(x){return IMG[x[0]];});
function newPicture(){
  var t=tier(cur().age), kid=t==="kid";
  var kinds=kid?["shadow","memory","count","odd"]:t==="tween"?["shadow","memory","count","odd","emoji","flag"]:["memory","odd","emoji","flag","state","state","count"];
  var k=fresh("pickind-"+t,kinds.filter(function(x,i){return kinds.indexOf(x)===i;}),function(x){return x;}), arts=kid?KARTS:ARTS;
  if(k==="shadow"){
    var it=fresh("shadow-"+(kid?"k":"b"),arts,function(x){return x[1];});
    var wrong=shuffle(arts.filter(function(x){return x[1]!==it[1];})).slice(0,kid?2:3).map(function(x){return x[1];});
    return {type:"picture",kind:"shadow",em:it[0],answer:it[1],choices:shuffle(wrong.concat([it[1]])),phase:"guess",pts:200,picked:null};
  }
  if(k==="memory"){
    var n=kid?4:6, set=shuffle(arts).slice(0,n+1), items=set.slice(0,n), odd=set[n];
    return {type:"picture",kind:"memory",items:items,answer:odd[0],choices:shuffle(shuffle(items).slice(0,kid?2:3).map(function(x){return x[0];}).concat([odd[0]])),phase:"ready",pts:200,picked:null,secs:kid?7:6};
  }
  if(k==="count"){
    var pics=shuffle(arts).slice(0,kid?2:3), spots=[], counts=pics.map(function(){return ri(kid?2:3,kid?5:8);});
    pics.forEach(function(pc,i){for(var j=0;j<counts[i];j++)spots.push({em:pc[0],x:ri(2,88),y:ri(2,72),r:ri(-20,20)});});
    var n0=counts[0], op=[n0], g=0;
    while(op.length<3&&g++<40){var w=n0+rnd([-2,-1,1,2]);if(w>0&&op.indexOf(w)<0)op.push(w);}
    return {type:"picture",kind:"count",target:pics[0],answer:String(n0),spots:shuffle(spots),choices:op.sort(function(a,b){return a-b;}).map(String),hide:!kid,phase:kid?"ask":"ready",pts:200,picked:null,secs:6};
  }
  if(k==="odd"){
    var pr=rnd(LOOKALIKE), flip=Math.random()<.5, size=kid?3:t==="tween"?4:5;
    return {type:"picture",kind:"odd",a:pr[flip?1:0],b:pr[flip?0:1],size:size,idx:Math.floor(Math.random()*size*size),phase:"ready",pts:300,secs:15};
  }
  if(k==="state"){
    var names=Object.keys(STATES), st=fresh("state",names,function(x){return x;});
    var wr=shuffle(names.filter(function(x){return x!==st;})).slice(0,3);
    return {type:"picture",kind:"state",answer:st,choices:shuffle(wr.concat([st])),phase:"guess",pts:200,picked:null};
  }
  if(k==="emoji"){
    var z=fresh("puz",PUZZLES,function(x){return x[1];});
    return {type:"picture",kind:"emoji",em:z[0],answer:z[1],hint:z[2],phase:"guess",pts:200};
  }
  var f=fresh("flag",FLAGS,function(x){return x[0];});
  var wrongF=shuffle(FLAGS.filter(function(x){return x[0]!==f[0];})).slice(0,3).map(function(x){return x[0];});
  return {type:"picture",kind:"flag",spec:f[1],answer:f[0],choices:shuffle(wrongF.concat([f[0]])),phase:"guess",pts:200,picked:null};
}
function judgePicture(right){
  var ev=G.event;ev.phase="done";ev.right=right;clearInterval(gameTimer);
  if(right){give(cur(),ev.pts);sfx.good();flash("rgba(59,224,143,.9)");cheer(ev.pts>=250?"big":"medium");}
  else{sfx.bad();flash("rgba(240,96,122,.85)");}
  ev.quip=rnd(right?QUIP.good:QUIP.bad);
  renderStage();
  if(!right)shake(document.querySelector(".stage"));
}
function flagSvg(s){
  var NS="http://www.w3.org/2000/svg", W=300, H=200;
  var svg=document.createElementNS(NS,"svg");svg.setAttribute("viewBox","0 0 "+W+" "+H);svg.setAttribute("role","img");svg.setAttribute("aria-label","A flag");
  function rect(x,y,w,h,fill){var r=document.createElementNS(NS,"rect");r.setAttribute("x",x);r.setAttribute("y",y);r.setAttribute("width",w);r.setAttribute("height",h);r.setAttribute("fill",fill);svg.appendChild(r);}
  if(s.k==="v"||s.k==="h"){
    var w=s.w||s.c.map(function(){return 1;}), tot=w.reduce(function(a,b){return a+b;},0), at=0;
    s.c.forEach(function(col,i){
      var size=(s.k==="v"?W:H)*w[i]/tot;
      if(s.k==="v")rect(at,0,size+.5,H,col);else rect(0,at,W,size+.5,col);
      at+=size;
    });
  }else if(s.k==="dot"){
    rect(0,0,W,H,s.bg);
    var c=document.createElementNS(NS,"circle");c.setAttribute("cx",W*s.x);c.setAttribute("cy",H/2);c.setAttribute("r",H*.3);c.setAttribute("fill",s.c);svg.appendChild(c);
  }else{
    rect(0,0,W,H,s.bg);rect(84,0,36,H,s.c);rect(0,82,W,36,s.c);
  }
  return svg;
}
/* ================= screens ================= */
function logo(){
  return el("div",null,[el("p",{class:"eyebrow",text:"The family quiz show"}),el("h1",{class:"logo goldtext",text:"Brain Trail"})]);
}
function renderSetup(){
  var root=el("div",{class:"setup"});
  root.appendChild(logo());
  root.appendChild(el("p",{class:"tag",text:"Type a name, pick an age, and tap the chip to choose a color and a character."}));
  var list=el("div",{class:"plist"});
  setup.players.forEach(function(p,i){
    var input=el("input",{class:"name",type:"text",maxlength:"12",value:p.name||"",placeholder:"Player "+(i+1),"aria-label":"Name of player "+(i+1),autocomplete:"off"});
    input.addEventListener("input",function(){p.name=input.value;save("bt-setup",setup);});
    var sel=el("select",{"aria-label":"Age of player "+(i+1)},BANDS.map(function(b){var o=el("option",{value:b.id,text:"Age: "+b.l});if(b.id===p.band)o.selected=true;return o;}));
    sel.addEventListener("change",function(){p.band=sel.value;save("bt-setup",setup);});
    var tk=tok({ch:p.ch,col:p.col});
    list.appendChild(el("div",{class:"prow",style:"--pc:"+p.col},[
      el("button",{type:"button","aria-label":"Change character for player "+(i+1),on:{click:function(){ui.picker=ui.picker===i?-1:i;sfx.tap();render();}}},[tk]),
      input,sel,
      setup.players.length>1?el("button",{class:"rm",type:"button","aria-label":"Remove player "+(i+1),text:"✕",on:{click:function(){setup.players.splice(i,1);ui.picker=-1;render();}}}):null
    ]));
    if(ui.picker===i){
      var grid=el("div",{class:"picker"});
      var mk=function(c){
        var taken=setup.players.some(function(o,j){return j!==i&&o.ch===c;});
        var b=el("button",{type:"button",class:p.ch===c?"sel":"","aria-label":"Pick "+(IC[c]?c.slice(2):"character"),on:{click:function(){p.ch=c;sfx.coin();save("bt-setup",setup);render();}}},[IC[c]?icon(c):pic(c)]);
        if(taken)b.disabled=true;
        return b;
      };
      grid.appendChild(el("h4",{text:"Color"}));
      grid.appendChild(el("div",{class:"row"},COLORS.map(function(c){return el("button",{type:"button",class:"sw"+(p.col===c?" sel":""),style:"--sw:"+c,"aria-label":"Color "+c,on:{click:function(){p.col=c;sfx.tap();save("bt-setup",setup);render();}}});})));
      grid.appendChild(el("h4",{text:"Emblems"}));
      grid.appendChild(el("div",{class:"row"},CHARS.map(mk)));
      grid.appendChild(el("h4",{text:"Characters"}));
      grid.appendChild(el("div",{class:"row"},ANIMALS.map(mk)));
      grid.appendChild(el("div",{style:"text-align:right;margin-top:.5em"},[el("button",{class:"btn ghost",type:"button",text:"Done",on:{click:function(){ui.picker=-1;render();}}})]));
      list.appendChild(grid);
    }
  });
  root.appendChild(list);
  var add=el("button",{class:"btn onbg",type:"button",text:"+ Add a player",style:"margin-top:.7em",on:{click:function(){
    var free=CHARS.filter(function(c){return !setup.players.some(function(o){return o.ch===c;});});
    setup.players.push({ch:free[0]||CHARS[0],band:"k5",name:"",col:COLORS[setup.players.length%COLORS.length]});ui.picker=setup.players.length-1;render();
  }}});
  if(setup.players.length>=8)add.disabled=true;
  root.appendChild(add);

  var seg=el("div",{class:"seg"});
  [[5,"Quick: 5 rounds"],[8,"Classic: 8 rounds"],[12,"Marathon: 12 rounds"]].forEach(function(o){
    seg.appendChild(el("button",{type:"button",class:setup.rounds===o[0]?"on":"",text:o[1],"aria-pressed":setup.rounds===o[0]?"true":"false",on:{click:function(){setup.rounds=o[0];sfx.tap();render();}}}));
  });
  root.appendChild(el("div",{class:"srow"},[el("b",{text:"Game length"}),seg]));
  var fseg=el("div",{class:"seg"});
  [[true,"On"],[false,"Off"]].forEach(function(o){
    var on=(setup.final!==false)===o[0];
    fseg.appendChild(el("button",{type:"button",class:on?"on":"",text:o[1],"aria-pressed":on?"true":"false",on:{click:function(){setup.final=o[0];sfx.tap();render();}}}));
  });
  root.appendChild(el("div",{class:"srow"},[el("b",{text:"Final wager round"}),fseg]));
  if(typeof setup.prizes!=="number")setup.prizes=2;
  var pseg=el("div",{class:"seg"});
  [[0,"Off"],[1,"1 pick"],[2,"2 picks"],[3,"3 picks"]].forEach(function(o){
    var on=setup.prizes===o[0];
    pseg.appendChild(el("button",{type:"button",class:on?"on":"",text:o[1],"aria-pressed":on?"true":"false",on:{click:function(){setup.prizes=o[0];sfx.tap();render();}}}));
  });
  root.appendChild(el("div",{class:"srow"},[el("b",{text:"Prize bag on the wheel"}),pseg]));

  root.appendChild(el("div",{class:"go"},[el("button",{class:"btn big",type:"button",on:{click:startGame}},[document.createTextNode("Start the show")])]));

  var how=el("details",{class:"how"});
  how.appendChild(el("summary",{text:"How it works"}));
  var ul=el("ul");
  ["Roll, then choose which way to move around the board.",
   "Colored spaces are trivia in 12 categories. Pick 100, 200 or 300 points. Questions fit each player’s age. Three right in a row earns a 100-point hot streak bonus.",
   "Gold-rimmed spaces are the games: prize wheel, Plinko, word puzzle, copy cat, stop the clock, closest guess, would you rather, speed rounds, high or low, who knows who, most likely to, act it out, challenges, duels, truth or dare, survey, picture rounds, a no-brainer, a big bet and mystery.",
   "After the last round comes the final wager: everyone bets points on one last question, lowest score first.",
   "Most points at the end wins."].forEach(function(t){ul.appendChild(el("li",{text:t}));});
  how.appendChild(ul);
  root.appendChild(how);
  root.appendChild(el("p",{class:"credit",text:"3D emoji art: Microsoft Fluent Emoji, MIT License."}));
  app.appendChild(root);
}

function coords(i,cols,rows){
  if(i<cols)return [i+1,1];
  if(i<cols+rows-2)return [cols,i-cols+2];
  if(i<2*cols+rows-2)return [cols-(i-(cols+rows-2)),rows];
  return [1,rows-(i-(2*cols+rows-2))-1];
}
function spaceInfo(sp){return sp.t==="cat"?CATS[sp.c]:TYPES[sp.t];}
var PIPS={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
function dieEl(value){
  var d=el("div",{class:"die"});
  for(var f=1;f<=6;f++){
    var face=el("div",{class:"face f"+f});
    for(var k=0;k<9;k++)face.appendChild(el("i",{class:PIPS[f].indexOf(k)>=0?"":"off"}));
    d.appendChild(face);
  }
  if(value&&!ui.rolling){var r=FACE[value];d.style.transform="rotateX("+(r[0]-14)+"deg) rotateY("+(r[1]+16)+"deg)";}
  return el("div",{class:"diebox"},[d]);
}

function renderBoard(){
  var wide=window.innerWidth>=window.innerHeight, cols=wide?12:8, rows=wide?8:12;
  var board=el("div",{class:"board"+(G.step==="choose"?" choosing":""),style:"grid-template-columns:repeat("+cols+",1fr);grid-template-rows:repeat("+rows+",1fr)"});
  var P=cur();
  BOARD.forEach(function(sp,i){
    var info=spaceInfo(sp), xy=coords(i,cols,rows), here=G.players.filter(function(p){return p.pos===i;});
    var isOpt=G.step==="choose"&&G.opts.indexOf(i)>=0;
    var cell=el(isOpt?"button":"div",{class:"cell"+(sp.t==="cat"?"":" sp")+(here.length?" has":"")+(isOpt?" opt":""),type:isOpt?"button":null,
      style:"--i:"+i+";"+(info.c?"--c:"+info.c+";":"")+"grid-column:"+xy[0]+";grid-row:"+xy[1],"aria-label":isOpt?"Move to "+info.n:null},[
      el("span",{class:"ic"},[pic(info.e)]),el("span",{class:"nm",text:info.n}),
      isOpt?el("span",{class:"badge",text:"AB".charAt(G.opts.indexOf(i))}):null
    ]);
    if(here.length){
      var t=el("span",{class:"toks"});
      here.forEach(function(p){t.appendChild(tok(p,p===P?"me":""));});
      cell.appendChild(t);
    }
    if(isOpt)cell.addEventListener("click",function(){moveTo(i);});
    board.appendChild(cell);
  });

  var best=Math.max.apply(null,G.players.map(function(p){return p.score;}));
  var left=el("div",{class:"left"});
  left.appendChild(el("div",{class:"top"},[el("h2",{class:"goldtext",text:"Brain Trail"}),el("span",{class:"rd",text:G.final?"Final wager":"Round "+G.round+" of "+G.rounds}),
    (function(){var d=el("span",{class:"pips","aria-hidden":"true"});for(var r=1;r<=G.rounds;r++)d.appendChild(el("i",{class:r<G.round||G.final?"on":r===G.round?"on now":""}));return d;})()]));
  var sb=el("div",{class:"sb"});
  G.players.forEach(function(p,i){
    var changing=(!G.event||G.final)&&p.shown!==p.score, diff=p.score-p.shown;
    sb.appendChild(el("div",{class:"sbrow"+(p===P?" cur":"")+(changing?" bump":""),style:"--pc:"+p.col,"data-row":String(i)},[
      el("span",{class:"bar",style:"width:"+(6+94*p.shown/Math.max(300,best)).toFixed(1)+"%"}),
      tok(p),el("span",{class:"ag",text:nm(p)}),
      p.score>0&&p.score===best?pic("👑","lead"):null,
      p.streak>=2?el("span",{class:"chip"},[pic("🔥"),document.createTextNode(p.streak+" in a row")]):null,
      p.dbl?el("span",{class:"chip",text:"2x next"}):null,
      el("span",{class:"sc","data-sc":String(i),text:String(p.shown)}),
      changing?el("span",{class:"delta"+(diff<0?" neg":""),text:(diff>0?"+":"−")+Math.abs(diff)}):null
    ]));
  });
  left.appendChild(sb);
  left.appendChild(el("div",{class:"tools"},[
    el("button",{type:"button",text:opts.sound?"Sound: on":"Sound: off",on:{click:function(){opts.sound=!opts.sound;save("bt-opts",opts);render();}}}),
    el("button",{type:"button",text:opts.read?"Read aloud: on":"Read aloud: off",on:{click:function(){opts.read=!opts.read;if(!opts.read)hush();save("bt-opts",opts);render();}}}),
    window.speechSynthesis?el("button",{type:"button",text:"Change voice",on:{click:nextVoice}}):null,
    el("button",{type:"button",text:"End game now",on:{click:function(){G.phase="over";G.event=null;render();}}}),
    el("span",{"data-status":"1",style:"font-family:var(--display);text-transform:uppercase;letter-spacing:.12em;font-size:.72em;font-weight:600;color:var(--on-bg-soft);padding:.3em 0",text:statusText()})
  ]));

  var right=el("div",{class:"right turn"});
  right.appendChild(el("div",{class:"bigtok",style:"--pc:"+P.col},[tok(P)]));
  if(G.step==="roll"&&!ui.rolling){
    right.appendChild(el("div",{class:"hostline"},[el("span",{class:"who",text:nm(P)}),el("span",{class:"bubble",text:ui.line})]));
    right.appendChild(el("button",{class:"btn big rollbtn",type:"button",on:{click:doRoll}},[pic("🎲"),document.createTextNode("Roll")]));
  }else if(G.final){
    right.appendChild(el("div",{style:"font-size:4em;line-height:1"},[pic("🏆")]));
    right.appendChild(el("p",{class:"who",text:"Final wager"}));
  }else{
    right.appendChild(dieEl(G.roll));
    if(G.step==="choose"){
      right.appendChild(el("p",{class:"hint",text:nm(P)+" rolled "+G.roll+". Pick A or B."}));
      var ch=el("div",{class:"choices"});
      G.opts.forEach(function(idx,k){
        var inf=spaceInfo(BOARD[idx]);
        ch.appendChild(el("button",{class:"choice"+(BOARD[idx].t==="cat"?"":" sp"),type:"button",style:inf.c?"--c:"+inf.c:null,on:{click:function(){moveTo(idx);}}},[el("span",{class:"badge",text:"AB".charAt(k)}),pic(inf.e),el("span",{text:inf.n})]));
      });
      right.appendChild(ch);
    }else right.appendChild(el("p",{class:"hint",text:ui.rolling?"Rolling…":""}));
  }
  board.appendChild(el("div",{class:"hub"+(wide?"":" col"),style:"grid-column:2 / "+cols+";grid-row:2 / "+rows},[left,right]));
  app.appendChild(board);
  if(!G.event||G.final)tweenScores();
}
/* scores roll up to their new value once the card closes */
var tweening=false;
function tweenScores(){
  if(tweening)return;
  tweening=true;
  var n=0;
  (function step(){
    var busy=false;
    if(G.phase==="play"&&(!G.event||G.final))G.players.forEach(function(p,i){
      if(p.shown===p.score)return;
      busy=true;
      var d=p.score-p.shown, s=Math.max(1,Math.ceil(Math.abs(d)/9));
      p.shown+=d>0?Math.min(s,d):-Math.min(s,-d);
      var e=document.querySelector('[data-sc="'+i+'"]');if(e)e.textContent=String(p.shown);
    });
    if(busy){if(n++%3===0)sfx.tick(true);setTimeout(step,45);}
    else tweening=false;
  })();
}

/* ---------- stage ---------- */
var stageHost=null;
function renderStage(){
  if(stageHost){stageHost.remove();stageHost=null;}
  var ev=G.event;
  if(!ev||G.phase!=="play")return;
  var P=cur(), sp=BOARD[P.pos], info=spaceInfo(sp), kid=tier(P.age)==="kid", special=sp.t!=="cat";
  if(ev.type==="trivia"&&ev.cat&&ev.mode==="normal"){info=CATS[ev.cat];special=false;}
  if(G.final){info={n:"Final wager",e:"🏆"};special=true;}
  if(ev.type!=="trivia"&&TYPES[ev.type]){info=TYPES[ev.type];special=true;}
  var body=el("div",{class:"sbody"+(kid?" kid":"")});
  var head=el("div",{class:"shead"+(special?" sp":""),style:info.c?"--c:"+info.c:null},[pic(info.e),el("span",{text:info.n}),el("span",{class:"sp1"}),el("span",{class:"pname",text:nm(P)}),tok(P)]);
  var lastFinal=G.final&&G.final.i>=G.final.order.length-1;
  var next=function(label){return el("div",{class:"foot"},[el("button",{class:"btn",type:"button",text:label||(lastFinal?"See the winner":"Next player"),on:{click:endTurn}})]);};

  if(ev.type==="trivia")stageTrivia(ev,P,body,head,next,kid);
  else if(ev.type==="bonus"){
    body.appendChild(el("div",{class:"cardface"},[pic(ev.card.e),el("h3",{text:ev.card.n}),el("p",{text:ev.text})]));
    if(ev.card.victim)body.appendChild(el("p",{style:"text-align:center;font-size:2em;margin-top:.2em"},[tok(ev.card.victim)]));
    body.appendChild(next(ev.card.id==="again"?"Roll again":null));
  }
  else if(ev.type==="start"){
    body.appendChild(el("div",{class:"cardface"},[pic("🏁"),el("h3",{text:"Back at the start"}),el("p",{text:"Take 100 points for the lap."})]));
    body.appendChild(next());
  }
  else if(ev.type==="plinko")stagePlinko(ev,P,body,next);
  else if(ev.type==="wheel")stageWheel(ev,P,body,next);
  else if(ev.type==="challenge")stageChallenge(ev,P,body,next);
  else if(ev.type==="duel")stageDuel(ev,P,body,next);
  else if(ev.type==="act")stageAct(ev,P,body,next);
  else if(ev.type==="speed")stageSpeed(ev,P,body,next);
  else if(ev.type==="know")stageKnow(ev,P,body,next);
  else if(ev.type==="vote")stageVote(ev,P,body,next);
  else if(ev.type==="hilo")stageHilo(ev,P,body,next);
  else if(ev.type==="wordp")stageWordp(ev,P,body,next);
  else if(ev.type==="simon")stageSimon(ev,P,body,next);
  else if(ev.type==="stopc")stageStopc(ev,P,body,next);
  else if(ev.type==="wyr")stageWyr(ev,P,body,next);
  else if(ev.type==="closest")stageClosest(ev,P,body,next);
  else if(ev.type==="mystery"){
    body.appendChild(el("div",{class:"cardface"},[pic("question"),el("h3",{text:"Mystery space"}),el("p",{text:"It could be anything."})]));
    body.appendChild(el("div",{class:"foot",style:"justify-content:center"},[el("button",{class:"btn big",type:"button",text:"Reveal",on:{click:function(){G.event=makeEvent(ev.next);sfx.sting();flash("rgba(246,222,156,.8)");renderStage();}}})]));
  }
  else if(ev.type==="finalintro"){
    body.appendChild(el("div",{class:"cardface"},[pic("🏆"),el("h3",{text:"Final wager!"}),el("p",{text:"One last question each. Bet your points: right and you win your bet, wrong and you lose it. Lowest score goes first."})]));
    body.appendChild(el("p",{class:"kicker",style:"text-align:center;margin-top:.6em",text:"Anyone can still win this."}));
    body.appendChild(next("Let’s go"));
  }
  else if(ev.type==="tod")stageTod(ev,P,body,next,kid);
  else if(ev.type==="survey")stageSurvey(ev,body,next);
  else if(ev.type==="picture")stagePicture(ev,P,body,head,next);

  var first=!ev.shown;ev.shown=true;
  var wash=special?"#C9A44C":info.c;
  stageHost=el("div",{class:"veil",style:"--c:"+wash},[el("div",{class:"stage"+(first?" in":""),style:"--c:"+wash,role:"dialog","aria-label":info.n},[head,body])]);
  document.body.appendChild(stageHost);
  var sp=ev.phase==="show"&&(ev.type==="challenge"||ev.type==="know"||ev.type==="duel")?ev.text
    :ev.type==="vote"&&ev.phase==="show"?"Who is most likely to "+ev.text+"?"
    :ev.type==="wyr"&&ev.phase==="predict"?"Would you rather "+ev.a+", or "+ev.b+"?"
    :ev.type==="closest"&&ev.phase==="ask"?ev.q
    :ev.type==="survey"&&!ev.msg?ev.q:null;
  if(sp)speakOnce(ev,sp);
  var f=stageHost.querySelector("[data-focus]");
  if(f)f.focus();
}
var LCOL=["#FFC83D","#4DABF7","#FF8AC2","#51CF66"];
function stageTrivia(ev,P,body,head,next,kid){
  if(ev.phase==="cat"){
    body.appendChild(el("p",{class:"kicker",text:"Your pick. Choose any category."}));
    var g=el("div",{class:"grid4"});
    CAT_IDS.forEach(function(c,i){
      g.appendChild(el("button",{class:"pick",type:"button",style:"--i:"+i,on:{click:function(){ev.cat=c;ev.phase="pick";ev.shown=false;sfx.tap();renderStage();}}},[pic(CATS[c].e),el("span",{text:CATS[c].n})]));
    });
    body.appendChild(g);return;
  }
  if(ev.phase==="intro"){
    body.appendChild(el("div",{class:"cardface"},[pic("🧠"),el("h3",{text:"You should know this one"}),el("p",{text:"An easy question. Get it right for 50 points. Miss it and lose 100."})]));
    body.appendChild(el("div",{class:"foot"},[el("button",{class:"btn",type:"button",text:"Bring it on",on:{click:function(){ev.shown=false;askTrivia(ev,"easy",50);}}})]));
    return;
  }
  if(ev.phase==="pick"){
    var g2=el("div",{class:"grid3"});
    if(ev.mode==="final"){
      body.appendChild(el("p",{class:"kicker",text:"Your category is "+CATS[ev.cat].n+". You have "+P.score+" points. How much do you bet?"}));
      var cap=Math.max(100,P.score), half=Math.max(50,Math.round(cap/2/50)*50), bets=[];
      [Math.min(100,cap),half,cap].forEach(function(b){if(bets.indexOf(b)<0)bets.push(b);});
      bets.sort(function(a,b){return a-b;}).forEach(function(w,i){
        g2.appendChild(el("button",{class:"pick",type:"button",style:"--i:"+i,on:{click:function(){ev.shown=false;askTrivia(ev,"medium",w);}}},[el("b",{text:String(w)}),el("span",{text:w===cap&&P.score>0&&bets.length>1?"All in":i===0?"Play it safe":"Half"})]));
      });
    }else if(ev.mode==="bet"){
      body.appendChild(el("p",{class:"kicker",text:"Big bet on "+CATS[ev.cat].n+". Right, you win your bet. Wrong, you lose it. You have "+P.score+" points."}));
      [100,200,300].forEach(function(w,i){
        var b=el("button",{class:"pick",type:"button",style:"--i:"+i,on:{click:function(){ev.shown=false;askTrivia(ev,"medium",w);}}},[el("b",{text:String(w)}),el("span",{text:"Bet "+w})]);
        if(w>Math.max(100,P.score))b.disabled=true;
        g2.appendChild(b);
      });
    }else{
      body.appendChild(el("p",{class:"kicker",text:P.dbl?"Double up is on! Pick your points.":"How many points do you want to play for?"}));
      ["easy","medium","hard"].forEach(function(d,i){
        g2.appendChild(el("button",{class:"pick",type:"button",style:"--i:"+i,on:{click:function(){ev.shown=false;askTrivia(ev,d,WORTH[d]);}}},[el("b",{text:String(WORTH[d]*(P.dbl?2:1))}),el("span",{text:LABEL[d]})]));
      });
    }
    body.appendChild(g2);return;
  }
  head.appendChild(el("span",{class:"worth",text:(ev.mode==="nobrainer"?"+50 / −100":ev.mode==="bet"||ev.mode==="final"?"Bet "+ev.worth:ev.worth+" points")}));
  if(!ev.q){
    var t=pk(P.age), w=el("div",{class:"wait"});
    if(ev.failed){
      w.appendChild(el("p",{class:"qtext",text:"No question came through."}));
      w.appendChild(el("p",{class:"kicker",text:"Take 50 points for the trouble and keep the game moving."}));
      body.appendChild(w);
      body.appendChild(el("div",{class:"foot"},[el("button",{class:"btn",type:"button",text:"Take 50 and go on",on:{click:function(){give(P,50);endTurn();}}})]));
    }else{
      w.appendChild(el("div",{class:"dots"},[el("i"),el("i"),el("i")]));
      w.appendChild(el("p",{class:"qtext",text:"Writing a fresh question…"}));
      w.appendChild(el("p",{class:"kicker",text:"This can take up to a minute."}));
      body.appendChild(w);
      if(!fetching[t])setTimeout(function(){wakeTrivia(t,true);},0);
    }
    return;
  }
  var q=ev.q, done=ev.phase==="result", locked=ev.locked!==null;
  body.appendChild(el("div",{class:"qrow"},[
    q.e&&kid?el("span",{class:"art"},[pic(q.e)]):null,
    el("p",{class:"qtext",text:q.q}),
    window.speechSynthesis?el("button",{class:"iconbtn",type:"button","aria-label":"Read the question aloud",on:{click:function(){readQuestion(ev);}}},[icon("speaker")]):null
  ]));
  var g3=el("div",{class:"grid2"});
  q.choices.forEach(function(c,i){
    var cls="opt";
    if(done)cls+=c===q.answer?" right":c===ev.picked?" wrong":" dim";
    else if(locked)cls+=c===ev.locked?" lock":" dim";
    var b=el("button",{class:cls,type:"button",style:"--i:"+i+";--lc:"+LCOL[i%4],on:{click:function(){answerTrivia(c);}}},[el("span",{class:"ltr",text:"ABCDEF".charAt(i)}),el("span",{text:c})]);
    if(done||locked)b.disabled=true;
    g3.appendChild(b);
  });
  body.appendChild(g3);
  if(locked&&!done)body.appendChild(ban("note","wow","Locked in…").box);
  if(done){
    var msg=ev.right?"Correct! +"+ev.delta+" points":(ev.delta<0?"Ouch. It’s "+q.answer+". "+ev.delta+" points.":"Not this time. It’s "+q.answer+".");
    var bn=ban(ev.right?"good":"bad",ev.right?"happy":"sad",msg,ev.quip);
    if(ev.hot)bn.text.appendChild(el("p",{class:"big",text:"Three in a row! +100 hot streak bonus"}));
    if(q.fact)bn.text.appendChild(el("p",{class:"fact",text:q.fact}));
    body.appendChild(bn.box);
    body.appendChild(next());
  }else if(!locked&&opts.read&&!ev.spoken){ev.spoken=true;setTimeout(function(){if(G.event===ev)readQuestion(ev);},500);}
}

function stageTod(ev,P,body,next,kid){
  if(ev.phase==="pick"){
    body.appendChild(el("p",{class:"kicker",text:"Truth or dare? Finish it and score."}));
    var g=el("div",{class:"grid2"});
    [["truth","🗣️","Truth",100],["dare","🔥","Dare",200]].forEach(function(o,i){
      g.appendChild(el("button",{class:"pick",type:"button",style:"--i:"+i,on:{click:function(){
        var set=(o[0]==="truth"?TRUTHS:DARES)[kid?"kid":"big"];
        ev.kind=o[0];ev.pts=o[3];var pt=partyTake(o[0]+(kid?"Kid":"Big"));ev.text=pt?pt.t:fresh(o[0]+(kid?"-kid":"-big"),set,function(x){return x;});ev.phase="show";ev.shown=false;sfx.card();renderStage();
        say(ev.text);
      }}},[pic(o[1]),el("span",{text:o[2]}),el("b",{text:String(o[3])})]));
    });
    body.appendChild(g);return;
  }
  body.appendChild(el("p",{class:"kicker",text:ev.kind==="truth"?"Truth":"Dare"}));
  body.appendChild(el("p",{class:"prompt",text:ev.text}));
  if(ev.phase==="show"){
    body.appendChild(el("div",{class:"foot"},[
      el("button",{class:"btn ghost",type:"button",text:"Passed on it",on:{click:function(){ev.phase="done";ev.did=false;sfx.bad();renderStage();}}}),
      el("button",{class:"btn",type:"button",text:"Did it! +"+ev.pts,on:{click:function(){ev.phase="done";ev.did=true;give(P,ev.pts);sfx.good();sfx.applause(1.5);cheer("small");renderStage();}}})
    ]));
  }else{
    body.appendChild(ban(ev.did?"good":"note",ev.did?"happy":"idle",ev.did?"Nicely done. +"+ev.pts+" points":"No points this time.",ev.did?"Bravo!":"Maybe next time.").box);
    body.appendChild(next());
  }
}

function stageSurvey(ev,body,next){
  body.appendChild(el("p",{class:"kicker",text:"Everybody plays. Take turns guessing the most popular answers. Three strikes ends the round."}));
  body.appendChild(el("p",{class:"qtext",text:ev.q}));
  var tiles=el("div",{class:"tiles"});
  ev.answers.forEach(function(a,i){
    var show=a.open||ev.over;
    tiles.appendChild(el("div",{class:"tile"+(a.open?" open":"")+(ev.over&&!a.open?" late":"")+(ev.justOpen===i?" flip":"")},[
      el("span",{class:"n",text:String(i+1)}),el("span",{class:"a",text:show?a.a:""}),
      a.by?tok(a.by):null,el("span",{class:"pts",text:show?String(a.pts):""})
    ]));
  });
  body.appendChild(tiles);
  var st=el("div",{class:"strikes","aria-label":ev.strikes+" strikes"});
  for(var s=0;s<ev.strikes;s++)st.appendChild(el("span",{class:ev.justStrike&&s===ev.strikes-1?"new":"",text:"✕"}));
  body.appendChild(st);
  if(ev.msg)body.appendChild(ban("note",ev.justStrike?"sad":ev.justOpen>=0?"happy":"idle",ev.msg).box);
  if(ev.over){body.appendChild(next());return;}
  var who=G.players[ev.guesser];
  var input=el("input",{type:"text",placeholder:"Type the guess","aria-label":"Guess","data-focus":true,autocomplete:"off"});
  function go(){guessSurvey(input.value);}
  input.addEventListener("keydown",function(e){if(e.key==="Enter")go();});
  body.appendChild(el("div",{class:"guess",style:"margin-top:.6em"},[
    el("span",{style:"font-size:1.3em"},[tok(who)]),el("b",{text:nm(who)+" guesses:"}),input,
    el("button",{class:"btn",type:"button",text:"Guess",on:{click:go}}),
    el("button",{class:"btn ghost",type:"button",text:"Pass",on:{click:function(){guessSurvey("");}}})
  ]));
}

function stagePicture(ev,P,body,head,next){
  var done=ev.phase==="done", kid=tier(P.age)==="kid";
  head.appendChild(el("span",{class:"worth",text:(ev.kind==="odd"&&!done?"Up to 300":ev.pts)+" points"}));
  function bars(){
    var g=el("div",{class:"grid2"});
    ev.choices.forEach(function(c,i){
      var cls="opt";
      if(done)cls+=c===ev.answer?" right":c===ev.picked?" wrong":" dim";
      var b=el("button",{class:cls,type:"button",style:"--i:"+i,on:{click:function(){if(ev.phase==="done")return;ev.picked=c;judgePicture(c===ev.answer);}}},[el("span",{class:"ltr",text:"ABCD".charAt(i)}),el("span",{text:c})]);
      if(done)b.disabled=true;
      g.appendChild(b);
    });
    body.appendChild(g);
  }
  function picks(asPics){
    var g=el("div",{class:ev.choices.length===4?"grid4":"grid3"});
    ev.choices.forEach(function(c,i){
      var cls="pick"+(asPics?" imgpick":"");
      if(done)cls+=c===ev.answer?" right":c===ev.picked?" wrong":"";
      var b=el("button",{class:cls,type:"button",style:"--i:"+i,on:{click:function(){if(ev.phase==="done")return;ev.picked=c;judgePicture(c===ev.answer);}}},[asPics?pic(c):el("b",{text:c})]);
      if(done)b.disabled=true;
      g.appendChild(b);
    });
    body.appendChild(g);
  }
  function title(t){body.appendChild(el("p",{class:"qtext",style:"margin-bottom:.5em",text:t}));}

  if(ev.kind==="flag"){title("Which country flies this flag?");body.appendChild(el("div",{class:"picbox"},[flagSvg(ev.spec)]));bars();}
  else if(ev.kind==="state"){
    title("Which state is this?");
    var box=el("div",{class:"picbox statebox"});
    box.innerHTML='<svg viewBox="-3 -3 106 106" role="img" aria-label="Outline of a U.S. state"><defs><linearGradient id="stg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6DE9C"/><stop offset="1" stop-color="#B08A2E"/></linearGradient></defs><path d="'+STATES[ev.answer]+'"/></svg>';
    body.appendChild(box);bars();
  }
  else if(ev.kind==="shadow"){
    title(done?"It was the "+ev.answer.toLowerCase()+".":"Whose shadow is this?");
    body.appendChild(el("div",{class:"picbox shadow"+(done?" lit":"")},[el("img",{src:IMG[ev.em],alt:""})]));
    bars();
  }
  else if(ev.kind==="emoji"){
    title("What do these pictures spell out? It’s "+ev.hint+".");
    body.appendChild(el("div",{class:"picbox"},[el("div",{class:"puz",text:ev.em})]));
    if(ev.phase==="guess")body.appendChild(el("div",{class:"foot"},[el("button",{class:"btn",type:"button",text:"Show the answer",on:{click:function(){ev.phase="judge";sfx.sting();renderStage();}}})]));
    if(ev.phase==="judge"){
      body.appendChild(ban("note","wow","Answer: "+ev.answer).box);
      body.appendChild(el("div",{class:"foot"},[
        el("button",{class:"btn ghost",type:"button",text:"Missed it",on:{click:function(){judgePicture(false);}}}),
        el("button",{class:"btn",type:"button",text:"Got it! +"+ev.pts,on:{click:function(){judgePicture(true);}}})
      ]));
    }
  }
  else if(ev.kind==="memory"){
    if(ev.phase==="ready"){
      body.appendChild(el("div",{class:"cardface"},[pic("🖼️"),el("h3",{text:"Memory flash"}),el("p",{text:"You get "+ev.secs+" seconds to study the pictures. Then one question."})]));
      body.appendChild(el("div",{class:"foot"},[el("button",{class:"btn",type:"button",text:"Show me",on:{click:function(){ev.phase="show";startCount(ev,ev.secs,function(){ev.phase="ask";sfx.sting();renderStage();});renderStage();}}})]));
    }else if(ev.phase==="show"){
      title("Remember these.");
      body.appendChild(el("div",{class:"picbox"},[el("div",{class:"picrow"+(ev.items.length>4?" small":"")},ev.items.map(function(x){return pic(x[0]);}))]));
      body.appendChild(timerBar(ev));
    }else{title("Which one was NOT there?");picks(true);}
  }
  else if(ev.kind==="count"){
    var field=function(){return el("div",{class:"picbox"},[el("div",{class:"scatter"},ev.spots.map(function(sp){var p=pic(sp.em);p.style.left=sp.x+"%";p.style.top=sp.y+"%";p.style.transform="rotate("+sp.r+"deg)";return p;}))]);};
    if(ev.phase==="ready"){
      body.appendChild(el("div",{class:"cardface"},[pic("🖼️"),el("h3",{text:"Quick count"}),el("p",{text:"A pile of pictures shows for "+ev.secs+" seconds. Then you say how many of one kind you saw."})]));
      body.appendChild(el("div",{class:"foot"},[el("button",{class:"btn",type:"button",text:"Show me",on:{click:function(){ev.phase="show";startCount(ev,ev.secs,function(){ev.phase="ask";sfx.sting();renderStage();});renderStage();}}})]));
    }else if(ev.phase==="show"){title("Look closely.");body.appendChild(field());body.appendChild(timerBar(ev));}
    else{
      body.appendChild(el("div",{class:"qrow"},[el("span",{class:"art"},[pic(ev.target[0])]),el("p",{class:"qtext",text:"How many of these "+(ev.hide?"were":"are")+" there?"})]));
      if(!ev.hide||done)body.appendChild(field());
      picks(false);
    }
  }
  else if(ev.kind==="odd"){
    if(ev.phase==="ready"){
      body.appendChild(el("div",{class:"cardface"},[pic("🖼️"),el("h3",{text:"Spot the odd one"}),el("p",{text:"One picture is different. Tap it fast. The clock starts at 300 points and drops."})]));
      body.appendChild(el("div",{class:"foot"},[el("button",{class:"btn",type:"button",text:"Go!",on:{click:function(){ev.phase="run";startCount(ev,ev.secs,function(){ev.pts=0;judgePicture(false);});renderStage();}}})]));
    }else{
      if(!done){body.appendChild(el("div",{style:"display:flex;justify-content:space-between;align-items:center"},[el("span",{class:"tally",text:"Find the one that is different"}),el("span",{class:"count",style:"font-size:2em",text:countNow(ev)})]));body.appendChild(timerBar(ev));}
      var grid=el("div",{class:"oddgrid",style:"grid-template-columns:repeat("+ev.size+",auto)"});
      for(var i=0;i<ev.size*ev.size;i++)(function(i){
        var b=el("button",{type:"button",class:done&&i===ev.idx?"hit":"",text:i===ev.idx?ev.b:ev.a,"aria-label":"Picture "+(i+1),on:{click:function(){
          if(ev.phase!=="run")return;
          if(i===ev.idx){var el2=(Date.now()-ev.t0)/1000/TS;ev.pts=Math.max(50,Math.round((300-250*Math.min(1,el2/15))/10)*10);judgePicture(true);}
          else{sfx.bad();shake(document.querySelector(".stage"));}
        }}});
        if(done)b.disabled=true;
        if(done)b.disabled=true;
        grid.appendChild(b);
      })(i);
      body.appendChild(grid);
    }
  }
  if(done){
    var msg=ev.right?"Correct! +"+ev.pts+" points":ev.kind==="odd"?"Out of time.":ev.kind==="memory"?"Not this time.":"Not this time. It’s "+ev.answer+".";
    body.appendChild(ban(ev.right?"good":"bad",ev.right?"happy":"sad",msg,ev.quip).box);
    body.appendChild(next());
  }
}

var endShown=false;
function renderEnd(){
  var ranked=G.players.slice().sort(function(a,b){return b.score-a.score;});
  var best=ranked[0].score, champs=ranked.filter(function(p){return p.score===best;});
  var root=el("div",{class:"end"});
  root.appendChild(el("div",{class:"trophy"},[pic("🏆")]));
  root.appendChild(el("div",{class:"champ"},champs.map(function(p){return tok(p);})));
  root.appendChild(el("h1",{class:"goldtext",text:champs.length>1?"It’s a tie":nm(champs[0])+" wins"}));
  var sb=el("div",{class:"sb"}), medals=["🥇","🥈","🥉"];
  ranked.forEach(function(p,i){
    sb.appendChild(el("div",{class:"sbrow"+(p.score===best?" cur":""),style:"--pc:"+p.col},[
      el("span",{class:"rank r"+(i+1),text:String(i+1)}),
      tok(p),el("span",{class:"ag",text:nm(p)}),el("span",{class:"sc",text:String(p.score)})
    ]));
  });
  root.appendChild(sb);
  root.appendChild(el("p",{class:"hint",style:"margin-bottom:.8em",text:(champs.length>1?"Winners pick":nm(champs[0])+" picks")+" first from the prize bag"}));
  root.appendChild(el("div",{style:"display:flex;gap:.8em;justify-content:center;flex-wrap:wrap"},[
    el("button",{class:"btn big",type:"button",text:"Play again",on:{click:function(){endShown=false;startGame();}}}),
    el("button",{class:"btn onbg",type:"button",text:"Change players",on:{click:function(){endShown=false;G.phase="setup";render();}}})
  ]));
  app.appendChild(root);
  if(!endShown){
    endShown=true;sfx.win();
    [0,700,1500,2400,3400].forEach(function(t){setTimeout(function(){if(G.phase==="over")cheer("big");},t);});
  }
}

function render(){
  app.textContent="";
  if(G.phase==="setup"){if(stageHost){stageHost.remove();stageHost=null;}renderSetup();}
  else if(G.phase==="over"){if(stageHost){stageHost.remove();stageHost=null;}clearInterval(revealTimer);hush();renderEnd();}
  else{renderBoard();renderStage();}
}
/* start writing questions while the family is still setting up */
var warmed=false;
document.addEventListener("pointerdown",function(){
  if(warmed||G.phase!=="setup")return;
  warmed=true;
  var k={};setup.players.forEach(function(p){k[p.band]=1;});
  Object.keys(k).forEach(function(b){if(bandById(b).id===b)ensureTrivia(b,false);});
},true);
var rz=null;
window.addEventListener("resize",function(){clearTimeout(rz);rz=setTimeout(function(){if(G.phase==="play"&&!ui.rolling){app.textContent="";renderBoard();}},150);});
window.__bt={G:function(){return G;},fast:function(){TS=.08;},make:function(t,turn){if(typeof turn==="number")G.turn=turn;G.step="event";G.opts=[];G.event=makeEvent(t);render();}};
render();
})();
