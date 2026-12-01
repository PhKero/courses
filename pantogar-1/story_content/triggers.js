function ExecuteScript(strId)
{
  switch (strId)
  {
      case "5bEm3JGA8Uw":
        Script1();
        break;
      case "6VqNWObtjps":
        Script2();
        break;
      case "5uLN3Q0vzT3":
        Script3();
        break;
      case "5rKeCQdJG8O":
        Script4();
        break;
      case "6BvXkCy4aae":
        Script5();
        break;
      case "5wmzsU9cxtp":
        Script6();
        break;
      case "5Y677rjuCla":
        Script7();
        break;
      case "69VUz6BunNZ":
        Script8();
        break;
      case "5y628gjcLhR":
        Script9();
        break;
      case "632UO1NCNjV":
        Script10();
        break;
      case "6avi6fW3ymn":
        Script11();
        break;
      case "61AuHOiIzQY":
        Script12();
        break;
      case "5nKUmRBpxhu":
        Script13();
        break;
      case "5YDybx5kZBW":
        Script14();
        break;
      case "6kM1J3fAGru":
        Script15();
        break;
      case "6WKlNK76A3c":
        Script16();
        break;
      case "6KNB7fvLNhz":
        Script17();
        break;
      case "5cCBaGpDeQp":
        Script18();
        break;
      case "6Y2B6lKM8gD":
        Script19();
        break;
      case "6UYaBGH4z5P":
        Script20();
        break;
      case "6QQILKM09QK":
        Script21();
        break;
      case "6G4NEzTmBXn":
        Script22();
        break;
      case "62sQXXJmbGF":
        Script23();
        break;
      case "5cvrbG9HTND":
        Script24();
        break;
      case "6I3KuMHWKQL":
        Script25();
        break;
      case "6DAf6Nu13h9":
        Script26();
        break;
      case "6XCa0YSglv1":
        Script27();
        break;
      case "5cOIECu5rkx":
        Script28();
        break;
      case "5VQ3Obh5mwn":
        Script29();
        break;
      case "6OzuL80XVoA":
        Script30();
        break;
      case "6lXfdSINQIA":
        Script31();
        break;
      case "6MaiADu2uSp":
        Script32();
        break;
      case "6gFI3sKszhQ":
        Script33();
        break;
      case "6i1aSHqwOaj":
        Script34();
        break;
      case "5oWR0Db0Tvk":
        Script35();
        break;
      case "5bwJVz0bdSf":
        Script36();
        break;
      case "6UftvwbFD6X":
        Script37();
        break;
  }
}

window.InitExecuteScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
var getKeyDown = player.getKeyDown;
var keydown = player.keydown;
var keyup = player.keyup;
window.Script1 = function()
{
  const target = object('6V2EH8OP3C9');
const duration = 500;
const easing = 'ease-out';
const id = '6bykXtGG47v';
const pulseAmount = 0.07;
player.addForTriggers(
id,
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

};
