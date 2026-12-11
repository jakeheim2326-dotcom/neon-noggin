
(function(){
"use strict";
/*__IMG__*/
/* ================= content ================= */
var CATS={
  movies:{n:"Movies & TV",e:"film",c:"#C62839",d:"popular films and TV series: characters, plots, actors and famous moments. No cartoons and no superheroes; those have their own categories"},
  toons:{n:"Cartoons",e:"toon",c:"#8E5CF7",d:"Disney and Pixar movies, animated movies, cartoons, kids’ shows and anime"},
  heroes:{n:"Superheroes",e:"hero",c:"#C99A00",d:"superheroes and villains from comics, movies and shows: Marvel, DC and others"},
  music:{n:"Music",e:"music",c:"#E0408F",d:"songs, singers, bands and soundtracks across eras and styles"},
  vgames:{n:"Video games",e:"pad",c:"#12A87B",d:"video games, consoles, characters and game history"},
  games:{n:"Board games",e:"dice",c:"#F08A00",d:"board games, card games, toys, puzzles and playground games. No video games"},
  sports:{n:"Sports",e:"sports",c:"#1B7F45",d:"the Green Bay Packers first, then the NFL, NBA, MLB and NHL"},
  animals:{n:"Animals",e:"paw",c:"#5A9A1F",d:"animals, insects, sea life, birds and dinosaurs"},
  sci:{n:"Science",e:"sci",c:"#0FA3B1",d:"the human body, weather, plants, technology and how things work. No outer space"},
  space:{n:"Space",e:"planet",c:"#5568A8",d:"planets, the Moon, the Sun, stars, astronauts and space missions"},
  world:{n:"World",e:"world",c:"#2F80ED",d:"countries, cities, landmarks and maps outside the United States"},
  usa:{n:"USA",e:"usa",c:"#B5485D",d:"Wisconsin first, then U.S. states, cities, landmarks, symbols and maps"},
  history:{n:"History",e:"history",c:"#9A5B2E",d:"famous people, inventions, presidents and big events"},
  food:{n:"Food",e:"food",c:"#E2572B",d:"food, drinks, restaurants, candy and cooking"},
  riddles:{n:"Riddles",e:"keyic",c:"#B0379B",d:"riddles, trick questions and brain teasers; the question is the riddle and the choices are possible answers"},
  life:{n:"Smarts",e:"life",c:"#4B5BD6",d:"words, spelling, math, money and everyday know-how"}
};
Object.defineProperty(CATS,"tv",{value:CATS.movies,enumerable:false});     // a game saved before TV merged into Movies still opens
var CAT_IDS=["movies","toons","heroes","music","vgames","games","sports","animals","sci","space","world","usa","history","food","riddles","life"];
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
var BANDS=[{id:"k1",l:"10 and under",age:8,from:0},{id:"k3",l:"11 to 17",age:14,from:11},{id:"k4",l:"18 to 29",age:24,from:18},{id:"k5",l:"30 and older",age:40,from:30}];
var SETS=["k1","k2","k3","k4","k5"];          // the question sets underneath; 11 to 17 draws on k2 and k3
var OLD_BANDS={b1:"k1",b2:"k2",b3:"k2",b4:"k3",b5:"k4",b6:"k5",b7:"k5",a5:"k1",a7:"k1",a9:"k2",a11:"k2",a14:"k3",a17:"k3",a25:"k4",a35:"k5",a45:"k5",a55:"k5",a65:"k5"};
function bandFor(age){var b=BANDS[0];BANDS.forEach(function(x){if(age>=x.from)b=x;});return b;}
function bandById(id){return BANDS.filter(function(b){return b.id===id;})[0]||BANDS[BANDS.length-1];}

/* topics the question writer rotates through, so games don't keep circling the same ground */
var SUBS={   // "topic|youngest age|oldest age"
  music:["Disney songs|4","songs from movies|6","KPop Demon Hunters and K-pop|6","1990s hits|16","2000s hits|14","hip hop|13","heavy metal and hard rock|13","today’s pop stars|8","classic rock|16","musical instruments|4","one-hit wonders|25","country music|16","boy bands and girl groups|14","kids’ songs and nursery rhymes|4|8"],
  movies:["The Lord of the Rings and The Hobbit|10","Star Wars|6","popular sports movies|10","crime and mob movies|17","Twilight|12","Harry Potter|8","blockbuster action movies|13","comedies|13","movie villains|8","hit movies of the 1980s and 1990s|25","famous movie lines|16","Stranger Things|12","popular Netflix shows|13","sitcoms|14","game shows and reality TV|12","TV theme songs|16","hit TV of the 1990s and 2000s|25","live-action kids’ and family movies|4|12","The Walking Dead, Breaking Bad and Game of Thrones|17"],
  toons:["Disney animated movies|4","Pixar movies|4","DreamWorks and Illumination animated movies|4","Bluey|4|10","cartoons|4","kids’ TV shows|4|10","Disney songs and characters|4","anime|10","classic cartoons of the 1980s and 1990s|20","The Simpsons and other grown-up cartoons|14","Disney parks and Disney history|10","animated movie villains|6"],
  heroes:["Marvel heroes|6","DC heroes: Batman, Superman and Wonder Woman|6","Spider-Man|4","the Avengers movies|8","superhero villains|8","superhero powers and gadgets|4","secret identities and sidekicks|6","comic book history|14","superhero TV shows and cartoons|6","the X-Men and other teams|10"],

  sports:["the Green Bay Packers|4","Packers history and legends|12","the NFL|8","the NBA|8","Major League Baseball|8","the NHL|8","the Milwaukee Bucks and Brewers|10","Super Bowl history|12","sports rules and equipment|4","the Olympics|8","famous athletes|8","the Wisconsin Badgers and college sports|14","sports records|13"],
  animals:["pets|4","insects and bugs|4","sea creatures|4","dinosaurs|4","birds|4","jungle and safari animals|4","reptiles and amphibians|6","animal babies and families|4|9","animal records: fastest, biggest, oldest|8","Wisconsin wildlife|8","spiders and creepy crawlies|6","farm animals|4|8","strange animal facts|10"],
  games:["classic board games|6","card games|8","chess and checkers|8","playground and backyard games|4|10","puzzles and toys|4","party games|12","LEGO and building toys|4","famous toys through the years|8","dice and tabletop games|10"],
  vgames:["video games|6","Minecraft and Roblox|6|17","Nintendo and Mario|6","Pokémon|6","arcade and retro video games|16","game consoles through the years|10","Zelda, Sonic and other classic heroes|8","today’s most popular games|8"],
  sci:["the human body|4","weather|4","plants and trees|4","oceans|6","inventions and machines|8","kitchen chemistry|8","rocks, volcanoes and earthquakes|6","energy and electricity|8","the five senses|4|8","famous scientists|12","technology and computers|10","medicine and health|14"],
  space:["the planets|4","the Moon|4","the Sun and stars|4","astronauts and living in space|4","rockets and space missions|6","NASA and the Moon landings|8","galaxies and black holes|10","comets, asteroids and meteors|6","telescopes and discoveries|10","the space race|12"],
  world:["world capitals|12","famous landmarks around the world|6","rivers, lakes and mountains of the world|8","flags of the world|8","languages and greetings|8","islands and oceans|8","famous world cities|10","deserts, jungles and the poles|4","world wonders|10","countries and continents|4","Canada and Mexico|8"],
  usa:["Wisconsin|4","Wisconsin cities, lakes and landmarks|8","Wisconsin and the Midwest|8","U.S. states and capitals|8","famous American landmarks|6","national parks|8","American cities|10","state nicknames, flags and symbols|8","American rivers, lakes and mountains|8","the 50 states on the map|6"],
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
function wheelSegs(){return WHEEL.map(function(s){return s.k==="prize"&&!(G.prizes>0)?{l:"300",k:"pts",v:300,c:s.c}:s.k==="plinko"&&!gameOn("plinko")?{l:"250",k:"pts",v:250,c:s.c}:s;});}

/* where the starter questions land on the new board */
var MAP={
  kid:{"Animals":"animals","Colors and shapes":"life","Numbers":"life","Food":"food","Fairy tales":"life","Nature":"sci","My body":"sci","Space and sky":"space"},
  teen:{"Sports":"sports","Video games":"vgames","Science":"sci","Geography":"world","Space":"space","History":"history","Movies and TV":"movies","Math and logic":"life"},
  grown:{"Movies and TV":"movies","Music":"music","Geography":"world","Science":"sci","Food and drink":"food","History":"history","Sports":"sports","Wisconsin":"usa","2010s throwbacks":"life","Internet and tech":"life","90s and 2000s throwbacks":"life","General knowledge":"life"}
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
  toon:['<path d="M4 20.5L13.5 11"/><path d="M16.5 2.8l1.3 3 3 1.3-3 1.3-1.3 3-1.3-3-3-1.3 3-1.3z" fill="currentColor"/><path d="M6.5 4.5v3M5 6h3M19.5 15v3M18 16.500h3"/>'],
  hero:['<path d="M2.5 8.5c3.200-1.400 6.400-1.300 9.500.400 3.100-1.700 6.300-1.800 9.500-.400.200 5.300-2.300 8.500-5.500 8.500-1.900 0-3-1.300-4-3-1 1.700-2.100 3-4 3-3.200 0-5.700-3.200-5.500-8.500z"/><path d="M6.200 11.800c1.200-.9 2.500-.9 3.600 0M14.200 11.800c1.100-.9 2.400-.9 3.600 0"/>'],
  pad:['<path d="M6.500 7h11a4.500 4.500 0 0 1 4.400 5.400l-.9 4.300a2.400 2.400 0 0 1-4.300.9L15.500 16h-7l-1.200 1.600a2.400 2.400 0 0 1-4.300-.9l-.9-4.300A4.500 4.500 0 0 1 6.500 7z"/><path d="M7.500 10v3M6 11.500h3"/><circle cx="15.500" cy="10.400" r=".95" fill="currentColor"/><circle cx="17.700" cy="12.600" r=".95" fill="currentColor"/>'],
  planet:['<circle cx="12" cy="12" r="5.500"/><path d="M7 14.300c-3 1.700-4.800 3.200-4.300 4.100.7 1.300 5.600-.200 10.800-3.200s8.800-6.500 8.100-7.800c-.5-.900-2.800-.600-5.900.700"/><path d="M19.500 2.500v2.400M18.300 3.700h2.400"/>'],
  usa:['<path d="M4.500 21.500V3"/><path d="M4.500 4.200c3-1.600 5 1.400 8 0s4.500-.800 7 0v9c-2.500-.800-4-1.400-7 0s-5-1.600-8 0"/><path d="M8.500 6.300l.7 1.400 1.500.2-1.100 1.100.3 1.500-1.400-.7-1.400.7.3-1.500-1.100-1.100 1.500-.2z" fill="currentColor" stroke="none"/>'],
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
  function add(bt,cat,diff,row,group){cat=OV[row[0]]||cat;if(cat==="tv")cat="movies";INDEX[bt].push({cat:cat,diff:diff,row:row,group:group||""});}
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
function tok(p,cls,mood){
  var art=!!CH[p.ch], m=mood||(art&&p.moodUntil>Date.now()?p.mood:null);
  var t=el("span",{class:"tok"+(cls?" "+cls:"")+(art?" art":"")+(art&&!mood?" live":"")+(m&&!mood?" mood":""),style:"--pc:"+(p.col||"#B9A8FF")},[art?chr(p.ch,m):IC[p.ch]?icon(p.ch):pic(p.ch)]);
  if(art)t.setAttribute("data-ch",p.ch);
  return t;
}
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
  var t=el("div",null,[el("p",{class:"big",text:big})]), f=banFace(mood,big);
  if(quip)t.appendChild(el("p",{class:"quip",text:quip}));
  return {box:el("div",{class:"banner withhost "+kind,role:"status"},[f?el("span",{class:"host face","aria-hidden":"true"},[tok(f.p,"",f.mood)]):host(mood),t]),text:t};
}
function tier(age){return age<=9?"kid":age<=12?"tween":age<=17?"teen":age<=29?"ya":"adult";}
function bankTier(t){return t==="kid"?"kid":(t==="tween"||t==="teen")?"teen":"grown";}
function pk(age){return bandFor(age).id;}          // question pools are kept per age range
function tierOfKey(k){return tier(bandById(k).age);}
function nm(p){return p.name||"Player";}
var TS=1;                                           // timer scale, shortened only by the test hook
/* ================= Couch Clash: card blurbs, colors, new words ================= */
delete TYPES.act;
TYPES.draw={n:"Draw it",e:"pencil"};
TYPES.mystery.n="Mystery card";
TYPES.duel.n="Showdown";
(function(){
  var B={
    tod:"A truth for 150 or a dare for 250. Passing costs 50.",
    wheel:"Spin for points, a power-up or the prize bag.",
    mystery:"A game or a power-up. Flip it and see.",
    challenge:"Beat the clock for 150. Miss it and lose 50.",
    duel:"Call out any player. Winner takes 150.",
    draw:"Draw a secret word with your finger. 150 if someone gets it.",
    speed:"Thirty seconds of quick taps. +25 right, −25 wrong.",
    plinko:"Drop a chip. Every slot pays, from 150 to 500.",
    know:"How well do you know the family? 150 points.",
    vote:"The family votes. Most votes wins 150.",
    hilo:"Higher or lower? Bank it, or risk half.",
    wordp:"Solve the phrase. Wrong letters shrink the prize.",
    simon:"Watch the pads, then copy the pattern.",
    stopc:"Stop the clock at exactly 5 seconds.",
    wyr:"Guess how the family votes for 150.",
    closest:"Everybody guesses a number. Closest wins 150.",
    survey:"Everybody plays. Name the top answers.",
    picture:"A picture puzzle. A miss costs nothing.",
    nobrainer:"An easy one you should know.",
    bet:"Bet on one question. Right wins it, wrong loses it.",
    free:"Trivia in any category you want."
  };
  Object.keys(B).forEach(function(k){if(TYPES[k])TYPES[k].d=B[k];});
})();
IC.menu=['<path d="M4 6.5h16M4 12h16M4 17.5h16"/>'];
IC.pencil=['<path d="M4 20l1-4.5L16.5 4a2.1 2.1 0 0 1 3 0l.5.5a2.1 2.1 0 0 1 0 3L8.5 19z"/><path d="M14.5 6l3.5 3.5M4 20l4.5-1"/>'];
COLORS=["#FF5C5C","#FF9A3D","#FFD23F","#4BE39A","#2DD4BF","#5CA8FF","#B99CFF","#FF8AC2","#E8ECF8","#B6F36A"];
PCOL=["#FF5C5C","#5CA8FF","#4BE39A","#FFD23F","#B99CFF","#FF9A3D","#2DD4BF","#FF8AC2"];
var OLDCOLS=["#D7263D","#E8632B","#E09A00","#1FA971","#12A5BF","#2F6FED","#8E5CF7","#D9498F","#6B7890","#0F766E"];
WHEEL=[
 {l:"150",k:"pts",v:150,c:"#22E3FF"},{l:"Extra turn",k:"again",c:"#B99CFF"},{l:"200",k:"pts",v:200,c:"#4BE39A"},{l:"Steal 100",k:"steal",c:"#FF3DBD"},{l:"Power-up",k:"power",c:"#22E3FF"},{l:"Prize bag",k:"prize",c:"#FFE94A"},
 {l:"2x next",k:"double",c:"#FF9A3D"},{l:"300",k:"pts",v:300,c:"#FF3DBD"},{l:"All +50",k:"party",c:"#4BE39A"},{l:"Power-up",k:"power",c:"#B99CFF"},{l:"Plinko",k:"plinko",c:"#FF9A3D"},{l:"250",k:"pts",v:250,c:"#FFE94A"}
];
QUIP.bad=["So close.","Tough one.","Shake it off.","You’ll get the next one.","Ooh, that stings.","The cards are cruel tonight."];
var DRAWS={
 kid:["cat","sun","house","tree","fish","flower","car","ball","star","apple","snowman","boat","heart","cupcake","rainbow","bird","pizza","balloon","dog","moon","hat","cookie","butterfly","rocket","ice cream cone","spider","turtle","train","pig","banana"],
 big:["roller coaster","lawn mower","cheesehead hat","football stadium","campfire","snow plow","fishing pole","bunk bed","traffic jam","haircut","brain freeze","sunburn","road trip","sleepover","touchdown","tailgate party","hot tub","dog walker","fire truck","tooth fairy","bad hair day","pillow fight","water slide","grocery cart","birthday candles","lighthouse","hammock","mosquito bite","garage sale","leaf blower","snowball fight","ferris wheel","treehouse","pizza delivery","alarm clock","marching band","car wash","drive-through","sandcastle","selfie"]
};

/* ================= the 800 x 360 stage ================= */
var ST=document.getElementById("st"), FITIN=document.getElementById("fitin"), ROT=document.getElementById("rot"), SCALE=1;
function fitScreen(){
  var w=FITIN.clientWidth, h=FITIN.clientHeight;
  if(!w||!h)return;
  SCALE=Math.min(w/800,h/360);
  ST.style.transform="translate("+Math.round((w-800*SCALE)/2)+"px,"+Math.round((h-360*SCALE)/2)+"px) scale("+SCALE.toFixed(4)+")";
  ROT.hidden=!(window.innerHeight>window.innerWidth*1.05);
}
window.addEventListener("resize",fitScreen);
window.addEventListener("orientationchange",function(){setTimeout(fitScreen,250);});
var toastTimer=0;
function toast(text){
  var o=ST.querySelector(".toast");if(o)o.remove();
  var t=el("div",{class:"toast",role:"status",text:text});
  ST.appendChild(t);clearTimeout(toastTimer);toastTimer=setTimeout(function(){t.remove();},2600);
}
function isFull(){return !!(document.fullscreenElement||document.webkitFullscreenElement);}
function goFull(quiet){
  var d=document.documentElement, req=d.requestFullscreen||d.webkitRequestFullscreen;
  if(isFull()){try{(document.exitFullscreen||document.webkitExitFullscreen).call(document);}catch(e){}return;}
  if(!req){if(!quiet)toast("Full screen is not available here.");return;}
  var lock=function(){try{if(screen.orientation&&screen.orientation.lock)screen.orientation.lock("landscape").catch(function(){});}catch(e){}};
  try{
    var p=req.call(d);
    if(p&&p.then)p.then(lock,function(){if(!quiet)toast("Full screen is blocked here.");});else lock();
  }catch(e){if(!quiet)toast("Full screen is blocked here.");}
}
document.addEventListener("fullscreenchange",function(){setTimeout(fitScreen,120);});

/* ================= logo ================= */
var LOGO=/*__LOGO__*/;
/* the couch: pink side for A, blue side for B, a bolt down the middle. The art is drawn ahead of time. */
function logoEl(){
  var w=el("span",{class:"logo",role:"img","aria-label":"Couch Clash"});
  w.innerHTML='<svg viewBox="0 0 '+LOGO.W+' '+LOGO.H+'" aria-hidden="true">'+LOGO.body+'</svg>';
  return w;
}
ROT.insertBefore(logoEl(),ROT.firstChild);
document.getElementById("rotfull").addEventListener("click",function(){goFull();});
fitScreen();


var seen=load("bt-seen",{});
(function(){                       // older versions kept a separate list per age group; fold them into one
  var all=seen.q||[];
  Object.keys(seen).forEach(function(k){if(k.indexOf("q-")===0){(seen[k]||[]).forEach(function(x){if(all.indexOf(x)<0)all.push(x);});delete seen[k];}});
  seen.q=all;
})();
function wasSeen(group,id){return (seen[group]||[]).indexOf(id)>=0;}
function markSeen(group,id,cap){
  var l=seen[group]||(seen[group]=[]);
  var at=l.indexOf(id);if(at>=0)l.splice(at,1);l.push(id);
  if(l.length>(cap||150))l.splice(0,l.length-(cap||150));
  save("bt-seen",seen);
}
function fresh(group,list,idOf){
  var f=list.filter(function(x){return !wasSeen(group,idOf(x));});
  if(!f.length){seen[group]=[];f=list;}
  var x=rnd(f);markSeen(group,idOf(x),list.length);return x;
}

/* ================= sound ================= */
/* Every sound is made here from plain tones and noise. Nothing is sampled or copied. */
var opts=load("bt-opts",{sound:true,read:true,music:1});
if(typeof opts.music!=="number")opts.music=1;
var AC=null, noiseBuf=null, OUT=null, SFXBUS=null, MUSBUS=null, LEADF=null;
function ctx(){
  try{
    if(!AC){
      AC=new (window.AudioContext||window.webkitAudioContext)();
      OUT=AC.createGain();OUT.gain.value=.9;
      try{var lim=AC.createDynamicsCompressor();lim.threshold.value=-8;lim.knee.value=6;lim.ratio.value=12;lim.attack.value=.003;lim.release.value=.15;OUT.connect(lim);lim.connect(AC.destination);}catch(e){OUT.connect(AC.destination);}
      SFXBUS=AC.createGain();SFXBUS.gain.value=2.4;SFXBUS.connect(OUT);
      MUSBUS=AC.createGain();MUSBUS.gain.value=.0001;MUSBUS.connect(OUT);
      LEADF=AC.createBiquadFilter();LEADF.type="lowpass";LEADF.frequency.value=3200;LEADF.connect(MUSBUS);
    }
    if(AC.state==="suspended"&&!document.hidden)AC.resume();
    return AC;
  }catch(e){return null;}
}
function ac(){return opts.sound?ctx():null;}
/* one plucked tone */
function tone(c,out,f,t,dur,type,vol,slideTo){
  var o=c.createOscillator(),g=c.createGain();
  o.type=type||"triangle";o.frequency.setValueAtTime(f,t);
  if(slideTo)o.frequency.exponentialRampToValueAtTime(slideTo,t+dur);
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+.012);
  g.gain.exponentialRampToValueAtTime(.0008,t+dur);
  o.connect(g);g.connect(out);o.start(t);o.stop(t+dur+.03);
}
/* one held tone, for the music */
function held(c,out,f,t,dur,type,vol){
  var o=c.createOscillator(),g=c.createGain();
  o.type=type;o.frequency.setValueAtTime(f,t);
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+.008);
  g.gain.linearRampToValueAtTime(vol*.5,t+dur*.7);g.gain.linearRampToValueAtTime(.0001,t+dur);
  o.connect(g);g.connect(out);o.start(t);o.stop(t+dur+.02);
}
function hiss(c,out,t,dur,freq,vol,q,kind){
  if(!noiseBuf){noiseBuf=c.createBuffer(1,c.sampleRate,c.sampleRate);var d=noiseBuf.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1;}
  var s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();
  s.buffer=noiseBuf;s.loop=true;f.type=kind||"bandpass";f.frequency.value=freq;f.Q.value=q||1;
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+.005);g.gain.exponentialRampToValueAtTime(.0008,t+dur);
  s.connect(f);f.connect(g);g.connect(out);s.start(t,Math.random()*.5);s.stop(t+dur+.02);
}
function note(f,at,dur,type,vol,slideTo){var c=ac();if(!c)return;tone(c,SFXBUS,f,c.currentTime+at,dur,type,vol||.16,slideTo);}
function noise(at,dur,freq,vol,q){var c=ac();if(!c)return;hiss(c,SFXBUS,c.currentTime+at,dur,freq||2500,vol||.12,q||1);}
var sfx={
  tap:function(){note(880,0,.045,"square",.045,1320);},
  card:function(){noise(0,.09,3000,.07,.7);note(523,0,.06,"square",.06);note(784,.06,.1,"square",.06);},
  turn:function(){note(659,0,.09,"square",.05);note(988,.1,.18,"square",.05);},
  drum:function(sec){var n=Math.floor(sec*18);for(var i=0;i<n;i++){noise(i/18,.035,1800,.03+.08*(i/n),1.5);note(220*Math.pow(2,i/n),i/18,.04,"square",.015+.03*(i/n));}},
  good:function(){[523,659,784,1047,1319].forEach(function(f,i){note(f,i*.06,i===4?.32:.09,"square",.07);});note(2093,.3,.25,"triangle",.08);noise(.3,.2,7000,.04,.7);},
  bad:function(){note(233,0,.22,"square",.09,175);note(175,.24,.42,"square",.09,110);},
  tick:function(hi){note(hi?1568:1047,0,.03,"square",.045);},
  coin:function(){note(784,0,.04,"square",.05);note(1047,.04,.04,"square",.05);note(1568,.08,.13,"square",.05);},
  strike:function(){note(110,0,.42,"square",.12);note(117,0,.42,"square",.1);noise(0,.1,400,.1,1);},
  ding:function(){note(1568,0,.45,"triangle",.16);note(3136,0,.3,"sine",.06);},
  sting:function(){[392,523,659,784].forEach(function(f,i){note(f,i*.045,.08,"square",.06);});note(1047,.18,.4,"square",.07);note(784,.18,.4,"triangle",.07);},
  fly:function(neg){if(neg)note(660,0,.24,"triangle",.08,220);else note(440,0,.2,"triangle",.07,1320);},
  applause:function(sec){var n=Math.floor((sec||2)*130);for(var i=0;i<n;i++){var t=Math.random()*(sec||2);noise(t,.012+Math.random()*.02,1200+Math.random()*3800,.05*(1-t/(sec||2)*.7),.6);}},
  win:function(){
    [[392,0,.12],[523,.14,.12],[659,.28,.12],[784,.42,.24],[659,.7,.1],[784,.84,.14],[1047,1,1]].forEach(function(n){note(n[0],n[1],n[2]+.06,"square",.08);note(n[0]/2,n[1],n[2]+.06,"triangle",.09);});
    note(659,1,1,"square",.05);note(784,1,1,"square",.05);
    sfx.applause(3);
  }
};

/* ---------- music: one original chiptune loop, written out as notes ---------- */
var NOTE={};
(function(){var n=["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"];for(var o=1;o<=7;o++)n.forEach(function(k,i){NOTE[k+o]=440*Math.pow(2,(i-9)/12+(o-4));});})();
var SONG={
  chords:["C","Em","F","G","Am","Em","F","G","F","G","Em","Am","Dm","G","C","C"],
  half:{15:"G"},                                  // the last bar turns around on G
  tones:{C:["C","E","G"],Em:["E","G","B"],F:["F","A","C"],G:["G","B","D"],Am:["A","C","E"],Dm:["D","F","A"]},
  bass:{C:"C3",Em:"E3",F:"F3",G:"G2",Am:"A2",Dm:"D3"},
  lead:[
    "E5 . G5 . C6 - . G5 E5 . G5 . A5 - G5 .",
    "B5 - . G5 E5 . G5 . B5 - A5 G5 E5 - . .",
    "A5 . C6 . F5 - . A5 C6 . A5 . G5 - F5 .",
    "G5 - . B5 D6 - B5 . G5 . A5 B5 D6 - - .",
    "C6 . A5 . E5 - . A5 C6 . E6 . D6 - C6 .",
    "B5 - . G5 B5 . D6 . E6 - D6 B5 G5 - . .",
    "A5 . F5 . A5 C6 - A5 F5 . A5 . C6 - D6 .",
    "D6 - B5 . G5 . B5 . D6 - - . G5 A5 B5 D6",
    "C6 - - A5 F5 - A5 - C6 - F6 - E6 - C6 -",
    "D6 - - B5 G5 - B5 - D6 - G6 - F6 - D6 -",
    "E6 - - . B5 - G5 - E5 - G5 - B5 - - .",
    "C6 - - . A5 - E5 - A5 - C6 - E6 - - .",
    "F5 . A5 . D6 - . A5 F5 . A5 . D6 - F6 .",
    "G5 . B5 . D6 - . B5 G6 - F6 - D6 - B5 .",
    "C6 - G5 . E5 . G5 . C6 - E6 - G6 - - .",
    "E6 . C6 . G5 . E5 . D5 . G5 . B5 . D6 ."
  ].map(function(b){return b.split(" ");})
};
var MUS={timer:0,step:0,next:0,mode:"lobby",dur:60/116/4,duck:false,count:0};
function arpTone(name,k){
  var T=SONG.tones[name], root=NOTE[T[0]+"4"], f=NOTE[T[k%3]+"4"];
  if(f<root)f*=2;
  return f*(k>=3?2:1);
}
function musStep(c,i,t){
  var d=MUS.dur, bar=Math.floor(i/16), s=i%16, m=MUS.mode, name=(s>=8&&SONG.half[bar])||SONG.chords[bar];
  var full=m==="lobby"||m==="win", rush=m==="rush";
  MUS.count++;
  /* drums */
  if(full||rush){
    if(s===0||s===8||(s===10&&bar%2===1)){var o=c.createOscillator(),g=c.createGain();o.type="sine";o.frequency.setValueAtTime(160,t);o.frequency.exponentialRampToValueAtTime(48,t+.11);g.gain.setValueAtTime(.42,t);g.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(g);g.connect(MUSBUS);o.start(t);o.stop(t+.18);}
    var fill=bar%8===7&&s>=12;
    if(s===4||s===12||fill){hiss(c,MUSBUS,t,.11,1900,fill&&s!==12?.08:.13,.8);tone(c,MUSBUS,196,t,.07,"triangle",.08,120);}
    if(rush||s%2===0)hiss(c,MUSBUS,t,.03,8000,s%4===0?.05:.03,1,"highpass");
  }else if(s%4===2)hiss(c,MUSBUS,t,.03,8000,.025,1,"highpass");
  /* bass, on the eighth notes */
  if(s%2===0){
    var r=NOTE[SONG.bass[name]], e=s/2, bf=e===2||e===6?r*2:e===5||e===7?r*1.5:r;
    held(c,MUSBUS,bf,t,d*1.8,"triangle",.15);
    held(c,LEADF,bf*2,t,d*1.2,"square",.016);
  }
  /* chord notes rippling underneath */
  if(full||rush){held(c,LEADF,arpTone(name,[0,1,2,1,0,2,1,3][(s+(bar%2?4:0))%8]),t,d*.85,"square",.017);}
  else if(s%2===0)held(c,LEADF,arpTone(name,[0,1,2,1][(s/2)%4]),t,d*1.6,"triangle",.03);
  /* the tune, only while nobody has to think */
  if(full){
    var tk=SONG.lead[bar][s];
    if(tk!=="."&&tk!=="-"){
      var len=1;while(s+len<16&&SONG.lead[bar][s+len]==="-")len++;
      held(c,LEADF,NOTE[tk],t,len*d*.94,"square",.05);
      held(c,MUSBUS,NOTE[tk]/2,t,len*d*.94,"triangle",.03);
    }
  }
}
function musTick(){
  var c=AC;
  if(!c||c.state!=="running")return;
  if(MUS.next<c.currentTime-.05)MUS.next=c.currentTime+.04;
  while(MUS.next<c.currentTime+.18){musStep(c,MUS.step,MUS.next);MUS.next+=MUS.dur;MUS.step=(MUS.step+1)%256;}
}
function musLevel(){
  if(!AC||!MUSBUS)return;
  var v=[0,.28,.6][opts.music]||0, m=MUS.mode;
  v*=m==="mute"?0:m==="card"?.6:m==="rush"?.8:1;
  if(MUS.duck)v*=.35;
  if(!MUS.timer)v=0;
  MUSBUS.gain.setTargetAtTime(Math.max(.0001,v),AC.currentTime,.1);
}
function musicStart(){
  var c=ctx();
  if(!c||!opts.music)return;
  if(!MUS.timer){MUS.step=0;MUS.next=c.currentTime+.1;MUS.timer=setInterval(musTick,40);}
  musLevel();
}
function musicStop(){
  if(MUS.timer){clearInterval(MUS.timer);MUS.timer=0;}
  musLevel();
}
/* the tune plays on the turn screen, drops back to a quiet bed on a game card, speeds up against the clock */
function musicSync(){
  var m="lobby", ev=G.event;
  if(G.phase==="over")m="win";
  else if(G.phase==="play"&&ev){
    m="card";
    if((ev.type==="simon"&&(ev.phase==="show"||ev.phase==="input"))||(ev.type==="stopc"&&ev.phase==="run"))m="mute";
    else if(ev.phase==="run"&&(ev.type==="challenge"||ev.type==="draw"||ev.type==="speed"||ev.type==="picture"))m="rush";
  }
  MUS.mode=m;MUS.dur=60/(m==="rush"?138:m==="win"?126:116)/4;
  musLevel();
}
/* start the song over after a gap, so a fanfare has room */
function musicRestart(gap){if(AC&&MUS.timer){MUS.step=0;MUS.next=AC.currentTime+gap;}}
var duckT=0;
function duck(on){clearTimeout(duckT);MUS.duck=!!on;if(on)duckT=setTimeout(function(){duck(false);},20000);musLevel();}
document.addEventListener("pointerdown",function(){if(opts.music)musicStart();else if(opts.sound)ctx();},true);
document.addEventListener("keydown",function(){if(opts.music)musicStart();},true);
document.addEventListener("visibilitychange",function(){
  if(!AC)return;
  try{if(document.hidden)AC.suspend();else{AC.resume();MUS.next=AC.currentTime+.06;}}catch(e){}
});
/* ================= read aloud =================
   The voice itself belongs to the phone or computer. What the game controls: which of the installed voices,
   how fast, how high or low, and how the text is worded before it is spoken (years, Roman numerals, symbols). */
var voiceList=[], voiceLocale=false;
var ANDROID=/Android/i.test((window.navigator&&navigator.userAgent)||"");
var VRATE=[.86,1,1.15], VPITCH=[.8,1,1.22];
function vkey(v){return (v.voiceURI||v.name||"")+"|"+(v.lang||"");}
function vregion(v){var m=/^en[-_]([A-Za-z]{2})(?![A-Za-z])/.exec(v.lang||"");return m?m[1].toUpperCase():"";}
function loadVoices(){
  try{
    var all=(window.speechSynthesis&&window.speechSynthesis.getVoices())||[], seenKey={};
    var list=all.filter(function(v){return /^en/i.test(v.lang||"");}).map(function(v,i){
      var n=v.name||"", sc=0;
      if(/natural|neural|premium|enhanced|siri/i.test(n))sc+=6;
      if(/Google US English|Samantha|Ava|Allison|Evan|Zoe|Nicky|Aria|Jenny|Guy|Michelle|Emma|Brian/i.test(n))sc+=3;
      if(/en[-_]US/i.test(v.lang))sc+=2;
      if(/compact|eloquence|espeak|albert|bad news|bahh|bells|boing|bubbles|cellos|jester|organ|trinoids|whisper|zarvox|wobble|fred|junior|ralph|kathy|superstar|good news/i.test(n))sc-=8;
      return {v:v,sc:sc,i:i};
    }).sort(function(a,b){return b.sc-a.sc||a.i-b.i;}).map(function(x){return x.v;})
      .filter(function(v){var k=vkey(v);if(seenKey[k])return false;seenKey[k]=1;return true;});
    /* Android hands the page a list of accents, not voices: one entry per country, and asking for a country the
       phone has no voice for just plays the usual one. Keep one entry for each accent that is a real voice. */
    voiceLocale=ANDROID&&list.length>0&&list.every(function(v){return /english|^en([-_]|$)/i.test(v.name||"");});
    if(voiceLocale){
      var byR={};
      list.forEach(function(v){var r=vregion(v);if(r&&!byR[r])byR[r]=v;});
      var keep=["US","GB","AU","IN"].map(function(r){return byR[r];}).filter(Boolean);
      if(keep.length)list=keep;else list=list.slice(0,1);
    }
    voiceList=list;
  }catch(e){voiceList=[];}
}
if(window.speechSynthesis){loadVoices();try{window.speechSynthesis.addEventListener("voiceschanged",function(){loadVoices();if(helpHost&&helpHost.classList.contains("voice"))openVoice(true);});}catch(e){}}
function currentVoice(){
  if(!voiceList.length)loadVoices();
  var m=null;
  if(opts.vkey)m=voiceList.filter(function(v){return vkey(v)===opts.vkey;})[0];
  if(!m&&opts.voice)m=voiceList.filter(function(v){return v.name===opts.voice;})[0];
  return m||voiceList[0]||null;
}
function voiceName(v){
  if(!v)return "None";
  var r=vregion(v), acc={US:"American",GB:"British",AU:"Australian",IN:"Indian",CA:"Canadian",IE:"Irish",ZA:"South African",NZ:"New Zealand"}[r];
  if(voiceLocale)return acc||"English";
  var n=String(v.name||"Voice").replace(/^(Microsoft|Google|Apple)\s+/i,"").replace(/\s+Online\b.*$/i,"").replace(/\s*\(.*$/,"").replace(/\s+-\s+.*$/,"").trim();
  if(/^(US|UK) English/i.test(n))n=(/^US/i.test(n)?"American":"British")+n.replace(/^(US|UK) English/i,"");
  return (n||"Voice").slice(0,18);
}

/* ---------- wording: say it the way a person would ---------- */
var ONES=["zero","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen"];
var TENS=["","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"];
var ORD=["","first","second","third","fourth","fifth","sixth","seventh","eighth","ninth","tenth","eleventh","twelfth","thirteenth","fourteenth","fifteenth","sixteenth","seventeenth","eighteenth","nineteenth","twentieth"];
function two(n){return n<20?ONES[n]:TENS[Math.floor(n/10)]+(n%10?"-"+ONES[n%10]:"");}
function yearWords(y){
  y=Number(y);
  var hi=Math.floor(y/100), lo=y%100;
  if(y===2000)return "two thousand";
  if(y>2000&&y<2010)return "two thousand "+ONES[lo];
  if(y===1000)return "one thousand";
  if(lo===0)return two(hi)+" hundred";
  if(lo<10)return two(hi)+" oh "+ONES[lo];
  return two(hi)+" "+two(lo);
}
function decadeWords(d){           // "1990s", "1800s", "2000s"
  var y=Number(d), hi=Math.floor(y/100), lo=y%100;
  var plural={twenty:"twenties",thirty:"thirties",forty:"forties",fifty:"fifties",sixty:"sixties",seventy:"seventies",eighty:"eighties",ninety:"nineties",ten:"tens"};
  if(y===2000)return "two thousands";
  if(lo===0)return two(hi)+" hundreds";
  return two(hi)+" "+(plural[two(lo)]||two(lo)+"s");
}
function romanNum(s){
  var V={I:1,V:5,X:10,L:50,C:100}, n=0, i;
  for(i=0;i<s.length;i++){var a=V[s.charAt(i)], b=V[s.charAt(i+1)]||0;if(!a)return 0;n+=a<b?-a:a;}
  return n;
}
var HARD="feet|foot|ft|miles?|yards?|inch(?:es)?|meters?|metres?|kilometers?|km|pounds?|lbs?|ounces?|oz|tons?|gallons?|degrees?|points?|pts|steps?|years?|days?|hours?|minutes?|seconds?|dollars?|bucks|cents|calories|pieces|pages|words|islands?|lakes?|stores?|restaurants?|locations|episodes|wins|mph|kg|grams?|percent|species|bones|muscles|stairs|rooms|votes|cards|tiles|laps|bricks|stripes|keys|teeth|counties|sheets|gifts|squares|homers|home runs|strikeouts|touchdowns|seats";
var SOFT="people|players?|fans|men|women|soldiers|passengers|members|stars|times|kids|children|students|workers|ships|cars|planes";
var RX_HARD=new RegExp("^\\s*(?:"+HARD+")\\b","i"), RX_SOFT=new RegExp("^\\s*(?:"+SOFT+")\\b");      // lower case only: "the 2015 Women's World Cup" is a year
var RX_WHEN=/(?:\b(?:in|since|by|until|before|after|during|circa|year|of|from|early|late|january|february|march|april|may|june|july|august|september|october|november|december)|\d,)\s*$/i;
function isCount(str,start,end){
  var after=str.slice(end);
  if(RX_HARD.test(after))return true;
  if(RX_SOFT.test(after))return !RX_WHEN.test(str.slice(0,start));
  return false;
}
var RX_MATH=/\d\s*[+×x*÷=−]\s*\d|\bplus\b|\bminus\b|\bdivided by\b|\bmultiplied\b|\bsubtract|\bsum of\b/i;
var RX_QTY=/\bhow (?:many|much|far|long|tall|high|fast|old|big|heavy|deep|wide)\b|\bwhat (?:number|is the (?:sum|total|product|score))\b|\bhow close\b/i;
/* years: 1100 to 2099 read in pairs, unless the number is plainly a count */
function sayYears(s){
  if(/^\s*1[0-9]\d\d\s*$|^\s*20\d\d\s*$/.test(s))return yearWords(s.trim());        // a bare year as an answer choice
  s=s.replace(/(^|[^\d,.$#\/])(1[1-9]\d0|20\d0)s(?![A-Za-z])/g,function(m,a,d){return a+decadeWords(d);});
  s=s.replace(/(^|[^A-Za-z\d])[’']?([2-9])0s(?![A-Za-z])/g,function(m,a,d){return a+{2:"twenties",3:"thirties",4:"forties",5:"fifties",6:"sixties",7:"seventies",8:"eighties",9:"nineties"}[d];});
  s=s.replace(/(^|[^\d,.$#\/])(1[1-9]\d\d|20\d\d)\s*[-–—]\s*(1[1-9]\d\d|20\d\d)(?!\d|,\d)/g,function(m,a,y1,y2){return a+yearWords(y1)+" to "+yearWords(y2);});
  s=s.replace(/(^|[^\d,.$#\/−-])(1[1-9]\d\d|20\d\d)(?!\d|,\d|%|\.\d)/g,function(m,a,y,off,str){
    if(isCount(str,off+a.length,off+m.length))return m;
    return a+yearWords(y);
  });
  s=s.replace(/\b(in|since|by|until|before|after|year|from|around|circa) (10\d\d)(?!\d|,\d|%|\.\d)/gi,function(m,w,y,off,str){
    if(RX_HARD.test(str.slice(off+m.length)))return m;
    return w+" "+yearWords(y);
  });
  return s;
}
var ROMAN_COUNT=/\b(World War|Super Bowl|Episode|Part|Chapter|Volume|Act|Phase|Rocky|Rambo|Creed|Superman|Fantasy|Theft Auto|Fighter|Civilization|Diablo|Kombat|Saturn|Apollo|WrestleMania|Boyz|Quest|Type|Class|Title|Level|Stage|Category|Group|Section|Article|Model|Series) (I{1,3}|IV|VI{0,3}|IX|XI{0,3}|XIV|XVI{0,3}|XIX|X{2,3}[IVX]*|X?L[IVX]*|X)\b/g;
var ROMAN_NAME=/\b([A-Z][a-z]+) (II|III|IV|VI{1,3}|IX|XI{1,3}|XIV|XVI{0,3}|XIX|XX)\b/g;
var ROMAN_FIRST=/\b(Elizabeth|Charles|James|Henry|George|William|Edward|Richard|Napoleon|Peter|Catherine|Nicholas|Louis|Philip|Frederick|Francis) I\b(?!\.)/g;
function sayRoman(s){
  s=s.replace(ROMAN_FIRST,"$1 the first");
  s=s.replace(ROMAN_COUNT,function(m,w,r){var n=romanNum(r);return n?w+" "+n:m;});
  s=s.replace(ROMAN_NAME,function(m,w,r){var n=romanNum(r);return n&&ORD[n]?w+" the "+ORD[n]:m;});
  return s;
}
function speakable(text,keepNumbers){
  var s=String(text);
  s=s.replace(/_{2,}/g," blank ").replace(/_/g," ");
  s=sayRoman(s);
  if(!keepNumbers&&!RX_MATH.test(s))s=sayYears(s);
  s=s.replace(/(\d)\s*×\s*(\d)/g,"$1 times $2").replace(/×(\d)/g," times $1").replace(/(\d)\s*÷\s*(\d)/g,"$1 divided by $2")
     .replace(/−\s*(\d)/g," minus $1").replace(/\bNo\. (\d)/g,"number $1").replace(/#(\d)/g,"number $1").replace(/\bvs\.?(?=\s)/gi,"versus").replace(/\s&\s/g," and ");
  return s.replace(/\s+/g," ").trim();
}
function say(text,ready,force){
  try{
    if(!window.speechSynthesis||(!opts.read&&!force))return;
    window.speechSynthesis.cancel();
    var u=new SpeechSynthesisUtterance(ready?String(text):speakable(text)), v=currentVoice();
    if(v){u.voice=v;u.lang=v.lang;}
    u.rate=VRATE[opts.vrate===0||opts.vrate===2?opts.vrate:1];
    u.pitch=VPITCH[opts.vpitch===0||opts.vpitch===2?opts.vpitch:1];
    u.onstart=function(){duck(true);};u.onend=u.onerror=function(){duck(false);};
    window.speechSynthesis.speak(u);
  }catch(e){}
}
function voiceSample(){say("This is how I sound. In 1969, people first walked on the Moon.",false,true);}
function nextVoice(){
  if(!voiceList.length)loadVoices();
  if(voiceList.length<2)return;
  var cur=currentVoice(), i=(voiceList.indexOf(cur)+1)%voiceList.length;
  opts.vkey=vkey(voiceList[i]);opts.voice=voiceList[i].name;save("bt-opts",opts);
}
/* ---------- voice settings, from the menu ---------- */
function openVoice(quiet){
  closeMenu();closeHelp();
  if(!quiet)sfx.tap();
  if(!voiceList.length)loadVoices();
  var n=voiceList.length, cur=currentVoice(), at=cur?voiceList.indexOf(cur)+1:0;
  var item=function(label,note,fn,cls){return el("button",{type:"button",class:cls||"",on:{click:function(){fn();save("bt-opts",opts);openVoice(true);voiceSample();}}},[document.createTextNode(label),el("small",{text:note})]);};
  var r=opts.vrate===0||opts.vrate===2?opts.vrate:1, p=opts.vpitch===0||opts.vpitch===2?opts.vpitch:1;
  helpHost=el("div",{class:"sheet help menu voice",role:"dialog","aria-label":"Voice"},[
    el("div",{class:"rtop"},[pic("speaker"),el("h3",{text:"Voice"})]),
    el("p",{class:"status",text:n>1?"Tap a box to change it. You will hear it right away.":n===1?"This device has one voice. Speed and tone still change it. For a better voice, add one in the phone’s Text-to-speech settings.":"This device has no voice to read aloud."}),
    el("div",{class:"mgrid three"},[
      item("Voice",n>1?voiceName(cur)+" · "+at+" of "+n:n===1?voiceName(cur)+" · only one":"None",nextVoice,n>1?"on":""),
      item("Speed",["Slower","Normal","Faster"][r],function(){opts.vrate=r===1?0:r===0?2:1;},r!==1?"on":""),
      item("Tone",["Lower","Normal","Higher"][p],function(){opts.vpitch=p===1?0:p===0?2:1;},p!==1?"on":"")
    ]),
    el("div",{class:"foot"},[
      el("button",{class:"btn ghost",type:"button",text:"Hear it",on:{click:function(){sfx.tap();voiceSample();}}}),
      el("button",{class:"btn","data-focus":true,type:"button",text:"Done",on:{click:function(){hush();closeHelp();openMenu();}}})
    ])
  ]);
  ST.appendChild(helpHost);
}
function speakOnce(ev,text){if(!ev||ev.said===text||!opts.read)return;ev.said=text;setTimeout(function(){if(G.event===ev)say(text);},450);}
function hush(){try{if(window.speechSynthesis)window.speechSynthesis.cancel();}catch(e){}duck(false);}

/* ================= confetti ================= */
var fx=document.getElementById("fx"), fctx=fx.getContext("2d"), parts=[], fxOn=false;
var CONF=["#FF3DBD","#22E3FF","#FFE94A","#4BE39A","#FFFFFF","#B99CFF","#FF9A3D"];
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
  var f=el("div",{class:"flashfx",style:"--fc:"+color});
  ST.appendChild(f);setTimeout(function(){f.remove();},650);
}
function shake(node){
  if(REDUCED||!node||!node.animate)return;
  node.animate([{transform:"translateX(0)"},{transform:"translateX(-7px)"},{transform:"translateX(7px)"},{transform:"translateX(-4px)"},{transform:"translateX(4px)"},{transform:"translateX(0)"}],{duration:360,easing:"ease-out"});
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
  if(aiOff)return "Built-in questions: "+bankLeft()+" you have not seen yet";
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
    "You write questions for a family trivia game played on a TV. Keep every question under 110 characters and every answer choice under 32 characters.",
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
    if(x.cat!==cat||flagged[x.row[0]]||wasSeen("bad",x.row[0])||(!again&&wasSeen("q",x.row[0])))return false;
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
  pull(shiftDiff(diff,skillFor(t)));          // live questions follow the player's Easier or Harder setting too
  if(!q)q=bankTake(t,cat,diff,0);
  if(!q)q=builtin(t,cat,diff);
  if(!q&&loose)["medium","easy","hard"].forEach(pull);
  if(!q&&loose)q=bankTake(t,cat,diff,1)||bankTake(t,cat,diff,2)||bankTake(t,cat,diff,3);
  if(!q&&loose)q=builtin(t,cat,diff,true);      // a repeat beats a dead turn
  if(q){
    markSeen("q",q.q,4000);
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
var PKINDS=["truthKid","truthBig","dareKid","dareBig","chalKid","chalBig","duel","know","vote","draw"];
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
    (kids?"4 lines {\"k\":\"truthKid\",\"t\":\"a truth question for a child 10 or under\"}; 4 lines {\"k\":\"dareKid\",\"t\":\"a silly dare for a child 10 or under\"}; 4 lines {\"k\":\"chalKid\",\"t\":\"a beat-the-clock task for a child 10 or under, such as naming 4 things in an easy category\",\"s\":15}; ":"")+
    "6 lines {\"k\":\"truthBig\",\"t\":\"a truth question for teens and adults\"}; 6 lines {\"k\":\"dareBig\",\"t\":\"a dare for teens and adults\"}; 6 lines {\"k\":\"chalBig\",\"t\":\"a beat-the-clock task, such as naming a number of things in a category or a quick physical feat\",\"s\":20} where s is the seconds allowed, from 10 to 30; "+
    "5 lines {\"k\":\"duel\",\"t\":\"a quick head-to-head contest between two players with an obvious winner\"}; "+
    "8 lines {\"k\":\"know\",\"t\":\"a question about another player that they can answer about themselves, written with {N} where their name goes, such as What is {N}’s favorite pizza topping?\"}; "+
    "8 lines {\"k\":\"vote\",\"t\":\"an ending for the sentence Who is most likely to ..., in lowercase with no question mark\"}; "+
    "8 lines {\"k\":\"draw\",\"t\":\"something a teen or adult could draw with a finger in under a minute for others to guess, one to three words, in lowercase\"}."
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
var DEFAULT_SETUP={rounds:8,final:true,prizes:2,players:[{ch:"🦊",band:"k5",name:""},{ch:"🦖",band:"k5",name:""},{ch:"🐙",band:"k4",name:""},{ch:"🦄",band:"k4",name:""},{ch:"🤖",band:"k3",name:""},{ch:"🐸",band:"k1",name:""}]};
var setup=load("bt-setup",null)||DEFAULT_SETUP;
setup.players.forEach(function(p){        // older saves stored an exact age
  if(!p.band)p.band=bandFor(typeof p.age==="number"?p.age:40).id;
  if(OLD_BANDS[p.band])p.band=OLD_BANDS[p.band];
  if(p.band==="k2")p.band="k3";          // the old 10 to 12 group is part of 11 to 17 now
  if(typeof p.name!=="string")p.name="";
  delete p.age;
});
setup.players.forEach(function(p,i){   // older saves used emoji characters
  if(typeof p.col!=="string")p.col=PCOL[i%PCOL.length];
  if(IC[p.ch]||IMG[p.ch]||["🏈","🏀","⚾","⚽","🏒","🎾","🎳","🧀","🍕","🌮","🍩","🎮","🎸","🥷","⛄","🏆"].indexOf(p.ch)>=0)return;   // this runs before the drawings load, so the new ones are listed by name
  p.ch=CHARS.filter(function(c){return !setup.players.some(function(o){return o.ch===c;});})[0]||CHARS[i%CHARS.length];
});
if(setup.players.length>6)setup.players.length=6;
setup.players.forEach(function(p){var o=OLDCOLS.indexOf(p.col);if(o>=0)p.col=COLORS[o];});   // older saves used the darker colors
var G={phase:"setup",players:[],turn:0,round:1,rounds:8,step:"ready",event:null,extra:false};
var ui={picker:-1,page:1,flipping:false};
var app=document.getElementById("app");
function cur(){return G.players[G.turn];}
function give(p,n){
  var b=p.score;p.score=Math.max(0,p.score+n);
  if(p.score!==b&&G.phase==="play")flyPoints(p,p.score-b);
  var d=p.score-b;
  if(G.phase==="play"&&d)react(p,d);
  if(G.phase==="play"&&d>0){peak(p,"big",d);if(G.event&&G.event.type!=="trivia")bump(p,"games",d);}
  else if(G.phase==="play"&&d<0)bump(p,"lost",-d);
}

function startGame(){
  save("bt-setup",setup);
  G={phase:"play",prizes:typeof setup.prizes==="number"?setup.prizes:2,turn:0,round:1,rounds:setup.rounds,step:"ready",event:null,space:null,extra:false,deck:null,lastGame:null,deal:null,final:null,half:0,tie:null,champ:null,tieDone:false,
     players:setup.players.map(function(p,i){return {ch:p.ch,age:bandById(p.band).age,skill:skillOf(p),name:(p.name||"").trim()||"Player "+(i+1),col:p.col||PCOL[i%PCOL.length],score:0,shown:0,dbl:false,streak:0,cats:[],lastCat:null,badges:[],pows:[],lvl:0,cold:0};})};
  makeTeams();
  ui.page=1;ui.picker=-1;
  sfx.sting();
  if(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches&&!isFull())goFull(true);
  musicRestart(.9);
  beginTurn(true);
  if(!seenRules.walk)openGuide(0);
}

/* ---------- turn flow: deal two cards, pick one ---------- */
/* one shared deck of games, so every game shows up before any repeats */
/* Draw it is in three times, the wheel once */
var GAMES=["draw","plinko","wordp","know","tod","simon","picture","closest","speed","vote","survey","stopc","hilo","bet","challenge","wyr","nobrainer","duel","draw","mystery","wheel","picture","pairs","don","ttt","draw"];
var TWO_OFTEN=.5;
var TWO_GAMES=.3;                 // how often a turn deals two games instead of trivia and a game
function gameOn(g){return !(opts.off&&opts.off[g]);}
function catOn(c){return !(opts.catOff&&opts.catOff[c]);}
function catsOn(){var l=CAT_IDS.filter(catOn);return l.length?l:CAT_IDS.slice();}
function newDeck(last){
  var L=GAMES.filter(gameOn), d, g=0;
  if(!L.length)L=GAMES.slice();
  do{d=shuffle(L);}while(g++<120&&(d[0]===last||d.some(function(x,i){return i>0&&x===d[i-1];})));
  return d;
}
function dealTurn(){
  var P=cur();
  var take=function(){
    var g, n=0;
    do{
      if(!Array.isArray(G.deck)||!G.deck.length)G.deck=newDeck(G.lastGame);
      g=G.deck.shift();
    }while(!gameOn(g)&&n++<80);          // a game switched off since the deck was built is skipped
    G.lastGame=g;return g;
  };
  var game=take();
  /* Most turns: one trivia card and one game. Sometimes: two different games. Never two trivia cards.
     Not twice running for the same player, and not while a double is waiting on a trivia question. */
  var dial=opts.two===0||opts.two===2?opts.two:1;          // Off, Sometimes, Often
  var both=!P.dbl&&(dial===2?Math.random()<TWO_OFTEN:dial===1&&!P.twoLast&&Math.random()<TWO_GAMES);
  P.twoLast=both;
  if(both){
    var g2=take(), n=0;
    while(g2===game&&n++<6)g2=take();
    G.deal=[{t:game},{t:g2}];
  }else{
    var cat, tries=0;
    do{
      if(!Array.isArray(P.cats)||!P.cats.length){P.cats=shuffle(catsOn());if(P.cats.length>1&&P.cats[0]===P.lastCat)P.cats.push(P.cats.shift());}
      cat=P.cats.shift();
    }while(!catOn(cat)&&tries++<40);          // a category switched off since this player's list was built is skipped
    P.lastCat=cat;
    var tri={t:"cat",c:cat}, gm={t:game};
    G.deal=Math.random()<.5?[tri,gm]:[gm,tri];
  }
  G.step="ready";G.event=null;G.space=null;
}
function beginTurn(first){
  dealTurn();
  if(!first)sfx.turn();
  saveGame();
  var t=pk(cur().age);ensureTrivia(t,false);ensureSurveys();ensureParty();
  render();
}
function flipCards(){
  if(G.step!=="ready"||ui.flipping)return;
  var cards=[].slice.call(ST.querySelectorAll(".dcard"));
  sfx.card();
  if(REDUCED||!cards.length||!cards[0].animate){G.step="choose";render();return;}
  ui.flipping=true;
  cards.forEach(function(c,i){c.animate([{transform:"rotateY(0deg)"},{transform:"rotateY(90deg)"}],{duration:170,delay:i*110,easing:"ease-in",fill:"forwards"});});
  setTimeout(function(){
    ui.flipping=false;
    if(G.phase!=="play"||G.step!=="ready")return;
    G.step="choose";render();
    [].slice.call(ST.querySelectorAll(".dcard")).forEach(function(c,i){c.animate([{transform:"rotateY(-90deg)"},{transform:"rotateY(0deg)"}],{duration:200,delay:i*110,easing:"ease-out",fill:"backwards"});});
    sfx.ding();
  },310);
}
function chooseCard(k){
  if(G.step!=="choose"||ui.flipping||!G.deal||!G.deal[k])return;
  var sp=G.deal[k];
  G.space=sp;G.pick=k;G.step="event";G.event=makeEvent(sp.t,sp.c);
  sfx.card();
  render();
}
/* what each card says on the table */
function blurb(sp,P){
  if(sp.t==="cat")return P.dbl?"Double points this turn. A miss still costs half.":small(P)?"Play for 100, 200 or 300.":"Play for 100, 200 or 300. A miss costs half.";
  if(sp.t==="wheel")return G.prizes>0?"Spin for points or the prize bag.":"Spin for up to 300 points.";
  if(sp.t==="plinko"&&G.prizes>0)return "Drop a chip. Win up to 500 or the prize bag.";
  return TYPES[sp.t].d||"";
}
/* what each card is worth, shown on the card */
function worthOf(sp,P){
  if(sp.t==="cat")return P.dbl?"Up to 600":"Up to 300";
  if(sp.t==="nobrainer"&&small(P))return "Win 150";
  var R=RULES[sp.t];return R?R.w:"";
}
/* ---------- save the game at the start of every turn, so a reload picks it back up ---------- */
function saveGame(){
  if(G.phase!=="play"){save("bt-game",null);return;}
  save("bt-game",{at:Date.now(),G:{teams:G.teams?G.teams.map(function(T){return {score:T.score,ptr:T.ptr,badges:T.badges||[],pows:T.pows||[]};}):null,slot:G.slot||0,half:G.half||0,tie:G.tie?1:0,prizes:G.prizes,turn:G.turn,round:G.round,rounds:G.rounds,extra:!!G.extra,deck:G.deck,lastGame:G.lastGame,deal:G.deal,art:Array.isArray(G.art)?G.art:[],
    final:G.final?{stage:G.final.stage,order:G.final.order,i:G.final.i,bids:G.final.bids}:null,
    players:G.players.map(function(p){return {ch:p.ch,age:p.age,skill:skillOf(p),name:p.name,col:p.col,score:p.score,dbl:!!p.dbl,streak:p.streak||0,cats:p.cats||[],lastCat:p.lastCat||null,team:p.team,badges:p.badges||[],pows:p.pows||[],lvl:p.lvl||0,cold:p.cold||0,st:p.st||{}};})}});
}
function catFix(l){var o=[];(Array.isArray(l)?l:[]).forEach(function(c){if(c==="tv")c="movies";if(CATS[c]&&o.indexOf(c)<0)o.push(c);});return o;}
function resumeGame(){
  var s=load("bt-game",null);
  if(!s||!s.G||!Array.isArray(s.G.players)||!s.G.players.length||!(Date.now()-s.at<6*3600*1000))return false;
  var g=s.G;
  G={phase:"play",prizes:typeof g.prizes==="number"?g.prizes:0,turn:Math.max(0,Math.min(g.turn||0,g.players.length-1)),round:g.round||1,rounds:g.rounds||8,step:"ready",event:null,space:null,extra:!!g.extra,
     deck:Array.isArray(g.deck)?g.deck.filter(function(x){return TYPES[x];}):null,lastGame:g.lastGame||null,deal:null,final:null,tie:null,champ:null,tieDone:false,half:g.half===1?1:g.half===2?2:g.half===0?0:((g.round||1)>Math.ceil((g.rounds||8)/2)?2:0),
     players:g.players.map(function(p,i){return {ch:(IC[p.ch]||IMG[p.ch]||CH[p.ch])?p.ch:CHARS[i%CHARS.length],age:typeof p.age==="number"?(p.age===10?14:p.age):40,skill:skillOf(p),name:String(p.name||"Player "+(i+1)),col:p.col||PCOL[i%PCOL.length],score:Math.max(0,Number(p.score)||0),shown:Math.max(0,Number(p.score)||0),
       dbl:!!p.dbl,streak:p.streak||0,cats:catFix(p.cats),lastCat:p.lastCat==="tv"?"movies":p.lastCat||null,
       team:p.team,badges:catFix(p.badges),pows:cleanPows(p.pows),lvl:p.lvl>0?1:p.lvl<0?-1:0,cold:p.cold||0,st:p.st&&typeof p.st==="object"?p.st:{}};})};
  G.teams=null;G.slot=0;G.art=artClean(g.art);
  if(Array.isArray(g.teams)&&g.teams.length>=2&&g.teams.length<=3&&G.players.every(function(p){return p.team>=0&&p.team<g.teams.length;})){
    G.teams=g.teams.map(function(T,t){return {name:TEAMS[t].name,col:TEAMS[t].col,ch:TEAMS[t].ch,score:Math.max(0,Number(T.score)||0),shown:Math.max(0,Number(T.score)||0),badges:catFix(T.badges),pows:cleanPows(T.pows),ptr:Number(T.ptr)||0,members:[]};});
    G.players.forEach(function(p,i){G.teams[p.team].members.push(i);});
    if(G.teams.some(function(T){return !T.members.length;}))G.teams=null;
    else{linkTeams();G.slot=Math.max(0,Math.min(Number(g.slot)||0,turnsPerRound()-1));}
  }
  var tiers={};
  G.players.forEach(function(p){tiers[pk(p.age)]=1;});
  Object.keys(tiers).forEach(function(t){ensureTrivia(t,false);});
  ensureSurveys();ensureParty();
  if(g.final&&Array.isArray(g.final.order)&&g.final.order.length&&g.final.order.every(function(i){return !!G.players[i];})){
    if(g.tie&&tiedTop().length>1){setTie(tiedTop());return true;}
    if(g.final.stage!=="bid"&&g.final.stage!=="ask"){setFinal();return true;}           // a save from before the new final wager
    var bids={};
    Object.keys(g.final.bids||{}).forEach(function(k){var b=g.final.bids[k];if(b&&CATS[b.cat])bids[k]={cat:b.cat,bid:Math.max(0,Number(b.bid)||0)};});
    G.final={stage:g.final.stage,order:g.final.order,i:g.final.i,bids:bids};
    if(!(G.final.i>=0)){
      G.final.i=-1;G.step="event";
      if(G.final.stage==="bid"){G.turn=G.final.order[0];G.event={type:"finalintro"};}
      else{G.turn=G.final.order[G.final.order.length-1];G.event={type:"bidsin"};}
      return true;
    }
    G.final.i--;nextFinal();return true;
  }
  if(g.tie&&tiedTop().length>1){setTie(tiedTop());return true;}
  if(G.half===1){setHalf();return true;}
  var ok=Array.isArray(g.deal)&&g.deal.length===2&&g.deal.every(function(sp){return sp&&(sp.t==="cat"?CATS[sp.c]:TYPES[sp.t]);});
  if(ok)G.deal=g.deal;else dealTurn();
  return true;
}
function makeEvent(t,c){
  var P=cur(), kid=tier(P.age)==="kid";
  if(t==="cat")return {type:"trivia",mode:"normal",cat:c,phase:"pick"};
  if(t==="free")return {type:"trivia",mode:"normal",cat:null,phase:"cat"};
  if(t==="nobrainer")return {type:"trivia",mode:"nobrainer",cat:rnd(catsOn()),phase:"intro"};
  if(t==="bet")return {type:"trivia",mode:"bet",cat:rnd(catsOn()),phase:"pick"};
  if(t==="tod")return {type:"tod",phase:"pick"};
  if(t==="survey")return newSurvey();
  if(t==="picture")return newPicture();
  if(t==="plinko")return {type:"plinko",phase:"aim",pts:0,bag:G.prizes>0};
  if(t==="wheel")return {type:"wheel",phase:"ready",turns:0,segs:wheelSegs()};
  if(t==="hilo")return {type:"hilo",phase:"play",cards:[ri(3,13)],won:0};
  if(t==="pairs")return newPairs(kid);
  if(t==="don")return {type:"don",phase:"play",pot:50,step:0,cards:null,pick:null};
  if(t==="ttt"&&foes(P).length)return {type:"ttt",phase:"pick",opp:null,b:[null,null,null,null,null,null,null,null,null],turn:"X"};
  if((t==="know"||t==="vote"||t==="draw")&&G.players.length<2)t="challenge";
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
  if(t==="draw"){
    pp=kid?null:partyTake("draw");
    return {type:"draw",phase:"eyes",strokes:[],word:pp?pp.t:fresh("draw-"+(kid?"k":"b"),DRAWS[kid?"kid":"big"],function(x){return x;})};
  }
  if(t==="duel"&&foes(P).length){
    pp=partyTake("duel");
    return {type:"duel",phase:"pick",opp:null,text:pp?pp.t:fresh("duel",DUELS,function(x){return x;})};
  }
  if(t==="challenge"||t==="duel"||t==="ttt"){
    pp=partyTake(kid?"chalKid":"chalBig");
    var ch=pp?[pp.t,pp.s||20]:fresh("chal-"+(kid?"kid":"big"),CHALLENGES[kid?"kid":"big"],function(x){return x[0];});
    return {type:"challenge",phase:"show",text:ch[0],secs:ch[1]};
  }
  if(t==="power")return {type:"power",id:grantPower(P)};
  if(t==="mystery")return {type:"mystery",next:Math.random()<.4?"power":fresh("mystery",["plinko","challenge","duel","draw","speed","tod","survey","picture","bet","know","vote","hilo","wordp","simon","stopc","wyr","closest","free","pairs","don","ttt"].filter(function(x){return x==="free"||gameOn(x);}),function(x){return x;})};
  give(P,100);sfx.coin();
  return {type:"start"};
}
function endTurn(){
  stopTimers();closeKbd();closeHelp();
  G.event=null;G.space=null;
  if(G.tie){G.tie=null;G.done=true;G.phase="over";render();return;}
  if(G.final){nextFinal();return;}
  if(G.half===1){G.half=2;beginTurn();return;}
  if(G.extra){G.extra=false;}
  else{
    stepTurn();
    if(G.round>G.rounds){
      G.round=G.rounds;
      if(setup.final!==false){startFinal();return;}
      finishGame();return;
    }
    if(!G.half&&G.round>halfRound()){startHalf();return;}
  }
  beginTurn();
}

/* ---------- trivia ---------- */
function askTrivia(ev,diff,worth){
  var P=cur(), t=pk(P.age);
  ev.snap=snapQ();ev.ask0={diff:diff,worth:worth};        // so a bad question can be taken back
  ev.diff=diff;ev.worth=worth;ev.phase="q";ev.q=null;ev.failed=false;ev.picked=null;ev.locked=null;ev.spoken=false;
  if(ev.mode==="normal"&&P.dbl){ev.worth*=2;ev.doubled=true;P.dbl=false;}
  var ask=ev.mode==="normal"?shiftDiff(diff,P.lvl||0):diff;
  ev.asked=ask;
  ev.q=takeTrivia(t,ev.cat,ask,false);
  ensureTrivia(t,!ev.q);
  if(!ev.q&&!fetching[t]){ev.q=takeTrivia(t,ev.cat,ask,true);if(!ev.q)ev.failed=true;}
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
  ev.picked=choice;ev.right=choice===ev.q.answer;ev.phase="result";tally(P,ev.right);
  if(ev.right)ev.delta=ev.worth;
  else{
    var cost=ev.mode==="nobrainer"?100:(ev.mode==="bet"||ev.mode==="final")?ev.worth:Math.round((ev.doubled?ev.worth/2:ev.worth)/2);
    ev.delta=-((ev.mode!=="final"&&small(P))?0:Math.min(cost,P.score));
  }
  give(P,ev.delta);
  if(ev.right){
    P.streak++;P.cold=0;
    if(P.streak>=3){P.streak=0;ev.hot=true;give(P,100);if(ev.mode!=="final"&&(P.lvl||0)<1){P.lvl=(P.lvl||0)+1;ev.harder=true;}}
    if(ev.mode==="normal")earnBadge(ev,P);
    sfx.good();flash("#4BE39A");cheer(ev.hot||ev.badgeSet||ev.worth>=300?"big":"medium");if(ev.hot||ev.badgeSet)sfx.applause(1.5);
  }else{
    P.streak=0;P.cold=(P.cold||0)+1;
    if(P.cold>=3){P.cold=0;if(ev.mode!=="final"&&(P.lvl||0)>-1){P.lvl=(P.lvl||0)-1;ev.eased=true;}}
    if(ev.mode==="normal"&&ev.q.choices.length>2&&!ev.spy){
      var st=stealerFor(P);
      if(st&&usePower(P,"shield"))ev.shielded=true;          // a shield blocks the steal
      else if(st){ev.stealer=st;ev.stealWorth=Math.round(WORTH[ev.diff]/2);ev.slock=null;ev.spick=null;ev.phase="steal";}
    }
    sfx.bad();flash("#FF5C5C");
  }
  ev.quip=rnd(ev.right?QUIP.good:QUIP.bad);
  if(ev.shielded||ev.badgeSet)render();else renderStage();
  if(!ev.right)shake(ST.querySelector(".stage"));
}
function readQuestion(ev){
  if(!ev.q)return;
  var count=RX_QTY.test(ev.q.q)||RX_MATH.test(ev.q.q);        // "How many..." answers are numbers, not years
  say(speakable(ev.q.q)+" "+ev.q.choices.map(function(c,i){return ev.spy&&ev.spy.indexOf(c)>=0?"":"ABCD".charAt(i)+": "+speakable(c,count)+".";}).filter(Boolean).join(" "),true);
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
  setTimeout(function(){sfx.coin();if(card.id==="jackpot"||card.id==="party"){flash("#FFE94A");cheer("medium");}},350);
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
    var s=W[i], others=rows().filter(function(x){return x!==side(P);});
    ev.phase="done";ev.seg=s;
    if(s.k==="pts"){give(P,s.v);ev.text="You win "+s.v+" points!";ev.mood=s.v>=200?"happy":"idle";}
    else if(s.k==="again"){G.extra=true;ev.text="Extra turn! You go again.";ev.mood="happy";}
    else if(s.k==="double"){P.dbl=true;ev.text="Your next trivia question is worth double.";ev.mood="happy";}
    else if(s.k==="party"){rows().forEach(function(x){give(x,50);});ev.text="Everybody gets 50 points.";ev.mood="happy";}
    else if(s.k==="steal"){
      var top=others.filter(function(x){return !small(x);}).sort(function(a,b){return b.score-a.score;})[0];
      if(top&&top.score>0&&usePower(top,"shield")){give(P,100);ev.blocked=true;ev.text=nm(top)+"’s Shield blocks the steal!";ev.sub="The bank pays you 100 instead.";}
      else if(top&&top.score>0){var amt=Math.min(100,top.score);give(top,-amt);give(P,amt);ev.text="You steal "+amt+" points from "+nm(top)+".";}
      else{give(P,100);ev.text="Nobody has points to steal, so the bank pays you 100.";}
      ev.mood="happy";
    }else if(s.k==="power"){ev.pow=grantPower(P);ev.text=ev.pow?"Power-up: "+POWERS[ev.pow].n+"!":"Hands full! +100 points";ev.sub=ev.pow?POWERS[ev.pow].d+" "+POWERS[ev.pow].how:"You already hold two power-ups, so take 100 points instead.";ev.mood="happy";}
    else if(s.k==="prize"){G.prizes--;ev.text=nm(P)+" picks a prize from the prize bag!";ev.mood="happy";}
    else{ev.text="Plinko! Drop a chip for up to 500.";ev.mood="wow";}
    if(s.k==="prize"){sfx.win();flash("#FFE94A");cheer("big");setTimeout(function(){if(G.event===ev)cheer("big");},700);}
    else if(s.k==="pts"&&s.v>=200||s.k==="party"||s.k==="power"){sfx.good();flash("#FFE94A");cheer(s.v>=300?"big":"medium");}else sfx.ding();
    if(s.k==="power"||ev.blocked)render();else renderStage();
  },REDUCED?250:4500);
}
/* ---------- challenge: beat the clock ---------- */
function stageChallenge(ev,P,body,next){
  body.appendChild(el("p",{class:"kicker",text:ev.phase==="show"?"Beat the clock for 150 points. You get "+ev.secs+" seconds."+(small(P)?"":" Miss it and lose 50."):"Challenge"}));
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
      el("button",{class:"btn ghost",type:"button",text:small(P)?"Missed it":"Missed it −50",on:{click:function(){ev.phase="done";ev.did=false;ev.took=lose(P,50);sfx.bad();renderStage();}}}),
      el("button",{class:"btn",type:"button",text:"Nailed it! +150",on:{click:function(){ev.phase="done";ev.did=true;give(P,150);sfx.good();flash("#4BE39A");cheer("medium");renderStage();}}})
    ]));
  }else{
    body.appendChild(ban(ev.did?"good":"bad",ev.did?"happy":"sad",ev.did?"Challenge beaten. +150 points":"Missed it. "+lossLine(P,ev.took),rnd(ev.did?QUIP.good:QUIP.bad)).box);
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
    getReady(ev,body,"bolt","Speed round: "+S[0],S[1]+" 30 seconds. +25 for each one right"+(small(P)?".":", −25 for each one wrong."),function(){
      ev.phase="run";ev.q=speedQ(ev,P);
      startCount(ev,30,function(){ev.phase="done";give(P,ev.score);if(ev.score>=100){sfx.good();flash("#4BE39A");cheer(ev.score>=200?"big":"medium");}else sfx.sting();renderStage();});
      renderStage();
    });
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
        if(c===q.ans){ev.n++;ev.score=Math.min(300,ev.score+25);sfx.coin();}else{ev.miss=(ev.miss||0)+1;if(!small(P))ev.score=Math.max(0,ev.score-25);sfx.bad();shake(ST.querySelector(".stage"));}
        var nq,guard=0;do{nq=speedQ(ev,P);}while(guard++<5&&JSON.stringify(nq)===JSON.stringify(q));
        ev.q=nq;renderStage();
      }}},[q.picChoices?pic(c):el(ev.mode==="math"?"b":"span",{class:ev.mode==="math"?"":"pname",style:ev.mode==="math"?null:"font-size:1.25em;letter-spacing:.04em",text:c})]));
    });
    body.appendChild(g);
  }else{
    body.appendChild(ban(ev.score>=100?"good":"note",ev.score>=100?"happy":"idle",ev.n+" right"+(ev.miss&&!small(P)?", "+ev.miss+" wrong":"")+". +"+ev.score+" points",ev.score>=300?"Maxed out!":ev.score>=175?"Lightning fast!":"").box);
    body.appendChild(next());
  }
}

/* ---------- word puzzle: guess letters, solve the phrase ---------- */
function stageWordp(ev,P,body,next){
  var letters=ev.phrase.replace(/[^A-Z]/g,"").split(""), over=ev.phase==="done", prize=small(P)?250:Math.max(25,250-25*ev.miss);
  body.appendChild(el("p",{class:"kicker",text:"Clue: "+ev.hint+". Solve it for "+prize+" points. "+(small(P)?"":"Each wrong letter takes 25 off. ")+(ev.max-ev.miss)+" misses left."}));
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
        if(letters.indexOf(ch)>=0){ev.got[ch]=true;sfx.ding();if(letters.every(function(x){return ev.got[x];})){ev.phase="done";ev.won=true;ev.pts=prize;give(P,prize);sfx.good();flash("#4BE39A");cheer("big");}}
        else{ev.miss++;sfx.bad();if(ev.miss>=ev.max){ev.phase="done";ev.won=false;}}
        renderStage();
      }}});
      if(used)b.disabled=true;
      kb.appendChild(b);
    });
    body.appendChild(kb);
  }else{
    body.appendChild(ban(ev.won?"good":"bad",ev.won?"happy":"sad",ev.won?"Solved! +"+ev.pts+" points":"Out of guesses. No points.").box);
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
/* ---------- stop the clock at exactly 5 seconds ---------- */
var clockTimer=0;
function stageStopc(ev,P,body,next){
  body.appendChild(el("p",{class:"kicker",text:"Stop the clock as close to 5.00 seconds as you can. The numbers disappear after 2 seconds. Dead on is 300 points."+(small(P)?"":" More than a second off costs 50.")}));
  if(ev.phase==="ready"){
    body.appendChild(el("p",{class:"bigclock",text:"0.00"}));
    body.appendChild(el("div",{class:"foot",style:"justify-content:center"},[el("button",{class:"btn big",type:"button",text:"Start",on:{click:function(){
      ev.phase="run";ev.t0=Date.now();renderStage();
      clearInterval(clockTimer);
      clockTimer=setInterval(function(){
        if(G.event!==ev||ev.phase!=="run"){clearInterval(clockTimer);return;}
        var t=(Date.now()-ev.t0)/1000, c=document.querySelector(".bigclock");
        if(c)c.textContent=t<2?t.toFixed(2):"?.??";
        if(t>12){clearInterval(clockTimer);ev.got=t;ev.pts=0;ev.took=lose(P,50);ev.phase="done";sfx.bad();renderStage();}
      },40);
    }}})]));
  }else if(ev.phase==="run"){
    body.appendChild(el("p",{class:"bigclock",text:"0.00"}));
    body.appendChild(el("div",{class:"foot",style:"justify-content:center"},[el("button",{class:"btn big",type:"button",text:"Stop!",on:{click:function(){
      clearInterval(clockTimer);
      var t=(Date.now()-ev.t0)/1000, d=Math.abs(t-5);
      ev.got=t;ev.pts=d<=.1?300:d<=.25?250:d<=.5?200:d<=1?150:0;ev.phase="done";
      if(ev.pts)give(P,ev.pts);else ev.took=lose(P,50);
      if(ev.pts){sfx.good();flash("#4BE39A");cheer(ev.pts>=300?"big":"medium");}else sfx.bad();
      renderStage();
    }}})]));
  }else{
    body.appendChild(el("p",{class:"bigclock",text:ev.got.toFixed(2)}));
    body.appendChild(ban(ev.pts?"good":"bad",ev.pts?"happy":"sad","Off by "+Math.abs(ev.got-5).toFixed(2)+" seconds. "+(ev.pts?"+"+ev.pts+" points":lossLine(P,ev.took)),ev.pts>=300?"Bullseye!":"").box);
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
    body.appendChild(two(function(i){ev.actual=i;ev.phase="done";ev.right=i===ev.pred;if(ev.right){give(P,150);sfx.good();flash("#4BE39A");cheer("medium");}else sfx.bad();renderStage();}));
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
        g.appendChild(el("button",{class:"pick",type:"button",style:"--i:"+i,on:{click:function(){ev.who=w;ev.phase="done";give(w,150);sfx.good();flash("#FFE94A");cheer("medium");renderStage();}}},[tok(w),el("span",{class:"pname",text:nm(w)})]));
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
      el("button",{class:"btn",type:"button",text:"Right! +200",on:{click:function(){ev.phase="done";ev.right=true;give(P,200);sfx.good();flash("#4BE39A");cheer("medium");renderStage();}}})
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
    body.appendChild(el("p",{class:"kicker",style:"text-align:center",text:"Tap whoever got the most fingers. They earn 150 points for the honor."}));
    var g=el("div",{class:"grid4"});
    G.players.forEach(function(w,i){
      g.appendChild(el("button",{class:"pick",type:"button",style:"--i:"+i,on:{click:function(){ev.who=w;ev.phase="done";give(w,150);sfx.good();cheer("medium");renderStage();}}},[tok(w),el("span",{class:"pname",text:nm(w)})]));
    });
    body.appendChild(g);
  }else{
    body.appendChild(ban("good","happy","The family has spoken: "+nm(ev.who)+". +150 points").box);
    body.appendChild(next());
  }
}
/* ---------- high or low: call the next card ---------- */
var FACES={11:"J",12:"Q",13:"K",14:"A"};
function stageHilo(ev,P,body,next){
  body.appendChild(el("p",{class:"kicker",text:"Is the next card higher or lower? 100 points for each right call, up to three. Bank it any time. A miss ends it"+(small(P)?", and you keep what you won.":" and you keep only half.")}));
  var row=el("div",{class:"cards"});
  ev.cards.forEach(function(c,i){row.appendChild(el("div",{class:"pcard"+(ev.phase==="done"&&ev.missed&&i===ev.cards.length-1?" bad":""),text:FACES[c]||String(c)}));});
  for(var k=ev.cards.length;k<4;k++)row.appendChild(el("div",{class:"pcard back",text:"?"}));
  body.appendChild(row);
  if(ev.phase==="play"){
    var call=function(hi){return function(){
      var last=ev.cards[ev.cards.length-1], n;
      do{n=ri(2,14);}while(n===last);
      ev.cards.push(n);
      if((n>last)===hi){ev.won+=100;sfx.ding();if(ev.cards.length>=4){ev.phase="done";give(P,ev.won);sfx.good();flash("#4BE39A");cheer("big");}}
      else{ev.missed=true;ev.phase="done";ev.had=ev.won;if(!small(P))ev.won=Math.round(ev.won/2);give(P,ev.won);sfx.bad();}
      renderStage();
      if(ev.missed)shake(ST.querySelector(".stage"));
    };};
    body.appendChild(el("div",{class:"grid2"},[
      el("button",{class:"pick",type:"button",style:"animation:none",on:{click:call(true)}},[pic("up"),el("span",{text:"Higher"})]),
      el("button",{class:"pick",type:"button",style:"animation:none",on:{click:call(false)}},[el("span",{style:"display:grid;transform:rotate(180deg)"},[pic("up")]),el("span",{text:"Lower"})])
    ]));
    body.appendChild(el("div",{class:"foot"},[el("p",{class:"tally",style:"margin-right:auto;align-self:center",text:"Won so far: "+ev.won}),
      ev.won?el("button",{class:"btn",type:"button",text:"Bank "+ev.won,on:{click:function(){ev.banked=true;ev.phase="done";give(P,ev.won);sfx.good();flash("#4BE39A");cheer("medium");renderStage();}}}):null]));
  }else{
    body.appendChild(ban(ev.won>=300?"good":ev.won?"note":"bad",ev.won>=300?"happy":ev.won?"idle":"sad",ev.won>=300?"Three for three! +300 points":ev.banked?"Banked. +"+ev.won+" points":ev.won?(ev.won<ev.had?"A miss. You keep half: +"+ev.won+" points.":"A miss. You keep "+ev.won+" points."):"No luck this time.").box);
    body.appendChild(next());
  }
}

/* ---------- plinko ---------- */
var PK={W:560,H:520,bag:2,slots:[200,300,150,500,150,300,200],slotW:80,top:95,gap:45,rows:8,r:17,pr:7,floor:440}, plinkoRaf=0;
function pkPegs(){
  var a=[];
  for(var r=0;r<PK.rows;r++){
    var odd=r%2===1;
    for(var i=0;i<(odd?7:8);i++)a.push([(odd?40:0)+i*80,PK.top+r*PK.gap]);
  }
  return a;
}
function dropPlinko(ev,fx0){
  if(ev.phase!=="aim")return;
  var P=cur();
  ev.phase="drop";ev.ball={x:Math.min(PK.W-PK.r-4,Math.max(PK.r+4,fx0*PK.W)),y:34,vx:(Math.random()-.5)*.6,vy:0};
  if(CH[P.ch]){ev.img=new Image();ev.img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(chrSvg(P.ch,"happy"));}else if(IMG[P.ch]){ev.img=new Image();ev.img.src=IMG[P.ch];}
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
    if(ev.bag&&ev.slot===PK.bag&&G.prizes>0){        // the BAG slot: a pick from the prize bag, same as the wheel
      ev.prize=true;ev.pts=0;ev.phase="done";G.prizes--;
      sfx.win();flash("#FFE94A");cheer("big");setTimeout(function(){if(G.event===ev)cheer("big");},700);
      renderStage();return;
    }
    ev.pts=PK.slots[ev.slot];ev.phase="done";give(P,ev.pts);
    if(ev.pts>=300){sfx.good();flash("#FFE94A");cheer(ev.pts>=500?"big":"medium");if(ev.pts>=500)sfx.applause(1.5);}else sfx.coin();
    renderStage();
  })();
}
/* ---------- survey ---------- */
function newSurvey(){
  var s=surveyPool.length?surveyPool.shift():fresh("survey",SURVEYS,function(x){return x.q;});
  markSeen("survey",s.q,60);
  ensureSurveys();
  return {type:"survey",q:s.q,answers:s.answers.map(function(a){return {a:a[0],pts:Math.max(50,Math.round(a[1]*5/25)*25),alt:[a[0]].concat(a[2]||[]),open:false,by:null};}),strikes:0,guesser:G.turn,msg:"",over:false,justOpen:-1,justStrike:false};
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
  if(ev.justStrike)shake(ST.querySelector(".stage"));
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
  if(right){give(cur(),ev.pts);sfx.good();flash("#4BE39A");cheer(ev.pts>=250?"big":"medium");}
  else{sfx.bad();flash("#FF5C5C");}
  ev.quip=rnd(right?QUIP.good:QUIP.bad);
  renderStage();
  if(!right)shake(ST.querySelector(".stage"));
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
/* ================= how to play: one rules card per game, shown the first time it comes up ================= */
function small(p){return !p.members&&bandFor(p.age).id==="k1";}                      // the youngest group: never loses points
/* take points away. Returns how many really came off. */
function lose(p,n){if(small(p)||!(n>0))return 0;var t=Math.min(n,p.score);if(t)give(p,-t);return t;}
function lossLine(p,took){return small(p)?"10 and under, so no points lost.":took?"−"+took+" points.":"Nothing to lose at zero.";}
var RULES={
  trivia:{n:"Trivia",e:"question",w:"Up to 300",pen:1,v:2,r:["Pick 100, 200 or 300 points. Bigger means harder.","Right wins it. Wrong costs half, and last place gets to steal it.","Each new category you get right earns a badge. Four badges pay 300 and a power-up.","Three right in a row pays 100 and makes your questions harder."]},
  nobrainer:{n:"No-brainer",e:"🧠",w:"+150 or −100",pen:1,r:["One easy question you should know.","Right wins 150. Wrong costs 100."]},
  bet:{n:"Big bet",e:"🎰",w:"Bet up to 300",pen:1,r:["Bet 100, 200 or 300 before you see the question.","Right wins your bet. Wrong loses it."]},
  tod:{n:"Truth or dare",e:"flame",w:"Up to 250",pen:1,r:["Pick a truth for 150 or a dare for 250.","Do it and the points are yours.","Pass on it and lose 50."]},
  wheel:{n:"Prize wheel",e:"wheel",w:"Up to 300",r:["Spin once. You get whatever it lands on.","Points, a power-up, an extra turn, a steal, double points, Plinko or the prize bag."]},
  challenge:{n:"Challenge",e:"flag",w:"Win 150",pen:1,r:["Do the challenge before the clock runs out.","The family decides if you pulled it off.","Nail it for 150. Miss it and lose 50."]},
  duel:{n:"Showdown",e:"swords",w:"Win 150",v:2,r:["Call out any player you want to take on.","You both do the challenge on the card.","The family taps the winner, who takes 150."]},
  draw:{n:"Draw it",e:"pencil",w:"Win 150",v:2,r:["Everyone else closes their eyes while you see a secret word.","Draw it with your finger. No letters, no numbers, no talking.","A right guess pays you 150 and the guesser 100."]},
  speed:{n:"Speed round",e:"bolt",w:"Up to 300",pen:1,r:["30 seconds of quick questions.","Every right tap is +25. Every wrong tap is −25.","The most you can win is 300."]},
  plinko:{n:"Plinko",e:"plinko",w:"Up to 500",r:["Tap the top of the board to drop your chip.","You win whatever slot it lands in, from 150 up to 500.","When the prize bag is in play, the BAG slot wins a pick from it."]},
  know:{n:"Who knows who",e:"people",w:"Win 200",r:["Guess a fact about another player, out loud.","They tell the truth. Get it right for 200."]},
  vote:{n:"Most likely to",e:"hand",w:"Win 150",r:["On three, everybody points at one person.","Whoever gets the most fingers wins 150."]},
  hilo:{n:"High or low",e:"cardsic",w:"Up to 300",pen:1,r:["Is the next card higher or lower?","Each right call adds 100, up to 300.","Stop any time and keep it all. Miss and you keep only half."]},
  wordp:{n:"Word puzzle",e:"abc",w:"Up to 250",pen:1,r:["Pick letters to solve the phrase. It starts at 250 points.","Every wrong letter takes 25 off the prize.","Run out of misses and you win nothing."]},
  simon:{n:"Copy cat",e:"pads",w:"Up to 300",pen:1,r:["Watch the pads light up, then tap them back in the same order.","Three rounds, 100 points each.","One slip ends it and you keep half."]},
  stopc:{n:"Stop the clock",e:"clock",w:"Up to 300",pen:1,r:["Stop the clock as close to 5.00 seconds as you can.","The numbers hide after 2 seconds.","Dead on wins 300. More than a second off costs 50."]},
  wyr:{n:"Would you rather",e:"scale",w:"Win 150",r:["Guess which one most of the family will pick.","Then everyone votes with their fingers.","Call it right for 150."]},
  closest:{n:"Closest guess",e:"target",w:"Win 150",r:["Everybody says a number out loud, youngest first.","Whoever is closest to the real answer wins 150."]},
  survey:{n:"Survey",e:"📊",w:"Everybody plays",r:["Everybody plays. Take turns naming the most popular answers.","Each answer on the board pays whoever said it.","Three strikes and the round is over."]},
  picture:{n:"Pictures",e:"🖼️",w:"Up to 300",r:["A picture puzzle: a flag, a state, a shadow, a memory test or spot the odd one.","Right wins up to 300. A miss costs nothing."]},
  final:{n:"Final wager",e:"🏆",w:"",gate:false,r:["Everybody bets first. The leader goes first and last place goes last.","Pick one of three categories, then type any bet up to your score.","Then one question each. Right wins your bet, wrong loses it.","A tie at the top goes to one closest-guess question."]}
};
RULES.free={n:"Your pick",e:"⭐",w:"Up to 300",gate:false,pen:1,r:["Choose any category you like."].concat(RULES.trivia.r.slice(1))};
RULES.mystery={n:"Mystery card",e:"question",w:"Surprise",gate:false,r:["It turns into another game or a power-up. Flip it and find out."]};
var seenRules=load("bt-rules",{});
function seenRule(k){return (Number(seenRules[k])||0)>=(RULES[k].v||1);}        // a rule that changed shows itself once more
function ruleKey(ev){
  if(!ev)return null;
  if(ev.type==="finalintro")return "final";
  if(ev.type==="trivia")return ev.mode==="final"?"final":ev.mode==="bet"?"bet":ev.mode==="nobrainer"?"nobrainer":"trivia";
  return RULES[ev.type]?ev.type:null;
}
function ruleText(k){return RULES[k].n+". "+RULES[k].r.join(" ");}
function ruleLines(k){
  var R=RULES[k], box=el("div",{class:"rlines"},R.r.map(function(t,i){return el("p",{},[el("span",{class:"n",text:String(i+1)}),el("span",{text:t})]);}));
  if(R.pen&&G.players.some(small))box.appendChild(el("p",{class:"soft",text:"Players 10 and under never lose points."}));
  return box;
}
/* the first time a game comes up it explains itself inside the card */
function rulesCard(ev,k,body){
  var R=RULES[k];
  body.appendChild(el("div",{class:"rules"},[
    el("div",{class:"rtop"},[pic(R.e),el("h3",{text:"How to play "+R.n}),R.w?el("span",{class:"worth",text:R.w}):null]),
    ruleLines(k)
  ]));
  body.appendChild(el("div",{class:"foot"},[el("button",{class:"btn big",type:"button","data-focus":true,text:"Got it",on:{click:function(){
    seenRules[k]=R.v||1;save("bt-rules",seenRules);ev.shown=false;hush();sfx.tap();renderStage();
  }}})]));
}
/* the ? button on a card, and the menu, open the same words again */
var helpHost=null;
function closeHelp(){if(helpHost){helpHost.remove();helpHost=null;hush();}}
function openHelp(k){
  closeHelp();sfx.tap();
  var R=RULES[k];
  helpHost=el("div",{class:"sheet help",role:"dialog","aria-label":"How to play "+R.n},[
    el("div",{class:"rtop"},[pic(R.e),el("h3",{text:"How to play "+R.n}),R.w?el("span",{class:"worth",text:R.w}):null]),
    ruleLines(k),
    el("div",{class:"foot"},[el("button",{class:"btn big",type:"button",text:"Got it",on:{click:function(){closeHelp();sfx.tap();}}})])
  ]);
  ST.appendChild(helpHost);
  say(ruleText(k));
}
/* the walkthrough: shown before the very first game, and from the menu any time */
var GUIDE=[
  ["Your turn",["Pass the phone to whoever is up.","Flip two cards and pick A or B. Most turns it is trivia or a game. Sometimes it is two games.","Every card shows what it is worth.","Bad trivia question? Tap the flag for a new one. Wrong score? Fix it in the menu."]],
  ["Trivia",["Pick 100, 200 or 300 points. Bigger means harder.","Right wins it. Wrong costs half, and last place gets to steal it for half.","Each new category you get right earns a badge. Four badges pay 300 and a power-up.","Three right in a row pays 100 and makes your questions harder."]],
  ["Games",["Most games pay 150 to 300. Plinko can pay 500.","Some games cost points if you miss or pass. The card tells you.","A new game shows its rules the first time. Tap the ? to see them again."]],
  ["Power-ups",["Win them from the wheel, mystery cards, four badges and halftime. Hold two at most.","Redeal gets you two new cards. Extra turn lets you go again. Tap them after your cards flip.","Spy removes two wrong answers. Tap it on a trivia question.","Shield blocks the next steal against you. It works by itself."]],
  ["Winning",["Scores never drop below zero, and players 10 and under never lose points.","Halftime: everybody plays one closest-guess question, and last place gets a free power-up.","The game ends with a final wager: pick a category and bet your points.","Most points wins. A tie goes to a closest-guess tiebreaker."]]
];
function openGuide(i){
  closeHelp();
  var pg=GUIDE[i], last=i===GUIDE.length-1;
  var done=function(){seenRules.walk=1;save("bt-rules",seenRules);closeHelp();sfx.tap();};
  helpHost=el("div",{class:"sheet help guide",role:"dialog","aria-label":"How to play"},[
    el("div",{class:"rtop"},[logoEl(),el("h3",{text:pg[0]}),el("span",{class:"step",text:(i+1)+" of "+GUIDE.length})]),
    el("div",{class:"rlines"},pg[1].map(function(t,n){return el("p",{},[el("span",{class:"n",text:String(n+1)}),el("span",{text:t})]);})),
    el("div",{class:"foot"},[
      last?null:el("button",{class:"btn ghost",type:"button",text:"Skip",on:{click:done}}),
      i>0?el("button",{class:"btn ghost",type:"button",text:"Back",on:{click:function(){sfx.tap();openGuide(i-1);}}}):null,
      el("button",{class:"btn big",type:"button","data-focus":true,text:last?"Let’s play":"Next",on:{click:last?done:function(){sfx.tap();openGuide(i+1);}}})
    ])
  ]);
  ST.appendChild(helpHost);
  say(pg[0]+". "+pg[1].join(" "));
}
/* timed games wait for "I'm ready", then count 3, 2, 1 */
var readyTimer=0;
function getReady(ev,body,icon,title,line,go){
  if(!ev.cdOn){
    body.appendChild(el("div",{class:"cardface"},[pic(icon),el("h3",{text:title}),el("p",{text:line})]));
    body.appendChild(el("div",{class:"foot"},[el("button",{class:"btn big",type:"button","data-focus":true,text:"I’m ready",on:{click:function(){ev.cdOn=true;ev.cd=3;hush();sfx.tick(false);renderStage();}}})]));
    return;
  }
  body.appendChild(el("div",{class:"cardface"},[pic(icon),el("h3",{text:title}),el("p",{text:line}),el("p",{class:"count ready3",text:String(ev.cd||3)})]));
  if(ev.cdGo)return;
  ev.cdGo=true;
  clearInterval(readyTimer);
  readyTimer=setInterval(function(){
    if(G.event!==ev){clearInterval(readyTimer);return;}
    if(helpHost||menuHost)return;                      // the count waits while the rules or the menu are open
    ev.cd--;
    if(ev.cd<=0){clearInterval(readyTimer);go();return;}
    sfx.tick(ev.cd===1);
    var c=document.querySelector(".ready3");if(c)c.textContent=String(ev.cd);
  },Math.max(50,900*TS));
}
/* ================= step 3: sides (a player, or a team that shares one score), steals, badges, levels ================= */
var TEAMS=[{name:"Red team",col:"#FF5C5C",ch:"e_flame"},{name:"Blue team",col:"#5CA8FF",ch:"e_bolt"},{name:"Green team",col:"#4BE39A",ch:"e_leaf"}];
function teamCount(){var n=setup.teams===3?3:setup.teams===2?2:0;return n&&setup.players.length>=n?n:0;}
/* every player on a real team, and no team left empty */
function fixTeams(){
  var n=teamCount();if(!n)return;
  setup.players.forEach(function(p,i){if(!(p.team>=0&&p.team<n))p.team=i%n;});
  for(var t=0;t<n;t++){
    if(setup.players.some(function(p){return p.team===t;}))continue;
    var counts=[];for(var k=0;k<n;k++)counts.push(setup.players.filter(function(p){return p.team===k;}).length);
    var big=counts.indexOf(Math.max.apply(null,counts));
    setup.players.filter(function(p){return p.team===big;}).pop().team=t;
  }
}
/* in team mode a player's score IS the team's score, so the rest of the game needs no special cases */
function linkTeams(){
  if(!G.teams)return;
  G.players.forEach(function(p){
    var T=G.teams[p.team];
    Object.defineProperty(p,"score",{get:function(){return T.score;},set:function(v){T.score=v;},enumerable:true,configurable:true});
    Object.defineProperty(p,"shown",{get:function(){return T.shown;},set:function(v){T.shown=v;},enumerable:true,configurable:true});
  });
}
function makeTeams(){
  var n=teamCount();G.teams=null;G.slot=0;
  if(!n)return;
  fixTeams();
  G.teams=[];
  for(var t=0;t<n;t++)G.teams.push({name:TEAMS[t].name,col:TEAMS[t].col,ch:TEAMS[t].ch,score:0,shown:0,badges:[],pows:[],ptr:0,members:[]});
  G.players.forEach(function(p,i){p.team=setup.players[i].team;G.teams[p.team].members.push(i);});
  linkTeams();
  G.turn=G.teams[0].members[0];
}
function rows(){return G.teams||G.players;}                       // what the score list shows
function side(p){return G.teams&&!p.members?G.teams[p.team]:p;}   // who a player scores for
function rowOf(x){return G.teams?(x.members?G.teams.indexOf(x):x.team):G.players.indexOf(x);}
function teamUp(T){return G.players[T.members[T.ptr%T.members.length]];}   // whose turn it is next on a team
function turnsPerRound(){
  if(!G.teams)return G.players.length;
  var m=0;G.teams.forEach(function(T){m=Math.max(m,T.members.length);});
  return m*G.teams.length;
}
function lastTurnOfRound(){return G.teams?G.slot===turnsPerRound()-1:G.turn===G.players.length-1;}
/* teams take turns, and teammates take turns inside the team */
function stepTurn(){
  if(!G.teams){G.turn++;if(G.turn>=G.players.length){G.turn=0;G.round++;}return;}
  var k=G.teams.length;
  G.teams[G.slot%k].ptr++;G.slot++;
  if(G.slot>=turnsPerRound()){G.slot=0;G.round++;}
  G.turn=G.players.indexOf(teamUp(G.teams[G.slot%k]));
}
function foes(P){return G.players.filter(function(x){return x!==P&&side(x)!==side(P);});}
/* who gets the steal after a miss: last place, or for a question from the youngest group only the next-youngest player */
function stealerFor(P){
  var mine=side(P), R=rows(), n=R.length, cand=R.filter(function(x){return x!==mine;});
  if(!cand.length)return null;
  if(small(P)){
    var young=foes(P).sort(function(a,b){return a.age-b.age||a.score-b.score;});
    return young.length?side(young[0]):null;
  }
  var me=rowOf(mine);
  cand.sort(function(a,b){return a.score-b.score||((rowOf(a)-me+n)%n)-((rowOf(b)-me+n)%n);});
  return cand[0];
}
/* a right answer in a new category earns its badge; four badges pay 300 and a power-up */
function earnBadge(ev,P){
  var S=side(P);
  if(!Array.isArray(S.badges))S.badges=[];
  if(!ev.cat||S.badges.indexOf(ev.cat)>=0)return;
  S.badges.push(ev.cat);ev.badge=S.badges.length;bump(P,"badges");
  if(S.badges.length>=4){S.badges=[];ev.badgeSet=true;give(P,300);ev.pow=grantPower(P);}
}
/* three right in a row makes questions a notch harder, three misses a notch easier. The points stay the same. */
function shiftDiff(d,lvl){
  var D=["easy","medium","hard"], i=D.indexOf(d);
  return D[Math.max(0,Math.min(2,i+(lvl>0?1:lvl<0?-1:0)))];
}
function answerSteal(choice){
  var ev=G.event;
  if(!ev||ev.phase!=="steal"||ev.slock!==null||choice===ev.picked)return;
  ev.slock=choice;hush();
  var wait=REDUCED?150:1000;
  sfx.drum(wait/1000);
  renderStage();
  setTimeout(function(){
    if(G.event!==ev||ev.phase!=="steal")return;
    ev.spick=choice;ev.stole=choice===ev.q.answer;ev.phase="result";
    if(ev.stole){give(ev.stealer,ev.stealWorth);bump(ev.stealer,"steals");sfx.good();flash("#4BE39A");cheer("medium");}
    else{sfx.bad();flash("#FF5C5C");}
    renderStage();
  },wait);
}
function skipSteal(){var ev=G.event;if(!ev||ev.phase!=="steal"||ev.slock!==null)return;ev.phase="result";ev.noSteal=true;sfx.tap();renderStage();}
/* ---------- showdown: call out any player, the family taps the winner ---------- */
function stageDuel(ev,P,body,next){
  if(ev.phase==="pick"){
    body.appendChild(el("p",{class:"kicker",text:"Showdown! Winner takes 150 points."}));
    body.appendChild(el("p",{class:"prompt",text:nm(P)+", who do you want to take on?"}));
    var g=el("div",{class:"grid4"});
    foes(P).forEach(function(w,i){
      g.appendChild(el("button",{class:"pick",type:"button",style:"--i:"+i,on:{click:function(){ev.opp=w;ev.phase="show";sfx.sting();renderStage();}}},[tok(w),el("span",{class:"pname",text:nm(w)})]));
    });
    body.appendChild(g);
    return;
  }
  body.appendChild(el("p",{class:"kicker",text:nm(P)+" versus "+nm(ev.opp)+". Winner takes 150 points."}));
  body.appendChild(el("p",{class:"prompt",text:ev.text}));
  if(ev.phase==="show"){
    body.appendChild(el("p",{class:"kicker",style:"text-align:center",text:"Tap the winner"}));
    var mk=function(who,i){return el("button",{class:"pick",type:"button",style:"--i:"+i,on:{click:function(){ev.winner=who;ev.phase="done";give(who,150);sfx.good();flash("#FFE94A");cheer("medium");renderStage();}}},[tok(who),el("span",{class:"pname",text:nm(who)})]);};
    body.appendChild(el("div",{class:"vs"},[mk(P,0),el("b",{text:"VS"}),mk(ev.opp,1)]));
  }else{
    body.appendChild(ban("good","happy",nm(ev.winner)+" wins the showdown. +150 points").box);
    body.appendChild(next());
  }
}

/* ================= step 4: power-ups, halftime, the final wager, the tiebreaker ================= */
IC.eye=['<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="2.8"/>'];
IC.again=['<path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20.5 3.5V9H15"/>'];
IC.redeal=['<rect x="3.5" y="6.5" width="9" height="12.5" rx="1.6" transform="rotate(-10 8 12.75)"/><rect x="11.5" y="5" width="9" height="12.5" rx="1.6" transform="rotate(10 16 11.25)"/>'];
IC.shield=['<path d="M12 2.5l8 3v6.2c0 4.6-3.2 8.2-8 9.8-4.8-1.6-8-5.2-8-9.8V5.5z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>'];
TYPES.power={n:"Power-up",e:"bolt"};
TYPES.half={n:"Halftime",e:"clock"};
TYPES.tiebreak={n:"Tiebreaker",e:"target"};
TYPES.bid={n:"Final wager",e:"🏆"};
TYPES.bidsin={n:"Final wager",e:"🏆"};
var POWERS={
  redeal:{n:"Redeal",ic:"redeal",d:"Throw back both cards and get two new ones.",how:"Tap it after your cards flip."},
  extra:{n:"Extra turn",ic:"again",d:"Go again right after this turn.",how:"Tap it after your cards flip."},
  spy:{n:"Spy",ic:"eye",d:"Removes two wrong answers from a trivia question.",how:"Tap it when the question is up."},
  shield:{n:"Shield",ic:"shield",d:"Blocks the next steal against you.",how:"It works by itself."}
};
var POWER_IDS=["redeal","extra","spy","shield"];
function powsOf(x){var S=side(x);if(!Array.isArray(S.pows))S.pows=[];return S.pows;}
function hasPower(x,id){return powsOf(x).indexOf(id)>=0;}
function usePower(x,id){var a=powsOf(x), i=a.indexOf(id);if(i<0)return false;a.splice(i,1);return true;}
/* hand out a power-up, one they don't already hold when there is one. Two is the most anyone holds: after that it pays 100 instead. */
function grantPower(x){
  var a=powsOf(x);
  if(a.length>=2){give(side(x),100);return null;}
  var pool=POWER_IDS.filter(function(id){return a.indexOf(id)<0;});
  var id=rnd(pool.length?pool:POWER_IDS);
  a.push(id);bump(x,"pows");return id;
}
function powLine(id){return id?"Power-up won: "+POWERS[id].n+". "+POWERS[id].d:"Already holding two power-ups, so +100 points instead.";}
function powsEl(x){
  var a=x.pows||[];
  return a.length?el("span",{class:"pws","aria-label":"Power-ups: "+a.map(function(id){return POWERS[id].n;}).join(", ")},a.map(function(id){return el("span",{class:"pw"},[icon(POWERS[id].ic)]);})):null;
}
function powerFace(id,title){
  var W=POWERS[id];
  return el("div",{class:"cardface power"},[el("span",{class:"pwbig"},[icon(W.ic)]),el("h3",{text:title}),el("p",{text:W.d+" "+W.how})]);
}
function powBtn(id,fn,off,label){
  var b=el("button",{class:"btn pow",type:"button","aria-label":"Use "+POWERS[id].n,on:{click:fn}},[icon(POWERS[id].ic),document.createTextNode(label||POWERS[id].n)]);
  if(off)b.disabled=true;
  return b;
}
function cleanPows(a){return Array.isArray(a)?a.filter(function(id){return !!POWERS[id];}).slice(0,2):[];}
/* the power-ups the player can use at the table */
function powerBar(P){
  return powsOf(P).filter(function(id){return id==="redeal"||id==="extra";}).map(function(id){return powBtn(id,id==="redeal"?useRedeal:useExtra,id==="extra"&&G.extra);});
}
/* redeal and extra turn are played from the table, after the cards flip */
function useRedeal(){
  var P=cur();
  if(G.phase!=="play"||G.step!=="choose"||G.event||ui.flipping||!usePower(P,"redeal"))return;
  dealTurn();saveGame();
  ensureTrivia(pk(P.age),false);
  toast("Redeal! Two new cards.");
  render();flipCards();
}
function useExtra(){
  var P=cur();
  if(G.phase!=="play"||G.step!=="choose"||G.event||G.extra||!usePower(P,"extra"))return;
  G.extra=true;saveGame();sfx.ding();
  toast(nm(P)+" goes again after this turn.");
  render();
}
/* spy: two wrong answers come off the question */
function useSpy(){
  var ev=G.event, P=cur();
  if(!ev||ev.type!=="trivia"||ev.phase!=="q"||!ev.q||ev.locked!==null||ev.spy||ev.q.choices.length<4||!usePower(P,"spy"))return;
  ev.spy=shuffle(ev.q.choices.filter(function(c){return c!==ev.q.answer;})).slice(0,2);
  sfx.sting();render();
}
function stagePower(ev,P,body,next){
  if(ev.id)body.appendChild(powerFace(ev.id,"Power-up: "+POWERS[ev.id].n));
  else body.appendChild(el("div",{class:"cardface"},[pic("bolt"),el("h3",{text:"Hands full"}),el("p",{text:nm(side(P))+" already holds two power-ups, so take 100 points instead."})]));
  body.appendChild(next());
}

/* ---------- who is on top, and who is at the bottom ---------- */
function names(list){
  var n=list.map(nm);
  return n.length<2?n.join(""):n.slice(0,-1).join(", ")+" and "+n[n.length-1];
}
function tiedTop(){
  var R=rows(), best=Math.max.apply(null,R.map(function(x){return x.score;}));
  return R.filter(function(x){return x.score===best;});
}
function tiedLast(){
  var R=rows(), low=Math.min.apply(null,R.map(function(x){return x.score;}));
  return R.filter(function(x){return x.score===low;});
}
function closestQ(){var cl=fresh("closest",CLOSEST,function(x){return x[0];});return {q:cl[0],ans:cl[1]};}

/* ---------- halftime: standings, one closest guess for everybody, a free power-up for last place ---------- */
function halfRound(){return Math.ceil(G.rounds/2);}
function setHalf(){
  var c=closestQ();
  G.half=1;G.step="event";G.space=null;G.deal=null;
  if(!G.teams){var rk=ranks();G.players.forEach(function(p,i){stat(p).half=rk[i];});}      // for the comeback award
  G.event={type:"half",phase:"show",q:c.q,ans:c.ans};
}
function startHalf(){
  setHalf();saveGame();
  sfx.sting();sfx.applause(1.4);cheer("medium");
  render();
}
function halfLead(){
  var T=tiedTop(), R=rows();
  if(!T[0].score)return "Nobody is on the board yet.";
  if(T.length===R.length)return "All tied up at "+T[0].score+" points.";
  if(T.length>1)return names(T)+" are tied for the lead at "+T[0].score+".";
  return nm(T[0])+" leads with "+T[0].score+" points.";
}
function stageHalf(ev,body,next){
  var go=function(ph){return function(){ev.phase=ph;ev.shown=false;sfx.tap();renderStage();};};
  if(ev.phase==="show"){
    body.appendChild(el("div",{class:"cardface"},[pic("clock"),el("h3",{text:"Halftime!"}),el("p",{class:"lead",text:halfLead()}),
      el("p",{text:"Next: one closest-guess question for everybody, worth 150. Then last place gets a free power-up."})]));
    body.appendChild(el("div",{class:"foot"},[el("button",{class:"btn big",type:"button","data-focus":true,text:"Let’s go",on:{click:go("ask")}})]));
    return;
  }
  if(ev.phase==="gift"){
    var g=ev.gifts;
    if(g.length===1&&g[0].id)body.appendChild(powerFace(g[0].id,nm(g[0].who)+" gets a "+POWERS[g[0].id].n));
    else{
      var box=el("div",{class:"cardface gifts"},[pic("bolt"),el("h3",{text:g.length===rows().length&&g.length>1?"A power-up for everybody":g.length>1?"Tied for last":"Last place"})]);
      g.forEach(function(x){box.appendChild(el("p",{},[el("b",{text:nm(x.who)+": "}),document.createTextNode(x.id?POWERS[x.id].n+". "+POWERS[x.id].d:"already holds two power-ups, so +100 points.")]));});
      body.appendChild(box);
    }
    body.appendChild(next("Back to the game"));
    return;
  }
  body.appendChild(el("p",{class:"kicker",text:"Halftime question. Everybody plays. Closest guess wins 150 points."}));
  body.appendChild(el("p",{class:"prompt",text:ev.q}));
  if(ev.phase==="ask"){
    body.appendChild(el("p",{class:"kicker",style:"text-align:center",text:"Everyone says a number out loud, youngest first. No changing it."}));
    body.appendChild(el("div",{class:"foot"},[el("button",{class:"btn",type:"button","data-focus":true,text:"Show the answer",on:{click:function(){ev.phase="reveal";sfx.sting();renderStage();}}})]));
    return;
  }
  body.appendChild(el("p",{class:"bigclock",style:"font-size:3.6em",text:ev.ans.toLocaleString("en-US")}));
  if(ev.phase==="reveal"){
    body.appendChild(el("p",{class:"kicker",style:"text-align:center",text:"Who was closest?"}));
    var grid=el("div",{class:"grid4"});
    G.players.forEach(function(w,i){
      grid.appendChild(el("button",{class:"pick",type:"button",style:"--i:"+i,on:{click:function(){ev.who=w;ev.phase="won";give(w,150);sfx.good();flash("#FFE94A");cheer("medium");renderStage();}}},[tok(w),el("span",{class:"pname",text:nm(w)})]));
    });
    body.appendChild(grid);
    return;
  }
  body.appendChild(ban("good","happy",nm(ev.who)+" was closest. +150 points").box);
  body.appendChild(el("div",{class:"foot"},[el("button",{class:"btn",type:"button","data-focus":true,text:"Free power-up",on:{click:function(){
    ev.gifts=tiedLast().map(function(x){return {who:x,id:grantPower(x)};});
    ev.phase="gift";ev.shown=false;sfx.sting();flash("#22E3FF");render();
  }}})]));
}

/* ---------- the final wager: leader bets first, last place bets last, then one question each ---------- */
function finalRep(x){return x.members?teamUp(x):x;}                  // who plays the final for a side
function setFinal(){
  var R=rows().slice().sort(function(a,b){return b.score-a.score||rowOf(a)-rowOf(b);});
  G.final={stage:"bid",order:R.map(function(x){return G.players.indexOf(finalRep(x));}),i:-1,bids:{}};
  G.turn=G.final.order[0];G.step="event";G.space=null;G.deal=null;G.event={type:"finalintro"};
}
function startFinal(){setFinal();saveGame();sfx.sting();render();}
function nextFinal(){
  var F=G.final, n=F.order.length;
  F.i++;G.step="event";G.space=null;
  if(F.stage==="bid"&&F.i>=n){
    F.stage="ask";F.i=-1;G.turn=F.order[n-1];G.event={type:"bidsin"};
    saveGame();sfx.sting();render();return;
  }
  if(F.stage==="bid"){
    G.turn=F.order[F.i];
    G.event={type:"bid",phase:"cat",cats:shuffle(catsOn()).slice(0,3),cat:null,text:""};
    saveGame();sfx.card();render();return;
  }
  if(F.i>=n){finishGame();return;}
  G.turn=F.order[n-1-F.i];                                            // questions run the other way: last place first
  var P=cur(), b=F.bids[rowOf(side(P))]||{cat:rnd(catsOn()),bid:0};
  G.event={type:"trivia",mode:"final",cat:b.cat,phase:"go",bid:b.bid,fdiff:(P.lvl||0)>0?"hard":"medium"};
  saveGame();
  ensureTrivia(pk(P.age),false);
  sfx.card();render();
}
function bidCap(P){return Math.max(100,P.score);}
function lockBid(){
  var ev=G.event, P=cur();
  if(!ev||ev.type!=="bid"||ev.phase!=="amount"||!G.final)return;
  var bid=Math.max(0,Math.min(bidCap(P),Number(ev.text)||0));
  G.final.bids[rowOf(side(P))]={cat:ev.cat,bid:bid};peak(P,"bet",bid);
  sfx.ding();flash("#FFE94A");
  endTurn();
}
function stageBid(ev,P,body){
  var S=side(P), cap=bidCap(P);
  if(ev.phase==="cat"){
    body.appendChild(el("p",{class:"kicker",text:nm(S)+" has "+S.score+" points. "+(G.teams?nm(P)+" answers. ":"")+"Pick the category for your final question."}));
    var g=el("div",{class:"grid3"});
    ev.cats.forEach(function(c,i){
      g.appendChild(el("button",{class:"pick",type:"button",style:"--i:"+i,on:{click:function(){ev.cat=c;ev.phase="amount";ev.text="";ev.shown=false;sfx.tap();renderStage();}}},[pic(CATS[c].e),el("span",{text:CATS[c].n})]));
    });
    body.appendChild(g);
    return;
  }
  var num=el("p",{class:"bidnum","aria-live":"polite",text:ev.text||"0"});
  var show=function(){num.textContent=ev.text||"0";};
  var key=function(d){
    var t=(ev.text||"")+d;
    t=String(Math.min(cap,Number(t)||0));
    ev.text=t==="0"?"":t;sfx.tap();show();
  };
  var pad=el("div",{class:"keypad"});
  "123456789".split("").forEach(function(d){pad.appendChild(el("button",{type:"button",text:d,on:{click:function(){key(d);}}}));});
  pad.appendChild(el("button",{type:"button",class:"wide",text:"Delete",on:{click:function(){ev.text=(ev.text||"").slice(0,-1);sfx.tap();show();}}}));
  pad.appendChild(el("button",{type:"button",text:"0",on:{click:function(){key("0");}}}));
  pad.appendChild(el("button",{type:"button",class:"wide",text:"All in",on:{click:function(){ev.text=String(cap);sfx.tap();show();}}}));
  var left=el("div",{class:"side"},[
    el("p",{class:"kicker",text:CATS[ev.cat].n+". "+nm(S)+" has "+S.score+" points."}),
    el("p",{class:"prompt left",text:"How much do you bet?"}),
    num,
    el("p",{class:"kicker",text:"Any number from 0 to "+cap+". Right wins it, wrong loses it."}),
    el("div",{class:"foot"},[
      el("button",{class:"btn ghost",type:"button",text:"Back",on:{click:function(){ev.phase="cat";ev.shown=false;sfx.tap();renderStage();}}}),
      el("button",{class:"btn big",type:"button","data-focus":true,text:"Lock it in",on:{click:lockBid}})
    ])
  ]);
  body.appendChild(el("div",{class:"split bidbox"},[left,pad]));
}

/* ---------- a tie at the top goes to one closest-guess question ---------- */
function setTie(T){
  var c=closestQ();
  G.champ=null;G.tie={rows:T.map(rowOf)};G.step="event";G.space=null;G.deal=null;
  G.event={type:"tiebreak",phase:"ask",q:c.q,ans:c.ans};
}
function finishGame(){
  var T=tiedTop();
  if(T.length>1&&!G.tieDone){setTie(T);saveGame();sfx.sting();render();return;}
  G.done=true;G.phase="over";render();
}
function stageTie(ev,body,next){
  var T=G.tie.rows.map(function(i){return rows()[i];}), who=names(T);
  body.appendChild(el("p",{class:"kicker",text:"Tiebreaker! "+who+" are tied at "+T[0].score+". Closest guess wins the game."}));
  body.appendChild(el("p",{class:"prompt",text:ev.q}));
  if(ev.phase==="ask"){
    body.appendChild(el("p",{class:"kicker",style:"text-align:center",text:"Only "+who+" guess. Say a number out loud. No changing it."}));
    body.appendChild(el("div",{class:"foot"},[el("button",{class:"btn",type:"button","data-focus":true,text:"Show the answer",on:{click:function(){ev.phase="reveal";sfx.sting();renderStage();}}})]));
    return;
  }
  body.appendChild(el("p",{class:"bigclock",style:"font-size:3.6em",text:ev.ans.toLocaleString("en-US")}));
  if(ev.phase==="reveal"){
    body.appendChild(el("p",{class:"kicker",style:"text-align:center",text:"Who was closest?"}));
    var g=el("div",{class:"grid4"});
    T.forEach(function(w,i){
      g.appendChild(el("button",{class:"pick",type:"button",style:"--i:"+i,on:{click:function(){ev.who=w;ev.phase="done";G.champ=rowOf(w);G.tieDone=true;sfx.good();flash("#FFE94A");cheer("big");renderStage();}}},[tok(w),el("span",{class:"pname",text:nm(w)})]));
    });
    body.appendChild(g);
    return;
  }
  body.appendChild(ban("good","happy",nm(ev.who)+" wins the tiebreaker!").box);
  body.appendChild(next("See the winner"));
}
/* ================= step 5: bad question, fix a score, awards, hall of fame, prize order ================= */
/* ---------- numbers kept per player, for the awards ---------- */
function stat(p){if(!p.st||typeof p.st!=="object")p.st={};return p.st;}
function bump(p,k,n){if(!p||p.members)return;var s=stat(p);s[k]=(s[k]||0)+(n===undefined?1:n);}
function peak(p,k,n){if(!p||p.members)return;var s=stat(p);if(!(s[k]>=n))s[k]=n;}
function tally(P,right){
  var s=stat(P);
  s.asked=(s.asked||0)+1;
  if(right){s.right=(s.right||0)+1;s.run=(s.run||0)+1;peak(P,"streak",s.run);}
  else s.run=0;
}

/* ---------- bad question: put everything back and deal a new one, no penalty ---------- */
var flagged={};                                      // questions thrown out tonight
function snapQ(){
  return {rows:rows().map(function(x){return {score:x.score,badges:(x.badges||[]).slice(),pows:(x.pows||[]).slice()};}),
    players:G.players.map(function(p){return {streak:p.streak||0,cold:p.cold||0,lvl:p.lvl||0,dbl:!!p.dbl,st:JSON.stringify(p.st||{})};})};
}
function restoreQ(s){
  G.players.forEach(function(p,i){var o=s.players[i];if(!o)return;p.streak=o.streak;p.cold=o.cold;p.lvl=o.lvl;p.dbl=o.dbl;try{p.st=JSON.parse(o.st);}catch(e){p.st={};}});
  rows().forEach(function(x,i){var o=s.rows[i];if(!o)return;x.score=o.score;x.shown=o.score;x.badges=o.badges.slice();x.pows=o.pows.slice();});
}
function canFlag(ev){
  return !!ev&&ev.type==="trivia"&&!!ev.q&&!!ev.snap&&!(ev.phase==="q"&&ev.locked!==null)&&!(ev.phase==="steal"&&ev.slock!==null)&&(ev.phase==="q"||ev.phase==="steal"||ev.phase==="result");
}
function badQuestion(kind){
  var ev=G.event;
  closeHelp();
  if(!canFlag(ev))return;
  hush();
  flagged[ev.q.q]=1;
  markSeen("q",ev.q.q,4000);
  if(kind==="wrong")markSeen("bad",ev.q.q,400);       // a wrong answer never comes back
  restoreQ(ev.snap);
  var a=ev.ask0;
  ["right","delta","hot","harder","eased","badge","badgeSet","pow","stealer","stealWorth","slock","spick","stole","noSteal","shielded","spy","quip","said","doubled"].forEach(function(k){delete ev[k];});
  ev.shown=false;
  [].forEach.call(ST.querySelectorAll(".fly"),function(f){f.remove();});
  askTrivia(ev,a.diff,a.worth);
  render();
  toast("New question. No penalty.");
}
function openBad(){
  var ev=G.event;
  if(!canFlag(ev))return;
  closeHelp();sfx.tap();hush();
  var item=function(label,note,kind){return el("button",{type:"button",on:{click:function(){badQuestion(kind);}}},[document.createTextNode(label),el("small",{text:note})]);};
  helpHost=el("div",{class:"sheet help menu bad",role:"dialog","aria-label":"Bad question"},[
    el("div",{class:"rtop"},[pic("flag"),el("h3",{text:"Bad question?"})]),
    el("p",{class:"status",text:"Pick one and a new question is dealt. No penalty: any points this question moved go back."}),
    el("div",{class:"mgrid two"},[item("Wrong answer","The game got it wrong","wrong"),item("Seen it before","We already had this one","seen")]),
    el("div",{class:"foot"},[el("button",{class:"btn ghost",type:"button",text:"Never mind",on:{click:function(){closeHelp();sfx.tap();}}})])
  ]);
  ST.appendChild(helpHost);
}

/* ---------- fix a score, from the menu ---------- */
function fixScore(x,d){
  var b=x.score;
  x.score=Math.max(0,x.score+d);x.shown=x.score;
  var s=load("bt-game",null), i=rowOf(x), real=x.score-b;
  if(s&&s.G&&real){                                   // keep the saved game in step, so a reload does not undo the fix
    var list=s.G.teams||s.G.players;
    if(list&&list[i]){list[i].score=Math.max(0,(Number(list[i].score)||0)+real);save("bt-game",s);}
  }
  var rk=ranks();
  rows().forEach(function(r,k){
    var sc=ST.querySelector('.scores [data-sc="'+k+'"]'), rn=ST.querySelector('.scores [data-rk="'+k+'"]');
    if(sc)sc.textContent=String(r.score);if(rn)rn.textContent=String(rk[k]);
  });
}
/* confetti sits on top of everything, so clear it before a sheet people need to read */
function calm(){parts.length=0;}
function openFix(){calm();
  closeMenu();closeHelp();sfx.tap();
  var grid=el("div",{class:"fixgrid"});
  rows().forEach(function(x){
    var num=el("b",{class:"fixnum",text:String(x.score)});
    var b=function(d){return el("button",{type:"button","aria-label":(d>0?"Add ":"Take off ")+Math.abs(d)+" for "+nm(x),text:(d>0?"+":"−")+Math.abs(d),on:{click:function(){fixScore(x,d);num.textContent=String(x.score);sfx.tap();}}});};
    grid.appendChild(el("div",{class:"fixrow",style:"--pc:"+x.col},[el("span",{class:"who"},[tok(x),el("span",{class:"ag",text:nm(x)})]),b(-100),b(-25),num,b(25),b(100)]));
  });
  helpHost=el("div",{class:"sheet help fix",role:"dialog","aria-label":"Fix a score"},[
    el("div",{class:"rtop"},[logoEl(),el("h3",{text:"Fix a score"})]),
    grid,
    el("div",{class:"foot"},[el("button",{class:"btn big",type:"button","data-focus":true,text:"Done",on:{click:function(){closeHelp();sfx.tap();}}})])
  ]);
  ST.appendChild(helpHost);
}

/* ---------- how the game ended: the order, the winner, and who picks from the prize bag first ---------- */
function youngest(x){return x.members?Math.min.apply(null,x.members.map(function(m){return G.players[m].age;})):x.age;}
function endInfo(){
  var R=rows();
  var ranked=R.slice().sort(function(a,b){return b.score-a.score||youngest(a)-youngest(b)||rowOf(a)-rowOf(b);});   // a tie lets the youngest pick first
  var best=ranked[0].score, champs=ranked.filter(function(p){return p.score===best;});
  var C=G.champ!==null&&G.champ!==undefined?R[G.champ]:null, broke=!!(C&&C.score===best&&champs.length>1);       // the tiebreaker picked one winner
  if(broke){champs=[C];ranked.splice(ranked.indexOf(C),1);ranked.unshift(C);}
  var place=ranked.map(function(p){return 1+ranked.filter(function(x){return x.score>p.score;}).length+(broke&&p.score===best&&p!==C?1:0);});
  return {ranked:ranked,best:best,champs:champs,broke:broke,C:C,place:place,
    tied:place.some(function(v,i){return i>0&&v===place[i-1];})};
}

/* ---------- awards: one for every player ---------- */
var AWARDS=[
  ["Brainiac","sci",function(s){return s.right>=3?[s.right,s.right+" right answers"]:null;}],
  ["Hot hand","flame",function(s){return s.streak>=3?[s.streak,s.streak+" right in a row"]:null;}],
  ["Sticky fingers","hand",function(s){return s.steals>=1?[s.steals,s.steals+(s.steals===1?" steal":" steals")]:null;}],
  ["Comeback kid","up",function(s){return s.climb>=2?[s.climb,"Up "+s.climb+" places since halftime"]:null;}],
  ["Game champ","dice",function(s){return s.games>=300?[s.games,s.games+" points from games"]:null;}],
  ["High roller","coins",function(s){return s.bet>=200?[s.bet,"Bet "+s.bet+" on the final question"]:null;}],
  ["Sharpshooter","target",function(s){return s.asked>=4&&s.right/s.asked>=.7?[s.right/s.asked,s.right+" of "+s.asked+" right"]:null;}],
  ["Badge collector","star",function(s){return s.badges>=3?[s.badges,s.badges+" badges"]:null;}],
  ["Big moment","bolt",function(s){return s.big>=300?[s.big,"+"+s.big+" in one go"]:null;}],
  ["Power player","swap",function(s){return s.pows>=2?[s.pows,s.pows+" power-ups"]:null;}],
  ["Daredevil","alert",function(s){return s.lost>=200?[s.lost,"Lost "+s.lost+" and kept swinging"]:null;}]
];
var KIND=[["Good sport","Kept the game fun"],["Wild card","Full of surprises"],["Crowd favorite","Got the loudest cheers"],["Team spirit","Cheered for everybody"],["Cool head","Never got rattled"],["Class act","Played it classy"]];
function awardList(){
  var E=endInfo(), out=[], used=[];
  var S=G.players.map(function(p){
    var s={};Object.keys(p.st||{}).forEach(function(k){s[k]=p.st[k];});
    ["right","asked","streak","steals","games","bet","badges","big","pows","lost"].forEach(function(k){s[k]=Number(s[k])||0;});
    s.climb=!G.teams&&s.half>0?s.half-E.place[E.ranked.indexOf(p)]:0;
    return s;
  });
  AWARDS.forEach(function(A){
    var bestI=-1, bestV=null;
    G.players.forEach(function(p,i){
      if(used[i])return;
      var r=A[2](S[i]);
      if(r&&(bestV===null||r[0]>bestV[0])){bestI=i;bestV=r;}
    });
    if(bestI>=0){used[bestI]=true;out.push({who:G.players[bestI],title:A[0],ic:A[1],text:bestV[1],i:bestI});}
  });
  var k=0;
  G.players.forEach(function(p,i){if(!used[i]){var K=KIND[k++%KIND.length];out.push({who:p,title:K[0],ic:"face",text:K[1],i:i});}});
  return out.sort(function(a,b){return a.i-b.i;});
}
function openAwards(quiet){calm();
  quiet=quiet===true;
  closeHelp();sfx.tap();
  var list=awardList();
  var grid=el("div",{class:"awgrid"+(list.length<=4?" two":"")});
  list.forEach(function(a,i){
    grid.appendChild(el("div",{class:"award",style:"--i:"+i+";--pc:"+a.who.col},[
      el("span",{class:"awic"},[pic(a.ic)]),
      el("span",{class:"awtx"},[el("b",{text:a.title}),el("span",{class:"awwho"},[tok(a.who),el("span",{text:nm(a.who)})]),el("small",{text:a.text})])
    ]));
  });
  helpHost=el("div",{class:"sheet help awards",role:"dialog","aria-label":"Awards"},[
    el("div",{class:"rtop"},[logoEl(),el("h3",{text:"Tonight’s awards"})]),
    grid,
    el("div",{class:"foot"},[
      artClean(G.art).length?el("button",{class:"btn ghost",type:"button",text:"Tonight’s drawings",on:{click:function(){openGallery(0);}}}):null,
      el("button",{class:"btn big",type:"button","data-focus":true,text:"Back",on:{click:function(){closeHelp();sfx.tap();}}})
    ])
  ]);
  ST.appendChild(helpHost);
  if(quiet)return;
  sfx.applause(1.2);
  say("Tonight’s awards. "+list.map(function(a){return a.title+": "+nm(a.who)+".";}).join(" "));
}

/* ---------- hall of fame, kept on this phone ---------- */
function fameLoad(){
  var f=load("bt-fame",null);
  if(!f||typeof f!=="object"||!f.names||typeof f.names!=="object")f={names:{},games:0,top:null,last:null};
  return f;
}
function recordFame(){
  if(G.famed||!(G.done||G.half===2)||!G.players.length)return;        // a game counts once it finishes, or is ended after halftime
  G.famed=true;
  var E=endInfo(), f=fameLoad(), now=Date.now();
  f.games=(Number(f.games)||0)+1;
  G.players.forEach(function(p){
    var key=norm(nm(p))||nm(p).toLowerCase(), e=f.names[key];
    if(!e||typeof e!=="object")e=f.names[key]={n:nm(p),w:0,g:0,best:0};
    e.n=nm(p);e.g=(Number(e.g)||0)+1;
    if(E.champs.indexOf(side(p))>=0)e.w=(Number(e.w)||0)+1;
    if(!G.teams){
      if(p.score>(Number(e.best)||0))e.best=p.score;
      if(!f.top||p.score>(Number(f.top.score)||0))f.top={n:nm(p),score:p.score,at:now};
    }
  });
  f.last={n:E.champs.map(nm),score:E.best,at:now};
  var keys=Object.keys(f.names);
  if(keys.length>40){                                                // old guests fall off the end
    keys.sort(function(a,b){return (f.names[b].w-f.names[a].w)||(f.names[b].g-f.names[a].g);}).slice(40).forEach(function(k){delete f.names[k];});
  }
  save("bt-fame",f);
}
function openFame(){calm();
  closeMenu();closeHelp();sfx.tap();
  var f=fameLoad(), list=Object.keys(f.names).map(function(k){return f.names[k];}).filter(function(e){return e&&e.n;})
    .sort(function(a,b){return (b.w-a.w)||(b.best-a.best)||(a.g-b.g);}).slice(0,6);
  var body;
  if(!list.length)body=el("div",{class:"cardface"},[pic("trophy"),el("h3",{text:"Nobody yet"}),el("p",{text:"Finish a game and the winner goes on the wall."})]);
  else{
    body=el("div",{class:"famegrid"});
    list.forEach(function(e,i){
      body.appendChild(el("div",{class:"famerow"+(i===0&&e.w>0?" top":"")},[
        el("span",{class:"rk",text:String(i+1)}),el("span",{class:"ag",text:e.n}),
        el("span",{class:"fw"},[el("b",{text:String(e.w||0)}),document.createTextNode(e.w===1?" win":" wins")]),
        el("span",{class:"fg",text:"in "+(e.g||0)+(e.g===1?" game":" games")}),
        el("span",{class:"fb",text:e.best?"Best "+e.best:""})
      ]));
    });
  }
  var wipe=el("button",{class:"btn ghost",type:"button",text:"Erase",on:{click:function(){
    if(wipe.dataset.sure){save("bt-fame",null);openFame();return;}
    wipe.dataset.sure="1";wipe.textContent="Tap again to erase";sfx.tap();
  }}});
  helpHost=el("div",{class:"sheet help fame",role:"dialog","aria-label":"Hall of fame"},[
    el("div",{class:"rtop"},[logoEl(),el("h3",{text:"Hall of fame"}),el("span",{class:"step",text:(f.games||0)+(f.games===1?" game played":" games played")})]),
    body,
    f.top&&f.top.score>0?el("p",{class:"status",text:"Record score: "+f.top.score+" by "+f.top.n+"."}):null,
    el("div",{class:"foot"},[list.length?wipe:null,el("button",{class:"btn big",type:"button","data-focus":true,text:"Close",on:{click:function(){closeHelp();sfx.tap();}}})])
  ]);
  ST.appendChild(helpHost);
}
/* ================= screens ================= */
function sheetHead(title,sub){
  return el("div",{class:"sethead"},[logoEl(),el("p",{class:"tag"},[el("b",{text:title}),document.createTextNode(sub)]),
    el("button",{class:"iconbtn",type:"button","aria-label":"Menu",on:{click:function(){openMenu();}}},[icon("menu")])]);
}
function renderSetup(){
  if(ui.picker>=setup.players.length)ui.picker=-1;
  var root=el("div",{class:"setup"});
  if(ui.page===2){
    root.appendChild(sheetHead("Game options","Pick how long to play and what is on the line."));
    var list2=el("div",{class:"optlist"});
    var seg=el("div",{class:"seg"});
    [[5,"Quick: 5 rounds"],[8,"Classic: 8 rounds"],[12,"Marathon: 12 rounds"]].forEach(function(o){
      seg.appendChild(el("button",{type:"button",class:setup.rounds===o[0]?"on":"",text:o[1],"aria-pressed":setup.rounds===o[0]?"true":"false",on:{click:function(){setup.rounds=o[0];save("bt-setup",setup);sfx.tap();render();}}}));
    });
    list2.appendChild(el("div",{class:"srow"},[el("b",{text:"Game length"}),seg]));
    var fseg=el("div",{class:"seg"});
    [[true,"On"],[false,"Off"]].forEach(function(o){
      var on=(setup.final!==false)===o[0];
      fseg.appendChild(el("button",{type:"button",class:on?"on":"",text:o[1],"aria-pressed":on?"true":"false",on:{click:function(){setup.final=o[0];save("bt-setup",setup);sfx.tap();render();}}}));
    });
    list2.appendChild(el("div",{class:"srow"},[el("b",{text:"Final wager round"}),fseg]));
    if(typeof setup.prizes!=="number")setup.prizes=2;
    var pseg=el("div",{class:"seg"});
    [[0,"Off"],[1,"1 pick"],[2,"2 picks"],[3,"3 picks"]].forEach(function(o){
      var on=setup.prizes===o[0];
      pseg.appendChild(el("button",{type:"button",class:on?"on":"",text:o[1],"aria-pressed":on?"true":"false",on:{click:function(){setup.prizes=o[0];save("bt-setup",setup);sfx.tap();render();}}}));
    });
    list2.appendChild(el("div",{class:"srow"},[el("b",{text:"Prize bag"}),pseg]));
    var tseg=el("div",{class:"seg"}), tn=teamCount();
    [[0,"Off"],[2,"2 teams"],[3,"3 teams"]].forEach(function(o){
      var on=tn===o[0];
      var tb=el("button",{type:"button",class:on?"on":"",text:o[1],"aria-pressed":on?"true":"false",on:{click:function(){
        if(o[0]&&o[0]!==tn)setup.players.forEach(function(p,i){p.team=i%o[0];});      // a new team count deals everyone out evenly
        setup.teams=o[0];fixTeams();save("bt-setup",setup);sfx.tap();render();}}});
      if(o[0]>setup.players.length)tb.disabled=true;
      tseg.appendChild(tb);
    });
    list2.appendChild(el("div",{class:"srow"},[el("b",{text:"Teams"}),tseg]));
    list2.classList.add("four");
    root.appendChild(list2);
    root.appendChild(el("div",{class:"setfoot"},[
      el("button",{class:"btn ghost",type:"button",text:"Back",on:{click:function(){ui.page=1;sfx.tap();render();}}}),
      el("p",{class:"credit",text:"Art: Microsoft Fluent Emoji, MIT License. Lettering: Russo One, Open Font License."}),
      tn?el("button",{class:"btn big",type:"button",text:"Next: pick teams",on:{click:function(){fixTeams();ui.page=3;sfx.tap();render();}}})
        :el("button",{class:"btn big",type:"button",text:"Start the show",on:{click:startGame}})
    ]));
    app.appendChild(root);
    return;
  }
  if(ui.page===3){
    var n3=teamCount();
    if(!n3){ui.page=2;render();return;}
    fixTeams();
    root.appendChild(sheetHead("Pick teams","Tap a player to move them. Teammates take turns and share one score."));
    var cols=el("div",{class:"teamcols",style:"--n:"+n3});
    for(var t3=0;t3<n3;t3++)(function(t){
      var mem=setup.players.filter(function(p){return p.team===t;});
      var box=el("div",{class:"teambox",style:"--pc:"+TEAMS[t].col},[el("h4",{text:TEAMS[t].name})]);
      mem.forEach(function(p){
        var i=setup.players.indexOf(p);
        var b=el("button",{class:"tmember",type:"button","aria-label":"Move "+(p.name||"Player "+(i+1))+" to the next team",on:{click:function(){p.team=(p.team+1)%n3;save("bt-setup",setup);sfx.tap();render();}}},[tok({ch:p.ch,col:p.col}),el("span",{text:p.name||"Player "+(i+1)})]);
        if(mem.length<=1)b.disabled=true;                 // a team can never be left empty
        box.appendChild(b);
      });
      cols.appendChild(box);
    })(t3);
    root.appendChild(cols);
    root.appendChild(el("div",{class:"setfoot"},[
      el("button",{class:"btn ghost",type:"button",text:"Back",on:{click:function(){ui.page=2;sfx.tap();render();}}}),
      el("p",{class:"credit",text:"The last player on a team can’t be moved. Move someone else in first."}),
      el("button",{class:"btn big",type:"button",text:"Start the show",on:{click:startGame}})
    ]));
    app.appendChild(root);
    return;
  }
  root.appendChild(sheetHead("Who is playing?","Tap a name, an age or a picture to change it."));
  var list=el("div",{class:"plist"});
  setup.players.forEach(function(p,i){
    var input=el("button",{class:"name"+(p.name?"":" empty"),id:"pname"+i,type:"button",text:p.name||"Tap to name","aria-label":"Name of player "+(i+1),on:{click:function(){
      openKbd({ch:p.ch,col:p.col},function(t){
        p.name=t.toLowerCase().replace(/(^|\s)([a-z])/g,function(m,a,b){return a+b.toUpperCase();}).slice(0,12);
        save("bt-setup",setup);render();
      },{label:"Player "+(i+1)+" name",max:12,initial:p.name||"",ok:"Save",empty:true});
    }}});
    var sel=el("select",{id:"page"+i,"aria-label":"Age of player "+(i+1)},BANDS.map(function(b){var o=el("option",{value:b.id,text:b.l});if(b.id===p.band)o.selected=true;return o;}));
    sel.addEventListener("change",function(){p.band=sel.value;save("bt-setup",setup);});
    list.appendChild(el("div",{class:"prow",style:"--pc:"+p.col},[
      el("button",{class:"tokbtn",type:"button","aria-label":"Change character for player "+(i+1),on:{click:function(){ui.picker=i;ui.ptab=MORE.indexOf(p.ch)>=0?1:0;sfx.tap();render();}}},[tok({ch:p.ch,col:p.col})]),
      el("div",{class:"fields"},[input,sel]),
      setup.players.length>1?el("button",{class:"rm",type:"button","aria-label":"Remove player "+(i+1),text:"✕",on:{click:function(){setup.players.splice(i,1);ui.picker=-1;save("bt-setup",setup);render();}}}):null
    ]));
  });
  if(setup.players.length<6)list.appendChild(el("button",{class:"addp",type:"button",text:"+ Add a player",on:{click:function(){
    var free=ANIMALS.concat(CHARS).filter(function(c){return !setup.players.some(function(o){return o.ch===c;});});
    var cols=COLORS.filter(function(c){return !setup.players.some(function(o){return o.col===c;});});
    setup.players.push({ch:free[0]||CHARS[0],band:"k5",name:"",col:cols[0]||COLORS[setup.players.length%COLORS.length]});
    save("bt-setup",setup);sfx.tap();render();
  }}}));
  root.appendChild(list);
  root.appendChild(el("div",{class:"setfoot"},[
    el("p",{class:"credit",text:"Up to 6 players. One phone, held sideways, cast to the TV."}),
    el("button",{class:"btn ghost",type:"button",text:"Difficulty"+(setup.players.some(function(p){return skillOf(p)!==0;})?" ✓":""),on:{click:function(){ui.picker=-1;openSkill();}}}),
    el("button",{class:"btn big",type:"button",text:"Next",on:{click:function(){ui.page=2;ui.picker=-1;sfx.tap();render();}}})
  ]));
  app.appendChild(root);
  if(ui.picker>=0){
    var pi=ui.picker, pp=setup.players[pi];
    var mk=function(c){
      var taken=setup.players.some(function(o,j){return j!==pi&&o.ch===c;});
      var b=el("button",{type:"button",class:pp.ch===c?"sel":"","aria-label":"Pick "+(CH[c]?CH[c].n:IC[c]?c.slice(2):"character"),on:{click:function(){pp.ch=c;sfx.coin();save("bt-setup",setup);render();}}},[CH[c]?chr(c):IC[c]?icon(c):pic(c)]);
      if(taken)b.disabled=true;
      return b;
    };
    app.appendChild(el("div",{class:"sheet picker",style:"--pc:"+pp.col,role:"dialog","aria-label":"Pick a color and a character"},[
      el("h3",{text:(pp.name||"Player "+(pi+1))+": pick a color and a character"}),
      el("h4",{text:"Color"}),
      el("div",{class:"row"},COLORS.map(function(c){return el("button",{type:"button",class:"sw"+(pp.col===c?" sel":""),style:"--sw:"+c,"aria-label":"Color "+c,on:{click:function(){pp.col=c;sfx.tap();save("bt-setup",setup);render();}}});})),
      el("div",{class:"seg ptabs"},[["Characters",0],["Sports and more",1]].map(function(t){
        return el("button",{type:"button",class:(ui.ptab?1:0)===t[1]?"on":"","aria-pressed":(ui.ptab?1:0)===t[1]?"true":"false",text:t[0],on:{click:function(){ui.ptab=t[1];sfx.tap();render();}}});})),
      el("div",{class:"row chars"},(ui.ptab?MORE:ANIMALS).map(mk)),
      el("div",{class:"foot"},[el("button",{class:"btn",type:"button",text:"Done",on:{click:function(){ui.picker=-1;sfx.tap();render();}}})])
    ]));
  }
}

function spaceInfo(sp){return sp.t==="cat"?CATS[sp.c]:TYPES[sp.t];}
function ranks(){
  var R=rows(), s=R.map(function(p){return p.score;});
  return R.map(function(p){return 1+s.filter(function(x){return x>p.score;}).length;});
}
function nextUp(){
  var n=G.players.length;
  if(G.extra)return nm(cur())+" again";
  if(lastTurnOfRound()&&G.round>=G.rounds)return setup.final!==false?"the final wager":"the winner";
  if(!G.half&&lastTurnOfRound()&&G.round===halfRound())return "halftime";
  if(G.teams)return nm(teamUp(G.teams[(G.slot+1)%G.teams.length]));
  return nm(G.players[(G.turn+1)%n]);
}
function pipsEl(x){var n=(x.badges||[]).length;return el("span",{class:"pips","aria-label":n+" of 4 badges"},[0,1,2,3].map(function(k){return el("i",{class:k<n?"on":""});}));}
/* under each name: badges and power-ups, or the bet once the final wager is on */
function underEl(x,i){
  var b=G.final&&!G.tie&&G.final.bids&&G.final.bids[i];
  if(b)return el("span",{class:"under"},[el("span",{class:"bidchip",text:"Bet "+b.bid})]);
  return el("span",{class:"under"},[pipsEl(x),powsEl(x)]);
}
function scoresEl(){
  var P=cur(), rk=ranks(), any=rows().some(function(p){return p.score>0;}), box=el("div",{class:"scores"});
  var t=G.event&&G.event.type, nobody=t==="half"||t==="tiebreak"||t==="bidsin"||t==="finalintro";
  box.appendChild(el("div",{class:"rd"},[el("span",{text:G.tie?"Tiebreaker":G.final?"Final wager":t==="half"?"Halftime":"Round "+G.round+" of "+G.rounds}),el("span",{text:"Score"})]));
  var sb=el("div",{class:"sb"});
  if(G.teams)G.teams.forEach(function(T,i){
    sb.appendChild(el("div",{class:"sbrow team"+(side(P)===T&&!nobody?" cur":""),style:"--pc:"+T.col,"data-row":String(i)},[
      el("span",{class:"rk","data-rk":String(i),text:any?String(rk[i]):""}),
      el("span",{class:"nmcol"},[el("span",{class:"ag",text:T.name}),
        el("span",{class:"mem"},T.members.map(function(m){var k=tok(G.players[m]);if(G.players[m]===P&&!nobody)k.classList.add("up");return k;})),underEl(T,i)]),
      el("span",{class:"sc","data-sc":String(i),text:String(T.shown)})
    ]));
  });
  else G.players.forEach(function(p,i){
    sb.appendChild(el("div",{class:"sbrow"+(p===P&&!nobody?" cur":""),style:"--pc:"+p.col,"data-row":String(i)},[
      el("span",{class:"rk","data-rk":String(i),text:any?String(rk[i]):""}),tok(p),el("span",{class:"nmcol"},[el("span",{class:"ag",text:nm(p)}),underEl(p,i)]),
      p.streak>=2?el("span",{class:"chip","aria-label":p.streak+" right in a row"},[pic("🔥")]):null,
      p.dbl?el("span",{class:"chip",text:"2X"}):null,
      el("span",{class:"sc","data-sc":String(i),text:String(p.shown)})
    ]));
  });
  box.appendChild(sb);
  box.appendChild(el("button",{class:"menub",type:"button",on:{click:function(){openMenu();}}},[icon("menu"),document.createTextNode("Menu")]));
  return box;
}
/* shrink one line of text until it fits its box */
function shrink(node,min){
  var fs=parseFloat(getComputedStyle(node).fontSize), g=0;
  while(node.scrollWidth>node.clientWidth+1&&fs>min&&g++<30){fs-=1;node.style.fontSize=fs+"px";}
}
function renderPlay(){
  var P=cur(), root=el("div",{class:"play"});
  root.appendChild(scoresEl());
  var main=el("div",{class:"main"});
  if(!G.event&&G.deal){
    var ready=G.step==="ready";
    main.appendChild(el("div",{class:"headline"},ready?[document.createTextNode("Pass the phone to "),tok(P),el("em",{text:nm(P)})]:[tok(P),el("em",{text:nm(P)}),document.createTextNode(", pick A or B")]));
    var deal=el("div",{class:"deal"});
    G.deal.forEach(function(sp,k){
      var L="AB".charAt(k);
      if(ready){
        deal.appendChild(el("button",{class:"dcard back "+L.toLowerCase(),type:"button","aria-label":"Card "+L+", face down",on:{click:flipCards}},[el("span",{class:"bigl",text:L}),el("span",{class:"tap",text:"Tap to flip"})]));
        return;
      }
      var info=spaceInfo(sp);
      deal.appendChild(el("button",{class:"dcard "+L.toLowerCase(),type:"button","aria-label":"Card "+L+": "+info.n,on:{click:function(){chooseCard(k);}}},[
        el("span",{class:"top"},[el("span",{class:"ltr",text:L}),el("span",{class:"kcol"},[el("span",{class:"kind",text:sp.t==="cat"?((side(P).badges||[]).indexOf(sp.c)<0?"Trivia · new badge":"Trivia"):"Game"}),el("span",{class:"worth",text:worthOf(sp,P)})]),el("span",{class:"ico"},[pic(info.e)])]),
        el("span",{class:"ttl",text:info.n}),el("span",{class:"dsc",text:blurb(sp,P)})
      ]));
    });
    main.appendChild(deal);
    main.appendChild(el("div",{class:"strip"},[
      el("p",{class:"nextup"},[document.createTextNode("Next up: "),el("b",{text:nextUp()})]),
      ready?el("button",{class:"btn big",type:"button","data-focus":true,text:"Flip the cards",on:{click:flipCards}}):null
    ].concat(ready?[]:powerBar(P))));
  }
  root.appendChild(main);
  app.appendChild(root);
  [].forEach.call(root.querySelectorAll(".dcard .ttl,.headline"),function(t){shrink(t,18);});
}
/* scores roll up to their new value as the points land */
var tweening=false;
function tweenScores(){
  if(tweening)return;
  tweening=true;
  var n=0;
  (function step(){
    var busy=false;
    if(G.phase==="play")rows().forEach(function(p,i){
      if(p.shown===p.score)return;
      busy=true;
      var d=p.score-p.shown, s=Math.max(1,Math.ceil(Math.abs(d)/9));
      p.shown+=d>0?Math.min(s,d):-Math.min(s,-d);
      var e=ST.querySelector('.scores [data-sc="'+i+'"]');if(e)e.textContent=String(p.shown);
    });
    if(busy){if(n++%3===0)sfx.tick(true);setTimeout(step,45);}
    else{
      tweening=false;
      if(G.phase==="play"){var rk=ranks();rk.forEach(function(r,i){var e=ST.querySelector('.scores [data-rk="'+i+'"]');if(e)e.textContent=String(r);});}
    }
  })();
}
/* points fly from the card to the player's row */
var flyN=0;
function flyPoints(p,d){
  var i=rowOf(p), row=ST.querySelector('.scores [data-row="'+i+'"]'), from=ST.querySelector(".veil")||ST.querySelector(".main");
  if(G.phase!=="play"||!row||!from||REDUCED||!row.animate){setTimeout(tweenScores,60);return;}
  var sr=ST.getBoundingClientRect(), rr=row.getBoundingClientRect(), hr=from.getBoundingClientRect();
  var x0=(hr.left+hr.width/2-sr.left)/SCALE, y0=(hr.top+hr.height/2-sr.top)/SCALE, x1=(rr.right-sr.left)/SCALE-34, y1=(rr.top+rr.height/2-sr.top)/SCALE;
  var f=el("div",{class:"fly"+(d<0?" neg":""),text:(d>0?"+":"−")+Math.abs(d)}), wait=(flyN++)*150;
  f.style.left=x0+"px";f.style.top=y0+"px";f.style.transform="translate(-50%,-50%)";f.style.visibility="hidden";
  ST.appendChild(f);
  setTimeout(function(){
    flyN=Math.max(0,flyN-1);
    f.style.visibility="visible";sfx.fly(d<0);
    var a=f.animate([{transform:"translate(-50%,-50%) scale(1.5)"},{transform:"translate(-50%,-50%) scale(1.5)",offset:.35},{transform:"translate(calc(-50% + "+(x1-x0)+"px),calc(-50% + "+(y1-y0)+"px)) scale(1)"}],{duration:950,easing:"cubic-bezier(.3,.1,.2,1)",fill:"forwards"});
    a.onfinish=function(){f.remove();tweenScores();};
  },wait);
}

/* ---------- menu ---------- */
var menuHost=null;
function closeMenu(){if(menuHost){menuHost.remove();menuHost=null;}}
function stopTimers(){
  hush();clearInterval(revealTimer);clearInterval(gameTimer);clearInterval(clockTimer);clearTimeout(padTimer);clearTimeout(wheelTimer);cancelAnimationFrame(plinkoRaf);clearInterval(readyTimer);
}
function openMenu(confirmEnd){
  closeMenu();closeHelp();sfx.tap();
  var item=function(label,note,fn,cls){return el("button",{type:"button",class:cls||"",on:{click:fn}},[document.createTextNode(label),note?el("small",{text:note}):null]);};
  if(confirmEnd){
    menuHost=el("div",{class:"sheet menu",role:"dialog","aria-label":"End the game"},[
      el("div",{class:"mhead"},[logoEl(),el("h3",{text:"End the game now?"})]),
      el("p",{class:"status",text:"The scores as they stand decide the winner."}),
      el("div",{class:"mgrid two"},[
        item("Keep playing","",function(){openMenu();}),
        item("Yes, end it","Go to the winner screen",function(){closeMenu();closeHelp();closeKbd();stopTimers();G.phase="over";G.event=null;render();},"danger")
      ])
    ]);
    ST.appendChild(menuHost);
    return;
  }
  var g=el("div",{class:"mgrid"});
  g.appendChild(item("Sound effects",opts.sound?"On":"Off",function(){opts.sound=!opts.sound;save("bt-opts",opts);openMenu();},opts.sound?"on":""));
  g.appendChild(item("Music",["Off","Quiet","Loud"][opts.music]||"Off",function(){
    opts.music=opts.music===1?2:opts.music===2?0:1;save("bt-opts",opts);
    if(opts.music)musicStart();else musicStop();
    openMenu();
  },opts.music?"on":""));
  g.appendChild(item("Read aloud",opts.read?"On":"Off",function(){opts.read=!opts.read;if(!opts.read)hush();save("bt-opts",opts);openMenu();},opts.read?"on":""));
  if(window.speechSynthesis)g.appendChild(item("Voice",voiceName(currentVoice()),function(){openVoice();}));
  g.appendChild(item("Full screen",isFull()?"On":"Off",function(){goFull();setTimeout(function(){if(menuHost)openMenu();},400);},isFull()?"on":""));
  g.appendChild(item("Games and trivia",switchCount()?switchCount()+" switched off":"All on",function(){openGames();}));
  g.appendChild(item("How to play","Read the rules",function(){closeMenu();openGuide(0);}));
  g.appendChild(item("Hall of fame","Past winners",openFame));
  if(G.phase==="play")g.appendChild(item("Fix a score","Add or take off",openFix));
  if(G.phase==="play")g.appendChild(item("End game","",function(){openMenu(true);},"danger"));
  menuHost=el("div",{class:"sheet menu",role:"dialog","aria-label":"Menu"},[
    el("div",{class:"mhead"},[logoEl(),el("h3",{text:"Menu"})]),
    g,
    el("p",{class:"status","data-status":"1",text:statusText()}),
    el("div",{class:"foot"},[el("button",{class:"btn",type:"button",text:G.phase==="play"?"Back to the game":"Close",on:{click:function(){closeMenu();sfx.tap();}}})])
  ]);
  ST.appendChild(menuHost);
}

/* ---------- typing a guess with keys on the screen, so the phone keyboard never covers the game ---------- */
var kbdHost=null, kbdKey=null;
function closeKbd(){
  if(kbdHost){kbdHost.remove();kbdHost=null;}
  if(kbdKey){document.removeEventListener("keydown",kbdKey);kbdKey=null;}
}
function openKbd(who,onDone,o){
  closeKbd();sfx.tap();
  o=o||{};
  var text=String(o.initial||"").toUpperCase(), max=o.max||22, out=el("div",{class:"kbd-text","aria-live":"polite",text:text});
  function add(ch){if(text.length>=max||(ch===" "&&!text.trim()))return;text+=ch;sfx.tap();out.textContent=text;}
  function del(){text=text.slice(0,-1);sfx.tap();out.textContent=text;}
  function send(){var t=text.trim().replace(/\s+/g," ");if(!t&&!o.empty)return;closeKbd();onDone(t);}
  var rows=["QWERTYUIOP","ASDFGHJKL","ZXCVBNM"].map(function(r){
    return el("div",{class:"kbd-row"},r.split("").map(function(c){return el("button",{type:"button",text:c,on:{click:function(){add(c);}}});}));
  });
  rows[2].appendChild(el("button",{type:"button",class:"wide",text:"Delete",on:{click:del}}));
  var bottom=el("div",{class:"kbd-row"},[
    el("button",{class:"btn ghost",type:"button",text:"Cancel",on:{click:function(){closeKbd();sfx.tap();}}}),
    el("button",{type:"button",class:"space",text:"Space",on:{click:function(){add(" ");}}}),
    el("button",{class:"btn",type:"button",text:o.ok||"Guess",on:{click:send}})
  ]);
  kbdHost=el("div",{class:"sheet kbd",role:"dialog","aria-label":"Type a guess"},[
    el("div",{class:"kbd-top"},[tok(who),el("b",{text:o.label||nm(who)+" guesses"}),out]),rows[0],rows[1],rows[2],bottom]);
  kbdKey=function(e){
    if(e.key==="Enter"){e.preventDefault();send();}
    else if(e.key==="Backspace"){e.preventDefault();del();}
    else if(e.key==="Escape"){closeKbd();}
    else if(/^[a-zA-Z ]$/.test(e.key)){e.preventDefault();add(e.key.toUpperCase());}
  };
  document.addEventListener("keydown",kbdKey);
  ST.appendChild(kbdHost);
}

/* ---------- prize wheel: wheel on the left, the words and the button on the right ---------- */
function stageWheel(ev,P,body,next){
  var W=ev.segs, seg=360/W.length;
  var grad=W.map(function(s,i){return s.c+" "+(i*seg)+"deg "+((i+1)*seg)+"deg";}).join(",");
  var wheel=el("div",{class:"wheel",style:"background:conic-gradient("+grad+");transform:rotate("+(ev.phase==="done"?ev.turns:0)+"deg)"+(ev.phase==="done"?";transition:none":"")},
    W.map(function(s,i){return el("span",{style:"transform:rotate("+((i+.5)*seg)+"deg)"},[el("b",{class:s.k==="pts"?"num":"",text:s.l})]);}));
  var side=el("div",{class:"side"});
  body.appendChild(el("div",{class:"split"},[el("div",{class:"wheelwrap"},[el("i",{class:"ptr"}),wheel,el("i",{class:"hubcap"})]),side]));
  if(ev.phase==="ready"){
    side.appendChild(el("p",{class:"prompt left",text:"Give it a spin, "+nm(P)+"."}));
    side.appendChild(el("p",{class:"kicker",text:"Points, a power-up, an extra turn, a steal, double points, Plinko"+(G.prizes>0?" or the prize bag.":".")}));
    side.appendChild(el("div",{class:"foot"},[el("button",{class:"btn big",type:"button","data-focus":true,text:"Spin",on:{click:function(){spinWheel(ev);}}})]));
  }else if(ev.phase==="spin"){
    side.appendChild(el("p",{class:"prompt left",text:"Round and round…"}));
  }else{
    if(ev.seg.k==="prize")side.appendChild(el("p",{class:"prize",text:"Prize bag!"}));
    side.appendChild(ban(ev.mood==="happy"?"good":"note",ev.mood,ev.text,ev.sub||null).box);
    if(ev.seg.k==="plinko")side.appendChild(el("div",{class:"foot"},[el("button",{class:"btn","data-focus":true,type:"button",text:"Drop the chip",on:{click:function(){G.event=makeEvent("plinko");sfx.card();renderStage();}}})]));
    else side.appendChild(next());
  }
}

/* ---------- copy cat ---------- */
function stageSimon(ev,P,body,next){
  var pads=el("div",{class:"pads"});
  PADCOL.forEach(function(c,i){
    pads.appendChild(el("button",{type:"button",style:"--pc:"+c,"aria-label":"Pad "+(i+1),on:{click:function(){
      if(ev.phase!=="input")return;
      padFlash(i,180);
      if(ev.seq[ev.input.length]!==i){ev.phase="done";ev.slip=true;ev.had=ev.won;if(!small(P))ev.won=Math.round(ev.won/2);give(P,ev.won);sfx.bad();renderStage();shake(ST.querySelector(".stage"));return;}
      ev.input.push(i);
      if(ev.input.length===ev.seq.length){
        ev.won+=100;ev.level++;sfx.ding();
        if(ev.level>=ev.lens.length){ev.phase="done";give(P,ev.won);sfx.good();flash("#4BE39A");cheer("big");renderStage();}
        else{ev.phase="show";setTimeout(function(){if(G.event===ev)padPlay(ev);},REDUCED?60:700);}
      }
    }}}));
  });
  var side=el("div",{class:"side"});
  body.appendChild(el("div",{class:"split"},[pads,side]));
  if(ev.phase==="ready"){
    side.appendChild(el("p",{class:"prompt left",text:"Watch the pads light up. Then tap them back in the same order."}));
    side.appendChild(el("p",{class:"kicker",text:"Three rounds, 100 points each. One slip ends it"+(small(P)?".":" and you keep half.")}));
    side.appendChild(el("div",{class:"foot"},[el("button",{class:"btn big",type:"button","data-focus":true,text:"Start",on:{click:function(){padPlay(ev);}}})]));
  }else if(ev.phase==="show"){
    side.appendChild(el("p",{class:"tally",text:"Round "+(ev.level+1)+" of 3"}));
    side.appendChild(el("p",{class:"prompt left",text:"Watch…"}));
  }else if(ev.phase==="input"){
    side.appendChild(el("p",{class:"tally",text:"Round "+(ev.level+1)+" of 3"}));
    side.appendChild(el("p",{class:"prompt left",text:"Your turn. Tap the pattern."}));
  }else{
    side.appendChild(ban(!ev.slip?"good":ev.won?"note":"bad",!ev.slip?"happy":ev.won?"idle":"sad",!ev.slip?"Perfect memory! +300 points":ev.won?(ev.won<ev.had?"A slip. You keep half: +"+ev.won+" points.":"A slip. You keep "+ev.won+" points."):"Missed the first one. No points.").box);
    side.appendChild(next());
  }
}

/* ---------- plinko ---------- */
function drawPlinko(ev,cv){
  if(!cv)return;
  var x=cv.getContext("2d"),P=cur();
  if(cv.width!==PK.W){cv.width=PK.W;cv.height=PK.H;}
  x.clearRect(0,0,PK.W,PK.H);
  PK.slots.forEach(function(v,i){
    var bag=ev.bag&&i===PK.bag;
    x.fillStyle=bag?"#FFFFFF":v>=500?"#FFE94A":v>=300?"#FF3DBD":v>=100?"#22E3FF":"#1E1E2C";
    x.fillRect(i*80+3,PK.floor+6,74,PK.H-PK.floor-10);
    x.fillStyle=v>=100?"#0A0A12":"#FFFFFF";x.font="400 "+(bag?28:32)+"px \"Russo One\", \"Arial Black\", sans-serif";x.textAlign="center";x.textBaseline="middle";
    x.fillText(bag?"BAG":String(v),i*80+40,PK.floor+42);
    if(ev.slot===i&&ev.phase==="done"){x.strokeStyle="#FFFFFF";x.lineWidth=6;x.strokeRect(i*80+5,PK.floor+8,70,PK.H-PK.floor-14);}
  });
  x.fillStyle="#3A3A55";
  for(var d=0;d<=7;d++)x.fillRect(d*80-3,PK.floor,6,PK.H-PK.floor);
  pkPegs().forEach(function(p){x.beginPath();x.arc(p[0],p[1],PK.pr,0,6.3);x.fillStyle="#FFFFFF";x.fill();});
  if(ev.phase==="aim"){
    x.fillStyle="#FFE94A";
    for(var a=0;a<7;a++){var ax=a*80+40;x.beginPath();x.moveTo(ax-16,22);x.lineTo(ax+16,22);x.lineTo(ax,50);x.closePath();x.fill();}
  }
  var b=ev.ball;
  if(b){
    x.beginPath();x.arc(b.x,b.y,PK.r,0,6.3);x.fillStyle=P.col;x.fill();x.lineWidth=4;x.strokeStyle="#FFFFFF";x.stroke();
    if(ev.img&&ev.img.complete&&ev.img.naturalWidth)x.drawImage(ev.img,b.x-PK.r*.85,b.y-PK.r*.85,PK.r*1.7,PK.r*1.7);
  }
}
function stagePlinko(ev,P,body,next){
  var cv=el("canvas",{class:"plinko","aria-label":"Plinko board",role:"img"});
  cv.addEventListener("click",function(e){var r=cv.getBoundingClientRect();dropPlinko(ev,(e.clientX-r.left)/r.width);});
  var side=el("div",{class:"side"});
  body.appendChild(el("div",{class:"split"},[cv,side]));
  drawPlinko(ev,cv);
  if(ev.phase==="aim"){
    side.appendChild(el("p",{class:"prompt left",text:"Tap along the top of the board to drop your chip."}));
    side.appendChild(el("p",{class:"kicker",text:"Wherever it lands is what you win. The middle slot pays 500."+(ev.bag?" BAG wins a pick from the prize bag.":"")}));
    side.appendChild(el("div",{class:"foot"},[el("button",{class:"btn ghost",type:"button",text:"Drop it for me",on:{click:function(){dropPlinko(ev,.15+Math.random()*.7);}}})]));
  }else if(ev.phase==="drop"){
    side.appendChild(el("p",{class:"prompt left",text:"Come on, big money…"}));
  }else{
    if(ev.prize){side.appendChild(el("p",{class:"prize",text:"Prize bag!"}));side.appendChild(ban("good","happy",nm(P)+" picks a prize from the prize bag!").box);}
    else side.appendChild(ban(ev.pts>=300?"good":"note",ev.pts>=300?"happy":"idle","It lands on "+ev.pts+" points!",ev.pts>=500?"Jackpot slot!":ev.pts<=150?"The pegs were not kind.":"").box);
    side.appendChild(next());
  }
}

/* ---------- draw it: draw a secret word with a finger ---------- */
function paintPad(cv,strokes){
  var x=cv.getContext("2d");
  x.clearRect(0,0,cv.width,cv.height);
  x.lineCap="round";x.lineJoin="round";x.lineWidth=9;x.strokeStyle="#FFFFFF";x.fillStyle="#FFFFFF";
  strokes.forEach(function(s){
    if(s.length===1){x.beginPath();x.arc(s[0][0],s[0][1],4.5,0,6.3);x.fill();return;}
    x.beginPath();x.moveTo(s[0][0],s[0][1]);
    for(var i=1;i<s.length;i++)x.lineTo(s[i][0],s[i][1]);
    x.stroke();
  });
}
function drawPad(ev,live){
  var cv=el("canvas",{class:"pad"+(live?"":" still"),width:"700",height:"524",role:"img","aria-label":"Drawing"});
  paintPad(cv,ev.strokes);
  if(!live)return cv;
  var cur2=null;
  function at(e){var r=cv.getBoundingClientRect();return [Math.round((e.clientX-r.left)/r.width*cv.width),Math.round((e.clientY-r.top)/r.height*cv.height)];}
  cv.addEventListener("pointerdown",function(e){
    e.preventDefault();
    try{cv.setPointerCapture(e.pointerId);}catch(x){}
    cur2=[at(e)];ev.strokes.push(cur2);paintPad(cv,ev.strokes);
  });
  cv.addEventListener("pointermove",function(e){
    if(!cur2)return;
    e.preventDefault();
    var p=at(e), l=cur2[cur2.length-1];
    if(Math.abs(p[0]-l[0])+Math.abs(p[1]-l[1])<3)return;
    cur2.push(p);
    var x=cv.getContext("2d");x.beginPath();x.moveTo(l[0],l[1]);x.lineTo(p[0],p[1]);x.stroke();
  });
  var up=function(){cur2=null;};
  cv.addEventListener("pointerup",up);cv.addEventListener("pointercancel",up);
  return cv;
}
function stageDraw(ev,P,body,next){
  if(ev.phase==="eyes"){
    body.appendChild(el("div",{class:"cardface"},[pic("pencil"),el("h3",{text:"Everyone but "+nm(P)+", close your eyes"}),el("p",{text:nm(P)+" gets a secret word and draws it with a finger. No letters, no numbers, no talking. If someone guesses it, "+nm(P)+" wins 150 and the guesser wins 100."})]));
    body.appendChild(el("div",{class:"foot"},[el("button",{class:"btn big",type:"button","data-focus":true,text:"Show me",on:{click:function(){
      ev.phase="word";renderStage();
      startCount(ev,4,function(){ev.phase="run";startCount(ev,60,function(){ev.phase="done";ev.got=false;sfx.strike();renderStage();});sfx.sting();renderStage();});
    }}})]));
  }else if(ev.phase==="word"){
    body.appendChild(el("p",{class:"kicker",style:"text-align:center",text:"Only "+nm(P)+" looks. It disappears in a few seconds."}));
    body.appendChild(el("p",{class:"secret",text:ev.word}));
    body.appendChild(timerBar(ev));
  }else if(ev.phase==="run"){
    var pad=drawPad(ev,true), side=el("div",{class:"side"});
    side.appendChild(el("p",{class:"count",text:countNow(ev)}));
    side.appendChild(timerBar(ev));
    side.appendChild(el("p",{class:"kicker",text:"Eyes open! Guess out loud."}));
    side.appendChild(el("div",{class:"foot stack"},[
      el("div",{class:"pair"},[
        el("button",{class:"btn ghost",type:"button",text:"Undo",on:{click:function(){if(ev.strokes.length){ev.strokes.pop();paintPad(pad,ev.strokes);}sfx.tap();}}}),
        el("button",{class:"btn ghost",type:"button",text:"Clear",on:{click:function(){ev.strokes.length=0;paintPad(pad,ev.strokes);sfx.tap();}}})
      ]),
      el("button",{class:"btn ghost",type:"button",text:"Give up",on:{click:function(){clearInterval(gameTimer);ev.phase="done";ev.got=false;sfx.bad();renderStage();}}}),
      el("button",{class:"btn",type:"button",text:"Got it!",on:{click:function(){clearInterval(gameTimer);ev.phase=G.players.length>1?"who":"done";ev.got=true;if(ev.phase==="done"){give(P,150);sfx.good();}renderStage();}}})
    ]));
    body.appendChild(el("div",{class:"split draw"},[pad,side]));
  }else if(ev.phase==="who"){
    body.appendChild(el("p",{class:"prompt",text:"It was “"+ev.word+"”. Who guessed it?"}));
    var g=el("div",{class:"grid4"});
    G.players.filter(function(x){return x!==P;}).forEach(function(w,i){
      g.appendChild(el("button",{class:"pick",type:"button",style:"--i:"+i,on:{click:function(){ev.guesser=w;ev.phase="done";give(P,150);give(w,100);sfx.good();flash("#4BE39A");cheer("medium");renderStage();}}},[tok(w),el("span",{class:"pname",text:nm(w)})]));
    });
    body.appendChild(g);
  }else{
    artKeep(ev,P);
    var side2=el("div",{class:"side"});
    side2.appendChild(el("p",{class:"tally",text:"The word was"}));
    side2.appendChild(el("p",{class:"prompt left",text:ev.word}));
    side2.appendChild(ban(ev.got?"good":"bad",ev.got?"happy":"sad",ev.got?nm(P)+" +150"+(ev.guesser?", "+nm(ev.guesser)+" +100":""):"Nobody got it.").box);
    side2.appendChild(next());
    body.appendChild(el("div",{class:"split draw"},[drawPad(ev,false),side2]));
  }
}
/* ================= step 6: three more games (memory match, double or nothing, tic-tac-toe) ================= */
IC.pairs=['<rect x="3" y="3.5" width="8.5" height="12" rx="1.6"/><rect x="12.5" y="8.5" width="8.5" height="12" rx="1.6"/><path d="M7.25 8v3M16.75 13v3"/>'];
IC.x2=['<path d="M3.5 9l6.5 7M10 9l-6.5 7"/><path d="M13.5 10.2a3.2 3.2 0 0 1 6.3.6c0 2.6-6.3 3.4-6.3 6.7h6.8"/>'];
IC.ttt=['<path d="M9 3.5v17M15 3.5v17M3.5 9h17M3.5 15h17"/>'];
TYPES.pairs={n:"Memory match",e:"pairs",d:"Flip the cards and find the pairs. Up to 300."};
TYPES.don={n:"Double or nothing",e:"x2",d:"Double your pot up to 400. One card busts it."};
TYPES.ttt={n:"Tic-tac-toe",e:"ttt",d:"Call out any player. Three in a row wins 150."};
RULES.pairs={n:"Memory match",e:"pairs",w:"Up to 300",r:["Flip two cards. A match stays up and pays you.","A miss flips them back. Run out of misses and it ends.","Find every pair to win 300. A miss never costs points."]};
RULES.don={n:"Double or nothing",e:"x2",w:"Up to 400",r:["You start with 50 in the pot.","Pick one of three cards. Two double the pot. One busts it.","Bank the pot any time, or keep doubling up to 400."]};
RULES.ttt={n:"Tic-tac-toe",e:"ttt",w:"Win 150",r:["Call out any player you want to take on.","Take turns tapping a square. They go first.","Three in a row wins 150. A tie pays you both 50."]};

/* ---------- memory match ---------- */
var PAIRFACES=[["e_crown","#FFE94A"],["e_bolt","#22E3FF"],["e_heart","#FF3DBD"],["e_leaf","#4BE39A"],["e_rocket","#FF9A3D"],["e_moon","#B99CFF"],["e_star","#FFFFFF"],["e_key","#5CA8FF"]];
function newPairs(kid){
  var n=kid?4:6, faces=shuffle(PAIRFACES).slice(0,n), deck=[];
  faces.forEach(function(f,i){deck.push(i,i);});
  return {type:"pairs",phase:"play",faces:faces,deck:shuffle(deck),up:[],found:{},got:0,n:n,each:kid?75:50,misses:kid?4:5,won:0,lock:false};
}
function pairsDone(ev,P){
  ev.phase="done";ev.won=ev.got*ev.each;
  if(ev.won)give(P,ev.won);
  if(ev.got>=ev.n){sfx.good();flash("#4BE39A");cheer("big");}else if(ev.won)sfx.ding();else sfx.bad();
}
function stagePairs(ev,P,body,next){
  var grid=el("div",{class:"pairs"+(ev.n===4?" few":"")});
  ev.deck.forEach(function(f,i){
    var isUp=ev.up.indexOf(i)>=0, done=!!ev.found[i], show=isUp||done||ev.phase==="done";
    var b=el("button",{class:"pc"+(done?" found":isUp?" up":show?" late":""),type:"button","aria-label":show?"Card "+(i+1):"Card "+(i+1)+", face down",style:show?"--fc:"+ev.faces[f][1]:"",on:{click:function(){
      if(ev.phase!=="play"||ev.lock||ev.found[i]||ev.up.indexOf(i)>=0)return;
      ev.up.push(i);sfx.card();
      if(ev.up.length<2){renderStage();return;}
      var a=ev.up[0], c=ev.up[1];
      if(ev.deck[a]===ev.deck[c]){
        ev.found[a]=ev.found[c]=true;ev.up=[];ev.got++;sfx.ding();
        if(ev.got>=ev.n)pairsDone(ev,P);
        renderStage();return;
      }
      ev.lock=true;ev.misses--;renderStage();
      setTimeout(function(){
        if(G.event!==ev)return;
        ev.lock=false;ev.up=[];
        if(ev.misses<=0)pairsDone(ev,P);
        renderStage();
      },1500*TS);
    }}},[show?icon(ev.faces[f][0]):el("span",{class:"q",text:"?"})]);
    if(ev.phase!=="play"||ev.lock||done||isUp)b.disabled=true;
    grid.appendChild(b);
  });
  var side=el("div",{class:"side"});
  body.appendChild(el("div",{class:"split"},[grid,side]));
  if(ev.phase==="play"){
    side.appendChild(el("p",{class:"prompt left",text:"Find the "+ev.n+" pairs."}));
    side.appendChild(el("p",{class:"kicker",text:"Each pair pays "+ev.each+". A miss costs no points."}));
    var dots=el("span",{class:"mdots"});
    for(var k=0;k<(ev.n===4?4:5);k++)dots.appendChild(el("i",{class:k<ev.misses?"on":""}));
    side.appendChild(el("p",{class:"tally",text:"Misses left "},[dots]));
    side.appendChild(el("p",{class:"tally",text:"Pairs "+ev.got+" of "+ev.n+" · Won "+(ev.got*ev.each)}));
  }else{
    var all=ev.got>=ev.n;
    side.appendChild(ban(all?"good":ev.won?"note":"bad",all?"happy":ev.won?"idle":"sad",all?"Every pair! +"+ev.won+" points":ev.won?"Out of misses. "+ev.got+(ev.got===1?" pair":" pairs")+": +"+ev.won+" points.":"Out of misses. No pairs this time.").box);
    side.appendChild(next());
  }
}

/* ---------- double or nothing ---------- */
var DONMAX=3;
function stageDon(ev,P,body,next){
  var soft=small(P);
  body.appendChild(el("p",{class:"kicker",text:"Pick a card. Two double your pot and one busts it"+(soft?", but you still keep half.":".")+" Bank it any time."}));
  var open=ev.phase!=="play"&&!!ev.cards;
  var row=el("div",{class:"don3"});
  for(var i=0;i<3;i++)(function(i){
    var kind=open?ev.cards[i]:null;
    var b=el("button",{class:"donc"+(open?(kind==="x2"?" x2":" bust")+(ev.pick===i?" mine":""):""),type:"button","aria-label":open?(kind==="x2"?"Double":"Bust"):"Card "+(i+1),on:{click:function(){
      if(ev.phase!=="play")return;
      ev.cards=shuffle(["x2","x2","bust"]);ev.pick=i;
      if(ev.cards[i]==="x2"){
        ev.pot*=2;ev.step++;sfx.ding();
        if(ev.step>=DONMAX){ev.phase="done";ev.top=true;give(P,ev.pot);sfx.good();flash("#4BE39A");cheer("big");}
        else ev.phase="hit";
        renderStage();
      }else{
        ev.bust=true;ev.had=ev.pot;ev.pot=soft?Math.round(ev.pot/2):0;ev.phase="done";
        if(ev.pot)give(P,ev.pot);
        sfx.bad();renderStage();shake(ST.querySelector(".stage"));
      }
    }}},[open?el("b",{text:kind==="x2"?"×2":"Bust"}):el("span",{class:"q",text:"?"})]);
    if(ev.phase!=="play")b.disabled=true;
    row.appendChild(b);
  })(i);
  body.appendChild(row);
  var bank=function(){ev.banked=true;ev.phase="done";give(P,ev.pot);sfx.good();flash("#4BE39A");cheer("medium");renderStage();};
  if(ev.phase==="play"){
    body.appendChild(el("div",{class:"foot"},[el("p",{class:"pot",text:"Pot "},[el("b",{text:String(ev.pot)})]),
      el("button",{class:"btn ghost",type:"button",text:"Bank "+ev.pot,on:{click:bank}})]));
  }else if(ev.phase==="hit"){
    body.appendChild(el("div",{class:"foot"},[el("p",{class:"pot",text:"Doubled! Pot "},[el("b",{text:String(ev.pot)})]),
      el("button",{class:"btn ghost",type:"button",text:"Bank "+ev.pot,on:{click:bank}}),
      el("button",{class:"btn",type:"button","data-focus":true,text:"Go for "+(ev.pot*2),on:{click:function(){ev.phase="play";ev.cards=null;ev.pick=null;sfx.card();renderStage();}}})]));
  }else{
    body.appendChild(ban(ev.bust?(ev.pot?"note":"bad"):"good",ev.bust?(ev.pot?"idle":"sad"):"happy",
      ev.top?"Three doubles! +"+ev.pot+" points":ev.banked?"Banked. +"+ev.pot+" points":ev.pot?"Bust! You keep half: +"+ev.pot+" points.":"Bust! The pot of "+ev.had+" is gone.").box);
    body.appendChild(next());
  }
}

/* ---------- tic-tac-toe ---------- */
var TTTLINES=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
function tttWho(ev,P,m){return m==="X"?ev.opp:P;}                       // the player who got called out is X and goes first
function stageTtt(ev,P,body,next){
  if(ev.phase==="pick"){
    body.appendChild(el("p",{class:"kicker",text:"Tic-tac-toe! Three in a row wins 150 points."}));
    body.appendChild(el("p",{class:"prompt",text:nm(P)+", who do you want to take on?"}));
    var g=el("div",{class:"grid4"});
    foes(P).forEach(function(w,i){
      g.appendChild(el("button",{class:"pick",type:"button",style:"--i:"+i,on:{click:function(){ev.opp=w;ev.phase="play";sfx.sting();renderStage();}}},[tok(w),el("span",{class:"pname",text:nm(w)})]));
    });
    body.appendChild(g);
    return;
  }
  var board=el("div",{class:"ttt"});
  ev.b.forEach(function(m,i){
    var b=el("button",{class:"tc"+(m?" "+m.toLowerCase():"")+(ev.line&&ev.line.indexOf(i)>=0?" win":""),type:"button","aria-label":"Square "+(i+1)+(m?", "+m:""),style:m?"--pc:"+(tttWho(ev,P,m).col||"#22E3FF"):"",on:{click:function(){
      if(ev.phase!=="play"||ev.b[i])return;
      var me=ev.turn;ev.b[i]=me;
      var line=TTTLINES.filter(function(L){return L.every(function(k){return ev.b[k]===me;});})[0];
      if(line){
        ev.line=line;ev.winner=tttWho(ev,P,me);ev.phase="done";give(ev.winner,150);sfx.good();flash("#FFE94A");cheer("medium");
      }else if(ev.b.every(Boolean)){
        ev.phase="done";ev.tie=true;give(P,50);give(ev.opp,50);sfx.ding();
      }else{ev.turn=me==="X"?"O":"X";sfx.card();}
      renderStage();
    }}},[m?el("b",{text:m}):null]);
    if(ev.phase!=="play"||m)b.disabled=true;
    board.appendChild(b);
  });
  var side=el("div",{class:"side"});
  body.appendChild(el("div",{class:"split"},[board,side]));
  var row=function(m){var w=tttWho(ev,P,m), on=ev.phase==="play"&&ev.turn===m;
    return el("div",{class:"tttrow"+(on?" on":""),style:"--pc:"+(w.col||"#22E3FF")},[el("b",{class:"mk",text:m}),tok(w),el("span",{class:"ag",text:nm(w)}),on?el("span",{class:"go",text:"Your turn"}):null]);};
  side.appendChild(row("X"));side.appendChild(row("O"));
  if(ev.phase==="play"){
    side.appendChild(el("p",{class:"kicker",text:"Three in a row wins 150. A tie pays you both 50."}));
  }else{
    side.appendChild(ban(ev.tie?"note":"good",ev.tie?"idle":"happy",ev.tie?"A tie! +50 points each.":nm(ev.winner)+" wins! +150 points").box);
    side.appendChild(next());
  }
}
/* ================= step 7: the Couch Clash characters. Original art, drawn here as shapes, each with three faces ================= */
var CK="#0A0A12", CW="#FFFFFF";
function cE(x,y,rx,ry,f,rot){return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'"'+(rot?' transform="rotate('+rot+' '+x+' '+y+')"':'')+'/>';}
function cC(x,y,r,f){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"/>';}
function cP(d,f){return '<path d="'+d+'" fill="'+f+'"/>';}
function cS(d,c,w){return '<path d="'+d+'" fill="none" stroke="'+(c||CK)+'" stroke-width="'+(w||2.6)+'" stroke-linecap="round" stroke-linejoin="round"/>';}
/* both mirror halves of a shape drawn on the left side */
function cM(s){return s+'<g transform="translate(64 0) scale(-1 1)">'+s+'</g>';}
/* one eye. o.dot = a dark dot eye, o.ink = its color, o.brow = brow color, o.pup = pupil color, o.side = -1 for the left eye */
function cEye(m,x,y,r,o){
  o=o||{};var s=o.side||1, ink=o.ink||CK, out;
  if(m==="happy")return cS("M"+(x-r)+" "+(y+r*.4)+"Q"+x+" "+(y-r*1.35)+" "+(x+r)+" "+(y+r*.4),ink,o.sw||Math.max(2.6,r*.6));
  var dy=m==="sad"?r*.28:0;
  if(o.dot)out=cE(x,y+dy,r,o.tall?r*1.3:r,ink)+cC(x+r*.3,y+dy-r*.4,r*.32,o.shine||CW);
  else out=cC(x,y,r,o.white||CW)+(o.slit?cE(x,y+dy,r*.3,r*.8,CK):cC(x-s*r*.12,y+dy,r*.56,o.pup||CK)+cC(x-s*r*.12+r*.2,y+dy-r*.22,r*.2,CW));
  if(m==="sad")out+=cS("M"+(x+s*r*1.15)+" "+(y-r*1.0-(o.by||0))+"L"+(x-s*r*.95)+" "+(y-r*1.9-(o.by||0)),o.brow||CK,2.6);
  return out;
}
function cEyes(m,lx,rx,y,r,o){o=o||{};var a={},b={},k;for(k in o){a[k]=o[k];b[k]=o[k];}a.side=-1;b.side=1;return cEye(m,lx,y,r,a)+cEye(m,rx,y,r,b);}
/* the mouth: a small smile, a big open laugh, or a frown */
function cMouth(m,x,y,w,o){
  o=o||{};var ink=o.ink||CK;
  if(m==="happy")return cP("M"+(x-w)+" "+y+"Q"+x+" "+(y+w*2)+" "+(x+w)+" "+y+"Z",ink)+(o.tongue===false?"":cE(x,y+w*.72,w*.42,w*.3,"#FF6FA5"));
  if(m==="sad")return cS("M"+(x-w*.8)+" "+(y+w*.75)+"Q"+x+" "+(y-w*.25)+" "+(x+w*.8)+" "+(y+w*.75),ink,o.sw||2.6);
  return cS("M"+(x-w*.8)+" "+y+"Q"+x+" "+(y+w*.95)+" "+(x+w*.8)+" "+y,ink,o.sw||2.6);
}
/* the cat-style mouth: a "w" under the nose */
function cWm(m,x,y,o){
  o=o||{};var ink=o.ink||CK;
  if(m==="happy")return cS("M"+x+" "+(y-2.5)+"V"+y,ink,2.2)+cP("M"+(x-5.5)+" "+y+"Q"+x+" "+(y+11)+" "+(x+5.5)+" "+y+"Z",ink)+cE(x,y+4.2,2.6,2,"#FF6FA5");
  if(m==="sad")return cS("M"+x+" "+(y-2.5)+"V"+(y+1),ink,2.2)+cS("M"+(x-4.5)+" "+(y+4.5)+"Q"+x+" "+(y-.5)+" "+(x+4.5)+" "+(y+4.5),ink,2.4);
  return cS("M"+x+" "+(y-2.5)+"V"+y+"M"+(x-5.5)+" "+(y+.5)+"Q"+(x-2.75)+" "+(y+4)+" "+x+" "+y+"Q"+(x+2.75)+" "+(y+4)+" "+(x+5.5)+" "+(y+.5),ink,2.4);
}
function cBlush(lx,rx,y,r,c,op){return '<g opacity="'+(op||.55)+'">'+cC(lx,y,r,c||"#FF6FA5")+cC(rx,y,r,c||"#FF6FA5")+'</g>';}
var CH={
"🦊":{n:"Fox",d:function(m){var O="#FF7A3D";return cM(cP("M7 29L8 5L27 16Z",O)+cP("M12 22L12.5 11L21 17Z",CK))+cE(32,37,26,22,O)
  +cP("M6.4 41C15 38 25 44 32 59C39 44 49 38 57.6 41C55 51 45 59 32 59C19 59 9 51 6.4 41Z",CW)
  +cEyes(m,21,43,33,5.6)+cE(32,49.5,4,3,CK)+cMouth(m,32,53,3.4,{tongue:false,sw:2.2});}},
"🐼":{n:"Panda",d:function(m){return cM(cC(12,15,9.5,"#3A3A55"))+cE(32,36,26,23,CW)+cM(cE(20.5,34,8,10,"#3A3A55",-18))
  +(m==="happy"?cEyes(m,21,43,34,4.2,{ink:CW}):cEyes(m,21,43,34,4.2,{by:7,brow:"#3A3A55"}))+cE(32,45,4,3,CK)+cMouth(m,32,48.5,4.2);}},
"🦖":{n:"Dino",d:function(m){var G="#4BE39A";return cP("M17 16L21 5L27 12L32 2L37 12L43 5L47 16Z","#FFE94A")+cE(32,36,26,23,G)+cE(32,47,19,11,"#7DF0B8")
  +cEyes(m,21,43,29,6.2)+cM(cC(27.5,41,1.5,CK))
  +(m==="happy"?cP("M18 46Q32 62 46 46Z",CK)+cP("M22 46.6L24.5 51L27 47.6L29.5 51.4L32 47.9L34.5 51.4L37 47.6L39.5 51L42 46.6Z",CW)
    :m==="sad"?cS("M22 52Q32 45 42 52",CK,2.8):cS("M19 47Q32 56 45 47",CK,2.8)+cP("M24 50L26.3 54.5L28.6 51.6Z",CW)+cP("M40 50L37.7 54.5L35.4 51.6Z",CW));}},
"🦄":{n:"Unicorn",d:function(m){return cC(13,27,9,"#FF3DBD")+cC(9,40,7.5,"#B99CFF")+cC(13,52,6,"#22E3FF")
  +cP("M32 0L38.5 19H25.5Z","#FFE94A")+cS("M28.6 11L35.4 8.4M27.2 16L37 12.6","#FF9A3D",1.8)
  +cM(cP("M14 24L15 9L26 17Z",CW)+cP("M17 21L17.6 13.5L23 17.6Z","#FF8AD8"))+cE(33,39,22.5,21,CW)
  +cP("M18 22C22 14 30 14 34 20C30 20 24 22 21 28Z","#FF3DBD")
  +cEyes(m,25,43,37,4,{dot:1,tall:1})+cBlush(20,48,46,3.6)+cM(cC(29,47,1.1,"#B99CFF"))+cMouth(m,34,50,4);}},
"🐙":{n:"Octopus",d:function(m){var P="#FF3DBD",L="#FF8AD8";return cE(32,27,25,23,P)+'<rect x="9" y="27" width="46" height="16" fill="'+P+'"/>'
  +[9,21,33,45].map(function(x,i){return '<rect x="'+x+'" y="34" width="10" height="'+(i%2?27:23)+'" rx="5" fill="'+P+'"/>'+cC(x+5,(i%2?55:51),1.9,L);}).join("")
  +cE(18,14,6,3.2,L,-28)+cEyes(m,22,42,27,6.6)+cBlush(13,51,36,3.2,L)+cMouth(m,32,36,4.2);}},
"🤖":{n:"Robot",d:function(m){var B="#22E3FF",Y="#FFE94A";return cS("M32 13V6","#8EF1FF",3)+cC(32,5,3.6,"#FF3DBD")+cM('<rect x="2" y="28" width="8" height="13" rx="3" fill="#5CA8FF"/>')
  +'<rect x="8" y="12" width="48" height="45" rx="11" fill="'+B+'"/><rect x="13" y="19" width="38" height="18" rx="9" fill="'+CK+'"/>'
  +(m==="happy"?cEyes(m,23,41,29,4.2,{ink:Y,sw:3}):cM(cC(23,28.5+(m==="sad"?1.5:0),4.3,Y))+(m==="sad"?cS("M18 23.5L27 21.5M46 23.5L37 21.5",Y,2):""))
  +(m==="happy"?cP("M21 42H43Q43 52 32 52Q21 52 21 42Z",CK)+cS("M26.5 42.5V49.5M32 42.5V51.5M37.5 42.5V49.5",B,1.8)
    :m==="sad"?cS("M23 50Q32 43 41 50",CK,3):'<rect x="21" y="42" width="22" height="8" rx="4" fill="'+CK+'"/>'+cS("M27 43V49M32 43V49M37 43V49",B,1.8))
  +cM(cC(13,49,1.6,"#0E9FB8"));}},
"🐸":{n:"Frog",d:function(m){var G="#4BE39A";return cM(cC(18,17,11,G))+cE(32,39,27,20,G)+cE(32,50,17,8,"#B6F36A")
  +cEyes(m,18,46,17,6.8)+cM(cC(29,33,1.3,CK))+cBlush(11,53,42,3.4,"#1FA971",1)
  +(m==="happy"?cP("M15 40Q32 61 49 40Z",CK)+cE(32,49,6,3.6,"#FF6FA5"):m==="sad"?cS("M18 48Q32 39 46 48",CK,2.8):cS("M14 41Q32 53 50 41",CK,2.8));}},
"🦁":{n:"Lion",d:function(m){var s="",i,a;for(i=0;i<12;i++){a=i*Math.PI/6;s+=cC((32+Math.cos(a)*23).toFixed(1),(34+Math.sin(a)*23).toFixed(1),7.6,"#FF7A3D");}
  return s+cC(32,34,24,"#FF7A3D")+cM(cC(16,17,6,"#FFD23F")+cC(16,17,3,"#FF7A3D"))+cE(32,36,19,19,"#FFD23F")+cE(32,44,9.5,7.5,"#FFF3C2")
  +cEyes(m,24,40,32,3.8,{dot:1})+cP("M28.4 39.4H35.6L32 43.6Z",CK)+cWm(m,32,46.2);}},
"🐧":{n:"Penguin",d:function(m){var B="#5CA8FF";return cE(32,35,26,25,B)+cP("M32 12C35 15 36 18 36 21H28C28 18 29 15 32 12Z",B)
  +cM(cC(23,37,13.5,CW))+cE(32,46,17,11,CW)+cEyes(m,23,41,34,3.9,{dot:1})+cBlush(15,49,43,3.4)
  +cP("M26 41H38L32 "+(m==="happy"?46:48.5)+"Z","#FF9A3D")+(m==="happy"?cP("M27.5 46.5H36.5L32 53Z","#FF7A3D"):"");}},
"👽":{n:"Alien",d:function(m){var G="#B6F36A";return cM(cS("M22 11L16 3","#7DBF3A",2.6)+cC(15.4,2.8,3,G))
  +cP("M32 7C48 7 58 18 58 30C58 46 42 60 32 60C22 60 6 46 6 30C6 18 16 7 32 7Z",G)
  +(m==="happy"?cEyes(m,20.5,43.5,31,7,{sw:4}):cM(cE(20.5,31,8,11.5,CK,m==="sad"?22:-22)+cC(22.8,m==="sad"?30:26.5,2.7,CW)))
  +cM(cC(30.4,42.5,.9,"#5E9A22"))+cMouth(m,32,48,4.2);}},
"🐯":{n:"Tiger",d:function(m){var O="#FFB02E";return cM(cC(12,16,8.5,O)+cC(12,16,4.2,CK))+cE(32,37,26,22,O)+cE(32,48,11.5,8.5,CW)
  +cP("M32 15L29 24H35Z",CK)+cM(cP("M21 17L23 25.5L27 23Z",CK)+cP("M6.2 34L16 36.5L7 40Z",CK)+cP("M8.4 44.5L16.5 44L11.6 49Z",CK))
  +cEyes(m,21.5,42.5,34,5.4)+cP("M28.4 43H35.6L32 47.2Z","#FF3DBD")+cWm(m,32,49.6);}},
"🐨":{n:"Koala",d:function(m){var G="#B9C0DA";return cM(cC(12.5,21,11.5,G)+cC(12.5,21,6.4,"#FF8AD8"))+cE(32,38,24,21.5,"#D3D8EC")
  +cEyes(m,20.5,43.5,35,3.6,{dot:1})+cE(32,41.5,6.2,8,CK)+cE(30.4,37.6,1.7,2.2,"#5A6078")+cBlush(15,49,44,3.4)+cMouth(m,32,52.4,3.4,{tongue:false,sw:2.2});}},
"🦉":{n:"Owl",d:function(m){var U="#B99CFF";return cM(cP("M9 22L7 5L24 14Z",U))+cE(32,36,25.5,24,U)+cM(cC(21,32,11.5,"#E6DBFF"))
  +cEyes(m,21,43,32,7.4,{pup:"#2A1B4D",sw:3.6})+cP("M27.6 39H36.4L32 47.5Z","#FF9A3D")
  +cS("M21 52q3.7 3 7.4 0q3.6 3 7.2 0q3.7 3 7.4 0","#8E6CE0",2.2);}},
"🐲":{n:"Dragon",d:function(m){var R="#FF5C5C";return cM(cP("M13 19L8 3L24 12Z","#FFE94A")+cP("M7 33L0 24L10 23Z","#FF9A3D"))+cP("M32 5L36.5 14H27.5Z","#FFE94A")
  +cE(32,34,25,22,R)+cE(32,47,18,12,"#FF9A9A")+cEyes(m,21.5,42.5,29,5.8,{white:"#FFE94A",slit:1})+cM(cE(26.5,44,2.1,1.6,CK,-20))
  +(m==="happy"?cP("M20 49Q32 63 44 49Z",CK)+cP("M23.6 49.6L26 53.4L28.4 50.6Z",CW)+cP("M40.4 49.6L38 53.4L35.6 50.6Z",CW):m==="sad"?cS("M23 54Q32 48 41 54",CK,2.6):cS("M21 50Q32 57 43 50",CK,2.6)+cP("M25 52.2L27 56L29 53.6Z",CW)+cP("M39 52.2L37 56L35 53.6Z",CW));}},
"🦈":{n:"Shark",d:function(m){var B="#5CA8FF";return cP("M31 1C37 6 42 12 44 19H22C25 12 28 6 31 1Z",B)+cE(32,37,26.5,22.5,B)
  +cP("M7.4 43C17 47 47 47 56.6 43C54.5 52.5 44.5 59.5 32 59.5C19.5 59.5 9.5 52.5 7.4 43Z",CW)+cEyes(m,20.5,43.5,31,5.2)+cM(cS("M8.6 36.5l4.4 1M9.4 40.5l4 .6","#2F6FED",1.8))
  +(m==="sad"?cS("M22 54Q32 47 42 54",CK,2.8):cP("M16.5 46Q32 "+(m==="happy"?51:50)+" 47.5 46Q32 "+(m==="happy"?66:59)+" 16.5 46Z",CK)
    +cP("M20.5 47.3L23.4 51.6L26.3 48.4L29.2 52.4L32 48.9L34.8 52.4L37.7 48.4L40.6 51.6L43.5 47.3Q32 50.6 20.5 47.3Z",CW));}},
"🐵":{n:"Monkey",d:function(m){var B="#C9793F",T="#FFD9A8";return cM(cC(8.5,34,8.5,B)+cC(8.5,34,4.6,T))+cE(32,33,23,23,B)
  +cM(cC(24,31,10.5,T))+cE(32,45,16,12,T)+cEyes(m,24,40,31,3.8,{dot:1})+cM(cC(30.2,40.5,1.1,"#8A5A3C"))+cMouth(m,32,45.5,6.2);}},
"👻":{n:"Ghost",d:function(m){return cP("M9 31C9 16 19 5 32 5C45 5 55 16 55 31V59L47.3 53L39.7 59L32 53L24.3 59L16.7 53L9 59Z",CW)
  +cEyes(m,23.5,40.5,28,4.6,{dot:1,tall:1})+cBlush(15.5,48.5,38,3.6,"#8EF1FF")
  +(m==="happy"?cMouth(m,32,38,5.4):m==="sad"?cS("M26.5 45Q32 39.5 37.5 45",CK,2.6):cE(32,41.5,3.4,4.4,CK));}},
"🐶":{n:"Dog",d:function(m){var T="#FFC978",B="#A9683C";return cE(32,36,23,23,T)+cC(43,31.5,8.8,"#E79A52")
  +cM(cP("M12 14C3 15 0 30 5 45C12 43 17 31 17 19Z",B))+cE(32,46.5,12.5,9.5,"#FFF3E0")
  +cEyes(m,23,43,32,3.9,{dot:1})+cE(32,42.3,4.6,3.3,CK)
  +(m==="happy"?cP("M25.5 47.5Q32 60 38.5 47.5Z",CK)+cE(32,52.2,3.6,4.2,"#FF6FA5"):cWm(m,32,48));}},
"🐱":{n:"Cat",d:function(m){var C="#B99CFF";return cM(cP("M7 29L8 5L27 16Z",C)+cP("M12 22L12.5 11L21 17Z","#FF8AD8"))+cE(32,37,26,22,C)+cE(32,47.5,10,7.5,"#E6DBFF")
  +cEyes(m,21,43,34,6,{white:"#B6F36A",slit:1})+cP("M28.8 42.6H35.2L32 46.2Z","#FF3DBD")+cWm(m,32,48.6)
  +cM(cS("M4 41.5L15 43.6M4.6 48.5L15 47.4",CW,1.6));}},
"🐰":{n:"Bunny",d:function(m){return cM(cE(21.5,15,6.8,14.5,CW,-9)+cE(21.5,16,3,10,"#FF8AD8",-9))+cE(32,41,23,19,CW)
  +cEyes(m,23.5,40.5,38,3.8,{dot:1})+cBlush(15.5,48.5,45.5,3.6)+cP("M29.2 43.4H34.8L32 46.4Z","#FF3DBD")+cWm(m,32,48.6)
  +(m==="happy"?"":'<rect x="30" y="50.4" width="4" height="4.4" rx="1" fill="#fff" stroke="'+CK+'" stroke-width="1.2"/>');}},
"🐝":{n:"Bee",d:function(m){var Y="#FFE94A";return cM(cE(7.5,41,7,10.5,"#8EF1FF",12)+cS("M24 13Q21 5 14.5 5.5",Y,2.6)+cC(13.8,5.6,3,Y))+cC(32,35,24,Y)
  +cP("M9.3 27C13 16 22 11 32 11C42 11 51 16 54.7 27C46 21.5 18 21.5 9.3 27Z","#3A3A55")+cP("M12 51C19 55 45 55 52 51C49 55.5 42 59 32 59C22 59 15 55.5 12 51Z","#3A3A55")
  +cEyes(m,23,41,34,4.4,{dot:1})+cBlush(15,49,42,3.6)+cMouth(m,32,42,5);}},
"🦩":{n:"Flamingo",d:function(m){var P="#FF8AD8";return cS("M27 45C19 53 32 57 29 66",P,10)+cE(12.5,14,4.4,8,"#FF3DBD",-42)+cE(20.5,8.5,4.4,8.4,"#FF3DBD",-16)
  +cC(28,29,20,P)+cP("M43 22C55 20.5 63 28 60.5 43C59.5 48 55 48.6 54 43.5C53 38.5 49.5 35.5 43 35.5Z",CW)
  +cP("M61.3 35.5C61.5 38 61.2 40.5 60.5 43C59.5 48 55 48.6 54 43.5C53.6 41.2 52.6 39.3 51 37.8C54.6 38.6 58.6 37.8 61.3 35.5Z",CK)
  +cEye(m,31,26,5.6,{side:-1})+'<g opacity=".6">'+cC(35,38,3.6,"#FF3DBD")+'</g>';}},
"🐢":{n:"Turtle",d:function(m){var G="#1FA971",L="#B6F36A";return cC(32,35,27.5,G)+cS("M32 8V15M11 21L18 25.5M53 21L46 25.5M5.5 42L13 41M58.5 42L51 41M20 60L23.5 54M44 60L40.5 54","#4BE39A",2.4)
  +cE(32,39,18.5,17.5,L)+cEyes(m,24.5,39.5,36,3.8,{dot:1})+cBlush(18.5,45.5,43,3.2,"#6FCB3A",1)+cMouth(m,32,44,5);}},
"🚀":{n:"Rocket",d:function(m){var R="#FF5C5C";return cP("M23 50H41L32 63.5Z","#FFE94A")+cP("M27.5 50H36.5L32 58Z","#FF9A3D")+cM(cP("M19 33L4 53L19 50Z",R))
  +cP("M32 1C45 12 49 30 46 51H18C15 30 19 12 32 1Z",CW)+cP("M32 1C38 6 42 12 44.6 19H19.4C22 12 26 6 32 1Z",R)
  +'<rect x="17.2" y="43.5" width="29.6" height="4" fill="#22E3FF"/>'+cEyes(m,25,39,28.5,3.8,{dot:1})+cBlush(20.5,43.5,35,3)+cMouth(m,32,35,4.4);}}
};
function chrSvg(id,mood){return '<svg class="chr" viewBox="0 0 64 64" width="64" height="64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'+CH[id].d(mood||"idle")+'</svg>';}
function chr(id,mood){var w=document.createElement("span");w.innerHTML=chrSvg(id,mood);return w.firstChild;}

/* a character smiles or frowns for a moment when its points move */
var REACTS=[], calmT=0;
function react(p,d){
  if(!p||p.members||!CH[p.ch]||!d)return;
  var now=Date.now();
  p.mood=d>0?"happy":"sad";p.moodUntil=now+2600;
  REACTS.push({p:p,d:d,t:now});if(REACTS.length>16)REACTS.shift();
  [].forEach.call(document.querySelectorAll(".tok.live"),function(t){
    if(t.getAttribute("data-ch")!==p.ch)return;
    t.replaceChild(chr(p.ch,p.mood),t.firstChild);t.classList.add("mood");
  });
  clearTimeout(calmT);calmT=setTimeout(calmToks,2700);
}
function calmToks(){
  var now=Date.now(), busy=false;
  ((G&&G.players)||[]).forEach(function(p){
    if(!p.mood)return;
    if(p.moodUntil>now){busy=true;return;}
    p.mood=null;
    [].forEach.call(document.querySelectorAll(".tok.live.mood"),function(t){
      if(t.getAttribute("data-ch")!==p.ch)return;
      t.replaceChild(chr(p.ch),t.firstChild);t.classList.remove("mood");
    });
  });
  if(busy)calmT=setTimeout(calmToks,400);
}
/* whose face goes on a result banner: the one player whose points just moved that way. Nobody clear means no face. */
var SOLO={hilo:1,simon:1,pairs:1,don:1,stopc:1,wordp:1,speed:1,challenge:1,tod:1,plinko:1};
function banFace(mood,text){
  var ev=G&&G.event;
  if(!ev||G.phase!=="play"||(mood!=="happy"&&mood!=="sad"))return null;
  ev.faces=ev.faces||{};
  if(Object.prototype.hasOwnProperty.call(ev.faces,text))return ev.faces[text];
  var now=Date.now(), up=mood==="happy";
  var c=REACTS.filter(function(r){return now-r.t<700&&(r.d>0)===up;});
  var who=c.length&&c.every(function(r){return r.p===c[0].p;})?c[0].p:(!c.length&&SOLO[ev.type]&&CH[cur().ch])?cur():null;
  return ev.faces[text]=who?{p:who,mood:mood}:null;
}

/* ================= step 14: sports and more. Same style, same three faces ================= */
var MORE=["🏈","🏀","⚾","⚽","🏒","🎾","🎳","🧀","🍕","🌮","🍩","🎮","🎸","🥷","⛄","🏆"];
CH["🏈"]={n:"Football",d:function(m){var B="#B5622E";return cE(32,35,29,20,B)+cM(cS("M11.5 22.5Q7.5 35 11.5 47.5",CW,3.2))
  +cS("M23 19.5H41M26 16.5V22.5M32 16.5V22.5M38 16.5V22.5",CW,2.2)+cEyes(m,23,41,34,4.8)+cBlush(15.5,48.5,42,3,"#FF9A3D",.7)+cMouth(m,32,42,4.6);}};
CH["🏀"]={n:"Basketball",d:function(m){var O="#FF8A3D",L="#B8501A";return cC(32,34,27.5,O)+cS("M32 6.5V61.5M4.5 34H59.5",L,2.2)+cM(cS("M13 14.5Q25 34 13 53.5",L,2.2))
  +cEyes(m,22,42,30,5.4)+cMouth(m,32,43,5.2);}};
CH["⚾"]={n:"Baseball",d:function(m){var R="#FF5C5C";return cC(32,34,27.5,CW)+cM(cS("M13.5 14Q24 34 13.5 54",R,2.2)+cS("M12 22L17.5 20M14.5 30L20.5 29M14.5 39L20.5 40M12 47L17.5 49",R,1.8))
  +cEyes(m,25,39,31,4.2,{dot:1})+cBlush(22.5,41.5,39.5,3)+cMouth(m,32,40,4.6);}};
CH["⚽"]={n:"Soccer ball",d:function(m){var D="#3A3A55";return cC(32,34,27.5,CW)+cP("M32 8.5L40.5 14.5L37.5 23.5H26.5L23.5 14.5Z",D)
  +cM(cP("M5 28.5L12.5 25.5L17 32L13.5 41L5.5 40.5Q4.2 34 5 28.5Z",D)+cP("M17.5 56L22 50L29.5 53.5L29 61Q22.5 60 17.5 56Z",D))
  +cEyes(m,25,39,33,4.2,{dot:1})+cBlush(21,43,41,3)+cMouth(m,32,41,4.6);}};
CH["🏒"]={n:"Hockey mask",d:function(m){var R="#FF5C5C",D="#3A3A55";return cP("M32 5C49 5 57 18 57 31C57 46 46 62 32 62C18 62 7 46 7 31C7 18 15 5 32 5Z",CW)
  +cM(cP("M8.2 23L17 25.5L16 30.5L7.2 29Z",R)+cE(22,31,7.6,6.4,D)+cC(21,47,1.8,D)+cC(25.5,53,1.8,D))+cC(32,13,1.8,D)+cC(26.5,18,1.8,D)+cC(37.5,18,1.8,D)
  +cP("M29 5.3H35V9.5H29Z",R)+cEyes(m,22,42,31,4.4)+cMouth(m,32,43,4.8);}};
CH["🎾"]={n:"Tennis ball",d:function(m){return cC(32,34,27.5,"#C9F03C")+cM(cS("M9.5 17Q26 34 9.5 51",CW,2.8))+cEyes(m,25,39,31,4.4,{dot:1})+cBlush(22,42,39.5,3,"#8FCB1E",.9)+cMouth(m,32,40,4.8);}};
CH["🎳"]={n:"Bowling ball",d:function(m){return cC(32,34,27.5,"#7B5CFF")+cE(15.5,19,6.5,3.6,"#B9A8FF",-40)+cC(33,12.5,3,CK)+cC(42,15.5,3,CK)+cC(38.5,22.5,3.2,CK)
  +cEyes(m,22,42,36,5.2)+cMouth(m,32,46,5);}};
CH["🧀"]={n:"Cheese",d:function(m){var Y="#FFC93D",H="#E8961A";return cP("M32 5Q35 5 37 8L60 48Q63 58 53 59H11Q1 58 4 48L27 8Q29 5 32 5Z",Y)
  +cC(32,18,3.8,H)+cC(12.5,51.5,4.2,H)+cC(51,52.5,3.4,H)+cC(47,38.5,2.6,H)+cC(19,36,2.2,H)
  +cEyes(m,25,39,35,4.6)+cMouth(m,32,45,4.8);}};
CH["🍕"]={n:"Pizza",d:function(m){var R="#FF5C5C";return cP("M5 13Q32 0 59 13Q61 19 56 22Q32 11 8 22Q3 19 5 13Z","#E0A458")+cP("M9 21Q32 10.5 55 21L34.5 60Q32 63.5 29.5 60Z","#FFD23D")
  +cC(16.5,23.5,3.6,R)+cC(47.5,23.5,3.6,R)+cC(32,52,3.2,R)+cC(32,19.5,2.6,"#4BE39A")
  +cEyes(m,25.5,38.5,31,4.2)+cMouth(m,32,39.5,4);}};
CH["🌮"]={n:"Taco",d:function(m){var G="#4BE39A",R="#FF5C5C";return cC(11,28,7,G)+cC(20,18,7.5,G)+cC(32,13.5,8,G)+cC(44,18,7.5,G)+cC(53,28,7,G)+cC(15.5,21,4,R)+cC(47.5,20,4,R)+cC(27,12,3.4,"#FFE94A")
  +cP("M4 50A28 28 0 0 1 60 50Q60 57 53 57H11Q4 57 4 50Z","#FFC24A")+cS("M12 30Q14 27 17 26M47 26Q50 27 52 30","#E89A1F",2)
  +cEyes(m,23,41,38,4.8)+cBlush(15.5,48.5,46,3,"#FF9A3D",.7)+cMouth(m,32,46,4.8);}};
CH["🍩"]={n:"Donut",d:function(m){var S=function(x,y,r,c){return '<rect x="'+(x-2.6)+'" y="'+(y-1.1)+'" width="5.2" height="2.2" rx="1.1" fill="'+c+'" transform="rotate('+r+' '+x+' '+y+')"/>';};
  return cC(32,34,27.5,"#E0A458")+cP("M32 9.5C46 9.5 56.5 20 56.5 33C56.5 38 52 37 49.5 41C47 45 50 51 45 53.5C40 56 37 51 32 52C27 53 24 57 19 54C14 51 17 45 14 41C11.5 37 7.5 38 7.5 33C7.5 20 18 9.5 32 9.5Z","#FF8AD8")
  +cC(32,20,5.4,CK)+S(17,22,-30,"#22E3FF")+S(46.5,21,35,"#FFE94A")+S(13.5,33.5,70,"#FFE94A")+S(50.5,34,-65,"#4BE39A")+S(23,14.5,20,CW)+S(41,13.5,-20,"#22E3FF")+S(20,47,40,CW)+S(44.5,47,-35,"#FFE94A")
  +cEyes(m,24.5,39.5,34,4.2,{dot:1})+cMouth(m,32,41.5,4.6);}};
CH["🎮"]={n:"Controller",d:function(m){return cP("M15 15H49C58 15 63 29 63 45C63 56 54 58 50 51L46.5 45H17.5L14 51C10 58 1 56 1 45C1 29 6 15 15 15Z","#7B5CFF")
  +cS("M8.5 30H17.5M13 25.5V34.5",CW,3)+cC(51,25.5,2.5,"#FFE94A")+cC(55.5,30,2.5,"#FF5C5C")+cC(46.5,30,2.5,"#22E3FF")+cC(51,34.5,2.5,"#4BE39A")
  +cEyes(m,26,38,27,4)+cMouth(m,32,35.5,4.2);}};
CH["🎸"]={n:"Guitar",d:function(m){var O="#FF5C5C",D="#3A3A55";return cM(cC(24.5,3,2,CW)+cC(24.5,8,2,CW))+cP("M29 8H35V25H29Z","#E0A458")+cP("M27 0H37Q38 0 38 1V10Q38 11 37 11H27Q26 11 26 10V1Q26 0 27 0Z",D)
  +cS("M29 14.5H35M29 18.5H35M29 22.5H35",D,1.3)+cC(32,31,13,O)+cC(32,45,19.5,O)+cM(cC(13,37,4.2,CK))+cP("M24.5 56H39.5V59.5H24.5Z",D)+cP("M44 33C49 35 51.5 41 50 48C46.5 45 44 40 44 33Z",CW)
  +cEyes(m,25,39,40,4.4)+cMouth(m,32,48,4.6);}};
CH["🥷"]={n:"Ninja",d:function(m){var R="#FF5C5C";return cS("M55 20L63.5 13.5M55 22L63.5 27",R,3.6)+cC(32,35,26.5,"#3F3F62")
  +'<rect x="9.5" y="26" width="45" height="18" rx="9" fill="#FFD2A8"/>'+cS("M6.5 23Q32 11 57.5 23",R,5.5)
  +(m==="happy"?cEyes(m,23,41,36,4.6):cEyes(m,23,41,35.5,4.4,{dot:1,by:-2.5}))+(m==="sad"?"":cBlush(15,49,39.5,2.6));}};
CH["⛄"]={n:"Snowman",d:function(m){var D="#3A3A55";return cC(32,39,23.5,CW)+cP("M20 3Q20 1.5 21.5 1.5H42.5Q44 1.5 44 3V17H20Z",D)+'<rect x="20" y="11.5" width="24" height="4.5" fill="#FF5C5C"/>'+cS("M12.5 18H51.5",D,5)
  +cS("M13 57.5Q32 66 51 57.5","#22E3FF",6)+cEyes(m,24,40,33,3.8,{dot:1})+cBlush(19,45,41,3.2)+cP("M31 37.5L45.5 41L31 43.5Z","#FF9A3D")+cMouth(m,30,47.5,4.4);}};
CH["🏆"]={n:"Trophy",d:function(m){var Y="#FFD23D",D="#E8A91F";return cM(cS("M14 13.5C3 13 3.5 31 16.5 32",Y,4.2))+cP("M27.5 44H36.5V53H27.5Z",D)+cP("M19 52.5Q19 51 20.5 51H43.5Q45 51 45 52.5V61H19Z",D)
  +cP("M13 6H51V25C51 39 42.5 46 32 46C21.5 46 13 39 13 25Z",Y)+cP("M17 6H22V25C22 33 24 38 27.5 41.5C21 38.5 17 33 17 25Z","#FFE98A")
  +cEyes(m,25,39,21,4.4)+cMouth(m,32,30,4.8);}};

/* ================= the big built-in question set =================
   BANK[band][category][difficulty] = rows of [question, right, wrong, wrong, wrong, fun fact].
   It works with no connection. Live questions, when there are any, are still used first. */
var NEAR={k1:["k2"],k2:["k3","k1"],k3:["k2","k4"],k4:["k5","k3"],k5:["k4","k3"]};
/* Which written sets each age group draws on, for Easier, Normal and Harder.
   The sets were written for five ages (k1 youngest to k5 oldest); the game now has four groups.
   10 and under sits one notch above the youngest set. 11 to 17 blends the two middle sets.
   The two adult groups have nothing above their own hard set, so Harder only lifts the 100 and 200 questions. */
function ladder(a,b,c){return {easy:a,medium:b,hard:c};}
var LADDER={
  k1:[ladder([["k1","easy"]],[["k1","medium"]],[["k1","hard"]]),
      ladder([["k1","medium"]],[["k1","hard"]],[["k2","easy"]]),
      ladder([["k1","hard"]],[["k2","easy"]],[["k2","medium"]])],
  k3:[ladder([["k2","medium"]],[["k2","hard"],["k3","easy"]],[["k3","medium"]]),
      ladder([["k2","hard"],["k3","easy"]],[["k3","medium"]],[["k3","hard"]]),
      ladder([["k3","medium"]],[["k3","hard"]],[["k3","hard"]])],
  k4:[ladder([["k4","easy"]],[["k4","easy"]],[["k4","medium"]]),
      ladder([["k4","easy"]],[["k4","medium"]],[["k4","hard"]]),
      ladder([["k4","medium"]],[["k4","hard"]],[["k4","hard"]])],
  k5:[ladder([["k5","easy"]],[["k5","easy"]],[["k5","medium"]]),
      ladder([["k5","easy"]],[["k5","medium"]],[["k5","hard"]]),
      ladder([["k5","medium"]],[["k5","hard"]],[["k5","hard"]])]
};
function skillOf(p){return p&&p.skill>0?1:p&&p.skill<0?-1:0;}
/* the setting of whoever is up, when the question is for their own age group */
function skillFor(k){
  var P=G&&G.players&&G.players.length?G.players[G.turn]:null;
  return P&&pk(P.age)===k?skillOf(P):0;
}
function rawRows(k,cat,d){var b=BANK[k];if(cat==="tv")cat="movies";return (b&&b[cat]&&b[cat][d])||[];}
function rowsFor(k,cat,d,skill){
  var L=LADDER[k], src=L&&L[skill+1]&&L[skill+1][d], out=[];
  if(!src)return rawRows(k,cat,d);
  src.forEach(function(s){out=out.concat(rawRows(s[0],cat,s[1]));});
  return out;
}
function bankRows(k,cat,d){return rowsFor(k,cat,d,skillFor(k));}
function bankOk(r){return !flagged[r[0]]&&!wasSeen("bad",r[0]);}
function bankQ(r){return {q:r[0],answer:r[1],choices:shuffle(r.slice(1,5)),fact:r[5]||"",e:""};}
function bankFresh(rows,cat){
  var f=rows.filter(function(r){return bankOk(r)&&!wasSeen("q",r[0]);});
  if(!f.length)return null;
  var g=f.filter(function(r){return !wasSeen("a-"+cat,norm(r[1]));});      // skip an answer that just came up
  return rnd(g.length?g:f);
}
/* step 0: this age group, this difficulty. 1: this age group, any difficulty. 2: the age groups next door.
   3: everything has been asked, so bring back the one seen longest ago. */
function bankTake(k,cat,diff,step){
  var r=null, D=["easy","medium","hard"], i=D.indexOf(diff);
  if(step===0)r=bankFresh(bankRows(k,cat,diff),cat);
  else if(step===1){
    [D[i-1],D[i+1],D[i-2],D[i+2]].forEach(function(d){if(!r&&d)r=bankFresh(bankRows(k,cat,d),cat);});
    if(!r&&k==="k1")r=bankFresh(rawRows("k1",cat,"easy"),cat);          // the gentlest set is the last thing to fall back on
  }else if(step===2){
    (NEAR[k]||[]).forEach(function(n){
      var older=SETS.indexOf(n)>SETS.indexOf(k);
      var grown=(k==="k4"||k==="k5")&&(n==="k4"||n==="k5");
      (grown?[diff].concat(D):older?["easy","medium"]:["hard","medium"]).forEach(function(d){if(!r)r=bankFresh(bankRows(n,cat,d),cat);});
    });
  }else{
    var all=[], l=seen.q||[];
    D.forEach(function(d){bankRows(k,cat,d).forEach(function(x){if(bankOk(x))all.push(x);});});
    all.sort(function(a,b){return l.indexOf(a[0])-l.indexOf(b[0]);});
    r=all[0]||null;
  }
  return r?bankQ(r):null;
}
function bankLeft(){
  var got={}, n=0;
  G.players.forEach(function(p){CAT_IDS.forEach(function(c){["easy","medium","hard"].forEach(function(d){
    rowsFor(pk(p.age),c,d,skillOf(p)).forEach(function(r){if(!got[r[0]]&&bankOk(r)&&!wasSeen("q",r[0])){got[r[0]]=1;n++;}});});});});
  return n;
}
sampleP.then(function(s){if(!s){aiOff=true;refreshStatus();}});        // outside Claude there is no live writer; say so up front
var BANK={"k1":{"movies":{"easy":[["In Star Wars, what color is Yoda’s skin?","Green","Blue","Purple","Orange","Yoda is about 900 years old and still a great Jedi."],["Where does Oscar the Grouch live on Sesame Street?","In a trash can","In a tree house","In a nest","In a cave","Oscar has a pet worm named Slimey."],["In Blue’s Clues, what does Blue leave on her clues?","Paw prints","Stickers","Gold stars","Red bows","Finding three of them helps solve each puzzle on the show."],["In The Wizard of Oz, what does Dorothy wear on her feet?","Ruby slippers","Rain boots","Glass slippers","Roller skates","She clicks her heels three times to go home."],["On Sesame Street, which furry blue monster is lovable and a little clumsy?","Grover","Oscar","Ernie","Bert","Sometimes he puts on a cape and becomes Super Grover."],["In the Harry Potter movies, what do wizards wave to do magic?","A wand","A spoon","A flag","A flashlight","Harry got his at a shop called Ollivanders."],["What job does Mary Poppins have?","A nanny","A teacher","A doctor","A baker","She says a spoonful of sugar helps the medicine go down."],["On Sesame Street, what color is Big Bird?","Yellow","Blue","Red","Green","Big Bird is more than 8 feet tall."],["On Sesame Street, what does Cookie Monster love to eat?","Cookies","Carrots","Pizza","Soup","Cookie Monster’s fur is blue."],["Which little red monster on Sesame Street loves to giggle?","Elmo","Grover","Ernie","Kermit","Elmo has a pet goldfish named Dorothy."]],"medium":[["In Star Wars, what kind of creature is furry Chewbacca?","A Wookiee","An Ewok","A Jawa","A Hutt","Chewbacca helps Han Solo fly their spaceship."],["In Home Alone, who is Kevin trying to keep out of his house?","Two burglars","Two pirates","A dragon","His teacher","They call themselves the Wet Bandits."],["In Star Wars, who is the tall golden robot who worries about everything?","C-3PO","BB-8","Chewbacca","Yoda","He says he can speak more than six million languages."],["Which Muppet is a pig who loves Kermit?","Miss Piggy","Peppa","Wilbur","Porky","Miss Piggy is famous for her karate chop. Hi-yah!"],["In the movie E.T., what does the little alien want to do?","Phone home","Go swimming","Eat pizza","Drive a car","E.T. loves a candy called Reese’s Pieces."],["In The Wizard of Oz, what color is the brick road?","Yellow","Red","Green","Purple","Dorothy follows the road with her little dog, Toto."],["In Star Wars, what glowing swords do the Jedi use?","Lightsabers","Laser bats","Star swords","Glow sticks","Luke’s first lightsaber glows blue."],["What kind of animal is Kermit from The Muppets?","A frog","A pig","A bear","A dog","Kermit’s friend Miss Piggy is a pig and Fozzie is a bear."],["In Home Alone, which holiday is Kevin’s family away for?","Christmas","Halloween","Easter","Thanksgiving","Kevin’s family flies to Paris and forgets him at home."],["In Star Wars, what kind of helper is R2-D2?","A robot","A dog","A pilot","A wizard","In Star Wars, robots are called droids."]],"hard":[["In Star Wars, what is Han Solo’s ship called?","The Millennium Falcon","The Star Destroyer","The Death Star","The Razor Crest","Han Solo won the ship in a card game."],["Who is Bert’s best friend on Sesame Street?","Ernie","Elmo","Grover","Oscar","Ernie loves his rubber duckie and takes it into the bath."],["In The Wizard of Oz, which of Dorothy’s friends is made of metal?","The Tin Man","The Scarecrow","The Lion","Toto","He rusts in place whenever he gets caught in the rain."],["In Star Wars, which small furry creatures live in tree villages?","Ewoks","Wookiees","Jawas","Porgs","They look a lot like teddy bears with spears."],["On Sesame Street, which character loves numbers and laughs Ah ah ah?","The Count","Grover","Elmo","Big Bird","His full name is Count von Count."],["In the Paddington movies, what does the little bear love to eat?","Marmalade sandwiches","Honey","Fish sticks","Jelly beans","He keeps a spare one under his hat."],["In The Wizard of Oz, what is the name of Dorothy’s dog?","Toto","Fido","Rex","Spot","Toto was played by a female Cairn terrier named Terry."],["In the Harry Potter movies, what school do young wizards go to?","Hogwarts","Narnia","Oz Academy","Camelot","Students ride a train called the Hogwarts Express to get there."],["In E.T., what do the kids ride when they fly across the sky?","Bicycles","Skateboards","A broom","A sled","The picture of a bike crossing the Moon became one of the most famous in movies."],["What does Mary Poppins hold when she flies?","An umbrella","A broom","A balloon","A kite","Her umbrella has a handle shaped like a talking parrot’s head."]]},"toons":{"easy":[["Which Frozen character sings Let It Go?","Elsa","Anna","Olaf","Kristoff","Elsa builds a whole ice palace with her magic while she sings the song."],["Which movie has the song Hakuna Matata?","The Lion King","The Jungle Book","Tarzan","Bambi","Hakuna matata means no worries in the Swahili language."],["Which movie has the song We Don’t Talk About Bruno?","Encanto","Coco","Moana","Luca","Bruno is the uncle in the family who can see the future."],["In Frozen, what kind of animal is Sven?","A reindeer","A horse","A moose","A dog","Sven loves crunchy carrots and shares them with his pal Kristoff."],["In Finding Nemo, which blue fish keeps forgetting things?","Dory","Marlin","Gill","Bruce","Dory can read words and even tries to speak whale."],["In Toy Story, what kind of toy is Woody?","A cowboy","A spaceman","A dinosaur","A robot","Pull the string on Woody’s back and he talks."],["What yellow fruit do the Minions love most?","Bananas","Lemons","Pineapples","Mangoes","The Minions first showed up in the movie Despicable Me."],["In Cars, what is the rusty tow truck’s name?","Mater","Sally","Guido","Luigi","Mater says he is the best backward driver in the world."],["In Shrek, what kind of animal is Shrek’s chatty best friend?","A donkey","A horse","A goat","A pig","Donkey falls in love with a huge fire-breathing dragon."],["In The Lion King, what kind of animal is Pumbaa?","A warthog","A meerkat","A hyena","A hippo","Pumbaa and his pal Timon love to snack on bugs."],["In Aladdin, who pops out of the magic lamp?","The Genie","The Dragon","The Wizard","The Fairy","The Genie gives Aladdin three wishes."],["What is the name of Bluey’s little sister?","Bingo","Coco","Muffin","Socks","Bingo’s favorite toy is a stuffed bunny named Floppy."],["What does Peppa Pig love to jump in?","Muddy puddles","Piles of leaves","Snow drifts","Swimming pools","Peppa says you must wear your boots when you jump in them."],["Which Paw Patrol pup is a police dog?","Chase","Marshall","Rubble","Rocky","Chase is a German shepherd who drives a blue police car."],["What is the name of SpongeBob’s pet snail?","Gary","Patrick","Sandy","Squidward","Gary says meow just like a cat."],["What is the name of Mickey Mouse’s pet dog?","Pluto","Goofy","Donald","Chip","Pluto first showed up in a Mickey cartoon way back in 1930."],["Who is Dora the Explorer’s monkey friend?","Boots","Swiper","Tico","Benny","He got his name from the red boots he loves to wear."],["In Tom and Jerry, what kind of animal is Jerry?","A mouse","A cat","A rabbit","A hamster","Tom and Jerry cartoons have been making people laugh since 1940."],["What color is Thomas the Tank Engine?","Blue","Red","Green","Yellow","Thomas has the number 1 painted on his side."]],"medium":[["Who sings Under the Sea in The Little Mermaid?","Sebastian","Flounder","Scuttle","King Triton","Sebastian is a crab who works as the royal court composer."],["Which movie has the song A Whole New World?","Aladdin","Mulan","Hercules","Pocahontas","Aladdin and Jasmine sing it while flying on a magic carpet."],["In Moana, who sings You’re Welcome?","Maui","Tamatoa","Chief Tui","Gramma Tala","Maui is voiced by Dwayne Johnson, who is also known as The Rock."],["Which Frozen character sings a song called In Summer?","Olaf","Sven","Kristoff","Hans","Olaf is a snowman who dreams of relaxing on a warm, sunny beach."],["In Frozen, what is the name of Elsa’s little sister?","Anna","Ariel","Belle","Moana","Anna gets a white streak in her hair from Elsa’s ice magic."],["In Toy Story, which boy owns Woody and Buzz?","Andy","Sid","Max","Tommy","Andy writes his name on the bottom of his toys’ feet."],["In Despicable Me, who is the boss of the Minions?","Gru","Vector","Megamind","Bowser","Gru adopts three girls named Margo, Edith and Agnes."],["In The Lion King, who is Simba’s dad?","Mufasa","Scar","Zazu","Rafiki","Mufasa teaches Simba about the great Circle of Life."],["In Moana, what is the silly rooster called?","Heihei","Pua","Zazu","Iago","Heihei ends up sailing across the ocean with Moana."],["In Monsters, Inc., what does little Boo call Sulley?","Kitty","Teddy","Puppy","Bunny","Sulley is a giant blue monster with purple spots."],["In Kung Fu Panda, what is the panda’s name?","Po","Shifu","Oogway","Tai Lung","Po’s dad, Mr. Ping, is a goose who makes noodles."],["In Inside Out, which feeling is red?","Anger","Joy","Sadness","Fear","Fire shoots out of Anger’s head when he gets really mad."],["What is the name of Bluey’s dad?","Bandit","Stripe","Lucky","Rusty","Bandit’s job is digging up old bones as an archaeologist."],["Who is the boy who leads the Paw Patrol?","Ryder","Alex","Danny","Jake","Ryder calls the pups to the Lookout tower with his Pup Pad."],["Where does SpongeBob work as a cook?","The Krusty Krab","The Chum Bucket","Goo Lagoon","Weenie Hut Jr.","SpongeBob’s boss there is the penny-pinching Mr. Krabs."],["What is the name of Peppa Pig’s little brother?","George","Pedro","Danny","Richard","When he cries on the show, his tears squirt out like fountains."],["Which friend of Mickey Mouse wears a blue sailor suit?","Donald Duck","Goofy","Pluto","Minnie Mouse","Donald wears a sailor shirt and hat, but no pants."],["What color is Owlette’s suit in PJ Masks?","Red","Blue","Green","Purple","Owlette’s real name is Amaya, and she can fly."],["What does Doc McStuffins fix?","Toys","Cars","Robots","Bikes","Her patients come to life when she puts on her magic stethoscope."],["What is the name of the van in Scooby-Doo?","The Mystery Machine","The Ghost Bus","The Spooky Wagon","The Clue Cruiser","The van is painted blue and green with orange flowers."],["Which yellow Pokémon is Ash’s best buddy?","Pikachu","Charmander","Squirtle","Psyduck","Pikachu can zap things with electricity from its red cheeks."],["What does Daniel Tiger ride around his neighborhood?","A trolley","A school bus","A scooter","A wagon","Trolley goes ding ding as it rolls through the neighborhood."]],"hard":[["Which Disney movie has the song Be Our Guest?","Beauty and the Beast","Cinderella","Sleeping Beauty","Tangled","A talking candlestick named Lumiere leads the song at dinner time."],["Which movie has the song You’ve Got a Friend in Me?","Toy Story","Cars","Finding Nemo","Monsters, Inc.","Randy Newman wrote and sang the song for the 1995 film."],["In How to Train Your Dragon, what kind of dragon is Toothless?","A Night Fury","A Gronckle","A Deadly Nadder","A Monstrous Nightmare","Toothless can pull his teeth back into his gums."],["In Ratatouille, what is the name of the rat who cooks?","Remy","Emile","Linguini","Gusteau","Remy steers a young cook by tugging on his hair."],["In Coco, what is the name of Miguel’s dog?","Dante","Bolt","Max","Dug","Dante is a Xolo, a hairless kind of dog from Mexico."],["In Tangled, what kind of animal is Rapunzel’s pet Pascal?","A chameleon","A frog","A parrot","A squirrel","Pascal can change color to blend in with the things around him."],["In Finding Nemo, what is the name of Nemo’s dad?","Marlin","Gill","Crush","Bruce","Marlin swims all the way to Sydney, Australia, to find his son."],["In Encanto, what is Luisa’s magic gift?","Super strength","Super hearing","Talking to animals","Growing flowers","Luisa is strong enough to carry a whole pile of donkeys."],["In Zootopia, what kind of animal is Nick Wilde?","A fox","A rabbit","A sloth","A wolf","Nick teams up with Judy Hopps, a rabbit police officer."],["What is the name of Bluey’s mum?","Chilli","Trixie","Wendy","Calypso","Chilli works in airport security."],["What town do the Paw Patrol pups live in?","Adventure Bay","Foggy Bottom","Barkingburg","Sunny Shores","The pups zoom down a slide to reach their rescue trucks."],["What instrument does Squidward play in SpongeBob SquarePants?","Clarinet","Trumpet","Flute","Violin","Squidward thinks he plays beautifully, but his neighbors disagree."],["In Peppa Pig, what toy does George carry everywhere?","A dinosaur","A teddy bear","A robot","A train","Peppa’s own favorite toy is a bear named Teddy."],["What color hat does Curious George’s best friend wear?","Yellow","Red","Green","Blue","In the original books, he is known only as the Man with the Yellow Hat."],["What kind of animal is Arthur in the cartoon Arthur?","An aardvark","A mouse","A bear","A rabbit","Arthur’s best friend Buster is a rabbit."],["What is the name of Donald Duck’s girlfriend?","Daisy","Minnie","Clarabelle","Dolly","Daisy often wears a big bow on her head."],["What is the name of the bulldog in Tom and Jerry?","Spike","Rex","Buster","Bruno","Spike has a little puppy son named Tyke."],["Which little bird does Sylvester the cat always try to catch?","Tweety","Woodstock","Big Bird","Road Runner","Tweety lives in a cage in Granny’s house."]]},"heroes":{"easy":[["Which superhero shoots webs and swings between tall buildings?","Spider-Man","Batman","Superman","Iron Man","Spider-Man got his powers from the bite of a special spider."],["What does Spider-Man shoot from his wrists?","Webs","Fire","Water","Ice","Spider-Man uses his webs to swing and to catch bad guys."],["What color is Superman’s cape?","Red","Green","Yellow","Purple","Superman’s suit is blue with a red cape and red boots."],["Which superhero wears a suit of red and gold metal armor?","Iron Man","Batman","Aquaman","The Flash","Iron Man’s suit lets him fly like a rocket."],["What does Captain America throw at bad guys?","His shield","His hat","His boots","A hammer","His shield always seems to bounce right back to him."],["What color is the Hulk?","Green","Blue","Red","Yellow","The Hulk was gray in his very first comic book in 1962."],["Which superhero dresses like a bat?","Batman","Superman","Spider-Man","Aquaman","Batman has no superpowers. He uses gadgets, training and his brain."],["What big letter is on Superman’s chest?","S","X","B","M","In the comics, the S is his family’s symbol from the planet Krypton."],["What colors are Spider-Man’s classic suit?","Red and blue","Green and purple","Black and yellow","Pink and white","In the story, Spider-Man sewed his first suit himself."],["Which superhero carries a big hammer?","Thor","Hulk","The Flash","Robin","Thor comes from old Norse stories about a god of thunder."]],"medium":[["Which superhero carries a round shield with a star?","Captain America","Thor","Iron Man","Black Panther","Captain America’s real name is Steve Rogers."],["In The Incredibles, which family member can turn invisible?","Violet","Dash","Jack-Jack","Mr. Incredible","Violet can also make force fields to protect her family."],["Which PJ Masks hero dresses like a cat?","Catboy","Gekko","Owlette","Romeo","Catboy is super fast and has super hearing."],["Which superhero is also a king and dresses like a big black cat?","Black Panther","Batman","Hawkeye","Ant-Man","Black Panther is the king of a land called Wakanda."],["What does the Hulk like to shout?","Hulk smash!","Hulk sleep!","Hulk dance!","Hulk hungry!","The madder the Hulk gets, the stronger he gets."],["Which green rock makes Superman weak?","Kryptonite","Emerald","Jade","Moss rock","Kryptonite is made of pieces of Superman’s home planet, Krypton."],["What is the name of Batman’s car?","The Batmobile","The Batwagon","The Night Rider","The Bat Bus","Batman also has a Batcycle, a Batboat and a Batplane."],["Which superhero is the fastest runner?","The Flash","Batman","Hulk","Aquaman","The Flash can run fast enough to race across water."],["Which superhero lives under the sea and can talk to fish?","Aquaman","Iron Man","Thor","Robin","Aquaman is the king of the underwater city of Atlantis."],["Who is Batman’s young helper?","Robin","Alfred","The Flash","The Joker","Robin first teamed up with Batman in the comics in 1940."]],"hard":[["In The Incredibles, what is Dash’s superpower?","Super speed","Turning invisible","Stretching","Flying","Dash is so fast he can run on top of water."],["What is Batman’s real name?","Bruce Wayne","Clark Kent","Peter Parker","Steve Rogers","Batman has no superpowers, just smart gadgets and lots of training."],["In Spidey and His Amazing Friends, what is Ghost-Spider’s real name?","Gwen","Mary","Betty","Lucy","Gwen, Peter and Miles work together as Team Spidey."],["What is the name of the baby in The Incredibles?","Jack-Jack","Dash","Tony","Bob","Jack-Jack has more superpowers than anyone else in the family."],["Which superhero has sharp claws that pop out of his hands?","Wolverine","Cyclops","Thor","Superman","Wolverine can also heal from almost any hurt very quickly."],["What can Superman shoot from his eyes?","Heat beams","Bubbles","Spider webs","Snowballs","Superman can also see through walls with his X-ray vision."],["What city does Batman protect?","Gotham City","Metropolis","New York","Star City","Gotham is an old nickname for New York City."],["What does Wonder Woman use to make bad guys tell the truth?","A golden lasso","A silver sword","A magic ring","A net","It is called the Lasso of Truth."],["What is Spider-Man’s real name?","Peter Parker","Clark Kent","Bruce Banner","Tony Stark","Peter Parker is a high school student from Queens in New York City."],["In the Avengers, who turns into the Hulk?","Bruce Banner","Bruce Wayne","Steve Rogers","Peter Parker","Bruce Banner is a scientist who was hit by gamma rays."]]},"music":{"easy":[["Which instrument do you hit with sticks?","Drum","Flute","Violin","Trumpet","Drums are some of the oldest instruments in the world."],["What does the Itsy Bitsy Spider climb up?","A water spout","A tall tree","A garden wall","A ladder","In Britain, the same little spider is called Incy Wincy."],["Where does Old MacDonald keep his animals?","On a farm","At a zoo","In a circus","In a pet shop","You can add any animal you like to make the song go on and on."],["What is the girl group in KPop Demon Hunters called?","Huntrix","BLACKPINK","TWICE","NewJeans","The three members of the group are Rumi, Mira and Zoey."],["Which instrument has black and white keys?","Piano","Guitar","Trumpet","Violin","A piano makes its sound when little hammers hit strings inside it."],["In the Trolls movies, who is the pink troll who loves to sing?","Poppy","Branch","Bridget","Cooper","Poppy loves hug time, which happens every hour in Troll Village."],["What was Humpty Dumpty sitting on before he fell?","A wall","A chair","A horse","A roof","The rhyme never says Humpty is an egg, but pictures always show him as one."]],"medium":[["Which string instrument is usually played with a bow?","Violin","Guitar","Harp","Banjo","A violin bow is strung with hair from a horse’s tail."],["What is the boy band in KPop Demon Hunters called?","Saja Boys","BTS","Stray Kids","TXT","The Saja Boys are secretly demons in disguise."],["In Hickory Dickory Dock, what did the mouse run up?","A clock","A tree","A hill","A ladder","When the bell chimes one o’clock, the mouse scurries back down again."],["Which animal followed Mary to school in the nursery rhyme?","A lamb","A puppy","A duck","A pony","Thomas Edison recited this rhyme to test his very first sound recorder."],["In Coco, what instrument does Miguel play?","Guitar","Trumpet","Violin","Drums","Miguel teaches himself by watching old films of his hero, Ernesto de la Cruz."],["How do you play a xylophone?","Hit it with mallets","Blow into it","Pluck its strings","Shake it","The word xylophone comes from Greek words meaning wood and sound."]],"hard":[["In Trolls, which grumpy troll does not want to sing at first?","Branch","Biggie","Cooper","Guy Diamond","Branch is voiced by pop star Justin Timberlake."],["Which instrument has a long slide you push and pull?","Trombone","Trumpet","Tuba","Clarinet","Moving the slide in and out makes the notes go lower or higher."],["Who leads an orchestra by waving a small stick?","The conductor","The composer","The pianist","The drummer","The little stick they wave to keep everyone in time is called a baton."],["Who is the leader of the Saja Boys in KPop Demon Hunters?","Jinu","Abby","Mystery","Romance","Jinu’s animal companions are a big blue tiger and a cheeky magpie."],["In The Jungle Book, which bear sings The Bare Necessities?","Baloo","Bagheera","King Louie","Kaa","Baloo teaches the boy Mowgli to relax and enjoy life in the jungle."],["In the rhyme Hey Diddle Diddle, what does the cow jump over?","The moon","The barn","The fence","The river","In the same silly rhyme, a dish runs off with a spoon."],["How many keys does a full-size piano have?","88","48","66","100","There are 52 white keys and 36 black keys."],["Which family of instruments does the trumpet belong to?","Brass","Woodwind","Strings","Percussion","Players of these instruments make sound by buzzing their lips into a mouthpiece."]]},"vgames":{"easy":[["What is the name of Mario’s brother who wears green?","Luigi","Wario","Toad","Yoshi","Luigi got his own spooky adventure in a game called Luigi’s Mansion."],["What type of Pokémon is Pikachu?","Electric","Fire","Water","Grass","Pikachu stores its electricity in the red pouches on its cheeks."],["In Minecraft, what green monster sneaks up and goes boom?","Creeper","Skeleton","Spider","Enderman","The Creeper began as a mistake made while trying to build a pig."],["What yellow game hero eats dots in a maze?","Pac-Man","Sonic","Kirby","Donkey Kong","Pac-Man’s creator says the shape came from a pizza with a slice missing."],["In Mario games, what does a Fire Flower let Mario throw?","Fireballs","Snowballs","Hammers","Coins","Mario’s overalls turn white and red when he picks one up."],["What shiny gold things does Mario collect?","Coins","Keys","Bells","Rocks","In many Mario games, 100 coins earn an extra life."],["In Minecraft, which pink animal says oink?","Pig","Sheep","Cow","Chicken","You can ride a Minecraft pig if you have a saddle."],["Which pink puffball hero can suck up his enemies?","Kirby","Yoshi","Toad","Sonic","Kirby can also puff up with air and float."],["What color is Mario’s hat?","Red","Green","Blue","Yellow","The big M on Mario’s hat stands for Mario."],["In Minecraft, what shape is almost everything made of?","Blocks","Balls","Triangles","Noodles","Each Minecraft block is meant to be one meter on every side."]],"medium":[["What kind of animal is Mario’s friend Yoshi?","Dinosaur","Frog","Turtle","Kangaroo","Yoshi first hatched from an egg in the game Super Mario World."],["Which Pokémon is an orange lizard with a flame on its tail?","Charmander","Squirtle","Bulbasaur","Eevee","Charmander grows up to become the mighty flying Charizard."],["In Minecraft, what tool do you use to mine stone?","Pickaxe","Shovel","Hoe","Fishing rod","A wooden pickaxe is one of the very first tools most players craft."],["What blue hedgehog is known for running very fast?","Sonic","Knuckles","Tails","Kirby","Sonic grabs golden rings as he zooms through each level."],["In Mario Kart, which fruit peel makes racers spin out?","Banana","Orange","Apple","Lemon","Racers can drag a banana behind their kart to block shells."],["What kind of animal is Donkey Kong?","A gorilla","A donkey","A bear","A lion","Donkey Kong loves bananas and wears a red tie."],["In Minecraft, what do you sleep in to skip the night?","A bed","A boat","A chest","A minecart","You cannot sleep if monsters are too close."],["Which little friend with a mushroom for a head helps Princess Peach?","Toad","Boo","Wario","Koopa","Toad’s mushroom cap is white with red spots."],["In Pokémon, what kind of animal does Squirtle look like?","A turtle","A frog","A fish","A duck","Squirtle is a Water-type Pokémon."],["Who is the princess Mario is always trying to rescue?","Princess Peach","Princess Zelda","Princess Daisy","Princess Elsa","Princess Peach rules the Mushroom Kingdom."]],"hard":[["What Pokémon does Eevee become when it uses a Water Stone?","Vaporeon","Jolteon","Flareon","Umbreon","Vaporeon was one of the three original choices for evolving Eevee."],["In Minecraft, what do you feed a wolf to tame it?","Bones","Fish","Carrots","Wheat","A tamed wolf wears a collar, and you can dye it any color."],["In the Zelda games, what is the hero’s name?","Link","Zelda","Ganon","Epona","Lots of people think the hero is Zelda, but she is the princess."],["How many squares make up each falling piece in Tetris?","4","2","3","5","The name Tetris comes from tetra, the Greek word for four."],["What ghost in Mario games hides its face when you look at it?","Boo","Toad","Goomba","Shy Guy","Boo only sneaks closer when Mario turns his back."],["What is the name of Mario’s greedy rival who wears yellow and purple?","Wario","Waluigi","Bowser","Toad","Wario’s name is Mario with the M flipped upside down."],["In Minecraft, what do you put on a stick to make a torch?","Coal","Sand","Wool","String","Torches keep monsters from appearing in the dark."],["What Pokémon does Pikachu evolve into?","Raichu","Pichu","Charizard","Eevee","Pikachu needs a Thunder Stone to evolve."],["Which red character in the Sonic games can glide and climb walls?","Knuckles","Tails","Shadow","Amy","Knuckles guards a giant gem called the Master Emerald."],["What does Sonic the Hedgehog collect as he runs?","Gold rings","Red apples","Blue coins","Silver stars","If Sonic gets hit, his rings scatter and he can grab some back."]]},"games":{"easy":[["In tic-tac-toe, how many in a row do you need to win?","3","2","4","5","In Britain, tic-tac-toe is called noughts and crosses."],["In a game of tag, what do we call the player who chases?","It","Out","Up","Base","In freeze tag, tagged players must stand still like statues."],["What toy bricks snap together so you can build things?","LEGO","Play-Doh","Hot Wheels","Slinky","LEGO bricks made back in 1958 still snap onto brand-new ones."],["What kind of puzzle has many pieces that lock together into a picture?","Jigsaw","Crossword","Maze","Riddle","The first jigsaw puzzles were cut-up maps used to teach geography."],["In Hungry Hungry Hippos, what do the hippos gobble up?","Marbles","Fish","Leaves","Coins","Players slap a lever to make their hippo’s neck stretch out and chomp."],["What game do you play by jumping on numbered squares drawn in chalk?","Hopscotch","Leapfrog","Tag","Red Rover","Kids have played hopscotch for hundreds of years all around the world."],["What do you roll to see how many spaces to move in a board game?","Dice","Marbles","Coins","Buttons","One of them is called a die."],["What toy do you fly in the sky on a windy day?","A kite","A yo-yo","A top","A drum","Kites were invented in China more than 2,000 years ago."],["In hide-and-seek, what does the seeker do while everyone hides?","Counts","Sings","Sleeps","Jumps","Then the seeker shouts: Ready or not, here I come!"],["What soft, cuddly toy do many kids hug at bedtime?","A teddy bear","A toy truck","A rubber ball","A jump rope","Teddy bears are named after President Teddy Roosevelt."]],"medium":[["What game do you win by shouting its name after five in a row?","Bingo","Checkers","Dominoes","Go Fish","In American bingo, the balls are numbered from 1 to 75."],["What round toy rolls down a string and climbs back up to your hand?","Yo-yo","Slinky","Frisbee","Marble","A yo-yo trick called walk the dog rolls it along the floor."],["In Duck, Duck, Goose, what shape do the players sit in?","A circle","A line","A square","A triangle","In Minnesota, many kids call this game Duck, Duck, Gray Duck."],["How many sides does a Rubik’s Cube have?","6","4","8","9","Each side of a Rubik’s Cube has nine little squares."],["In the game Operation, what part of the patient lights up red?","Nose","Ear","Toe","Knee","The patient on the Operation board is named Cavity Sam."],["What colors are the two sets of pieces in a classic game of checkers?","Red and black","Blue and pink","Green and gold","White and purple","Each player starts with 12 pieces."],["What big ring do you spin around your waist?","A Hula-Hoop","A lasso","A Slinky","A Frisbee","The Hula-Hoop was a giant fad in 1958."],["What do you blow through a wand to make shiny floating balls?","Bubbles","Balloons","Marbles","Snowflakes","Bubbles are round because air pushes out evenly in every direction."],["Which tiny metal toy cars race down orange tracks?","Hot Wheels","Tonka trucks","Lincoln Logs","Tinkertoys","Hot Wheels cars first went on sale in 1968."],["In the game Simon Says, when should you do what the leader says?","Only after Simon says","Every time","Never","When you feel like it","If you move when the leader did not say Simon says first, you are out."]],"hard":[["What board game has you buy houses and hotels?","Monopoly","Sorry!","Candy Land","Checkers","The man in the top hat on the box was first named Rich Uncle Pennybags."],["What toy has a face with eyes, ears and a nose you can swap?","Mr. Potato Head","Barbie","Furby","Slinky Dog","At first, kids stuck the parts into a real potato from the kitchen."],["In tetherball, what is the ball tied to?","A pole","A tree","A fence","A net","Players hit the ball opposite ways to wrap the rope all the way around."],["In a sudoku puzzle, what do you write in the empty boxes?","Numbers","Letters","Colors","Shapes","Sudoku is a Japanese name that means single number."],["What are the dots on a domino called?","Pips","Pegs","Chips","Beans","The dots on dice are called pips too."],["In Chutes and Ladders, what happens when you land on a chute?","You slide down","You climb up","You roll again","You win","The game is based on a very old game from India called Snakes and Ladders."],["What is the biggest number on a regular die?","6","4","10","12","The dots on opposite sides of a die always add up to seven."],["In musical chairs, what do you do when the music stops?","Grab a chair","Clap your hands","Hide","Sing along","One chair is taken away after every round."],["Which doll has a friend named Ken?","Barbie","Elsa","Polly Pocket","Raggedy Ann","Barbie first went on sale in 1959."],["In checkers, what does a piece become when it reaches the other side?","A king","A queen","A knight","A star","A king can move both forward and backward."]]},"sports":{"easy":[["What colors do the Green Bay Packers wear?","Green and gold","Red and white","Blue and orange","Purple and black","Fans love the colors so much that the team is nicknamed the Green and Gold."],["In soccer, what do you mostly use to move the ball?","Your feet","Your hands","Your elbows","Your chin","Soccer is called football in most of the world because players use their feet."],["What do you swing to hit a baseball?","A bat","A racket","A club","A paddle","Big league bats are carved from wood, often from maple or ash trees."],["In a game of tag, what is the chaser called?","It","Out","Up","Go","In freeze tag, tagged players stand still like statues until a friend frees them."],["In basketball, where must the ball go to score?","Through the hoop","Into the end zone","Over the fence","Past the goalie","A basketball hoop hangs ten feet above the floor."],["What do hockey players wear on their feet?","Ice skates","Cleats","Sneakers","Snow boots","Skate blades are sharpened so players can stop and turn fast on the ice."],["What game has you hop over a rope that swings?","Jump rope","Hopscotch","Leapfrog","Four square","Double Dutch is a jump rope game that uses two ropes turning at the same time."],["What do swimmers wear to keep water out of their eyes?","Goggles","Mittens","Earmuffs","Shin guards","Many racers also wear a tight cap to help them slide through the water."],["Which state is home to the Green Bay Packers?","Wisconsin","Minnesota","Illinois","Michigan","The Packers have played in Green Bay ever since the team began in 1919."],["What letter is on the side of a Packers helmet?","G","P","W","B","The G logo was first put on Packers helmets in 1961."]],"medium":[["In baseball, how many strikes make an out?","3","2","4","5","Fans sing about three strikes in the song Take Me Out to the Ball Game."],["What is the name of the Packers’ home stadium?","Lambeau Field","Soldier Field","Wrigley Field","Fenway Park","It opened in 1957 and was later named for Curly Lambeau, who started the team."],["In soccer, which player may catch the ball with their hands?","The goalie","The striker","The pitcher","The umpire","Goalies wear a different color shirt so the referee can spot them easily."],["Who wears a striped shirt and blows a whistle in a football game?","The referee","The coach","The quarterback","The mascot","Football referees are nicknamed zebras because of their black and white stripes."],["What food do Packers fans wear as a silly hat?","Cheese","Pizza","Pancakes","Popcorn","The foam wedge hats are why Packers fans are called Cheeseheads."],["What do hockey players shoot instead of a ball?","A puck","A birdie","A beanbag","A marble","Pucks are frozen before big games so they slide better and bounce less."],["In which sport can you make a slam dunk?","Basketball","Baseball","Bowling","Golf","To dunk, a player jumps high and pushes the ball down through the hoop."],["In which game do you kick a rubber ball and run the bases?","Kickball","Dodgeball","Four square","Tetherball","Kickball follows many baseball rules, but nobody needs a bat or a glove."],["At the Olympics, what kind of medal does the winner get?","Gold","Silver","Bronze","Copper","Olympic gold medals are mostly made of silver with a thin coat of gold on top."],["In golf, where are you trying to put the ball?","In a hole","In a hoop","In a net","In a bucket","Getting the ball in with just one swing is called a hole in one."]],"hard":[["In football, how many points is a touchdown worth?","6","3","4","10","After a touchdown, the team gets a chance to kick for one extra point."],["What kind of animal is Bucky, the University of Wisconsin mascot?","A badger","A beaver","A bear","A raccoon","Wisconsin is called the Badger State, so Bucky fits right in."],["How many rings are on the Olympic flag?","5","3","4","6","The rings are blue, yellow, black, green and red on a white flag."],["In bowling, what is knocking down all ten pins in one roll called?","A strike","A spare","A bullseye","A slam","Knocking them all down with two rolls is called a spare."],["In baseball, who throws the ball to the batter?","The pitcher","The catcher","The shortstop","The umpire","The pitcher stands on a small hill of dirt called the mound."],["In football, what is the scoring area at each end of the field called?","The end zone","The goal box","The dugout","The finish line","Each end zone on a football field is ten yards deep."],["What is it called when a Packer jumps into the crowd after scoring?","The Lambeau Leap","The Packer Pounce","The Green Bay Bounce","The Cheese Hop","Happy fans in the front row give the player hugs and pats on the back."],["In soccer, what color card sends a player out of the game?","Red","Yellow","Green","Blue","A yellow card is only a warning, but two yellows add up to a red."],["How many yards is a football field from goal line to goal line?","100","50","200","500","The 50-yard line marks the exact middle of the field."],["What tiny stand holds a golf ball for the first hit?","A tee","A cone","A wicket","A cleat","Football kickers use a tee too, to hold the ball up for kickoffs."]]},"animals":{"easy":[["What does a caterpillar turn into when it grows up?","Butterfly","Bee","Ladybug","Dragonfly","A butterfly tastes its food with its feet."],["What is a baby cow called?","Calf","Foal","Lamb","Piglet","A calf can stand up and walk about an hour after it is born."],["What do giant pandas eat most of the day?","Bamboo","Fish","Honey","Acorns","A panda can spend more than ten hours a day just eating."],["How many legs does a spider have?","Eight","Six","Four","Ten","Most spiders also have eight eyes."],["Which sea animal squirts ink to hide from danger?","Octopus","Starfish","Crab","Seahorse","An octopus has no bones, so it can squeeze into tiny spaces."],["Which big cat has orange fur with black stripes?","Tiger","Lion","Cheetah","Leopard","A tiger’s skin is striped too, not just its fur."],["Which farm animal gives us wool for warm sweaters?","Sheep","Pig","Chicken","Cow","A sheep’s wool keeps growing, so it needs a haircut every year."],["What sweet food do bees make?","Honey","Milk","Jam","Syrup","Bees make honey from the sweet nectar they collect from flowers."],["Which bird cannot fly but is a great swimmer?","Penguin","Eagle","Parrot","Owl","Penguins use their wings like flippers to zoom underwater."],["Which small pet stuffs food into its cheeks?","Hamster","Goldfish","Rabbit","Kitten","Hamsters sleep most of the day and get busy at night."]],"medium":[["What is a baby frog called?","Tadpole","Cub","Chick","Fawn","A tadpole breathes with gills like a fish until it grows lungs."],["What body covering do only birds have?","Feathers","Fur","Scales","Shells","Feathers keep birds warm and dry as well as helping them fly."],["Which dinosaur had three horns on its face?","Triceratops","Stegosaurus","Brachiosaurus","Velociraptor","Triceratops ate plants and had a big bony frill behind its head."],["Which animal carries its baby in a pouch?","Kangaroo","Giraffe","Zebra","Monkey","A newborn kangaroo is about the size of a jellybean."],["Which sea animal can grow back a lost arm?","Starfish","Dolphin","Seahorse","Whale","Most starfish have five arms, but some kinds have many more."],["How many legs does an insect have?","Six","Four","Eight","Ten","Insects also have two feelers on their heads called antennae."],["Which bird hunts at night and can turn its head very far?","Owl","Duck","Robin","Chicken","Owls fly almost silently because their feathers are so soft."],["Which bug lights up on summer nights?","Firefly","Ladybug","Grasshopper","Ant","Fireflies flash their lights to find each other in the dark."],["What is a group of wolves called?","Pack","Herd","Flock","School","Wolves in a pack howl to talk to each other from far away."],["Which of these animals is a reptile?","Turtle","Frog","Dolphin","Penguin","Reptiles like turtles have scaly skin and breathe air with lungs."]],"hard":[["What is the biggest animal in the world?","Blue whale","Elephant","Giraffe","Great white shark","A blue whale’s tongue can weigh as much as an elephant."],["What do we call an animal that eats only plants?","Herbivore","Carnivore","Omnivore","Predator","Cows, rabbits and elephants are all herbivores."],["Where do polar bears live in the wild?","The Arctic","Antarctica","The Amazon","The Sahara","Polar bears never meet wild penguins, because penguins live far to the south."],["What is a baby goat called?","Kid","Cub","Pup","Fawn","A baby goat can stand and take its first steps soon after it is born."],["What is the long winter sleep of some animals called?","Hibernation","Migration","Camouflage","Molting","A hibernating animal’s heartbeat slows way down to save energy."],["Which dinosaur had big plates on its back and a spiky tail?","Stegosaurus","Triceratops","Velociraptor","Diplodocus","Stegosaurus ate plants and had a very small brain for its size."],["Frogs and toads belong to which animal group?","Amphibians","Reptiles","Mammals","Fish","Most amphibians start life in water and move onto land as adults."],["Spiders belong to which animal group?","Arachnids","Insects","Reptiles","Mammals","Scorpions and ticks are arachnids too."],["Which tiny bird can fly backward?","Hummingbird","Sparrow","Robin","Wren","A hummingbird’s wings beat so fast that they make a humming sound."],["Pet dogs came from which wild animal long ago?","Wolf","Fox","Bear","Hyena","People and dogs have been living together for thousands of years."]]},"sci":{"easy":[["What part of your face do you use to smell a flower?","Nose","Ears","Chin","Eyes","Smells seem weaker when you have a cold because your nose is stuffed up."],["What shines in the sky and gives us daylight?","The Sun","The Moon","A comet","A cloud","The Sun is a star, and it is so big that about a million Earths could fit inside."],["What falls from clouds as soft white flakes?","Snow","Rain","Hail","Fog","Snowflakes are tiny ice crystals that usually have six sides."],["What part of a plant grows down into the soil?","Roots","Leaves","Flowers","Buds","Carrots and radishes are roots that people eat."],["What does ocean water taste like?","Salty","Sweet","Sour","Spicy","Much of the sea’s salt was washed out of rocks by rain and rivers."],["What hot melted rock flows out of a volcano?","Lava","Mud","Sand","Clay","When lava cools down, it hardens into brand new rock."],["Which sense do you use to listen to music?","Hearing","Smell","Sight","Balance","Sound travels through the air as tiny wiggles called vibrations."],["What hard white things in your mouth help you chew?","Teeth","Lips","Gums","Cheeks","The outside of a tooth, called enamel, is the hardest stuff in your body."]],"medium":[["What do we call all the bones in your body together?","Skeleton","Backbone","Veins","Stomach","Babies have more bones than grown-ups because some bones join together later."],["What tool tells you how hot or cold it is?","Thermometer","Ruler","Compass","Scale","Water freezes at 32 degrees Fahrenheit, which is 0 degrees Celsius."],["What is the rough outer skin of a tree trunk called?","Bark","Shell","Peel","Husk","Cork comes from the bark of a tree called the cork oak."],["What makes most of the waves on the ocean?","Wind","Fish","Rain","Boats","The stronger and longer the wind blows, the bigger the waves get."],["What is it called when the ground suddenly shakes?","Earthquake","Blizzard","Flood","Heat wave","Earthquakes happen when huge pieces of Earth’s rocky crust suddenly slip."],["Which sense tells you a blanket is soft?","Touch","Sight","Smell","Hearing","Your fingertips are some of the most sensitive spots on your whole body."],["Which body part pumps blood all day and night?","Heart","Stomach","Liver","Brain","Your heart is a muscle about the size of your fist."],["What is the loud boom that follows a flash of lightning?","Thunder","Echo","Hail","Drizzle","Light travels faster than sound, so you see the flash before you hear the boom."]],"hard":[["Which body parts fill with air when you breathe in?","Lungs","Kidneys","Liver","Stomach","You have two lungs, and the left one is a bit smaller to leave room for your heart."],["What do we call a cloud that sits on the ground?","Fog","Frost","Hail","Dew","Fog is made of tiny drops of water floating in the air."],["What yellow dust do flowers make?","Pollen","Sand","Sugar","Flour","Pollen carried from flower to flower helps plants make seeds."],["What is the biggest ocean on Earth?","Pacific Ocean","Atlantic Ocean","Indian Ocean","Arctic Ocean","The Pacific is bigger than all of Earth’s land put together."],["What is a shell or bone that turned to stone over millions of years?","A fossil","A crystal","A pebble","A magnet","Fossils show us living things from long before there were any people."],["What do the tiny bumps on your tongue help you do?","Taste","Hear","See","Smell","The bumps hold taste buds, and your body swaps in new ones every week or two."],["What pulls on your bones so you can move?","Muscles","Veins","Nails","Hair","You use muscles in your face every time you smile."]]},"space":{"easy":[["What tall machine blasts off to carry people into space?","A rocket","An airplane","A helicopter","A submarine","A rocket must go about 17,500 miles an hour to stay in orbit around Earth."],["What band of colors can appear when the sun shines through rain?","A rainbow","A lightning bolt","A shooting star","A snow cloud","Raindrops split sunlight into its colors, with red along the top of the bow."],["When can you see the stars best?","At night","At lunch","In the morning","In the rain","The stars are always there. The Sun is just too bright to see them by day."],["What do astronauts do in space because there is so little gravity?","Float","Sink","Shrink","Melt","Astronauts strap into sleeping bags so they do not drift away."],["Which of these is the biggest?","The Sun","The Earth","The Moon","A mountain","More than a million Earths could fit inside the Sun."],["How many moons does the Earth have?","1","2","5","10","Some planets have lots of moons. Saturn has more than 100."],["What big, bright star warms the Earth during the day?","The Sun","The Moon","Mars","A comet","The Sun is a star. It only looks bigger than the others because it is so close."],["What planet do we live on?","Earth","Mars","The Moon","Jupiter","Earth is the only planet we know of that has living things."],["What twinkles in the sky at night?","Stars","Clouds","Kites","Rainbows","Stars twinkle because their light wiggles as it passes through our air."],["What shape is the Earth?","Round like a ball","Flat like a plate","Square like a box","Pointy like a cone","Photos taken from space show Earth as a blue and white ball."]],"medium":[["Which planet is called the Red Planet?","Mars","Venus","Saturn","Neptune","Mars looks red because its dusty soil is full of rust."],["What do we call a person who travels into space?","Astronaut","Sailor","Diver","Lifeguard","Astronauts float in space, so they strap into sleeping bags at bedtime."],["What do you call the path a planet takes around the Sun?","An orbit","A lap","A track","A slide","Earth’s path around the Sun takes one whole year."],["What do astronauts wear on their heads?","A helmet","A crown","A cap","A scarf","The helmet has a gold visor to block the bright sunlight."],["What space object has a long, glowing tail?","A comet","A planet","A moon","A cloud","A comet is like a giant dirty snowball."],["What is the Moon made of?","Rock","Cheese","Ice cream","Clouds","People used to joke that the Moon was made of green cheese."],["What do astronauts wear to stay safe in space?","A space suit","A raincoat","A swimsuit","Pajamas","A space suit carries the air an astronaut needs to breathe."],["How many planets go around our Sun?","8","5","10","12","There were nine until Pluto was renamed a dwarf planet."],["What goes around the Earth and lights up our night sky?","The Moon","The Sun","Mars","A comet","The Moon has no light of its own. It shines by reflecting sunlight."],["What do you call the big round holes all over the Moon?","Craters","Caves","Puddles","Volcanoes","Craters were made by space rocks crashing into the Moon."]],"hard":[["Which planet is famous for its big bright rings?","Saturn","Mars","Venus","Earth","Saturn’s rings are made of countless chunks of ice and rock."],["Which planet is closest to the Sun?","Mercury","Venus","Earth","Jupiter","Mercury zooms all the way around the Sun in just 88 days."],["How long does Earth take to go once around the Sun?","One year","One day","One week","One month","The trip takes about 365 days, plus an extra quarter of a day."],["What shape does the Moon look like when only a thin sliver shows?","A crescent","A square","A star","A heart","A crescent moon looks a bit like a banana."],["What do you call a robot car that drives around on Mars?","A rover","A tractor","A scooter","A wagon","Mars rovers have names like Curiosity and Perseverance."],["What is at the center of our solar system?","The Sun","The Earth","The Moon","Mars","All eight planets travel around it."],["What do we call the Sun and all the planets that go around it?","The solar system","The galaxy","The universe","The sky","Solar means having to do with the Sun."],["What tool do people use to look at stars and planets up close?","A telescope","A microscope","A periscope","A flashlight","With even a small telescope you can see the rings of Saturn."],["Who was the first person to walk on the Moon?","Neil Armstrong","Buzz Lightyear","George Washington","Albert Einstein","He stepped onto the Moon in July 1969."],["What do we call it when the Moon looks like a full, bright circle?","A full moon","A new moon","A half moon","A blue moon","A full moon happens about once every month."]]},"world":{"easy":[["Which frozen continent sits at the very bottom of the globe?","Antarctica","Africa","Asia","Europe","Antarctica is the coldest and windiest continent on Earth."],["What do we call a very dry place that gets almost no rain?","A desert","A jungle","A swamp","A meadow","Some deserts are freezing cold instead of hot."],["In which country do kangaroos and koalas live in the wild?","Australia","Canada","India","Brazil","A baby kangaroo is called a joey and rides in its mother’s pouch."],["In stories, where at the top of the world does Santa live?","The North Pole","The South Pole","The Sahara","The Amazon","There is no land at the North Pole, just ice floating on the sea."],["What is a round model of the Earth that you can spin called?","A globe","A compass","An atlas","A telescope","A globe is tilted because the real Earth leans a little as it spins."],["What do we call land that has water all the way around it?","An island","A mountain","A valley","A canyon","Some islands are really the tops of underwater mountains."],["What do we call a mountain that can shoot out hot lava?","A volcano","A glacier","A canyon","A geyser","The islands of Hawaii were built by volcanoes rising from the sea floor."],["On most maps, what color shows oceans and lakes?","Blue","Green","Brown","Yellow","Mapmakers often use green for low land and brown for mountains."],["What do we call the big blue body of salt water that covers most of the Earth?","The ocean","The pond","The river","The puddle","Oceans cover almost three quarters of our planet."],["What do we call a sandy place next to the sea?","A beach","A swamp","A forest","A farm","Sand is made of tiny bits of rock and seashells."]],"medium":[["Which tall iron tower stands in the middle of Paris, France?","Eiffel Tower","Big Ben","Space Needle","Leaning Tower of Pisa","The Eiffel Tower gets a new coat of paint about every seven years."],["Which country has wild pandas and a Great Wall?","China","Japan","India","Egypt","The Great Wall is thousands of miles long and took many centuries to build."],["Which continent is home to wild giraffes, zebras and hippos?","Africa","Europe","Australia","Antarctica","Wild giraffes, the tallest animals on Earth, live only in Africa."],["What is a warm, rainy forest full of monkeys and parrots called?","A rainforest","A tundra","A prairie","A desert","In some rainforests it rains nearly every single day."],["Big Ben is a famous clock tower in which city?","London","Paris","Rome","Madrid","London’s red double-decker buses are famous around the world."],["In which country do the Great Pyramids of Giza stand?","Egypt","India","Greece","Turkey","The pyramids were built as tombs for kings called pharaohs."],["Which animal is called the ship of the desert?","A camel","A horse","An elephant","A donkey","A camel’s hump stores fat, not water."],["In which country do people speak French and eat croissants?","France","Japan","Mexico","Egypt","France is the most visited country in the world."],["What do we call the very top of a mountain?","The peak","The base","The cave","The shore","The tops of very tall mountains are covered in snow all year."],["Which country is famous for sushi and cherry blossoms?","Japan","Brazil","Canada","Kenya","Japan is made up of thousands of islands."]],"hard":[["Which country in Europe is shaped like a tall boot?","Italy","France","Spain","Greece","The toe of Italy’s boot points at the island of Sicily."],["What is the biggest hot desert in the world?","The Sahara","The Mojave","The Gobi","The Kalahari","The Sahara is about as big as the whole United States."],["What is the highest mountain on Earth?","Mount Everest","Mount Fuji","Mount Kilimanjaro","Mount Olympus","Mount Everest is so high that climbers bring extra air to breathe."],["Which ocean is the biggest in the world?","Pacific Ocean","Atlantic Ocean","Indian Ocean","Arctic Ocean","The Pacific is bigger than all the land on Earth put together."],["The beautiful white Taj Mahal is in which country?","India","China","Egypt","Japan","The Taj Mahal took about 20 years and thousands of workers to build."],["What is the pretend line around the middle of the Earth called?","The equator","The horizon","The border","The axis","Most places near the equator stay warm all year long."],["What is the name of the giant rainforest in South America?","The Amazon","The Congo","The Everglades","The Black Forest","Sloths, jaguars and pink river dolphins all live in the Amazon."],["Egypt’s Great Sphinx has a human head on what animal’s body?","A lion","A horse","A bull","A crocodile","The Great Sphinx was carved out of one giant piece of rock."],["What are giant, slow-moving rivers of ice called?","Glaciers","Icebergs","Avalanches","Geysers","Glaciers carved out the Great Lakes long, long ago."],["How many continents are there?","7","5","6","9","Asia is the biggest one."]]},"usa":{"easy":[["Which giant green statue holds a torch in New York Harbor?","Statue of Liberty","Great Sphinx","Mount Rushmore","Lincoln Memorial","The statue is made of copper that slowly turned green in the sea air."],["If you live in Wisconsin, which country do you live in?","United States","Canada","Mexico","England","Wisconsin became the 30th state in 1848."],["Which red berry grows in bogs in Wisconsin?","Cranberries","Cherries","Raspberries","Strawberries","Wisconsin grows more cranberries than any other state."],["What do we call the 50 parts that make up our country?","States","Countries","Towns","Islands","Wisconsin is one of them."],["What do Wisconsin farmers get from dairy cows?","Milk","Eggs","Wool","Honey","It takes about ten pounds of milk to make one pound of cheese."],["Which of these is a state?","Wisconsin","Chicago","Canada","Lake Michigan","Wisconsin became a state in 1848."],["What are the colors of the American flag?","Red, white and blue","Green, white and red","Blue and yellow","Black and orange","The flag has 13 stripes and 50 stars."],["What white stuff covers Wisconsin in the winter?","Snow","Sand","Leaves","Confetti","Parts of northern Wisconsin get more than 100 inches of snow in a year."],["What bird is a symbol of the United States?","The bald eagle","The turkey","The robin","The owl","Bald eagles are not bald. They have white feathers on their heads."],["Wisconsin is famous for making what yellow food?","Cheese","Bananas","Corn chips","Lemons","Wisconsin makes more cheese than any other state."]],"medium":[["Which country is right above the United States on a map?","Canada","Mexico","Brazil","France","Canada’s flag has a big red maple leaf in the middle."],["What is the capital city of the United States?","Washington, D.C.","New York City","Philadelphia","Los Angeles","The D.C. stands for District of Columbia."],["The United States is part of which continent?","North America","South America","Europe","Asia","North America stretches from icy Greenland down to sunny Panama."],["Which big city has the Statue of Liberty and very tall buildings?","New York City","Green Bay","Madison","Milwaukee","More people live there than in any other American city."],["What do we call the leader of the United States?","The President","The King","The Mayor","The Captain","Americans vote for a president every four years."],["Which season brings red and gold leaves to Wisconsin?","Fall","Spring","Summer","Winter","Wisconsin’s state tree, the sugar maple, turns bright orange and red."],["What do kids in Wisconsin ride down snowy hills?","A sled","A canoe","A surfboard","A skateboard","Wisconsin gets snow from about November to March."],["How many stars are on the American flag?","50","13","20","100","There is one star for each of the 50 states."],["What do people call fans of the Green Bay Packers?","Cheeseheads","Bratheads","Snowbirds","Lake Sharks","Fans wear big foam hats shaped like a wedge of cheese."],["Which city is the biggest in Wisconsin?","Milwaukee","Green Bay","Madison","Appleton","Milwaukee sits on the shore of Lake Michigan."]],"hard":[["Mount Rushmore shows the giant stone faces of four what?","Presidents","Kings","Explorers","Astronauts","Each face on Mount Rushmore is about as tall as a six-story building."],["Which state is famous for oranges, beaches and alligators?","Florida","Wisconsin","Alaska","Maine","Florida sticks out into the ocean like a thumb."],["What is a nickname for the American flag?","The Stars and Stripes","The Red Rover","The Big Banner","The Blue Bell","People also call it Old Glory."],["Which state is the farthest north and has polar bears?","Alaska","Texas","Ohio","Hawaii","In parts of Alaska the summer sun does not set for weeks."],["Which bell in Philadelphia is famous for its big crack?","The Liberty Bell","The Freedom Bell","The Thunder Bell","The Golden Bell","The bell has not been rung in more than 150 years."],["How many states are in the United States?","50","48","52","13","Alaska and Hawaii were the last two states to join, in 1959."],["What is the national anthem of the United States called?","The Star-Spangled Banner","America the Beautiful","God Bless America","Yankee Doodle","It is sung before Packers games at Lambeau Field."],["Which holiday on July 4th celebrates America’s birthday?","Independence Day","Thanksgiving","Memorial Day","Labor Day","People celebrate with parades, cookouts and fireworks."],["Wisconsin is called America’s Dairyland. Which farm animal is it best known for?","Cows","Sheep","Goats","Llamas","Wisconsin has more than a million dairy cows."],["Which ocean is on the west side of the United States?","The Pacific Ocean","The Atlantic Ocean","The Arctic Ocean","The Indian Ocean","The Pacific is the biggest ocean on Earth."]]},"history":{"easy":[["What is the big stone home of a king or queen called?","A castle","A cabin","A barn","A tent","Castles had thick walls and tall towers to keep everyone inside safe."],["What does a king or queen wear on the head?","A crown","A helmet","A bonnet","A scarf","Many crowns are made of gold and covered with sparkling jewels."],["In stories, what do pirates hide and mark with an X?","Treasure","Fishing nets","Old boots","Sea shells","Real pirates almost never buried treasure; that idea comes mostly from storybooks."],["What animal did a knight ride?","A horse","A camel","A bull","An elephant","A knight’s horse sometimes wore its own suit of armor."],["What does a cowboy swing to catch a runaway calf?","A rope","A net","A hook","A blanket","A cowboy’s looped rope is called a lasso or a lariat."],["What pushes a sailboat across the water?","The wind","The sun","The rain","The clouds","Long ago, sailing ships crossed whole oceans using only the wind."],["Before cars, what did horses pull to carry families around?","A carriage","A scooter","A canoe","A bicycle","Carriage drivers sat up front on a high seat to steer the horses."],["On which holiday do American families share a big turkey dinner?","Thanksgiving","Halloween","Easter","Valentine’s Day","A famous harvest feast in 1621 lasted three whole days."],["What lights up the night sky on the Fourth of July?","Fireworks","Lanterns","Campfires","Candles","The Fourth of July is the birthday of the United States."],["What did a knight wear to stay safe?","Armor","A cape","A robe","A raincoat","A full suit of metal armor could weigh about 50 pounds."]],"medium":[["What do you call the ditch of water around a castle?","A moat","A pond","A creek","A well","A moat made it very hard for anyone to sneak up to the castle walls."],["What is the son of a king and queen called?","A prince","A duke","A knight","A lord","A daughter of a king and queen is called a princess."],["In stories, what bird sits on a pirate’s shoulder?","A parrot","An owl","A crow","A seagull","Parrots are clever birds that can copy words people say."],["What did people first ride in to float up into the sky?","A hot air balloon","A rocket","A helicopter","A jet plane","The first balloon passengers were a sheep, a duck and a rooster."],["What green plant do people wear on St. Patrick’s Day?","A shamrock","A holly leaf","A pine branch","A fern","A shamrock is a little clover with three leaves."],["Which holiday comes on the very first day of January?","New Year’s Day","Groundhog Day","Earth Day","Flag Day","In many countries people stay up until midnight to welcome the new year."],["What did a knight carry on his arm to protect himself?","A shield","A lance","A banner","A horn","Knights painted their shields so friends could tell who was who."],["What is a cowboy show with riding and roping called?","A rodeo","A circus","A parade","A carnival","The word rodeo comes from a Spanish word that means to go around."],["What is a king’s special royal chair called?","A throne","A bench","A stool","A saddle","Some thrones were covered in gold and had soft velvet cushions."],["What narrow boat did people paddle down rivers long ago?","A canoe","A ferry","A tugboat","A submarine","Some canoes were carved out of a single big tree trunk."]],"hard":[["What is a pirate flag with a skull and bones called?","The Jolly Roger","The Union Jack","Old Glory","The Sea Dog","Different pirate captains flew their own versions of the flag."],["What strong animals pulled most covered wagons out West?","Oxen","Goats","Camels","Reindeer","Oxen were slower than horses but stronger and cheaper to feed."],["What castle bridge could be pulled up to keep people out?","A drawbridge","A rope bridge","A stone bridge","A toll bridge","Chains and heavy weights helped the guards lift it."],["What is the lookout spot high on a ship’s mast called?","The crow’s nest","The eagle’s perch","The gull’s roost","The owl’s tower","From the crow’s nest, a sailor could spot land before anyone else."],["Presidents’ Day began as a holiday for which president’s birthday?","George Washington","Thomas Jefferson","John Adams","Theodore Roosevelt","George Washington was born on February 22, 1732."],["Who told jokes and did tricks to make the king laugh?","A jester","A squire","A blacksmith","A monk","Jesters often wore bright hats with jingling bells."],["In what sport did two knights ride at each other with long poles?","Jousting","Fencing","Polo","Archery","The long pole a knight carried in a joust is called a lance."],["What mail service used fast horse riders in the Old West?","The Pony Express","The Mustang Mail","The Saddle Post","The Trail Telegraph","The Pony Express ran for only about 18 months."],["What ship carried the Pilgrims across the ocean in 1620?","The Mayflower","The Santa Maria","The Golden Hind","The Endeavour","The Mayflower’s trip across the Atlantic took 66 days."],["What did cowboys call the wagon that carried their food?","The chuck wagon","The grub cart","The bean buggy","The supper sled","The cook on a cattle drive was often nicknamed Cookie."]]},"food":{"easy":[["Which yellow fruit do you peel before you eat it?","Banana","Apple","Grape","Cherry","A cluster of bananas is called a hand, and each banana is called a finger."],["What sweet, sticky food do bees make?","Honey","Jelly","Butter","Sugar","Honey can sit in a jar for years and years without going bad."],["Which bird lays most of the eggs we eat?","Chicken","Duck","Goose","Turkey","A hen can lay an egg almost every day."],["Which crunchy orange vegetable grows under the ground?","Carrot","Celery","Lettuce","Cucumber","Long ago, many carrots were purple instead of orange."],["What sweet, sticky topping do people pour on pancakes?","Syrup","Ketchup","Mustard","Gravy","Some people top their pancakes with fruit, jam or peanut butter instead."],["What round food has crust, sauce and cheese and is cut into slices?","Pizza","Taco","Hot dog","Pancake","Pizza makers toss the dough in the air to stretch it into a circle."],["What cold, sweet treat is scooped into a cone?","Ice cream","Pudding","Jello","Cupcake","Ice cream cones became a big hit at the 1904 World’s Fair in St. Louis."],["Which snack pops in the microwave for movie night?","Popcorn","Pretzels","Raisins","Crackers","A kernel pops when the tiny bit of water inside it turns to steam."],["Which red fruit wears its tiny seeds on the outside?","Strawberry","Cherry","Cranberry","Watermelon","One strawberry has about 200 seeds on its skin."],["Which green vegetable looks like a bunch of tiny trees?","Broccoli","Peas","Spinach","Celery","The bumpy top of broccoli is really a bunch of flower buds."]],"medium":[["What is the yellow part inside an egg called?","Yolk","Shell","White","Seed","A yolk can be pale yellow or deep orange, depending on what the hen eats."],["Raisins are dried-up pieces of which fruit?","Grapes","Plums","Cherries","Blueberries","Grapes are often dried in the sun for weeks to turn into raisins."],["Which vegetable is cut up to make french fries?","Potato","Carrot","Onion","Turnip","Potatoes grow underground, and one plant can make several of them."],["What is ketchup mostly made from?","Tomatoes","Strawberries","Red peppers","Cherries","Tomatoes can be red, yellow, orange, green or even purple."],["Pickles start out as which vegetable?","Cucumber","Zucchini","Celery","Green bean","A cucumber is mostly water, which is why it is so crunchy and juicy."],["Which cereal has Tony the Tiger on the box?","Frosted Flakes","Corn Pops","Cheerios","Rice Krispies","Tony the Tiger has been the mascot since the 1950s."],["Which fruit has fuzzy brown skin and is bright green inside?","Kiwi","Lime","Pear","Fig","The fruit is named after the kiwi, a fuzzy brown bird from New Zealand."],["What fluffy treat is made of spun sugar on a paper cone?","Cotton candy","Taffy","Fudge","Licorice","A dentist helped invent the machine that spins cotton candy."],["Cheese, butter and yogurt are all made from what?","Milk","Flour","Water","Sugar","It takes about ten pounds of milk to make one pound of cheese."],["Which breakfast food is cooked in a hot iron that makes little squares?","Waffle","Pancake","Muffin","Bagel","Those little squares are perfect for holding pools of syrup."]],"hard":[["What is chocolate made from?","Cocoa beans","Coffee beans","Black beans","Vanilla beans","Cocoa beans grow inside big pods on trees in warm, rainy places."],["Maple syrup is made from the sap of a what?","Tree","Flower","Vine","Cactus","The sap starts to drip when winter is turning into spring."],["Which snack that we call a nut grows under the ground?","Peanut","Walnut","Almond","Pecan","Peanuts are not true nuts. They are cousins of beans and peas."],["A prune is a dried what?","Plum","Grape","Cherry","Peach","Plums can be purple, red, yellow or green."],["When you eat spinach, which part of the plant are you eating?","Leaf","Root","Seed","Flower","Lettuce, kale and cabbage are leaves that we eat too."],["How many eggs are in a dozen?","12","6","10","20","A baker’s dozen is 13, one extra just to be safe."],["What makes bread dough puff up and rise?","Yeast","Salt","Butter","Pepper","Yeast is a tiny living thing that blows little gas bubbles into dough."],["Guacamole is mostly made from which green fruit?","Avocado","Lime","Green grape","Honeydew","Avocados grow on trees and turn soft when they are ripe."],["Tacos first came from which country?","Mexico","Spain","Brazil","China","Street tacos are often topped with onion, cilantro and a squeeze of lime."],["What is the hard middle of a peach called?","Pit","Core","Shell","Bulb","A new peach tree can grow from the seed hidden inside."]]},"riddles":{"easy":[["I have hands and a face, but I cannot clap. What am I?","A clock","A chair","A ball","A box","A clock has a face and two hands that point to the time."],["What has four legs but cannot walk?","A table","A horse","A snake","A bike","A table stands on four legs, but those legs never take a step."],["What goes up when the rain comes down?","An umbrella","A sled","A swing","A sandcastle","People open their umbrellas and hold them up as soon as rain falls."],["I shine all day. At night I go away. What am I?","The sun","The moon","A lamp","A firefly","The sun lights the sky by day and sets when night comes."],["I have a carrot nose and I melt in the sun. What am I?","A snowman","A rabbit","A scarecrow","An ice cube","A snowman is built from snow, so warm sunshine melts him away."],["I rhyme with cat and I sit on your head. What am I?","A hat","A crown","A helmet","A bat","Hat rhymes with cat, and a hat sits right on top of your head."],["I rhyme with mouse and people live inside me. What am I?","A house","A tent","A nest","A cave","House rhymes with mouse, and a house is a home for people."],["Air makes me big. A pin makes me pop. What am I?","A balloon","A kite","A pillow","A rock","A balloon stretches as it fills with air and bursts when poked."],["I am a fruit and a color with the same name. What am I?","An orange","A banana","An apple","A pear","Orange is the name of a juicy fruit and also of its color."],["What has a thumb and four fingers but is not alive?","A glove","A sock","A scarf","A boot","A glove has a place for your thumb and each of your four fingers."]],"medium":[["What has to be broken before you can use it?","An egg","A spoon","A plate","A cup","You have to crack an egg’s shell to get to the food inside."],["I am full of holes, but I still hold water. What am I?","A sponge","A bucket","A bathtub","A jar","A sponge soaks up water and keeps it in its many tiny holes."],["What has teeth but cannot bite?","A comb","A shark","A beaver","A button","The thin points on a comb are called its teeth."],["What has many words but never speaks?","A book","A parrot","A teacher","A singer","A book is full of words, but you must read them yourself."],["What has lots of keys but cannot open a door?","A piano","A drum","A gate","A window","A piano has 88 keys that play notes instead of opening locks."],["I rhyme with rain and I run on a track. What am I?","A train","A plane","A truck","A bus","Train rhymes with rain, and trains roll along on tracks."],["Which letter sounds like a bug that makes honey?","B","C","T","P","The letter B sounds just like bee, the insect that makes honey."],["What dog has no tail and never barks?","A hot dog","A puppy","A poodle","A sheepdog","A hot dog is a snack in a bun, not a real dog at all."],["I follow you all day but hide in the dark. What am I?","Your shadow","Your shoes","Your nose","Your hair","A shadow needs light to show up, so it is gone in the dark."],["I have bark but no bite, and leaves but no pages. What am I?","A tree","A dog","A seal","A diary","A tree is covered in bark and grows leaves on its branches."]],"hard":[["What gets wetter the more it dries?","A towel","A raincoat","A hair dryer","A puddle","A towel soaks up the water as it dries you off."],["I am tall when young and short when old. What am I?","A candle","A kitten","A flower","A hill","A candle melts lower and lower the longer it burns."],["The more you take away from me, the bigger I get. What am I?","A hole","A cake","A sandcastle","A snowball","Digging more dirt out of a hole makes the hole bigger."],["What can you catch but never throw?","A cold","A ball","A frisbee","A beanbag","You catch a cold from germs, but you cannot toss it to anyone."],["What goes up and down but never moves?","Stairs","A swing","A yo-yo","A seesaw","Stairs lead up and down while staying in one place."],["What starts with T, ends with T and has T in it?","A teapot","A turtle","A toaster","A tiger","Teapot starts and ends with the letter T, and it holds tea inside."],["What kind of room has no doors or windows?","A mushroom","A bedroom","A bathroom","A classroom","A mushroom has room in its name, but it is really a fungus."],["What has one eye but cannot see?","A needle","A cat","An owl","A pirate","The hole for thread at the top of a needle is called its eye."],["I have a head and a tail but no body. What am I?","A coin","A snake","A fish","A mouse","The two sides of a coin are called heads and tails."],["What kind of bow can never be tied?","A rainbow","A hair bow","A ribbon","A shoelace","A rainbow is an arc of colors made by sunlight and raindrops."]]},"life":{"easy":[["What is 7 plus 5?","12","11","13","10","Twelve of something is called a dozen, like a dozen eggs."],["Which shape has no corners at all?","Circle","Triangle","Square","Rectangle","Every point on the edge of a circle is the same distance from its middle."],["Which coin is worth 5 cents?","Nickel","Penny","Dime","Quarter","A nickel is bigger than a dime even though it is worth less."],["Which day comes right after Tuesday?","Wednesday","Monday","Thursday","Friday","Wednesday sits right in the middle of the school week."],["Who brings letters and packages to your home?","Mail carrier","Firefighter","Dentist","Chef","Mail carriers work in rain, snow and summer heat."],["What do you say when someone gives you a gift?","Thank you","Excuse me","Good night","I’m sorry","Many people also write a thank-you note after getting a present."],["On which holiday do kids go trick-or-treating?","Halloween","Thanksgiving","Easter","Valentine’s Day","Halloween is on October 31 every year."],["Which thing in a house keeps ice cream frozen?","Freezer","Oven","Toaster","Dishwasher","A home freezer is kept at about zero degrees Fahrenheit."],["Which is the correct spelling of the color of grass?","green","grean","gren","grene","Mixing blue and yellow paint makes green."],["What color do you get when you mix red and white?","Pink","Orange","Purple","Brown","Flamingos turn pink because of the food they eat."]],"medium":[["What is 15 minus 8?","7","6","8","9","There are 7 days in a week and 7 colors in a rainbow."],["How many cents is a quarter worth?","25","10","20","50","It is called a quarter because it is one fourth of a dollar."],["How many months are in one year?","12","10","11","14","Seven of the months have 31 days."],["What shape is a stop sign?","Octagon","Hexagon","Pentagon","Triangle","An octagon has eight sides, just like an octopus has eight arms."],["Which letter is silent in the word lamb?","B","L","A","M","The B is also silent in the words thumb, comb and climb."],["Who looks after sick pets and animals?","Veterinarian","Librarian","Electrician","Lifeguard","Some veterinarians work at zoos and care for lions and elephants."],["In which month is Valentine’s Day?","February","January","March","December","February is the shortest month of the year."],["Which light is in the middle of a traffic light?","Yellow","Red","Green","Blue","A yellow light warns drivers that the light is about to turn red."],["What number comes next: 2, 4, 6, 8?","10","9","12","11","Counting by twos gives you all the even numbers."]],"hard":[["What is 6 times 4?","24","20","28","18","There are 24 hours in one whole day."],["Three dimes and one nickel make how many cents?","35","30","40","25","Each dime is 10 cents, so three dimes make 30 cents before the nickel is added."],["How many minutes are in half an hour?","30","15","60","20","The big hand on a clock points to the 6 at half past the hour."],["What solid shape is a can of soup?","Cylinder","Cone","Cube","Sphere","A cylinder has two flat circle ends and can roll on its side."],["Which is the correct spelling of the opposite of enemy?","friend","freind","frend","friand","A good trick is that friend finishes with the word end."],["Who draws the plans for houses and buildings?","Architect","Plumber","Carpenter","Mechanic","An architect’s building plans are often called blueprints."],["Which holiday is on the first day of January?","New Year’s Day","Groundhog Day","Valentine’s Day","St. Patrick’s Day","Many people stay up until midnight the night before to welcome the new year."],["How many inches are in one foot?","12","10","6","36","A standard school ruler is one foot long."],["On a map, which direction is usually at the top?","North","South","East","West","The needle of a compass points north."],["Which two colors mix to make purple?","Red and blue","Red and yellow","Blue and yellow","Yellow and green","Red, blue and yellow are called the primary colors of paint."]]}},"k2":{"movies":{"easy":[["In Harry Potter, what kind of animal is Harry’s pet Hedwig?","An owl","A cat","A toad","A rat","Hagrid gave Hedwig to Harry as an eleventh birthday present."],["Which Star Wars villain turns out to be Luke Skywalker’s father?","Darth Vader","Darth Maul","Emperor Palpatine","Jabba the Hutt","Before joining the dark side, he was a Jedi named Anakin Skywalker."],["In The Hobbit, what kind of creature is Smaug?","A dragon","A troll","A giant spider","A goblin","Smaug guards a mountain of gold inside the Lonely Mountain."],["In the Harry Potter movies, what shape is the scar on Harry’s forehead?","A lightning bolt","A star","A moon","A snake","He got it as a baby when the dark wizard Voldemort attacked him."],["In Jurassic Park, which giant dinosaur breaks out of its pen in the rainstorm?","T. rex","Triceratops","Stegosaurus","Brachiosaurus","Its roar was made by mixing the sounds of a baby elephant, a tiger and an alligator."],["In Star Wars, what is the name of the Wookiee who flies with Han Solo?","Chewbacca","Jabba","Lando","Greedo","Han calls him Chewie for short."],["In Star Wars, what are the soldiers in white armor called?","Stormtroopers","Clone bots","Jedi Knights","Sand People","They are famous for almost never hitting what they aim at."],["In the Harry Potter movies, what sport is played on flying broomsticks?","Quidditch","Gobstones","Broomball","Sky hockey","Catching the tiny Golden Snitch is worth 150 points."],["In Jurassic Park, what kind of animals are brought back to life?","Dinosaurs","Dragons","Mammoths","Sharks","In the story the dinosaur DNA comes from mosquitoes trapped in amber."],["In Home Alone, what is the name of the boy who gets left behind?","Kevin","Kyle","Buzz","Fuller","Macaulay Culkin played Kevin in the 1990 movie."]],"medium":[["In Harry Potter, what is the Weasley family’s crooked house called?","The Burrow","Godric’s Hollow","Grimmauld Place","The Shrieking Shack","The Burrow is so crooked it looks like only magic holds it up."],["In Star Wars, on which desert planet does Luke Skywalker grow up?","Tatooine","Hoth","Endor","Naboo","Tatooine has two suns in its sky."],["In The Lord of the Rings, who is Frodo’s gardener and most loyal friend?","Sam Gamgee","Merry Brandybuck","Pippin Took","Bilbo Baggins","Sam is played by Sean Astin, who was also one of the kids in The Goonies."],["In The Mighty Ducks, what sport does the kids’ team play?","Ice hockey","Baseball","Soccer","Basketball","A real pro hockey team in California was named after the movie."],["In The Mandalorian, what is the real name of the little green child fans call Baby Yoda?","Grogu","Gizmo","Yaddle","Greedo","His name was not revealed until the show’s second season."],["In the movie Elf, what does Buddy pour all over his spaghetti?","Maple syrup","Ketchup","Gravy","Hot sauce","Buddy says elves stick to four food groups, and all of them are sugar."],["In Jumanji: Welcome to the Jungle, what pulls the teenagers into the jungle?","A video game","A board game","A storybook","A magic mirror","In the 1995 original it was a board game."],["In The Wizard of Oz, what does the Scarecrow want from the Wizard?","A brain","A heart","Courage","A home","The Tin Man wants a heart and the Lion wants courage."],["In The Karate Kid, which chore goes with the words wax on, wax off?","Waxing cars","Painting a fence","Sanding a floor","Washing windows","The chores were secretly teaching him how to block."],["In Star Wars, who is Luke Skywalker’s small green Jedi teacher?","Yoda","Obi-Wan","Jabba","Chewbacca","Yoda trains Luke on the swamp planet Dagobah."]],"hard":[["In Harry Potter, what is the name of Hagrid’s giant three-headed dog?","Fluffy","Fang","Norbert","Buckbeak","Fluffy falls fast asleep whenever he hears music."],["In Star Wars, which bounty hunter delivers the frozen Han Solo to Jabba the Hutt?","Boba Fett","Greedo","Jango Fett","Cad Bane","In the original films, Boba Fett never takes off his helmet."],["In The Sandlot, whose autograph is on the baseball the kids lose over the fence?","Babe Ruth","Lou Gehrig","Mickey Mantle","Jackie Robinson","The kids call the huge dog guarding the ball The Beast."],["In The Hobbit, what name does Bilbo give his small sword?","Sting","Glamdring","Orcrist","Anduril","The blade glows blue whenever orcs or goblins are nearby."],["In Percy Jackson and the Olympians, which Greek god is Percy’s father?","Poseidon","Zeus","Hades","Ares","Being the sea god’s son lets Percy breathe underwater."],["In The Goonies, what are the kids searching for?","Pirate treasure","A lost dog","A spaceship","A secret recipe","The treasure belonged to a pirate named One-Eyed Willy."],["In Honey, I Shrunk the Kids, what shrinks the children?","Their dad’s invention","A magic spell","A strange potion","A falling star","The kids end up lost in the grass of their own backyard."],["In Harry Potter, which Hogwarts house is Harry sorted into?","Gryffindor","Slytherin","Hufflepuff","Ravenclaw","The Sorting Hat almost put him in Slytherin."],["In The Princess Bride, what three words does Westley say to mean I love you?","As you wish","Yes, my lady","Right away","If you say so","The movie is told as a story a grandfather reads to his sick grandson."],["In The Chronicles of Narnia, what piece of furniture leads the children into Narnia?","A wardrobe","A mirror","A bookcase","A bed","The lion Aslan is the true king of Narnia."]]},"toons":{"easy":[["Which Disney movie has the song How Far I’ll Go?","Moana","Tangled","Brave","Raya and the Last Dragon","Auli’i Cravalho was only 14 when she was chosen to voice the main character."],["In The Lion King, which villain sings Be Prepared?","Scar","Shere Khan","Jafar","Hades","Scar is the jealous younger brother of King Mufasa."],["In Finding Nemo, where does Nemo end up after a diver scoops him up?","A dentist’s fish tank","A pet shop window","A seafood restaurant","A theme park pool","The tank is in Sydney, Australia, where Nemo meets the Tank Gang."],["In Moana, which demigod carries a giant magical fish hook?","Maui","Te Fiti","Tamatoa","Chief Tui","Maui’s tattoos move around and tell the stories of his adventures."],["In Shrek, where does Shrek live at the start of the movie?","In a swamp","In a castle","In a cave","In a treehouse","Shrek only leaves home because fairy tale creatures crowd onto his land."],["In Despicable Me, what does Gru plan to shrink and steal?","The Moon","The Sun","Mount Everest","The Golden Gate Bridge","Gru’s rival Vector had already stolen a pyramid from Egypt."],["Which villain puts a curse on baby Princess Aurora in Sleeping Beauty?","Maleficent","Lady Tremaine","Cruella de Vil","Mother Gothel","Maleficent has a pet raven that spies for her."],["In Space Jam, which cartoon rabbit leads a team in a big basketball game?","Bugs Bunny","Roger Rabbit","Peter Rabbit","Thumper","His team of Looney Tunes players is called the Tune Squad."],["In what country do Bluey and her family live?","Australia","Canada","England","New Zealand","Bluey’s hometown is based on the real city of Brisbane."],["What is the name of the underwater town where SpongeBob lives?","Bikini Bottom","Rock Bottom","Coral Cove","Shell City","SpongeBob’s address there is 124 Conch Street."],["What do trainers throw to catch a wild Pokémon?","A Poké Ball","A Net Cube","A Power Disc","A Catch Ring","The classic one is red on top and white on the bottom."],["In Phineas and Ferb, what kind of animal is the boys’ pet, Perry?","A platypus","A beaver","An otter","A duck","Real platypuses are mammals that lay eggs."],["What is the name of the baby in The Simpsons?","Maggie","Lisa","Marge","Patty","Maggie almost never talks and is rarely seen without her pacifier."],["Which Scooby-Doo character is always hungry and often shouts Zoinks?","Shaggy","Fred","Velma","Daphne","Shaggy’s real first name is Norville."],["In Miraculous, what city do Ladybug and Cat Noir protect?","Paris","London","Rome","New York","Ladybug’s secret identity is a schoolgirl named Marinette."],["What food does Garfield the cat love more than anything?","Lasagna","Pizza","Spaghetti","Tacos","Garfield also famously hates Mondays."],["Which Paw Patrol pup is a clumsy Dalmatian firefighter?","Marshall","Chase","Rocky","Zuma","Marshall also works as the team’s medic pup."]],"medium":[["In Encanto, which super-strong sister sings Surface Pressure?","Luisa","Isabela","Mirabel","Dolores","Luisa is strong enough to carry a whole stack of donkeys."],["Which Disney Channel show starred Miley Cyrus as a schoolgirl with a secret pop star life?","Hannah Montana","Lizzie McGuire","Shake It Up","Sonny with a Chance","Her real dad, country singer Billy Ray Cyrus, played her dad on the show."],["Which of these songs is from Frozen 2?","Into the Unknown","How Far I’ll Go","Touch the Sky","Colors of the Wind","The mysterious voice calling to Elsa was sung by Norwegian singer Aurora."],["In Up, what name does Russell give the giant colorful bird?","Kevin","Steve","Larry","Frank","Kevin turns out to be a mother with chicks to feed."],["In Encanto, which Madrigal family member is nobody supposed to talk about?","Bruno","Camilo","Félix","Agustín","Bruno can see the future, and he secretly lives inside the walls of the house."],["In Madagascar, what kind of animal is Marty?","A zebra","A giraffe","A hippo","A lion","Marty escapes from the zoo because he dreams of living in the wild."],["Which Disney villain takes Ariel’s voice in The Little Mermaid?","Ursula","Maleficent","Mother Gothel","Yzma","Ursula keeps the stolen voice inside a seashell necklace."],["In Sing, what kind of animal is theater owner Buster Moon?","A koala","A panda","A sloth","A raccoon","Buster once used his own fur as a sponge to wash cars for money."],["In Bluey, what are the names of Bluey’s two cousins, the daughters of Uncle Stripe?","Muffin and Socks","Coco and Snickers","Judo and Lucky","Indy and Rusty","Their mum is Aunt Trixie, and Muffin is known for her wild tantrums."],["Which talking Pokémon is part of Team Rocket with Jessie and James?","Meowth","Psyduck","Jigglypuff","Snorlax","Meowth taught himself to speak and walk like a human."],["In Avatar: The Last Airbender, what kind of animal is Aang’s giant flying friend Appa?","A sky bison","A cloud whale","A wind dragon","A storm yak","Appa has six legs and takes off when Aang says yip yip."],["In Gravity Falls, which young twins are sent to spend the summer with their great-uncle Stan?","Dipper and Mabel","Wendy and Soos","Gideon and Candy","Robbie and Pacifica","Dipper’s nickname comes from a Big Dipper-shaped birthmark on his forehead."],["Which SpongeBob character is a squirrel from Texas who lives in an air-filled dome?","Sandy Cheeks","Pearl Krabs","Mrs. Puff","Patrick Star","Sandy is a scientist and a karate expert."],["What is the name of the town where the Simpsons live?","Springfield","Shelbyville","Riverdale","Bedrock","The show never says for sure which state the town is in."],["In DuckTales, what are the names of Donald Duck’s three nephews?","Huey, Dewey and Louie","Alvin, Simon and Theodore","Chip, Dale and Monty","Ed, Edd and Eddy","Huey wears red, Dewey wears blue and Louie wears green."],["In Phineas and Ferb, which evil scientist does Perry battle almost every day?","Dr. Doofenshmirtz","Dr. Drakken","Dr. Robotnik","Dr. Octopus","His schemes usually involve a machine whose name ends in -inator."],["In the anime Naruto, what is Naruto’s favorite food?","Ramen","Sushi","Dumplings","Curry","He eats it at his favorite shop, Ichiraku."]],"hard":[["Who wrote songs for both Moana and Encanto and created the musical Hamilton?","Lin-Manuel Miranda","Alan Menken","Elton John","Pharrell Williams","He also starred in Hamilton on Broadway, playing Alexander Hamilton himself."],["Which Disney movie has the training song I’ll Make a Man Out of You?","Mulan","Hercules","Pocahontas","Tarzan","Donny Osmond provided the singing voice of Captain Shang."],["In WALL-E, what is the name of the sleek white robot WALL-E falls for?","EVE","AUTO","M-O","BURN-E","Her name stands for Extraterrestrial Vegetation Evaluator."],["In Aladdin, what is the name of Jafar’s loudmouthed parrot?","Iago","Abu","Rajah","Zazu","Iago is named after a sneaky character in a Shakespeare play."],["In Kung Fu Panda, what kind of animal is the villain Tai Lung?","A snow leopard","A tiger","A black panther","A wolf","Tai Lung was raised and trained by Master Shifu."],["In The Emperor’s New Groove, what animal is Emperor Kuzco turned into?","A llama","A camel","A goat","A donkey","Yzma’s helper Kronk mixed up the potion bottles by mistake."],["In How to Train Your Dragon, what is Hiccup’s island village called?","Berk","Arendelle","Corona","DunBroch","Berk’s Vikings fought dragons for generations before Hiccup met Toothless."],["In Bluey, what names do Bluey and Bingo use when they dress up as grannies?","Janet and Rita","Doris and Mabel","Edna and Pearl","Betty and Maude","Bluey plays Janet and Bingo plays Rita in the dress-up game."],["In the Pokémon anime, what is the name of Ash’s hometown?","Pallet Town","Pewter City","Viridian City","Cerulean City","Professor Oak’s lab, where Ash got his first Pokémon, is there too."],["In Avatar: The Last Airbender, what is the name of Aang’s pet winged lemur?","Momo","Appa","Pabu","Naga","Aang found him at the Southern Air Temple."],["In SpongeBob SquarePants, what is the name of Plankton’s computer wife?","Karen","Pearl","Mindy","Wanda","She shares her name with the wife of the show’s creator, Stephen Hillenburg."],["What instrument does Lisa Simpson play?","Saxophone","Clarinet","Trumpet","Violin","She is seen playing it as she leaves band practice in the show’s opening."],["In what town do Phineas and Ferb build their giant backyard inventions?","Danville","Townsville","Middleton","Retroville","The town is part of what the show calls the Tri-State Area."],["In Dragon Ball, how many Dragon Balls must be gathered to summon the wish-granting dragon?","7","3","5","9","Each ball is orange and marked with red stars."],["What is the name of the teacher who drives the Magic School Bus?","Ms. Frizzle","Ms. Honey","Mrs. Puff","Ms. Keane","Her pet lizard, Liz, comes along on every field trip."],["What breed of dog is Scooby-Doo?","Great Dane","Saint Bernard","Bloodhound","Mastiff","Scooby’s full name is Scoobert Doo."]]},"heroes":{"easy":[["What is Iron Man’s real name?","Tony Stark","Steve Rogers","Bruce Banner","Clark Kent","Tony Stark built his very first suit of armor inside a cave."],["Which Teen Titans Go! hero is the bossy leader of the team?","Robin","Cyborg","Beast Boy","Raven","Robin is the only Titan on the team with no superpowers."],["Steve Rogers is the real name of which Avenger?","Captain America","Iron Man","Hawkeye","Thor","Steve was a skinny kid from Brooklyn before a special serum made him strong."],["What kind of spider bit Peter Parker and gave him his powers?","A radioactive spider","A robot spider","A magic spider","A giant spider","In the comics the bite happens at a science exhibit."],["Which member of the Justice League is half human and half machine?","Cyborg","Aquaman","Green Lantern","Shazam","Cyborg is also a member of the Teen Titans."],["In the Marvel movies, who is Thor’s tricky adopted brother?","Loki","Odin","Heimdall","Ultron","Loki is known as the God of Mischief."],["What is Superman’s name when he is not being a hero?","Clark Kent","Bruce Wayne","Peter Parker","Barry Allen","Clark Kent hides who he is with just a pair of glasses."],["Which Avenger fights with a bow and arrows?","Hawkeye","Falcon","Vision","Ant-Man","Hawkeye has no superpowers. He is just an amazing shot."],["What planet was Superman born on?","Krypton","Mars","Asgard","Saturn","Baby Superman was sent to Earth in a tiny rocket just before Krypton exploded."],["Which talking tree in Guardians of the Galaxy says only three words?","Groot","Rocket","Drax","Yondu","Every line Groot speaks is the same three words: I am Groot."]],"medium":[["In the Marvel movies, what hidden African nation does Black Panther rule?","Wakanda","Asgard","Sokovia","Latveria","Wakanda hides its amazing technology from the rest of the world."],["What does Green Lantern wear that gives him his powers?","A ring","A cape","A belt","A helmet","The ring can make anything he imagines out of green light."],["What is the name of the aunt who raises Spider-Man?","Aunt May","Aunt Petunia","Aunt Em","Aunt Polly","In most stories she lives with Peter in Queens, New York."],["Which X-Men hero can control the weather?","Storm","Rogue","Jean Grey","Mystique","She can call up lightning, wind and rain."],["In The Incredibles, what is the name of the family’s ice-making friend?","Frozone","Iceman","Mr. Freeze","Syndrome","Frozone’s real name is Lucius Best."],["Who is Batman’s loyal butler?","Alfred","Jarvis","Lucius","Gordon","Alfred Pennyworth raised Bruce Wayne after his parents died."],["In Spider-Man: Into the Spider-Verse, which teen becomes Spider-Man?","Miles Morales","Peter Porker","Ned Leeds","Harry Osborn","Miles is bitten by a spider while painting graffiti in a subway tunnel."],["What is the name of Tony Stark’s company?","Stark Industries","Wayne Enterprises","Oscorp","LexCorp","In the stories it began as a weapons maker run by Tony’s father, Howard."],["Which superhero team includes Cyclops, Storm and Wolverine?","The X-Men","The Avengers","The Justice League","The Fantastic Four","The X-Men are mutants, people who were born with their powers."],["Which bald, super-smart villain is Superman’s greatest enemy?","Lex Luthor","The Joker","Loki","The Penguin","Lex Luthor has no powers. He fights Superman with money and inventions."]],"hard":[["In the Marvel movies, what is Thor’s hammer called?","Mjolnir","Gungnir","Excalibur","Durendal","Only someone who is worthy can lift the hammer."],["Which Spider-Man villain has four metal arms attached to his back?","Doctor Octopus","Green Goblin","Venom","Sandman","His nickname is Doc Ock."],["What is the name of Thor’s home world?","Asgard","Krypton","Wakanda","Xandar","Asgard is ruled by Thor’s father, Odin."],["Who is Superman’s cousin from Krypton?","Supergirl","Batgirl","Wonder Woman","Starfire","Her Kryptonian name is Kara Zor-El."],["Which hero from the Fantastic Four can stretch his body like rubber?","Mister Fantastic","The Human Torch","Plastic Man","Elastigirl","His real name is Reed Richards, and he is one of the smartest people in Marvel."],["What metal covers Wolverine’s bones and claws?","Adamantium","Vibranium","Titanium","Steel","Adamantium is a made-up metal that is nearly impossible to break."],["What is the real name of The Flash?","Barry Allen","Hal Jordan","Oliver Queen","Arthur Curry","Barry got his speed when lightning struck a shelf of chemicals in his lab."],["In Guardians of the Galaxy, what kind of animal does Rocket look like?","A raccoon","A fox","A badger","A squirrel","Rocket hates being called a raccoon."],["Which hero uses a special suit to shrink to the size of an insect?","Ant-Man","Spider-Man","Beast Boy","Cyborg","Ant-Man can also grow into a giant taller than a building."],["Which rocky orange hero is a member of the Fantastic Four?","The Thing","The Hulk","Colossus","Groot","The Thing’s famous battle cry is It’s clobberin’ time!"]]},"music":{"easy":[["What do Taylor Swift’s fans call themselves?","Swifties","Swifters","Taylorettes","The Tay Team","Fans became famous for trading friendship bracelets at her Eras Tour concerts."],["In KPop Demon Hunters, which Huntrix member has a long purple braid?","Rumi","Mira","Zoey","Celine","Rumi hides a big secret from her bandmates: she is part demon."],["K-pop is a style of pop music that comes from which country?","South Korea","Japan","Thailand","China","K-pop stars often train for years in singing and dancing before their debut."],["Which family of instruments do drums, cymbals and tambourines belong to?","Percussion","Brass","Woodwind","Strings","These instruments make sound when you hit, shake or scrape them."],["Justin Timberlake’s hit Can’t Stop the Feeling! was made for which animated movie?","Trolls","Sing","Minions","The Lego Movie","The song earned an Oscar nomination for Best Original Song."],["Which pop star played Glinda in the movie Wicked?","Ariana Grande","Selena Gomez","Dua Lipa","Sabrina Carpenter","She first became famous as Cat Valentine on the TV show Victorious."],["How many strings does a standard guitar have?","6","4","5","8","From lowest to highest, the strings are usually tuned E, A, D, G, B and E."],["Which singer is known for the hits Bad Guy and Birds of a Feather?","Billie Eilish","Olivia Rodrigo","Dua Lipa","Tate McRae","She recorded her first album in a small bedroom at her family’s home."]],"medium":[["Which K-pop group includes Jungkook, Jimin and V?","BTS","EXO","Stray Kids","Seventeen","The group has seven members, and their fans are known as ARMY."],["In KPop Demon Hunters, what is the magic barrier that keeps demons out called?","The Honmoon","The Moonwall","The Starshield","The Songgate","The hunters keep the barrier strong with the power of their singing."],["Which singer named albums after math symbols like Plus, Multiply and Divide?","Ed Sheeran","Shawn Mendes","Harry Styles","Sam Smith","He often performs alone, using a loop pedal to layer his guitar and voice."],["Which of these is a woodwind instrument?","Clarinet","Trumpet","Trombone","French horn","A clarinet has a single thin reed that vibrates when you blow."],["Which movie musical has the songs This Is Me and A Million Dreams?","The Greatest Showman","La La Land","Mary Poppins Returns","Wonka","Hugh Jackman stars as the circus founder P.T. Barnum."],["Which singer shot to fame in 2021 with the song Drivers License?","Olivia Rodrigo","Gracie Abrams","Tate McRae","Billie Eilish","She was just 17 years old when the song came out."],["Which K-pop girl group is made up of Jennie, Lisa, Rosé and Jisoo?","BLACKPINK","TWICE","NewJeans","Red Velvet","In 2019 they became the first K-pop girl group to perform at Coachella."]],"hard":[["A saxophone is made of metal, but which instrument family is it in?","Woodwind","Brass","Percussion","Strings","It belongs there because its sound starts with a vibrating reed."],["Which pop star is the voice of the singer Gazelle in Zootopia?","Shakira","Rihanna","Katy Perry","Jennifer Lopez","She sings Try Everything, the movie’s big hit song."],["In sheet music, the Italian word forte tells you to play how?","Loudly","Softly","Quickly","Slowly","Its opposite is piano, which tells the musician to play softly."],["Who is the demon king in KPop Demon Hunters?","Gwi-Ma","Jinu","Celine","Bobby","He is voiced by the Korean movie star Lee Byung-hun."],["Which composer wrote the famous music for both Star Wars and Harry Potter?","John Williams","Hans Zimmer","Danny Elfman","Howard Shore","He also wrote the themes for Jaws, E.T. and Indiana Jones."],["PSY’s hit Gangnam Style is named after a district in which city?","Seoul","Tokyo","Busan","Beijing","Its music video was the first on YouTube to reach one billion views."],["Billie Eilish writes her songs with her brother. What is his name?","Finneas","Felix","Phoenix","Fletcher","The siblings won an Oscar together for a James Bond theme song."],["Before going solo, Beyoncé sang in which girl group?","Destiny’s Child","TLC","Fifth Harmony","The Pussycat Dolls","The group’s hits included Survivor and Say My Name."]]},"vgames":{"easy":[["In Minecraft, which fiery world do you reach through a purple portal?","The Nether","The End","The Aether","The Deep Dark","Walking one block in the Nether equals eight blocks in the Overworld."],["What do Pokémon trainers throw to catch a wild Pokémon?","Poké Ball","Potion","Rare Candy","Pokédex","The classic Poké Ball is red on top and white on the bottom."],["What job do Mario and Luigi have?","Plumbers","Farmers","Firefighters","Bakers","That job explains why they travel through so many green pipes."],["In Roblox, what has the in-game money long been called?","Robux","V-Bucks","Minecoins","Bells","Roblox once had a second kind of money called Tix."],["In Mario Kart, which shell chases the racer in first place?","Blue shell","Green shell","Red shell","Gold shell","The blue shell is officially called the Spiny Shell."],["In Minecraft, which mode gives you endless blocks and lets you fly?","Creative","Survival","Hardcore","Adventure","In Creative mode nothing can hurt you."],["In Fortnite, what do you earn by being the last player standing?","A Victory Royale","A Chicken Dinner","A Gold Crown","A Power Star","Up to 100 players drop into a classic Fortnite match."],["Which princess gives her name to the series of games starring the hero Link?","Zelda","Peach","Daisy","Rosalina","Many new players think Zelda is the hero’s name. It is not."],["In Mario games, what does a Super Mushroom do to Mario?","Makes him bigger","Makes him invisible","Makes him fly","Freezes him","A Fire Flower lets Mario throw fireballs."],["In Fortnite, what closes in and shrinks the safe part of the map?","The Storm","The Flood","The Fog","The Wall","Fortnite Battle Royale launched in 2017."]],"medium":[["What fierce Pokémon does the floppy fish Magikarp evolve into?","Gyarados","Dragonite","Milotic","Lapras","Magikarp is famous for its nearly useless Splash move."],["In Minecraft, what do you get when you smelt sand in a furnace?","Glass","Brick","Clay","Sandstone","Smelting cobblestone in a furnace turns it into regular stone."],["What special power does Kirby get from swallowing certain enemies?","He copies their abilities","He turns invisible","He grows giant","He freezes time","Kirby lives on a star-shaped planet called Popstar."],["In the Sonic games, what kind of animal is Sonic’s flying friend Tails?","Fox","Squirrel","Cat","Raccoon","Tails flies by spinning his two tails like helicopter blades."],["In Minecraft, which gem makes the strongest tools you can craft before Netherite?","Diamond","Gold","Iron","Emerald","Gold tools work fast but break very quickly."],["In Super Mario Odyssey, what is the name of Mario’s living hat?","Cappy","Hatty","Toppy","Brim","Cappy lets Mario take control of enemies and objects."],["In Splatoon, what do players spray to cover the map?","Ink","Paint","Slime","Water","Players can turn into squids and swim through their own color."],["In Rocket League, what do players use to hit the ball?","Cars","Bats","Robots","Horses","It is basically soccer played with rocket-powered cars."],["Which Nintendo console can be played on a TV or carried around as a handheld?","Nintendo Switch","Nintendo Wii","GameCube","Nintendo 64","The Switch came out in 2017 alongside The Legend of Zelda: Breath of the Wild."],["In Minecraft, what is the name of the dragon you fight in The End?","The Ender Dragon","The Nether Dragon","Herobrine","The Wither","Beating the Ender Dragon rolls the game’s credits."]],"hard":[["What number is Pikachu in the Pokédex?","25","4","52","150","The very first spot in the Pokédex belongs to Bulbasaur."],["In Minecraft, which item do you throw to lead you to a stronghold?","Eye of Ender","Ender Pearl","Blaze Rod","Nether Star","You craft it from an Ender Pearl and blaze powder."],["Which handheld game system did Nintendo release in 1989?","Game Boy","Nintendo DS","Virtual Boy","Nintendo 3DS","In North America it came packed with Tetris, which helped it become a giant hit."],["In video games, what does NPC stand for?","Non-player character","New player character","Next playable character","Non-powered creature","Shopkeepers and villagers run by the game itself are all NPCs."],["In the Pokémon games, what do you earn by beating a Gym Leader?","A badge","A trophy","A crown","A ribbon","Collect eight badges to take on the Pokémon League."],["In Minecraft, which red dust powers circuits and machines?","Redstone","Lapis","Quartz","Copper","Players have built working calculators out of redstone."],["Which Mario game lets players build and share their own levels?","Super Mario Maker","Super Mario Party","Super Mario Sunshine","Super Mario Galaxy","Players have shared millions of homemade levels."],["In Minecraft, which crossbow-carrying mobs attack villages in raids?","Pillagers","Piglins","Wardens","Endermen","Beating a raid makes you the Hero of the Village."],["In Super Mario games, who is the king of the Koopas?","Bowser","Wario","Donkey Kong","King Boo","In Japan, Bowser is known as King Koopa."],["Which company makes the PlayStation?","Sony","Microsoft","Nintendo","Sega","The first PlayStation went on sale in Japan in 1994."]]},"games":{"easy":[["Which card game has Skip, Reverse and Wild cards?","Uno","Go Fish","Old Maid","Crazy Eights","Uno means one in both Spanish and Italian."],["Which chess piece is shaped like a horse’s head?","Knight","Bishop","Rook","Pawn","The knight is the only chess piece allowed to leap over other pieces."],["Which board game has you call out squares like B-4 to sink a hidden fleet?","Battleship","Risk","Stratego","Checkers","Battleship began as a pencil-and-paper game before it had plastic pegs."],["Where is the game Marco Polo usually played?","In a swimming pool","On a trampoline","In a sandbox","On a soccer field","The player who is it keeps their eyes closed and shouts Marco."],["What springy metal toy can walk down a flight of stairs?","Slinky","Bop It","Pogo stick","Etch A Sketch","It was invented by accident when an engineer knocked a spring off a shelf."],["What kind of puzzle gives clues for words that go across and down?","Crossword","Sudoku","Word search","Jigsaw","The first crossword was printed in a New York newspaper in 1913."],["In tic-tac-toe, which two letters do the players use?","X and O","A and B","Y and Z","T and E","If both players play their best, the game always ends in a tie."],["In which game do you ask yes or no questions to figure out the other player’s mystery face?","Guess Who?","Clue","Sorry!","Headbanz","Each player starts with 24 faces to flip down."],["In the game Mancala, what do players move from pit to pit?","Stones","Cards","Dice","Rings","Mancala is one of the oldest games in the world."],["Which toy lets you draw gray lines by turning two white knobs?","Etch A Sketch","Lite-Brite","Spirograph","Magna Doodle","Shaking it wipes the screen clean."]],"medium":[["How many squares are on a chessboard?","64","48","72","100","Checkers uses the same board, but only the dark squares."],["How many cards are in a standard deck, not counting jokers?","52","48","50","56","A deck has exactly as many cards as a year has weeks."],["Which mystery board game has rooms like the Conservatory and the Billiard Room?","Clue","Risk","Sorry!","Mouse Trap","Outside North America, the game is known as Cluedo."],["What is it called when two jump ropes are turned at the same time?","Double Dutch","Double Trouble","Twin Spin","Two-Step","Double Dutch teams compete in speed and trick contests."],["Which toy do you ask a question, shake, then read the answer in its window?","Magic 8 Ball","Furby","Bop It","Tamagotchi","Inside is a 20-sided die floating in dark blue liquid."],["In Scrabble, how many letter tiles does each player keep on their rack?","7","5","6","8","Playing all your tiles in one turn earns a 50-point bonus."],["In chess, which piece is the most powerful?","The queen","The king","The rook","The bishop","She can move any number of squares in any direction."],["In Monopoly, where do you go if you roll doubles three times in a row?","Jail","Boardwalk","Free Parking","Back to Go","You can get out by rolling doubles or paying 50 dollars."],["In which board game do you drive a little car full of pegs and collect a job and a family?","The Game of Life","Payday","Monopoly","Careers","The first version was made by Milton Bradley in 1860."],["How many dots show when you roll snake eyes with two dice?","2","1","4","12","Snake eyes is the lowest roll you can make with two dice."]],"hard":[["What is the only chess move that lets you move two of your pieces at once?","Castling","En passant","Promotion","Fianchetto","The king slides two squares and the rook hops over to stand beside it."],["In a deck of cards, which king is the only one without a mustache?","King of hearts","King of spades","King of clubs","King of diamonds","He is also the only king holding his sword behind his head."],["On a classic Monopoly board, what color are Boardwalk and Park Place?","Dark blue","Light blue","Green","Orange","Boardwalk is the most expensive property on the board."],["Which backyard game has you hit balls through wire hoops with a mallet?","Croquet","Bocce","Horseshoes","Badminton","In America the hoops are called wickets."],["The name LEGO comes from two words in which language?","Danish","German","Swedish","Dutch","The words are leg godt, which means play well."],["The Rubik’s Cube was invented by a professor from which country?","Hungary","Germany","Japan","Russia","It took Erno Rubik about a month to solve his own puzzle."],["In which game do you drop colored discs into a standing grid to line them up?","Connect 4","Checkers","Othello","Bingo","The player who goes first can always win with perfect play."],["In chess, which piece looks like a castle tower?","The rook","The bishop","The pawn","The knight","Rooks move in straight lines, forward, backward or sideways."],["In the card game War, who wins each round?","The higher card","The lower card","The red card","The first card down","A tie means war, and more cards go down."],["Which building toy made of notched wooden logs was invented by the son of Frank Lloyd Wright?","Lincoln Logs","Tinkertoys","K’Nex","Erector Set","John Lloyd Wright came up with the idea in 1916."]]},"sports":{"easy":[["What is the NFL’s championship game called?","The Super Bowl","The World Series","The Final Four","The All-Star Game","The name is said to have been inspired by a bouncy toy called the Super Ball."],["Which sport do the Milwaukee Brewers play?","Baseball","Basketball","Hockey","Soccer","The team’s name comes from Milwaukee’s long history as a city full of breweries."],["In basketball, what is bouncing the ball as you move called?","Dribbling","Traveling","Punting","Bunting","If you stop dribbling and then start again, the referee calls a double dribble."],["Where does a hockey player have to sit after breaking a rule?","The penalty box","The dugout","The sideline","The locker room","Hockey fans sometimes call the penalty box the sin bin."],["Which Wisconsin city is home to both the Bucks and the Brewers?","Milwaukee","Madison","Green Bay","Appleton","The Packers also played a few home games there every season through 1994."],["In baseball, what is a hit that flies over the outfield fence called?","A home run","A touchdown","A hat trick","A slam dunk","Home runs are also called homers, dingers and long balls."],["What does an Olympic athlete get for finishing in second place?","A silver medal","A gold medal","A bronze medal","A copper medal","At the first modern Olympics in 1896, the winners got silver medals, not gold."],["Which Chicago team is the Packers’ most famous rival?","The Bears","The Bulls","The Cubs","The Blackhawks","The teams first met in 1921, when the Bears were still called the Chicago Staleys."],["In football, which player usually throws the passes?","The quarterback","The linebacker","The kicker","The center","The quarterback takes the snap from the center to start almost every play."],["Which sport made Serena Williams famous?","Tennis","Golf","Soccer","Swimming","Serena and her big sister Venus won Olympic gold medals together in doubles."]],"medium":[["Which trophy do NHL teams battle for in the playoffs?","The Stanley Cup","The Lombardi Trophy","The Davis Cup","The Heisman Trophy","Each player on the winning team gets to spend a day with the Cup."],["In football, what is the three-point kick through the goalposts called?","A field goal","A punt","A kickoff","An extra point","The two tall posts a kicker aims between are called the uprights."],["In hockey, what is it called when one player scores three goals in a game?","A hat trick","A triple play","A three-peat","A triple crown","Fans celebrate by tossing their hats onto the ice."],["What chilly nickname do fans give Lambeau Field?","The Frozen Tundra","The Ice Palace","The Snow Globe","The Big Chill","Lambeau has heating pipes under the grass to keep the field from freezing solid."],["In a long-running tradition at Brewers home games, runners race dressed as what?","Sausages","Cheese wedges","Pretzels","Baseballs","The racers include a bratwurst, a hot dog and a Polish sausage."],["In basketball, how many points is one free throw worth?","1","2","3","4","A free throw is shot from a line 15 feet away from the backboard."],["How many innings are in a regular Major League Baseball game?","9","7","8","10","If the score is tied at the end, the teams keep playing extra innings."],["Which Olympic sport includes the vault and the balance beam?","Gymnastics","Diving","Fencing","Wrestling","The balance beam is only about four inches wide."],["Sprinter Usain Bolt won his Olympic gold medals for which island country?","Jamaica","Cuba","Bahamas","Haiti","Bolt celebrated his wins with a lightning bolt pose that fans loved to copy."],["In baseball, what is the free trip to first base after four balls called?","A walk","A steal","A bunt","A balk","The official scorebook name for a walk is a base on balls."]],"hard":[["In football, what two-point play happens when a runner is tackled in his own end zone?","A safety","A touchback","A turnover","A fumble","After a safety, the team that gave up the points also has to kick the ball away."],["Which country hosted the first modern Olympic Games in 1896?","Greece","Italy","France","England","The ancient Olympics began there more than 2,700 years ago."],["Wayne Gretzky, nicknamed The Great One, was a superstar in which sport?","Ice hockey","Auto racing","Skiing","Boxing","Gretzky wore number 99, and the whole NHL retired it when he stopped playing."],["The Packers were named after a company that did what job?","Packed meat","Packed cheese","Made paper","Built ships","The Indian Packing Company paid for the first team’s jerseys in 1919."],["In basketball, what is it called when a player hits double digits in three stats in a game?","A triple-double","A trifecta","A triple threat","A three-peat","The usual three stats are points, rebounds and assists."],["In baseball, what is a home run hit with the bases loaded called?","A grand slam","A triple play","A full count","A clean sweep","It scores four runs, the most possible on a single swing."],["What machine smooths the ice between periods of a hockey game?","A Zamboni","A snowplow","A steamroller","A snowcat","Frank Zamboni invented his ice-smoothing machine in California in 1949."],["Bucks jerseys have honored Milwaukee’s nickname Cream City. What is it named for?","Cream-colored bricks","Fresh dairy cream","Ice cream parlors","Frozen custard stands","Milwaukee’s pale yellow bricks were made from clay dug up near the city."],["In golf, what is a score of one stroke under par on a hole called?","A birdie","A bogey","An eagle","A mulligan","Two under par is an eagle, and three under is a rare albatross."],["In tennis, what word means a score of zero?","Love","Duck","Nil","Blank","A tennis game is scored love, 15, 30, 40 and then game."]]},"animals":{"easy":[["Which animal is the fastest runner on land?","Cheetah","Lion","Zebra","Gazelle","A cheetah cannot roar, but it can purr and chirp."],["Which African animal uses a long, dark tongue to pull leaves off thorny trees?","Giraffe","Zebra","Hippo","Warthog","A giraffe has the same number of neck bones as a human: seven."],["Which sea animal breathes air through a blowhole on top of its head?","Dolphin","Shark","Tuna","Stingray","Each dolphin has its own signature whistle that works like a name."],["Which giant meat-eating dinosaur had tiny arms with only two fingers?","Tyrannosaurus rex","Velociraptor","Stegosaurus","Brachiosaurus","Some T. rex teeth were as long as a banana, counting the root."],["What animal is the official state animal of Wisconsin?","Badger","Black bear","Raccoon","Beaver","The Badger State nickname came from early miners who dug into hillsides like badgers."],["Which lizard is famous for changing color and shooting out a long sticky tongue?","Chameleon","Iguana","Bearded dragon","Horned lizard","A chameleon can point each eye in a different direction at the same time."],["Which bird hammers on tree trunks with its beak to find insects?","Woodpecker","Blue jay","Cardinal","Mourning dove","A woodpecker’s tongue is so long that it wraps around the back of its skull."],["Siamese, Persian and Maine Coon are all breeds of which pet?","Cat","Dog","Rabbit","Parrot","The Maine Coon is one of the largest breeds of house cat."],["What is the name for a big, hairy spider that some people keep as a pet?","Tarantula","Black widow","Daddy longlegs","Wolf spider","Some female tarantulas can live for more than 20 years."],["Which huge ape beats its chest and lives in family groups led by a silverback?","Gorilla","Orangutan","Chimpanzee","Baboon","Gorillas can be told apart by their nose prints, which are all different."]],"medium":[["What is the only mammal that can truly fly?","Bat","Flying squirrel","Sugar glider","Flying lemur","Flying squirrels only glide, but bats flap their wings like birds."],["Which insect chirps by rubbing its wings together?","Cricket","Ladybug","Dragonfly","Housefly","Only male crickets chirp, and they chirp faster when it is warm."],["In which sea animal does the father carry the babies in a pouch?","Seahorse","Clownfish","Sea otter","Stingray","Seahorses are fish, even though they swim upright."],["What do we call a scientist who digs up and studies dinosaur fossils?","Paleontologist","Archaeologist","Geologist","Zoologist","Archaeologists study people from the past, not dinosaurs."],["What is the official state bird of Wisconsin?","American robin","Northern cardinal","Blue jay","Black-capped chickadee","Wisconsin schoolchildren picked the robin in a vote back in the 1920s."],["What is the largest lizard in the world?","Komodo dragon","Green iguana","Gila monster","Frilled lizard","Komodo dragons live in the wild on just a few islands in Indonesia."],["Which spotted beetle do gardeners love because it eats plant pests called aphids?","Ladybug","June bug","Stag beetle","Dung beetle","A single ladybug can eat thousands of aphids in its lifetime."],["What is a group of lions called?","Pride","Pack","Herd","Troop","In a pride, the female lions do most of the hunting."],["Which squeaky pet rodent from South America is also called a cavy?","Guinea pig","Ferret","Hedgehog","Gerbil","Guinea pigs are not pigs, and they do not come from Guinea."],["Which bird lays the largest eggs of any living bird?","Ostrich","Emu","Mute swan","Bald eagle","One ostrich egg weighs about as much as two dozen chicken eggs."]],"hard":[["Which bird can dive faster than any other animal on Earth can move?","Peregrine falcon","Bald eagle","Great horned owl","Red-tailed hawk","A diving peregrine falcon can top 200 miles per hour."],["How many hearts does an octopus have?","Three","One","Two","Four","Two hearts pump blood through the gills and the third pumps it around the body."],["Which crawler has two pairs of legs on most of its body segments?","Millipede","Centipede","Caterpillar","Earthworm","Despite the name, most millipedes have far fewer than a thousand legs."],["What is the official state fish of Wisconsin?","Muskellunge","Walleye","Northern pike","Brook trout","Anglers call the muskie the fish of ten thousand casts because it is so hard to catch."],["T. rex lived during which period of Earth’s history?","Cretaceous","Jurassic","Triassic","Cambrian","T. rex lived closer in time to us than to Stegosaurus."],["Which salamander from Mexico keeps its feathery gills for its whole life?","Axolotl","Hellbender","Fire salamander","Great crested newt","An axolotl can regrow a lost leg, and even parts of its heart and brain."],["What tiny shrimp-like animals do blue whales mostly eat?","Krill","Sardines","Squid","Jellyfish","A blue whale can swallow several tons of krill in a single day."],["What is the largest fish in the ocean?","Whale shark","Great white shark","Manta ray","Ocean sunfish","Whale sharks are gentle giants that feed on tiny plankton."],["What is a baby swan called?","Cygnet","Gosling","Duckling","Eaglet","Cygnets sometimes hitch a ride on a parent’s back."],["Which Australian mammal lays eggs, and the males have venomous spurs on their back legs?","Platypus","Bandicoot","Wallaby","Quokka","A platypus hunts underwater with its eyes closed, sensing electricity from its prey."]]},"sci":{"easy":[["What is the bony case that protects your brain called?","Skull","Rib cage","Spine","Pelvis","A baby’s skull has soft gaps that close up as the bones grow together."],["What invisible force pulls you back down when you jump?","Gravity","Magnetism","Friction","Electricity","The Moon’s gravity is weaker, so you would weigh about one sixth as much there."],["What spinning funnel of wind is nicknamed a twister?","Tornado","Hurricane","Blizzard","Monsoon","Tornadoes can form over water too, where they are called waterspouts."],["What can you count inside a cut tree trunk to learn the tree’s age?","Rings","Knots","Cracks","Branches","Wide rings show years with good growing weather, and thin rings show hard years."],["What do we call the daily rise and fall of the sea along the shore?","Tides","Currents","Waves","Swells","Tides are caused mostly by the pull of the Moon’s gravity on the oceans."],["Which tool lets scientists see things too tiny for the eye, like cells?","Microscope","Stethoscope","Periscope","Kaleidoscope","Early microscopes revealed tiny creatures swimming in a single drop of pond water."],["What happens when you mix baking soda and vinegar?","It fizzes","It freezes","It glows","It hardens","The bubbles are a gas, and the mix is the classic way to make a model volcano erupt."],["What is the very center of the Earth called?","The core","The crust","The mantle","The shell","Earth’s inner core is a solid metal ball about as hot as the surface of the Sun."],["What do solar panels turn into electricity?","Sunlight","Wind","Ocean waves","Underground heat","Solar panels have powered spacecraft since the 1950s."],["What secret word or phrase keeps other people out of your online account?","Password","Username","Nickname","Hashtag","Longer passwords are much harder to guess than short ones."]],"medium":[["Which organ, often called the body’s largest, covers you from head to toe?","Skin","Liver","Brain","Intestines","Your skin is always renewing itself and sheds tiny flakes every day."],["What is the calm center of a hurricane called?","The eye","The heart","The nose","The hub","The sky there can be clear and still while the worst winds swirl right around it."],["What is the process plants use to make food from sunlight called?","Photosynthesis","Pollination","Germination","Fermentation","Plants also need water and a gas from the air to do it, and they give off oxygen."],["About how much of Earth’s surface is covered by water?","About 70 percent","About 30 percent","About 50 percent","About 90 percent","Nearly all of that water is salty, and only a small part is fresh."],["Which brothers made the first powered airplane flight in 1903?","The Wright brothers","The Montgolfier brothers","The Grimm brothers","The Warner brothers","Their first flight at Kitty Hawk lasted only 12 seconds."],["What gas makes the bubbles in soda?","Carbon dioxide","Oxygen","Helium","Neon","It is the same gas you breathe out with every breath."],["What is melted rock called while it is still deep underground?","Magma","Lava","Granite","Basalt","Once it bursts out onto the surface, the very same melted rock is called lava."],["What do we call a material, like copper, that lets electricity flow easily?","Conductor","Insulator","Generator","Magnet","Rubber and plastic block electricity, which is why wires are coated in them."],["What do the letters WWW stand for in a web address?","World Wide Web","World Wireless Web","Wide Web World","Western Web Works","The web opened to the public in the early 1990s and runs on the older internet."]],"hard":[["What is the longest bone in your body?","The femur","The tibia","The humerus","The fibula","The femur is your thigh bone, and it is also the strongest bone you have."],["What weather tool measures how fast the wind is blowing?","Anemometer","Barometer","Thermometer","Hygrometer","Many anemometers have little cups that spin faster in stronger wind."],["What do we call trees that drop all their leaves every fall?","Deciduous","Evergreen","Coniferous","Tropical","Oaks and maples are deciduous, and dropping leaves helps them save water in winter."],["Which trench in the Pacific holds the deepest spot in the ocean?","The Mariana Trench","The Puerto Rico Trench","The Tonga Trench","The Java Trench","It is almost 11 kilometers deep, which is deeper than Mount Everest is tall."],["Who built Europe’s first printing press with movable type, around 1440?","Johannes Gutenberg","Leonardo da Vinci","Galileo Galilei","Isaac Newton","His most famous printed book was a Bible finished in the 1450s."],["What fungus do bakers add to make bread dough rise?","Yeast","Mold","Mildew","Truffle","Yeast eats sugar and gives off gas, which puffs up the dough."],["Which volcanic rock is so full of air holes that it can float on water?","Pumice","Granite","Marble","Obsidian","Pumice forms when frothy lava cools so fast that gas bubbles get trapped inside."],["What unit measures electrical power, as printed on a light bulb?","Watt","Volt","Amp","Ohm","It is named after James Watt, who improved the steam engine in the 1700s."],["What is the number system of only 0s and 1s that computers use?","Binary","Decimal","Morse code","Hexadecimal","In binary, the number two is written as 10."]]},"space":{"easy":[["Which planet is third from the Sun?","Earth","Mars","Venus","Mercury","Earth sits at just the right distance for liquid water."],["What do we call a scientist who studies stars and planets?","An astronomer","An astrologer","A geologist","A biologist","Astronomy is one of the oldest sciences in the world."],["Which planet has the most known moons?","Saturn","Jupiter","Uranus","Mars","Astronomers have counted well over 100 moons around Saturn."],["What pulls the ocean tides up and down?","The Moon’s gravity","The wind","The clouds","Underwater volcanoes","Most beaches get two high tides and two low tides every day."],["Which planet is known for its Great Red Spot, a giant storm?","Jupiter","Mars","Neptune","Venus","The storm is bigger than Earth and has raged for well over a century."],["What force keeps the planets circling the Sun?","Gravity","Magnetism","Wind","Friction","Gravity also keeps the Moon circling Earth and your feet on the ground."],["What do we call a space rock that burns up in the sky as a shooting star?","A meteor","A comet","A planet","A satellite","If a piece survives and lands on the ground, it is called a meteorite."],["Which planet is farthest from the Sun?","Neptune","Uranus","Saturn","Jupiter","Neptune takes about 165 Earth years to circle the Sun once."],["What is the name of the space agency of the United States?","NASA","NOAA","FBI","NATO","NASA was created in 1958."],["What causes day and night on Earth?","Earth spinning","Earth circling the Sun","The Moon blocking the Sun","Clouds covering the Sun","Earth spins all the way around once every 24 hours."]],"medium":[["What galaxy is our solar system part of?","Milky Way","Andromeda","Triangulum","Whirlpool","The Milky Way is a giant spiral holding at least 100 billion stars."],["Which star at the end of the Little Dipper’s handle is known as the North Star?","Polaris","Sirius","Vega","Betelgeuse","Travelers used it for centuries to find their way north."],["About how long does the Moon take to go around Earth?","About a month","About a day","About a week","About a year","The word month comes from the word moon."],["The four planets closest to the Sun are made mostly of what?","Rock","Gas","Ice","Water","Jupiter and Saturn are giant balls of gas with no solid ground."],["Which planet is the smallest in our solar system?","Mercury","Mars","Venus","Neptune","Mercury is only a little bigger than our Moon."],["How many people have walked on the Moon?","12","2","36","100","All twelve were American astronauts on the Apollo missions from 1969 to 1972."],["Which planet spins tipped over on its side?","Uranus","Mars","Venus","Mercury","Scientists think a giant crash long ago knocked Uranus over."],["What giant space lab do astronauts live on as it circles Earth?","International Space Station","The Hubble","Voyager","Apollo 11","The station circles Earth about every 90 minutes."],["What do you call a group of stars that makes a picture in the sky?","A constellation","A galaxy","A comet","An orbit","The Big Dipper is part of a constellation called Ursa Major, the Great Bear."],["Which planet is closest in size to Earth?","Venus","Mars","Mercury","Neptune","Venus is sometimes called Earth’s twin, but it is far too hot to live on."]],"hard":[["Which planet is the hottest in our solar system?","Venus","Mercury","Mars","Jupiter","Venus’s thick carbon dioxide air traps heat, so it is even hotter than Mercury."],["Which two planets have no moons?","Mercury and Venus","Mars and Venus","Earth and Mars","Mercury and Mars","They are also the two planets closest to the Sun."],["What kind of galaxy is the Milky Way?","A spiral galaxy","A round galaxy","A ring galaxy","A cloud galaxy","Our solar system sits out in one of its spiral arms."],["What is the name of the NASA program to send astronauts back to the Moon?","Artemis","Apollo","Gemini","Orion","In Greek myth, Artemis is the twin sister of Apollo."],["What is the Sun mostly made of?","Hydrogen and helium","Fire and smoke","Lava and rock","Oxygen and gold","The Sun is not burning like a campfire. It is squeezing atoms together."],["What is the brightest star in the night sky?","Sirius","Polaris","Betelgeuse","Vega","Sirius is also called the Dog Star."],["About how long does sunlight take to reach Earth?","8 minutes","8 seconds","8 hours","8 days","That means you see the Sun as it looked about 8 minutes ago."],["What is the name of the rocky belt between Mars and Jupiter?","The asteroid belt","The Kuiper belt","The Milky Way","The Oort cloud","The biggest object in it, Ceres, is a dwarf planet."],["What do we call it when the Moon passes in front of the Sun and blocks it?","A solar eclipse","A lunar eclipse","A blue moon","A supermoon","Never look right at an eclipse without special eclipse glasses."],["Which planet has a day that is longer than its year?","Venus","Saturn","Mars","Jupiter","Venus takes 243 Earth days to spin once but only 225 to circle the Sun."]]},"world":{"easy":[["What do you call a book that is full of maps?","An atlas","An almanac","A thesaurus","A dictionary","A road atlas helped families find their way before phones had maps."],["In which language does hola mean hello?","Spanish","French","German","Italian","In Spanish, a question starts with an upside-down question mark."],["Which country’s flag is white with one big red circle in the middle?","Japan","China","South Korea","Vietnam","The red circle on the flag stands for the sun."],["On which continent is Brazil?","South America","Africa","Europe","Asia","Brazil takes up almost half of the continent."],["Which country is famous for the Leaning Tower of Pisa?","Italy","Spain","Greece","France","The tower started to lean while it was still being built."],["Which country has a maple leaf on its flag?","Canada","Sweden","Ireland","Poland","Canada makes most of the world’s maple syrup."],["Which continent has the most countries?","Africa","Asia","Europe","South America","Africa has 54 countries."],["In which country would you find the Eiffel Tower?","France","Italy","Spain","England","The tower was built for a world’s fair in 1889."],["Which country is home to kangaroos and the Great Barrier Reef?","Australia","Brazil","India","South Africa","Australia is both a country and a continent."],["On which continent are the pyramids of Egypt?","Africa","Asia","Europe","South America","The Great Pyramid was the tallest thing people had built for almost 4,000 years."]],"medium":[["Which country is the biggest in the world by land area?","Russia","Canada","China","Brazil","Russia is so wide that it reaches across both Europe and Asia."],["Which country’s flag shows an eagle on a cactus holding a snake?","Mexico","Spain","Peru","Brazil","The picture comes from an old Aztec legend about where to build a city."],["The ancient stone arena called the Colosseum stands in which city?","Rome","Athens","Cairo","Paris","The Colosseum could hold about 50,000 people."],["What is the capital of Spain?","Madrid","Barcelona","Lisbon","Seville","Madrid sits almost exactly in the middle of the country."],["Which sea is so salty that swimmers float without even trying?","The Dead Sea","The Red Sea","The Black Sea","The North Sea","Its shore is the lowest dry land on Earth."],["What is the tallest mountain in Japan?","Mount Fuji","Mount Etna","Mount Olympus","Mount Kenya","It is a volcano that last erupted in 1707."],["Which country is known for windmills, tulips and wooden shoes?","The Netherlands","Belgium","Denmark","Switzerland","About a quarter of the country lies below sea level."],["What is the longest wall in the world?","The Great Wall of China","Hadrian’s Wall","The Berlin Wall","The Western Wall","It stretches for thousands of miles across northern China."],["What is the tallest mountain in the world?","Mount Everest","Mount Kilimanjaro","Mont Blanc","Mount Fuji","Everest sits on the border between Nepal and China."],["Athens, where the modern Olympic Games began, is the capital of which country?","Greece","Italy","Turkey","Egypt","The first modern Olympics were held in Athens in 1896."]],"hard":[["What is the largest island in the world?","Greenland","Iceland","Borneo","Great Britain","Most of Greenland is buried under a giant sheet of ice."],["Paddington Bear traveled to London from which South American country?","Peru","Brazil","Chile","Argentina","Peru is home to the real spectacled bear, the only bear in South America."],["Which language do most people in Brazil speak?","Portuguese","Spanish","French","Italian","Sailors from Portugal reached Brazil in 1500, and their language stayed."],["Which island, also the name of an animated movie, is the natural home of lemurs?","Madagascar","Tasmania","Zanzibar","Fiji","Madagascar is the fourth-largest island in the world."],["What is the capital of Germany?","Berlin","Munich","Hamburg","Vienna","A wall divided the city in two from 1961 until 1989."],["Which two countries share the longest border in the world?","Canada and the United States","Russia and China","Chile and Argentina","India and Pakistan","The border runs for more than 5,500 miles."],["Stonehenge is a ring of giant ancient stones in which country?","England","Ireland","France","Norway","Some of the stones were dragged more than 150 miles."],["What is the smallest country in the world?","Vatican City","Monaco","Malta","Luxembourg","It sits entirely inside the city of Rome."],["What is the capital city of Canada?","Ottawa","Toronto","Vancouver","Montreal","Toronto is Canada’s biggest city, but Ottawa is the capital."],["Which river is usually called the longest in the world?","The Nile","The Amazon","The Yangtze","The Danube","The Nile flows north through Africa for more than 4,000 miles."]]},"usa":{"easy":[["What is the capital city of Wisconsin?","Madison","Milwaukee","Green Bay","Eau Claire","Madison’s Capitol sits on a strip of land between two lakes."],["Which state is made up of islands in the middle of the Pacific Ocean?","Hawaii","Alaska","Florida","Maine","Hawaii became the 50th state in 1959."],["Wisconsin Dells calls itself the world capital of what?","Water parks","Roller coasters","Corn mazes","Ski hills","The Dells are also known for tall sandstone cliffs along the Wisconsin River."],["Which Great Lake runs along Wisconsin’s eastern shore?","Lake Michigan","Lake Superior","Lake Erie","Lake Huron","Lake Michigan is the only Great Lake that lies entirely inside the United States."],["Which state looks like a mitten on the map?","Michigan","Florida","Idaho","Louisiana","People in Michigan hold up a hand and point to show where they live."],["The geyser Old Faithful erupts in which national park?","Yellowstone","Yosemite","Glacier","Zion","Yellowstone became the world’s first national park in 1872."],["Which ocean would you cross to sail from New York to England?","Atlantic Ocean","Pacific Ocean","Indian Ocean","Arctic Ocean","The Atlantic gets a tiny bit wider every year as the sea floor spreads."],["Which state is famous for growing potatoes?","Idaho","Iowa","Ohio","Maine","Idaho grows about a third of all the potatoes in America."],["Which state is known as the Peach State?","Georgia","Florida","Alabama","South Carolina","Its capital, Atlanta, has dozens of streets with Peachtree in the name."],["Which state touches Wisconsin’s southern border?","Illinois","Iowa","Ohio","Indiana","Chicago, its biggest city, is about 200 miles south of Green Bay."]],"medium":[["Which U.S. state is the biggest by land area?","Alaska","Texas","California","Montana","Alaska is more than twice the size of Texas."],["Which animal gives Wisconsin its state nickname?","The badger","The gopher","The wolverine","The hawk","Early lead miners dug homes into hillsides like badgers, and the name stuck."],["Which Midwest city is nicknamed the Windy City?","Chicago","Cleveland","Kansas City","Indianapolis","Chicago sits on the shore of Lake Michigan, where the lake breezes blow."],["The Statue of Liberty was a gift to America from which country?","France","England","Italy","Spain","The statue crossed the ocean in 350 pieces packed in more than 200 crates."],["Which famous river runs along Wisconsin’s western edge, past La Crosse?","Mississippi River","Missouri River","Ohio River","Fox River","The Mississippi starts as a tiny stream in northern Minnesota."],["Which is the largest of the five Great Lakes?","Lake Superior","Lake Michigan","Lake Huron","Lake Ontario","Lake Superior holds more water than the other four Great Lakes combined."],["Which is the smallest U.S. state by area?","Rhode Island","Delaware","Connecticut","Vermont","Rhode Island is so small it would fit inside Alaska more than 400 times."],["What is Wisconsin’s state bird?","The robin","The cardinal","The blue jay","The loon","Wisconsin schoolchildren voted for the robin in the 1920s."],["Which mountain range runs down the western United States?","The Rocky Mountains","The Appalachians","The Alps","The Andes","The Rockies stretch about 3,000 miles, from Canada to New Mexico."],["Which Texas city is home to NASA’s Mission Control?","Houston","Dallas","Austin","San Antonio","It was the first word spoken from the surface of the Moon."]],"hard":[["Mount Rushmore is carved into the Black Hills of which state?","South Dakota","North Dakota","Wyoming","Montana","Carving the four faces took 14 years, from 1927 to 1941."],["What is the capital of Minnesota?","St. Paul","Minneapolis","Duluth","Rochester","St. Paul and Minneapolis sit side by side and are called the Twin Cities."],["Niagara Falls is on the border between Canada and which U.S. state?","New York","Michigan","Ohio","Vermont","Boats called Maid of the Mist carry visitors right up to the falls."],["Which animal is pictured on the state flag of California?","A grizzly bear","A bald eagle","A mountain lion","A sea otter","No wild grizzlies have lived in California for about a hundred years."],["The giant silver Gateway Arch stands beside the Mississippi in which city?","St. Louis","Memphis","Kansas City","Omaha","The Gateway Arch is as wide as it is tall, 630 feet each way."],["The Great Salt Lake is in which state?","Utah","Nevada","Idaho","Colorado","The lake is saltier than the ocean, so swimmers float easily."],["What is the capital of Texas?","Austin","Houston","Dallas","San Antonio","Austin calls itself the Live Music Capital of the World."],["Which Wisconsin city sits where the Fox River flows into a big bay of Lake Michigan?","Green Bay","Appleton","Oshkosh","Sheboygan","It is the oldest city in Wisconsin."],["What is Wisconsin’s official state dance?","The polka","The waltz","The square dance","The two-step","The polka got the title in 1993."],["Which state has more people than any other?","California","Texas","New York","Florida","About one of every nine Americans lives there."]]},"history":{"easy":[["Which tall president was famous for wearing a black stovepipe hat?","Abraham Lincoln","George Washington","Thomas Jefferson","Ulysses S. Grant","Lincoln sometimes tucked letters and notes inside his tall hat."],["Alexander Graham Bell became famous for which invention that lets people talk from far apart?","The telephone","The radio","The telegraph","The television","Bell’s first telephone call was to his helper, Mr. Watson, in the next room."],["What were the kings of ancient Egypt called?","Pharaohs","Emperors","Sultans","Caesars","Some pharaohs were buried inside giant pyramids."],["In what year did Christopher Columbus first sail across the Atlantic Ocean?","1492","1066","1620","1776","He set out with three ships: the Nina, the Pinta and the Santa Maria."],["Which astronaut took the very first step on the Moon in 1969?","Neil Armstrong","Buzz Aldrin","John Glenn","Alan Shepard","He spent about two and a half hours walking on the Moon’s surface."],["Which country did the 13 American colonies break away from in 1776?","Great Britain","France","Spain","Portugal","King George III ruled Great Britain at the time."],["In legend, what shape was the table where King Arthur’s knights sat?","Round","Square","Diamond","Triangle","A round table has no head seat, so every knight was equal."],["Laika, the first animal to orbit the Earth in 1957, was what kind of animal?","A dog","A monkey","A cat","A mouse","Laika was a stray found on the streets of Moscow."],["Which famous sports event began in ancient Greece more than 2,700 years ago?","The Olympic Games","The World Cup","The Tour de France","The Super Bowl","Winners at the ancient games were crowned with wreaths of olive leaves."],["What is the name of the famous home where the U.S. president lives?","The White House","The Capitol","The Pentagon","Mount Vernon","The president’s office inside is called the Oval Office."]],"medium":[["Before they built airplanes, what kind of shop did the Wright brothers run?","A bicycle shop","A bakery","A clock shop","A shoe shop","Their first powered flight in 1903 lasted just 12 seconds."],["The teddy bear is named after which U.S. president?","Theodore Roosevelt","William Howard Taft","Andrew Jackson","Grover Cleveland","A toy maker named the bear after Roosevelt spared a bear on a 1902 hunting trip."],["What is the picture writing used in ancient Egypt called?","Hieroglyphics","Cuneiform","Calligraphy","Runes","There were more than 700 different signs to learn."],["Whose expedition was the first to sail all the way around the world?","Ferdinand Magellan","Christopher Columbus","Marco Polo","Henry Hudson","Magellan gave the Pacific Ocean its name, which means peaceful."],["Who was the main writer of the Declaration of Independence?","Thomas Jefferson","Benjamin Franklin","Samuel Adams","Patrick Henry","Jefferson later became the third president of the United States."],["What was the name of the mission that first landed people on the Moon?","Apollo 11","Apollo 8","Gemini 7","Mercury 3","The trip from Earth to the Moon took about three days."],["The pirate Edward Teach was better known by what hairy nickname?","Blackbeard","Redbeard","Calico Jack","Long John Silver","Blackbeard’s ship was named the Queen Anne’s Revenge."],["Amelia Earhart was the first woman to fly alone across which ocean?","The Atlantic Ocean","The Pacific Ocean","The Indian Ocean","The Arctic Ocean","Her solo flight in 1932 took about 15 hours."],["Which holiday on the first Monday of September honors American workers?","Labor Day","Memorial Day","Presidents’ Day","Columbus Day","Labor Day became a national holiday in 1894."],["What trail did pioneers follow about 2,000 miles west in covered wagons?","The Oregon Trail","The Appalachian Trail","The Silk Road","Route 66","The trip took most families four to six months."]],"hard":[["Who was the second president of the United States?","John Adams","Thomas Jefferson","James Madison","James Monroe","John Adams was the first president to live in the White House."],["What invention by Johannes Gutenberg made books much faster to make?","The printing press","The typewriter","The fountain pen","The paper mill","Before the press, books were copied out by hand, one at a time."],["Which boy king of Egypt had his treasure-filled tomb discovered in 1922?","Tutankhamun","Ramses II","Khufu","Akhenaten","He became pharaoh when he was only about nine years old."],["Who was the first human to travel into space, in 1961?","Yuri Gagarin","Alan Shepard","Buzz Aldrin","Gus Grissom","His flight circled the Earth once and lasted 108 minutes."],["In which city was the Declaration of Independence signed?","Philadelphia","Boston","New York City","Washington, D.C.","The Liberty Bell also makes its home in Philadelphia."],["In 1953, Edmund Hillary and Tenzing Norgay were the first to reach the top of what?","Mount Everest","Mount Kilimanjaro","Denali","The Matterhorn","They spent only about 15 minutes at the top."],["What was the name of King Arthur’s legendary sword?","Excalibur","Durendal","Sting","Anduril","In some tales, Arthur gets Excalibur from the Lady of the Lake."],["Halloween grew out of a festival held by which ancient people?","The Celts","The Vikings","The Romans","The Egyptians","The Celtic festival was called Samhain and marked the end of summer."],["A golden spike finished what giant American building project in 1869?","The transcontinental railroad","The Erie Canal","The Brooklyn Bridge","The Panama Canal","The two rail lines met at Promontory Summit in Utah."],["Which explorer led the first team to reach the South Pole, in 1911?","Roald Amundsen","Robert Falcon Scott","Ernest Shackleton","Robert Peary","Amundsen’s team traveled on skis with sleds pulled by dogs."]]},"food":{"easy":[["Which fast food chain is the home of the Big Mac?","McDonald’s","Burger King","Hardee’s","Jack in the Box","The Big Mac was invented in 1967 by a restaurant owner near Pittsburgh."],["Which stretchy white cheese is the classic topping on pizza?","Mozzarella","Cheddar","Swiss","Parmesan","In Italy, the traditional kind is made from the milk of water buffalo."],["Which country is the home of tempura, teriyaki and miso soup?","Japan","China","Thailand","India","There, slurping your noodles is considered polite, not rude."],["Which cereal’s mascot is a leprechaun?","Lucky Charms","Trix","Cocoa Puffs","Cap’n Crunch","The cereal first appeared in 1964 with just a few marshmallow shapes."],["What is the main ingredient in an omelet?","Eggs","Potatoes","Flour","Rice","Legend says the folds in a chef’s hat stand for the many ways to cook an egg."],["Which state is nicknamed America’s Dairyland?","Wisconsin","Minnesota","Iowa","Vermont","The nickname has appeared on the state’s license plates since 1940."],["Granny Smith, Gala and Honeycrisp are all kinds of which fruit?","Apple","Pear","Peach","Grape","The Honeycrisp was developed at the University of Minnesota."],["Which fruity candy has a little letter S printed on every piece?","Skittles","Starburst","Nerds","Jolly Rancher","Skittles were first made in Britain before they came to America."],["Regular bacon comes from which farm animal?","Pig","Cow","Sheep","Goat","Ham, pork chops and most sausages come from the same animal."],["What is the sweet, creamy topping spread on a birthday cake called?","Frosting","Batter","Gravy","Custard","It is also called icing, and buttercream is one popular kind."]],"medium":[["Which Italian dish is made of wide flat noodles layered with sauce and cheese?","Lasagna","Ravioli","Spaghetti","Risotto","The cartoon cat Garfield calls it his favorite food."],["Which fast food chain’s logo shows a girl with red pigtails?","Wendy’s","Arby’s","Dairy Queen","Sonic","The chain is named after the daughter of founder Dave Thomas."],["Fresh Wisconsin cheese curds are famous for making what sound when you bite them?","A squeak","A pop","A crunch","A fizz","Curds only squeak against your teeth while they are very fresh."],["Which vegetable is shredded to make coleslaw?","Cabbage","Lettuce","Celery","Spinach","It is also used to make sauerkraut, a favorite topping for brats."],["Toucan Sam is the colorful mascot of which cereal?","Froot Loops","Trix","Fruity Pebbles","Apple Jacks","Toucan Sam has been on the box since the cereal came out in 1963."],["What kitchen tool do bakers use to flatten dough for pie crust and cookies?","Rolling pin","Whisk","Spatula","Ladle","Bakers dust the dough with flour first so it does not stick."],["What do you call a farm where grapes are grown?","Vineyard","Orchard","Ranch","Dairy","Grapes grow on woody vines that can live for many decades."],["The long, skinny loaf of bread called a baguette comes from which country?","France","Italy","Germany","Greece","The word baguette means wand or stick."],["A bratwurst is what kind of food?","Sausage","Cheese","Pastry","Pretzel","Brats came to Wisconsin with German immigrants in the 1800s."],["Chester, the mascot of Cheetos, is what kind of animal?","Cheetah","Leopard","Tiger","Jaguar","Chester first showed up in commercials in the 1980s wearing sunglasses."]],"hard":[["What is the main ingredient in hummus?","Chickpeas","Lentils","Peanuts","Eggplant","Chickpeas are also called garbanzo beans."],["Tofu is made from which bean?","Soybeans","Black beans","Lima beans","Kidney beans","The same bean gives us soy sauce and the snack called edamame."],["Which sweet spice is made from the bark of a tree?","Cinnamon","Nutmeg","Ginger","Cloves","Cinnamon sticks are curled-up strips of dried inner bark."],["Which frozen treat, a Wisconsin favorite, is made with egg yolks for extra richness?","Frozen custard","Sherbet","Sorbet","Italian ice","Milwaukee is often called the frozen custard capital of the world."],["Which pasta is shaped like little bow ties?","Farfalle","Penne","Rigatoni","Fusilli","Farfalle means butterflies in Italian."],["Paella, a rice dish cooked in a wide flat pan, comes from which country?","Spain","Portugal","Greece","Italy","Paella is named after the pan it is cooked in."],["Which cheese was invented in Wisconsin and named after the town where it was first made?","Colby","Cheddar","Muenster","Provolone","It was created in 1885 in a small central Wisconsin town."],["What is it called when milk is heated to kill germs before it is sold?","Pasteurization","Fermentation","Evaporation","Condensation","It is named after Louis Pasteur, the French scientist who came up with it."],["Which everyday seasoning is a mineral that comes from seawater or underground mines?","Salt","Pepper","Paprika","Garlic powder","The word salary comes from the Latin word for salt."],["What spicy green paste is served with sushi?","Wasabi","Pesto","Guacamole","Relish","Real wasabi is a plant stem that is grated into a paste."]]},"riddles":{"easy":[["What has a neck but no head and wears a cap?","A bottle","A giraffe","A turtle","A scarf","The narrow top of a bottle is its neck, and a cap seals it."],["What has many eyes but cannot see?","A potato","A carrot","A tomato","A banana","The little buds that sprout on a potato are called eyes."],["What has a tongue but cannot talk or taste?","A shoe","A parrot","A sock","A mitten","The flap under a shoe’s laces is called the tongue."],["What kind of band never plays music?","A rubber band","A rock band","A marching band","A jazz band","A rubber band is a stretchy loop, not a group of musicians."],["What kind of key opens a banana?","A monkey","A donkey","A turkey","A husky","Monkey ends in key, and monkeys are famous for peeling bananas."],["What kind of nut has no shell?","A doughnut","A peanut","A walnut","A chestnut","A doughnut is a ring of fried dough, not a nut from a tree."],["What number comes next in this pattern: 2, 4, 8, 16, ...?","32","18","20","24","Each number is double the one before, and double 16 is 32."],["What flies all day but never leaves its pole?","A flag","A kite","A blimp","A paper plane","A flag flaps in the wind while staying tied to its pole."],["What building has the most stories?","A library","A barn","A garage","A cabin","A library’s shelves hold thousands of stories in its books."],["I am found in socks, scarves and mittens, and in the paws of playful kittens. What am I?","Yarn","Buttons","Zippers","Feathers","Yarn is knitted into warm clothes, and kittens love to chase it."]],"medium":[["How many months of the year have at least 28 days?","12","1","2","6","Every month has at least 28 days, so all twelve count."],["Which weighs more: a pound of feathers or a pound of bricks?","They weigh the same","The bricks","The feathers","It depends on the bricks","A pound is a pound, whatever it is a pound of."],["What begins with E, ends with E and holds only one letter?","An envelope","An eagle","An engine","An elephant","Envelope starts and ends with E, and one mailed letter fits inside."],["In which book does Friday come before Thursday?","A dictionary","A calendar","A diary","An atlas","A dictionary lists words alphabetically, and F comes before T."],["In a race, you pass the runner who is in 2nd place. What place are you in now?","Second place","First place","Third place","Last place","You took that runner’s spot, and the leader is still ahead of you."],["A red house is made of red bricks and a blue house of blue bricks. What is a greenhouse made of?","Glass","Green bricks","Green wood","Grass","A greenhouse is a glass building for growing plants."],["What is black and white and read all over?","A newspaper","A zebra","A penguin","A panda","Read sounds like red, and a newspaper is read from front to back."],["One egg takes 3 minutes in boiling water. How many minutes for 4 eggs put in the same pot at the same time?","3","12","7","6","Eggs in the same pot all cook at the same time."],["What two things can you never eat for breakfast?","Lunch and dinner","Eggs and toast","Cereal and milk","Pancakes and syrup","Any meal you eat first thing in the morning would be breakfast instead."],["What belongs to you, but other people use it more than you do?","Your name","Your toothbrush","Your pillow","Your shoes","Other people say your name far more often than you say it yourself."]],"hard":[["What can travel all around the world while staying in one corner?","A stamp","A pilot","A compass","A globe","A stamp sits in the corner of an envelope that can be mailed anywhere."],["I am an odd number. Take away one letter and I become even. What number am I?","Seven","Five","Nine","Eleven","Take the S off seven and the word even is left."],["The more of these you take, the more you leave behind. What are they?","Footsteps","Photos","Cookies","Naps","Every step you take leaves another footprint behind you."],["What has one head, one foot and four legs?","A bed","A horse","A stool","A spider","A bed has a head end, a foot end and four legs."],["I am light as a feather, yet even the strongest person cannot hold me for very long. What am I?","Your breath","A ribbon","A cotton ball","A dandelion seed","Most people can hold their breath for only a minute or two."],["Tom is 6 and his sister is half his age. How old will she be when Tom is 10?","7","5","8","3","She is 3 years younger than Tom, so she is 7 when he is 10."],["What comes once in a minute, twice in a moment, but never in a thousand years?","The letter M","The letter N","The letter T","The letter O","Minute has one M, moment has two, and a thousand years has none."],["A cowboy rides into town on Friday, stays three days and leaves on Friday. How?","His horse is named Friday","He stayed a whole week","The town had no calendar","He left at midnight","He arrived riding a horse named Friday and rode out on Friday too."],["A girl has 3 brothers. Each brother has 2 sisters. How many children are in the family?","5","6","9","4","There are 3 boys and 2 girls, because the brothers share the same sisters."],["What kind of coat is always wet when you put it on?","A coat of paint","A raincoat","A fur coat","A lab coat","A coat of paint goes on wet and dries afterward."]]},"life":{"easy":[["Which word means the same as enormous?","Huge","Tiny","Fragile","Ancient","Words that mean the same thing, like these two, are called synonyms."],["What is the plural of the word goose?","Geese","Gooses","Geeses","Goosen","A group of geese on the ground is called a gaggle."],["What is 8 times 6?","48","42","54","56","There are 48 US states that touch each other, all except Alaska and Hawaii."],["Whose face is on the one dollar bill?","George Washington","Abraham Lincoln","Thomas Jefferson","Benjamin Franklin","Washington’s home, Mount Vernon, sits beside the Potomac River in Virginia."],["Which holiday celebrates Irish culture with parades and lots of green?","St. Patrick’s Day","Earth Day","Arbor Day","May Day","Chicago is famous for dyeing its river bright green for the holiday."],["Which fast food restaurant has golden arches for a logo?","McDonald’s","Burger King","Wendy’s","Taco Bell","The two golden arches together form a giant letter M."],["How many years are in a decade?","10","5","20","100","Ten decades in a row make one century."],["Which worker looks after books and helps people find them?","Librarian","Pharmacist","Cashier","Tailor","Many libraries use the Dewey Decimal System to sort their books."],["On a keyboard, which long key puts a gap between words?","Space bar","Enter key","Shift key","Tab key","The space bar is the widest key on the keyboard and is usually pressed with a thumb."],["At a nice dinner, where should your napkin go while you eat?","On your lap","Under your plate","On your chair","Inside your glass","When the meal is over, the napkin goes back on the table beside your plate."]],"medium":[["What does the word ancient mean?","Very old","Very large","Very far away","Very quiet","The pyramids of Egypt are ancient, built more than 4,000 years ago."],["Which is the correct spelling of the word that means very pretty?","beautiful","beutiful","beautifull","butiful","The word is built from beauty, with the y changed to an i."],["What is 144 divided by 12?","12","11","14","16","Twelve dozen, or 144 of something, is called a gross."],["Which February holiday has a furry animal checking for its shadow?","Groundhog Day","Arbor Day","Earth Day","Leap Day","The most famous groundhog, Punxsutawney Phil, lives in Pennsylvania."],["Which toy brick company’s name comes from Danish words meaning play well?","LEGO","Playmobil","K’NEX","Lincoln Logs","LEGO began in a carpenter’s workshop in Denmark that made wooden toys."],["How many days are in a leap year?","366","365","364","367","The extra day in a leap year is February 29."],["What do you call a scientist who studies and forecasts the weather?","Meteorologist","Geologist","Astronomer","Botanist","Meteorologists use satellites, radar and weather balloons to make forecasts."],["What does the www at the start of a web address stand for?","World Wide Web","World Web Works","Wide Web Window","Web Wide World","The World Wide Web was invented in 1989 by Tim Berners-Lee."],["What does a thermostat control in a house?","The temperature","The water pressure","The doorbell","The door locks","Turning the thermostat down a little in winter saves energy."]],"hard":[["What do you call a word spelled the same forward and backward?","Palindrome","Synonym","Anagram","Homophone","Racecar, kayak and level are all palindromes."],["Which is the correct spelling of the word that means needed?","necessary","neccessary","necesary","neccesary","A shirt has one collar and two sleeves, just as this word has one c and a double s."],["What is the next prime number after 7?","11","9","13","10","A prime number can only be divided evenly by 1 and itself."],["Which candy is named for the initials of two businessmen, Mars and Murrie?","M&M’s","Skittles","Snickers","Reese’s","M&M’s first went on sale in 1941."],["How many seconds are in one hour?","3,600","360","6,000","1,440","A whole day has 86,400 seconds."],["What do you call a scientist who digs up and studies dinosaur fossils?","Paleontologist","Archaeologist","Geologist","Zoologist","Archaeologists study human history, so they do not dig for dinosaurs."],["What do the letters USB stand for on a computer plug?","Universal Serial Bus","United System Board","Ultra Speed Battery","Universal Signal Box","USB was created in the 1990s so one kind of plug could connect many devices."],["How many cups are in one gallon?","16","8","12","20","A gallon also equals 4 quarts or 8 pints."]]}},"k3":{"movies":{"easy":[["In Twilight, what kind of supernatural being is Edward Cullen?","A vampire","A werewolf","A warlock","A ghost","Edward can read minds, but Bella’s thoughts are hidden from him."],["What position does Harry Potter play on the Gryffindor Quidditch team?","Seeker","Keeper","Chaser","Beater","Harry became the youngest Seeker at Hogwarts in a century."],["Which pirate captain does Johnny Depp play in Pirates of the Caribbean?","Jack Sparrow","Hector Barbossa","Davy Jones","Blackbeard","Sparrow’s beloved ship is the Black Pearl."],["In Home Alone, where is Kevin’s family flying when they leave him behind?","Paris","London","Rome","Dublin","The McCallister family lives in a suburb of Chicago."],["In Star Wars: The Force Awakens, which scavenger from Jakku discovers she has the Force?","Rey","Jyn","Leia","Padmé","Rey is played by English actress Daisy Ridley."],["In The Lord of the Rings, where must Frodo take the One Ring to destroy it?","Mount Doom","Helm’s Deep","Minas Tirith","Isengard","The volcano sits in Mordor, the same place where the Ring was made."],["In the Rocky movies, what sport does Rocky Balboa compete in?","Boxing","Wrestling","Karate","Football","Sylvester Stallone wrote the first Rocky script himself."],["In Stranger Things, what is the dark mirror world hidden beneath Hawkins called?","The Upside Down","The Shadow Realm","The Nether","The Void","The name comes from the kids flipping over their game board to explain it."],["In the Netflix series Wednesday, what is Wednesday’s last name?","Addams","Munster","Sinclair","Spellman","Her family first appeared in magazine cartoons drawn by Charles Addams."],["In The Mandalorian, what four-word phrase do Mandalorians repeat as their creed?","This is the way","So say we all","As it must be","The path is one","The show was the first live-action Star Wars TV series."],["In the American sitcom The Office, what paper company do the characters work for?","Dunder Mifflin","Initech","Pied Piper","Vandelay Industries","Its Scranton branch is run by the World’s Best Boss, according to his mug."],["On Jeopardy!, in what form must contestants phrase their responses?","As a question","As a rhyme","As a full sentence","As a single word","The show flips a normal quiz around by giving the answers as clues."],["On The Voice, what do the coaches’ chairs do when they want a singer on their team?","Turn around","Light up gold","Rise into the air","Slide forward","The first round is called the Blind Auditions because coaches cannot see the singers."]],"medium":[["In Twilight, what rainy small town does Bella move to?","Forks","Port Angeles","La Push","Astoria","Forks is a real town in Washington state."],["What animal shape does Harry Potter’s Patronus take?","A stag","A doe","An otter","A phoenix","Harry’s father, James, could transform into a stag."],["In The Hunger Games, which district is Katniss Everdeen from?","District 12","District 2","District 4","District 7","District 12 is known for coal mining."],["In Mean Girls, on which day of the week do the Plastics wear pink?","Wednesday","Monday","Friday","Tuesday","The film was written by Tina Fey, who also plays teacher Ms. Norbury."],["In Return of the Jedi, on which forest moon do the Ewoks live?","Endor","Hoth","Dagobah","Yavin 4","The forest scenes were filmed among California’s giant redwood trees."],["In The Lord of the Rings, what was Gollum’s name before the Ring changed him?","Sméagol","Déagol","Gríma","Radagast","Actor Andy Serkis performed Gollum using motion capture."],["In the first episode of Stranger Things, what tabletop game are the boys playing?","Dungeons & Dragons","Risk","Warhammer","Magic: The Gathering","The kids name the show’s monsters after creatures from the game."],["In One Piece, what kind of hat is Monkey D. Luffy famous for wearing?","A straw hat","A top hat","A cowboy hat","A bucket hat","The hat was given to Luffy by the pirate Shanks."],["In Wednesday, what is the name of the school for outcasts that Wednesday attends?","Nevermore Academy","Blackwood Academy","Ravenscroft School","Thornfield Academy","Her roommate there is a cheerful werewolf named Enid."],["In Outer Banks, what do John B and his treasure-hunting friends call themselves?","The Pogues","The Kooks","The Drifters","The Gulls","Their wealthy rivals on the island are known as the Kooks."],["On Family Feud, how many people are surveyed for each question?","100","50","500","1,000","Contestants try to guess the most popular answers, not the correct ones."],["On Survivor, what is put out when a player is voted off the island?","Their torch","Their lantern","Their campfire","Their candle","The host tells players that fire represents their life in the game."],["Which character on The Office runs a beet farm with his cousin Mose?","Dwight Schrute","Jim Halpert","Andy Bernard","Kevin Malone","Dwight insists his title is Assistant Regional Manager."]],"hard":[["In Twilight, what job does Bella’s father, Charlie Swan, have?","Police chief","Fishing guide","Football coach","Park ranger","Charlie is played by Billy Burke in all five films."],["What is at the core of Harry Potter’s wand?","A phoenix feather","A dragon heartstring","A unicorn hair","A thestral tail hair","The feather came from Fawkes, Dumbledore’s pet phoenix."],["In Jurassic Park, what insect trapped in amber provides the dinosaur DNA?","A mosquito","A dragonfly","A horsefly","A beetle","John Hammond’s walking cane is topped with a mosquito in amber."],["In School of Rock, what does Jack Black’s character pretend to be to get a job?","A substitute teacher","A music producer","A school principal","A guitar tutor","He secretly turns his class of prep school kids into a rock band."],["In The Phantom Menace, which Jedi Master is training young Obi-Wan Kenobi?","Qui-Gon Jinn","Mace Windu","Count Dooku","Plo Koon","Qui-Gon Jinn is played by Liam Neeson."],["In The Princess and the Frog, which American city is the story set in?","New Orleans","Savannah","Memphis","Charleston","Tiana dreams of opening her own restaurant there."],["In The Lord of the Rings, what is the name of Gandalf’s horse?","Shadowfax","Brego","Asfaloth","Hasufel","Gandalf calls Shadowfax the lord of all horses."],["In The Karate Kid, what famous move wins Daniel the tournament?","The crane kick","The tornado kick","The dragon punch","The cobra strike","Daniel learned karate from Mr. Miyagi through chores like waxing cars."],["In which U.S. state is Hawkins, the town in Stranger Things?","Indiana","Ohio","Illinois","Michigan","Hawkins is a made-up town, and most of the show was filmed in Georgia."],["In Modern Family, what is Phil Dunphy’s job?","Real estate agent","Dentist","Car salesman","Insurance agent","Phil is also a proud amateur magician and former college cheerleader."],["In Cobra Kai, what is the name of the karate dojo run by Daniel LaRusso?","Miyagi-Do","Eagle Fang","Tiger Claw","Dragon Gate","It is named for Daniel’s teacher in The Karate Kid."],["On The Price Is Right, which game has players drop flat chips down a board of pegs?","Plinko","Cliff Hangers","Hole in One","Punch a Bunch","The game joined the show in 1983 and quickly became a fan favorite."],["On The Great British Bake Off, what does judge Paul Hollywood give for an outstanding bake?","A handshake","A golden spoon","A blue ribbon","A star pin","The best baker each week is also named Star Baker."],["In The Mandalorian, what is the title character’s real name?","Din Djarin","Boba Fett","Jango Fett","Paz Vizsla","The name was first spoken on screen at the end of season one."],["In Brooklyn Nine-Nine, what is the name of Captain Holt’s pet corgi?","Cheddar","Biscuit","Waffles","Nugget","Holt and his husband Kevin treat the dog like a member of the family."],["In One Piece, what is the name of the first ship sailed by Luffy’s crew?","The Going Merry","The Thousand Sunny","The Red Force","The Oro Jackson","The ship has a sheep’s head carved on its front."]]},"toons":{"easy":[["In Frozen, which charming prince turns out to be the villain?","Hans","Eric","Naveen","Phillip","Hans comes from the Southern Isles and has twelve older brothers."],["In Coco, which Mexican holiday is Miguel’s family celebrating?","Day of the Dead","Cinco de Mayo","Three Kings Day","Independence Day","Families set out photos of loved ones on an altar called an ofrenda."],["In Naruto, what title does Naruto dream of earning as leader of his village?","Hokage","Shogun","Sensei","Kazekage","The faces of past leaders are carved into a cliff above the village."],["In SpongeBob SquarePants, what is Plankton always scheming to steal?","The Krabby Patty formula","Mr. Krabs’s first dime","SpongeBob’s spatula","Sandy’s rocket ship","Plankton runs a rival restaurant called the Chum Bucket."],["In Avatar: The Last Airbender, which element can Katara bend?","Water","Earth","Fire","Air","Katara grew up in a tribe near the South Pole."],["In Adventure Time, what is the name of Finn’s shape-shifting dog and best friend?","Jake","Gunter","Bruno","Rigby","He can stretch and grow into almost any shape or size."],["In The Loud House, how many sisters does Lincoln Loud have?","10","5","7","12","Lincoln is the middle child and the only boy."],["In The Amazing World of Gumball, what kind of animal is Gumball?","A blue cat","A pink rabbit","A goldfish","A green frog","His brother Darwin is a pet goldfish who grew legs."],["In Demon Slayer, what has Tanjiro’s sister Nezuko been turned into?","A demon","A ghost","A fox","A vampire","She carries a piece of bamboo in her mouth."],["In SpongeBob SquarePants, who is SpongeBob’s starfish best friend?","Patrick","Squidward","Sandy","Larry","Patrick lives under a rock."]],"medium":[["In Mulan, what is the name of the tiny dragon who helps her?","Mushu","Cri-Kee","Khan","Shang","Before joining Mulan, Mushu’s only job was ringing a gong."],["In Inside Out, who is Riley’s long-forgotten imaginary friend?","Bing Bong","Jangles","Forky","Lotso","He is part cat, part elephant and part dolphin, and he cries candy."],["In Gravity Falls, which one-eyed triangle in a top hat is the main villain?","Bill Cipher","Lord Dominator","Black Hat","Aku","He is a dream demon who seals his deals with a handshake of blue fire."],["In My Hero Academia, what are people’s superpowers called?","Quirks","Gifts","Sparks","Marks","The hero Deku was born without one in a world where most people have them."],["In Jujutsu Kaisen, whose cursed fingers does Yuji Itadori swallow?","Sukuna","Gojo","Geto","Mahito","Sukuna is known as the King of Curses."],["In Kung Fu Panda, what is the name of the panda hero?","Po","Shifu","Tai Lung","Oogway","Jack Black voices him."],["In Avatar: The Last Airbender, what kind of animal is Appa?","A flying bison","A flying lemur","A sky whale","A dragon","Aang’s small pet, Momo, is the one that is a winged lemur."],["In The Owl House, which human girl stumbles into the Boiling Isles?","Luz","Amity","Eda","Willow","She becomes the student of Eda the Owl Lady."],["In Attack on Titan, what do the giant Titans do to humans?","Eat them","Enslave them","Ignore them","Trade with them","The manga by Hajime Isayama ran from 2009 to 2021."],["In Disney’s Zootopia, what kind of animal is police officer Judy Hopps?","A rabbit","A fox","A sheep","A cheetah","Judy is the first rabbit officer on Zootopia’s police force."],["Which studio made Spirited Away and My Neighbor Totoro?","Studio Ghibli","Pixar","Toei Animation","DreamWorks","Spirited Away won the Oscar for Best Animated Feature in 2003."]],"hard":[["In Toy Story, what is the name of the space-themed restaurant with the claw machine?","Pizza Planet","Rocket Pizza","Cosmic Slice","Galaxy Pies","The Pizza Planet delivery truck turns up as a hidden joke in many later Pixar films."],["In Dragon Ball Z, what is Goku’s Saiyan birth name?","Kakarot","Raditz","Bardock","Vegeta","The name is a pun on carrot, since Saiyan names come from vegetables."],["In Adventure Time, what is the name of the land where Finn and Jake live?","The Land of Ooo","The Candy Realm","The Lost Valley","The Land of Zed","Its Candy Kingdom is ruled by Princess Bubblegum."],["In Spirited Away, what are Chihiro’s parents turned into?","Pigs","Frogs","Crows","Stone statues","It won the Oscar for Best Animated Feature."],["Which director made Spirited Away, Princess Mononoke and Howl’s Moving Castle?","Hayao Miyazaki","Makoto Shinkai","Satoshi Kon","Mamoru Hosoda","He has come out of retirement several times to make one more film."],["In Fullmetal Alchemist, what did Alphonse lose in the brothers’ failed ritual?","His whole body","His right arm","His memory","His voice","His soul was bound to a suit of armor."],["In One Piece, what does Monkey D. Luffy dream of becoming?","King of the Pirates","The greatest swordsman","Fleet Admiral","Hokage","Luffy’s body stretches like rubber after he ate a Devil Fruit."],["Which Pixar film was the first feature-length movie made entirely with computer animation?","Toy Story","A Bug’s Life","Shrek","Monsters, Inc.","Toy Story came out in November 1995."],["In Avatar: The Last Airbender, who is the banished prince hunting the Avatar?","Zuko","Sokka","Ozai","Jet","Zuko travels with his tea-loving uncle, Iroh."],["What was Walt Disney’s first full-length animated feature, released in 1937?","Snow White and the Seven Dwarfs","Pinocchio","Fantasia","Bambi","Critics called it Disney’s Folly before it became a huge hit."]]},"heroes":{"easy":[["Which Marvel villain collects all six Infinity Stones in Avengers: Infinity War?","Thanos","Ultron","Loki","Hela","Thanos is played by Josh Brolin using motion capture."],["Which Guardians of the Galaxy hero calls himself Star-Lord?","Peter Quill","Drax","Yondu","Scott Lang","Chris Pratt plays Peter Quill in the films."],["Which Marvel hero is a master of the mystic arts played by Benedict Cumberbatch?","Doctor Strange","Doctor Doom","Doctor Fate","Mister Fantastic","Before his accident he was a brilliant surgeon."],["Selina Kyle is the real name of which Batman character?","Catwoman","Batgirl","Harley Quinn","Poison Ivy","Zoë Kravitz played her in The Batman in 2022."],["In the 2021 Marvel film Shang-Chi, what weapons does the hero inherit from his father?","The Ten Rings","The Infinity Stones","The Nine Blades","The Six Swords","Simu Liu plays Shang-Chi."],["Which actor plays Spider-Man in Spider-Man: No Way Home?","Tom Holland","Tom Hardy","Chris Pratt","Timothée Chalamet","The film also brought back Tobey Maguire and Andrew Garfield as Spider-Man."],["What is the name of Tony Stark’s first AI assistant?","J.A.R.V.I.S.","F.R.I.D.A.Y.","HAL 9000","Cortana","Paul Bettany voiced J.A.R.V.I.S. and later played the hero Vision."],["Which Avenger is known as the God of Thunder?","Thor","Loki","Odin","Vision","Chris Hemsworth has played Thor since 2011."],["Which hero is known as the Merc with a Mouth?","Deadpool","Star-Lord","Wolverine","Gambit","Deadpool often turns and talks straight to the audience."],["What is Wonder Woman’s first name?","Diana","Selina","Carol","Natasha","Gal Gadot played Diana in the 2017 film Wonder Woman."]],"medium":[["In Black Panther, what rare metal makes Wakanda so advanced?","Vibranium","Adamantium","Unobtainium","Mithril","Captain America’s shield is made of the same metal."],["Which Batman villain did Heath Ledger play in The Dark Knight?","The Joker","The Riddler","The Penguin","Bane","Ledger won an Academy Award for the role."],["Which actor plays the trickster god in the Disney+ series Loki?","Tom Hiddleston","Chris Hemsworth","Tom Holland","Benedict Cumberbatch","He first played the character in the 2011 movie Thor."],["Which Spider-Man villain is a black alien symbiote that bonds with Eddie Brock?","Venom","Carnage","Mysterio","Vulture","Tom Hardy plays Eddie Brock in the Venom films."],["In Avengers: Infinity War, what does Thanos do to wipe out half of all life?","Snaps his fingers","Claps his hands","Stomps his foot","Closes his eyes","Fans call the moment the Snap. The films call what followed the Blip."],["Which actor plays Batman in the 2022 film The Batman?","Robert Pattinson","Ben Affleck","Christian Bale","Michael Keaton","Pattinson was already famous for playing Edward in Twilight."],["Which Marvel hero is Kamala Khan, a teenager from Jersey City?","Ms. Marvel","Spider-Gwen","America Chavez","Ironheart","Iman Vellani plays Kamala in the Disney+ series."],["What is Black Widow’s real name?","Natasha Romanoff","Wanda Maximoff","Carol Danvers","Peggy Carter","Scarlett Johansson first played her in Iron Man 2 in 2010."],["In the Marvel movies, which old friend of Captain America becomes the Winter Soldier?","Bucky Barnes","Sam Wilson","Clint Barton","Scott Lang","Sebastian Stan plays Bucky Barnes."],["What is the name of Batman’s secret headquarters?","The Batcave","The Fortress of Solitude","The Watchtower","The Hall of Justice","The Batcave sits beneath Wayne Manor."]],"hard":[["In the Wonder Woman movies, what is the name of Diana’s hidden home island?","Themyscira","Genosha","Atlantis","Krakoa","The island is home to the Amazons, a nation of warrior women."],["What is the name of the axe Thor gets in Avengers: Infinity War?","Stormbreaker","Mjolnir","Gungnir","Godslayer","Groot gives up his own arm to make its handle."],["Which Spider-Man villain is a master of illusions played by Jake Gyllenhaal?","Mysterio","Electro","Kraven","Scorpion","He appears in Spider-Man: Far From Home."],["What is Deadpool’s real name?","Wade Wilson","Slade Wilson","Wade Watts","Scott Summers","DC’s Deathstroke is named Slade Wilson, and the similar name is no accident."],["Which X-Men leader is a powerful telepath who uses a wheelchair?","Professor X","Magneto","Cyclops","Beast","Patrick Stewart and James McAvoy have both played him."],["Which company publishes the Batman and Superman comics?","DC","Marvel","Image","Dark Horse","DC stands for Detective Comics, the series where Batman first appeared."],["Who is the Green Goblin when he is not wearing the mask?","Norman Osborn","Otto Octavius","Eddie Brock","Curt Connors","Willem Dafoe played Norman Osborn in the 2002 film Spider-Man."],["What is Superman’s birth name from Krypton?","Kal-El","Jor-El","Zod","Kara","His father, Jor-El, placed baby Kal-El in the rocket to Earth."],["In Avengers: Endgame, who lifts Thor’s hammer besides Thor?","Captain America","Iron Man","Hulk","Black Widow","It paid off a hint from Avengers: Age of Ultron, when he made the hammer budge."],["Who directed The Dark Knight trilogy?","Christopher Nolan","Zack Snyder","Tim Burton","Matt Reeves","Nolan’s trilogy ran from Batman Begins in 2005 to The Dark Knight Rises in 2012."]]},"music":{"easy":[["Which boy band did Harry Styles sing in before going solo?","One Direction","5 Seconds of Summer","The Wanted","Big Time Rush","The band was put together on the TV show The X Factor in 2010."],["Which rapper is also known as Slim Shady?","Eminem","50 Cent","Snoop Dogg","Dr. Dre","His real name is Marshall Mathers, and he came up in the Detroit rap scene."],["The Post Malone and Swae Lee hit Sunflower comes from which Spider-Man movie?","Into the Spider-Verse","Across the Spider-Verse","No Way Home","Far From Home","Miles Morales sings along to it, badly, near the start of the film."],["Which KPop Demon Hunters song hit number one on the Billboard Hot 100?","Golden","Soda Pop","Takedown","Your Idol","It first reached the top spot in August 2025, credited to the fictional group Huntrix."],["Which singer acted on Disney’s Girl Meets World before hits like Espresso?","Sabrina Carpenter","Olivia Rodrigo","Dove Cameron","Zendaya","She played Maya Hart, the best friend of main character Riley."],["Which heavy metal band recorded Enter Sandman and Master of Puppets?","Metallica","Slayer","Megadeth","Pantera","Master of Puppets found a new wave of fans after a big scene in Stranger Things."],["Which artist mixed country and rap on the 2019 smash Old Town Road?","Lil Nas X","Post Malone","Jack Harlow","Lil Baby","A remix with Billy Ray Cyrus helped it stay at number one for 19 weeks."],["Which instrument does pop star Lizzo famously play on stage?","Flute","Violin","Saxophone","Harp","In 2022 she played a crystal one that once belonged to President James Madison."],["Which singer released the 2008 hit Single Ladies (Put a Ring on It)?","Beyoncé","Rihanna","Alicia Keys","Ciara","Its black-and-white dance video became one of the most imitated ever made."],["Which Canadian rapper first found fame acting on the teen show Degrassi?","Drake","The Weeknd","Shawn Mendes","Justin Bieber","He played Jimmy Brooks, a high school basketball star."]],"medium":[["Which member of BLACKPINK teamed up with Bruno Mars on the hit APT.?","Rosé","Lisa","Jennie","Jisoo","The song is named after a popular Korean party game."],["Which Billie Eilish song from the Barbie movie won an Oscar?","What Was I Made For?","Dance the Night","I’m Just Ken","Barbie World","It also won the Grammy for Song of the Year."],["Which rapper released the albums DAMN. and good kid, m.A.A.d city?","Kendrick Lamar","J. Cole","Travis Scott","Tyler, the Creator","DAMN. won the Pulitzer Prize for Music, a first for a rap album."],["Which hard rock band has a guitarist famous for wearing a schoolboy uniform on stage?","AC/DC","Aerosmith","Van Halen","Def Leppard","Guitarist Angus Young has worn the outfit since the 1970s."],["Which band recorded the 2000s anthem Mr. Brightside?","The Killers","The Strokes","Arctic Monkeys","Kings of Leon","The band formed in Las Vegas, Nevada."],["Which Disney Channel movie features the song We’re All in This Together?","High School Musical","Camp Rock","Descendants","Teen Beach Movie","It is set at East High, home of the Wildcats."],["Camila Cabello was a member of which girl group before going solo?","Fifth Harmony","Little Mix","The Pussycat Dolls","Danity Kane","The group was formed on the American version of The X Factor in 2012."],["Which English singer named her albums 19, 21, 25 and 30?","Adele","Dua Lipa","Ellie Goulding","Jessie J","Each number is the age she was while working on the album."],["What is the highest female singing voice called?","Soprano","Alto","Tenor","Baritone","The word comes from the Italian for above."],["Which singer from Barbados had a 2007 smash with Umbrella?","Rihanna","Nicki Minaj","Shakira","Alicia Keys","She was still a teenager when she signed her first record deal."]],"hard":[["Phil Collins won an Oscar for You’ll Be in My Heart, from which Disney movie?","Tarzan","Hercules","Mulan","The Lion King","He recorded the songs in several languages for the film’s foreign versions."],["Which rock band, fronted by Amy Lee, had a 2003 hit with Bring Me to Life?","Evanescence","Paramore","Flyleaf","Within Temptation","The band formed in Little Rock, Arkansas."],["Which hip hop group from Staten Island includes RZA, GZA and Method Man?","Wu-Tang Clan","A Tribe Called Quest","N.W.A","Public Enemy","The group took its name from an old martial arts movie."],["In KPop Demon Hunters, who provides Rumi’s singing voice?","EJAE","Audrey Nuna","Rei Ami","Arden Cho","She also co-wrote the film’s biggest hit song."],["Which heavy metal band has a mascot named Eddie on its album covers?","Iron Maiden","Megadeth","Judas Priest","Motörhead","Singer Bruce Dickinson is a qualified airline pilot who flew the band’s tour plane."],["Which electronic instrument is played by moving your hands in the air without touching it?","Theremin","Synthesizer","Mellotron","Keytar","It is named after its Russian inventor, who created it around 1920."],["Which band released the 2004 rock opera album American Idiot?","Green Day","Blink-182","The Offspring","My Chemical Romance","The album was later turned into a Broadway musical."],["Which K-pop boy band debuted with 13 members, despite what its name suggests?","Seventeen","NCT 127","EXO","Stray Kids","The name adds up 13 members, 3 units and 1 team."],["Kendrick Lamar and SZA’s song All the Stars was made for which Marvel movie?","Black Panther","Black Widow","Captain Marvel","Thor: Ragnarok","Kendrick Lamar curated the whole soundtrack album for the film."],["Which pop star was born Stefani Germanotta?","Lady Gaga","Katy Perry","Lana Del Rey","Halsey","Her stage name was inspired by the Queen song Radio Ga Ga."]]},"vgames":{"easy":[["Which game became famous for dropping players from a flying Battle Bus onto an island?","Fortnite","PUBG","Apex Legends","Warzone","Fortnite first launched as a co-op game about building forts to stop monsters."],["In Minecraft, which tall mob teleports and gets angry if you look at it?","Enderman","Ghast","Blaze","Wither Skeleton","Wearing a carved pumpkin on your head lets you stare at one safely."],["Which colorful Mario Kart course is infamous for sending racers tumbling off its edges?","Rainbow Road","Bowser’s Castle","Moo Moo Meadows","Coconut Mall","Rainbow Road has been around since the first Super Mario Kart in 1992."],["In the main Pokémon games, the three starter Pokémon are usually which types?","Grass, Fire and Water","Fire, Ice and Electric","Water, Ground and Flying","Rock, Bug and Psychic","Each starter type beats one of the others, a bit like rock-paper-scissors."],["In which game do Crewmates fix a spaceship while hunting for an Impostor?","Among Us","Fall Guys","Rocket League","Stardew Valley","Among Us came out in 2018 but only became a giant hit in 2020."],["In which game series do Mario, Link and Pikachu all fight each other?","Super Smash Bros.","Mario Party","Street Fighter","Mortal Kombat","Super Smash Bros. Ultimate has more than 80 fighters."],["In Fortnite, what is the in-game money called?","V-Bucks","Robux","Gems","Credits","V-Bucks buy outfits, dances and each season’s Battle Pass."],["Which soccer video game series was known as FIFA until 2023?","EA Sports FC","Pro Evolution Soccer","Football Manager","Rocket League","EA had made FIFA games every year since 1993."],["Which Nintendo racing series lets you throw shells at other drivers?","Mario Kart","F-Zero","Gran Turismo","Forza","Mario Kart 8 Deluxe is the best-selling game on the Switch."],["Which company makes the Xbox?","Microsoft","Sony","Apple","Google","The first Xbox launched in 2001 with the game Halo."]],"medium":[["Which powerful Pokémon was created in a lab from the DNA of a Mythical Pokémon?","Mewtwo","Porygon","Deoxys","Genesect","In the original games, Mewtwo waits deep inside Cerulean Cave."],["In Minecraft, which material upgrades diamond gear to make it even stronger?","Netherite","Emerald","Obsidian","Amethyst","Netherite gear floats and will not burn up if it falls into lava."],["In Animal Crossing, which character sells you a house and collects your loan?","Tom Nook","Isabelle","Blathers","K.K. Slider","Tom Nook is a tanuki, an animal also known as a raccoon dog."],["In The Legend of Zelda series, what is the name of the kingdom Link protects?","Hyrule","Kanto","Azeroth","Skyrim","The golden Triforce is Hyrule’s most sacred treasure."],["In The Legend of Zelda, what is the name of the legendary blade that seals away evil?","The Master Sword","Excalibur","The Buster Sword","The Keyblade","In many of the games Link pulls it from a stone pedestal."],["Which studio makes Fortnite?","Epic Games","Riot Games","Valve","Activision","Epic also makes the Unreal Engine, used to build many other games."],["In which shooter do players pick agents such as Jett and Sage?","Valorant","Overwatch","Counter-Strike","Paladins","Valorant is made by Riot Games, the studio behind League of Legends."],["In Stardew Valley, what do you inherit from your grandfather?","A farm","A castle","A ship","A bakery","The whole game was made by one person, Eric Barone."],["In Halo, what is the name of the super-soldier hero in green armor?","Master Chief","Commander Shepard","Doomguy","Solid Snake","Master Chief’s real name is John-117."],["Which battle royale game features Legends such as Wraith and Pathfinder?","Apex Legends","Fortnite","Valorant","Overwatch","Apex Legends launched by surprise in February 2019."]],"hard":[["Which Pokémon type was introduced in the games Pokémon X and Y?","Fairy","Dark","Steel","Dragon","Fairy types are completely immune to Dragon-type moves."],["Minecraft’s Swedish creator is known as Notch. What is his real name?","Markus Persson","Jens Bergensten","Gabe Newell","Shigeru Miyamoto","He sold his studio Mojang to Microsoft in 2014."],["In the original Donkey Kong arcade game, what was Mario called?","Jumpman","Hammerman","Barrel Boy","Climber","He is said to have been renamed after Nintendo of America’s landlord, Mario Segale."],["Which Japanese company created Pac-Man?","Namco","Sega","Taito","Capcom","Pac-Man hit arcades in 1980 and became a worldwide craze."],["Tetris was created in 1984 by a programmer living in which country?","Soviet Union","Japan","United States","Finland","Its creator, Alexey Pajitnov, earned no royalties from it for years."],["Which 2017 Zelda game launched alongside the Nintendo Switch?","Breath of the Wild","Tears of the Kingdom","Skyward Sword","Twilight Princess","Its sequel, Tears of the Kingdom, arrived in 2023."],["In gaming, what does RPG stand for?","Role-playing game","Rapid power gain","Real player group","Random puzzle generator","Pokémon, Final Fantasy and Skyrim are all RPGs."],["Which studio created Halo before going on to make Destiny?","Bungie","343 Industries","Infinity Ward","Respawn","Bungie began by making games for Mac computers."],["Which 2016 phone game sent crowds into parks to catch creatures in the real world?","Pokémon Go","Ingress","Minecraft Earth","Clash Royale","It was downloaded more than 500 million times in its first year."],["Which single video game has sold the most copies, at more than 300 million?","Minecraft","Grand Theft Auto V","Wii Sports","Mario Kart 8","Minecraft passed 300 million copies sold in 2023."]]},"games":{"easy":[["In charades, what is the one thing the person acting out a clue cannot do?","Talk","Smile","Stand","Move","Charades began in 1700s France as a kind of riddle game."],["Which chess piece can only move diagonally?","Bishop","Rook","Knight","King","Each player starts with one bishop on light squares and one on dark."],["In blackjack, what total are players trying to reach without going over?","21","17","19","31","An ace can count as either 1 or 11."],["Which game has players pull wooden blocks from a tower and stack them on top?","Jenga","KerPlunk","Operation","Don’t Break the Ice","Jenga comes from a Swahili word meaning to build."],["Which small toy that whirls between your fingers became a huge craze in 2017?","Fidget spinner","Pop It","Tech Deck","Kendama","A fidget spinner whirls on a ball bearing in its center."],["Which board game ends when a player says checkmate?","Chess","Checkers","Risk","Stratego","The word comes from Persian for the king is helpless."],["In Monopoly, which space pays you 200 dollars when you pass it?","Go","Free Parking","Jail","Chance","Free Parking pays nothing under the official rules."],["In which game of world conquest do players roll dice to attack countries?","Risk","Axis & Allies","Diplomacy","Stratego","Fans joke that holding Australia is the key to winning."],["In which card game do you ask another player: Do you have any threes?","Go Fish","Old Maid","Crazy Eights","War","The goal is to collect the most sets of four."],["In Monopoly, how much money do you collect for passing Go?","$200","$100","$500","$50","The most expensive property on the classic board is Boardwalk."]],"medium":[["In chess, what happens to a pawn that reaches the far end of the board?","It gets promoted","It is removed","It turns around","It earns an extra move","Most players pick a queen, but a rook, bishop or knight is allowed too."],["In poker, what is the name of the best possible hand?","Royal flush","Straight flush","Four of a kind","Full house","It is the ace, king, queen, jack and ten, all of the same suit."],["In which party game do you describe a word without saying the forbidden words on the card?","Taboo","Catch Phrase","Scattergories","Balderdash","The other team watches your card and buzzes if you slip up."],["Which board game has players trade wood, brick, sheep, wheat and ore?","Catan","Risk","Carcassonne","Ticket to Ride","It was first released in Germany in 1995 as The Settlers of Catan."],["In Wordle, how many letters are in each secret word?","5","4","6","7","You get six guesses, and a green tile means the right letter in the right spot."],["Which trading card game uses lands, creatures and five colors of mana?","Magic: The Gathering","Yu-Gi-Oh!","Pokémon TCG","Hearthstone","It debuted in 1993 and is considered the first trading card game."],["In Uno, what does a Wild Draw Four card let you choose?","The next color","The next player","A new hand","The winner","The next player also has to draw four cards and lose a turn."],["How many pieces does each player start with in chess?","16","8","12","20","Half of them are pawns."],["Which card game about combustible cats began as a record-setting Kickstarter?","Exploding Kittens","Unstable Unicorns","Sushi Go!","Taco Cat Goat Cheese Pizza","It raised more than 8 million dollars in 2015."],["In Clue, which of these is one of the six weapons?","Candlestick","Crossbow","Hammer","Frying pan","The others are the knife, lead pipe, revolver, rope and wrench."]],"hard":[["Which special pawn capture in chess is known by a French phrase?","En passant","En garde","En prise","En route","It means in passing, and it can only be played on the very next move."],["In Texas Hold’em poker, how many private hole cards is each player dealt?","2","3","4","5","Five shared cards follow, dealt as the flop, the turn and the river."],["In the party game Codenames, what are the two clue-giving team leaders called?","Spymasters","Handlers","Codebreakers","Directors","Each clue is a single word plus the number of cards it points to."],["In English Scrabble, how many points is the letter Q worth?","10","5","8","12","Only one other tile is worth as much: the letter Z."],["Barbie is a nickname. What is the doll’s full first name?","Barbara","Roberta","Bridget","Beatrice","She was named after the daughter of her inventor, Ruth Handler."],["In Scrabble, how many points is a blank tile worth?","0","1","5","10","There are only two blank tiles in the bag."],["In Dungeons & Dragons, how many sides does the die used for most attack rolls have?","20","6","12","10","Rolling a 20 on it is called a natural 20."],["In which word game do players shake a tray of letter cubes and race a timer to find words?","Boggle","Scrabble","Bananagrams","Upwords","The classic version uses 16 letter cubes."],["How many face cards are in a standard deck?","12","16","8","4","There is a jack, queen and king in each of the four suits."],["In Dungeons & Dragons, what is the person who runs the game called?","Dungeon Master","Game Warden","Quest Keeper","Dice Lord","The game was created in Lake Geneva, Wisconsin, and first sold in 1974."]]},"sports":{"easy":[["The Super Bowl trophy is named after which legendary Packers coach?","Vince Lombardi","Curly Lambeau","Mike Holmgren","Dan Devine","His Packers won five NFL titles in seven years during the 1960s."],["In football, what is it called when the quarterback is tackled behind the line?","A sack","A blitz","A fumble","A touchback","Sacks did not become an official NFL statistic until 1982."],["Kobe Bryant spent his entire 20-year NBA career with which team?","Los Angeles Lakers","Golden State Warriors","Boston Celtics","San Antonio Spurs","Kobe wore two numbers, 8 and 24, and the team retired them both."],["In baseball, what is the area where relief pitchers warm up called?","The bullpen","The dugout","The on-deck circle","The batter’s box","A pitcher who comes out of the bullpen to finish a game is called a closer."],["In hockey, what is it called when a team has extra skaters because of an opponent’s penalty?","A power play","A fast break","A full press","A face-off","A goal scored by the team that is short a player is called a shorthanded goal."],["Which Bucks star, nicknamed the Greek Freak, was Finals MVP of their 2021 title?","Giannis Antetokounmpo","Khris Middleton","Jrue Holiday","Brook Lopez","He scored 50 points in the game that clinched the championship."],["Super Bowls are traditionally numbered in which style?","Roman numerals","Greek letters","Binary code","Calendar years","Super Bowl 50 skipped the tradition because a lone letter L looked odd."],["Which soccer rule stops attackers from lurking behind the defense waiting for a pass?","Offside","Handball","Obstruction","Advantage","A player cannot be offside when receiving the ball straight from a throw-in."],["Which American swimmer won eight gold medals at the 2008 Olympics?","Michael Phelps","Mark Spitz","Ryan Lochte","Matt Biondi","One of the eight races was won by just one hundredth of a second."],["In which Wisconsin city do the Badgers play their home games?","Madison","Milwaukee","Green Bay","Eau Claire","The university’s campus sits right on the shore of Lake Mendota."]],"medium":[["Which team won the very first Super Bowl in January 1967?","Green Bay Packers","Kansas City Chiefs","Dallas Cowboys","New York Jets","The final score was 35-10, and the game was played in Los Angeles."],["Which Packers quarterback wore number 4 and won three straight MVP awards in the 1990s?","Brett Favre","Don Majkowski","Lynn Dickey","Randy Wright","He started 297 regular season games in a row, counting his years after Green Bay."],["Which number did Jackie Robinson wear, later retired by every Major League team?","42","21","24","44","Baseball retired the number across the whole league in 1997."],["Which hockey rule stops play when a puck is shot from behind center past the far goal line?","Icing","Boarding","Slashing","Hooking","In the NHL, a team that is killing a penalty is allowed to ice the puck."],["Which House of Pain song gets Badgers football fans bouncing before the fourth quarter?","Jump Around","Thunderstruck","Seven Nation Army","Sweet Caroline","The tradition started in 1998, and all that jumping makes the upper deck shake."],["Which Winter Olympic sport has players sweep the ice in front of a sliding stone?","Curling","Luge","Skeleton","Biathlon","Most Olympic curling stones are made of granite from one tiny Scottish island."],["Which Brazilian soccer legend won three World Cups as a player?","Pele","Ronaldo","Ronaldinho","Neymar","He was only 17 when he won his first World Cup in 1958."],["What is the highest possible score in a game of ten-pin bowling?","300","200","250","500","It takes twelve strikes in a row to get there."],["What do you call a baseball game where a pitcher retires all 27 batters in order?","A perfect game","A clean sweep","A full count","A triple crown","No hits, no walks and no errors means not a single runner reaches base."],["The classic Brewers logo forms the letters M and B into the shape of what?","A baseball glove","A beer barrel","A catcher’s mask","A baseball diamond","The logo was designed by a college art student who won a contest run by the team."]],"hard":[["Which NBA center scored 100 points in a single game in 1962?","Wilt Chamberlain","Bill Russell","Kareem Abdul-Jabbar","George Mikan","The game was played in Hershey, Pennsylvania, and no video of it exists."],["What is the frigid 1967 NFL Championship Game at Lambeau Field known as?","The Ice Bowl","The Snow Bowl","The Freezer Bowl","The Fog Bowl","It was about 13 below zero at kickoff, and the referees’ whistles froze."],["Which Packers quarterback was named MVP of each of the first two Super Bowls?","Bart Starr","Zeke Bratkowski","Tobin Rote","Arnie Herber","He was picked in the 17th round of the draft, 200th overall."],["What is a short kickoff that the kicking team tries to recover itself called?","Onside kick","Pooch punt","Fair catch","Touchback","The ball must travel at least ten yards before the kicking team may grab it."],["In basketball, what is it called when a defender swats a shot that is already on its way down?","Goaltending","Traveling","Charging","Palming","When the defense is called for it, the shot counts as if it went in."],["In baseball, what is it called when a batter gets a single, double, triple and home run in one game?","Hitting for the cycle","Running the table","Clearing the bases","Batting a thousand","The triple is usually the hardest part, since it takes real speed."],["In hockey, what is the painted area right in front of the net called?","The crease","The key","The paint","The pocket","In the NHL, the goalie’s crease is painted light blue."],["The Badgers and Minnesota Gophers have long played football for which trophy?","Paul Bunyan’s Axe","The Old Oaken Bucket","The Little Brown Jug","Floyd of Rosedale","Before the axe, the two teams played for a prize called the Slab of Bacon."],["Which small New York town hosted the 1980 Winter Olympics and the Miracle on Ice?","Lake Placid","Saratoga Springs","Lake George","Cooperstown","The same village also hosted the Winter Olympics back in 1932."],["Which gymnast scored the first perfect 10 in Olympic history in 1976?","Nadia Comaneci","Olga Korbut","Mary Lou Retton","Nellie Kim","She was 14, and the scoreboard showed 1.00 because it had no room for a 10."]]},"animals":{"easy":[["Along with the bonobo, which ape is the closest living relative of humans?","Chimpanzee","Gorilla","Orangutan","Gibbon","Chimpanzees use sticks as tools to fish termites out of their mounds."],["Which brainless sea creature drifts through the ocean trailing stinging tentacles?","Jellyfish","Sea urchin","Squid","Sea cucumber","Jellyfish were drifting through the oceans long before the first dinosaurs."],["Which big rodent, common in Wisconsin, cuts down trees with its teeth to build dams?","Beaver","Muskrat","Porcupine","Woodchuck","A beaver’s front teeth are orange because the enamel contains iron."],["Which Australian marsupial eats almost nothing but eucalyptus leaves?","Koala","Wombat","Wallaby","Tasmanian devil","Koalas are not bears, and they sleep for most of the day."],["What word describes animals that are active mainly at night?","Nocturnal","Diurnal","Aquatic","Migratory","Animals that are most active at dawn and dusk, like deer, are called crepuscular."],["Which black-and-white ocean predator is actually the largest member of the dolphin family?","Orca","Beluga","Narwhal","Humpback whale","Orcas live in family pods, and each pod has its own set of calls."],["What do most scientists believe wiped out the big dinosaurs about 66 million years ago?","An asteroid impact","An ice age","A giant flood","A worldwide drought","The crater from the impact lies buried near Mexico’s Yucatan Peninsula."],["Which snake warns enemies by shaking a noisy tip on its tail?","Rattlesnake","King cobra","Copperhead","Garter snake","A rattlesnake adds a new segment to its rattle each time it sheds its skin."],["Which flightless bird from New Zealand shares its name with a fuzzy green fruit?","Kiwi","Emu","Kakapo","Cassowary","A kiwi has nostrils at the very tip of its long beak."],["In a honeybee hive, which bee has the job of laying the eggs?","The queen","The worker","The drone","The scout","A queen honeybee can lay more than a thousand eggs in a single day."]],"medium":[["Which tiny dog breed is named after a state in Mexico?","Chihuahua","Pomeranian","Havanese","Maltese","Chihuahuas are widely considered the smallest dog breed in the world."],["Which venomous spider is known for the red hourglass shape on its belly?","Black widow","Brown recluse","Wolf spider","Hobo spider","Female black widows are much larger than the males."],["Which slow tree-dwelling mammal can look green because algae grows in its fur?","Sloth","Tree kangaroo","Kinkajou","Howler monkey","Three-toed sloths climb down from the trees only about once a week."],["Which orange-and-black insect migrates thousands of miles to spend winter in Mexico?","Monarch butterfly","Tiger swallowtail","Viceroy butterfly","Luna moth","No single monarch makes the whole round trip; it takes several generations."],["Which tall gray bird with a red forehead fills Wisconsin fields with rattling calls each fall?","Sandhill crane","Great blue heron","Trumpeter swan","Wild turkey","Sandhill cranes dance by bowing, leaping and flapping their wings."],["Which group of living animals do scientists classify as modern dinosaurs?","Birds","Crocodiles","Lizards","Turtles","That makes a chicken a closer relative of T. rex than any lizard is."],["Which Arctic whale grows a long spiral tusk and is nicknamed the unicorn of the sea?","Narwhal","Beluga","Bowhead whale","Sperm whale","A narwhal’s tusk is actually a tooth that grows right through its upper lip."],["What is the largest living reptile on Earth?","Saltwater crocodile","Komodo dragon","Leatherback sea turtle","American alligator","Saltwater crocodiles can swim far out to sea and travel between islands."],["What gives flamingos their pink color?","Their food","Their age","The sun","Their blood","Flamingo chicks start out gray and turn pink from pigments in algae and shrimp."],["What is the largest wild cat in the Americas?","Jaguar","Cougar","Ocelot","Bobcat","Unlike most cats, jaguars love the water and are strong swimmers."]],"hard":[["Fireflies are not flies at all. What kind of insect are they?","Beetles","Moths","Wasps","Mayflies","There are more known species of beetle than of any other kind of insect."],["Which small seabird makes the longest migration of any animal, flying nearly pole to pole each year?","Arctic tern","Atlantic puffin","Common loon","Herring gull","By chasing summer at both ends of the Earth, it sees more daylight than any other animal."],["The closest living relatives of whales and dolphins are which large African animals?","Hippopotamuses","Elephants","Rhinoceroses","Manatees","A hippo cannot really swim; it walks or bounces along the river bottom."],["What is a group of owls called?","Parliament","Congress","Council","Choir","The term fits the old belief that owls are especially wise."],["In real life, the dinosaur Velociraptor was about the size of which animal?","A turkey","A horse","A lion","An ostrich","Real Velociraptors were also covered in feathers."],["A shark’s skeleton is made of which flexible material instead of bone?","Cartilage","Keratin","Chitin","Enamel","Your nose and ears are shaped by the same bendy material."],["Which venomous lizard is native to the deserts of the southwestern United States?","Gila monster","Komodo dragon","Horned lizard","Chuckwalla","A Gila monster stores fat in its thick tail to get through long stretches without food."],["Which snake is the heaviest in the world?","Green anaconda","Reticulated python","King cobra","Boa constrictor","The reticulated python can grow longer, but the anaconda is far bulkier."],["Which Australian animal is famous for producing cube-shaped droppings?","Wombat","Quokka","Platypus","Tasmanian devil","Wombats leave their cubes on rocks and logs to mark their territory."],["What are the silk-spinning organs at the rear of a spider’s body called?","Spinnerets","Mandibles","Pedipalps","Antennae","Spider silk starts out as a liquid and hardens as it is pulled out."]]},"sci":{"easy":[["Which blood cells carry oxygen around your body?","Red blood cells","White blood cells","Platelets","Nerve cells","They get their color from hemoglobin, a protein rich in iron."],["A typhoon is the same kind of storm as which of these?","A hurricane","A tornado","A blizzard","A monsoon","The name just depends on the ocean, and typhoons form in the northwest Pacific."],["What green pigment gives leaves their color?","Chlorophyll","Melanin","Carotene","Hemoglobin","In fall it breaks down, letting the yellow and orange pigments show through."],["What do we call the steady river-like flows of water through the ocean?","Currents","Tides","Swells","Breakers","In 1992 a spilled cargo of rubber ducks helped scientists track ocean currents."],["Which inventor is famous for the phonograph and a long-lasting light bulb?","Thomas Edison","Alexander Graham Bell","Benjamin Franklin","Guglielmo Marconi","Edison held more than 1,000 US patents."],["Lemon juice and vinegar taste sour because they are what?","Acids","Bases","Salts","Sugars","Your stomach makes an acid even stronger than lemon juice to help digest food."],["Which famous scale was created in 1935 to measure the strength of earthquakes?","The Richter scale","The Kelvin scale","The Beaufort scale","The Celsius scale","Each whole number up on the scale means about ten times more ground shaking."],["What do we call the energy an object has because it is moving?","Kinetic energy","Potential energy","Chemical energy","Nuclear energy","Double an object’s speed and its kinetic energy becomes four times greater."],["Which scientist is famous for the equation E = mc squared?","Albert Einstein","Isaac Newton","Niels Bohr","Max Planck","His 1921 Nobel Prize was for explaining the photoelectric effect, not relativity."]],"medium":[["The smallest bone in the human body is found in which body part?","The ear","The nose","The wrist","The pinky toe","It is called the stapes, or stirrup, and it is only about 3 millimeters long."],["What gas makes up about 78 percent of the air we breathe?","Nitrogen","Oxygen","Hydrogen","Argon","Oxygen makes up only about 21 percent of the air."],["In a computer, what does CPU stand for?","Central Processing Unit","Computer Power Unit","Central Program Utility","Core Processing Unit","The CPU is often called the brain of the computer."],["What nutrient does your skin make when sunlight hits it?","Vitamin D","Vitamin A","Vitamin E","Vitamin B12","Vitamin D helps your body absorb calcium for strong bones."],["Which scientist won Nobel Prizes in both physics and chemistry?","Marie Curie","Rosalind Franklin","Lise Meitner","Dorothy Hodgkin","She discovered two elements and named one, polonium, after her homeland Poland."],["What is the chemical name for ordinary table salt?","Sodium chloride","Calcium carbonate","Potassium nitrate","Magnesium sulfate","It is built from sodium, a soft metal, and chlorine, which on its own is a gas."],["What type of rock forms when magma or lava cools and hardens?","Igneous","Sedimentary","Metamorphic","Organic","The name comes from the Latin word for fire."],["Which tiny particle carries a negative charge and flows through wires as electricity?","Electron","Proton","Neutron","Photon","Electrons are about 1,800 times lighter than protons."],["Which inventor is famous for a coil that throws artificial lightning bolts?","Nikola Tesla","Michael Faraday","Alessandro Volta","James Joule","The unit of magnetic field strength, the tesla, is named in his honor."]],"hard":[["Which part of the brain controls balance and coordination?","Cerebellum","Cerebrum","Brain stem","Hippocampus","Its name is Latin for little brain, and it sits at the back of your head."],["In which layer of the atmosphere does almost all our weather happen?","Troposphere","Stratosphere","Mesosphere","Thermosphere","It is the lowest layer and holds most of the air in the atmosphere."],["What are the tiny pores on leaves that let gases in and out called?","Stomata","Phloem","Chloroplasts","Petioles","The word comes from Greek for mouths, and each pore can open and close."],["What effect, caused by Earth’s spin, makes storms and ocean currents curve?","Coriolis effect","Doppler effect","Greenhouse effect","Butterfly effect","It is why hurricanes spin opposite ways north and south of the equator."],["Which British scientist invented the World Wide Web in 1989?","Tim Berners-Lee","Alan Turing","Charles Babbage","Clive Sinclair","He never patented it, so anyone could build on the web for free."],["On the pH scale, what number is perfectly neutral, like pure water?","7","0","10","14","Numbers below it are acids, and numbers above it are bases."],["What is the point on Earth’s surface directly above the start of an earthquake?","Epicenter","Hypocenter","Aftershock","Fault line","The underground spot where the rock actually breaks is called the focus."],["What is the unit of electrical resistance?","Ohm","Volt","Ampere","Joule","It is named for Georg Ohm, a German teacher who studied circuits in the 1820s."],["Which Scottish scientist discovered penicillin in 1928?","Alexander Fleming","Louis Pasteur","Joseph Lister","Robert Koch","He noticed mold killing bacteria on a dish he had left out before a vacation."]]},"space":{"easy":[["Which planet is the largest in our solar system?","Jupiter","Saturn","Neptune","Uranus","Jupiter spins so fast that its day lasts only about 10 hours."],["Which is the second-largest planet in our solar system?","Saturn","Neptune","Uranus","Earth","Saturn is so light for its size that it would float in a big enough ocean."],["How many planets in our solar system have rings?","4","1","2","8","Jupiter, Saturn, Uranus and Neptune all have rings. Saturn’s are the brightest."],["From which state do NASA’s astronauts usually blast off?","Florida","Texas","California","Alabama","Rockets launch from Kennedy Space Center on Cape Canaveral."],["What do we call planets that orbit stars other than the Sun?","Exoplanets","Asteroids","Protoplanets","Nebulae","Astronomers have confirmed more than 5,000 of them."],["What do we call a huge group of stars held together by gravity, such as the Milky Way?","A galaxy","A solar system","A nebula","A constellation","The Milky Way holds at least 100 billion stars."],["What is the closest star to Earth?","The Sun","Proxima Centauri","Sirius","Polaris","After the Sun, the nearest is Proxima Centauri, about 4.2 light-years away."],["Which planet has the tallest volcano in the solar system, Olympus Mons?","Mars","Venus","Earth","Mercury","Olympus Mons is about two and a half times as tall as Mount Everest."],["Which company, founded by Elon Musk, lands and reuses its rocket boosters?","SpaceX","Blue Origin","Boeing","Virgin Galactic","SpaceX first landed a Falcon 9 booster in December 2015."],["What does a light-year measure?","Distance","Time","Brightness","Speed","One light-year is nearly 6 trillion miles."]],"medium":[["What do we call the huge explosion that ends a massive star’s life?","Supernova","Nebula","Quasar","Pulsar","A supernova can briefly outshine its entire galaxy."],["What do we call a giant cloud of gas and dust where stars are born?","A nebula","A quasar","A pulsar","A corona","The Orion Nebula can be seen without a telescope on a dark night."],["Europa, a moon thought to hide an ocean under its ice, circles which planet?","Jupiter","Saturn","Neptune","Mars","Galileo discovered Europa and three other moons in 1610."],["Which constellation is known as the Hunter and has a famous belt of three stars?","Orion","Leo","Scorpius","Cassiopeia","Its bright red shoulder star is named Betelgeuse."],["About how long does the International Space Station take to circle Earth once?","90 minutes","24 hours","1 week","10 minutes","Its crew sees about 16 sunrises and sunsets every day."],["Which moon of Jupiter is the largest moon in the solar system?","Ganymede","Titan","Europa","Io","Ganymede is bigger than the planet Mercury."],["Which rover landed on Mars in February 2021 carrying a small helicopter?","Perseverance","Curiosity","Opportunity","Spirit","The helicopter, Ingenuity, made the first powered flight on another planet."],["Which NASA telescope, launched in 2021, sees the universe in infrared light?","James Webb Space Telescope","Hubble Space Telescope","Kepler Space Telescope","Spitzer Space Telescope","Its gold-coated mirror is about 21 feet across."],["Which large neighboring galaxy is expected to collide with the Milky Way in billions of years?","Andromeda","Triangulum","Sombrero","Whirlpool","Andromeda is about 2.5 million light-years away."],["What are Saturn’s rings mostly made of?","Ice and rock","Clouds of gas","Molten lava","Solid metal","The pieces range from tiny grains to chunks as big as houses."]],"hard":[["What is the boundary around a black hole called, beyond which nothing can escape?","Event horizon","Singularity","Corona","Heliopause","Not even light can get back out, which is why black holes look black."],["What is the Sun’s outer atmosphere, seen glowing during a total eclipse, called?","The corona","The crust","The mantle","The halo","Strangely, it is far hotter than the surface of the Sun."],["What do we call a spinning neutron star that sweeps beams of radio waves past Earth?","A pulsar","A quasar","A red giant","A brown dwarf","The first one found was jokingly labeled LGM, for little green men."],["Which planet has moons named after characters from Shakespeare?","Uranus","Neptune","Saturn","Jupiter","They include Titania, Oberon, Miranda and Puck."],["Which theory says the universe began from a single hot, dense point?","The Big Bang","The Steady State","The Big Crunch","String theory","The name was coined by an astronomer who did not believe the idea."],["What is the name of the larger of the two moons of Mars?","Phobos","Deimos","Titan","Callisto","The names of the two moons, Phobos and Deimos, mean fear and dread."],["Which spacecraft carried the first people around the Moon, in December 1968?","Apollo 8","Apollo 11","Gemini 7","Apollo 13","Its crew took the famous Earthrise photo."],["What kind of star will the Sun become at the very end of its life?","A white dwarf","A black hole","A neutron star","A supernova","The Sun is too small to explode as a supernova."],["Which planet has the fastest winds in the solar system?","Neptune","Jupiter","Saturn","Venus","Winds on Neptune can top 1,200 miles per hour."],["About how old is the universe?","13.8 billion years","4.5 billion years","100 million years","1 trillion years","Earth and the Sun are much younger, about 4.5 billion years old."]]},"world":{"easy":[["Which capital city is home to the famously busy Shibuya Crossing?","Tokyo","Beijing","Manila","Taipei","When the lights change, crowds cross Shibuya in every direction at once, even diagonally."],["Loch Ness, home of a legendary monster, is in which country?","Scotland","Ireland","Wales","Iceland","Loch Ness holds more water than all the lakes of England and Wales combined."],["Disney’s Encanto is set in which South American country?","Colombia","Brazil","Argentina","Chile","Colombia is named after the explorer Christopher Columbus."],["Which European capital is home to the Louvre museum and the Mona Lisa?","Paris","Rome","Madrid","Vienna","The Louvre was a royal palace before it became a museum."],["What is the common name for the glowing sky show called the aurora borealis?","Northern lights","Southern lights","Shooting stars","Harvest moon","On rare nights, the northern lights can be seen from Wisconsin."],["Which famous river flows north through Egypt to the Mediterranean Sea?","The Nile","The Tigris","The Congo","The Niger","Nearly everyone in Egypt lives close to the Nile or its delta, because the rest is mostly desert."],["Which Italian city is built on islands, with canals instead of streets?","Venice","Florence","Naples","Milan","Venice is built on more than 100 small islands joined by bridges."],["What is the capital of Ireland?","Dublin","Belfast","Cork","Edinburgh","The Guinness brewery has been there since 1759."],["Which mountain range contains Mount Everest?","The Himalayas","The Andes","The Alps","The Rockies","The name means home of snow in Sanskrit."],["Which country is home to Bollywood, one of the world’s biggest movie industries?","India","China","Brazil","Egypt","The name blends Bombay and Hollywood."]],"medium":[["What is the capital of Canada?","Ottawa","Toronto","Montreal","Vancouver","In cold winters, Ottawa’s Rideau Canal becomes a skating rink nearly five miles long."],["The phrase hakuna matata comes from which real African language?","Swahili","Zulu","Yoruba","Amharic","The Lion King names Simba and Rafiki are Swahili words for lion and friend."],["Machu Picchu was built high in the Andes by which empire?","The Inca","The Aztec","The Maya","The Olmec","Machu Picchu was almost unknown to the outside world until 1911."],["Which canal lets ships cut between the Atlantic and Pacific oceans?","Panama Canal","Suez Canal","Erie Canal","Grand Canal","A ship sailing from New York to San Francisco saves roughly 8,000 miles by using the canal."],["What is the capital of South Korea, the home base of K-pop?","Seoul","Busan","Incheon","Osaka","Seoul hosted the Summer Olympics in 1988."],["Which wonder of the ancient world is the only one still standing?","Great Pyramid of Giza","Hanging Gardens of Babylon","Colossus of Rhodes","Lighthouse of Alexandria","It was the tallest structure on Earth for almost 4,000 years."],["The giant cliffs El Capitan and Half Dome are in which national park?","Yosemite","Zion","Grand Teton","Yellowstone","Climber Alex Honnold scaled El Capitan with no ropes in 2017."],["What money is used in France, Germany, Italy and Spain?","The euro","The pound","The franc","The mark","The coins and bills first appeared in 2002."],["Which river flows through London?","The Thames","The Seine","The Danube","The Rhine","More than 30 bridges cross it within the city."],["The island of Bali belongs to which country?","Indonesia","Thailand","Philippines","Malaysia","The country is made up of more than 17,000 islands."]],"hard":[["What is the capital of Australia?","Canberra","Sydney","Melbourne","Perth","Canberra was built from scratch because Sydney and Melbourne both wanted to be capital."],["Which country has the only national flag that is not a rectangle or square?","Nepal","Bhutan","Switzerland","Bangladesh","Nepal’s flag is two stacked triangles showing a moon and a sun."],["Which South American country is named after the equator?","Ecuador","Bolivia","Uruguay","Paraguay","The Galapagos Islands, famous for giant tortoises, belong to Ecuador."],["The Gobi Desert stretches across northern China and which other country?","Mongolia","Kazakhstan","Pakistan","Uzbekistan","The Gobi is a cold desert where winter can bring frost and even snow to the dunes."],["Mount Kilimanjaro, Africa’s highest peak, rises in which country?","Tanzania","Kenya","Uganda","Ethiopia","Kilimanjaro is a sleeping volcano with snow on top, even though it is near the equator."],["The greeting ni hao means hello in which language?","Mandarin","Japanese","Korean","Thai","Word for word, ni hao means you good."],["Which ancient Maya city in Mexico is famous for the stepped pyramid El Castillo?","Chichen Itza","Machu Picchu","Tikal","Teotihuacan","At each equinox, shadows on El Castillo’s steps look like a snake sliding down."],["What is the capital of Brazil?","Brasília","Rio de Janeiro","São Paulo","Salvador","The city was built from scratch and opened in 1960."],["Which country has the most time zones, thanks to its overseas territories?","France","Russia","United States","China","China, despite its size, officially uses just one."],["Which tiny country on the Mediterranean is ruled by a prince and famous for its Grand Prix?","Monaco","Andorra","San Marino","Malta","It is smaller than New York’s Central Park."]]},"usa":{"easy":[["Which state’s flag has a single star, earning it the nickname the Lone Star State?","Texas","Oklahoma","New Mexico","Tennessee","Texas was its own independent country from 1836 to 1845."],["Which state is known as the Land of 10,000 Lakes?","Minnesota","Michigan","Wisconsin","Florida","Minnesota actually has more than 11,000 lakes."],["The Grand Canyon, a mile deep in places, is in which state?","Arizona","Utah","Nevada","Colorado","It can be snowing on the canyon’s rim while it is warm and sunny at the bottom."],["Which Nevada city is famous for its casinos and the Strip?","Las Vegas","Reno","Carson City","Atlantic City","Its name is Spanish for the meadows."],["Which monument in the nation’s capital is a tall white obelisk?","The Washington Monument","The Lincoln Memorial","The Capitol","The Jefferson Memorial","At 555 feet, it was the tallest structure in the world when it opened."],["Which of the Great Lakes lies farthest east?","Lake Ontario","Lake Erie","Lake Huron","Lake Superior","Water from the other four lakes pours into it over Niagara Falls."],["Which city is home to the Space Needle?","Seattle","Portland","Denver","San Diego","It was built for the 1962 World’s Fair."],["Which state is known as the Sunshine State?","Florida","California","Arizona","Hawaii","Florida is also home to Walt Disney World and the Kennedy Space Center."],["Which city is home to the Golden Gate Bridge?","San Francisco","Los Angeles","Seattle","San Diego","The bridge’s famous color is called International Orange."],["Which Wisconsin city is home to Lambeau Field?","Green Bay","Milwaukee","Madison","Oshkosh","Lambeau Field opened in 1957. No NFL team has stayed in one stadium longer."]],"medium":[["The capital of Illinois shares its name with the Simpsons’ hometown. What is it?","Springfield","Shelbyville","Peoria","Rockford","Abraham Lincoln lived in Springfield for 24 years before becoming president."],["Which is the only U.S. state that borders exactly one other state?","Maine","Florida","Delaware","Vermont","Maine’s only neighbor state is New Hampshire."],["In the Percy Jackson books, Mount Olympus floats above which New York skyscraper?","Empire State Building","Chrysler Building","Rockefeller Center","Flatiron Building","The real building has 102 floors, so the books add a secret 600th."],["What one-word motto appears on the Wisconsin state flag?","Forward","Onward","Liberty","Progress","The motto was adopted in 1851."],["What do many people in Wisconsin call a drinking fountain?","A bubbler","A spouter","A gusher","A sipper","The word is tied to the Kohler company of Wisconsin."],["Which river forms much of the border between Texas and Mexico?","The Rio Grande","The Colorado River","The Red River","The Pecos River","Its name is Spanish for big river."],["Which is the only state named after a president?","Washington","Georgia","Virginia","Maryland","It became the 42nd state in 1889."],["Which Wisconsin peninsula, known for cherries and lighthouses, sticks out into Lake Michigan?","Door County","Apostle Islands","Wisconsin Dells","Lake Geneva","The strait at its tip is called Death’s Door for its many shipwrecks."],["Which is the only Great Lake that lies entirely inside the United States?","Lake Michigan","Lake Superior","Lake Erie","Lake Huron","The other four are shared with Canada."],["What is the capital of California?","Sacramento","Los Angeles","San Francisco","San Diego","Sacramento boomed during the Gold Rush that began in 1848."]],"hard":[["Which narrow strip of sea separates Alaska from Russia?","Bering Strait","Strait of Magellan","Cook Strait","Drake Passage","At its narrowest, the strait is only about 50 miles wide."],["What is the capital of Iowa?","Des Moines","Cedar Rapids","Davenport","Iowa City","The Iowa State Fair in Des Moines is famous for a life-size cow carved from butter."],["Which islands off Wisconsin’s northern tip are known for Lake Superior sea caves?","Apostle Islands","Thousand Islands","Channel Islands","Manitou Islands","There are 22 Apostle Islands, even though the name suggests 12."],["What is the capital of New York State?","Albany","New York City","Buffalo","Syracuse","Albany has been the capital since 1797."],["Which Wisconsin-born painter is famous for giant flowers and desert skulls?","Georgia O’Keeffe","Grant Wood","Mary Cassatt","Frida Kahlo","She was born on a farm near Sun Prairie in 1887."],["Which state has the most national parks?","California","Alaska","Utah","Colorado","California has nine, one more than Alaska."],["What is the largest lake that lies entirely inside Wisconsin?","Lake Winnebago","Lake Geneva","Lake Mendota","Green Lake","It is famous for sturgeon spearing each winter."],["Which Wisconsin city hosts EAA AirVenture, one of the world’s biggest air shows?","Oshkosh","Appleton","La Crosse","Eau Claire","For one week each summer its airport is the busiest in the world."],["The Four Corners is where Arizona, New Mexico, Colorado and which other state meet?","Utah","Nevada","Texas","Wyoming","It is the only spot in the country where four states touch."],["Which mainland state capital can be reached only by boat or plane?","Juneau","Anchorage","Olympia","Helena","No roads connect Juneau, Alaska, to the rest of North America."]]},"history":{"easy":[["Which president challenged America to land a man on the Moon before the 1960s ended?","John F. Kennedy","Dwight D. Eisenhower","Lyndon B. Johnson","Richard Nixon","His We choose to go to the Moon speech was given at Rice University in 1962."],["Which Renaissance artist painted the Mona Lisa and sketched flying machines?","Leonardo da Vinci","Michelangelo","Raphael","Rembrandt","Leonardo wrote many of his notes backward in mirror writing."],["Which English playwright created Hamlet, Macbeth, and Romeo and Juliet?","William Shakespeare","Geoffrey Chaucer","Christopher Marlowe","Oscar Wilde","His acting company performed at the Globe Theatre in London."],["Which famous queen of Egypt was allied with both Julius Caesar and Mark Antony?","Cleopatra","Nefertiti","Hatshepsut","Nefertari","She lived closer in time to the Moon landing than to the building of the Great Pyramid."],["Which Shoshone guide traveled with Lewis and Clark while carrying her baby?","Sacagawea","Pocahontas","Squanto","Sitting Bull","She was still a teenager when the expedition set out."],["In 1773, colonists dumped 342 chests of tea into a harbor in what famous protest?","The Boston Tea Party","The Whiskey Rebellion","The Stamp Act Congress","Shays’ Rebellion","The protest was against a tax on tea passed without the colonists’ say."],["Wisconsin’s nickname comes from 1800s lead miners who dug into hillsides. What is it?","The Badger State","The Beaver State","The Wolverine State","The Gopher State","Some miners spent the winter in their hillside dugouts, the way badgers do."],["Which country launched Sputnik, the first artificial satellite, in 1957?","The Soviet Union","The United States","China","West Germany","Sputnik was about the size of a beach ball and beeped as it orbited."],["Which inventor ran a famous lab in Menlo Park, New Jersey, and held 1,093 U.S. patents?","Thomas Edison","Nikola Tesla","Henry Ford","George Westinghouse","His phonograph was the first machine to record sound and play it back."],["Who gave the famous I Have a Dream speech in Washington in 1963?","Martin Luther King Jr.","Malcolm X","Frederick Douglass","Thurgood Marshall","He was 35 when he received the Nobel Peace Prize in 1964."]],"medium":[["Which English king famously had six wives?","Henry VIII","Henry V","Richard III","George III","He became king when he was just 17 years old."],["Tim Berners-Lee invented what in 1989 that lets you browse pages online?","The World Wide Web","Email","Wi-Fi","Bluetooth","The very first website was a page explaining what the World Wide Web was."],["Which president was elected four times, in 1932, 1936, 1940 and 1944?","Franklin D. Roosevelt","Woodrow Wilson","Harry S. Truman","Herbert Hoover","His radio talks to the nation were known as fireside chats."],["Which Dutch artist painted The Starry Night in 1889?","Vincent van Gogh","Claude Monet","Rembrandt","Johannes Vermeer","Van Gogh made more than 2,000 artworks in about ten years."],["What famous temple to the goddess Athena still stands on the Acropolis in Athens?","The Parthenon","The Pantheon","The Colosseum","The Temple of Artemis","It was completed more than 2,400 years ago."],["In what year did Wisconsin become a state?","1848","1787","1861","1901","Wisconsin was the 30th state to join the Union."],["Who became the first American woman in space in 1983?","Sally Ride","Mae Jemison","Eileen Collins","Shannon Lucid","She flew aboard the space shuttle Challenger."],["Which merchant from Venice became famous for a book about his travels to China in the 1200s?","Marco Polo","Christopher Columbus","Hernan Cortes","John Cabot","He was away from home for about 24 years."],["Which Boston silversmith made a famous midnight ride in April 1775?","Paul Revere","Samuel Adams","Nathan Hale","Ethan Allen","William Dawes and Samuel Prescott also rode out that night."],["What affordable car did Henry Ford start selling in 1908?","The Model T","The Mustang","The Thunderbird","The Beetle","Ford’s moving assembly line cut the time to build one from 12 hours to about 90 minutes."]],"hard":[["What germ-fighting medicine did Alexander Fleming discover by accident in 1928?","Penicillin","Insulin","Aspirin","Morphine","He noticed mold killing bacteria in a dish left out during his vacation."],["Wisconsin senator Gaylord Nelson founded which yearly April event in 1970?","Earth Day","Arbor Day","Flag Day","April Fools’ Day","About 20 million Americans took part in the first one."],["Which president was a five-star general before he won the 1952 election?","Dwight D. Eisenhower","Harry S. Truman","Herbert Hoover","Lyndon B. Johnson","He signed the law that created the Interstate Highway System."],["Who painted the ceiling of the Sistine Chapel between 1508 and 1512?","Michelangelo","Raphael","Donatello","Botticelli","He thought of himself mainly as a sculptor, not a painter."],["Which Greek philosopher was the tutor of Alexander the Great?","Aristotle","Socrates","Plato","Pythagoras","Aristotle had himself been a student of Plato."],["Which Portuguese explorer was the first European to sail around Africa to India?","Vasco da Gama","Bartolomeu Dias","Ferdinand Magellan","Pedro Cabral","His ships reached India in 1498."],["Who was the first American to orbit the Earth, in 1962?","John Glenn","Alan Shepard","Gus Grissom","Scott Carpenter","At age 77, Glenn went back to space aboard the shuttle Discovery."],["Which 1783 treaty officially ended the American Revolution?","The Treaty of Paris","The Treaty of Ghent","The Treaty of Versailles","The Treaty of Vienna","Benjamin Franklin, John Adams and John Jay signed it for the United States."],["Who made the first solo nonstop flight across the Atlantic in 1927?","Charles Lindbergh","Amelia Earhart","Howard Hughes","Wiley Post","His plane was the Spirit of St. Louis, and the trip took over 33 hours."],["Which queen ruled Britain from 1837 to 1901?","Queen Victoria","Queen Elizabeth I","Queen Anne","Queen Mary II","She took the throne when she was just 18 years old."]]},"food":{"easy":[["Which chicken chain is known for waffle fries and ads starring cows who cannot spell?","Chick-fil-A","Popeyes","KFC","Raising Cane’s","Its founder opened his first restaurant, the Dwarf Grill, in Georgia in 1946."],["Which fast food chain sells the Whopper?","Burger King","Jack in the Box","Carl’s Jr.","White Castle","The Whopper has been on the menu since 1957."],["Which kitchen tool with wire loops is used to beat eggs or whip cream?","Whisk","Ladle","Tongs","Spatula","Beating adds air, which is how liquid cream turns fluffy."],["Which Japanese food pairs vinegared rice with fish, vegetables or seaweed?","Sushi","Tempura","Udon","Teriyaki","The word refers to the seasoned rice, not the fish."],["Which candy bar is a pair of cookie sticks topped with caramel and coated in chocolate?","Twix","Kit Kat","Milky Way","Butterfinger","Twix was first sold in Britain in 1967."],["Which soda brand is known for holiday ads starring polar bears?","Coca-Cola","Pepsi","Mountain Dew","7UP","It was first served in 1886 at a pharmacy soda fountain in Atlanta."],["Which breakfast dish is bread soaked in egg and milk, then fried?","French toast","Crepes","Hash browns","English muffin","In France it is called pain perdu, which means lost bread."],["What cheesy nickname do Wisconsin sports fans wear with pride?","Cheeseheads","Curd Herd","Dairy Kings","Brat Pack","The foam cheese wedge hat was first made in Milwaukee in 1987."],["Which chain, known for ButterBurgers and frozen custard, began in Sauk City, Wisconsin?","Culver’s","A&W","Dairy Queen","Steak ’n Shake","The first one opened in 1984 in a former root beer stand."],["Sriracha is a popular type of what?","Hot sauce","Noodle soup","Bubble tea","Rice cracker","It is named after Si Racha, a seaside town in Thailand."]],"medium":[["Which Italian phrase describes pasta cooked so it is still slightly firm?","Al dente","Al fresco","Al forno","A la carte","Al dente means to the tooth."],["The chewy pearls in bubble tea are made from what?","Tapioca","Gelatin","Rice flour","Seaweed","Tapioca comes from the root of the cassava plant."],["Which bowl-shaped kitchen tool full of holes is used to drain pasta?","Colander","Grater","Ladle","Funnel","Its name comes from a Latin word meaning to strain."],["Which herb gives classic pesto its bright green color?","Basil","Parsley","Oregano","Mint","Pesto comes from Genoa, Italy, and its name means pounded."],["Kimchi, a spicy fermented cabbage dish, comes from which country?","Korea","China","Thailand","Japan","Families there traditionally gather each fall to make a big batch together."],["Which scale measures the heat of chili peppers?","Scoville scale","Richter scale","Kelvin scale","Beaufort scale","A jalapeno scores in the thousands, while the hottest peppers top one million."],["Which gas puts the fizz in soda?","Carbon dioxide","Oxygen","Nitrogen","Helium","Yeast makes the same gas, which is what puts the holes in bread."],["Which leafy green, often baked into crispy chips, is a close relative of cabbage and broccoli?","Kale","Spinach","Romaine","Swiss chard","Cabbage, broccoli and Brussels sprouts were all bred from the same wild plant."],["Mr. Peanut, with his top hat and monocle, is the mascot of which snack brand?","Planters","Skippy","Fisher","Blue Diamond","Mr. Peanut began as a schoolboy’s drawing for a 1916 contest."],["Which sports drink was created in 1965 for the University of Florida football team?","Gatorade","Powerade","Propel","Vitaminwater","It was named after the school’s teams, the Gators."]],"hard":[["Marzipan is a sweet paste made mostly from sugar and which nut?","Almond","Hazelnut","Pistachio","Cashew","Marzipan is often shaped and painted to look like tiny fruits."],["Which Japanese word names the savory fifth basic taste?","Umami","Miso","Dashi","Teriyaki","The other four basic tastes are sweet, sour, salty and bitter."],["Which French kitchen phrase means having every ingredient prepped and ready before cooking?","Mise en place","Bon appetit","Prix fixe","Table d’hote","The phrase translates to putting in place."],["Which famously stinky cheese is a longtime specialty of Monroe, Wisconsin?","Limburger","Brie","Gouda","Provolone","It is traditionally eaten on rye bread with raw onion and mustard."],["Tahini is a paste made from which seeds?","Sesame seeds","Sunflower seeds","Pumpkin seeds","Poppy seeds","Tahini is one of the main ingredients in hummus."],["Which pricey red-gold spice is hand-picked from crocus flowers?","Saffron","Turmeric","Paprika","Cardamom","Each flower has only three of the tiny threads."],["Which soft drink was created by a pharmacist in Waco, Texas, in the 1880s?","Dr Pepper","Pepsi","RC Cola","7UP","It was first served in 1885, a year before Coca-Cola."],["Which thin pasta has a name that means little worms in Italian?","Vermicelli","Linguine","Orecchiette","Capellini","Linguine means little tongues and orecchiette means little ears."],["Which Indian flatbread is traditionally baked on the wall of a clay tandoor oven?","Naan","Pita","Focaccia","Tortilla","A tandoor can get far hotter than a home oven, so the bread bakes in minutes."],["Which candy bar was named after a favorite horse of the Mars family?","Snickers","Milky Way","Baby Ruth","Butterfinger","Snickers first went on sale in 1930."]]},"riddles":{"easy":[["I have keys but no locks, space but no room, and you can enter but not go outside. What am I?","A keyboard","A piano","A house","A spaceship","A keyboard has keys, a space bar and an enter key."],["What word contains 26 letters but only three syllables?","Alphabet","Dictionary","Encyclopedia","Vocabulary","The alphabet holds all 26 letters, and the word has three syllables."],["What can fill a whole room without taking up any space?","Light","Air","Water","Smoke","Light brightens every corner of a room without crowding anything out."],["What can be broken without being dropped, hit or even touched?","A promise","A glass","A stick","A pencil","You break a promise by not doing what you said you would do."],["Feed me and I grow, but give me a drink and I die. What am I?","Fire","A cactus","A camel","A goldfish","Fire grows when given fuel and goes out when doused with water."],["A farmer has 5 haystacks in one field and 4 in another. He piles them all together. How many haystacks now?","1","9","20","2","Piling every haystack together makes one giant haystack."],["A man walks in the rain with no hat or umbrella, yet not one hair on his head gets wet. How?","He is bald","He ran between the drops","The rain was warm","He walked backward","With no hair on his head, there was no hair to get wet."],["What number comes next: 1, 3, 6, 10, 15, ...?","21","18","20","25","The jumps grow by one each time, so the next jump is 6, from 15 to 21."],["How much dirt is in a hole 2 feet wide, 3 feet long and 4 feet deep?","None at all","24 cubic feet","9 cubic feet","12 cubic feet","A hole is empty space, so all the dirt has already been dug out."],["A boy goes to a ball game with a doctor. He is the doctor’s son, but the doctor is not his father. How?","The doctor is his mother","The doctor is his uncle","The doctor is his grandfather","The doctor is his brother","The doctor is a woman, and the boy is her son."]],"medium":[["I speak without a mouth and hear without ears. I have no body, but I come alive with wind. What am I?","An echo","A mirror","A parrot","A kite","An echo is a sound bouncing back to you from a distant surface."],["What can be cracked, made, told and played?","A joke","A game","A song","A secret","You can crack a joke, make a joke, tell a joke and play a joke on someone."],["You must take 3 pills, one every half hour. How many minutes pass from the first pill to the last?","60","90","30","120","You take them at 0, 30 and 60 minutes, so they last one hour."],["Two fathers and two sons each catch one fish, yet only 3 fish are caught. How many people went fishing?","3","4","2","6","A grandfather, his son and his grandson make two fathers and two sons."],["Which five-letter word, written in capital letters, reads the same upside down?","SWIMS","LEVEL","RADAR","KAYAK","Turned upside down, the M and W swap roles and it still spells SWIMS."],["What has 13 hearts but no other organs?","A deck of cards","An octopus","A chess set","A box of dominoes","A standard deck has 13 cards in the suit of hearts."],["If yesterday was two days after Monday, what day is tomorrow?","Friday","Thursday","Saturday","Wednesday","Yesterday was Wednesday, so today is Thursday and tomorrow is Friday."],["What walks on four legs in the morning, two legs at noon and three legs in the evening?","A human being","A chimpanzee","A kangaroo","A flamingo","A baby crawls, an adult walks upright, and an elder may lean on a cane."],["A truck driver goes the wrong way down a one-way street, yet a police officer just waves. Why?","The driver was walking","The street was empty","The truck was very quiet","It was a holiday","He was on foot, and you may walk either way on a one-way street."],["Rearrange the letters in LISTEN to make a word that means quiet.","Silent","Tinsel","Enlist","Inlets","Silent uses exactly the same six letters as listen."]],"hard":[["A snail in a 10-foot well climbs 3 feet each day and slips 2 feet each night. On which day does it get out?","Day 8","Day 10","Day 7","Day 9","After 7 days it sits at 7 feet, and the next day’s climb reaches the top."],["How many times does the digit 9 appear in the numbers from 1 to 100?","20","10","11","19","Nine shows up 10 times in the ones place and 10 times in the tens place."],["A farm has only chickens and cows, with 10 heads and 28 legs in all. How many cows are there?","4","3","5","6","Four cows and six chickens have 16 plus 12 legs, which makes 28."],["Which three numbers give the same total whether you add them or multiply them?","1, 2 and 3","2, 2 and 2","1, 1 and 2","2, 3 and 4","1 plus 2 plus 3 is 6, and 1 times 2 times 3 is also 6."],["Mia finished before Noah. Zoe finished after Noah. Eli finished between Mia and Noah. Who came in third?","Noah","Mia","Zoe","Eli","The finishing order was Mia, Eli, Noah and then Zoe."],["A woman drops her ring into a jar full of coffee, yet the ring stays completely dry. How?","The coffee was dry, not a drink","The ring was waterproof","The ring floated on top","The coffee was very hot","A jar of coffee beans or grounds is dry, so it cannot make a ring wet."],["What do you throw out when you need it and take back in when you are done?","An anchor","A rudder","A paddle","A life jacket","Sailors throw out the anchor to stay put and haul it in to leave."],["I have branches but no fruit, trunk or leaves. What am I?","A bank","A cactus","An orchard","A bonsai","A bank has many branch offices but nothing that grows."],["What letter comes next: O, T, T, F, F, S, S, ...?","E","N","T","O","They are the first letters of one, two, three and so on, and eight comes next."],["What goes through a door but never comes in or goes out?","A keyhole","A doorbell","A welcome mat","A door knocker","A keyhole passes right through the door and stays where it is."]]},"life":{"easy":[["What does the word procrastinate mean?","To put things off","To plan far ahead","To work too fast","To change your mind","It comes from Latin words meaning forward and tomorrow."],["Which is the correct spelling of the word that means without a doubt?","definitely","definately","definetly","definitly","It helps to remember that the word finite is hiding inside it."],["What is 15 percent of 200?","30","15","20","35","A quick trick is to find 10 percent, then add half of that again."],["Which US coin is the smallest in size and has a ridged edge?","Dime","Penny","Nickel","Quarter","A dime has 118 ridges around its edge."],["What does it mean if something costs an arm and a leg?","It is very expensive","It is very painful","It is very heavy","It is very rare","The phrase became popular in America in the mid-1900s."],["Which dashboard gauge shows how fast a car is going?","Speedometer","Odometer","Tachometer","Fuel gauge","The tachometer beside it shows how fast the engine is spinning."],["Which coffee chain’s logo is a green mermaid with two tails?","Starbucks","Dunkin’","Tim Hortons","Peet’s Coffee","The company is named after Starbuck, a character in the novel Moby-Dick."],["Which keyboard shortcut copies text on a Windows computer?","Ctrl+C","Ctrl+V","Ctrl+X","Ctrl+Z","Ctrl+V pastes, Ctrl+X cuts and Ctrl+Z undoes your last step."],["Which US holiday always falls on the fourth Thursday of November?","Thanksgiving","Veterans Day","Election Day","Labor Day","Canada celebrates its own Thanksgiving in October."],["How many full weeks are in one year?","52","48","50","54","A standard deck of playing cards also has 52 cards."]],"medium":[["What do you call a word made from the first letters of a phrase, like NASA?","Acronym","Synonym","Antonym","Homonym","Scuba and laser both started out as acronyms."],["Which is the correct spelling of the word for feeling awkward and ashamed?","embarrassed","embarassed","embarrased","embarased","The word has both a double r and a double s."],["What is the square root of 169?","13","12","14","17","13 times 13 is 169, and 13 is also a prime number."],["What does the saying the ball is in your court mean?","It is your turn to act","You have already won","You are breaking the rules","You need more practice","The saying comes from tennis, where the ball lands on one player’s side."],["What does the odometer in a car measure?","Distance traveled","Engine speed","Fuel level","Tire pressure","The trip meter is a second odometer you can reset to zero."],["Which video game company began in 1889 making playing cards?","Nintendo","Sega","Atari","Konami","Nintendo was founded in Kyoto, Japan, long before video games existed."],["Which old storage item is pictured on the save button in many programs?","Floppy disk","Cassette tape","Memory card","Compact disc","A common 3.5-inch floppy disk held just 1.44 megabytes of data."],["Which professional checks your vision and prescribes glasses?","Optometrist","Orthodontist","Podiatrist","Dermatologist","The chart with rows of shrinking letters is called a Snellen chart."],["How many feet are in one mile?","5,280","1,760","5,000","6,080","A mile is also 1,760 yards."]],"hard":[["What does the word ambiguous mean?","Having more than one meaning","Able to use both hands","Very eager to succeed","Friendly and easy to like","The prefix ambi means both, as in ambidextrous."],["Which is the correct spelling of the word for a steady beat in music?","rhythm","rythm","rhythym","rythem","It is one of the longest common English words with no a, e, i, o or u."],["What is 2 to the power of 10?","1,024","512","1,000","2,048","That is why a kilobyte of computer memory was traditionally 1,024 bytes."],["Which rarely seen US bill has Thomas Jefferson on the front?","The $2 bill","The $10 bill","The $50 bill","The $20 bill","The back of the bill shows a famous painting called Declaration of Independence."],["What does it mean to burn the midnight oil?","To work late into the night","To waste something valuable","To hold a grudge for years","To spend money too quickly","The saying comes from the days when people worked by the light of oil lamps."],["Which tool, also called a hex key, often comes with flat-pack furniture?","Allen wrench","Socket wrench","Pipe wrench","Monkey wrench","It is named after the Allen Manufacturing Company of Connecticut."],["Which car brand is named after the Pleiades star cluster shown in its logo?","Subaru","Mitsubishi","Mazda","Suzuki","Subaru is the Japanese name for the Pleiades, and its logo shows six stars."],["What does the abbreviation URL stand for?","Uniform Resource Locator","Universal Routing Link","Unified Reference Line","User Request Location","A URL is simply the address of a page on the web."],["A fortnight is a period of how many days?","14","10","12","21","The word is short for fourteen nights."],["How many candles does a Hanukkah menorah hold?","9","7","8","12","Eight candles are for the eight nights, and the ninth is used to light the others."]]}},"k4":{"movies":{"easy":[["In Ocean’s Eleven, what kind of business does Danny Ocean’s crew set out to rob?","Casinos","Banks","Art museums","Jewelry stores","George Clooney leads the crew, with Brad Pitt as his right-hand man."],["Which movie series gave us the line: May the odds be ever in your favor?","The Hunger Games","Divergent","The Maze Runner","Twilight","The line is spoken by Effie Trinket at the District 12 reaping."],["Which actress plays Bella Swan in the Twilight movies?","Kristen Stewart","Emma Watson","Jennifer Lawrence","Shailene Woodley","As a child, Stewart starred with Jodie Foster in the thriller Panic Room."],["In Harry Potter, what are the objects that hide pieces of Voldemort’s soul called?","Horcruxes","Hallows","Portkeys","Pensieves","Tom Riddle’s diary was the first one Harry destroyed."],["In The Matrix, which color pill does Neo swallow to learn the truth?","Red","Blue","Green","White","The blue pill would have sent Neo back to his ordinary life."],["In The Hangover, which city hosts the bachelor party that goes off the rails?","Las Vegas","Atlantic City","Miami","Reno","The friends wake up to find a tiger in their hotel bathroom."],["Which actor plays Han Solo in the original Star Wars trilogy?","Harrison Ford","Mark Hamill","Alec Guinness","Billy Dee Williams","Ford worked as a carpenter before Star Wars made him famous."],["What subject does Walter White teach at the start of Breaking Bad?","Chemistry","Physics","Biology","Algebra","The show’s credits highlight element symbols hidden in the cast’s names."],["In Game of Thrones, what is the seat of the ruler of the Seven Kingdoms called?","The Iron Throne","The Stone Chair","The Golden Seat","The Winter Throne","Legend says it was forged from swords melted by dragon fire."],["In The Walking Dead, what was Rick Grimes’s job before the outbreak?","Sheriff’s deputy","Firefighter","Paramedic","Football coach","Rick is played by British actor Andrew Lincoln."],["Which actor played boss Michael Scott on The Office?","Steve Carell","Will Ferrell","Paul Rudd","Jason Bateman","He left the show during its seventh season."],["In Stranger Things, what frozen breakfast food is Eleven obsessed with?","Eggo waffles","Pop-Tarts","Toaster Strudels","French toast sticks","In season one she walks out of a grocery store with an armful of boxes."],["On The Big Bang Theory, what word does Sheldon shout after pulling a prank?","Bazinga","Gotcha","Kaboom","Zinger","A species of bee was later named after the catchphrase."],["On The Bachelor, what flower is handed out at each elimination ceremony?","A rose","A tulip","A lily","An orchid","Contestants are asked whether they will accept it before taking one."],["Which sitcom opens with the song I’ll Be There for You by The Rembrandts?","Friends","Seinfeld","Frasier","Will & Grace","The cast dances in a fountain during the opening credits."]],"medium":[["Which director made the crime films Goodfellas, Casino and The Departed?","Martin Scorsese","Francis Ford Coppola","Quentin Tarantino","Brian De Palma","He finally won a Best Director Oscar for The Departed."],["Which space movie features the line: Houston, we have a problem?","Apollo 13","Gravity","Interstellar","The Martian","The real astronauts’ words were: Houston, we’ve had a problem."],["In Twilight, what sport does the Cullen family play during a thunderstorm?","Baseball","Football","Soccer","Lacrosse","They need the thunder to cover the sound of their powerful hits."],["In Harry Potter, which Hogwarts house does Cedric Diggory belong to?","Hufflepuff","Ravenclaw","Gryffindor","Slytherin","Cedric is played by Robert Pattinson, who later starred in Twilight."],["Which actor plays the wizard Gandalf in The Lord of the Rings films?","Ian McKellen","Patrick Stewart","Michael Gambon","Anthony Hopkins","McKellen also plays the villain Magneto in the X-Men movies."],["In Inception, what small object does Cobb use as his totem?","A spinning top","A silver coin","A pocket watch","A glass marble","The film ends on a shot of the top still spinning on a table."],["In Anchorman, which California city is Ron Burgundy’s news team based in?","San Diego","Los Angeles","Sacramento","San Jose","Ron Burgundy is played by Will Ferrell, who also co-wrote the film."],["In Revenge of the Sith, which numbered order turns the clone troopers against the Jedi?","Order 66","Order 42","Order 99","Order 101","The order is given by Chancellor Palpatine."],["Which actress won an Oscar for playing Leigh Anne Tuohy in The Blind Side?","Sandra Bullock","Julia Roberts","Reese Witherspoon","Jennifer Garner","The football drama is based on the life of NFL player Michael Oher."],["In what city is Breaking Bad set?","Albuquerque","Phoenix","El Paso","Santa Fe","Fans still visit the real house used as Walter White’s home there."],["In Game of Thrones, what are the words of House Stark?","Winter Is Coming","Fire and Blood","Hear Me Roar","Ours Is the Fury","It is also the title of the show’s very first episode."],["The first season of The Walking Dead takes place in and around which city?","Atlanta","Nashville","Charlotte","New Orleans","A famous early scene shows Rick riding a horse into the empty city."],["In Bridgerton, what pen name does the mysterious gossip writer use?","Lady Whistledown","Lady Thistlewood","Madame Larkspur","Mrs. Quillfeather","Her narration is voiced by Julie Andrews."],["In the series The Bear, in what city is the family sandwich shop located?","Chicago","Boston","Philadelphia","New York","The shop is known for its Italian beef sandwiches."],["In Parks and Recreation, in what Indiana town does Leslie Knope work?","Pawnee","Eagleton","Scranton","Muncie","Leslie’s favorite food is waffles from JJ’s Diner."],["In iCarly, what is the name of Carly’s artistic older brother?","Spencer","Freddie","Gibby","Nevel","His sculptures have a habit of catching fire."],["In season 3 of Stranger Things, at what ice cream shop do Steve and Robin work?","Scoops Ahoy","Frosty Palace","Cone Zone","Dairy Deck","The shop is inside the Starcourt Mall, and its staff wear sailor uniforms."],["In Kim Possible, what kind of animal is Ron Stoppable’s pet, Rufus?","A naked mole-rat","A hairless hamster","A pink ferret","A baby aardvark","Ron picked a hairless pet because of his dad’s allergies."]],"hard":[["In The Godfather, which of Vito Corleone’s sons ends up leading the family?","Michael","Sonny","Fredo","Tom","He starts the film as a war hero who wants no part of the family business."],["Which classic film features the line: Here’s looking at you, kid?","Casablanca","Citizen Kane","Roman Holiday","The Maltese Falcon","Humphrey Bogart says it to Ingrid Bergman."],["In the Twilight saga, what is the name of Bella and Edward’s daughter?","Renesmee","Rosalie","Esme","Alice","Her name combines the names of her grandmothers, Renee and Esme."],["In Harry Potter and the Goblet of Fire, which dragon does Harry face in the first task?","Hungarian Horntail","Chinese Fireball","Swedish Short-Snout","Common Welsh Green","Harry gets past it by summoning his Firebolt broomstick."],["In Mad Max: Fury Road, what is the name of Charlize Theron’s character?","Furiosa","Ripley","Trinity","Nebula","Anya Taylor-Joy played a younger Furiosa in a 2024 prequel."],["In Napoleon Dynamite, which friend of Napoleon runs for class president?","Pedro","Kip","Rico","Rex","Napoleon wins over the school with a surprise dance routine."],["In The Empire Strikes Back, which old friend of Han Solo runs Cloud City?","Lando Calrissian","Wedge Antilles","Admiral Ackbar","Bail Organa","Lando is played by Billy Dee Williams."],["In Moneyball, which baseball team is Billy Beane the general manager of?","Oakland Athletics","Boston Red Sox","Cleveland Indians","Minnesota Twins","Brad Pitt plays Beane, who builds a winning team on a tiny budget."],["In Breaking Bad and Better Call Saul, what is lawyer Saul Goodman’s real name?","Jimmy McGill","Howard Hamlin","Chuck McGill","Mike Ehrmantraut","The fake name is a play on the phrase it’s all good, man."],["In Game of Thrones, what is the name of Jon Snow’s white direwolf?","Ghost","Nymeria","Summer","Grey Wind","He was the runt of the litter and the only pup with white fur."],["In The Walking Dead, what walled town near Washington, D.C. becomes the group’s home?","Alexandria","Woodbury","Terminus","Fairview","The group arrives there in the show’s fifth season."],["Which band wrote and performed the theme song for The Big Bang Theory?","Barenaked Ladies","They Might Be Giants","Bowling for Soup","Fountains of Wayne","The song races through the whole history of the universe."],["On The Amazing Race, what is the resting point at the end of each leg called?","The Pit Stop","The Roadblock","The Detour","The Checkpoint","The last team to arrive there may be eliminated from the race."],["In the sitcom Community, what community college do Jeff and his study group attend?","Greendale","Glendale","Oakdale","Westfield","Its mascot is the Human Being, designed to represent absolutely everyone."],["Which actress played Queen Elizabeth II in the first two seasons of The Crown?","Claire Foy","Olivia Colman","Imelda Staunton","Helen Mirren","The show swapped in an older cast every two seasons as the royals aged."],["In Succession, what is the name of the Roy family’s media company?","Waystar Royco","Axe Capital","Sterling Cooper","Hooli","The company was founded by the family’s father, Logan Roy."],["In Fullmetal Alchemist, what law says you must give up something of equal value to gain something?","Equivalent Exchange","Balanced Trade","Mirror Rule","Even Bargain","Brothers Edward and Alphonse Elric repeat the rule throughout the series."]]},"toons":{"easy":[["Which Pixar movie opens with the wordless love story of Carl and Ellie?","Up","Coco","Soul","WALL-E","It was the first animated film chosen to open the Cannes Film Festival."],["Which comedian voices Donkey in the Shrek movies?","Eddie Murphy","Chris Rock","Kevin Hart","Will Smith","Murphy also voiced the little dragon Mushu in Disney’s Mulan."],["In The Simpsons, what is the name of the bar where Homer spends his evenings?","Moe’s Tavern","The Drunken Clam","Paddy’s Pub","MacLaren’s Pub","Bart loves to prank call the bar and ask for made-up names."],["Who starred as the secret pop star in Disney Channel’s Hannah Montana?","Miley Cyrus","Selena Gomez","Demi Lovato","Hilary Duff","Her real-life dad, Billy Ray Cyrus, played her father on the show."],["Who voices the title ogre in the Shrek movies?","Mike Myers","Eddie Murphy","Chris Farley","John Lithgow","Myers re-recorded the whole part to give Shrek a Scottish accent."],["Which Pixar film follows a rat who dreams of becoming a chef in Paris?","Ratatouille","Coco","Luca","Soul","The rat’s name is Remy."],["Which Nickelodeon cartoon follows babies Tommy, Chuckie, Phil and Lil?","Rugrats","Hey Arnold!","Doug","Rocket Power","It ran for nine seasons starting in 1991."],["In The Fairly OddParents, what are the names of Timmy’s fairy godparents?","Cosmo and Wanda","Chip and Dale","Pinky and Brain","Ren and Stimpy","Timmy wears a pink hat and has a very mean babysitter named Vicky."],["In Rick and Morty, how are Rick and Morty related?","Grandfather and grandson","Father and son","Uncle and nephew","Brothers","The show began as a parody of Doc and Marty from Back to the Future."],["Which animated show follows the Belcher family and their burger restaurant?","Bob’s Burgers","Family Guy","King of the Hill","Big Mouth","The burger of the day on the chalkboard is always a pun."]],"medium":[["Which actor voices Mufasa in the 1994 animated film The Lion King?","James Earl Jones","Morgan Freeman","Samuel L. Jackson","Laurence Fishburne","He was also the booming voice of Darth Vader."],["In the original Pokémon anime, who are Ash’s first two travel companions?","Misty and Brock","May and Max","Jessie and James","Gary and Tracey","Both of them are Gym Leaders, from Cerulean City and Pewter City."],["In Disney’s Hercules, who is the fast-talking lord of the underworld?","Hades","Ares","Zeus","Pain","James Woods ad-libbed many of his lines."],["Which Cartoon Network show starred Blossom, Bubbles and Buttercup?","The Powerpuff Girls","Totally Spies!","Kim Possible","Sailor Moon","They were made from sugar, spice, everything nice and Chemical X."],["In the Netflix series Arcane, which two sisters are at the heart of the story?","Vi and Jinx","Anna and Elsa","Caitlyn and Mel","Lux and Ahri","The show is based on the game League of Legends."],["In Kim Possible, what is the name of Ron Stoppable’s naked mole-rat?","Rufus","Remy","Rocko","Roscoe","Ron’s favorite restaurant is Bueno Nacho."],["In Family Guy, what is the name of the family’s talking dog?","Brian","Stewie","Chris","Quagmire","Seth MacFarlane voices Brian, Stewie and Peter."],["In South Park, which character is killed off in many of the early episodes?","Kenny","Kyle","Stan","Butters","The running gag came with the line Oh my God, they killed Kenny!"],["Which 1991 Disney film was the first animated movie nominated for Best Picture?","Beauty and the Beast","The Lion King","Aladdin","The Little Mermaid","It lost Best Picture to The Silence of the Lambs."],["In Futurama, what is the name of the delivery company the crew works for?","Planet Express","Mom’s Friendly Robots","Slurm Corp","Orbit Freight","Fry was a pizza delivery boy before he was frozen until the year 3000."]],"hard":[["In Finding Nemo, what street address is written on the diver’s mask?","42 Wallaby Way","24 Koala Court","17 Kangaroo Road","8 Dingo Drive","The mask belongs to P. Sherman, a dentist in Sydney."],["Which film won the very first Oscar for Best Animated Feature?","Shrek","Monsters, Inc.","Spirited Away","Ice Age","The award was first handed out in 2002."],["In Samurai Jack, who is the shape-shifting demon Jack must defeat?","Aku","Zurg","Ganondorf","Him","Aku flung Jack into the far future at the start of the show."],["Which British studio made Wallace & Gromit and Chicken Run?","Aardman","Laika","Pixar","DreamWorks","Its characters are shaped from modeling clay and moved one frame at a time."],["In Neon Genesis Evangelion, what are the mysterious giants attacking Tokyo-3 called?","Angels","Titans","Hollows","Kaiju","Teenagers fight them from inside giant machines called Evas."],["In Death Note, what happens to a person whose name is written in the notebook?","They die","They vanish","They lose their memory","They obey the writer","Unless a cause is written down, the victim dies of a heart attack in 40 seconds."],["Which actor voiced the Genie in Disney’s 1992 Aladdin?","Robin Williams","Eddie Murphy","Dan Castellaneta","Gilbert Gottfried","Williams improvised hours of material for the role."],["In Rick and Morty, what vegetable does Rick famously turn himself into?","A pickle","A carrot","A potato","An onion","The episode Pickle Rick won an Emmy in 2018."],["In BoJack Horseman, which 1990s sitcom made BoJack famous?","Horsin’ Around","Hollywoo Nights","Mr. Peanutbutter’s House","Secretariat","Will Arnett voices BoJack."],["In Cowboy Bebop, what is the name of the bounty hunters’ spaceship?","The Bebop","The Swordfish","The Serenity","The Normandy","The 1998 anime is famous for its jazz soundtrack by Yoko Kanno."]]},"heroes":{"easy":[["Which actor played Iron Man in the Marvel Cinematic Universe?","Robert Downey Jr.","Chris Evans","Mark Ruffalo","Jeremy Renner","His first Iron Man film in 2008 launched the whole Marvel movie universe."],["Which actor plays Thor in the Marvel movies?","Chris Hemsworth","Chris Pratt","Chris Pine","Liam Hemsworth","His younger brother Liam also tried out for the part."],["Which villain did Margot Robbie play in Suicide Squad and Birds of Prey?","Harley Quinn","Catwoman","Poison Ivy","Enchantress","Harley was created for Batman: The Animated Series in 1992."],["Which actor starred as the title hero in the 2018 film Black Panther?","Chadwick Boseman","Michael B. Jordan","Anthony Mackie","Winston Duke","It was the first superhero film nominated for the Best Picture Oscar."],["Which actress played Wonder Woman in the 2017 film?","Gal Gadot","Brie Larson","Scarlett Johansson","Margot Robbie","Gadot served in the Israeli army before becoming an actress."],["Which actor plays Captain America in the Marvel movies?","Chris Evans","Chris Hemsworth","Chris Pratt","Chris Pine","Evans had already played a Marvel hero, the Human Torch, in 2005."],["Which 2019 film ended with Tony Stark saying I am Iron Man one last time?","Avengers: Endgame","Avengers: Infinity War","Captain Marvel","Spider-Man: Far From Home","Endgame briefly passed Avatar as the highest-grossing film ever."],["Which actor plays Deadpool?","Ryan Reynolds","Ryan Gosling","Hugh Jackman","Paul Rudd","Reynolds first played a very different Deadpool in X-Men Origins: Wolverine."],["Which actor has played Wolverine for more than two decades?","Hugh Jackman","Liev Schreiber","Russell Crowe","Christian Bale","Jackman first played Wolverine in X-Men in 2000."],["Carol Danvers is the real name of which hero?","Captain Marvel","Scarlet Witch","The Wasp","She-Hulk","Brie Larson played Carol Danvers in the 2019 film Captain Marvel."]],"medium":[["Which animated series follows Mark Grayson, the teenage son of the hero Omni-Man?","Invincible","The Boys","Gen V","The Tick","It is based on a comic by Robert Kirkman, who also created The Walking Dead."],["Who directed the Guardians of the Galaxy films?","James Gunn","Jon Favreau","Taika Waititi","Joss Whedon","Gunn later became co-head of DC Studios."],["In WandaVision, which nosy neighbor turns out to be a witch?","Agatha Harkness","Monica Rambeau","Darcy Lewis","Dottie Jones","Her reveal came with the song Agatha All Along."],["Which actor played Bruce Wayne in Christopher Nolan’s Batman films?","Christian Bale","Ben Affleck","George Clooney","Val Kilmer","Bale later won an Oscar for The Fighter."],["Who played the title role in the 2019 film Joker?","Joaquin Phoenix","Jared Leto","Jack Nicholson","Barry Keoghan","Phoenix won the Oscar for Best Actor for the role."],["In The Boys, what is the name of the corrupt superhero team?","The Seven","The Six","The Elite","The Guardians","The Seven are led by the terrifying, cape-wearing Homelander."],["Which 2018 animated Spider-Man film won the Oscar for Best Animated Feature?","Into the Spider-Verse","Across the Spider-Verse","Homecoming","Far From Home","It was the first winner not from Disney or Pixar since Rango."],["What does S.H.I.E.L.D. director Nick Fury wear over his left eye?","An eye patch","A monocle","A red lens","Sunglasses","Samuel L. Jackson has played Nick Fury since Iron Man in 2008."],["Which HBO series, based on an Alan Moore comic, is set in a world where masked vigilantes are outlawed?","Watchmen","The Boys","Gotham","Peacemaker","The 2019 series opens with the real Tulsa race massacre of 1921."],["Which actress plays Wanda Maximoff, the Scarlet Witch?","Elizabeth Olsen","Scarlett Johansson","Brie Larson","Zoe Saldaña","Her older sisters are the twins Mary-Kate and Ashley Olsen."]],"hard":[["In the Thor movies, what is the rainbow bridge linking Asgard to other worlds called?","Bifrost","Yggdrasil","Valhalla","Ragnarok","The bridge is watched over by the all-seeing guardian Heimdall."],["In the Disney+ series Loki, what does TVA stand for?","Time Variance Authority","Temporal Vigilance Agency","Time Vortex Alliance","Timeline Validation Agency","Its talking cartoon clock mascot is named Miss Minutes."],["Which director made Thor: Ragnarok and also voices the rock creature Korg?","Taika Waititi","James Gunn","Ryan Coogler","Jon Watts","Waititi won an Oscar for writing Jojo Rabbit."],["Which comic book publisher was founded in 1992 by star artists who left Marvel?","Image Comics","Dark Horse","Vertigo","Valiant","Its hits include Spawn, The Walking Dead and Invincible."],["Who is the main villain of the 2018 film Black Panther?","Erik Killmonger","Ulysses Klaue","M’Baku","Baron Zemo","Michael B. Jordan played Killmonger."],["Which Marvel antihero is Frank Castle, a vigilante with a skull on his chest?","The Punisher","Ghost Rider","Moon Knight","Blade","Jon Bernthal plays him in the Netflix and Disney+ series."],["Which 2008 film launched the Marvel Cinematic Universe?","Iron Man","The Incredible Hulk","Thor","Spider-Man","The Incredible Hulk followed just weeks later, also in 2008."],["Which two men created Spider-Man in 1962?","Stan Lee and Steve Ditko","Stan Lee and Jack Kirby","Bob Kane and Bill Finger","Siegel and Shuster","Spider-Man first appeared in Amazing Fantasy number 15."],["What is the name of the asylum that holds Batman’s worst enemies?","Arkham Asylum","The Raft","Belle Reve","The Vault","Its name comes from a spooky town in the horror stories of H. P. Lovecraft."],["Which Marvel hero is the blind lawyer Matt Murdock?","Daredevil","Moon Knight","The Punisher","Doctor Strange","Charlie Cox plays Daredevil in the Netflix and Disney+ series."]]},"music":{"easy":[["Chris Martin is the lead singer of which British band?","Coldplay","Radiohead","Keane","Snow Patrol","The band members met as students at University College London."],["Which singer was the very first winner of American Idol?","Kelly Clarkson","Carrie Underwood","Jordin Sparks","Jennifer Hudson","She won in 2002 and later hosted her own daytime talk show."],["Justin Timberlake rose to fame in which boy band?","NSYNC","Backstreet Boys","98 Degrees","O-Town","The group’s hits included Bye Bye Bye and It’s Gonna Be Me."],["Which Disney Channel movie musical starred Demi Lovato alongside the Jonas Brothers?","Camp Rock","Lemonade Mouth","Starstruck","Teen Beach Movie","Demi Lovato played Mitchie Torres, a girl who dreams of becoming a singer."],["Which country legend wrote and sang both Jolene and 9 to 5?","Dolly Parton","Reba McEntire","Loretta Lynn","Tammy Wynette","Her Tennessee theme park, Dollywood, opened in 1986."],["Freddie Mercury was the lead singer of which band?","Queen","The Who","Genesis","The Rolling Stones","Guitarist Brian May built his famous guitar with his father as a teenager."],["Celine Dion’s My Heart Will Go On was the theme song of which 1997 film?","Titanic","Armageddon","Ghost","Pearl Harbor","The song won the Oscar for Best Original Song."],["Which singer had 2010 hits with Teenage Dream and California Gurls?","Katy Perry","Kesha","Lady Gaga","Carly Rae Jepsen","Her Teenage Dream album produced five number one singles in the US."],["Dave Grohl founded which rock band after his years drumming in Nirvana?","Foo Fighters","Pearl Jam","Soundgarden","Weezer","He played nearly every instrument himself on the band’s first album."],["Which South Korean artist had a worldwide 2012 hit with Gangnam Style?","PSY","Rain","G-Dragon","Taeyang","The song’s horse-riding dance was copied all over the world."]],"medium":[["Which rapper and businessman was born Shawn Carter?","Jay-Z","Nas","50 Cent","Ludacris","He grew up in the Marcy Houses in Brooklyn, New York."],["Which member of the Spice Girls was known as Posh Spice?","Victoria Beckham","Emma Bunton","Geri Halliwell","Melanie Chisholm","She later became a fashion designer with her own label."],["Which country star won American Idol in 2005 and had a hit with Before He Cheats?","Carrie Underwood","Miranda Lambert","Kellie Pickler","Taylor Swift","She grew up on a farm in Checotah, Oklahoma."],["Which band released the 1973 album The Dark Side of the Moon?","Pink Floyd","Led Zeppelin","The Doors","Yes","Its famous cover shows a beam of light passing through a prism."],["Eminem’s Oscar-winning song Lose Yourself was written for which movie?","8 Mile","Hustle & Flow","Get Rich or Die Tryin’","Straight Outta Compton","It was the first rap song to win the Oscar for Best Original Song."],["Ozzy Osbourne first found fame as the singer of which heavy metal band?","Black Sabbath","Deep Purple","Motörhead","Slayer","The band formed in Birmingham, England, in 1968."],["Which band had 2000s hits with Sugar, We’re Goin Down and Dance, Dance?","Fall Out Boy","Panic! at the Disco","My Chemical Romance","Good Charlotte","Bassist Pete Wentz wrote most of the band’s lyrics."],["Which instrument did jazz legend Louis Armstrong play?","Trumpet","Saxophone","Clarinet","Trombone","His nickname was Satchmo, and he was just as famous for his gravelly singing."],["Which member of BLACKPINK was born and raised in Thailand?","Lisa","Jennie","Jisoo","Rosé","She became known as the group’s main dancer and one of its rappers."],["Which band released the 1991 anthem Smells Like Teen Spirit?","Nirvana","Pearl Jam","Soundgarden","Alice in Chains","The song opens Nevermind, the album with a swimming baby on its cover."]],"hard":[["Which singer performed the pop version of Let It Go heard over Frozen’s end credits?","Demi Lovato","Idina Menzel","Selena Gomez","Miley Cyrus","Idina Menzel, the voice of Elsa, sings the version heard in the film itself."],["André 3000 and Big Boi made up which Atlanta hip hop duo?","OutKast","UGK","Mobb Deep","Clipse","Their double album Speakerboxxx/The Love Below won the Grammy for Album of the Year."],["Which band released the 1977 blockbuster album Rumours?","Fleetwood Mac","The Doobie Brothers","Steely Dan","Heart","Its songs include Dreams, Go Your Own Way and Don’t Stop."],["Which country superstar is known for the singalong Friends in Low Places?","Garth Brooks","George Strait","Alan Jackson","Tim McGraw","He once released an album as a fictional rock star named Chris Gaines."],["Which metal band recorded Chop Suey! and Toxicity?","System of a Down","Slipknot","Korn","Disturbed","All four members of the band are of Armenian descent."],["Which composer scored The Lion King, Inception and Interstellar?","Hans Zimmer","John Williams","James Horner","Alan Silvestri","He won his first Oscar for The Lion King’s score."],["Which singer’s 1995 album Jagged Little Pill featured Ironic and You Oughta Know?","Alanis Morissette","Sheryl Crow","Fiona Apple","Jewel","She is from Ottawa, Canada, and started out as a teen pop singer."],["Which trio had 1990s hits with Waterfalls and No Scrubs?","TLC","En Vogue","SWV","Salt-N-Pepa","The letters match the members’ nicknames: T-Boz, Left Eye and Chilli."],["On a drum kit, which pair of cymbals is opened and closed with a foot pedal?","Hi-hat","Crash","Ride","Splash","Drummers can play it with sticks, with the pedal, or with both at once."],["Which animation studio made KPop Demon Hunters for Netflix?","Sony Pictures Animation","Pixar","DreamWorks Animation","Illumination","The same studio made the animated Spider-Verse movies."]]},"vgames":{"easy":[["Which 2006 Nintendo console got whole families bowling with motion controls?","Wii","GameCube","Nintendo 64","Switch","Its bowling game came in Wii Sports, bundled with the console in most countries."],["What is the gibberish language spoken by characters in The Sims called?","Simlish","Simmish","Simtalk","Simspeak","Real pop stars have re-recorded their hit songs in Simlish for the games."],["In the original Pokémon games, which sleeping giant blocks the road until woken?","Snorlax","Slowpoke","Jigglypuff","Psyduck","You need to play the Poké Flute to wake it up."],["In which arcade game do you stomp on arrow panels in time to the music?","Dance Dance Revolution","Just Dance","Guitar Hero","Dance Central","Fans usually shorten the name to DDR."],["Which PlayStation mascot is an orange marsupial who spins into crates?","Crash Bandicoot","Spyro","Ratchet","Sly Cooper","His working name during development made him a wombat, not a bandicoot."],["Which game series lets you roam cities such as Los Santos and Vice City?","Grand Theft Auto","Saints Row","Need for Speed","Watch Dogs","Grand Theft Auto V has sold more than 200 million copies."],["Which music game series had players strumming a plastic controller along to rock songs?","Guitar Hero","SingStar","Just Dance","Donkey Konga","The first game came out in 2005."],["Which shooter series includes Modern Warfare and Black Ops?","Call of Duty","Battlefield","Medal of Honor","Counter-Strike","The first Call of Duty, in 2003, was set in World War II."],["In the God of War series, what is the name of the main character?","Kratos","Atreus","Zeus","Ares","The 2018 game moved him from Greek myth to the Norse realms."],["In The Last of Us, what is the name of the teenage girl Joel protects?","Ellie","Clementine","Aloy","Lara","The game became an HBO series in 2023, with Bella Ramsey as Ellie."]],"medium":[["Which 1996 game was Mario’s first full 3D adventure?","Super Mario 64","Super Mario Sunshine","Super Mario World","Super Mario Galaxy","On the title screen, players could stretch and squish Mario’s face."],["What were the first two Pokémon games released in North America?","Red and Blue","Red and Green","Gold and Silver","Ruby and Sapphire","In Japan the first pair was Red and Green, released in 1996."],["In Pac-Man, what is the name of the red ghost?","Blinky","Pinky","Inky","Clyde","Blinky is the most aggressive ghost and chases Pac-Man directly."],["In the game Portal, what treat does the computer GLaDOS promise you?","Cake","Pie","Cookies","Ice cream","The warning that the cake is a lie became a famous gaming meme."],["In Kingdom Hearts, which two Disney characters travel alongside Sora?","Donald and Goofy","Mickey and Pluto","Mickey and Minnie","Chip and Dale","The series mixes Disney worlds with characters from Final Fantasy."],["In Skyrim, guards joke that they used to be adventurers until they took an arrow where?","In the knee","In the elbow","In the shoulder","In the foot","The line became one of the biggest gaming jokes of the 2010s."],["Which 2018 game follows outlaw Arthur Morgan through the fading Wild West?","Red Dead Redemption 2","Call of Juarez","Gun","Desperados III","It is a prequel to the first Red Dead Redemption."],["Which Nintendo handheld with two screens launched in 2004?","Nintendo DS","Game Boy Advance","PSP","Nintendo 3DS","The DS line sold more than 150 million units."],["Which company runs the PC game store Steam?","Valve","Epic Games","Blizzard","Ubisoft","Valve also made Half-Life and Portal."],["Which studio made The Witcher 3 and Cyberpunk 2077?","CD Projekt Red","Rockstar Games","Bethesda","Ubisoft","The studio is based in Warsaw, Poland."],["In Skyrim, what is the hero with the soul of a dragon called?","Dragonborn","Dragonlord","Wyrmslayer","Firekeeper","In the game’s dragon language, the word is Dovahkiin."],["Which 2020 Nintendo game became a comfort hit during pandemic lockdowns?","Animal Crossing: New Horizons","Super Mario Odyssey","Splatoon 2","Ring Fit Adventure","It sold more than 13 million copies in its first six weeks."]],"hard":[["What product did Nintendo make when it was founded in 1889?","Playing cards","Wooden toys","Pocket watches","Fireworks","They were hanafuda, Japanese cards decorated with flowers."],["Which game designer created Pokémon?","Satoshi Tajiri","Shigeru Miyamoto","Satoru Iwata","Hideo Kojima","His childhood hobby of collecting insects inspired the games."],["Which Japanese company made the 1978 arcade hit Space Invaders?","Taito","Namco","Sega","Konami","The aliens speed up as you clear them because the hardware had less to draw."],["In the Final Fantasy series, what are the big yellow rideable birds called?","Chocobos","Moogles","Cuccos","Tonberries","Their bouncy theme tune turns up in nearly every game in the series."],["In BioShock, what is the name of the underwater city?","Rapture","Columbia","Atlantis","Arcadia","Columbia is the floating city in the sequel BioShock Infinite."],["Which indie game by Toby Fox lets you spare every monster instead of fighting?","Undertale","Celeste","Hades","Cuphead","Fox also wrote all of the game’s music."],["In The Legend of Zelda: Ocarina of Time, what is the name of Link’s fairy companion?","Navi","Tatl","Midna","Fi","She is famous for shouting Hey! Listen!"],["Which studio made Elden Ring?","FromSoftware","Capcom","Square Enix","PlatinumGames","George R. R. Martin helped write the game’s backstory."],["Which game designer created Metal Gear Solid and Death Stranding?","Hideo Kojima","Shigeru Miyamoto","Hidetaka Miyazaki","Todd Howard","Kojima left Konami in 2015 and relaunched his studio as an independent."],["In Dark Souls, where do players rest to save and refill their flasks?","Bonfires","Shrines","Lanterns","Save rooms","Bloodborne’s lamps and Elden Ring’s sites of grace play the same role."]]},"games":{"easy":[["In Trivial Pursuit, what shape are the colored pieces players collect?","Wedges","Cubes","Rings","Stars","The game was dreamed up in 1979 by two Canadian journalists."],["In poker, what is it called when you bet as if your weak hand were strong?","Bluffing","Folding","Checking","Calling","A habit that gives away a bluff is known as a tell."],["In chess, what draw occurs when a player who is not in check has no legal move?","Stalemate","Checkmate","Zugzwang","Resignation","Stalemate can rescue half a point for a player who is losing badly."],["In the charades app Heads Up!, where do you hold the phone while friends give clues?","On your forehead","Behind your back","Under your chin","Flat on the table","The app grew out of a game Ellen DeGeneres played on her talk show."],["Which egg-shaped 90s toy from Japan held a digital pet you had to feed?","Tamagotchi","Furby","Polly Pocket","Beanie Baby","The name blends the Japanese word for egg with the word watch."],["In which party game do players match noun cards to a green adjective card?","Apples to Apples","Taboo","Scattergories","Balderdash","The winner of each round keeps the green card."],["In which backyard game do you toss bean bags at a slanted board with a hole in it?","Cornhole","Horseshoes","Bocce","Ladder toss","In Wisconsin and much of the Midwest, people simply call it bags."],["In Cards Against Humanity, what color are the answer cards?","White","Black","Red","Blue","The game began as a Kickstarter project in 2010."],["Which 1990s craze had people collecting small stuffed animals with heart-shaped Ty tags?","Beanie Babies","Pound Puppies","Care Bears","Webkinz","Some collectors thought they would pay for college. They did not."],["In the board game Clue, what are players trying to solve?","A murder","A bank robbery","A kidnapping","A jewel theft","The game is called Cluedo in the United Kingdom, where it was invented."]],"medium":[["Which chess opening shares its name with a hit 2020 Netflix miniseries?","The Queen’s Gambit","The Sicilian Defense","The King’s Indian","The Ruy Lopez","A gambit is an opening where you give up material to gain an advantage."],["In the card game Hearts, which single card is worth 13 penalty points?","Queen of spades","King of hearts","Ace of spades","Jack of diamonds","Taking every penalty card on purpose is called shooting the moon."],["In which board game do players claim railway routes between cities on a map?","Ticket to Ride","Catan","Carcassonne","Pandemic","The original map covers North America, and later editions travel the globe."],["Which party game series, home to Quiplash and Fibbage, uses phones as controllers?","Jackbox Party Pack","Mario Party","Kahoot!","Just Dance","The same studio made the 90s trivia hit You Don’t Know Jack."],["Which fuzzy, owl-like 1998 toy slowly switched from its own language to English?","Furby","Teddy Ruxpin","Tickle Me Elmo","Pound Puppy","Its made-up language is called Furbish."],["In the board game Pandemic, what are the players working together to stop?","Deadly diseases","Zombie hordes","Rising seas","Alien invaders","Players win or lose together as a team."],["Which trick-taking card game with a picker and a partner is a Wisconsin tradition?","Sheepshead","Euchre","Pinochle","Skat","German immigrants brought it to Wisconsin as Schafkopf."],["In Monopoly, how many railroads are on the board?","4","2","3","6","Owning all four lets you charge 200 dollars in rent."],["Which collectible card game features the Blue-Eyes White Dragon?","Yu-Gi-Oh!","Pokémon","Magic: The Gathering","Digimon","It began as a Japanese comic about a boy who solves an ancient puzzle."],["Which hand-held word game beeps faster and faster as teams pass it around?","Catch Phrase","Taboo","Bop It","Boggle","The team caught holding it when the buzzer sounds loses the round."]],"hard":[["Which IBM computer beat world chess champion Garry Kasparov in a 1997 match?","Deep Blue","Watson","AlphaGo","Stockfish","Kasparov had beaten an earlier version of the machine just a year before."],["In poker slang, what is a starting hand of two aces called?","Pocket rockets","Cowboys","Big slick","Fishhooks","A pair of kings gets its own nickname: cowboys."],["In which country did the ancient board game Go originate?","China","Japan","Korea","India","Go is believed to be more than 2,500 years old."],["In Scattergories, what do players roll to choose the letter for a round?","A 20-sided die","A 6-sided die","A 12-sided die","A 26-sided die","The die leaves out six tough letters: Q, U, V, X, Y and Z."],["Play-Doh was first sold in the 1930s as what household product?","Wallpaper cleaner","Window putty","Drain sealant","Shoe polish","It was made to lift coal soot off walls before kids started sculpting it."],["What is the word for a person who makes or loves solving crossword puzzles?","Cruciverbalist","Philatelist","Numismatist","Etymologist","The word comes from the Latin for cross and word."],["What is the highest score you can get with a single dart?","60","50","100","20","A triple 20 beats the bullseye, which is worth only 50."],["In chess, what is it called when one piece attacks two enemy pieces at once?","A fork","A pin","A skewer","A gambit","Knights are especially good at it."],["Which fantasy role-playing game was created in Lake Geneva, Wisconsin, in 1974?","Dungeons & Dragons","Magic: The Gathering","Warhammer","RuneQuest","Its big yearly convention, Gen Con, is named for Lake Geneva."],["In backgammon, how many checkers does each player start with?","15","12","16","24","Backgammon is one of the oldest board games still played."]]},"sports":{"easy":[["Which quarterback was named MVP of the Packers’ win in Super Bowl XLV?","Aaron Rodgers","Brett Favre","Matt Flynn","Matt Hasselbeck","He threw for 304 yards and three touchdowns that night in Texas."],["LeBron James won his first two NBA championships with which team?","Miami Heat","Cleveland Cavaliers","Los Angeles Clippers","Chicago Bulls","He announced the move to Miami on a live TV special called The Decision."],["Which team ended a 108-year title drought by winning the 2016 World Series?","Chicago Cubs","Boston Red Sox","Cleveland Indians","Chicago White Sox","Game 7 went to extra innings after a short rain delay."],["Which NHL team got its original name from a 1992 Disney movie?","Anaheim Ducks","Tampa Bay Lightning","Florida Panthers","San Jose Sharks","The team began play in 1993 as the Mighty Ducks of Anaheim, owned by Disney."],["Which quarterback won six Super Bowls with the New England Patriots?","Tom Brady","Drew Bledsoe","Peyton Manning","Eli Manning","He was the 199th pick of the 2000 draft, taken in the sixth round."],["Which city hosted the 2012 Summer Olympics?","London","Beijing","Rio de Janeiro","Athens","It was the city’s third time hosting the Summer Games, after 1908 and 1948."],["In tennis, what is a serve the receiver never even touches called?","Ace","Let","Lob","Volley","A serve that clips the net and still lands in is called a let and gets replayed."],["Derek Jeter played all 20 of his big league seasons for which team?","New York Yankees","Boston Red Sox","New York Mets","Baltimore Orioles","Jeter wore number 2, the last single-digit number the team had left to retire."],["J.J. Watt was a star defensive end for which college team before the NFL?","Wisconsin Badgers","Iowa Hawkeyes","Michigan Wolverines","Ohio State Buckeyes","Watt grew up in Pewaukee and first played college ball as a tight end."],["In a long-running training camp tradition, Packers players ride what to practice?","Kids’ bicycles","Golf carts","Farm tractors","Fire trucks","Young fans lend their bikes and jog alongside carrying the players’ helmets."]],"medium":[["Which team did the Packers beat in Super Bowl XLV?","Pittsburgh Steelers","Baltimore Ravens","Indianapolis Colts","New York Jets","Green Bay got there as a sixth seed, winning three playoff games on the road."],["Which team did the Bucks beat in the 2021 NBA Finals?","Phoenix Suns","Brooklyn Nets","Atlanta Hawks","Los Angeles Lakers","Milwaukee lost the first two games, then won four in a row."],["Which NFL team finished the 1972 season unbeaten, Super Bowl included?","Miami Dolphins","Oakland Raiders","Minnesota Vikings","Baltimore Colts","Coach Don Shula’s team finished a perfect 17-0."],["Which Brewers outfielder won the 2018 National League MVP award?","Christian Yelich","Ryan Braun","Lorenzo Cain","Carlos Gomez","He hit for the cycle twice that season, both times against the Reds."],["Which Badgers big man was national player of the year when Wisconsin reached the 2015 title game?","Frank Kaminsky","Sam Dekker","Nigel Hayes","Bronson Koenig","In the Final Four, the Badgers knocked off a Kentucky team that was 38-0."],["Which 73-win team lost the 2016 NBA Finals after leading three games to one?","Golden State Warriors","Cleveland Cavaliers","San Antonio Spurs","Oklahoma City Thunder","Their 73-9 regular season topped the 72-10 mark of Michael Jordan’s Bulls."],["Which player scored the overtime Golden Goal for Canada at the 2010 Olympics?","Sidney Crosby","Jarome Iginla","Jonathan Toews","Patrick Kane","The goal beat the United States 3-2 and won gold on home ice in Vancouver."],["In volleyball, what is the back-row defensive specialist in a different colored jersey called?","Libero","Setter","Sweeper","Striker","The name is the Italian word for free."],["Which snowboarder, nicknamed the Flying Tomato, won three Olympic halfpipe golds?","Shaun White","Danny Kass","Louie Vito","Scotty James","His wins came in 2006, 2010 and 2018, and the nickname came from his red hair."],["Which team lost Super Bowl LI after leading 28-3 in the third quarter?","Atlanta Falcons","Carolina Panthers","Seattle Seahawks","Los Angeles Rams","It was the first Super Bowl ever to go to overtime."]],"hard":[["Aaron Rodgers’s last-play Hail Mary to beat Detroit in 2015 is known as what?","The Miracle in Motown","The Ford Field Fling","The Thursday Night Prayer","The Detroit Dagger","Tight end Richard Rodgers caught the 61-yard heave with no time left."],["Which American scored a hat trick in the first 16 minutes of the 2015 Women’s World Cup final?","Carli Lloyd","Abby Wambach","Alex Morgan","Megan Rapinoe","Her third goal was launched from the midfield line over the goalkeeper’s head."],["Which Packers safety made the very first Lambeau Leap in 1993?","LeRoy Butler","Darren Sharper","Eugene Robinson","Chuck Cecil","He scored after taking a lateral from Reggie White on a fumble return."],["How many points did Kobe Bryant score in one game against Toronto in January 2006?","81","71","77","91","He had 26 at halftime, then poured in 55 more in the second half."],["Which team beat the Brewers in Game 7 of the 2018 National League Championship Series?","Los Angeles Dodgers","Colorado Rockies","Atlanta Braves","Washington Nationals","Milwaukee had won a tiebreaker Game 163 over the Cubs just to take the division."],["Which trophy goes to the most valuable player of the NHL playoffs?","Conn Smythe Trophy","Hart Trophy","Vezina Trophy","Art Ross Trophy","Unlike most playoff MVP awards, it covers the whole postseason, not just the final."],["Which Badgers running back rushed for 408 yards in one game against Nebraska in 2014?","Melvin Gordon","Montee Ball","Jonathan Taylor","James White","He did it in just three quarters, on a snowy day in Madison."],["Whose helmet catch helped the Giants stun the unbeaten Patriots in Super Bowl XLII?","David Tyree","Plaxico Burress","Mario Manningham","Amani Toomer","It turned out to be the final catch of his NFL career."],["Which American swimmer won the 800-meter freestyle gold at age 15 at the 2012 Olympics?","Katie Ledecky","Missy Franklin","Allison Schmitt","Rebecca Soni","She was the youngest athlete on the whole United States team at those Games."],["Which baseball rule calls the batter out on an easy pop-up with runners on first and second?","The infield fly rule","The ground rule double","The dropped third strike","The balk rule","It stops fielders from dropping the ball on purpose to turn a double play."]]},"animals":{"easy":[["In Finding Nemo, Nemo’s family lives inside which stinging sea animal?","Sea anemone","Brain coral","Sea sponge","Sea urchin","A coating of mucus protects real clownfish from the anemone’s stinging tentacles."],["Scooby-Doo is which giant breed of dog?","Great Dane","Mastiff","Irish Wolfhound","Bloodhound","Despite the name, the Great Dane was developed in Germany, not Denmark."],["The capybara is the world’s largest member of which animal group?","Rodents","Marsupials","Weasels","Primates","Capybaras are great swimmers and can stay underwater for several minutes."],["The dog in the famous Doge meme is which Japanese breed?","Shiba Inu","Akita","Corgi","Chow Chow","The dog behind the meme was a rescue named Kabosu."],["What is the term for the way bats and dolphins use sound to navigate and hunt?","Echolocation","Triangulation","Bioluminescence","Magnetoreception","Some blind people have learned to get around with tongue clicks in a similar way."],["Rhino horns are made of which protein, the same one found in your hair and fingernails?","Keratin","Collagen","Elastin","Casein","Unlike a cow’s horn, a rhino’s horn has no bone inside it."],["The dancing hero of Happy Feet belongs to which species, the largest of all penguins?","Emperor penguin","King penguin","Adelie penguin","Gentoo penguin","Emperor penguin dads balance the egg on their feet through the Antarctic winter."],["King Julien from the Madagascar movies is what kind of animal?","Lemur","Meerkat","Marmoset","Mongoose","Lemurs are native only to the island of Madagascar."],["What is the name for an intense fear of spiders?","Arachnophobia","Agoraphobia","Claustrophobia","Acrophobia","It is also the title of a 1990 movie about a town overrun by spiders."],["Silk fabric is traditionally made from the cocoons of which insect?","Silkworm","Tent caterpillar","Weaver ant","Lacewing","Silkworms are picky eaters that feed almost entirely on mulberry leaves."]],"medium":[["Dory from Finding Nemo is which kind of real fish?","Blue tang","Parrotfish","Butterflyfish","Triggerfish","Blue tangs belong to the surgeonfish family, named for the sharp spines near the tail."],["Thanks to genetics, calico cats are almost always what?","Female","Male","Deaf","Blue-eyed","The genes for orange and black fur are carried on the X chromosome."],["Which animal is the only mammal covered in true scales?","Pangolin","Armadillo","Aardvark","Porcupine","A frightened pangolin rolls itself into a tight armored ball."],["Which Wisconsin backyard visitor is the only marsupial native to the United States?","Opossum","Raccoon","Woodchuck","Porcupine","A mother opossum carries her babies on her back once they outgrow the pouch."],["What is the top part of a turtle’s shell called?","Carapace","Plastron","Mantle","Thorax","The flat underside of the shell is called the plastron."],["What does the word dinosaur literally mean?","Terrible lizard","Giant reptile","Ancient dragon","Thunder beast","The name was coined in the 1840s by British scientist Richard Owen."],["Which noisy insects are famous for broods that emerge only every 13 or 17 years?","Cicadas","Crickets","Katydids","Mayflies","Both 13 and 17 are prime numbers, which may help the broods dodge predators."],["Which marine mammal floats on its back and cracks open shellfish with a rock?","Sea otter","Harbor seal","Manatee","Walrus","Sea otters have the densest fur of any animal."],["A peacock is a male. What is the correct name for the species as a whole?","Peafowl","Peahen","Pheasant","Guineafowl","The females are peahens, and the babies are called peachicks."],["Under all that white-looking fur, what color is a polar bear’s skin?","Black","White","Pink","Gray","Each hair is actually clear and hollow, so the coat only looks white."]],"hard":[["What is the colorful collective noun for a group of flamingos?","Flamboyance","Extravagance","Parade","Pageant","Flamingos often rest standing on one leg, which may help them save body heat."],["Which Arctic shark can live for centuries, longer than any other known vertebrate?","Greenland shark","Basking shark","Goblin shark","Nurse shark","Scientists estimated its age by studying the lenses of its eyes."],["Dalmatian puppies are born what color?","Pure white","Solid black","Fully spotted","Light gray","Their famous spots begin to show up during the first few weeks of life."],["Which mammal is Wisconsin’s official state wildlife animal?","White-tailed deer","Black bear","Gray wolf","Red fox","It raises the white underside of its tail like a flag when it is alarmed."],["In which geologic period did the first dinosaurs appear?","Triassic","Jurassic","Cretaceous","Permian","The earliest dinosaurs lived on a single supercontinent called Pangaea."],["What is the scientific study of insects called?","Entomology","Etymology","Ornithology","Herpetology","It is often mixed up with etymology, the study of where words come from."],["Which arachnids are famous for glowing blue-green under ultraviolet light?","Scorpions","Tarantulas","Ticks","Mites","Baby scorpions ride on their mother’s back until their first molt."],["Which fish, thought extinct since the age of dinosaurs, was found alive off South Africa in 1938?","Coelacanth","Lungfish","Hagfish","Arapaima","Its fleshy fins make it a closer cousin of four-legged animals than of most fish."],["Which New Zealand reptile looks like a lizard but is the last survivor of its own ancient order?","Tuatara","Gecko","Skink","Goanna","A tuatara has a light-sensing third eye on top of its head."],["Which bird has the longest wingspan of any living bird?","Wandering albatross","Andean condor","Trumpeter swan","Marabou stork","It can glide for hours over the ocean without flapping its wings."]]},"sci":{"easy":[["Which organ produces insulin?","The pancreas","The liver","The gallbladder","The spleen","Insulin was first used to treat a person with diabetes in 1922."],["What do forecasters call how cold it feels once the wind is factored in?","Wind chill","Dew point","Heat index","Frost line","Wind strips away the thin layer of warm air next to your skin."],["What does GPS stand for?","Global Positioning System","Global Pathfinding Service","General Position Satellite","Geographic Pinpoint System","A receiver needs signals from at least four satellites to pin down its position."],["What kind of medicine fights bacterial infections but does nothing against viruses?","Antibiotics","Antihistamines","Antacids","Anesthetics","That is why they will not cure a cold or the flu."],["Which physicist wrote the bestseller A Brief History of Time?","Stephen Hawking","Neil deGrasse Tyson","Richard Feynman","Brian Greene","He voiced himself on The Simpsons and appeared on The Big Bang Theory."],["A microwave oven heats food mainly by jiggling molecules of what?","Water","Salt","Starch","Protein","The idea came after a radar engineer noticed a candy bar melting in his pocket."],["What was the ancient supercontinent that held nearly all of Earth’s land called?","Pangaea","Atlantis","Eurasia","Zealandia","South America and Africa still look like puzzle pieces that once fit together."],["In electricity, what does AC stand for?","Alternating current","Active current","Amplified charge","Automatic circuit","The other kind is DC, or direct current, which is what batteries supply."],["What is the everyday name for the bone doctors call the patella?","Kneecap","Collarbone","Shoulder blade","Tailbone","Babies are born with kneecaps of soft cartilage that hardens into bone later."]],"medium":[["What is the largest artery in the human body?","The aorta","The carotid artery","The femoral artery","The pulmonary artery","It carries oxygen-rich blood out of the heart’s left ventricle."],["Which climate pattern, Spanish for the boy, warms the tropical Pacific every few years?","El Niño","La Niña","El Norte","Sirocco","Peruvian fishermen named it for the Christ child because it shows up near Christmas."],["In web design, what does HTML stand for?","HyperText Markup Language","HighText Machine Language","Hyperlink Text Mode Language","Home Tool Markup Language","HTML gives a web page its structure, while CSS handles the styling."],["An MRI scanner makes its images using radio waves and powerful what?","Magnets","Lasers","X-rays","Sound waves","The M in MRI stands for magnetic, and the scan uses no X-rays at all."],["Which naturalist sailed around the world on HMS Beagle in the 1830s?","Charles Darwin","Alfred Russel Wallace","Alexander von Humboldt","Joseph Banks","The voyage was planned for two years but lasted almost five."],["What compound gives chili peppers their heat?","Capsaicin","Caffeine","Piperine","Menthol","Capsaicin dissolves in fat, so milk soothes the burn better than water."],["What is the horseshoe-shaped zone of volcanoes around the Pacific Ocean called?","The Ring of Fire","The Rim of Flame","The Circle of Ash","The Belt of Thunder","Most of the world’s earthquakes strike along it."],["What do gardeners call a plant that comes back year after year?","A perennial","An annual","A biennial","A seedling","The word comes from Latin for lasting through the years."]],"hard":[["Which pea-sized gland at the base of the brain is nicknamed the master gland?","The pituitary gland","The thyroid gland","The adrenal gland","The pineal gland","It releases growth hormone, which helps control how tall you grow."],["What are the fast, high-altitude rivers of air that steer weather systems called?","Jet streams","Trade winds","Doldrums","Sea breezes","Planes flying east often ride them to save time and fuel."],["Which mathematician is often called the first computer programmer for her 1840s notes?","Ada Lovelace","Grace Hopper","Katherine Johnson","Hedy Lamarr","She was the daughter of the poet Lord Byron."],["Which English doctor’s 1796 smallpox experiment made him the pioneer of vaccination?","Edward Jenner","Louis Pasteur","Joseph Lister","William Harvey","The word vaccine comes from vacca, Latin for cow, because he used cowpox."],["Which Russian chemist published the first widely recognized periodic table in 1869?","Dmitri Mendeleev","Ivan Pavlov","Mikhail Lomonosov","Andrei Sakharov","He left gaps for elements nobody had found yet and predicted their properties."],["Which browning reaction, named for a French chemist, gives seared steak its flavor?","The Maillard reaction","The Pasteur reaction","The Lavoisier reaction","The Curie reaction","It also browns toast, roasted coffee and the crust of bread."],["Marble forms when heat and pressure transform which rock?","Limestone","Sandstone","Shale","Granite","Limestone itself is often built from the shells of ancient sea creatures."],["Which law of physics says energy cannot be created or destroyed?","First law of thermodynamics","Second law of thermodynamics","Newton’s third law of motion","Third law of thermodynamics","It is why a perpetual motion machine that makes free energy can never work."],["Which warm Atlantic current flows up the US East Coast and on toward Europe?","The Gulf Stream","The Humboldt Current","The Kuroshio Current","The Labrador Current","Benjamin Franklin published one of the first charts of it in the 1700s."]]},"space":{"easy":[["Which world was reclassified from planet to dwarf planet in 2006?","Pluto","Titan","Europa","Vesta","NASA’s New Horizons flew past it in 2015 and found a giant heart-shaped region."],["What is the name of the giant stainless steel rocket SpaceX is building for trips to Mars?","Starship","Falcon Heavy","New Glenn","Atlas V","It is the tallest and most powerful rocket ever flown."],["Which 2014 Christopher Nolan film sends astronauts through a wormhole near Saturn?","Interstellar","Gravity","Ad Astra","Arrival","Physicist Kip Thorne advised on the film’s black hole."],["What does ISS stand for?","International Space Station","Inner Solar System","International Star Survey","Interstellar Space Ship","People have lived aboard it without a break since November 2000."],["What do you call the phase when the Moon cannot be seen from Earth?","New moon","Full moon","Blue moon","Harvest moon","It happens when the Moon is between Earth and the Sun."],["In the movie The Martian, on which planet is Matt Damon’s character stranded?","Mars","Venus","The Moon","Titan","Author Andy Weir first posted the story chapter by chapter on his website."],["Which billionaire founded the rocket company Blue Origin?","Jeff Bezos","Elon Musk","Richard Branson","Bill Gates","Bezos rode his own New Shepard rocket to the edge of space in July 2021."],["What was the first artificial satellite, launched by the Soviet Union in 1957?","Sputnik","Explorer","Vostok","Soyuz","Sputnik was a beeping metal ball about the size of a beach ball."],["In 2019, astronomers released the first-ever picture of what?","A black hole","The edge of the universe","A star being born","Life on Mars","The black hole sits in the galaxy M87, about 55 million light-years away."],["Which planet is named after the Roman god of war?","Mars","Jupiter","Mercury","Saturn","Its two moons are named for the sons of Ares, the Greek god of war."]],"medium":[["Which NASA rover landed on Mars in August 2012?","Curiosity","Opportunity","Perseverance","Spirit","It was lowered to the surface on cables by a rocket-powered sky crane."],["Which element is the main fuel the Sun fuses to make its energy?","Hydrogen","Helium","Oxygen","Carbon","The fusion makes helium, an element first detected in sunlight before on Earth."],["What is the most common type of star in the Milky Way?","Red dwarf","Yellow dwarf","Red giant","White dwarf","Red dwarfs are so dim that none can be seen with the naked eye."],["Which NASA mission slammed a spacecraft into an asteroid in 2022 to change its path?","DART","OSIRIS-REx","Dawn","Juno","It was the first test of a way to protect Earth from an asteroid."],["Which dwarf planet is the largest object in the asteroid belt?","Ceres","Eris","Vesta","Makemake","Ceres was called a planet for about 50 years after its discovery in 1801."],["What invisible stuff is thought to make up about 85 percent of the matter in the universe?","Dark matter","Antimatter","Dark energy","Plasma","Nobody has ever detected it directly."],["Which Apollo mission was called a successful failure after an oxygen tank exploded?","Apollo 13","Apollo 1","Apollo 11","Apollo 17","All three astronauts made it home using the lunar module as a lifeboat."],["Which SpaceX capsule carries astronauts to the space station?","Crew Dragon","Starliner","Orion","Soyuz","Its first flight with astronauts aboard was in May 2020."],["Which dwarf planet did the New Horizons probe fly past in 2015?","Pluto","Ceres","Eris","Makemake","Its photos showed a giant heart-shaped plain of ice on the surface."],["What is the name of the line, about 62 miles up, where space is often said to begin?","The Kármán line","The ozone layer","The Van Allen belt","The heliopause","It is named for the engineer Theodore von Kármán."]],"hard":[["Which probe, launched in 1977, became the first craft to reach interstellar space?","Voyager 1","Voyager 2","Pioneer 10","Cassini","It carries a golden record of Earth’s sounds and music for anyone who finds it."],["What is the name of the boundary where the Sun’s wind gives way to interstellar space?","The heliopause","The Oort cloud","The Kuiper cliff","The bow line","Both Voyager probes have crossed it."],["Which astronomer is credited with showing in 1929 that the universe is expanding?","Edwin Hubble","Carl Sagan","Fred Hoyle","Johannes Kepler","He also proved that other galaxies exist beyond the Milky Way."],["Which moon of Saturn shoots geysers of water ice from its south pole?","Enceladus","Titan","Mimas","Europa","The geysers feed one of the rings around the planet."],["What unit, about 93 million miles, equals the average distance from Earth to the Sun?","Astronomical unit","Light-year","Parsec","League","Neptune is about 30 of them from the Sun."],["Which moon of Saturn has a thick atmosphere and lakes of liquid methane?","Titan","Enceladus","Europa","Triton","The Huygens probe landed on Titan in 2005."],["Who was the first Black woman in space, flying aboard Endeavour in 1992?","Mae Jemison","Sally Ride","Eileen Collins","Peggy Whitson","Jemison later appeared in an episode of Star Trek: The Next Generation."],["What is the name of the supermassive black hole at the center of the Milky Way?","Sagittarius A*","Cygnus X-1","Messier 87","Centaurus A","It has about four million times the mass of the Sun."],["Which is the only spacecraft to have flown past Uranus and Neptune?","Voyager 2","Voyager 1","Pioneer 10","Cassini","It passed Uranus in 1986 and Neptune in 1989."],["What nickname is given to the zone around a star where a planet could have liquid water?","The Goldilocks zone","The Twilight zone","The green belt","The Kuiper belt","The name fits because it is not too hot and not too cold."]]},"world":{"easy":[["In Finding Nemo, Nemo ends up in a dentist’s fish tank in which city?","Sydney","Melbourne","Auckland","Honolulu","The real Sydney Harbour is home to the sail-shaped Sydney Opera House."],["The Burj Khalifa skyscraper towers over which desert city?","Dubai","Doha","Abu Dhabi","Riyadh","Tom Cruise climbed the outside of the Burj Khalifa for a Mission: Impossible movie."],["The musical Mamma Mia! takes place on a sunny island in which country?","Greece","Italy","Spain","Croatia","Greece has thousands of islands and islets, but most of them have nobody living on them."],["What is the capital of Thailand?","Bangkok","Phuket","Hanoi","Manila","Bangkok’s full ceremonial name is one of the longest place names in the world."],["The giant Christ the Redeemer statue looks out over which city?","Rio de Janeiro","Mexico City","Sao Paulo","Lima","The statue’s arms stretch 92 feet from fingertip to fingertip."],["People say gesundheit after a sneeze. Which language is the word from?","German","Dutch","Swedish","Polish","Gesundheit simply means health."],["Which country is home to the original Oktoberfest?","Germany","Austria","Belgium","Czechia","Despite its name, most of the festival takes place in September."],["Which Asian city-state is famous for the Marina Bay Sands hotel and strict cleanliness laws?","Singapore","Hong Kong","Macau","Brunei","Selling chewing gum has been restricted there since 1992."],["Which Mexican resort city on the Yucatán Peninsula is known for its spring break beaches?","Cancún","Acapulco","Cabo San Lucas","Tijuana","It was a tiny fishing village until the 1970s."],["Which country gave the world kimchi, Samsung and Squid Game?","South Korea","Japan","China","Vietnam","About half of its people live in or around the capital."]],"medium":[["Disney’s Frozen borrowed its fjords and wooden churches from which country?","Norway","Sweden","Finland","Iceland","Arendelle is named after Arendal, a real town on Norway’s coast."],["Which city, once called Constantinople, is spread across both Europe and Asia?","Istanbul","Athens","Cairo","Budapest","Ferries and bridges cross the Bosphorus Strait between the city’s two halves."],["Gaudi’s towering church, the Sagrada Familia, rises over which city?","Barcelona","Madrid","Lisbon","Seville","Work on the church began back in 1882."],["What is the capital of Argentina, a city famous for the tango?","Buenos Aires","Santiago","Montevideo","Lima","The city’s name means good airs or fair winds in Spanish."],["In 2021 a giant container ship got stuck sideways and blocked which canal?","Suez Canal","Panama Canal","Erie Canal","Kiel Canal","The canal links the Mediterranean Sea to the Red Sea across Egypt."],["What is the capital of Egypt?","Cairo","Alexandria","Giza","Luxor","It is the largest city in the Arab world."],["Which country grows more coffee than any other?","Brazil","Colombia","Ethiopia","Vietnam","It has been the top producer for more than 150 years."],["Which country has more islands than any other?","Sweden","Indonesia","Philippines","Canada","It has well over 200,000, though people live on fewer than a thousand."],["Which river runs through the middle of Paris?","The Seine","The Loire","The Rhône","The Thames","Notre-Dame Cathedral stands on an island in it."],["Machu Picchu, the mountaintop city of the Inca, is in which country?","Peru","Bolivia","Chile","Ecuador","It sat almost unknown to the outside world until 1911."]],"hard":[["Paradise Falls in Pixar’s Up was inspired by Angel Falls in which country?","Venezuela","Brazil","Peru","Bolivia","Angel Falls is named for Jimmie Angel, a pilot who flew over it in 1933."],["What is the capital of New Zealand?","Wellington","Auckland","Christchurch","Queenstown","Wellington is nicknamed Windy Welly for its strong sea winds."],["What is the capital of Turkey?","Ankara","Istanbul","Izmir","Antalya","Ankara replaced Istanbul as the capital in 1923."],["Which desert in Chile is so dry that NASA has tested Mars rovers there?","Atacama Desert","Patagonian Desert","Namib Desert","Kalahari Desert","Parts of the Atacama can go years without a single drop of rain."],["Which narrow strait separates Spain from Morocco?","Strait of Gibraltar","Bosphorus Strait","Strait of Hormuz","Strait of Messina","At its narrowest, Europe and Africa are less than ten miles apart there."],["Haiti and the Dominican Republic share which Caribbean island?","Hispaniola","Puerto Rico","Barbados","Trinidad","Columbus landed on Hispaniola during his first voyage in 1492."],["Which Norwegian explorer led the first team to reach the South Pole?","Roald Amundsen","Robert Falcon Scott","Ernest Shackleton","Fridtjof Nansen","Amundsen’s team reached the pole in December 1911 using skis and sled dogs."],["What is the capital of Switzerland?","Bern","Zurich","Geneva","Basel","The city’s name and its coat of arms both come from the bear."],["Which small country is entirely surrounded by South Africa?","Lesotho","Eswatini","Botswana","Malawi","The whole country sits more than 4,500 feet above sea level."],["Which lake in Siberia is the deepest in the world?","Lake Baikal","Lake Victoria","Lake Titicaca","Lake Superior","It holds about a fifth of all the fresh surface water on Earth."]]},"usa":{"easy":[["The Office is set at a paper company in Scranton, in which state?","Pennsylvania","New Jersey","Delaware","Connecticut","Scranton is nicknamed the Electric City for its early electric streetcars."],["Parks and Recreation is set in the made-up town of Pawnee in which state?","Indiana","Illinois","Kansas","Nebraska","People from Indiana are called Hoosiers, and no one is sure why."],["Disney’s The Princess and the Frog is set in which jazz-loving city?","New Orleans","Savannah","Nashville","Charleston","New Orleans is the birthplace of jazz and of trumpeter Louis Armstrong."],["The Twilight books made rainy Forks famous. Which state is it in?","Washington","Oregon","Maine","Alaska","Forks sits on the Olympic Peninsula, right next to a real rainforest."],["Which Florida city is home to South Beach and Little Havana?","Miami","Tampa","Orlando","Jacksonville","It is the only major U.S. city founded by a woman, Julia Tuttle."],["On which night of the week is a fish fry a Wisconsin tradition?","Friday","Sunday","Wednesday","Saturday","The classic plate comes with coleslaw, rye bread and a potato pancake."],["Which state is home to both the Grand Ole Opry and Graceland?","Tennessee","Kentucky","Georgia","Alabama","Nashville is in the middle of the state and Memphis is on its western edge."],["Which Chicago park is home to the giant mirrored sculpture nicknamed The Bean?","Millennium Park","Grant Park","Lincoln Park","Jackson Park","The sculpture is officially named Cloud Gate."],["Which U.S. city is nicknamed the Big Apple?","New York City","Chicago","Los Angeles","Boston","The nickname was made popular by a horse racing writer in the 1920s."],["Which Wisconsin city is known as Brew City?","Milwaukee","Madison","Green Bay","Kenosha","Miller, Pabst, Schlitz and Blatz were all brewed there."]],"medium":[["High School Musical’s East High is in which New Mexico city?","Albuquerque","Santa Fe","Roswell","Las Cruces","The movie was actually filmed at a real East High School in Salt Lake City."],["Radiator Springs in Pixar’s Cars sits on which famous U.S. highway?","Route 66","Route 101","Interstate 80","Lincoln Highway","Route 66 ran from Chicago to Santa Monica, California."],["The giant General Sherman Tree stands in which California national park?","Sequoia","Redwood","Yosemite","Joshua Tree","General Sherman is thought to be more than 2,000 years old."],["In Hawaii, what does the word mahalo mean?","Thank you","Goodbye","Welcome","Family","Visitors often see mahalo on trash cans and wrongly guess it means trash."],["Cars have been banned for more than a century on which Michigan island?","Mackinac Island","Beaver Island","Belle Isle","Drummond Island","People get around Mackinac by horse, bike or on foot, and fudge shops are everywhere."],["A Wisconsin old fashioned is traditionally made with which spirit?","Brandy","Bourbon","Rum","Gin","Wisconsin drinks far more brandy than any other state."],["What is the capital of Florida?","Tallahassee","Miami","Orlando","Tampa","It was picked because it sat halfway between St. Augustine and Pensacola."],["Which U.S. territory in the Caribbean has San Juan as its capital?","Puerto Rico","Guam","U.S. Virgin Islands","American Samoa","People born there are U.S. citizens."],["Which California valley holds the record for the hottest air temperature on Earth?","Death Valley","Mojave Valley","Coachella Valley","Imperial Valley","The record, 134 degrees, was set in 1913."],["Which national park, created in 1872, was the first in the world?","Yellowstone","Yosemite","Grand Canyon","Sequoia","Most of the park lies in Wyoming, with slivers in Montana and Idaho."]],"hard":[["Lilo & Stitch is set on which Hawaiian island?","Kauai","Oahu","Maui","Molokai","Kauai is nicknamed the Garden Isle for its lush green cliffs and valleys."],["Which is the only U.S. state whose flag is not a rectangle?","Ohio","Maryland","Hawaii","New Mexico","Ohio’s flag is a swallowtail shape called a burgee."],["What is the hilly corner of southwest Wisconsin that the glaciers missed called?","The Driftless Area","The Kettle Moraine","The Central Sands","The Northwoods","Drift is the rock and soil glaciers leave behind, and this region has none."],["Which Wisconsin village is nicknamed America’s Little Switzerland?","New Glarus","Mount Horeb","Monroe","Stoughton","It was settled in 1845 by immigrants from the Swiss canton of Glarus."],["Which is the only U.S. state with a one-syllable name?","Maine","Ohio","Utah","Iowa","It is also the easternmost state in the lower 48."],["Which U.S. state capital sits at the highest elevation?","Santa Fe","Denver","Cheyenne","Salt Lake City","It is about 7,000 feet above sea level."],["What is the capital of Kentucky?","Frankfort","Louisville","Lexington","Bowling Green","It is one of the smallest state capitals in the country."],["Which Wisconsin town calls itself the Troll Capital of the World?","Mount Horeb","New Glarus","Stoughton","Mineral Point","Carved wooden trolls line its main street, known as the Trollway."],["Which state has the longest coastline?","Alaska","Florida","California","Hawaii","Alaska has more coastline than all the other states combined."],["Which U.S. state capital has the smallest population?","Montpelier","Pierre","Juneau","Augusta","Montpelier, Vermont, has fewer than 9,000 residents."]]},"history":{"easy":[["Which social network did Mark Zuckerberg launch from his Harvard dorm room in 2004?","Facebook","Myspace","Twitter","LinkedIn","It began as TheFacebook and was open only to Harvard students."],["From which country did the United States buy the Louisiana Territory in 1803?","France","Spain","Russia","Mexico","The deal cost about $15 million and roughly doubled the size of the country."],["What Roman arena, opened in the year 80, hosted gladiator games for about 50,000 fans?","The Colosseum","The Pantheon","The Roman Forum","The Acropolis","Its opening was celebrated with 100 days of games."],["What barrier that had split a German city for 28 years was opened in November 1989?","The Berlin Wall","The Maginot Line","The Siegfried Line","The Brandenburg Gate","Pieces of the wall are now displayed in museums around the world."],["Which English novelist wrote Pride and Prejudice and Emma?","Jane Austen","Charlotte Bronte","Mary Shelley","George Eliot","Her first novel was published anonymously, credited only to A Lady."],["Which U.S. space agency was created in 1958, the year after Sputnik launched?","NASA","NOAA","ESA","SETI","NASA officially opened for business on October 1, 1958."],["Who founded Microsoft with his childhood friend Paul Allen in 1975?","Bill Gates","Steve Jobs","Steve Wozniak","Larry Ellison","Microsoft’s first product was a version of the BASIC programming language."],["Which French queen is wrongly said to have told the hungry poor to eat cake?","Marie Antoinette","Catherine de Medici","Empress Josephine","Eleanor of Aquitaine","The line appeared in a book written when she was still a child in Austria."],["Which Japanese company released the Game Boy in 1989?","Nintendo","Sega","Sony","Atari","Nintendo started out in 1889 as a maker of playing cards."],["Which Wisconsin NFL team, founded in 1919, was named for a meat-packing company?","The Green Bay Packers","The Milwaukee Badgers","The Racine Legion","The Kenosha Maroons","The Indian Packing Company paid for the team’s first uniforms."]],"medium":[["In what year did Apple release the first iPhone?","2007","2001","2004","2010","Steve Jobs pitched it as an iPod, a phone and an internet device in one."],["The first video ever uploaded to YouTube showed a co-founder visiting what kind of place?","A zoo","A beach","An airport","A skate park","The 19-second clip, called Me at the zoo, was posted in April 2005."],["The Americas are named after which Italian explorer?","Amerigo Vespucci","Christopher Columbus","Giovanni da Verrazzano","John Cabot","A German mapmaker first printed the name America on a map in 1507."],["Which president had been a peanut farmer in Georgia before taking office in 1977?","Jimmy Carter","Gerald Ford","Lyndon B. Johnson","Harry S. Truman","He was awarded the Nobel Peace Prize in 2002."],["Which Spanish artist helped invent Cubism in the early 1900s?","Pablo Picasso","Salvador Dali","Joan Miro","Francisco Goya","His full baptized name is a long string of names honoring saints and relatives."],["In 1996, a sheep became the first mammal cloned from an adult cell. What was her name?","Dolly","Molly","Daisy","Bessie","She was named after the country singer Dolly Parton."],["Which English king was forced to seal the Magna Carta in 1215?","King John","King Richard I","King Henry II","King Edward I","He is the villain in most Robin Hood stories."],["Which Wisconsin-born architect designed Fallingwater and New York’s Guggenheim Museum?","Frank Lloyd Wright","Louis Sullivan","Frank Gehry","Ludwig Mies van der Rohe","His home and studio near Spring Green, Wisconsin, is called Taliesin."],["What explosive did Alfred Nobel invent before his fortune funded the Nobel Prizes?","Dynamite","Gunpowder","TNT","Nitroglycerin","Nobel patented it in 1867 and held 355 patents in all."],["Which U.S. holiday on November 11 was originally called Armistice Day?","Veterans Day","Memorial Day","Patriot Day","Flag Day","It was renamed in 1954 to honor veterans of all American wars."]],"hard":[["Which president served only about a month in office in 1841?","William Henry Harrison","Zachary Taylor","James A. Garfield","John Tyler","His grandson Benjamin Harrison became president in 1889."],["Which Norse explorer reached North America around the year 1000?","Leif Erikson","Harald Hardrada","Ragnar Lothbrok","Cnut the Great","He called the place where he landed Vinland."],["Which Roman emperor ordered a 73-mile wall built across northern Britain?","Hadrian","Nero","Augustus","Trajan","Building began around the year 122."],["Who is often called the first computer programmer for her 1840s notes on Charles Babbage’s machine?","Ada Lovelace","Grace Hopper","Marie Curie","Florence Nightingale","She was the daughter of the poet Lord Byron."],["Which French sculptor created The Thinker?","Auguste Rodin","Edgar Degas","Henri Matisse","Paul Cezanne","The seated figure was first meant to represent the poet Dante."],["What was the first American satellite, launched in January 1958?","Explorer 1","Vanguard 1","Pioneer 1","Telstar 1","Its instruments helped discover the Van Allen radiation belts around Earth."],["Henry VIII and Elizabeth I both belonged to which English royal house?","The House of Tudor","The House of Stuart","The House of Windsor","The House of York","The Tudors ruled England from 1485 to 1603."],["Before Madison, which small town hosted Wisconsin Territory’s first capitol in 1836?","Belmont","Mineral Point","Prairie du Chien","Portage","Lawmakers met there for just 46 days and chose Madison as the permanent capital."],["Which music file-sharing service, launched in 1999, was named after its teenage creator’s nickname?","Napster","LimeWire","Kazaa","Morpheus","Shawn Fanning built it while he was a college freshman in Boston."],["Which 1776 pamphlet by Thomas Paine urged the American colonies to declare independence?","Common Sense","Poor Richard’s Almanack","The Federalist Papers","Civil Disobedience","Paine first published it anonymously in January 1776."]]},"food":{"easy":[["Which spirit is the base of a classic margarita?","Tequila","Rum","Vodka","Gin","Tequila is made from the blue agave plant."],["Which Japanese noodle soup is a college dorm staple in its instant form?","Ramen","Udon","Soba","Somen","The instant version was invented in Japan in 1958 by Momofuku Ando."],["Which chain created the Crunchwrap Supreme?","Taco Bell","Chipotle","Del Taco","Qdoba","The chain is named after its founder, Glen Bell."],["Which countertop appliance uses fast-moving hot air to crisp food with little oil?","Air fryer","Slow cooker","Rice cooker","Pressure cooker","It is really just a small, powerful convection oven."],["Which herb tastes like soap to some people because of their genes?","Cilantro","Parsley","Dill","Tarragon","The plant’s dried seeds are sold as the spice coriander."],["Which fizzy, tangy drink is made by fermenting sweetened tea?","Kombucha","Kefir","Horchata","Yerba mate","The rubbery culture that ferments it is called a SCOBY."],["Which meal is a Friday night tradition at taverns and supper clubs across Wisconsin?","Fish fry","Prime rib","Pot roast","Chili supper","It usually comes with coleslaw, rye bread and potato pancakes or fries."],["Which Italian appetizer is grilled bread rubbed with garlic and often topped with tomatoes?","Bruschetta","Focaccia","Caprese","Carpaccio","In Italian the ch sounds like a k, so it is said broo-SKET-ta."],["Which bright green powder made from ground tea leaves flavors lattes and desserts?","Matcha","Spirulina","Moringa","Pandan","It is whisked into hot water in the traditional Japanese tea ceremony."],["Zoodles are noodles made by spiral-cutting which vegetable?","Zucchini","Eggplant","Celery","Asparagus","To a botanist it is a fruit, since it grows from the plant’s flower."]],"medium":[["Which coffee drink is simply espresso with hot water added?","Americano","Macchiato","Cortado","Mocha","One story says American soldiers in Italy watered down espresso to taste like home."],["Which brandy cocktail, ordered sweet or sour, is the signature drink of Wisconsin supper clubs?","Old fashioned","Mojito","Martini","Cosmopolitan","Most of the country makes it with whiskey, but Wisconsin prefers brandy."],["Which cooking method seals food in a bag and cooks it slowly in a water bath?","Sous vide","Braising","Poaching","Steaming","The name is French for under vacuum."],["Which buttery, lemony sauce is poured over eggs Benedict?","Hollandaise","Alfredo","Marinara","Remoulade","It is made by whisking melted butter into warm egg yolks."],["A chipotle is which pepper after it has been dried and smoked?","Jalapeño","Habanero","Poblano","Serrano","A dried poblano gets a new name too: the ancho chile."],["Sheboygan, Wisconsin, proudly calls itself the world capital of which food?","Bratwurst","Cheese curds","Summer sausage","Smoked whitefish","The local style is served on a round hard roll, often two to a bun."],["Which burger chain’s not-so-secret menu includes Animal Style fries?","In-N-Out Burger","Five Guys","Shake Shack","Whataburger","It opened in 1948 as a drive-thru stand in Baldwin Park, California."],["The banh mi sandwich, served on a crusty baguette, comes from which country?","Vietnam","Thailand","Cambodia","Philippines","The baguette arrived there during French colonial rule."],["Which Hawaiian dish of cubed raw fish became a popular build-your-own bowl?","Poke","Ceviche","Sashimi","Tartare","In Hawaiian the word means to slice or cut crosswise."],["Which Italian dessert of coffee-soaked ladyfingers has a name meaning pick me up?","Tiramisu","Panna cotta","Cannoli","Affogato","Its creamy layers are made with mascarpone cheese."]],"hard":[["Which chemical reaction between amino acids and sugars gives seared steak its browned flavor?","Maillard reaction","Caramelization","Fermentation","Emulsification","It is named for a French chemist who described it in 1912."],["Traditional prosciutto is made from which part of the pig?","Hind leg","Belly","Shoulder","Cheek","Prosciutto di Parma is cured with nothing but salt, air and time."],["Ghee, a staple of Indian cooking, is a form of what?","Clarified butter","Coconut oil","Mustard oil","Strained yogurt","With the milk solids removed, it can take much higher heat without burning."],["Which Korean dish has a name that means mixed rice?","Bibimbap","Bulgogi","Japchae","Tteokbokki","It is often served sizzling in a hot stone bowl called a dolsot."],["Which Japanese kitchen knife has a name meaning three virtues?","Santoku","Nakiri","Gyuto","Deba","The three are said to be slicing, dicing and mincing, or else meat, fish and vegetables."],["Which French mother sauce is made from milk thickened with butter and flour?","Béchamel","Velouté","Espagnole","Bordelaise","Stir in cheese and it becomes Mornay sauce, the base of mac and cheese."],["Which hearty stew, cooked in giant kettles at fundraisers, is a Green Bay area tradition?","Booyah","Burgoo","Goulash","Cioppino","A big batch is stirred with a paddle and simmers for many hours."],["Which oval, filled Danish pastry from Racine is the official state pastry of Wisconsin?","Kringle","Strudel","Kolache","Stollen","It was named the official state pastry in 2013."],["The Greek dip tzatziki is built on a base of what?","Yogurt","Sour cream","Tahini","Feta cheese","Cucumber, garlic and olive oil are stirred in."],["Which process of carefully heating and cooling chocolate gives it shine and a clean snap?","Tempering","Proofing","Rendering","Curing","Skip this step and chocolate can set dull and streaky."]]},"riddles":{"easy":[["A man pushes his car up to a hotel and at once knows he is bankrupt. What is going on?","He is playing Monopoly","His car ran out of gas","He lost his wallet","The hotel is far too fancy","Landing your token on a rival’s hotel in Monopoly can wipe you out."],["Does England have a 4th of July?","Yes, right after July 3rd","No, only America does","No, it skips to the 5th","Yes, but it falls in August","Every calendar has a July 4th, even where it is not a holiday."],["A man asks a waiter for water. The waiter shouts BOO instead, and the man thanks him. Why?","The man had hiccups","The man was very thirsty","The waiter was his brother","The man was hard of hearing","The sudden scare cured his hiccups, so he no longer needed the water."],["What has a heart that never beats?","An artichoke","A carrot","A turnip","A radish","The tender center of an artichoke is called its heart."],["What kind of cheese is made backward?","Edam","Brie","Gouda","Feta","Edam is the word made spelled backward."],["Thirty white horses stand on a red hill. They champ, they stamp, then they stand still. What are they?","Teeth","Piano keys","Sheep","Clouds","The white horses are your teeth, and the red hill is your gums."],["Amy is Bo’s sister. Cara is Bo’s mother. Dan is Cara’s father. What is Amy to Dan?","His granddaughter","His niece","His daughter","His sister","Amy is the daughter of Cara, who is Dan’s daughter."],["A man is 5 foot 10, wears size 13 shoes and works behind a butcher counter. What does he weigh?","Meat","About 180 pounds","About 220 pounds","His shoes","A butcher spends the day weighing meat for customers."],["What loses its head every morning and gets it back every night?","A pillow","A blanket","An alarm clock","A lamp","Your head leaves the pillow when you get up and returns at bedtime."],["What is black when you buy it, red when you use it and gray when you throw it away?","Charcoal","Firewood","Lamp oil","Chalk","Charcoal glows red as it burns and ends up as gray ash."]],"medium":[["A bat and a ball cost $1.10 together. The bat costs $1 more than the ball. How much is the ball?","5 cents","10 cents","1 cent","15 cents","A 5-cent ball and a $1.05 bat add up to exactly $1.10."],["A lily patch doubles every day and covers the whole pond on day 48. On what day was the pond half covered?","Day 47","Day 24","Day 12","Day 46","Because it doubles daily, it was half as big just one day earlier."],["What is 3/7 chicken, 2/3 cat and 2/4 goat?","Chicago","Calgary","Chattanooga","Cancun","Take CHI from chicken, CA from cat and GO from goat."],["A woman has 7 children, and half of them are boys. How is that possible?","All of them are boys","One of them is a baby","Two of them are twins","One of them is a stepchild","The other half are boys as well."],["Brothers and sisters I have none, but that man’s father is my father’s son. Who is that man?","My son","My father","Myself","My nephew","My father’s only son is me, so I am that man’s father."],["What is the only number whose name has as many letters as its value?","Four","Five","Three","Six","Four has exactly four letters, and no other English number matches itself."],["A house has four walls that all face south. A bear walks past the window. What color is the bear?","White","Brown","Black","Golden","Every wall can face south only at the North Pole, where polar bears live."],["How many people must be in a room to be certain that two of them share a birth month?","13","12","24","31","With only 12 months, the 13th person has to repeat one already taken."],["What number comes next: 31, 28, 31, 30, 31, ...?","30","31","28","29","These are the days in each month, and June comes next with 30."],["A boat ladder has rungs 1 foot apart, the lowest 1 foot above water. The tide rises 3 feet. How many get wet?","0","1","2","3","The boat floats up with the tide, so the ladder rises with it."]],"hard":[["Ann says Ben lies. Ben says Cal lies. Cal says Ann and Ben both lie. Who is telling the truth?","Only Ben","Only Ann","Only Cal","Ann and Cal","Cal cannot be honest, so Ben’s claim is true and Ann’s claim is false."],["My two digits add up to 9. Swap them and I grow by 27. What number am I?","36","27","45","63","Swapping the digits of 36 gives 63, which is exactly 27 more."],["Three days ago, yesterday was the day before Sunday. What day is it today?","Wednesday","Tuesday","Thursday","Monday","Three days ago it was Sunday, which makes today Wednesday."],["My tens digit is 5 more than my ones digit and 8 more than my hundreds digit. What 3-digit number am I?","194","183","294","150","Only a tens digit of 9 works, giving a ones digit of 4 and a hundreds digit of 1."],["Two friends each played five games of chess. Each won all five, and no game was a draw. How?","They did not play each other","They switched colors","They played very quickly","They used a chess clock","Facing other opponents, both friends could win every game they played."],["A woman gives birth to two sons in the same hour of the same day, yet they are not twins. How?","They are two of triplets","They were adopted","They are cousins","They are stepbrothers","A third baby arrived at the same birth, which makes them triplets."],["What can you put between a 7 and an 8 to get a number bigger than 7 but smaller than 8?","A decimal point","A plus sign","A minus sign","A fraction bar","With a decimal point it becomes 7.8, which sits between 7 and 8."],["Which word contains all five vowels exactly once and in alphabetical order?","Facetious","Education","Sequoia","Dialogue","The vowels in facetious appear in the order A, E, I, O, U."],["With 3 straight cuts and no restacking, what is the most pieces you can cut a pizza into?","7","6","5","9","When each cut crosses the others at separate points, you get 7 pieces."],["A man leaves home, makes three left turns and comes back home to find two masked people. Who are they?","The catcher and the umpire","Two bank robbers","Two trick-or-treaters","Two surgeons","He hit a home run and rounded the bases back to home plate."]]},"life":{"easy":[["What does the word frugal mean?","Careful with money","Quick to anger","Slow to trust","Fond of travel","Being frugal means spending wisely, which is not the same as being stingy."],["Which is the correct spelling of the word that means to set apart?","separate","seperate","separete","seperete","A handy memory trick is that there is a rat in the middle of the word."],["A dinner bill is 60 dollars. How much is a 20 percent tip?","$12","$6","$10","$15","To find 20 percent fast, take 10 percent and double it."],["What is the amount you must pay yourself before insurance starts paying called?","Deductible","Premium","Dividend","Rebate","The premium is the regular payment that keeps an insurance policy active."],["What does it mean to hit the nail on the head?","To get something exactly right","To make a painful mistake","To finish a job too early","To anger someone in charge","The phrase has been used in English since at least the 1500s."],["On an automatic car’s gear selector, what does the letter N stand for?","Neutral","Normal","Night","Navigation","The usual order on the selector is P, R, N, D for park, reverse, neutral and drive."],["Which company’s logo has an arrow pointing from the letter A to the letter Z?","Amazon","eBay","Alibaba","Walmart","Amazon began in the 1990s as an online bookstore."],["In an email, what does the abbreviation BCC stand for?","Blind carbon copy","Basic contact copy","Bulk courtesy copy","Backup carbon copy","The name comes from the carbon paper once used to duplicate typed letters."],["Which holiday on the last Monday of May honors fallen US service members?","Memorial Day","Veterans Day","Labor Day","Flag Day","It was originally known as Decoration Day."],["On a 24-hour clock, what time is 1800 hours?","6 PM","8 PM","4 PM","10 PM","To convert an afternoon time from the 24-hour clock, just subtract 12 from the hours."]],"medium":[["What does the word ubiquitous mean?","Found everywhere","Extremely rare","Hard to believe","Easily broken","It comes from the Latin word ubique, meaning everywhere."],["Which is the correct spelling of the word that means to make room for someone?","accommodate","accomodate","acommodate","acomodate","The word is roomy enough to hold both a double c and a double m."],["What is 15 squared?","225","215","250","255","For two-digit numbers ending in 5, multiply the first digit by the next digit up, then write 25 after it."],["Which president’s profile was first put on the US dime in 1946?","Franklin D. Roosevelt","Dwight D. Eisenhower","Theodore Roosevelt","Woodrow Wilson","He was chosen for the dime partly because he helped found the March of Dimes."],["What does the Latin phrase carpe diem mean?","Seize the day","Love conquers all","Time flies","Buyer beware","The phrase comes from a poem by the Roman poet Horace."],["Which dashboard warning light looks like a little genie lamp with a drip?","Oil pressure","Engine temperature","Battery charge","Tire pressure","The tire pressure light looks like a horseshoe with an exclamation point inside."],["Which soft drink was invented by an Atlanta pharmacist in 1886?","Coca-Cola","Pepsi","Dr Pepper","RC Cola","It was first sold by the glass at a pharmacy soda fountain."],["Which wireless technology is named after a tenth-century Viking king?","Bluetooth","Wi-Fi","Zigbee","NFC","Its logo combines the runes for the king’s initials, H and B."],["What does a cartographer make?","Maps","Clocks","Barrels","Saddles","The Mercator map, drawn in 1569, is still one of the best-known world maps."],["How many teaspoons are in one tablespoon?","3","2","4","6","In recipes, a capital T usually means tablespoon and a small t means teaspoon."]],"hard":[["What does the word ephemeral mean?","Lasting a very short time","Extremely beautiful","Known by everyone","Impossible to describe","It comes from a Greek word meaning lasting only a day."],["Which is the correct spelling of the word for someone who starts a business?","entrepreneur","entrepeneur","enterpreneur","entreprenuer","The word comes from the French verb entreprendre, meaning to undertake."],["What is the sum of all the whole numbers from 1 to 100?","5,050","5,000","5,500","10,100","Legend says the mathematician Gauss solved this in seconds as a schoolboy."],["What does the Latin motto E pluribus unum on US coins mean?","Out of many, one","One nation, indivisible","Liberty above all","Strength through unity","The motto has appeared on the Great Seal of the United States since 1782."],["Which Shakespeare play do superstitious actors call the Scottish play?","Macbeth","Hamlet","Othello","King Lear","Actors believe saying the play’s name inside a theater brings bad luck."],["Which tool tightens a bolt to an exact, measured amount of force?","Torque wrench","Pipe wrench","Crescent wrench","Allen wrench","Mechanics use one on wheel lug nuts so they are neither too loose nor too tight."],["Which sportswear brand is named after its founder, Adolf Dassler?","Adidas","Puma","Reebok","Asics","His brother Rudolf started the rival company Puma in the same German town."],["What does the S at the end of HTTPS stand for?","Secure","Server","Standard","System","HTTPS scrambles data so others cannot read it as it travels across the internet."],["A century year like 1900 is only a leap year if it divides evenly by what?","400","100","200","1,000","That is why 2000 was a leap year but 1900 was not."],["What is the traditional gift for a first wedding anniversary?","Paper","Wood","Tin","Crystal","Wood is traditional for the fifth year and tin for the tenth."]]}},"k5":{"movies":{"easy":[["In Back to the Future, what kind of car does Doc Brown turn into a time machine?","A DeLorean","A Corvette","A Trans Am","A Mustang","The car has to hit 88 miles per hour to travel through time."],["Which movie’s hero says life is like a box of chocolates?","Forrest Gump","Rain Man","Big","Cast Away","Tom Hanks won his second Best Actor Oscar in a row for the role."],["In The Godfather, which actor plays Michael Corleone?","Al Pacino","Robert De Niro","James Caan","Jack Nicholson","Pacino played Michael in all three Godfather films."],["In Die Hard, which actor plays New York cop John McClane?","Bruce Willis","Mel Gibson","Sylvester Stallone","Kurt Russell","The action takes place on Christmas Eve at Nakatomi Plaza in Los Angeles."],["In Mrs. Doubtfire, which actor disguises himself as an elderly nanny?","Robin Williams","Jim Carrey","Steve Martin","Dustin Hoffman","The film won an Oscar for its makeup."],["Which sports movie made famous the line: Show me the money?","Jerry Maguire","Any Given Sunday","Bull Durham","The Replacements","Cuba Gooding Jr. won an Oscar as football player Rod Tidwell."],["In The Empire Strikes Back, on which swamp planet does Luke train with Yoda?","Dagobah","Hoth","Bespin","Endor","In that film, Yoda was a puppet performed and voiced by Frank Oz."],["Who directed The Lord of the Rings film trilogy?","Peter Jackson","Steven Spielberg","James Cameron","Ridley Scott","Jackson shot all three films in his home country of New Zealand."],["In Friends, what is the name of the coffee shop where the gang hangs out?","Central Perk","Cafe Nervosa","Monk’s Cafe","The Peach Pit","The friends nearly always sit on the same orange couch."],["In what city do Jerry, George, Elaine and Kramer live on Seinfeld?","New York City","Chicago","Boston","Los Angeles","The series was famously described as a show about nothing."],["Who played the title role in The Fresh Prince of Bel-Air?","Will Smith","Martin Lawrence","Jamie Foxx","Eddie Murphy","He also performed the show’s theme song."],["What are the last names of the two FBI agents on The X-Files?","Mulder and Scully","Cagney and Lacey","Crockett and Tubbs","Benson and Stabler","One is a believer in the paranormal, and the other is a skeptical scientist."],["On Who Wants to Be a Millionaire, which lifeline lets a contestant call someone for help?","Phone a Friend","Ask the Audience","Fifty-Fifty","Switch the Question","The call lasted just 30 seconds on the classic version of the show."],["In Breaking Bad, what alias does Walter White go by?","Heisenberg","Einstein","Oppenheimer","Schrodinger","He borrowed the name from a famous German physicist."],["In Game of Thrones, what creatures hatch from Daenerys Targaryen’s three stone eggs?","Dragons","Griffins","Direwolves","Sea serpents","She names them Drogon, Rhaegal and Viserion."],["Which blunt British judge was on the original American Idol panel?","Simon Cowell","Piers Morgan","Gordon Ramsay","Nigel Lythgoe","He sat beside Paula Abdul and Randy Jackson."],["Which sitcom set in a Boston bar opened with the song Where Everybody Knows Your Name?","Cheers","Wings","Taxi","Night Court","The bar’s regulars shout Norm whenever he walks in."]],"medium":[["In Ghostbusters, what sweet treat is the giant Stay Puft mascot made of?","Marshmallow","Cotton candy","Whipped cream","Bubble gum","Ray accidentally chose the monster’s form by thinking of a childhood treat."],["Why are the five students of The Breakfast Club stuck at school on a Saturday?","Detention","A snowstorm","Make-up exams","Prom setup","Director John Hughes set it at the fictional Shermer High School."],["In which movie does Jack Nicholson shout: You can’t handle the truth?","A Few Good Men","The Shining","Chinatown","As Good as It Gets","He shouts it at Tom Cruise’s character during a courtroom showdown."],["In Goodfellas, which actor plays mobster Henry Hill?","Ray Liotta","Joe Pesci","Robert De Niro","Paul Sorvino","The film is based on the life of the real Henry Hill."],["In Top Gun, what is the call sign of Tom Cruise’s character?","Maverick","Iceman","Goose","Viper","His rival Iceman is played by Val Kilmer."],["In Groundhog Day, which Pennsylvania town is Bill Murray’s weatherman stuck in?","Punxsutawney","Scranton","Hershey","Gettysburg","Most of the movie was actually filmed in Woodstock, Illinois."],["In Field of Dreams, what does an Iowa farmer build in the middle of his cornfield?","A baseball field","A racetrack","A drive-in theater","A golf course","Kevin Costner’s character builds it after hearing a mysterious voice."],["In the original Star Wars, what is Princess Leia’s home planet?","Alderaan","Naboo","Corellia","Dantooine","Leia’s adoptive father, Bail Organa, was the planet’s senator."],["Which actor played Severus Snape in the Harry Potter films?","Alan Rickman","Gary Oldman","Ralph Fiennes","Jason Isaacs","Rickman also played the villain Hans Gruber in Die Hard."],["On Seinfeld, what is Kramer’s first name, kept secret for years?","Cosmo","Leo","Morty","Frank","The name was finally revealed in the show’s sixth season."],["In Saved by the Bell, what high school do Zack and his friends attend?","Bayside High","West Beverly High","Ridgemont High","Rydell High","The gang’s favorite hangout is a diner called The Max."],["In what city does the Tanner family live on Full House?","San Francisco","Los Angeles","Seattle","San Diego","The opening credits show a row of colorful Victorian houses, the Painted Ladies."],["On Frasier, what is Frasier Crane’s job in Seattle?","Radio psychiatrist","TV weatherman","Newspaper columnist","College professor","He greets his callers with the line I’m listening."],["Who hosted The Price Is Right for 35 years before Drew Carey took over?","Bob Barker","Pat Sajak","Alex Trebek","Monty Hall","He ended each show by reminding viewers to spay or neuter their pets."],["Which teen drama used Paula Cole’s I Don’t Want to Wait as its theme song?","Dawson’s Creek","Felicity","Party of Five","One Tree Hill","The show helped launch the careers of Katie Holmes and Michelle Williams."],["In Breaking Bad, what is the name of Gus Fring’s fried chicken chain?","Los Pollos Hermanos","Casa de Pollo","Pollos Dorados","El Gallo Rojo","The name means The Chicken Brothers in Spanish."],["Which Walking Dead character, played by Norman Reedus, never appeared in the original comics?","Daryl Dixon","Rick Grimes","Glenn Rhee","Shane Walsh","Reedus auditioned for a different part, and the writers created a new role for him."],["Which 1980s and 90s movie star plays Joyce Byers on Stranger Things?","Winona Ryder","Molly Ringwald","Demi Moore","Meg Ryan","She also starred in Beetlejuice and Edward Scissorhands."],["What are the names of the three Warner siblings on Animaniacs?","Yakko, Wakko and Dot","Buster, Babs and Plucky","Pinky, Brain and Elmyra","Rocko, Heffer and Filburt","On the show, they live in the water tower at the Warner Bros. studio."]],"hard":[["In E.T. the Extra-Terrestrial, what candy does Elliott use to lure E.T.?","Reese’s Pieces","M&M’s","Skittles","Jelly beans","Sales of the candy jumped after the film came out in 1982."],["In The Goonies, which pirate’s lost treasure are the kids hunting for?","One-Eyed Willy","Blackbeard","Captain Flint","Long John Silver","The kids find his ship, the Inferno, hidden in a cave."],["Which movie features Gordon Gekko’s line: Greed, for lack of a better word, is good?","Wall Street","Trading Places","Working Girl","Boiler Room","Michael Douglas won the Best Actor Oscar for playing Gekko."],["In The Usual Suspects, what is the name of the feared, mysterious crime boss?","Keyser Söze","Tony Montana","Marsellus Wallace","Hans Gruber","The film won an Oscar for its twisting screenplay."],["In Jurassic Park, which actor plays park creator John Hammond?","Richard Attenborough","Sam Neill","Jeff Goldblum","Sean Connery","His younger brother is nature broadcaster David Attenborough."],["In Ferris Bueller’s Day Off, what kind of car do the boys borrow from Cameron’s dad?","A Ferrari","A Porsche","A Jaguar","A Lamborghini","The film is set in and around Chicago."],["In Rocky IV, which Soviet boxer does Rocky travel to Moscow to fight?","Ivan Drago","Clubber Lang","Apollo Creed","Tommy Gunn","Drago is played by Dolph Lundgren."],["In Return of the Jedi, what beast lives in the pit beneath Jabba’s throne room?","The Rancor","The Sarlacc","The Wampa","The Krayt dragon","Luke drops through a trapdoor and lands in its den."],["In The Lord of the Rings, how many Rings of Power were given to mortal Men?","Nine","Three","Seven","Five","Their owners became the Nazgul, also known as the Ringwraiths."],["On Lost, which airline’s Flight 815 crashes on the mysterious island?","Oceanic Airlines","Ajira Airways","Trans Pacific Air","Coral Sky Airlines","The show’s recurring numbers are 4, 8, 15, 16, 23 and 42."],["Who won the very first season of Survivor in the United States?","Richard Hatch","Rudy Boesch","Colby Donaldson","Ethan Zohn","That season was filmed on Pulau Tiga, an island off Borneo, and aired in 2000."],["On Friends, what is Chandler Bing’s middle name?","Muriel","Marion","Meredith","Maxine","His job was so vague that his friends could never say what he did."],["On The X-Files, what phrase is printed on the UFO poster in Mulder’s office?","I Want to Believe","The Truth Is Out There","Trust No One","We Are Not Alone","The line later became the title of an X-Files movie in 2008."],["Which game show had players shouting no Whammies as they hit a big buzzer?","Press Your Luck","Card Sharks","Tic-Tac-Dough","The Joker’s Wild","A Whammy was a red cartoon creature that wiped out a player’s winnings."],["Which band performed Boss of Me, the theme song for Malcolm in the Middle?","They Might Be Giants","Smash Mouth","Bowling for Soup","Fountains of Wayne","The song won the band a Grammy Award."],["In Game of Thrones, what is the name of Arya Stark’s slender sword?","Needle","Ice","Longclaw","Oathkeeper","It was a gift from Jon Snow before they left Winterfell."],["In Breaking Bad, what kind of business do Walter and Skyler White buy as a cover?","A car wash","A laser tag arena","A nail salon","A pizza parlor","Walter had once worked a second job there for extra money."],["In Gilmore Girls, in what quirky Connecticut town do Lorelai and Rory live?","Stars Hollow","Sunnydale","Capeside","Tree Hill","Lorelai gets her daily coffee at Luke’s Diner."]]},"toons":{"easy":[["Which pop star wrote the songs for Disney’s The Lion King with lyricist Tim Rice?","Elton John","Phil Collins","Billy Joel","Paul Simon","Can You Feel the Love Tonight won the Oscar for Best Original Song."],["Who is the cheerful next-door neighbor of the Simpsons?","Ned Flanders","Moe Szyslak","Barney Gumble","Seymour Skinner","He is known for friendly greetings like hi-diddly-ho, neighborino."],["In The Flintstones, what is the name of the family’s purple pet?","Dino","Rex","Bamm-Bamm","Hoppy","Dino acts a lot like an excited puppy."],["Which cartoon cat is forever chasing Jerry the mouse?","Tom","Sylvester","Felix","Garfield","The pair won seven Oscars for their short films."],["Which cartoon sailor gets his strength from a can of spinach?","Popeye","Bluto","Captain Hook","Sinbad","His girlfriend is named Olive Oyl."],["In the Charlie Brown TV specials, what do the adults’ voices sound like?","A muted trombone","A tuba","A kazoo","A drum roll","No adult is ever shown on screen in the classic specials."],["In The Flintstones, what is the name of Fred’s wife?","Wilma","Betty","Pebbles","Jane","The Flintstones was the first animated series to air in prime time."],["In Looney Tunes, who endlessly chases the Road Runner?","Wile E. Coyote","Yosemite Sam","Elmer Fudd","Marvin the Martian","His gadgets almost always come from the Acme company."],["In The Jetsons, what is the name of the family’s robot maid?","Rosie","Roberta","Astro","Judy","The Jetsons first aired in 1962 and was set a hundred years in the future."],["In the Peanuts cartoons, what kind of dog is Snoopy?","A beagle","A dalmatian","A terrier","A basset hound","Snoopy’s little bird friend is named Woodstock."]],"medium":[["Which Hanna-Barbera character claims to be smarter than the average bear?","Yogi","Baloo","Fozzie","Paddington","He lives in Jellystone Park with his pal Boo-Boo."],["In The Little Mermaid, what does Ariel trade to Ursula in exchange for legs?","Her voice","Her hair","Her crown","Her tail","The 1989 film kicked off what fans call the Disney Renaissance."],["Which 1980s cartoon featured Lion-O and the Sword of Omens?","ThunderCats","SilverHawks","Voltron","M.A.S.K.","Their battle cry was Thunder, thunder, thunder, ThunderCats, ho!"],["In Rocky and Bullwinkle, what kind of animal is Rocky?","A flying squirrel","A chipmunk","A raccoon","A beaver","The villains were the spies Boris and Natasha."],["In The Simpsons, what is Homer’s job at the nuclear power plant?","Safety inspector","Janitor","Plant manager","Security guard","Homer works in Sector 7-G."],["Which 1988 film mixed live actors with cartoons and starred a rabbit framed for murder?","Who Framed Roger Rabbit","Space Jam","Cool World","Pete’s Dragon","It put Disney’s Mickey Mouse and Warner’s Bugs Bunny on screen together."],["In the 1980s cartoon He-Man, what does Prince Adam say to transform?","By the power of Grayskull","Thunder, thunder, ThunderCats","Yo Joe","Autobots, roll out","He-Man’s cowardly pet tiger, Cringer, becomes the mighty Battle Cat."],["In King of the Hill, what does Hank Hill sell for a living?","Propane","Insurance","Trucks","Lawn mowers","Hank works at Strickland Propane in Arlen, Texas."],["Which 1940 Disney film set cartoons to classical music, including The Sorcerer’s Apprentice?","Fantasia","Pinocchio","Dumbo","Melody Time","Mickey Mouse plays the apprentice who loses control of the magic brooms."],["In the Transformers cartoon, who leads the heroic Autobots?","Optimus Prime","Megatron","Bumblebee","Starscream","Peter Cullen has voiced Optimus Prime since the cartoon began in 1984."]],"hard":[["In Disney’s Beauty and the Beast, what is the name of Belle’s inventor father?","Maurice","Gaston","LeFou","Cogsworth","Maurice builds a wood-chopping machine to enter in the fair."],["In Dragon Ball Z, what is the name of Goku’s first son?","Gohan","Goten","Trunks","Krillin","He is named after the kind grandfather who raised Goku."],["Who directed the classic Looney Tunes short What’s Opera, Doc?","Chuck Jones","Tex Avery","Walt Disney","Friz Freleng","Jones also created the Road Runner and Wile E. Coyote."],["In Schoolhouse Rock, which song explains how a law gets made?","I’m Just a Bill","Conjunction Junction","Three Is a Magic Number","Interjections!","The shorts ran between Saturday morning cartoons on ABC."],["Which 1973 Disney film cast a fox as the hero of Sherwood Forest?","Robin Hood","The Sword in the Stone","The Fox and the Hound","The Rescuers","Country singer Roger Miller voiced the rooster who narrates it."],["Which animation duo’s studio made The Flintstones, The Jetsons and Yogi Bear?","Hanna and Barbera","Disney and Iwerks","Rankin and Bass","Ruby and Spears","The two first teamed up at MGM, where they created Tom and Jerry."],["Who provided the voices of Bugs Bunny, Daffy Duck and Porky Pig for decades?","Mel Blanc","Walt Disney","Don Messick","Daws Butler","Blanc was known as the Man of a Thousand Voices."],["Which 1928 cartoon introduced Mickey Mouse to audiences with synchronized sound?","Steamboat Willie","Plane Crazy","Fantasia","The Band Concert","Steamboat Willie entered the public domain on January 1, 2024."],["Which MTV cartoon about two couch-bound teens did Mike Judge create in 1993?","Beavis and Butt-Head","Daria","Ren & Stimpy","Rocko’s Modern Life","Their classmate Daria got her own spinoff show in 1997."],["Which 1988 anime film set in Neo-Tokyo helped bring Japanese animation to Western audiences?","Akira","Ghost in the Shell","Princess Mononoke","Spirited Away","The film is set in 2019 and shows Neo-Tokyo preparing for the 2020 Olympics."]]},"heroes":{"easy":[["In the Superman movies, what newspaper does Clark Kent work for?","The Daily Planet","The Daily Bugle","The Gotham Gazette","The Metropolis Star","Christopher Reeve played Clark Kent in four films starting in 1978."],["Which city does Superman call home?","Metropolis","Gotham City","Central City","Star City","Metropolis is often called the City of Tomorrow."],["Which actor played the Riddler in the 1995 film Batman Forever?","Jim Carrey","Robin Williams","Jack Nicholson","Tommy Lee Jones","Tommy Lee Jones played Two-Face in the same film."],["In the 1960s Batman TV show, what flashed on the screen during fights?","Words like POW! and BAM!","Lightning bolts","The bat signal","Black and white stripes","The show’s narrator signed off with Same Bat-time, same Bat-channel."],["Which hero learned that with great power comes great responsibility?","Spider-Man","Superman","Batman","Captain America","The line first appeared in a caption in Amazing Fantasy number 15."],["Who played Superman in the 1978 film Superman?","Christopher Reeve","George Reeves","Dean Cain","Brandon Routh","The movie poster promised: You’ll believe a man can fly."],["Who played Batman in Tim Burton’s 1989 film?","Michael Keaton","Val Kilmer","George Clooney","Adam West","Jack Nicholson played the Joker in the same film."],["Which actor played Batman in the campy 1960s TV series?","Adam West","Burt Ward","Cesar Romero","Lyle Waggoner","Burt Ward played Robin and Cesar Romero played the Joker."],["Who played Wonder Woman in the 1970s TV series?","Lynda Carter","Lindsay Wagner","Farrah Fawcett","Jaclyn Smith","Carter won the Miss World USA title in 1972 before landing the role."],["Which bodybuilder played the Hulk in the 1970s TV series The Incredible Hulk?","Lou Ferrigno","Bill Bixby","Arnold Schwarzenegger","Hulk Hogan","Bill Bixby played Dr. David Banner, the man who turned into him."]],"medium":[["In The Incredibles, what does designer Edna Mode refuse to put on a super suit?","A cape","A mask","A belt","A hood","Edna lists several heroes whose capes got them into trouble."],["Who played Catwoman in the first two seasons of the 1960s Batman TV show?","Julie Newmar","Eartha Kitt","Lee Meriwether","Yvonne Craig","Eartha Kitt took over the role in the third season."],["Which actor played the Joker in the 1989 film Batman?","Jack Nicholson","Cesar Romero","Heath Ledger","Jack Palance","His deal gave him a share of the profits and made him a fortune."],["Which Marvel team got a hit Saturday morning cartoon on Fox in 1992?","The X-Men","The Avengers","The Fantastic Four","The Defenders","The show was revived in 2024 as X-Men ’97."],["Who played Lois Lane in the 1978 film Superman?","Margot Kidder","Teri Hatcher","Kate Bosworth","Amy Adams","Kidder played Lois in all four Christopher Reeve films."],["Which newspaper does Peter Parker sell his photos to?","The Daily Bugle","The Daily Planet","The Gotham Gazette","The New York Star","Its hot-tempered boss is J. Jonah Jameson."],["Which actor played Spider-Man in Sam Raimi’s 2002 film?","Tobey Maguire","Andrew Garfield","Jake Gyllenhaal","James Franco","James Franco tried out for Spider-Man and was cast as Harry Osborn instead."],["Who played Lex Luthor opposite Christopher Reeve’s Superman?","Gene Hackman","Marlon Brando","Jack Nicholson","Terence Stamp","Marlon Brando played Superman’s father, Jor-El, in the same film."],["Which hero was frozen in ice near the end of World War II and thawed out decades later?","Captain America","Wolverine","Nick Fury","Namor","Captain America first appeared in 1941, punching Hitler on a comic book cover."],["Which Saturday morning cartoon teamed Superman, Batman and Wonder Woman with the Wonder Twins?","Super Friends","Mighty Heroes","ThunderCats","The Herculoids","The Wonder Twins, Zan and Jayna, had a space monkey named Gleek."]],"hard":[["Which two men created Captain America in 1941?","Joe Simon and Jack Kirby","Stan Lee and Steve Ditko","Bob Kane and Bill Finger","Jerry Siegel and Joe Shuster","Jack Kirby went on to co-create the Fantastic Four, the Hulk and the X-Men."],["Which actor starred in the early 1980s TV series The Greatest American Hero?","William Katt","Lee Majors","Tom Selleck","Robert Urich","Its theme song, Believe It or Not, was a top-ten hit."],["Which real boxing champion fought Superman in a famous 1978 comic book?","Muhammad Ali","Joe Frazier","George Foreman","Rocky Marciano","The oversized comic’s cover is packed with drawings of real celebrities."],["Which actor played the Man of Steel in the 1950s TV series Adventures of Superman?","George Reeves","Kirk Alyn","Dean Cain","Steve Reeves","He was no relation to Christopher Reeve, despite the similar name."],["In what year did Superman first appear, in Action Comics number 1?","1938","1929","1945","1952","A copy of that comic has sold for more than 3 million dollars."],["Who created Batman together with artist Bob Kane?","Bill Finger","Jerry Siegel","Joe Shuster","Jack Kirby","Finger went uncredited for decades and was finally named a co-creator in 2015."],["Which actor played the vampire hunter Blade in the 1998 film?","Wesley Snipes","Denzel Washington","Will Smith","Laurence Fishburne","Blade’s success helped open the door for the X-Men and Spider-Man films."],["Which 1986 Frank Miller comic showed an aging Batman coming out of retirement?","The Dark Knight Returns","Batman: Year One","The Killing Joke","Watchmen","Year One, Miller’s retelling of Batman’s beginnings, followed in 1987."],["Which Batman villain did Danny DeVito play in Batman Returns?","The Penguin","The Riddler","Two-Face","Mr. Freeze","Michelle Pfeiffer played Catwoman in the same 1992 film."],["Which boy turns into a superhero by shouting the word Shazam?","Billy Batson","Jimmy Olsen","Dick Grayson","Rick Jones","The hero was called Captain Marvel when he first appeared in 1940."]]},"music":{"easy":[["Which Los del Río song set off a worldwide dance craze in 1996?","Macarena","Lambada","La Bamba","Mambo No. 5","The version that took over the world was a remix by the Bayside Boys."],["Which band recorded the rock epic Stairway to Heaven?","Led Zeppelin","Deep Purple","The Who","Pink Floyd","The song runs about eight minutes and was never sold as a single in the US."],["Which British group burst onto the scene in 1996 with the single Wannabe?","Spice Girls","All Saints","Sugababes","Atomic Kitten","Their nicknames were Scary, Sporty, Baby, Ginger and Posh."],["Which country legend was known as the Man in Black?","Johnny Cash","Willie Nelson","Waylon Jennings","Merle Haggard","He recorded famous live albums at Folsom and San Quentin prisons."],["Which rapper teamed with DJ Jazzy Jeff before starring in The Fresh Prince of Bel-Air?","Will Smith","LL Cool J","MC Hammer","Ice Cube","The duo won the very first Grammy for Best Rap Performance, in 1989."],["Kenny Loggins’s Danger Zone roared through which 1986 movie?","Top Gun","Iron Eagle","Footloose","Days of Thunder","The same soundtrack gave Berlin a number one hit with Take My Breath Away."],["Which boy band had a 1999 hit with I Want It That Way?","Backstreet Boys","NSYNC","98 Degrees","Boyzone","The group formed in Orlando, Florida, in 1993."],["Singer Axl Rose and guitarist Slash found fame in which hard rock band?","Guns N’ Roses","Mötley Crüe","Poison","Aerosmith","Their 1987 debut album was Appetite for Destruction."],["Which pop star wrote The Lion King’s songs with lyricist Tim Rice?","Elton John","Phil Collins","Billy Joel","Sting","Can You Feel the Love Tonight won him an Oscar."],["Which Canadian singer broke out in 2002 with Complicated and Sk8er Boi?","Avril Lavigne","Alanis Morissette","Nelly Furtado","Michelle Branch","She was only 17 when her debut album Let Go came out."]],"medium":[["Which band is best remembered for the 1982 hit Come On Eileen?","Dexys Midnight Runners","Madness","Kajagoogoo","Men Without Hats","The song reached number one in both Britain and the United States."],["Don Henley and Glenn Frey were founding members of which band?","Eagles","The Doobie Brothers","America","Chicago","Their Greatest Hits 1971-1975 is among the best-selling albums in US history."],["Brothers Liam and Noel Gallagher led which band, known for Wonderwall?","Oasis","Blur","Pulp","The Verve","The band formed in Manchester, England, in 1991."],["Which singer had a 1992 line-dancing smash with Achy Breaky Heart?","Billy Ray Cyrus","Alan Jackson","Clint Black","Travis Tritt","His daughter Miley later became a pop star in her own right."],["Which hip hop trio joined Aerosmith for a 1986 remake of Walk This Way?","Run-DMC","Beastie Boys","Salt-N-Pepa","De La Soul","In the video, the two acts break through the wall between their rehearsal rooms."],["Whitney Houston’s I Will Always Love You was the big song from which 1992 film?","The Bodyguard","Pretty Woman","Ghost","Sister Act","Dolly Parton wrote the song and first recorded it in the 1970s."],["Which band scored a 1984 number one hit with the synth-driven Jump?","Van Halen","Journey","Def Leppard","Bon Jovi","Guitar hero Eddie Van Halen played the famous keyboard riff himself."],["Which instrument is smooth jazz star Kenny G famous for playing?","Saxophone","Trumpet","Clarinet","Flute","In 1997 he held a single note for more than 45 minutes."],["Which group had a 1986 hit with Walk Like an Egyptian?","The Bangles","The Go-Go’s","Bananarama","Heart","Their earlier hit Manic Monday was written by Prince."],["Which band’s 2000 debut album Hybrid Theory included In the End?","Linkin Park","Limp Bizkit","Papa Roach","Korn","Hybrid Theory was also the band’s name before they changed it."]],"hard":[["Who sang the 1988 hit Don’t Worry, Be Happy?","Bobby McFerrin","Bob Marley","Jimmy Cliff","Lionel Richie","Every sound on the record was made with his voice and body, with no instruments."],["Which member of The Beatles wrote Here Comes the Sun?","George Harrison","Paul McCartney","John Lennon","Ringo Starr","He wrote it in Eric Clapton’s garden on an early spring day."],["Dolores O’Riordan was the lead singer of which Irish band?","The Cranberries","The Corrs","U2","Garbage","Their 1990s hits included Linger, Dreams and Zombie."],["Which country singer was known as the Coal Miner’s Daughter?","Loretta Lynn","Patsy Cline","Tammy Wynette","Reba McEntire","Sissy Spacek won an Oscar for playing her in a 1980 film."],["Which group’s 1979 single Rapper’s Delight was the first rap song to reach the US Top 40?","The Sugarhill Gang","The Furious Five","Whodini","The Fat Boys","Its bass line was borrowed from the disco hit Good Times by Chic."],["Who sang the theme song for the 1984 movie Ghostbusters?","Ray Parker Jr.","Huey Lewis","Kenny Loggins","Rick James","The song reached number one and earned an Oscar nomination."],["Rob Halford became famous as the lead singer of which British heavy metal band?","Judas Priest","Saxon","Iron Maiden","Motörhead","Halford is known for riding a motorcycle onto the stage during shows."],["Which stringed instrument did Ravi Shankar make famous around the world?","Sitar","Oud","Balalaika","Koto","He taught the instrument to George Harrison of The Beatles."],["Which composer wrote the music for The Little Mermaid, Beauty and the Beast and Aladdin?","Alan Menken","Hans Zimmer","Randy Newman","Danny Elfman","Before Disney, he wrote the stage musical Little Shop of Horrors."],["Bobby Brown got his start in which 1980s boy band?","New Edition","New Kids on the Block","Boyz II Men","Menudo","Three other members later formed the trio Bell Biv DeVoe."]]},"vgames":{"easy":[["Which light-gun game shared a cartridge with Super Mario Bros. on many NES systems?","Duck Hunt","Excitebike","Paperboy","Metroid","Its snickering dog became one of gaming’s most famous characters."],["In which 1981 arcade game do you dodge traffic and ride logs to reach home?","Frogger","Dig Dug","Centipede","Joust","The game starred in a famous 1998 episode of Seinfeld."],["Which Sega console battled the Super Nintendo in the early 90s?","Genesis","Dreamcast","Saturn","Master System","Outside North America it was called the Mega Drive."],["Which classroom computer game had you ford rivers and hunt on a wagon trip west?","The Oregon Trail","Number Munchers","Reader Rabbit","Carmen Sandiego","The first version was written by student teachers in Minnesota in 1971."],["In which arcade game do you shoot rows of aliens marching down the screen?","Space Invaders","Asteroids","Galaga","Centipede","The aliens speed up as you shoot more of them."],["In Super Mario Bros., what does Mario slide down at the end of most levels?","A flagpole","A rainbow","A beanstalk","A waterslide","The higher you grab it, the more points you score."],["Which block-stacking puzzle game came packed with the original Game Boy?","Tetris","Dr. Mario","Columns","Lemmings","Its music is based on a Russian folk song."],["In which Windows game do you clear a grid without clicking on a hidden bomb?","Minesweeper","Solitaire","SkiFree","Pinball","The numbers tell you how many mines touch each square."],["What did kids famously do to Nintendo cartridges that would not start?","Blow into them","Freeze them","Tap them twice","Soak them","Nintendo later said blowing on them did not help and could cause damage."],["In the arcade classic Ms. Pac-Man, what does she wear on her head?","A red bow","A crown","A flower","A baseball cap","Ms. Pac-Man began as an unofficial upgrade kit made by American programmers."],["Which paddle-and-ball game from 1972 was Atari’s first big hit?","Pong","Breakout","Asteroids","Pitfall!","The first Pong machine was tested in a bar in Sunnyvale, California."]],"medium":[["In the arcade game Donkey Kong, what is the name of the woman Mario rescues?","Pauline","Peach","Daisy","Rosalina","She returned decades later as the mayor of New Donk City."],["How many Pokémon were in the original Pokédex, counting the hidden Mew?","151","101","121","251","Mew was secretly squeezed into the game at the last minute by a programmer."],["Who is the armored bounty hunter hero of the Metroid series?","Samus Aran","Master Chief","Mega Man","Simon Belmont","Players in 1986 were stunned when the ending revealed Samus was a woman."],["On the NES, which game famously gave you 30 lives for entering the Konami Code?","Contra","Castlevania","Metal Gear","Track & Field","The code begins up, up, down, down, left, right, left, right."],["Which 1993 PC adventure set on a mysterious island became a CD-ROM blockbuster?","Myst","Zork","The 7th Guest","King’s Quest","It was created by brothers Rand and Robyn Miller."],["In The Oregon Trail, which illness famously killed members of your wagon party?","Dysentery","Scurvy","The flu","Chicken pox","You have died of dysentery became a T-shirt slogan decades later."],["Which fighting game introduced the finishing move called a Fatality?","Mortal Kombat","Street Fighter II","Tekken","Killer Instinct","The uproar over its violence helped lead to video game age ratings."],["Which Atari home console, released in 1977, had wood-grain trim and a one-button joystick?","Atari 2600","ColecoVision","Intellivision","Atari Jaguar","It was first sold as the Atari Video Computer System."],["In the 1980s arcade game Q*bert, what does the hero hop around on?","A pyramid of cubes","A row of logs","A spider web","A ladder of clouds","Each cube changes color when Q*bert lands on it."],["What famous cheat code begins Up, Up, Down, Down?","The Konami Code","The Nintendo Code","The Contra Key","The Sega Shuffle","In Contra on the NES, the code gave players 30 lives."],["What color was the cartridge of the original Legend of Zelda on the NES?","Gold","Gray","Black","Green","It was the first NES game with a battery inside to save your progress."],["Which 1993 first-person shooter sent a space marine to fight demons on the moons of Mars?","Doom","Quake","Wolfenstein 3D","Duke Nukem 3D","Doom was made by id Software in Texas."]],"hard":[["What was the Nintendo Entertainment System called in Japan?","Famicom","Mega Drive","PC Engine","Saturn","The name is short for Family Computer."],["What was Pac-Man first called when it debuted in Japan?","Puck Man","Munch Man","Snack Man","Gobbler","The name echoes paku paku, a Japanese phrase for the sound of munching."],["Which 1982 Atari movie tie-in flopped so badly that unsold copies were buried in the desert?","E.T.","Tron","Jaws","Superman","A 2014 dig in Alamogordo, New Mexico, proved the legend was true."],["Which machine, released in 1972, was the first home video game console?","Magnavox Odyssey","Atari 2600","ColecoVision","Intellivision","It had no sound and used plastic overlays stuck onto the TV screen."],["In which 1980 arcade game do you defend six cities from falling warheads with a trackball?","Missile Command","Defender","Tempest","Berzerk","The game cannot be won. It simply ends with the words The End."],["Who created Mario, Donkey Kong and The Legend of Zelda?","Shigeru Miyamoto","Satoshi Tajiri","Hideo Kojima","Gunpei Yokoi","Zelda was inspired by his childhood exploring caves and woods near Kyoto."],["Which designer created SimCity and later The Sims?","Will Wright","Sid Meier","Peter Molyneux","John Carmack","The Sims grew out of his interest in architecture and dollhouses."],["What was the name of the toy robot sold with the NES in 1985?","R.O.B.","Robo-Pal","Gyro","T.O.M.","The letters stand for Robotic Operating Buddy."],["Which 1983 arcade game used cartoon animation on a laserdisc and starred Dirk the Daring?","Dragon’s Lair","Space Ace","Gauntlet","Joust","Its animation came from former Disney animator Don Bluth."],["Which text adventure opens with You are standing in an open field west of a white house?","Zork","Adventure","Rogue","Myst","Zork was written by students at MIT."]]},"games":{"easy":[["Which 80s party game has teams guess words from a teammate’s quick sketches?","Pictionary","Scattergories","Outburst","Trivial Pursuit","It was invented by a Seattle waiter named Rob Angel."],["Which card game keeps score by moving pegs along a wooden board?","Cribbage","Pinochle","Canasta","Rummy","The best possible hand in cribbage scores 29 points."],["Who won the 1972 world chess championship in Reykjavik, dubbed the Match of the Century?","Bobby Fischer","Garry Kasparov","Boris Spassky","Anatoly Karpov","At 15, he had become the youngest grandmaster in history up to that time."],["Which dolls, each sold with adoption papers, caused store stampedes in 1983?","Cabbage Patch Kids","Care Bears","Strawberry Shortcake","Rainbow Brite","Each doll carries the signature of creator Xavier Roberts on its backside."],["Which toy lets you push colored pegs into a lit screen to make glowing pictures?","Lite-Brite","Spirograph","Etch A Sketch","View-Master","Lite-Brite first reached toy stores in 1967."],["Which electronic game has four colored buttons that light up in a pattern you must repeat?","Simon","Bop It","Speak & Spell","Perfection","It was unveiled in 1978 at the New York nightclub Studio 54."],["In which dice game do players try for five of a kind?","Yahtzee","Farkle","Bunco","Craps","A Yahtzee is worth 50 points."],["In which board game do players build a rickety chain-reaction machine to catch plastic rodents?","Mouse Trap","Operation","Don’t Break the Ice","Perfection","The machine was inspired by the cartoons of Rube Goldberg."],["Which drawing toy uses plastic gears and pens to make looping patterns?","Spirograph","Colorforms","Lite-Brite","Magna Doodle","It was invented by a British engineer in the 1960s."],["Which toy soldier was billed as America’s movable fighting man?","G.I. Joe","Action Man","Stretch Armstrong","He-Man","Hasbro invented the term action figure to sell him to boys in 1964."]],"medium":[["In Stratego, which lowly piece can capture the top-ranked Marshal?","Spy","Scout","Miner","Sergeant","The trick only works when the Spy is the one who attacks."],["In the card game bridge, how many cards is each player dealt?","13","7","10","12","With four players, that uses up the entire deck."],["Which 1980s talking toy moved his eyes and mouth while playing story cassettes?","Teddy Ruxpin","Glo Worm","My Buddy","Pound Puppy","His best friend in the stories is an eight-legged Octopede named Grubby."],["How many small squares are in a standard sudoku grid?","81","49","64","100","The puzzle first appeared in a 1979 American magazine as Number Place."],["In the classic game Balderdash, players invent fake what for unusual words?","Definitions","Spellings","Rhymes","Synonyms","It grew out of an old parlor game played with a dictionary, called Fictionary."],["In the card game euchre, what are the two highest trump cards called?","Bowers","Jokers","Aces","Bullets","Both of them are jacks."],["Which trivia board game from Canada became a sensation in the 1980s?","Trivial Pursuit","Scruples","Outburst","Jeopardy!","Two Montreal journalists dreamed it up in 1979."],["In which board game do players press a plastic dome to pop the dice?","Trouble","Sorry!","Aggravation","Parcheesi","The dome is called the Pop-O-Matic."],["Which toy oven baked tiny cakes with the heat of a light bulb?","Easy-Bake Oven","Suzy Homemaker Oven","Betty Crocker Oven","Holly Hobbie Oven","It first went on sale in 1963."],["In a standard game of cribbage, how many points do you need to win?","121","100","150","200","That is twice around the board plus one hole."]],"hard":[["Which board game was called Criss-Crosswords before it got its famous name?","Scrabble","Boggle","Upwords","Bananagrams","It was invented during the Great Depression by architect Alfred Butts."],["In a standard deck, which ace traditionally has a large, ornate design?","Ace of spades","Ace of hearts","Ace of clubs","Ace of diamonds","English card makers once printed proof of tax payment on that card."],["In chess notation, which letter stands for the knight?","N","K","H","T","The letter K was already taken by the king."],["Silly Putty was invented by accident during a wartime search for a substitute for what?","Rubber","Leather","Silk","Steel","It was first sold as a toy inside plastic eggs in 1950."],["How many tiles are in a standard double-six set of dominoes?","28","24","32","36","A domino with the same number on both ends is called a double."],["Which game took off in 1966 after Johnny Carson played it on TV with Eva Gabor?","Twister","Operation","Yahtzee","Mouse Trap","Its inventors first called the game Pretzel."],["Which game company, founded in 1860, made The Game of Life?","Milton Bradley","Parker Brothers","Hasbro","Mattel","Its founder also helped spread kindergartens across America."],["Which chess opening begins with the moves e4 and c5?","Sicilian Defense","French Defense","King’s Gambit","Ruy Lopez","It is the most popular reply to a first move of e4."],["How many spaces are on a standard Monopoly board?","40","36","44","52","Twenty-eight of them are properties you can buy."],["The board game Othello is based on which older game?","Reversi","Go","Pente","Mancala","Its slogan is a minute to learn, a lifetime to master."]]},"sports":{"easy":[["Which defensive end, called the Minister of Defense, signed with the Packers in 1993?","Reggie White","Bruce Smith","Sean Jones","Chris Doleman","He had three sacks in the Packers’ Super Bowl XXXI victory."],["Which Lakers point guard’s real first name is Earvin?","Magic Johnson","Isiah Thomas","John Stockton","Byron Scott","A sportswriter gave him the nickname after a huge high school game in Michigan."],["Which Brewers legend played all 20 of his seasons in Milwaukee, at shortstop and center field?","Robin Yount","Paul Molitor","Cecil Cooper","Jim Gantner","He won MVP awards at two different positions, in 1982 and 1989."],["Which Pittsburgh Penguins legend wore number 66 and later became the team’s owner?","Mario Lemieux","Jaromir Jagr","Ron Francis","Paul Coffey","He scored on the very first shot of his very first NHL shift in 1984."],["Which team did the Packers beat in Super Bowl XXXI in New Orleans?","New England Patriots","Denver Broncos","Buffalo Bills","San Diego Chargers","The 35-21 win gave Green Bay its first championship in 29 years."],["In baseball statistics, what does RBI stand for?","Runs batted in","Runs by inning","Runners brought in","Runs before innings","RBI did not become an official big league statistic until 1920."],["Bo Jackson was an All-Star in which two professional sports?","Football and baseball","Football and basketball","Baseball and basketball","Baseball and hockey","He was MVP of baseball’s 1989 All-Star Game and an NFL Pro Bowl pick in 1990."],["Which bowl game, the Granddaddy of Them All, did the Badgers win on New Year’s Day 1994?","The Rose Bowl","The Orange Bowl","The Sugar Bowl","The Cotton Bowl","Wisconsin beat UCLA 21-16 for the school’s first win ever in that game."],["Which 1992 Olympic basketball squad featured Jordan, Bird and Barkley?","The Dream Team","The Redeem Team","The Fab Five","The Bad Boys","The team won its games in Barcelona by an average of almost 44 points."],["Which arena was the Milwaukee Bucks’ home from 1988 to 2018?","The Bradley Center","The MECCA","The Kohl Center","The Resch Center","It was a gift to the state from Jane Bradley Pettit in memory of her father."]],"medium":[["Which Bucks legend, born Lew Alcindor, made the skyhook famous?","Kareem Abdul-Jabbar","Bob Lanier","Sidney Moncrief","Marques Johnson","He led the Bucks to the 1971 NBA title in only the team’s third season."],["Which team beat the Brewers in seven games in the 1982 World Series?","St. Louis Cardinals","California Angels","Baltimore Orioles","Philadelphia Phillies","It was nicknamed the Suds Series because both cities are famous for brewing."],["Which Badgers running back won the 1999 Heisman Trophy?","Ron Dayne","Brent Moss","Terrell Fletcher","Michael Bennett","Fans nicknamed the powerful runner the Great Dayne."],["Which 49ers receiver wore number 80 and caught touchdowns from both Montana and Young?","Jerry Rice","John Taylor","Dwight Clark","Terrell Owens","He played his college ball at tiny Mississippi Valley State."],["Which NHL team did Wayne Gretzky lead to four Stanley Cups in the 1980s?","Edmonton Oilers","Calgary Flames","New York Islanders","Montreal Canadiens","His 1988 trade to the Los Angeles Kings stunned all of Canada."],["Which Packers kick returner was named MVP of Super Bowl XXXI?","Desmond Howard","Antonio Freeman","Andre Rison","Robert Brooks","His 99-yard kickoff return touchdown broke the game open in the third quarter."],["Which team did the Packers beat in the famous Ice Bowl?","Dallas Cowboys","Cleveland Browns","New York Giants","Los Angeles Rams","Green Bay won 21-17 on a quarterback sneak in the final seconds."],["Which gymnast landed a vault on an injured ankle to help the US win team gold in 1996?","Kerri Strug","Shannon Miller","Dominique Dawes","Dominique Moceanu","Coach Bela Karolyi carried her to the medal stand afterward."],["In bowling, what are three strikes in a row called?","A turkey","A goose","A trifecta","A hat trick","The name is said to come from old tournaments that gave out turkeys as prizes."],["Which Orioles shortstop broke Lou Gehrig’s streak of consecutive games played in 1995?","Cal Ripken Jr.","Ozzie Smith","Alan Trammell","Barry Larkin","His streak finally ended at 2,632 games in 1998."]],"hard":[["Whose number 14 was the first jersey number the Packers ever retired?","Don Hutson","Tony Canadeo","Ray Nitschke","Curly Lambeau","He led the NFL in catches eight times, and his number was retired in 1951."],["Before moving to Milwaukee in 1970, the Brewers spent one season as which team?","Seattle Pilots","Kansas City Athletics","Washington Senators","St. Louis Browns","The sale was approved about a week before opening day in 1970."],["Which guard known as the Big O helped the Bucks win the 1971 NBA championship?","Oscar Robertson","Jerry West","Walt Frazier","Earl Monroe","He averaged a triple-double for a full season with Cincinnati in 1961-62."],["Which former Badgers hockey star scored twice against the Soviets in the Miracle on Ice?","Mark Johnson","Mike Eruzione","Neal Broten","Dave Christian","His father, Badger Bob Johnson, coached Wisconsin to three national titles."],["Which Steelers running back caught the Immaculate Reception in 1972?","Franco Harris","Rocky Bleier","Frenchy Fuqua","Preston Pearson","He scooped the deflected pass just above the turf and ran it in to beat the Raiders."],["What nickname is given to the group of teams that made up the NHL from 1942 to 1967?","The Original Six","The Founding Five","The First Eight","The Charter Seven","They were Boston, Chicago, Detroit, Montreal, New York and Toronto."],["Which speed skater from Madison won five gold medals at the 1980 Winter Olympics?","Eric Heiden","Dan Jansen","Bonnie Blair","Apolo Ohno","He won every men’s race from 500 to 10,000 meters, then became a doctor."],["Which Jets quarterback guaranteed a win before Super Bowl III and then delivered?","Joe Namath","Johnny Unitas","Len Dawson","Fran Tarkenton","The Jets beat the heavily favored Baltimore Colts 16-7."],["On a baseball scorecard, which letter stands for a strikeout?","K","S","X","O","A backward K means the batter struck out looking, without swinging."],["Which Yankee hit safely in 56 straight games during the 1941 season?","Joe DiMaggio","Lou Gehrig","Mickey Mantle","Babe Ruth","After the streak ended, he started a new one that lasted 16 more games."]]},"animals":{"easy":[["Lassie, the heroic dog of film and TV, was which breed?","Rough Collie","German Shepherd","Golden Retriever","Irish Setter","Lassie was a female character, but she was played by male dogs."],["In Jurassic Park, which dinosaurs stalk the two kids through the kitchen?","Velociraptors","Gallimimus","Pteranodons","Carnotaurus","The movie’s raptors were modeled on a larger relative called Deinonychus."],["What is a group of geese on the ground called?","Gaggle","Covey","Colony","Bevy","Once geese are flying in formation, the group is called a skein."],["In the Pixar film A Bug’s Life, the hero Flik is what kind of insect?","An ant","A grasshopper","A ladybug","A stick insect","Real ants can carry many times their own body weight."],["In Disney’s The Little Mermaid, Sebastian is what kind of sea creature?","Crab","Lobster","Shrimp","Seahorse","Many people remember Sebastian as a lobster, but he is officially a crab."],["Which Wisconsin burrower is also known as a woodchuck?","Groundhog","Muskrat","Gopher","Prairie dog","Another nickname is whistle-pig, for the shrill alarm call it makes."],["In The Lion King, Timon is what kind of animal?","Meerkat","Prairie dog","Weasel","Ferret","Meerkats take turns standing guard while the rest of the group looks for food."],["What is the largest member of the deer family?","Moose","Caribou","Mule deer","Red deer","A bull moose grows a brand-new set of antlers every year."],["Which animal’s name comes from Greek words meaning nose horn?","Rhinoceros","Hippopotamus","Armadillo","Porcupine","Hippopotamus, by the way, comes from the Greek for river horse."],["In Charlotte’s Web, Templeton is what kind of animal?","A rat","A goose","A sheep","A pig","E. B. White wrote the story on his own farm in Maine."]],"medium":[["The slobbery star of the 1992 comedy Beethoven is which breed of dog?","St. Bernard","Newfoundland","Great Pyrenees","Bernese Mountain Dog","The breed is named for a hospice in the Alps where monks used the dogs for rescues."],["Harry Potter’s Hedwig is which species of owl?","Snowy owl","Barn owl","Great horned owl","Tawny owl","Unlike most owls, snowy owls often hunt during the day."],["What is a female fox called?","Vixen","Doe","Sow","Jenny","A male fox is called a dog or a tod, and the babies are kits."],["Which spider is known for a violin-shaped mark on its back?","Brown recluse","Black widow","Wolf spider","Hobo spider","It has six eyes arranged in pairs, while most spiders have eight."],["Which great ape’s name means person of the forest in Malay?","Orangutan","Bonobo","Gorilla","Chimpanzee","Orangutans are the largest animals that live mostly in trees."],["Which land mammal has the longest pregnancy, lasting about 22 months?","Elephant","Giraffe","Camel","Hippo","A newborn elephant calf can weigh more than 200 pounds."],["In Jurassic Park, which frilled dinosaur spits venom at Dennis Nedry?","Dilophosaurus","Compsognathus","Gallimimus","Baryonyx","The real animal was far bigger, and there is no evidence it had a frill or venom."],["True caviar comes from the eggs of which ancient fish, also found in Wisconsin’s Lake Winnebago?","Sturgeon","Salmon","Walleye","Catfish","Lake sturgeon can live for more than 100 years."],["Wisconsin’s official state insect is which busy pollinator?","Honeybee","Monarch butterfly","Bumblebee","Ladybug","Honeybees are not native to North America; settlers brought them from Europe."],["For sea turtles and alligators, what decides whether a hatchling is male or female?","Nest temperature","Egg size","Moon phase","Mother’s age","In sea turtles, warmer sand produces more females."]],"hard":[["Which microscopic animal, nicknamed the water bear, has survived exposure to outer space?","Tardigrade","Rotifer","Nematode","Copepod","Tardigrades can dry out for years and then revive with a drop of water."],["Which shy forest animal with zebra-striped legs is the giraffe’s closest living relative?","Okapi","Bongo","Kudu","Tapir","The okapi was unknown to Western science until 1901."],["The roadrunner, of cartoon fame, belongs to which family of birds?","Cuckoos","Quails","Pheasants","Plovers","Real roadrunners run about 20 miles per hour, which is slower than a coyote."],["Besides the platypus, which spiny animals are the only other mammals that lay eggs?","Echidnas","Hedgehogs","Porcupines","Tenrecs","A baby echidna is called a puggle."],["Which Australian bird can mimic chainsaws, car alarms and camera shutters?","Lyrebird","Kookaburra","Cassowary","Emu","The male’s tail feathers fan out in the shape of an ancient harp called a lyre."],["A leveret is the young of which animal?","Hare","Otter","Weasel","Lynx","Unlike baby rabbits, leverets are born with fur and with their eyes open."],["Which feathered fossil, found in Germany in 1861, became a famous link between dinosaurs and birds?","Archaeopteryx","Pteranodon","Microraptor","Compsognathus","It had feathered wings like a bird but teeth and a long bony tail like a reptile."],["Which ancient sea creature has blue blood that has long been used to test medicines for safety?","Horseshoe crab","Nautilus","Sea urchin","Giant isopod","Despite the name, it is more closely related to spiders than to crabs."],["Which white crane, North America’s tallest bird, was reintroduced to Wisconsin beginning in 2001?","Whooping crane","Sandhill crane","Siberian crane","Common crane","Ultralight aircraft once led young whooping cranes south to teach them to migrate."],["Which African dog breed is nicknamed the barkless dog?","Basenji","Rhodesian Ridgeback","Saluki","Whippet","Instead of barking, a Basenji makes a sound a lot like a yodel."]]},"sci":{"easy":[["What is the medical term for high blood pressure?","Hypertension","Hypotension","Hyperglycemia","Tachycardia","Blood pressure is written as two numbers, such as 120 over 80."],["Which part of the atmosphere made 1980s headlines for a hole over Antarctica?","The ozone layer","The ionosphere","The magnetosphere","The mesosphere","A 1987 treaty, the Montreal Protocol, phased out the chemicals that caused it."],["What 1990s internet connection tied up the phone line and screeched as it connected?","Dial-up","Broadband","Fiber optic","Satellite","A typical dial-up modem topped out at 56 kilobits per second."],["Which common painkiller is also known as acetylsalicylic acid?","Aspirin","Ibuprofen","Acetaminophen","Naproxen","The Bayer company began selling it under that name in 1899."],["Which bow-tied TV host was known as the Science Guy in the 1990s?","Bill Nye","Mr. Wizard","Beakman","Mr. Rogers","Before television, he worked as a mechanical engineer at Boeing."],["What brand-name coating made nonstick frying pans famous?","Teflon","Kevlar","Pyrex","Formica","It was discovered by accident in 1938 by a chemist working on refrigerator gases."],["Which volcano in Washington State erupted dramatically in May 1980?","Mount St. Helens","Mount Rainier","Mount Hood","Mount Baker","The blast lowered the mountain’s summit by about 1,300 feet."],["What does LED stand for, as in LED light bulbs?","Light-emitting diode","Low-energy device","Light-enhancing display","Laser-emitting diode","The inventors of the blue LED won the 2014 Nobel Prize in Physics."],["Which blood type is known as the universal donor for red blood cells?","O negative","AB positive","A positive","B negative","Hospitals reach for it in emergencies when there is no time to check a blood type."]],"medium":[["What tough tissue connects a muscle to a bone?","Tendon","Ligament","Cartilage","Marrow","The Achilles tendon at your heel is the thickest and strongest in the body."],["In the 1996 movie Twister, storms are rated F1 to F5 on which scale?","The Fujita scale","The Saffir-Simpson scale","The Mohs scale","The Mercalli scale","It is named for Ted Fujita, a storm researcher nicknamed Mr. Tornado."],["In a computer, what does RAM stand for?","Random-access memory","Rapid-access memory","Read-and-move memory","Remote array memory","RAM forgets everything it holds when the power is switched off."],["Scurvy, once the curse of long sea voyages, comes from a lack of which nutrient?","Vitamin C","Vitamin A","Vitamin K","Vitamin B6","British sailors got the nickname limeys from the citrus juice they were given."],["Which astronomer hosted the 1980 TV series Cosmos?","Carl Sagan","Isaac Asimov","Arthur C. Clarke","Patrick Moore","He helped choose the sounds and images sent into space on the Voyager probes."],["Which acid gives vinegar its sour bite?","Acetic acid","Citric acid","Lactic acid","Malic acid","Household vinegar is only about 5 percent acid, and the rest is mostly water."],["Which famous fault runs through California near San Francisco?","The San Andreas Fault","The New Madrid Fault","The Wasatch Fault","The Denali Fault","It marks where the Pacific and North American plates grind past each other."],["What unit does your electric bill use to measure the energy you used?","Kilowatt-hours","Volt-hours","Amp-minutes","Ohm-seconds","One of them is enough to run a 1,000-watt microwave for a full hour."],["Which French explorer co-invented the Aqua-Lung and filmed undersea TV specials?","Jacques Cousteau","Jules Verne","Jacques Piccard","Louis Blériot","His research ship, a converted minesweeper, was named Calypso."]],"hard":[["What flap of tissue covers your windpipe when you swallow?","The epiglottis","The uvula","The larynx","The esophagus","When the timing slips, food goes down the wrong pipe and makes you cough."],["On a weather map, what is a line joining places with equal air pressure called?","Isobar","Isotherm","Isohyet","Meridian","Isobars packed tightly together mean strong winds."],["Which US research network, launched in 1969, grew into the internet?","ARPANET","Usenet","Ethernet","Intranet","Its first message was meant to be LOGIN, but the system crashed after LO."],["Who developed the first successful polio vaccine, announced in 1955?","Jonas Salk","Albert Sabin","Louis Pasteur","Frederick Banting","He never patented it, famously asking whether you could patent the sun."],["Which friar is called the father of genetics for pea plant studies he published in 1866?","Gregor Mendel","Carl Linnaeus","Luther Burbank","Robert Hooke","His work was ignored for decades and only rediscovered around 1900."],["What is the chemical name for baking soda?","Sodium bicarbonate","Sodium carbonate","Calcium carbonate","Potassium bitartrate","It needs an acid such as buttermilk or lemon juice to make batter rise."],["What is the zone called where one tectonic plate slides beneath another?","A subduction zone","A rift valley","A transform fault","A hot spot","The deepest ocean trenches form along these zones."],["What does a transformer raise or lower in an electrical circuit?","Voltage","Frequency","Resistance","Capacitance","Power lines carry very high voltage so less energy is lost over long distances."],["Which plant tissue carries water up from the roots to the leaves?","Xylem","Phloem","Cambium","Pith","Wood is mostly old xylem, which is how tree trunks grow thicker each year."]]},"space":{"easy":[["Which space telescope rode into orbit aboard the shuttle Discovery in 1990?","Hubble","Kepler","Spitzer","Chandra","Its main mirror was flawed at launch, and astronauts fixed its vision in 1993."],["What was the name of the NASA program that put Americans on the Moon?","Apollo","Gemini","Mercury","Skylab","Six Apollo missions landed on the Moon between 1969 and 1972."],["What did Neil Armstrong and Buzz Aldrin plant on the Moon in 1969?","An American flag","A pine tree","A wooden cross","A lightning rod","Aldrin said the blast of their liftoff knocked it over."],["What do Russians call their space travelers?","Cosmonauts","Astronauts","Taikonauts","Aeronauts","The word comes from Greek for sailor of the universe."],["What powdered orange drink became famous after astronauts took it into space?","Tang","Kool-Aid","Hi-C","Sunny D","John Glenn drank it in orbit in 1962."],["Which planet is known as both the Morning Star and the Evening Star?","Venus","Mars","Jupiter","Mercury","After the Sun and the Moon, Venus is the brightest object in our sky."],["Which space shuttle broke apart shortly after liftoff in January 1986?","Challenger","Columbia","Discovery","Atlantis","Teacher Christa McAuliffe was among the seven crew members lost."],["Finish Neil Armstrong’s line from the Moon: one small step for man, one giant leap for what?","Mankind","America","Science","The world","Armstrong said he meant to say one small step for a man."],["How many astronauts flew on each Apollo mission to the Moon?","3","2","5","7","Two landed on the Moon while the third stayed in orbit above."],["What was the name of America’s first space station, launched in 1973?","Skylab","Mir","Freedom","Salyut","Pieces of Skylab fell on Western Australia when it came down in 1979."]],"medium":[["Which comet swung past Earth in 1986 and returns about every 76 years?","Halley’s Comet","Comet Hale-Bopp","Comet Hyakutake","Comet Kohoutek","Mark Twain was born in a year it appeared and died the year it came back."],["In the 1995 film Apollo 13, which actor played commander Jim Lovell?","Tom Hanks","Kevin Bacon","Bill Paxton","Ed Harris","The real Jim Lovell has a cameo as a ship’s captain at the end."],["What name was given to the first group of American astronauts, introduced in 1959?","The Mercury Seven","The Apollo Seven","The Original Six","The Gemini Nine","Their story was told in the book and film The Right Stuff."],["Which giant rocket carried the Apollo astronauts toward the Moon?","Saturn V","Atlas","Titan II","Redstone","It stood 363 feet tall, higher than the Statue of Liberty."],["Which two spacecraft, one American and one Soviet, docked in orbit in 1975?","Apollo and Soyuz","Gemini and Vostok","Skylab and Salyut","Mercury and Voskhod","The crews shook hands through the open hatch."],["What was the name of the lunar module that landed on the Moon during Apollo 11?","Eagle","Columbia","Falcon","Intrepid","Columbia was the command module that stayed in orbit."],["Which Soviet and Russian space station orbited Earth from 1986 until 2001?","Mir","Salyut 1","Skylab","Zarya","Mir means both peace and world in Russian."],["Who was the first woman in space, in 1963?","Valentina Tereshkova","Sally Ride","Svetlana Savitskaya","Judith Resnik","She orbited Earth 48 times aboard Vostok 6."],["Which comet broke into pieces and crashed into Jupiter in 1994?","Shoemaker-Levy 9","Hale-Bopp","Hyakutake","Halley’s Comet","The scars it left in Jupiter’s clouds could be seen from Earth for months."],["Who was the last person to walk on the Moon, in December 1972?","Gene Cernan","Harrison Schmitt","Alan Bean","Jim Lovell","Cernan was the commander of Apollo 17."]],"hard":[["Which Space Shuttle was the first to fly into orbit, in April 1981?","Columbia","Challenger","Discovery","Enterprise","The test shuttle Enterprise, named after the Star Trek ship, never flew in space."],["Who was the first American woman to walk in space, in 1984?","Kathryn Sullivan","Sally Ride","Judith Resnik","Shannon Lucid","Sullivan later dove to the deepest point in the ocean."],["Which Soviet cosmonaut made the first spacewalk, in 1965?","Alexei Leonov","Yuri Gagarin","Gherman Titov","Vladimir Komarov","His suit ballooned so much he had to let out air to get back inside."],["Which planet did William Herschel discover in 1781?","Uranus","Neptune","Saturn","Pluto","He wanted to name it after King George III."],["Which probe, launched in 1972, was the first to fly past Jupiter?","Pioneer 10","Voyager 2","Galileo","Mariner 4","It carries a gold plaque showing where Earth is."],["Which Apollo 11 astronaut stayed in orbit and never walked on the Moon?","Michael Collins","Buzz Aldrin","Jim Lovell","Gene Cernan","Collins circled alone behind the Moon, out of radio contact with everyone."],["Which chimpanzee rode a Mercury capsule into space in January 1961?","Ham","Enos","Bonzo","Laika","Ham’s short flight paved the way for Alan Shepard’s that May."],["What was the first probe to land on Mars and send back pictures for years, starting in 1976?","Viking 1","Pathfinder","Mariner 9","Pioneer 10","Viking 1 kept working on the surface for more than six years."],["Which astronaut hit golf balls on the Moon in 1971?","Alan Shepard","Buzz Aldrin","John Young","Pete Conrad","Shepard smuggled the head of a six-iron aboard Apollo 14."],["Which physicist’s name is on the belts of radiation that circle Earth, found in 1958?","James Van Allen","Edwin Hubble","Robert Goddard","Carl Sagan","Van Allen was a professor at the University of Iowa."]]},"world":{"easy":[["The Lord of the Rings movies were filmed in which country?","New Zealand","Ireland","Iceland","Scotland","Fans can still visit the Hobbiton movie set on a New Zealand sheep farm."],["The movie Cool Runnings follows a bobsled team from which island nation?","Jamaica","The Bahamas","Barbados","Trinidad and Tobago","The real Jamaican team made its Winter Olympics debut at Calgary in 1988."],["The flag known as the Union Jack belongs to which country?","United Kingdom","Ireland","Denmark","Netherlands","It blends the crosses of the patron saints of England, Scotland and Ireland."],["Which country is known as the Emerald Isle?","Ireland","Scotland","Iceland","New Zealand","The nickname comes from its green countryside."],["Which country is home to the Matterhorn and famous for watches, chocolate and banks?","Switzerland","Austria","Belgium","Sweden","It has four national languages."],["What is the capital of Russia?","Moscow","St. Petersburg","Kiev","Minsk","The Kremlin and Red Square sit at the heart of the city."],["Which ocean lies between Africa and Australia?","The Indian Ocean","The Atlantic Ocean","The Pacific Ocean","The Arctic Ocean","It is the warmest of the world’s oceans."],["The Berlin Wall divided a city in which country?","Germany","Poland","Austria","Russia","The wall came down in November 1989."],["The 1986 Chernobyl nuclear accident happened in what is now which country?","Ukraine","Russia","Poland","Belarus","The nearby city of Pripyat was emptied and still stands abandoned."],["Which country hosts the running of the bulls in the city of Pamplona?","Spain","Mexico","Portugal","Italy","Ernest Hemingway made the festival famous in his novel The Sun Also Rises."]],"medium":[["The Upper Midwest saying uff da comes from which language?","Norwegian","German","Polish","Finnish","Norwegian settlers brought the phrase to Wisconsin and Minnesota in the 1800s."],["The rock-carved city of Petra, seen in an Indiana Jones movie, is in which country?","Jordan","Egypt","Turkey","Morocco","Petra’s rose-colored Treasury played the temple in The Last Crusade."],["Which country was known as Siam, as in the musical The King and I?","Thailand","Vietnam","Malaysia","Myanmar","Siam first changed its name to Thailand in 1939."],["The Little Mermaid statue sits on a harbor rock in which city?","Copenhagen","Stockholm","Oslo","Amsterdam","The statue honors a Hans Christian Andersen fairy tale and is only about four feet tall."],["The Chunnel, opened in 1994, carries trains beneath which body of water?","English Channel","North Sea","Irish Sea","Bay of Biscay","The ride under the sea between England and France takes about 35 minutes."],["The Sound of Music is set among the mountains of which country?","Austria","Switzerland","Germany","Liechtenstein","The movie was shot in and around Salzburg, the birthplace of Mozart."],["Which Spanish city is famous for the running of the bulls?","Pamplona","Seville","Valencia","Madrid","Ernest Hemingway made the festival famous in The Sun Also Rises."],["What was the African country of Zimbabwe called before 1980?","Rhodesia","Zaire","Gold Coast","Upper Volta","It was named after the British businessman Cecil Rhodes."],["Which country is the second-largest in the world by area?","Canada","China","United States","Brazil","It also has the longest coastline of any country."],["What is the Aboriginal name for the giant red rock once known as Ayers Rock?","Uluru","Kakadu","Bondi","Kata Tjuta","Climbing it has been banned since 2019."]],"hard":[["What is the capital of Morocco?","Rabat","Casablanca","Marrakech","Tangier","Many people guess Casablanca, the bigger city made famous by the 1942 film."],["The legendary far-off city of Timbuktu is a real place in which country?","Mali","Niger","Chad","Sudan","Timbuktu was once a rich center of trade and learning on the edge of the Sahara."],["Which country has three capital cities instead of one?","South Africa","Costa Rica","Saudi Arabia","Nigeria","Pretoria, Cape Town and Bloemfontein each host one branch of government."],["Which island nation off India was called Ceylon until 1972?","Sri Lanka","Maldives","Mauritius","Seychelles","The old name lives on in Ceylon tea, still grown in the island’s hills."],["The Colossus, a wonder of the ancient world, stood on which Greek island?","Rhodes","Crete","Corfu","Mykonos","The bronze giant stood for only about 54 years before an earthquake toppled it."],["Which country’s flag features its famous temple, Angkor Wat?","Cambodia","Laos","Myanmar","Vietnam","Angkor Wat was built in the 1100s as a temple to the Hindu god Vishnu."],["The giant saguaro cactus grows wild only in which desert?","Sonoran Desert","Mojave Desert","Chihuahuan Desert","Great Basin Desert","A saguaro can take 75 years or more to grow its first arm."],["What is the capital of Vietnam?","Hanoi","Ho Chi Minh City","Da Nang","Hue","Ho Chi Minh City, once called Saigon, is the country’s biggest city."],["Which African lake is the main source of the White Nile?","Lake Victoria","Lake Tanganyika","Lake Chad","Lake Malawi","It is the largest lake in Africa."],["Which country was formerly called Burma?","Myanmar","Bangladesh","Bhutan","Laos","The name was officially changed in 1989."]]},"usa":{"easy":[["The sitcom Cheers was set in a bar in which city?","Boston","Philadelphia","Baltimore","Providence","The real Boston bar used for the outside shots was called the Bull & Finch Pub."],["That ’70s Show was set in the made-up town of Point Place in which state?","Wisconsin","Michigan","Minnesota","Illinois","Wisconsin license plates proudly read America’s Dairyland."],["Elvis Presley’s Graceland mansion is in which city?","Memphis","Nashville","Tupelo","Las Vegas","Graceland’s Jungle Room has green shag carpet on the floor and the ceiling."],["Motown Records took its name from the nickname of which city?","Detroit","Chicago","Cleveland","St. Louis","Motown is short for Motor Town, a nod to the city’s car factories."],["The baseball movie Field of Dreams was set and filmed in which state?","Iowa","Kansas","Nebraska","Indiana","The ball field from the movie still sits among the cornfields in Dyersville."],["Chicago’s Willis Tower was known for decades by what earlier name?","Sears Tower","Hancock Tower","Tribune Tower","Wrigley Tower","The name changed in 2009, but plenty of Chicagoans still use the old one."],["Which river carved the Grand Canyon?","Colorado River","Rio Grande","Snake River","Columbia River","The river dug the canyon about a mile deep over millions of years."],["Which city is known as the City of Brotherly Love?","Philadelphia","Boston","Baltimore","Pittsburgh","The name comes from the Greek words for love and brother."],["Which state is known as the Garden State?","New Jersey","Georgia","Oregon","Virginia","It has more people per square mile than any other state."],["Which Tennessee city is known as Music City?","Nashville","Memphis","Knoxville","Chattanooga","The Grand Ole Opry has broadcast from there since 1925."]],"medium":[["Happy Days and its spinoff Laverne & Shirley both began in which Midwest city?","Milwaukee","Chicago","Cincinnati","Cleveland","A bronze statue of the Fonz stands along Milwaukee’s RiverWalk."],["In the classic computer game The Oregon Trail, the journey starts in which state?","Missouri","Kansas","Nebraska","Illinois","Players stock up their wagon in the town of Independence before heading west."],["Prince built his Paisley Park studio just outside which Midwest city?","Minneapolis","Chicago","Kansas City","Indianapolis","Purple Rain was filmed at First Avenue, a real Minneapolis nightclub."],["Hoover Dam sits on the border between Arizona and which state?","Nevada","Utah","California","New Mexico","The dam was known as Boulder Dam for years and holds back Lake Mead."],["Which South Dakota town is home to a famous drug store that advertises free ice water?","Wall","Deadwood","Sturgis","Custer","Its billboards line the highway for hundreds of miles."],["Which Wisconsin city calls itself the Toilet Paper Capital of the World?","Green Bay","Appleton","Neenah","Wausau","Splinter-free toilet paper was first made there in the 1930s."],["Which Wisconsin city gave its name to a famous brand of bib overalls?","Oshkosh","Kenosha","Racine","Janesville","The company started there in 1895."],["Which state was the last of the lower 48 to join the Union, in 1912?","Arizona","New Mexico","Oklahoma","Utah","It became a state on Valentine’s Day."],["Which Wisconsin city is the home of Harley-Davidson motorcycles?","Milwaukee","Kenosha","Racine","Waukesha","The company began in a small wooden shed in 1903."],["Which U.S. city is known as the Mile High City?","Denver","Salt Lake City","Santa Fe","Boise","One step of the Colorado Capitol is marked as exactly one mile above sea level."]],"hard":[["The Mississippi River begins at which small lake in Minnesota?","Lake Itasca","Lake Pepin","Leech Lake","Mille Lacs Lake","At Itasca, visitors can walk across the Mississippi on a row of stepping stones."],["Which island national park in Lake Superior is known for its wolves and moose?","Isle Royale","Madeline Island","Beaver Island","Washington Island","Isle Royale belongs to Michigan, though it lies much closer to Minnesota and Canada."],["America’s first kindergarten opened in 1856 in which Wisconsin city?","Watertown","Sheboygan","Racine","Oshkosh","Margarethe Schurz started the class, taught in German, in her home."],["Which Wisconsin city claims to be the birthplace of the ice cream sundae, in 1881?","Two Rivers","Manitowoc","Sheboygan","Kenosha","Ithaca, New York, makes the same claim, and the two towns still argue about it."],["Which Wisconsin town is home to the Fresh Water Fishing Hall of Fame and its giant muskie?","Hayward","Minocqua","Eagle River","Rhinelander","Visitors can stand inside the open jaws of the four-story fish."],["Which Wisconsin city switched on one of the world’s first hydroelectric power plants in 1882?","Appleton","Wausau","Eau Claire","Beloit","The plant on the Fox River lit a paper mill and a nearby home."],["Which U.S. state capital is named for a German chancellor?","Bismarck","Pierre","Helena","Lincoln","North Dakota chose the name hoping to attract German investors."],["Which Wisconsin city is known as the birthplace of the Republican Party, in 1854?","Ripon","Racine","Janesville","Beloit","The meeting was held in a small white schoolhouse that still stands."],["The House on the Rock, a famously odd attraction, is near which Wisconsin town?","Spring Green","Baraboo","Wisconsin Dells","Mineral Point","It holds what it bills as the world’s largest indoor carousel."],["Which Wisconsin city, home of the Circus World Museum, was the winter home of the Ringling Brothers?","Baraboo","Delavan","Oshkosh","Wausau","The Ringling brothers started their circus there in 1884."]]},"history":{"easy":[["What was the nickname for the computer glitch feared at the stroke of midnight on January 1, 2000?","The Y2K bug","The Melissa bug","The Pentium bug","The ILOVEYOU bug","The worry was that computers storing years as two digits would read 2000 as 1900."],["Which TV channel launched in 1981 by playing Video Killed the Radio Star?","MTV","VH1","HBO","Nickelodeon","It went on the air just after midnight on August 1, 1981."],["Which egg-shaped digital pet from Japan became a must-have toy in 1997?","Tamagotchi","Furby","Poo-Chi","Teddy Ruxpin","The name blends the Japanese word for egg with the word watch."],["Which president elected in 1980 had earlier been a Hollywood actor?","Ronald Reagan","Gerald Ford","George H. W. Bush","Richard Nixon","He loved jelly beans and kept a jar of them on his desk."],["Whose 1981 royal wedding to Prince Charles was watched by about 750 million people?","Diana Spencer","Sarah Ferguson","Grace Kelly","Sophie Rhys-Jones","Her wedding dress had a train 25 feet long."],["Which company introduced the Walkman portable cassette player in 1979?","Sony","Panasonic","Philips","Toshiba","The first model had two headphone jacks so a friend could listen along."],["Which Roman leader was warned to beware the Ides of March?","Julius Caesar","Augustus","Nero","Mark Antony","The month of July is named in his honor."],["Which Victorian author wrote Oliver Twist and A Christmas Carol?","Charles Dickens","Mark Twain","Thomas Hardy","Robert Louis Stevenson","He wrote A Christmas Carol in about six weeks."],["Whose huge signature on the Declaration of Independence made his name slang for a signature?","John Hancock","Samuel Adams","Patrick Henry","Benjamin Franklin","As president of the Continental Congress, he was the first to sign."],["Which motorcycle company was founded in Milwaukee in 1903?","Harley-Davidson","Indian Motorcycle","Triumph","Ducati","The first bikes were built in a small wooden shed in a Milwaukee backyard."]],"medium":[["Who followed Neil Armstrong out of the lander to become the second person on the Moon?","Buzz Aldrin","Michael Collins","Jim Lovell","Gene Cernan","His mother’s maiden name was Moon."],["Which 1985 benefit concert was staged in London and Philadelphia on the same day?","Live Aid","Farm Aid","Woodstock","Lollapalooza","Phil Collins played both shows by crossing the Atlantic on the Concorde."],["Which Civil War general became the 18th president?","Ulysses S. Grant","Robert E. Lee","William T. Sherman","Andrew Johnson","The S in his name came from a clerical mistake and did not stand for anything."],["In what year did the Wall Street crash that began the Great Depression happen?","1929","1919","1933","1941","October 29, 1929, one of the worst days of the crash, became known as Black Tuesday."],["Which pop artist turned Campbell’s soup cans into famous paintings in 1962?","Andy Warhol","Roy Lichtenstein","Jackson Pollock","Keith Haring","He painted 32 cans, one for each flavor the company sold."],["Which Egyptian city, named for its conqueror founder, held the ancient world’s most famous library?","Alexandria","Thebes","Memphis","Giza","Its giant lighthouse was one of the Seven Wonders of the Ancient World."],["Which famous escape artist grew up in Appleton, Wisconsin?","Harry Houdini","David Copperfield","Harry Blackstone","P. T. Barnum","He was born Erik Weisz in Budapest, Hungary."],["Which British captain mapped New Zealand and Australia’s east coast in the 1700s?","James Cook","William Bligh","George Vancouver","Horatio Nelson","His ship on that first Pacific voyage was HMS Endeavour."],["Which dolls, each sold with adoption papers, caused shopping frenzies at Christmas 1983?","Cabbage Patch Kids","Care Bears","Strawberry Shortcake","Rainbow Brite","Each doll came with its own unique name and a birth certificate."],["Which German-born empress ruled Russia from 1762 to 1796?","Catherine the Great","Maria Theresa","Empress Elizabeth","Queen Christina","Her 34-year reign was the longest of any woman to rule Russia."]],"hard":[["Which president later served as Chief Justice of the Supreme Court?","William Howard Taft","Woodrow Wilson","Calvin Coolidge","Warren G. Harding","In 1910 he started the tradition of presidents throwing a first pitch."],["Watertown, Wisconsin, is widely credited with opening America’s first what in 1856?","Kindergarten","Public library","Zoo","Fire department","Margarethe Schurz started it in her home, teaching in German."],["Which Scottish engineer improved the steam engine and has a unit of power named after him?","James Watt","Michael Faraday","James Joule","Lord Kelvin","He also came up with the term horsepower."],["Which company made the DynaTAC, the first handheld cell phone, nicknamed the brick?","Motorola","Nokia","Ericsson","AT&T","It cost $3,995 and gave about 30 minutes of talk time."],["Which general from Carthage famously led elephants across the Alps?","Hannibal","Scipio","Attila","Spartacus","He set out with about 37 elephants."],["Which English sea captain sailed around the world from 1577 to 1580?","Francis Drake","Walter Raleigh","Henry Hudson","John Cabot","He was knighted aboard his ship, the Golden Hind, in 1581."],["Which Norwegian artist painted The Scream?","Edvard Munch","Gustav Klimt","Wassily Kandinsky","Paul Gauguin","He made four versions of it in paint and pastel."],["The 19th Amendment gave American women the right to vote in what year?","1920","1890","1905","1935","Wisconsin was among the very first states to ratify it, on June 10, 1919."],["Which French king, known as the Sun King, turned Versailles into a grand palace?","Louis XIV","Louis XVI","Henry IV","Francis I","He ruled for 72 years, starting when he was four years old."]]},"food":{"easy":[["Which drink mix’s mascot is a giant smiling pitcher who bursts through walls?","Kool-Aid","Tang","Hi-C","Country Time","It was invented in Hastings, Nebraska, in 1927."],["Which pizza chain rewarded young readers with free personal pan pizzas through Book It?","Pizza Hut","Little Caesars","Godfather’s","Chuck E. Cheese","The reading program began in the mid-1980s."],["Which snack cake brand is famous for Twinkies, Ding Dongs and Ho Hos?","Hostess","Little Debbie","Drake’s","Tastykake","Twinkies were invented in 1930 and first had banana cream filling."],["Which baking brand’s mascot is a doughboy who giggles when poked in the belly?","Pillsbury","Betty Crocker","Duncan Hines","Bisquick","The Doughboy’s official name is Poppin’ Fresh."],["On a dessert menu, what does a la mode mean?","Served with ice cream","Served warm from the oven","Topped with whipped cream","Drizzled with chocolate","In French the phrase simply means in fashion."],["Which kind of skillet is seasoned with oil and can last for generations?","Cast iron","Stainless steel","Copper","Aluminum","The seasoning is a layer of oil baked on until it turns hard and slick."],["What is the title of the wine expert at a fine restaurant?","Sommelier","Maitre d’","Sous chef","Concierge","To earn the top title, candidates must identify wines in a blind tasting."],["Which hot dog brand, long based in Madison, Wisconsin, sends the Wienermobile around the country?","Oscar Mayer","Johnsonville","Usinger’s","Ball Park","The first Wienermobile hit the road in 1936."],["Which grain is slowly stirred with broth to make risotto?","Rice","Barley","Quinoa","Millet","Italian cooks favor short, starchy varieties such as Arborio and Carnaroli."],["Besides coconut, which fruit flavors a pina colada?","Pineapple","Mango","Banana","Passion fruit","Pina colada means strained pineapple in Spanish."]],"medium":[["Which pizza chain’s 1980s ads warned customers to avoid the Noid?","Domino’s","Little Caesars","Papa John’s","Sbarro","The Noid was a troublemaker in a red suit with rabbit ears."],["Which bubble gum came wrapped with a tiny comic strip starring a kid named Joe?","Bazooka","Dubble Bubble","Bubble Yum","Hubba Bubba","Joe was easy to spot thanks to his black eye patch."],["Which brand made the TV dinner famous in the 1950s?","Swanson","Stouffer’s","Banquet","Birds Eye","The first one was a turkey dinner served in a divided aluminum tray."],["Which starter of raw veggies, pickles and spreads is a Wisconsin supper club tradition?","Relish tray","Bread bowl","Antipasto platter","Charcuterie board","It often arrives with crackers and a crock of cheese spread."],["Which technique briefly boils vegetables and then plunges them into ice water?","Blanching","Braising","Searing","Poaching","The ice bath is called shocking, and it locks in bright color."],["Filet mignon is cut from which part of the cow?","Tenderloin","Brisket","Chuck","Round","In French, mignon means dainty or delicate."],["Which small, salty fish is blended into most Caesar dressings today?","Anchovy","Sardine","Herring","Mackerel","The salad is credited to Caesar Cardini’s restaurant in Tijuana, Mexico, in the 1920s."],["Which root vegetable gives borscht its deep red color?","Beets","Radishes","Turnips","Red potatoes","Borscht is often served with a spoonful of sour cream on top."],["Which red syrup gives a Shirley Temple its color?","Grenadine","Strawberry syrup","Raspberry cordial","Hibiscus syrup","It is traditionally made from pomegranate, not cherry."],["Baklava is made with paper-thin sheets of which dough?","Phyllo","Puff pastry","Choux","Brioche","The name comes from the Greek word for leaf."]],"hard":[["Authentic Roquefort cheese is made from the milk of which animal?","Sheep","Goat","Cow","Water buffalo","Roquefort is aged in natural limestone caves in southern France."],["Which rice-shaped pasta takes its name from the Italian word for barley?","Orzo","Ditalini","Pastina","Acini di pepe","Despite the name, it is made from wheat like other pasta."],["Vanilla beans are the seed pods of which kind of flower?","Orchid","Lily","Jasmine","Hibiscus","On most farms, each vanilla flower has to be pollinated by hand."],["Which nut is most often added to a Waldorf salad of apples, celery and mayonnaise?","Walnuts","Pecans","Almonds","Cashews","The 1890s original from New York’s Waldorf Hotel had no nuts at all; they were added later."],["Wiener schnitzel is a national dish of which country?","Austria","Germany","Hungary","Denmark","Wiener means Viennese, and the classic version is made with veal."],["Which citrus soda did Coca-Cola launch in the 1990s to take on Mountain Dew?","Surge","Josta","Slice","Jolt","It vanished in the early 2000s until fan campaigns helped bring it back."],["Which rich Mexican sauce often blends dried chiles, nuts, spices and a little chocolate?","Mole","Salsa verde","Adobo","Pico de gallo","The famous version from the city of Puebla can call for 20 or more ingredients."],["What is the name for flour and fat cooked together to thicken gumbo and gravy?","Roux","Slurry","Fond","Mirepoix","A dark Cajun version can take a half hour or more of constant stirring."],["The cheese town of New Glarus, Wisconsin, was founded by settlers from which country?","Switzerland","Norway","Germany","Netherlands","The settlers arrived in 1845 and named the town after their home region."],["What is the proper name for a chef’s tall white pleated hat?","Toque","Beret","Fez","Cloche","Its full name, toque blanche, is French for white hat."]]},"riddles":{"easy":[["Taller than trees, with roots no one sees, up it goes and yet never grows. What is it?","A mountain","A beanstalk","A sunflower","A giraffe","A mountain towers over forests, and its base lies hidden underground."],["Railroad crossing, look out for cars. Can you spell that without any Rs?","T-H-A-T","T-H-I-S","I-T","C-A-N-T","The riddle only asks you to spell the word that, which has no R in it."],["What is bought by the yard and worn by the foot?","Carpet","Socks","Shoelaces","Sandals","Carpet is sold by the square yard and worn down by feet walking on it."],["I shave every day, yet my beard stays the same. Who am I?","A barber","A baker","A sailor","A lumberjack","A barber shaves customers all day long, not his own beard."],["What has a foot at each end and a third foot in the middle?","A yardstick","A twelve-inch ruler","A tape measure","A thermometer","A yardstick is three feet long: one at each end and one in between."],["Which is correct to say: the yolk of an egg is white, or the yolk of an egg are white?","Neither, yolks are yellow","The yolk is white","The yolk are white","Both are correct","The grammar is a distraction, because egg yolks are yellow."],["You have two coins that total 30 cents, and one of them is not a nickel. What are the coins?","A quarter and a nickel","A dime and a quarter","Two dimes","A half dollar and a penny","One coin is not a nickel, but the other one is."],["I am dug from a mine and shut in a wooden case, yet almost everyone uses me. What am I?","Pencil lead","Table salt","Coal dust","Gold leaf","Pencil lead is graphite, which is mined and then sealed inside wood."]],"medium":[["5 machines make 5 widgets in 5 minutes. How many minutes do 100 machines need to make 100 widgets?","5","100","20","50","Each machine makes one widget in 5 minutes, so 100 machines make 100 in 5."],["It cries without a voice, flutters without wings and bites without teeth. What is it?","The wind","A river","A shadow","A statue","Wind howls, makes things flutter and has a cold bite, all with no body."],["A brick weighs 1 pound plus half a brick. How much does the brick weigh?","2 pounds","1 and a half pounds","3 pounds","1 pound","Half the brick must weigh 1 pound, so the whole brick weighs 2."],["I am a six-letter word. Take away my last letter and twelve remains. What word am I?","Dozens","Twelve","Eleven","Twenty","Dozens without its S is dozen, which means twelve."],["A farmer ferries a fox, a goose and a sack of grain one at a time so that nothing gets eaten. What goes first?","The goose","The fox","The sack of grain","It makes no difference","Only the fox and the grain can safely be left alone together."],["What breaks yet never falls, and what falls yet never breaks?","Day and night","Sun and moon","Thunder and lightning","Wind and rain","Day breaks at dawn, and night falls at dusk."],["Which year of the 1900s reads the same when written down and turned upside down?","1961","1991","1969","1911","Flipped over, the 6 becomes a 9 and the 9 a 6, so 1961 still reads 1961."],["A clock strikes once at 1, twice at 2 and so on. How many times does it strike from 1 through 12?","78","72","66","144","Adding the numbers 1 through 12 gives 78 strikes."],["Rearrange the letters of DORMITORY to describe what one often is.","Dirty room","Tidy room","Room to dry","Dry motor","Dirty room uses exactly the same nine letters as dormitory."]],"hard":[["Two look-alike guards: one always lies, one never does. One of two doors is safe. What do you ask either one?","Which would the other call safe?","Are you the one who lies?","Is your door the safe one?","Which door do you guard?","Either guard will point to the unsafe door, so you take the other one."],["A prize is behind 1 of 3 doors. You pick one, and the host, who knows, opens an empty one. Stay or switch?","Switch, it wins 2 times in 3","Stay, it wins 2 times in 3","Either, it is 50-50","Stay, it wins 3 times in 4","Your first pick wins 1 time in 3, so the other closed door wins the rest."],["One of 9 look-alike coins is heavier. What is the fewest weighings on a balance scale sure to find it?","2","3","4","8","Weigh 3 against 3 to find the heavy trio, then 1 against 1 from that trio."],["A boy has as many brothers as sisters. His sister has twice as many brothers as sisters. How many kids?","7","5","6","9","Four boys and three girls fit both clues."],["How many times do the hands of a clock overlap in 24 hours?","22","24","12","48","The hands meet only 11 times every 12 hours, not 12."],["What number comes next: 3, 3, 5, 4, 4, 3, 5, 5, 4, ...?","3","4","5","6","Each number counts the letters in one, two, three and so on, and ten has 3."],["What word has KST in the middle, in the beginning and at the end?","Inkstand","Backstop","Jokester","Bookstore","Inkstand begins with IN, ends with AND and has KST in the middle."],["What is the only number whose name has its letters in alphabetical order?","Forty","Sixty","Eight","Fifty","F, O, R, T and Y run in alphabetical order, which no other number name does."],["A hen and a half lays an egg and a half in a day and a half. How many eggs do 3 hens lay in 3 days?","6","3","9","4","Doubling the hens doubles the eggs, and doubling the days doubles them again."],["Boxes labeled Apples, Oranges and Mixed are all mislabeled. One peek at a fruit from which box sorts it out?","The box labeled Mixed","The box labeled Apples","The box labeled Oranges","Any box works equally well","That box must hold a single fruit type, and knowing which fixes the other labels."]]},"life":{"easy":[["What does the word benevolent mean?","Kind and generous","Loud and bossy","Sad and lonely","Clever and sneaky","It comes from Latin words meaning well wishing."],["Which letter is silent in the word receipt?","P","C","R","T","The silent letter was added centuries ago to match the Latin word recepta."],["How many items are in a baker’s dozen?","13","11","14","15","Bakers once added an extra loaf to avoid being punished for selling short."],["What is the fee a bank charges you for borrowing money called?","Interest","Dividend","Equity","Collateral","A savings account works the other way around, with the bank paying you."],["What does it mean to be on cloud nine?","To be extremely happy","To be very confused","To be completely lost","To be half asleep","A similar saying is being in seventh heaven."],["Which type of screwdriver has a cross-shaped tip?","Phillips","Flathead","Torx","Robertson","It is named after Henry Phillips, whose company popularized it in the 1930s."],["Which fast food chain’s logo is a red-haired girl with pigtails?","Wendy’s","Arby’s","Sonic","Dairy Queen","Founder Dave Thomas named the chain after his daughter."],["What does the abbreviation VCR stand for?","Videocassette recorder","Video camera reader","Visual channel receiver","Video cable relay","VHS tapes beat Betamax in the home video format war of the 1980s."],["In a formal place setting, where does the dinner fork go?","To the left of the plate","To the right of the plate","Above the plate","Across the plate","Knives and spoons go on the right, with the knife blade facing the plate."],["Which wedding anniversary is traditionally called the silver anniversary?","25th","10th","20th","50th","The 50th is known as the golden anniversary."]],"medium":[["What does the word gregarious mean?","Outgoing and sociable","Greedy and selfish","Moody and withdrawn","Clumsy and awkward","It comes from the Latin word for a flock or herd."],["Which is the correct spelling of the word for a period of 1,000 years?","millennium","millenium","milennium","millenniam","It has a double l and a double n, from the Latin words for thousand and year."],["Which Roman numeral stands for the number 50?","L","V","C","D","C stands for 100, D for 500 and M for 1,000."],["Which president’s portrait was first put on the US half dollar in 1964?","John F. Kennedy","Dwight D. Eisenhower","Ronald Reagan","Lyndon B. Johnson","Before Kennedy, the half dollar showed Benjamin Franklin."],["According to the saying, what is the mother of invention?","Necessity","Curiosity","Patience","Laziness","The idea behind the saying goes all the way back to the ancient Greeks."],["In a gasoline engine, which part ignites the fuel and air mixture?","Spark plug","Fuel injector","Alternator","Carburetor","Diesel engines have no spark plugs and ignite fuel by squeezing the air instead."],["Which furniture store’s name combines its founder’s initials with his farm and village?","IKEA","Crate & Barrel","Pottery Barn","Ethan Allen","Founder Ingvar Kamprad started the company in Sweden as a teenager."],["In the 1990s, which company mailed out millions of free trial CDs for its dial-up internet?","AOL","Netscape","Yahoo","AltaVista","The three letters are short for America Online."],["What kind of professional is a CPA?","Accountant","Attorney","Architect","Appraiser","The letters CPA stand for certified public accountant."],["How many pounds are in a US ton?","2,000","1,000","1,500","2,500","A metric ton is a bit heavier, at about 2,205 pounds."]],"hard":[["What does the word laconic mean?","Using very few words","Lacking in energy","Full of sadness","Slow to react","It comes from Laconia, home of the Spartans, who were famous for short replies."],["Which is the correct spelling of the word for a go-between who links two groups?","liaison","liason","liasion","laison","The tricky part is the second i, which many people leave out."],["How many square feet are in one square yard?","9","3","6","12","A yard is 3 feet, so a square yard measures 3 feet by 3 feet."],["According to the old saying, the proof of the pudding is in what?","The eating","The baking","The recipe","The sharing","The saying means you can only judge something by trying it."],["Which engine part turns the up-and-down motion of the pistons into rotation?","Crankshaft","Camshaft","Driveshaft","Flywheel","The camshaft, by contrast, opens and closes the engine’s valves."],["Which car company’s name is Latin for I roll?","Volvo","Audi","Fiat","Saab","Volvo also introduced the modern three-point seat belt in 1959."],["In a phone’s SIM card, what does SIM stand for?","Subscriber Identity Module","Secure Internal Memory","Signal Input Module","System Identity Marker","The first SIM cards were the size of a credit card."],["How many feet are in one fathom, the unit used to measure water depth?","6","3","10","12","The fathom was originally based on the span of a person’s outstretched arms."],["What do you call a craftsperson who trims hooves and puts shoes on horses?","Farrier","Cooper","Wainwright","Tanner","A cooper makes barrels and a wainwright builds wagons."]]}}};
var XTRA={"SURVEYS":[{"q":"Name something you find in a kitchen junk drawer.","answers":[["Batteries",28,["battery","batteries"]],["Scissors",22,["scissor"]],["Tape",18,["tape"]],["Pens",14,["pen","pencil","marker"]],["Rubber bands",10,["rubber band","rubberband"]]]},{"q":"Name something you wear to play in the snow.","answers":[["Boots",30,["boot"]],["Mittens",26,["mitten","glove"]],["Hat",18,["hat","beanie","cap"]],["Coat",14,["coat","jacket","parka"]],["Snowpants",8,["snowpant","pants","snowsuit","bibs"]]]},{"q":"Name something you see at a Packers game.","answers":[["Cheeseheads",30,["cheesehead","cheese"]],["Players",22,["player","team","football","quarterback"]],["Fans",18,["fan","crowd","people"]],["Brats",14,["brat","hot dog","food","nacho"]],["Referees",8,["referee","ref"]]]},{"q":"Name something you bring camping.","answers":[["Tent",34,["tent"]],["Sleeping bag",24,["sleeping bag","sleeping"]],["Flashlight",16,["flashlight","lantern"]],["Marshmallows",12,["marshmallow","smore","food","snack"]],["Bug spray",8,["bug spray","repellent","spray"]]]},{"q":"Name a farm animal.","answers":[["Cow",34,["cow"]],["Pig",22,["pig","hog"]],["Chicken",18,["chicken","hen","rooster"]],["Horse",14,["horse","pony"]],["Sheep",8,["sheep","lamb"]]]},{"q":"Name something you do right before bed.","answers":[["Brush teeth",36,["teeth","brush","tooth"]],["Pajamas",22,["pajama","pjs","jammies"]],["Read",18,["read","book","story"]],["Bathroom or bath",12,["bathroom","bath","shower","potty","toilet"]],["Say goodnight",8,["goodnight","good night","hug"]]]},{"q":"Name a flavor of ice cream.","answers":[["Vanilla",30,["vanilla"]],["Chocolate",28,["chocolate"]],["Strawberry",16,["strawberry"]],["Cookie dough",12,["cookie","dough"]],["Mint",8,["mint"]]]},{"q":"Name something you find in a backpack.","answers":[["Books",28,["book"]],["Pencils",24,["pencil","pen","crayon","marker"]],["Homework",18,["homework","folder","paper","binder"]],["Lunch",14,["lunch","snack"]],["Water bottle",10,["water","bottle"]]]},{"q":"Name something that is yellow.","answers":[["Banana",30,["banana"]],["Sun",24,["sun"]],["School bus",18,["bus"]],["Lemon",12,["lemon"]],["Cheese",10,["cheese"]]]},{"q":"Name a chore kids do around the house.","answers":[["Tidy bedroom",28,["room","toys","tidy"]],["Dishes",24,["dish","dishwasher"]],["Trash",18,["trash","garbage"]],["Feed pets",12,["feed","dog","cat"]],["Vacuum",10,["vacuum","sweep"]]]},{"q":"Name something you see in the sky.","answers":[["Sun",26,["sun"]],["Clouds",24,["cloud"]],["Stars",16,["star"]],["Moon",14,["moon"]],["Birds",10,["bird"]]]},{"q":"Name something you put on a hot dog.","answers":[["Ketchup",34,["ketchup","catsup"]],["Mustard",30,["mustard"]],["Relish",12,["relish","pickle"]],["Onions",10,["onion"]],["Sauerkraut",6,["kraut"]]]},{"q":"Name something that happens at a birthday party.","answers":[["Cake",32,["cake","cupcake"]],["Presents",26,["present","gift"]],["Singing",16,["sing","song"]],["Games",12,["game","play","pinata"]],["Candles",8,["candle","blow"]]]},{"q":"Name something that has wheels.","answers":[["Car",34,["car","truck"]],["Bike",26,["bike","bicycle"]],["Bus",12,["bus"]],["Skateboard",10,["skateboard","scooter"]],["Wagon",6,["wagon"]]]},{"q":"Name something you do at a sleepover.","answers":[["Stay up late",28,["late","awake","stay up"]],["Watch a movie",26,["movie","watch","show"]],["Snacks",18,["snack","popcorn","pizza","candy"]],["Play games",14,["game","play"]],["Pillow fight",8,["pillow"]]]},{"q":"Name something you find between the couch cushions.","answers":[["Coins",30,["coin","money","change","quarter"]],["Remote",24,["remote","clicker"]],["Crumbs",18,["crumb","food","popcorn","chip"]],["Toys",12,["toy","lego"]],["Socks",8,["sock"]]]},{"q":"Name a sport played with a ball.","answers":[["Football",28,["football"]],["Basketball",24,["basketball"]],["Baseball",18,["baseball","softball"]],["Soccer",16,["soccer"]],["Tennis",6,["tennis"]]]},{"q":"Name something you see at a playground.","answers":[["Slide",32,["slide"]],["Swings",30,["swing"]],["Monkey bars",16,["monkey","bars"]],["Sandbox",8,["sand"]],["Seesaw",6,["seesaw","teeter","see saw"]]]},{"q":"Name something you put in a salad.","answers":[["Lettuce",34,["lettuce"]],["Tomato",20,["tomato"]],["Dressing",16,["dressing","ranch"]],["Cucumber",12,["cucumber"]],["Croutons",10,["crouton"]]]},{"q":"Name a pet people keep at home.","answers":[["Dog",38,["dog","puppy"]],["Cat",30,["cat","kitten","kitty"]],["Fish",12,["fish","goldfish"]],["Hamster",8,["hamster","gerbil","guinea"]],["Bird",6,["bird","parrot"]]]},{"q":"Name something you do when it snows.","answers":[["Build a snowman",30,["snowman"]],["Sledding",24,["sled"]],["Shovel",20,["shovel","plow"]],["Snowball fight",14,["snowball"]],["Hot cocoa",6,["cocoa","hot chocolate"]]]},{"q":"Name something you see at a parade.","answers":[["Floats",32,["float"]],["Marching band",24,["band","music","drum"]],["Candy",18,["candy"]],["Fire trucks",12,["fire","truck"]],["Clowns",6,["clown"]]]},{"q":"Name something people lose all the time.","answers":[["Keys",30,["key"]],["Phone",22,["phone"]],["Remote",16,["remote","clicker"]],["Socks",14,["sock"]],["Glasses",10,["glasses","sunglasses"]]]},{"q":"Name a fruit.","answers":[["Apple",30,["apple"]],["Banana",24,["banana"]],["Orange",16,["orange"]],["Strawberry",14,["strawberry"]],["Grapes",10,["grape"]]]},{"q":"Name something in a bathroom.","answers":[["Toilet",30,["toilet","potty"]],["Sink",20,["sink","faucet"]],["Shower",18,["shower","bathtub","tub"]],["Toothbrush",14,["toothbrush","toothpaste","tooth"]],["Towel",10,["towel"]]]},{"q":"Name something that makes a loud noise.","answers":[["Sirens",26,["siren","ambulance","police","fire truck"]],["Thunder",22,["thunder","storm"]],["Fireworks",18,["firework"]],["Dog barking",14,["dog","bark"]],["Lawn mower",10,["mower","lawn"]]]},{"q":"Name something you pack in a suitcase.","answers":[["Clothes",34,["clothes","shirt","pants","sock"]],["Toothbrush",22,["toothbrush","toothpaste"]],["Pajamas",14,["pajama","pjs"]],["Swimsuit",12,["swimsuit","bathing suit","trunks"]],["Shoes",10,["shoe","sandal"]]]},{"q":"Name something on the table at a Friday fish fry.","answers":[["Fish",36,["fish","cod","perch","walleye"]],["French fries",20,["fries","fry","potato"]],["Coleslaw",16,["coleslaw","slaw"]],["Tartar sauce",10,["tartar","sauce"]],["Rye bread",8,["rye","bread"]]]},{"q":"Name something you find at the state fair.","answers":[["Rides",30,["ride","ferris","coaster"]],["Animals",22,["animal","cow","pig","barn"]],["Cream puffs",16,["cream puff","puff"]],["Cheese curds",12,["curd","cheese"]],["Games",8,["game","prize"]]]},{"q":"Name something you do at a lake.","answers":[["Swim",34,["swim"]],["Fish",24,["fish"]],["Boating",18,["boat","kayak","canoe","pontoon"]],["Tubing",10,["tube","tubing","skiing"]],["Skip rocks",6,["rock","skip","stone"]]]},{"q":"Name a vegetable.","answers":[["Carrot",28,["carrot"]],["Broccoli",22,["broccoli"]],["Corn",18,["corn"]],["Peas",12,["pea","peas"]],["Potato",10,["potato"]]]},{"q":"Name something you see in a classroom.","answers":[["Desks",30,["desk","chair","table"]],["Teacher",24,["teacher"]],["Whiteboard",16,["board","whiteboard","chalkboard"]],["Books",12,["book"]],["Pencils",10,["pencil","crayon","marker"]]]},{"q":"Name something people put on pancakes.","answers":[["Syrup",46,["syrup","maple"]],["Butter",24,["butter"]],["Blueberries",10,["blueberry","blueberries","fruit","strawberry","banana"]],["Whipped cream",8,["whipped","whip","cream"]],["Chocolate chips",6,["chocolate","chip"]]]},{"q":"Name something you see on Halloween.","answers":[["Pumpkins",30,["pumpkin","jack o lantern"]],["Candy",26,["candy"]],["Costumes",20,["costume"]],["Ghosts",10,["ghost"]],["Witches",6,["witch"]]]},{"q":"Name something you find in a garage.","answers":[["Car",34,["car","truck","van"]],["Tools",22,["tool","hammer","wrench"]],["Bikes",16,["bike","bicycle"]],["Lawn mower",12,["mower","lawn"]],["Shovel",8,["shovel","rake","snowblower"]]]},{"q":"Name something that is round.","answers":[["Ball",36,["ball","basketball","baseball"]],["Pizza",18,["pizza"]],["Wheel",14,["wheel","tire"]],["Sun or moon",12,["sun","moon","earth","planet"]],["Cookie",8,["cookie"]]]},{"q":"Name something a cat does.","answers":[["Sleep",28,["sleep","nap"]],["Meow",24,["meow"]],["Purr",18,["purr"]],["Scratch",14,["scratch","claw"]],["Knock stuff over",8,["knock","push"]]]},{"q":"Name something you need to play baseball.","answers":[["Bat",32,["bat"]],["Ball",26,["ball"]],["Glove",22,["glove","mitt"]],["Bases",8,["base"]],["Helmet",6,["helmet","cap","hat"]]]},{"q":"Name something you do when the power goes out.","answers":[["Light candles",30,["candle"]],["Flashlight",28,["flashlight","lantern"]],["Play games",14,["game","cards"]],["Go to sleep",10,["sleep","bed","nap"]],["Tell stories",8,["story","stories","talk"]]]},{"q":"Name a color in the rainbow.","answers":[["Red",26,["red"]],["Blue",22,["blue"]],["Green",16,["green"]],["Yellow",14,["yellow"]],["Purple",12,["purple","violet","indigo"]]]},{"q":"Name something with a screen.","answers":[["TV",34,["tv","a tv","television","telly"]],["Phone",30,["phone","iphone"]],["Tablet",12,["tablet","ipad"]],["Computer",12,["computer","laptop"]],["Game console",6,["game","switch","xbox","playstation","console"]]]},{"q":"Name something you find under a bed.","answers":[["Dust bunnies",28,["dust"]],["Socks",24,["sock"]],["Toys",20,["toy","lego"]],["Shoes",12,["shoe","slipper"]],["Monster",8,["monster"]]]},{"q":"Name something you see at a library.","answers":[["Books",50,["book"]],["Librarian",16,["librarian"]],["Computers",12,["computer"]],["Shelves",10,["shelf","shelves"]],["Tables",6,["table","chair","desk"]]]},{"q":"Name a breakfast food.","answers":[["Cereal",28,["cereal"]],["Eggs",22,["egg"]],["Pancakes",18,["pancake","waffle"]],["Bacon",14,["bacon","sausage"]],["Toast",10,["toast","bagel"]]]},{"q":"Name an animal that lives in the water.","answers":[["Fish",34,["fish"]],["Shark",20,["shark"]],["Whale",14,["whale"]],["Dolphin",12,["dolphin"]],["Turtle",8,["turtle"]]]},{"q":"Name something you do on a long car ride.","answers":[["Sleep",28,["sleep","nap"]],["Listen to music",22,["music","sing","song","radio"]],["Play games",18,["game","i spy","spy"]],["Look outside",14,["window","look","outside"]],["Snack",10,["snack","eat"]]]},{"q":"Name something you see at the movie theater.","answers":[["Popcorn",34,["popcorn"]],["Screen",26,["screen","movie"]],["Seats",14,["seat","chair","recliner"]],["Candy",10,["candy"]],["Tickets",8,["ticket"]]]},{"q":"Name something you do in gym class.","answers":[["Run",30,["run","laps","jog","race"]],["Dodgeball",24,["dodgeball","dodge"]],["Basketball",16,["basketball","hoops"]],["Jumping jacks",12,["jumping","jack","stretch"]],["Rope climb",6,["climb","rope"]]]},{"q":"Name something people collect.","answers":[["Rocks",24,["rock","stone"]],["Cards",22,["card","pokemon"]],["Stamps",18,["stamp"]],["Coins",16,["coin"]],["Stuffed animals",10,["stuffed","plush","toy"]]]},{"q":"Name something you plant in a garden.","answers":[["Tomatoes",30,["tomato"]],["Flowers",26,["flower","rose","tulip"]],["Carrots",16,["carrot"]],["Pumpkins",10,["pumpkin"]],["Corn",8,["corn"]]]},{"q":"Name something you see at the circus.","answers":[["Clowns",34,["clown"]],["Elephants",20,["elephant"]],["Acrobats",16,["acrobat","trapeze","tightrope"]],["Lions or tigers",12,["lion","tiger"]],["Tent",8,["tent","big top"]]]},{"q":"Name something you wear on your feet.","answers":[["Socks",34,["sock"]],["Sneakers",26,["sneaker","shoe"]],["Boots",16,["boot"]],["Sandals",12,["sandal","flip flop"]],["Slippers",8,["slipper"]]]},{"q":"Name something a dog does.","answers":[["Bark",34,["bark","woof"]],["Wag tail",20,["wag","tail"]],["Fetch",16,["fetch","ball","play"]],["Lick",12,["lick"]],["Sleep",10,["sleep","nap"]]]},{"q":"Name something you find in a toolbox.","answers":[["Hammer",36,["hammer"]],["Screwdriver",26,["screwdriver","screw"]],["Wrench",14,["wrench","pliers"]],["Nails",10,["nail"]],["Tape measure",8,["tape","measure"]]]},{"q":"Name something Wisconsin is famous for.","answers":[["Cheese",44,["cheese","curd"]],["Packers",24,["packer","football"]],["Cows",12,["cow","dairy","milk"]],["Cold winters",8,["cold","snow","winter"]],["Brats",6,["brat","sausage"]]]},{"q":"Name something you put on a sandwich.","answers":[["Cheese",26,["cheese"]],["Ham or turkey",24,["ham","turkey","meat"]],["Peanut butter",18,["peanut","butter","jelly"]],["Lettuce",12,["lettuce","tomato"]],["Mustard",10,["mustard","mayo","mayonnaise","ketchup"]]]},{"q":"Name something that has buttons.","answers":[["Remote",30,["remote","clicker"]],["Shirt",22,["shirt","coat","jacket","clothes"]],["Phone",14,["phone"]],["Game controller",14,["controller","game"]],["Elevator",8,["elevator"]]]},{"q":"Name something you see on the Fourth of July.","answers":[["Fireworks",44,["firework"]],["Flags",20,["flag"]],["Parade",14,["parade"]],["Sparklers",8,["sparkler"]],["Cookout",6,["cookout","grill","barbecue","hot dog","burger"]]]},{"q":"Name something you take to a picnic.","answers":[["Blanket",28,["blanket"]],["Sandwiches",24,["sandwich"]],["Basket",16,["basket","cooler"]],["Drinks",12,["drink","lemonade","water","juice"]],["Chips",8,["chip","snack"]]]},{"q":"Name something that is green.","answers":[["Grass",34,["grass"]],["Leaves",18,["leaf","leaves","tree"]],["Frog",16,["frog"]],["Broccoli",12,["broccoli","vegetable","lettuce","peas"]],["Pickle",8,["pickle"]]]}],"KNOWS":["What is {N}’s favorite breakfast?","What is {N}’s favorite thing to do outside?","What would {N} name a pet dinosaur?","What is {N}’s favorite sport to watch?","What is {N}’s favorite board game?","What is {N}’s favorite kind of cookie?","What is the first thing {N} does on a snow day?","What is {N}’s favorite vegetable?","What food would {N} never eat, no matter what?","If {N} could be any animal, which one would it be?","Who is {N}’s favorite cartoon character?","What is {N}’s favorite room in the house?","What job would {N} pick if they could do anything?","What is {N}’s favorite thing to do at a lake?","What one thing would {N} bring to a deserted island?","What is {N}’s favorite fruit?","What is {N}’s favorite ride at the fair?","Which day of the week is {N}’s favorite?","What makes {N} laugh every single time?","What is {N}’s favorite sandwich?","What is {N}’s favorite thing to do on a rainy day?","What would {N} pick for a birthday dinner?","Who is {N}’s favorite athlete?","What is {N}’s favorite book or story?","What is {N}’s favorite thing to wear?","What topping does {N} want most on a sundae?","What is {N}’s favorite thing about winter?","What does {N} always forget to do?","What would {N} do first at a water park?","What cereal would {N} pick at the store?","What is {N}’s favorite thing to cook or bake?","What would {N} choose as a new family pet?","What word or phrase does {N} say all the time?","What is {N}’s favorite number?","If {N} had a boat, what would they name it?","What is {N}’s favorite kind of cheese?","What instrument would {N} most like to play?","What is {N}’s favorite thing to do in the summer?","What is {N}’s favorite kind of weather?","What would {N} put in a family time capsule?"],"VOTES":["laugh until they cry","talk to the dog like it is a person","lose the remote while sitting on it","wear shorts in a snowstorm","know all the words to a cartoon theme song","put an empty carton back in the fridge","win a snowball fight","yell at the TV during a Packers game","hit snooze five times","cheat at a board game","read the instructions last","eat cheese curds for breakfast","start singing for no reason","fall asleep in the car first","make friends with a stranger in line","forget why they walked into a room","keep a secret the longest","spill something on a white shirt","win a staring contest","become a famous chef","bring home a stray animal","build the best blanket fort","scream on a roller coaster","laugh at their own joke before the punchline","pack way too much for one night","get everyone lost on a hike","stay in pajamas all day","win a game show","catch the biggest fish","finish a puzzle without help","wave back at someone who was waving at someone else","sleep through a thunderstorm","invent something useful","talk in their sleep","be the first one in the lake","organize the junk drawer for fun","dance in the grocery store","need a nap after game night","shovel the neighbor’s driveway to be nice","survive a week in the woods","know a weird fact about anything","clap when the movie ends","lose a sock every laundry day","become a cartoon voice actor","take forever to pick a movie","answer a question with a movie quote","jump at a scary movie","turn a short story into a long one","leave the lights on in every room","climb a tree just because it is there"],"WYRS":["have a pet penguin|have a pet monkey","live in a castle|live in a spaceship","have a slide instead of stairs|have a trampoline for a floor","only whisper|only shout","be a giant|be the size of a mouse","ride a dinosaur to school|ride a dolphin to school","eat breakfast for every meal|eat dessert for every meal","have a snow day every week|have a pool day every week","breathe underwater|jump over houses","always wear a cape|always wear a crown","have a pet that talks|have a toy that comes alive","live at a water park|live at a zoo","be a wizard|be a superhero","be the best singer|be the best dancer","never eat cheese again|never eat chocolate again","sled down a mountain|waterslide into the ocean","have a pizza tree|have a cookie bush","be a pirate|be an astronaut","only walk backward|only hop everywhere","have a house full of kittens|have a house full of puppies","camp in the backyard|build a fort in the living room","be a kid for a week|be a grown-up for a week","have it rain lemonade|have it snow popcorn","play for the Packers|coach the Packers","know how every movie ends|forget every movie you watch","always have to rhyme|always have to sing","be great at every sport|be great at every instrument","read minds|see one day into the future","have a moat around your house|have a secret tunnel under it","teleport anywhere|stop time for an hour a day","live on a farm|live in a big city","win every board game|win every video game","be a famous inventor|be a famous explorer","ride in a hot air balloon|ride in a submarine","host a talk show|star in a cooking show","have a bear for a neighbor|have a moose for a neighbor","wear mittens all summer|wear flip-flops all winter","shovel snow all winter|rake leaves all fall","have a horse|have a go-kart","star in a movie|write a famous book","find a hidden treasure|find a dinosaur bone","have a magic carpet|have a time machine","be the fastest swimmer|be the fastest runner","always know what time it is|always know which way is north","spend a night in a museum|spend a night in a toy store","have every day be Saturday|have every day be your birthday","talk like a pirate forever|talk like a robot forever","ice fish all day|water-ski all day","have a pet cow|have a pet goat","meet a real dinosaur|meet a friendly alien"],"CLOSEST":[["How many feet are in one mile?",5280],["How many toes does a cat normally have, all four paws added up?",18],["How many cards are in a standard deck, not counting jokers?",52],["How many stripes are on the American flag?",13],["How many hours are in one week?",168],["What is a perfect score in a game of bowling?",300],["How many feet apart are the bases on a Major League Baseball field?",90],["How many minutes of game time are in a regulation NBA game?",48],["How many voting members are in the U.S. House of Representatives?",435],["How many letter tiles come in a standard English Scrabble game?",100],["How many dominoes are in a standard double-six set?",28],["How many pounds are in one U.S. ton?",2000],["How many fluid ounces are in one U.S. gallon?",128],["At how many degrees Fahrenheit does water boil at sea level?",212],["How many ribs does a person normally have?",24],["What is the highest score you can get with a single dart?",60],["How many degrees do the three angles of a triangle add up to?",180],["How many lines are in a sonnet?",14],["How many syllables are in a traditional haiku?",17],["In what year did the Titanic sink?",1912],["How many days are in June, July and August added together?",92],["In what year did people first walk on the Moon?",1969],["How many counties does Wisconsin have?",72],["How many meters long is an Olympic swimming pool?",50],["How many meters is one lap around a standard outdoor running track?",400],["How many colored squares are on a classic Rubik’s Cube?",54],["In American bingo, what is the highest number that can be called?",75],["How many hours are in a year that is not a leap year?",8760],["How many sheets of paper are in a ream?",500],["How many gifts in all are given in the song The Twelve Days of Christmas?",364],["How many square inches are in one square foot?",144],["How many small squares are in a Sudoku grid?",81],["How many years is four score and seven years?",87],["How many people signed the Declaration of Independence?",56],["How many laps is the Indianapolis 500?",200],["How many yards are in one mile?",1760],["How many symphonies did Beethoven complete?",9],["How many feet tall is the Gateway Arch in St. Louis?",630],["In what year were the Green Bay Packers founded?",1919],["How many cards are in a sheepshead deck?",32]],"DUELS":["Clap race. First to clap 20 times wins. Count out loud.","Take turns naming colors. First one stuck for five seconds loses.","Take turns naming cartoon characters. First one stuck for five seconds loses.","First to touch something soft and then something hard wins.","Who can hold both arms straight out to the sides longer?","Alphabet race. On go, both say the alphabet. First to reach Z wins.","Who can hum one note longer on a single breath?","Both show 1 to 5 fingers on three. Odd total, younger player wins. Even, older wins.","Sit on the floor. First to stand up without using hands wins.","Take turns naming things you find in a kitchen. First one stuck loses.","Take turns saying pickle in a silly voice. First to laugh loses.","Who can balance a pillow on their head longer?","First to name something in this room that starts with B wins.","Slow-motion sit. Both sit down as slowly as you can. Last one seated wins.","Take turns naming things that are cold. First one stuck loses.","Freeze like statues. First one to move loses.","Clap echo. Copy the other player’s claps and add one more. First mistake loses.","Take turns saying toy boat five times fast. First clean run wins.","Tiptoe stand-off. Both stand on tiptoes. First heel to touch down loses.","On go, point at the ceiling, the floor, then the TV. Fastest wins.","Take turns naming Wisconsin cities. First one stuck for five seconds loses.","Take turns counting up, saying one or two numbers each. Whoever says 15 loses.","Invisible chair. Both squat like you are sitting. First to stand up loses.","Take turns naming ice cream flavors. First one stuck loses.","Mirror match. One leads slow moves, the other copies. First to laugh loses.","First to touch your toes and stand back up 10 times wins.","The group secretly picks a number from 1 to 20. Closest guess wins.","Take turns naming things with wheels. First one stuck loses.","First to take off one shoe or sock and put it back on wins.","Rhyme battle. Take turns rhyming with hat. First one stuck loses."],"TRUTHS":{"kid":["What is the funniest word you know?","What would you name a pet dragon?","What is the yuckiest food you ever tried?","If you could paint your room any color, what would you pick?","What is your favorite thing to do when it snows?","What is the best joke you know?","What do you want to be when you grow up?","If you could stay up all night, what would you do?","What is the best thing you ever built?","What animal do you think is the scariest?","What would you put on the best sandwich in the world?","Who in this room gives the best hugs?","What is your favorite thing to do with the whole family?","If you had a robot, what job would you give it?","What is the best thing about being a kid?","What rule would you make if you were the teacher?","What is the bravest thing you have ever done?","What song gets stuck in your head?","If you could eat one food every day, what would it be?","What is the coolest animal you have seen in real life?","If you found a magic lamp, what would you wish for first?","What is one thing grown-ups do that looks boring?","Where is the best hiding spot in the house?","What do you think pets dream about?","What is the best costume you ever wore?","What is your favorite thing to do at recess?","If you could invent a new holiday, what would it be?","Who would you take with you to the moon?","What is the nicest thing someone did for you this week?","What is something you are really good at?"],"big":["What movie have you pretended to have seen?","What chore do you secretly not mind doing?","What is the silliest thing you believed as a kid?","What tiny thing annoys you way more than it should?","What is the last thing that made you laugh until you could not breathe?","What food combination do you love that everyone else thinks is gross?","What was your favorite toy as a kid?","What is the worst meal you ever cooked?","What did you get in trouble for most as a kid?","Which family vacation moment do you still think about?","What TV show are you a little embarrassed to love?","What is the clumsiest thing you have done this month?","What is a word you always spell wrong?","What job did you want when you were seven?","Who in this room would you call first if your car got stuck in a snowbank?","What is the strangest thing you have ever said to a pet?","What is your go-to move when you are losing a board game?","What household gadget do you have no idea how to use?","What is the most Wisconsin thing about you?","What is the first concert or live show you ever went to?","What is something you were sure you would love and ended up hating?","What is the best prank you ever pulled, or had pulled on you?","What is the worst advice you ever followed?","What is a talent you wish you had?","What snack do you hide from the rest of the family?","What is the weirdest dream you remember?","Who in this room is going to win tonight, and who will complain about it?","What is one thing you still do that you did as a little kid?","What was the first thing you ever learned to cook?","What is the pettiest reason you ever held a grudge?","What is something everyone else seems to love that you just do not get?","What is the longest you have ever stayed awake, and why?","What nickname did you have that you hope never comes back?","What is the funniest thing a kid in this family ever said?","What is one thing on your someday list that would surprise us?","What is the last thing you lost and never found?","What do you always forget at the grocery store?","What is a small thing that makes your whole day better?","If this family had a mascot, what would it be and why?","What is the worst thing you ever tried to fix yourself?"]},"DARES":{"kid":["Hop like a frog across the room.","Give your biggest dinosaur roar.","Walk backward to the other side of the room, nice and slow.","Sing Twinkle, Twinkle, Little Star in a monster voice.","Pretend to be a waiter and take everyone’s order.","Moo like a cow every time someone says your name until your next turn.","Walk like a crab for 10 seconds.","Make up a silly new name for everyone in the room.","Tiptoe around the room like a sneaky ninja.","Flap your arms like a chicken and cluck for 10 seconds.","Talk in a squeaky mouse voice until your next turn.","Run in slow motion in place for 10 seconds.","Give each player a thumbs-up and say one nice thing about them.","Freeze like an ice sculpture until someone makes you laugh.","March in place and count to 20 like a drill sergeant.","Act like a sleepy bear waking up from a long winter nap.","Pretend to swim across the room.","Be a weather reporter and tell us today’s weather.","Sing Old MacDonald with an animal the group picks.","Stomp across the room like a giant and say fee-fi-fo-fum.","Pretend to be a puppy and show us one trick.","Count down from 10 like a rocket launch, then blast off.","Strike your best superhero pose and tell us your hero name.","Wiggle like a noodle for 10 seconds.","Say Go Pack Go in three different voices.","Pretend to ride a horse around the room.","Clap a beat and get everyone to copy it.","Take a big bow and thank your fans.","Walk like you are stuck in sticky mud.","Pretend to be the teacher and teach us one fact."],"big":["Give a weather forecast for this living room like a TV meteorologist.","Show us a slow-motion replay of you scoring a touchdown.","Sing the next thing you say like an opera singer.","Speak only in questions until your next turn.","Do a 20-second infomercial for the nearest pillow.","Act out a slow-motion Lambeau Leap without leaving the floor.","Narrate everything you do like a nature documentary until your next turn.","Do 10 squats and name a different cheese on each one.","Talk like a pirate until your next turn.","Give a dramatic acceptance speech for Best Family Member.","Do your best robot dance for 15 seconds.","Walk across the room as if the floor is covered in ice.","Recite the alphabet like it is the most dramatic movie speech ever.","Polka for 15 seconds. No partner needed.","Do an impression of a cartoon character until someone guesses who.","Whisper everything until your next turn.","Stand up and lead everyone in a stretch like a gym teacher.","Make up a 10-second jingle about cheese curds and sing it.","Play a 15-second air guitar solo.","End every sentence with you betcha until your next turn.","Do your best impression of a cat that does not want a bath.","Hold a tree pose while you tell us about your day.","Be a tour guide and give a 20-second tour of this room.","Tell a 20-second bedtime story starring the player on your right.","Give the room a halftime pep talk like a football coach.","Talk like a movie trailer narrator until your next turn.","Invent a secret handshake with the player on your left.","Hold a superhero pose until your next turn.","Mime being trapped in a box for 15 seconds.","Act out your whole morning routine in 15 seconds, fast-forward style.","Say red leather, yellow leather five times fast.","Conduct an invisible orchestra for 15 seconds, with feeling.","Mime shoveling the driveway right after the plow went by.","Bow to each player and give them a royal title.","Make up a team cheer for this family and perform it.","Count to ten in the strongest Wisconsin accent you can do.","Do a victory dance for a game you have not won yet.","Speak only in rhymes until your next turn.","Use your fist as a microphone and interview the player on your right.","Balance on one foot while you name five Wisconsin cities."]},"CHALLENGES":{"kid":[["Name 4 things that are round.",15],["Name 3 things you wear in winter.",15],["Name 4 farm animals.",15],["Name 3 kinds of balls.",15],["Name 4 things in a kitchen.",15],["Clap 20 times.",10],["Name 3 things that are green.",15],["Name 4 toys.",15],["Do 5 frog jumps.",15],["Name 3 animals that swim.",15],["Say the days of the week.",20],["Name 4 things you see outside.",15],["March in place and count to 15.",20],["Name 3 things that are cold.",15],["Name 4 foods you like.",15],["Name 3 things with wheels.",15],["Stand on your tiptoes the whole time.",10],["Name 3 bugs.",15],["Name 4 people in your family.",10],["Do 5 big arm circles.",10],["Name 3 cartoon characters.",15],["Name 3 words that rhyme with bug.",20],["Name 4 things in your bedroom.",15],["Name 3 things that are hot.",15],["Say the alphabet from A to M.",15],["Name 3 sports.",15],["Name 4 shapes.",15],["Name 3 animals that live in a tree.",20],["Count by tens to 100.",15],["Name 3 things you take to the beach.",15]],"big":[["Name 6 kinds of cheese.",15],["Name 5 NFL teams besides the Packers.",12],["Name 6 Wisconsin cities.",15],["Name 7 things you find in a garage.",20],["Name 5 animated movies.",12],["Name 6 ice cream flavors.",15],["Name 5 U.S. states that start with a vowel.",20],["Name 4 of the 5 Great Lakes.",15],["Count by sevens up to 70.",20],["Say the months of the year backward.",20],["Name 7 things with wheels.",15],["Name 6 animals with stripes or spots.",20],["Name 5 board games.",12],["Name 6 vegetables.",12],["Do 10 squats.",20],["Name 5 superheroes.",12],["Name 6 sports that use a ball.",15],["Name 5 words that rhyme with snow.",15],["Say she sells seashells by the seashore twice without a slip.",12],["Name 7 colors that are not in the rainbow.",20],["Name 5 cartoon dogs.",20],["Spell WISCONSIN backward out loud.",20],["Name 5 kinds of fish.",15],["Name 6 fruits that are not red.",15],["Name 5 planets.",10],["March in place with high knees the whole time.",20],["Name 6 tools.",15],["Name 5 U.S. presidents.",15],["Name 6 words that start with Q.",25],["Hold a plank the whole time.",20],["Name 6 musical instruments.",12],["Name 5 pasta shapes.",20],["Name 6 things in this room made of wood or metal.",20],["Say every other letter of the alphabet, starting with A.",25],["Name 7 zoo animals without saying lion, tiger or bear.",20],["Name 6 kinds of candy.",15],["Name 5 things you do at a lake.",15],["Name 5 animals that hop or jump.",20],["Name 6 holidays.",15],["Clap a steady beat and name a color on every clap. No pauses for 8 claps.",15]]},"DRAWS":{"kid":["cow","duck","frog","snake","bee","ladybug","bunny","mouse","owl","elephant","giraffe","penguin","whale","shark","octopus","snail","bear","lion","horse","chicken","kite","bike","bus","truck","airplane","robot","ghost","pumpkin","cloud","umbrella","mitten","sock","shoe","key","clock","bed","chair","door","ladder","cup","spoon","egg","carrot","cheese","donut","lollipop","candle","drum","crown","tent"],"big":["ice fishing","deer crossing","snow angel","corn maze","flat tire","lost sock","spilled milk","paper airplane","hot air balloon","snow fort","bowling alley","mini golf","zamboni","piggyback ride","tug of war","high five","jump rope","hula hoop","limbo","karaoke","air guitar","movie night","couch potato","blanket fort","bedtime story","cat nap","bird feeder","lemonade stand","raking leaves","laundry pile","messy room","burnt toast","pancake flip","picnic table","pontoon boat","canoe trip","roasting marshmallows","sneaky raccoon","thunderstorm","foam finger","northern lights","shooting star","puddle jump","ice skates","ski lift","snowmobile","bounce house","hay bale","scarecrow","pumpkin patch","apple picking","cotton candy","bumper cars","petting zoo","parade float","water balloon","sprinkler","diving board","life jacket","water skiing","flip flops","bug zapper","garden hose","wheelbarrow","haunted house","porch swing","trampoline","tire swing","training wheels","crossing guard","speed bump","slam dunk","vending machine","ceiling fan","bean bag chair","fish tank","hamster wheel","magic show","accordion","the wave"]},"WORDS":{"kid":[["KITTEN","Animal"],["PENGUIN","Animal"],["GIRAFFE","Animal"],["ELEPHANT","Animal"],["DINOSAUR","Animal from long ago"],["TURTLE","Animal"],["RABBIT","Animal"],["TIGER","Animal"],["ZEBRA","Animal"],["DOLPHIN","Sea animal"],["SPIDER","Creepy crawly"],["LADYBUG","Bug"],["FIREFLY","Bug"],["GOLDFISH","Pet"],["HAMSTER","Pet"],["CHICKEN","Farm animal"],["SNOWMAN","Winter thing"],["SNOWFLAKE","Winter thing"],["PUMPKIN","Fall thing"],["CUPCAKE","Food"],["PANCAKE","Food"],["POPCORN","Food"],["CHEESE","Food"],["ORANGE","Fruit"],["CARROT","Vegetable"],["ROCKET","Thing that flies"],["AIRPLANE","Thing that flies"],["BALLOON","Party thing"],["CASTLE","Place"],["PIRATE","Person"],["ROBOT","Machine"],["TRACTOR","Farm machine"],["FOOTBALL","Sport"],["SOCCER","Sport"],["LIBRARY","Place"],["BIRTHDAY","Special day"],["MITTENS","Clothes"],["PAJAMAS","Clothes"],["PILLOW","Thing on a bed"],["BUBBLES","Toy"]],"big":[["FINDING NEMO","Movie"],["THE INCREDIBLES","Movie"],["BACK TO THE FUTURE","Movie"],["HOME ALONE","Movie"],["JURASSIC PARK","Movie"],["THE WIZARD OF OZ","Movie"],["INSIDE OUT","Movie"],["HOW TO TRAIN YOUR DRAGON","Movie"],["THE PRINCESS BRIDE","Movie"],["KUNG FU PANDA","Movie"],["WHEEL OF FORTUNE","TV show"],["SESAME STREET","TV show"],["FAMILY FEUD","TV show"],["HAPPY DAYS","TV show"],["SPONGEBOB SQUAREPANTS","TV show"],["FRIDAY FISH FRY","Food"],["FROZEN CUSTARD","Food"],["BUTTER BURGER","Food"],["GRILLED CHEESE SANDWICH","Food"],["DEEP DISH PIZZA","Food"],["ICE CREAM SUNDAE","Food"],["SPAGHETTI AND MEATBALLS","Food"],["CINNAMON ROLLS","Food"],["ROOT BEER FLOAT","Treat"],["WISCONSIN DELLS","Place"],["DOOR COUNTY","Place"],["LAKE MICHIGAN","Place"],["THE GRAND CANYON","Place"],["MOUNT RUSHMORE","Place"],["NIAGARA FALLS","Place"],["YELLOWSTONE NATIONAL PARK","Place"],["THE NORTH POLE","Place"],["HOUSE ON THE ROCK","Place"],["GOLDEN GATE BRIDGE","Place"],["PRACTICE MAKES PERFECT","Saying"],["EASY AS PIE","Saying"],["RAINING CATS AND DOGS","Saying"],["BREAK A LEG","Saying"],["LOOK BEFORE YOU LEAP","Saying"],["FINDERS KEEPERS","Saying"],["SEE YOU LATER ALLIGATOR","Saying"],["LAST BUT NOT LEAST","Saying"],["SNOW BLOWER","Thing"],["LAMBEAU LEAP","Football tradition"],["FOURTH OF JULY","Holiday"],["GROUNDHOG DAY","Holiday"],["HOT AIR BALLOON","Thing"],["NORTHERN LIGHTS","Thing in the sky"],["TYRANNOSAURUS REX","Dinosaur"],["GOLDEN RETRIEVER","Dog"],["ROCK PAPER SCISSORS","Game"],["TIC TAC TOE","Game"],["DUCK DUCK GOOSE","Game"],["SIMON SAYS","Game"],["MUSICAL CHAIRS","Game"],["TWINKLE TWINKLE LITTLE STAR","Song"],["THE CAT IN THE HAT","Book"],["WINNIE THE POOH","Character"],["MILWAUKEE BREWERS","Sports team"],["WISCONSIN BADGERS","Sports team"]]}};
(function(){
  function add(a,b){(b||[]).forEach(function(x){a.push(x);});}
  add(SURVEYS,XTRA.SURVEYS);add(KNOWS,XTRA.KNOWS);add(VOTES,XTRA.VOTES);add(WYRS,XTRA.WYRS);add(CLOSEST,XTRA.CLOSEST);add(DUELS,XTRA.DUELS);
  ["TRUTHS","DARES","CHALLENGES","DRAWS","WORDS"].forEach(function(n){
    var to={TRUTHS:TRUTHS,DARES:DARES,CHALLENGES:CHALLENGES,DRAWS:DRAWS,WORDS:WORDS}[n], from=XTRA[n]||{};
    add(to.kid,from.kid);add(to.big,from.big);
  });
})();

/* ================= step 11: game switches, two-game dial, drawing gallery ================= */
/* ---------- which games are in the deck ---------- */
var MIN_GAMES=6;
function gameList(){var u=[];GAMES.forEach(function(g){if(u.indexOf(g)<0)u.push(g);});return u;}
function gamesOn(){return gameList().filter(gameOn).length;}
var MIN_CATS=4;
function switchCount(){return gameList().filter(function(g){return !gameOn(g);}).length+CAT_IDS.filter(function(c){return !catOn(c);}).length;}
function openGames(quiet,tab){
  closeMenu();closeHelp();
  if(!quiet)sfx.tap();
  tab=tab==="cats"?"cats":"games";
  var two=opts.two===0||opts.two===2?opts.two:1, grid, on, total, noun;
  if(tab==="games"){
    var all=gameList().slice().sort(function(a,b){return TYPES[a].n<TYPES[b].n?-1:1;});
    on=gamesOn();total=all.length;noun="game";
    grid=el("div",{class:"ggrid"});
    all.forEach(function(g){
      var is=gameOn(g);
      grid.appendChild(el("button",{type:"button",class:is?"on":"","aria-pressed":is?"true":"false",on:{click:function(){
        if(is&&on<=MIN_GAMES){toast("Keep at least "+MIN_GAMES+" games on.");sfx.bad();return;}
        if(!opts.off||typeof opts.off!=="object")opts.off={};
        if(is)opts.off[g]=1;else delete opts.off[g];
        save("bt-opts",opts);sfx.tap();openGames(true,tab);
      }}},[el("span",{class:"gmark",text:is?"✓":"✕"}),el("span",{class:"gname",text:TYPES[g].n})]));
    });
  }else{
    on=catsOn().length;total=CAT_IDS.length;noun="category";
    grid=el("div",{class:"ggrid cats"});
    CAT_IDS.forEach(function(c){
      var is=catOn(c);
      grid.appendChild(el("button",{type:"button",class:is?"on":"","aria-pressed":is?"true":"false",on:{click:function(){
        if(is&&on<=MIN_CATS){toast("Keep at least "+MIN_CATS+" categories on.");sfx.bad();return;}
        if(!opts.catOff||typeof opts.catOff!=="object")opts.catOff={};
        if(is)opts.catOff[c]=1;else delete opts.catOff[c];
        save("bt-opts",opts);sfx.tap();openGames(true,tab);
      }}},[el("span",{class:"gmark",text:is?"✓":"✕"}),pic(CATS[c].e),el("span",{class:"gname",text:CATS[c].n})]));
    });
  }
  var tabs=el("div",{class:"seg tabs"});
  [["games","Games"],["cats","Trivia categories"]].forEach(function(o){
    var is=tab===o[0];
    tabs.appendChild(el("button",{type:"button",class:is?"on":"",text:o[1],"aria-pressed":is?"true":"false",on:{click:function(){if(!is)openGames(false,o[0]);}}}));
  });
  var seg=el("div",{class:"seg dial"});
  [[0,"Off"],[1,"Sometimes"],[2,"Often"]].forEach(function(o){
    var is=two===o[0];
    seg.appendChild(el("button",{type:"button",class:is?"on":"",text:o[1],"aria-pressed":is?"true":"false",on:{click:function(){opts.two=o[0];save("bt-opts",opts);sfx.tap();openGames(true,tab);}}}));
  });
  helpHost=el("div",{class:"sheet help games",role:"dialog","aria-label":"Games and trivia categories"},[
    el("div",{class:"rtop"},[tabs,el("span",{class:"step",text:"Two-game turns"}),seg]),
    grid,
    el("div",{class:"foot"},[
      el("p",{class:"status",text:on+" of "+total+" on. Tap a "+noun+" to turn it off or on. Changes start on the next turn."}),
      on<total?el("button",{class:"btn ghost",type:"button",text:"All on",on:{click:function(){if(tab==="games")opts.off={};else opts.catOff={};save("bt-opts",opts);sfx.tap();openGames(true,tab);}}}):null,
      el("button",{class:"btn","data-focus":true,type:"button",text:"Done",on:{click:function(){closeHelp();openMenu();}}})
    ])
  ]);
  ST.appendChild(helpHost);
}

/* ---------- drawing gallery: every Draw it sketch from tonight, shown from the awards ---------- */
var ART_MAX=12, ART_PTS=420;
/* fewer points per line, so a night of drawings stays small in the saved game */
function artThin(strokes){
  var gap=6, out, n;
  do{
    n=0;
    out=strokes.map(function(s){
      var o=[s[0]];
      for(var i=1;i<s.length;i++){var l=o[o.length-1];if(Math.abs(s[i][0]-l[0])+Math.abs(s[i][1]-l[1])>=gap||i===s.length-1)o.push(s[i]);}
      n+=o.length;return o;
    });
    gap+=4;
  }while(n>ART_PTS&&gap<60);
  return out;
}
function artClean(a){
  if(!Array.isArray(a))return [];
  return a.filter(function(d){
    return d&&typeof d.w==="string"&&Array.isArray(d.s)&&d.s.length&&d.s.every(function(s){return Array.isArray(s)&&s.length&&s.every(function(p){return Array.isArray(p)&&p.length===2&&isFinite(p[0])&&isFinite(p[1]);});});
  }).slice(-ART_MAX);
}
function artKeep(ev,P){
  if(ev.kept)return;ev.kept=true;
  var s=(ev.strokes||[]).filter(function(x){return x&&x.length;});
  if(!s.length)return;
  if(!Array.isArray(G.art))G.art=[];
  G.art.push({p:G.players.indexOf(P),w:String(ev.word||""),g:ev.got?1:0,s:artThin(s)});
  if(G.art.length>ART_MAX)G.art.shift();
}
function artCanvas(d){
  var cv=el("canvas",{class:"gpad",width:"700",height:"524",role:"img","aria-label":"Drawing of "+d.w});
  var x=cv.getContext("2d");
  x.lineCap="round";x.lineJoin="round";x.lineWidth=13;x.strokeStyle="#FFFFFF";x.fillStyle="#FFFFFF";
  d.s.forEach(function(s){
    if(s.length===1){x.beginPath();x.arc(s[0][0],s[0][1],6.5,0,6.3);x.fill();return;}
    x.beginPath();x.moveTo(s[0][0],s[0][1]);
    for(var i=1;i<s.length;i++)x.lineTo(s[i][0],s[i][1]);
    x.stroke();
  });
  return cv;
}
function openGallery(page){
  closeHelp();sfx.tap();
  var art=artClean(G.art), per=6, pages=Math.max(1,Math.ceil(art.length/per));
  page=Math.max(0,Math.min(pages-1,page||0));
  var show=art.slice(page*per,page*per+per);
  var grid=el("div",{class:"galgrid"+(show.length<=2?" duo":show.length===3?" trio":"")});
  show.forEach(function(d,i){
    var who=G.players[d.p];
    grid.appendChild(el("div",{class:"gtile",style:"--i:"+i+";--pc:"+(who?who.col:"#FFFFFF")},[
      artCanvas(d),
      el("span",{class:"gtx"},[el("b",{text:d.w}),who?el("span",{class:"awwho"},[tok(who),el("span",{text:nm(who)})]):null,el("small",{class:d.g?"hit":"",text:d.g?"Guessed":"Nobody got it"})])
    ]));
  });
  helpHost=el("div",{class:"sheet help gallery",role:"dialog","aria-label":"Drawings"},[
    el("div",{class:"rtop"},[logoEl(),el("h3",{text:"Tonight’s drawings"}),pages>1?el("span",{class:"step",text:(page+1)+" of "+pages}):null]),
    grid,
    el("div",{class:"foot"},[
      pages>1?el("button",{class:"btn ghost",type:"button",text:"More drawings",on:{click:function(){openGallery((page+1)%pages);}}}):null,
      el("button",{class:"btn big",type:"button","data-focus":true,text:"Back to awards",on:{click:function(){openAwards(true);}}})
    ])
  ]);
  ST.appendChild(helpHost);
}

/* ================= step 13: how hard each player's questions are ================= */
var SKILL=["Easier","Normal","Harder"];
function openSkill(quiet){
  closeHelp();
  if(!quiet)sfx.tap();
  var grid=el("div",{class:"skgrid"});
  setup.players.forEach(function(p,i){
    var s=skillOf(p), seg=el("div",{class:"seg"});
    [-1,0,1].forEach(function(v){
      var is=s===v;
      seg.appendChild(el("button",{type:"button",class:is?"on":"",text:SKILL[v+1],"aria-pressed":is?"true":"false",on:{click:function(){p.skill=v;save("bt-setup",setup);sfx.tap();openSkill(true);}}}));
    });
    grid.appendChild(el("div",{class:"skrow",style:"--pc:"+(p.col||PCOL[i%PCOL.length])},[
      tok(p),
      el("span",{class:"skwho"},[el("b",{text:(p.name||"").trim()||"Player "+(i+1)}),el("small",{text:bandById(p.band).l})]),
      seg
    ]));
  });
  helpHost=el("div",{class:"sheet help skill",role:"dialog","aria-label":"Question difficulty"},[
    el("div",{class:"rtop"},[logoEl(),el("h3",{text:"Question difficulty"})]),
    grid,
    el("div",{class:"foot"},[
      el("p",{class:"status",text:"Easier and Harder move that player’s trivia questions one notch. Points stay the same."}),
      el("button",{class:"btn big","data-focus":true,type:"button",text:"Done",on:{click:function(){closeHelp();sfx.tap();render();}}})
    ])
  ]);
  ST.appendChild(helpHost);
}

/* ================= step 14: New one. Swap what is on the card for a fresh one, before anyone has answered ================= */
function drawGo(ev){
  ev.phase="word";renderStage();
  startCount(ev,4,function(){ev.phase="run";startCount(ev,60,function(){ev.phase="done";ev.got=false;sfx.strike();renderStage();});sfx.sting();renderStage();});
}
function canSwap(ev){
  if(!ev||G.phase!=="play")return false;
  var t=ev.type, ph=ev.phase;
  if(t==="trivia")return ph==="q"&&ev.locked===null&&canFlag(ev);
  if(t==="know"||t==="vote"||t==="challenge"||t==="tod"||t==="duel")return ph==="show";
  if(t==="wyr")return ph==="predict";
  if(t==="closest")return ph==="ask";
  if(t==="draw")return ph==="word"||(ph==="run"&&!ev.strokes.length);
  if(t==="wordp")return ph==="play"&&!Object.keys(ev.got).length&&!Object.keys(ev.tried).length;
  if(t==="survey")return !ev.over&&!ev.strikes&&!ev.answers.some(function(a){return a.open;});
  if(t==="picture")return ph==="guess"&&!ev.picked;          // shadows, flags, states, puzzles. The memory, count and odd-one rounds are random every time
  return false;
}
function swapNow(){
  var ev=G.event, t, n;
  if(!canSwap(ev))return;
  t=ev.type;
  if(t==="trivia"){badQuestion("seen");return;}
  stopTimers();closeKbd();
  if(t==="tod"){
    var kid=tier(cur().age)==="kid", set=(ev.kind==="truth"?TRUTHS:DARES)[kid?"kid":"big"], pt=partyTake(ev.kind+(kid?"Kid":"Big"));
    ev.text=pt?pt.t:fresh(ev.kind+(kid?"-kid":"-big"),set,function(x){return x;});ev.shown=false;
  }else if(t==="duel"){n=makeEvent("duel");if(n.type==="duel")ev.text=n.text;}
  else if(t==="draw"){n=makeEvent("draw");if(n.type==="draw")ev.word=n.word;ev.strokes=[];sfx.card();drawGo(ev);toast("New one.");return;}
  else if(t==="survey")G.event=newSurvey();
  else if(t==="picture")G.event=newPicture();
  else{n=makeEvent(t);if(n.type===t)G.event=n;}
  sfx.card();render();toast("New one.");
  if(t==="tod")say(ev.text);
}
/* ---------- the game card ---------- */
var stageHost=null;
/* long text steps down, never below 14px, until the card stops overflowing */
function fitStage(body){
  var nodes=[].slice.call(body.querySelectorAll(".qtext,.prompt,.kicker,.cardface h3,.cardface p,.opt,.secret,.banner .big,.banner .fact,.banner .bline,.banner .quip,.pick .pname,.rlines p,.rtop h3"));
  var g=0;
  while(body.scrollHeight>body.clientHeight+1&&g++<10){
    nodes.forEach(function(n){var fs=parseFloat(getComputedStyle(n).fontSize);if(fs>14)n.style.fontSize=Math.max(14,fs-1)+"px";});
  }
  if(body.scrollHeight>body.clientHeight+1)[].forEach.call(body.querySelectorAll(".banner .quip"),function(n){n.remove();});
  if(body.scrollHeight>body.clientHeight+1)[].forEach.call(body.querySelectorAll(".endrow .banner .fact"),function(n){n.remove();});
}
/* one layout for every card: the message sits bottom left, the main button bottom right */
function tidyStage(body){
  [].forEach.call(body.querySelectorAll(".foot"),function(f){f.removeAttribute("style");});
  var last=body.lastElementChild, prev=last&&last.previousElementSibling;
  if(last&&prev&&last.classList.contains("foot")&&prev.classList.contains("banner")){
    var row=el("div",{class:"endrow"});
    body.insertBefore(row,prev);row.appendChild(prev);row.appendChild(last);
  }
  [].forEach.call(body.querySelectorAll(".grid4"),function(g){
    if(g.querySelector(".pick .tok")){g.classList.add("people");if(g.children.length>=6)g.classList.add("tight");g.style.setProperty("--n",String(Math.max(2,g.children.length)));}
  });
}
function fitHead(h){
  var pn=h&&h.querySelector(".pname");if(!pn||!document.body.contains(h))return;
  if(pn.scrollWidth<=pn.clientWidth+1)return;
  var first=pn.textContent.split(" ")[0];
  if(first&&first!==pn.textContent)pn.textContent=first;
  if(pn.scrollWidth>pn.clientWidth+1&&pn.clientWidth<70)pn.style.display="none";
}
function renderStage(){
  if(stageHost){stageHost.remove();stageHost=null;}
  var ev=G.event;
  musicSync();
  if(!ev||G.phase!=="play")return;
  var P=cur(), sp=G.space||{t:ev.type}, info=spaceInfo(sp)||TYPES[ev.type]||{n:"",e:"question"}, kid=tier(P.age)==="kid";
  if(ev.type==="trivia"&&ev.cat&&ev.mode==="normal")info=CATS[ev.cat];
  if(ev.type!=="trivia"&&TYPES[ev.type])info=TYPES[ev.type];
  if(G.final)info={n:"Final wager",e:"🏆"};
  if(ev.type==="tiebreak"||ev.type==="half"||ev.type==="power")info=TYPES[ev.type];
  var nobody=ev.type==="half"||ev.type==="tiebreak"||ev.type==="bidsin"||ev.type==="finalintro";
  var who=ev.type==="survey"&&!ev.over?G.players[ev.guesser]:ev.type==="trivia"&&ev.phase==="steal"?ev.stealer:ev.type==="ttt"&&ev.phase==="play"?tttWho(ev,P,ev.turn):P;
  var body=el("div",{class:"sbody"+(kid?" kid":"")});
  var rk=ruleKey(ev), R=rk&&RULES[rk];
  var busy=ev.phase==="run"||ev.phase==="spin"||ev.phase==="drop"||ev.phase==="word"||ev.cdOn&&ev.phase==="ready"||(ev.type==="simon"&&(ev.phase==="show"||ev.phase==="input"))||(ev.type==="picture"&&ev.phase==="show");
  var gate=R&&R.gate!==false&&!seenRule(rk);
  var head=el("div",{class:"shead"},[pic(info.e),el("span",{text:info.n}),
    R&&!gate&&!busy?el("button",{class:"qbtn",type:"button","aria-label":"How to play "+R.n,text:"?",on:{click:function(){openHelp(rk);}}}):null,
    !gate&&canSwap(ev)?el("button",{class:"qbtn newb",type:"button","aria-label":"Deal a new one",text:"New one",on:{click:swapNow}}):null,
    el("span",{class:"sp1"}),el("span",{class:"pname",text:nobody?"":nm(who)}),nobody?null:tok(who)]);
  requestAnimationFrame(function(){fitHead(head);});
  var lastFinal=G.final&&G.final.stage==="ask"&&G.final.i>=G.final.order.length-1;
  var edge=!G.final&&!G.tie&&G.half!==1&&!G.extra&&lastTurnOfRound();           // the last card before something big
  var after=lastFinal||(edge&&G.round>=G.rounds&&setup.final===false)?(tiedTop().length>1?"Tiebreaker":"See the winner")
    :edge&&G.round>=G.rounds?"Final wager":edge&&!G.half&&G.round===halfRound()?"Halftime":G.extra?"Go again":"Next player";
  var next=function(label){return el("div",{class:"foot"},[el("button",{class:"btn",type:"button","data-focus":true,text:label||after,on:{click:endTurn}})]);};

  if(gate)rulesCard(ev,rk,body);
  else if(ev.type==="trivia"&&ev.phase==="intro"){askTrivia(ev,"easy",150);return;}
  else if(ev.type==="trivia"&&ev.phase==="go"){askTrivia(ev,ev.fdiff,ev.bid);return;}
  else if(ev.type==="power")stagePower(ev,P,body,next);
  else if(ev.type==="half")stageHalf(ev,body,next);
  else if(ev.type==="bid")stageBid(ev,P,body);
  else if(ev.type==="tiebreak")stageTie(ev,body,next);
  else if(ev.type==="bidsin"){
    body.appendChild(el("div",{class:"cardface"},[pic("🏆"),el("h3",{text:"The bets are locked!"}),el("p",{text:"Now the questions, last place first. "+nm(P)+" is up."})]));
    body.appendChild(next("First question"));
  }
  else if(ev.type==="trivia")stageTrivia(ev,P,body,head,next,kid);
  else if(ev.type==="plinko")stagePlinko(ev,P,body,next);
  else if(ev.type==="wheel")stageWheel(ev,P,body,next);
  else if(ev.type==="challenge")stageChallenge(ev,P,body,next);
  else if(ev.type==="duel")stageDuel(ev,P,body,next);
  else if(ev.type==="draw")stageDraw(ev,P,body,next);
  else if(ev.type==="speed")stageSpeed(ev,P,body,next);
  else if(ev.type==="know")stageKnow(ev,P,body,next);
  else if(ev.type==="vote")stageVote(ev,P,body,next);
  else if(ev.type==="hilo")stageHilo(ev,P,body,next);
  else if(ev.type==="wordp")stageWordp(ev,P,body,next);
  else if(ev.type==="simon")stageSimon(ev,P,body,next);
  else if(ev.type==="stopc")stageStopc(ev,P,body,next);
  else if(ev.type==="wyr")stageWyr(ev,P,body,next);
  else if(ev.type==="closest")stageClosest(ev,P,body,next);
  else if(ev.type==="pairs")stagePairs(ev,P,body,next);
  else if(ev.type==="don")stageDon(ev,P,body,next);
  else if(ev.type==="ttt")stageTtt(ev,P,body,next);
  else if(ev.type==="mystery"){
    body.appendChild(el("div",{class:"cardface"},[pic("question"),el("h3",{text:"Mystery card"}),el("p",{text:"It could be anything."})]));
    body.appendChild(el("div",{class:"foot"},[el("button",{class:"btn big",type:"button","data-focus":true,text:"Reveal",on:{click:function(){G.event=makeEvent(ev.next);sfx.sting();flash("#FFE94A");render();}}})]));
  }
  else if(ev.type==="finalintro"){
    body.appendChild(el("div",{class:"rules"},[el("div",{class:"rtop"},[pic("🏆"),el("h3",{text:"Final wager!"})]),ruleLines("final")]));
    body.appendChild(next("Start the betting"));
  }
  else if(ev.type==="tod")stageTod(ev,P,body,next,kid);
  else if(ev.type==="survey")stageSurvey(ev,body,head,next);
  else if(ev.type==="picture")stagePicture(ev,P,body,head,next);
  else body.appendChild(next());

  tidyStage(body);
  var first=!ev.shown;ev.shown=true;
  var wash=G.final||G.tie||ev.type==="half"?"var(--yel)":G.pick===0?"var(--pink)":"var(--cyan)";
  stageHost=el("div",{class:"veil"},[el("div",{class:"stage"+(first?" in":""),style:"--c:"+wash,role:"dialog","aria-label":info.n},[head,body])]);
  ST.appendChild(stageHost);
  fitStage(body);
  var line=ev.phase==="show"&&(ev.type==="challenge"||ev.type==="know"||ev.type==="duel")?ev.text
    :ev.type==="vote"&&ev.phase==="show"?"Who is most likely to "+ev.text+"?"
    :ev.type==="wyr"&&ev.phase==="predict"?"Would you rather "+ev.a+", or "+ev.b+"?"
    :ev.type==="closest"&&ev.phase==="ask"?ev.q
    :ev.type==="survey"&&!ev.msg?ev.q
    :ev.type==="draw"&&ev.phase==="eyes"?"Everyone but "+nm(P)+", close your eyes."
    :ev.type==="wordp"&&ev.phase==="play"?"The clue is: "+ev.hint+"."
    :ev.type==="picture"?pictureLine(ev)
    :ev.type==="speed"&&ev.phase==="ready"?SPEEDS[ev.mode][0]+". "+SPEEDS[ev.mode][1]
    :ev.type==="finalintro"?"Final wager! "+RULES.final.r.join(" ")
    :ev.type==="bidsin"?"The bets are locked. Now the questions, last place first."
    :ev.type==="bid"&&ev.phase==="cat"?nm(P)+", pick the category for your final question."
    :ev.type==="bid"?"How much do you bet?"
    :ev.type==="half"&&ev.phase==="show"?"Halftime! "+halfLead()
    :ev.type==="half"&&ev.phase==="ask"?"Closest guess wins 150. "+ev.q
    :ev.type==="half"&&ev.phase==="gift"?ev.gifts.map(function(x){return nm(x.who)+" gets "+(x.id?"a "+POWERS[x.id].n+". "+POWERS[x.id].d:"100 points.");}).join(" ")
    :ev.type==="tiebreak"&&ev.phase==="ask"?"Tiebreaker! Closest guess wins the game. "+ev.q
    :ev.type==="power"&&ev.id?"Power-up! "+POWERS[ev.id].n+". "+POWERS[ev.id].d
    :ev.type==="trivia"&&ev.phase==="steal"&&ev.slock===null?nm(ev.stealer)+" can steal it for "+ev.stealWorth+"."
    :(ev.type==="duel"||ev.type==="ttt")&&ev.phase==="pick"?nm(P)+", who do you want to take on?"
    :ev.type==="ttt"&&ev.phase==="play"&&!ev.b.some(Boolean)?nm(ev.opp)+" is X and goes first."
    :ev.type==="pairs"&&ev.phase==="play"?"Find the "+ev.n+" pairs."
    :ev.type==="don"&&ev.phase==="play"&&!ev.step?"Double or nothing. Pick a card."
    :null;
  if(gate)line=ruleText(rk);
  if(line)speakOnce(ev,line);
  var f=stageHost.querySelector("[data-focus]");
  if(f&&!kbdHost&&!menuHost&&!helpHost)f.focus({preventScroll:true});
}
var LCOL=["#FF3DBD","#22E3FF","#FFE94A","#4BE39A"];
function stageTrivia(ev,P,body,head,next,kid){
  if(ev.phase==="cat"){
    if(catsOn().length<=12)body.appendChild(el("p",{class:"kicker",text:"Your pick. Choose any category."}));
    var g=el("div",{class:"grid4 catpick"+(catsOn().length>12?" many":"")});
    catsOn().forEach(function(c,i){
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
      body.appendChild(el("p",{class:"kicker",text:"Big bet on "+CATS[ev.cat].n+". Right, you win your bet. "+(small(P)?"10 and under, so a miss costs nothing.":"Wrong, you lose it.")+" You have "+P.score+" points."}));
      [100,200,300].forEach(function(w,i){
        var b=el("button",{class:"pick",type:"button",style:"--i:"+i,on:{click:function(){ev.shown=false;askTrivia(ev,"medium",w);}}},[el("b",{text:String(w)}),el("span",{text:"Bet "+w})]);
        if(w>Math.max(100,P.score))b.disabled=true;
        g2.appendChild(b);
      });
    }else{
      body.appendChild(el("p",{class:"kicker",text:(P.dbl?"Double up is on! Pick your points.":"How many points do you want to play for?")+(small(P)?"":" Right wins it. Wrong costs half.")+((P.lvl||0)>0?" On a roll: questions are a notch harder.":(P.lvl||0)<0?" Easing up: questions are a notch easier.":"")}));
      ["easy","medium","hard"].forEach(function(d,i){
        g2.appendChild(el("button",{class:"pick",type:"button",style:"--i:"+i,on:{click:function(){ev.shown=false;askTrivia(ev,d,WORTH[d]);}}},[el("b",{text:String(WORTH[d]*(P.dbl?2:1))}),el("span",{text:LABEL[d]}),el("small",{text:small(P)?"No penalty":"Miss −"+WORTH[d]/2})]));
      });
    }
    body.appendChild(g2);return;
  }
  head.insertBefore(el("span",{class:"worth",text:(ev.mode==="bet"||ev.mode==="final"?"Bet "+ev.worth:small(P)?ev.worth+" points":"+"+ev.worth+" / −"+(ev.mode==="nobrainer"?100:Math.round((ev.doubled?ev.worth/2:ev.worth)/2)))}),head.querySelector(".pname"));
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
  var q=ev.q, done=ev.phase==="result", steal=ev.phase==="steal", locked=ev.locked!==null;
  body.appendChild(el("div",{class:"qrow"},[
    q.e&&kid?el("span",{class:"art"},[pic(q.e)]):null,
    el("p",{class:"qtext",text:q.q}),
    window.speechSynthesis?el("button",{class:"iconbtn",type:"button","aria-label":"Read the question aloud",on:{click:function(){readQuestion(ev);}}},[icon("speaker")]):null,
    canFlag(ev)?el("button",{class:"iconbtn flagb",type:"button","aria-label":"Bad question",on:{click:openBad}},[icon("flag")]):null
  ]));
  var g3=el("div",{class:"grid2 answers"});
  q.choices.forEach(function(c,i){
    var cls="opt";
    if(done)cls+=c===q.answer?" right":(c===ev.picked||c===ev.spick)?" wrong":" dim";
    else if(steal)cls+=c===ev.picked?" wrong":ev.slock!==null?(c===ev.slock?" lock":" dim"):"";
    else if(locked)cls+=c===ev.locked?" lock":" dim";
    var gone=!!ev.spy&&ev.spy.indexOf(c)>=0;
    if(gone&&!done)cls+=" gone";
    var b=el("button",{class:cls,type:"button",style:"--i:"+i+";--lc:"+LCOL[i%4],on:{click:function(){if(ev.phase==="steal")answerSteal(c);else answerTrivia(c);}}},[el("span",{class:"ltr",text:"ABCDEF".charAt(i)}),el("span",{text:c})]);
    if(done||gone||(steal?(c===ev.picked||ev.slock!==null):locked))b.disabled=true;
    g3.appendChild(b);
  });
  body.appendChild(g3);
  if(steal){
    if(ev.slock!==null)body.appendChild(ban("note","wow","Locked in…").box);
    else{
      body.appendChild(ban("note","wow",nm(ev.stealer)+" can steal it for "+ev.stealWorth+"!",nm(P)+" missed. "+lossLine(P,-ev.delta)+" A wrong steal costs nothing.").box);
      body.appendChild(el("div",{class:"foot"},[el("button",{class:"btn ghost",type:"button",text:"No steal",on:{click:skipSteal}})]));
    }
  }
  else if(locked&&!done)body.appendChild(ban("note","wow","Locked in…").box);
  else if(!done&&!ev.spy&&q.choices.length>=4&&hasPower(P,"spy"))body.appendChild(el("div",{class:"foot"},[powBtn("spy",useSpy,false,"Spy: remove two")]));
  if(done){
    var msg=ev.right?"Correct! +"+ev.delta+" points":"It’s "+q.answer+". "+(ev.mode==="final"?(ev.delta<0?"−"+(-ev.delta)+" points.":"Nothing to lose at zero."):lossLine(P,-ev.delta));
    if(ev.stealer)msg=ev.stole?nm(ev.stealer)+" steals it! +"+ev.stealWorth+" points":(ev.spick!==null?"No steal. ":"")+"It’s "+q.answer+".";
    var bn=ban(ev.right||ev.stole?"good":"bad",ev.right||ev.stole?"happy":"sad",msg,q.fact||ev.stealer||ev.hot||ev.badge||ev.badgeSet||ev.harder||ev.eased||ev.shielded?null:ev.quip);
    if(ev.hot)bn.text.appendChild(el("p",{class:"big",text:"Three in a row! +100 bonus"}));
    if(ev.badgeSet){bn.text.appendChild(el("p",{class:"big",text:"Four badges! +300 bonus"}));bn.text.appendChild(el("p",{class:"bline",text:powLine(ev.pow)}));}
    else if(ev.badge)bn.text.appendChild(el("p",{class:"bline",text:CATS[ev.cat].n+" badge earned. "+ev.badge+" of 4."}));
    if(ev.harder)bn.text.appendChild(el("p",{class:"bline",text:nm(P)+"’s questions get harder."}));
    if(ev.eased)bn.text.appendChild(el("p",{class:"bline",text:nm(P)+"’s questions get easier."}));
    if(ev.shielded)bn.text.appendChild(el("p",{class:"bline",text:"Shield used. Nobody can steal this one."}));
    if(q.fact)bn.text.appendChild(el("p",{class:"fact",text:q.fact}));
    body.appendChild(bn.box);
    body.appendChild(next());
  }else if(!locked&&opts.read&&!ev.spoken){ev.spoken=true;setTimeout(function(){if(G.event===ev)readQuestion(ev);},500);}
}

function stageTod(ev,P,body,next,kid){
  if(ev.phase==="pick"){
    body.appendChild(el("p",{class:"kicker",text:"Truth or dare? Finish it and score."+(small(P)?"":" Passing costs 50.")}));
    var g=el("div",{class:"grid2"});
    [["truth","🗣️","Truth",150],["dare","🔥","Dare",250]].forEach(function(o,i){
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
      el("button",{class:"btn ghost",type:"button",text:small(P)?"Passed on it":"Passed on it −50",on:{click:function(){ev.phase="done";ev.did=false;ev.took=lose(P,50);sfx.bad();renderStage();}}}),
      el("button",{class:"btn",type:"button",text:"Did it! +"+ev.pts,on:{click:function(){ev.phase="done";ev.did=true;give(P,ev.pts);sfx.good();sfx.applause(1.5);cheer("small");renderStage();}}})
    ]));
  }else{
    body.appendChild(ban(ev.did?"good":"note",ev.did?"happy":"idle",ev.did?"Nicely done. +"+ev.pts+" points":"Passed. "+lossLine(P,ev.took),ev.did?"Bravo!":"Maybe next time.").box);
    body.appendChild(next());
  }
}

function stageSurvey(ev,body,head,next){
  var st=el("span",{class:"strikes","aria-label":ev.strikes+" of 3 strikes"});
  for(var s=0;s<3;s++)st.appendChild(el("span",{class:s<ev.strikes?"":"off",text:"✕"}));
  head.insertBefore(st,head.querySelector(".pname"));
  body.appendChild(el("p",{class:"qtext",text:ev.q}));
  var tiles=el("div",{class:"tiles",style:"grid-template-rows:repeat("+Math.ceil(ev.answers.length/2)+",38px)"});
  ev.answers.forEach(function(a,i){
    var show=a.open||ev.over;
    tiles.appendChild(el("div",{class:"tile"+(a.open?" open":"")+(ev.over&&!a.open?" late":"")},[
      el("span",{class:"n",text:String(i+1)}),el("span",{class:"a",text:show?a.a:""}),
      a.by?tok(a.by):null,el("span",{class:"pts",text:show?String(a.pts):""})
    ]));
  });
  body.appendChild(tiles);
  var who=G.players[ev.guesser];
  if(ev.over){
    var total=ev.answers.filter(function(a){return a.open;}).length;
    body.appendChild(ban(total===ev.answers.length?"good":"note",total===ev.answers.length?"happy":"idle",total===ev.answers.length?"Clean sweep! Every answer found.":"Three strikes. Round over.",ev.msg).box);
    body.appendChild(next());
    return;
  }
  body.appendChild(ban("note",ev.justStrike?"sad":ev.justOpen>=0?"happy":"idle",nm(who)+", your guess",ev.msg||"Everybody takes turns. Three strikes ends it.").box);
  body.appendChild(el("div",{class:"foot"},[
    el("button",{class:"btn ghost",type:"button",text:"Pass",on:{click:function(){guessSurvey("");}}}),
    el("button",{class:"btn",type:"button","data-focus":true,text:"Type a guess",on:{click:function(){openKbd(who,function(t){guessSurvey(t);});}}})
  ]));
}

/* what gets read aloud on a picture card */
function pictureLine(ev){
  var k=ev.kind, p=ev.phase;
  if(p==="done"||p==="judge")return null;
  if(k==="flag")return "Which country flies this flag?";
  if(k==="state")return "Which state is this?";
  if(k==="shadow")return "Whose shadow is this?";
  if(k==="emoji")return "What do these pictures spell out? It’s "+ev.hint+".";
  if(k==="memory")return p==="ready"?"Memory flash. Study the pictures.":p==="ask"?"Which one was not there?":null;
  if(k==="count")return p==="ready"?"Quick count. Look closely.":p==="ask"?"How many of these "+(ev.hide?"were":"are")+" there?":null;
  if(k==="odd")return p==="ready"?"Spot the odd one. One picture is different.":null;
  return null;
}
function stagePicture(ev,P,body,head,next){
  var done=ev.phase==="done", kid=tier(P.age)==="kid";
  head.insertBefore(el("span",{class:"worth",text:(ev.kind==="odd"&&!done?"Up to 300":ev.pts)+" points"}),head.querySelector(".pname"));
  function bars(into){
    var g=el("div",{class:"grid2 answers"});
    ev.choices.forEach(function(c,i){
      var cls="opt";
      if(done)cls+=c===ev.answer?" right":c===ev.picked?" wrong":" dim";
      var b=el("button",{class:cls,type:"button",style:"--i:"+i+";--lc:"+LCOL[i%4],on:{click:function(){if(ev.phase==="done")return;ev.picked=c;judgePicture(c===ev.answer);}}},[el("span",{class:"ltr",text:"ABCD".charAt(i)}),el("span",{text:c})]);
      if(done)b.disabled=true;
      g.appendChild(b);
    });
    (into||body).appendChild(g);
  }
  function picks(asPics,into){
    var g=el("div",{class:ev.choices.length===4?"grid4":"grid3"});
    ev.choices.forEach(function(c,i){
      var cls="pick"+(asPics?" imgpick":"");
      if(done)cls+=c===ev.answer?" right":c===ev.picked?" wrong":"";
      var b=el("button",{class:cls,type:"button",style:"--i:"+i,on:{click:function(){if(ev.phase==="done")return;ev.picked=c;judgePicture(c===ev.answer);}}},[asPics?pic(c):el("b",{text:c})]);
      if(done)b.disabled=true;
      g.appendChild(b);
    });
    (into||body).appendChild(g);
  }
  function title(t){body.appendChild(el("p",{class:"qtext",text:t}));}
  /* the picture on the left, the answers stacked on the right */
  function beside(box){
    var side=el("div",{class:"side"});
    bars(side);
    body.appendChild(el("div",{class:"split"},[box,side]));
  }

  if(ev.kind==="flag"){title("Which country flies this flag?");beside(el("div",{class:"picbox"},[flagSvg(ev.spec)]));}
  else if(ev.kind==="state"){
    title("Which state is this?");
    var box=el("div",{class:"picbox statebox"});
    box.innerHTML='<svg viewBox="-3 -3 106 106" role="img" aria-label="Outline of a U.S. state"><path d="'+STATES[ev.answer]+'"/></svg>';
    beside(box);
  }
  else if(ev.kind==="shadow"){
    title(done?"It was the "+ev.answer.toLowerCase()+".":"Whose shadow is this?");
    beside(el("div",{class:"picbox shadow"+(done?" lit":"")},[el("img",{src:IMG[ev.em],alt:""})]));
  }
  else if(ev.kind==="emoji"){
    title("What do these pictures spell out? It’s "+ev.hint+".");
    body.appendChild(el("div",{class:"picbox"},[el("div",{class:"puz",text:ev.em})]));
    if(ev.phase==="guess")body.appendChild(el("div",{class:"foot"},[el("button",{class:"btn",type:"button","data-focus":true,text:"Show the answer",on:{click:function(){ev.phase="judge";sfx.sting();renderStage();}}})]));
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
      getReady(ev,body,"🖼️","Memory flash","You get "+ev.secs+" seconds to study the pictures. Then one question.",function(){ev.phase="show";startCount(ev,ev.secs,function(){ev.phase="ask";sfx.sting();renderStage();});renderStage();});
    }else if(ev.phase==="show"){
      title("Remember these.");
      body.appendChild(el("div",{class:"picbox"},[el("div",{class:"picrow"+(ev.items.length>4?" small":"")},ev.items.map(function(x){return pic(x[0]);}))]));
      body.appendChild(timerBar(ev));
    }else{title("Which one was NOT there?");picks(true);}
  }
  else if(ev.kind==="count"){
    var field=function(){return el("div",{class:"picbox"},[el("div",{class:"scatter"},ev.spots.map(function(sp){var p=pic(sp.em);p.style.left=sp.x+"%";p.style.top=sp.y+"%";p.style.transform="rotate("+sp.r+"deg)";return p;}))]);};
    if(ev.phase==="ready"){
      getReady(ev,body,"🖼️","Quick count","A pile of pictures shows for "+ev.secs+" seconds. Then you say how many of one kind you saw.",function(){ev.phase="show";startCount(ev,ev.secs,function(){ev.phase="ask";sfx.sting();renderStage();});renderStage();});
    }else if(ev.phase==="show"){title("Look closely.");body.appendChild(field());body.appendChild(timerBar(ev));}
    else{
      body.appendChild(el("div",{class:"qrow"},[el("span",{class:"art"},[pic(ev.target[0])]),el("p",{class:"qtext",text:"How many of these "+(ev.hide?"were":"are")+" there?"})]));
      if(!ev.hide||done){
        var sideC=el("div",{class:"side"});
        picks(false,sideC);
        body.appendChild(el("div",{class:"split wide"},[field(),sideC]));
      }else picks(false);
    }
  }
  else if(ev.kind==="odd"){
    if(ev.phase==="ready"){
      getReady(ev,body,"🖼️","Spot the odd one","One picture is different. Tap it fast. The prize starts at 300 and drops to 150.",function(){ev.phase="run";startCount(ev,ev.secs,function(){ev.pts=0;judgePicture(false);});renderStage();});
    }else{
      var grid=el("div",{class:"oddgrid"+(ev.size>=5?" s5":""),style:"grid-template-columns:repeat("+ev.size+",auto)"});
      for(var i=0;i<ev.size*ev.size;i++)(function(i){
        var b=el("button",{type:"button",class:done&&i===ev.idx?"hit":"",text:i===ev.idx?ev.b:ev.a,"aria-label":"Picture "+(i+1),on:{click:function(){
          if(ev.phase!=="run")return;
          if(i===ev.idx){var el2=(Date.now()-ev.t0)/1000/TS;ev.pts=Math.max(150,Math.round((300-150*Math.min(1,el2/15))/10)*10);judgePicture(true);}
          else{sfx.bad();shake(ST.querySelector(".stage"));}
        }}});
        if(done)b.disabled=true;
        grid.appendChild(b);
      })(i);
      var side=el("div",{class:"side"});
      if(!done){
        side.appendChild(el("p",{class:"prompt left",text:"Find the one that is different."}));
        side.appendChild(el("p",{class:"count",text:countNow(ev)}));
        side.appendChild(timerBar(ev));
      }else{
        side.appendChild(ban(ev.right?"good":"bad",ev.right?"happy":"sad",ev.right?"Correct! +"+ev.pts+" points":"Out of time.",ev.quip).box);
        side.appendChild(next());
      }
      body.appendChild(el("div",{class:"split"},[grid,side]));
      return;
    }
  }
  if(done){
    var msg=ev.right?"Correct! +"+ev.pts+" points":ev.kind==="memory"?"Not this time.":"Not this time. It’s "+ev.answer+".";
    body.appendChild(ban(ev.right?"good":"bad",ev.right?"happy":"sad",msg,ev.quip).box);
    body.appendChild(next());
  }
}

var endShown=false;
function renderEnd(){
  var E=endInfo(), ranked=E.ranked, champs=E.champs, prizes=setup.prizes>0;
  var root=el("div",{class:"end"});
  var h=el("h1",{text:champs.length>1?"It’s a tie!":nm(champs[0])+" wins!"});
  var hint=((E.broke?"Won the tiebreaker. ":"")+(prizes&&E.tied?"Tied players pick youngest first.":"")).trim();
  root.appendChild(el("div",{class:"win"},[
    el("div",{class:"trophy"},[pic("🏆")]),
    (function(){var who=(G.teams?[].concat.apply([],champs.map(function(T){return T.members.map(function(m){return G.players[m];});})):champs).slice(0,6);
      return el("div",{class:"champ"+(who.length>5?" many":"")},who.map(function(p){return tok(p,"","happy");}));})(),
    h,
    hint?el("p",{class:"hint",text:hint}):null
  ]));
  var sb=el("div",{class:"sb"});
  ranked.forEach(function(p,i){
    sb.appendChild(el("div",{class:"sbrow"+(champs.indexOf(p)>=0?" cur":""),style:"--pc:"+p.col},[
      el("span",{class:"rk",text:String(prizes?i+1:E.place[i])}),
      tok(p),el("span",{class:"ag",text:nm(p)+(p.members?": "+p.members.map(function(m){return nm(G.players[m]);}).join(", "):"")}),el("span",{class:"sc",text:String(p.score)})
    ]));
  });
  root.appendChild(el("div",{class:"endlist"},[prizes?el("div",{class:"rd"},[el("span",{text:"Prize bag: pick in this order"})]):null,sb]));
  root.appendChild(el("div",{class:"foot"},[
    logoEl(),
    el("button",{class:"btn ghost",type:"button",text:"Hall of fame",on:{click:openFame}}),
    el("button",{class:"btn ghost",type:"button",text:"Awards",on:{click:openAwards}}),
    el("button",{class:"btn ghost",type:"button",text:"Change players",on:{click:function(){endShown=false;closeHelp();G.phase="setup";ui.page=1;render();}}}),
    el("button",{class:"btn big",type:"button","data-focus":true,text:"Play again",on:{click:function(){endShown=false;closeHelp();startGame();}}})
  ]));
  app.appendChild(root);
  shrink(h,22);
  if(!endShown){
    endShown=true;recordFame();sfx.win();musicRestart(2.1);
    [0,700,1500,2400,3400].forEach(function(t){setTimeout(function(){if(G.phase==="over"&&!helpHost&&!menuHost)cheer("big");},t);});
  }
}

function render(){
  app.textContent="";
  if(G.phase!=="play"){
    if(stageHost){stageHost.remove();stageHost=null;}
    closeKbd();
    [].forEach.call(ST.querySelectorAll(".fly"),function(f){f.remove();});
    save("bt-game",null);
  }
  musicSync();
  if(G.phase==="setup")renderSetup();
  else if(G.phase==="over"){clearInterval(revealTimer);hush();renderEnd();}
  else{renderPlay();renderStage();}
}
/* start writing questions while the family is still setting up */
var warmed=false;
document.addEventListener("pointerdown",function(){
  if(warmed||G.phase!=="setup")return;
  warmed=true;
  var k={};setup.players.forEach(function(p){k[p.band]=1;});
  Object.keys(k).forEach(function(b){if(bandById(b).id===b)ensureTrivia(b,false);});
},true);
window.__bt={G:function(){return G;},catInfo:function(){return {ids:CAT_IDS.slice(),cats:CAT_IDS.map(function(c){return {id:c,n:CATS[c].n,e:CATS[c].e,c:CATS[c].c,d:CATS[c].d,icon:!!IC[CATS[c].e],subs:(SUBS[c]||[]).length};}),tv:CATS.tv===CATS.movies,subKeys:Object.keys(SUBS),index:(function(){var o={};Object.keys(INDEX).forEach(function(b){INDEX[b].forEach(function(x){o[x.cat]=(o[x.cat]||0)+1;});});return o;})()};},topic:function(c,a){return topicFor(c,a);},resume:function(){return resumeGame();},canSwap:function(){return canSwap(G.event);},swap:swapNow,more:function(){return MORE.slice();},chr:chrSvg,speakable:function(t,k){return speakable(t,k);},voices:function(){loadVoices();return {n:voiceList.length,locale:voiceLocale,names:voiceList.map(voiceName),cur:voiceName(currentVoice())};},dealNow:function(){dealTurn();render();},opts:function(){return opts;},games:function(){return {on:gamesOn(),all:gameList(),deck:newDeck(null)};},openGames:function(t){openGames(true,t);},cats:function(){return catsOn();},bankRows:function(k,c,d,s){return (s===undefined?bankRows(k,c,d):rowsFor(k,c,d,s)).map(function(r){return r[0];});},setup:function(){return setup;},bands:function(){return BANDS;},openSkill:function(){openSkill(true);},openAwards:function(){openAwards(true);},openGallery:function(n){openGallery(n||0);},PK:function(){return PK;},keep:function(ev,P){artKeep(ev,P);},bank:function(){return BANK;},take:function(k,c,d,loose){return takeTrivia(k,c,d,loose);},status:function(){return statusText();},aiOff:function(){return aiOff;},lists:function(){return {SURVEYS:SURVEYS,KNOWS:KNOWS,VOTES:VOTES,WYRS:WYRS,CLOSEST:CLOSEST,DUELS:DUELS,TRUTHS:TRUTHS,DARES:DARES,CHALLENGES:CHALLENGES,DRAWS:DRAWS,WORDS:WORDS};},chr:function(id,m){return chrSvg(id,m);},fast:function(){TS=.08;},slow:function(){TS=1;},next:function(){endTurn();},
  make:function(t,turn,c){if(typeof turn==="number")G.turn=turn;closeKbd();stopTimers();G.step="event";G.space=t==="cat"?{t:"cat",c:c||"animals"}:{t:t};G.pick=G.pick===0?1:0;G.event=makeEvent(t,c||"animals");render();},
  end:function(){closeKbd();stopTimers();G.phase="over";G.event=null;render();},save:saveGame,render:render,rules:function(v){if(v===undefined)return seenRules;seenRules=v;save("bt-rules",seenRules);},audio:function(){return {ac:AC,out:OUT,musbus:MUSBUS,sfxbus:SFXBUS,mus:MUS,sfx:sfx,opts:opts};},finalNow:function(){stopTimers();G.event=null;startFinal();},halfNow:function(){stopTimers();closeKbd();G.event=null;startHalf();},finish:function(){stopTimers();closeKbd();G.event=null;finishGame();},
  power:function(i,id){var a=powsOf(G.players[i]);if(a.length<2)a.push(id);render();}};
var resumed=false;
try{resumed=resumeGame();}catch(e){resumed=false;G={phase:"setup",players:[],turn:0,round:1,rounds:8,step:"ready",event:null,extra:false};}
render();
if(resumed)toast("Picked up where you left off.");
})();
