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
