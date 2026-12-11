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
