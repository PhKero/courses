function ExecuteScript(strId)
{
  switch (strId)
  {
      case "6JWPinyrprP":
        Script1();
        break;
      case "6Sd6UlKnZj0":
        Script2();
        break;
      case "64JGqErhcFp":
        Script3();
        break;
      case "6aUs8FOiDtX":
        Script4();
        break;
      case "5dLZESJvpKU":
        Script5();
        break;
      case "60vYhsf5RIQ":
        Script6();
        break;
      case "67FUaGhjG7v":
        Script7();
        break;
      case "5jw62ZcYCB0":
        Script8();
        break;
      case "65uLPh9UKlM":
        Script9();
        break;
      case "6qKx6Kec8q2":
        Script10();
        break;
      case "5jsat3oWApV":
        Script11();
        break;
      case "6E7GhxH0Ddk":
        Script12();
        break;
      case "6ClhF35QZHX":
        Script13();
        break;
      case "5puWlb5cyNN":
        Script14();
        break;
      case "5VxjsJsiWrF":
        Script15();
        break;
      case "6bcu9gHVBp8":
        Script16();
        break;
      case "5d40QRWojkk":
        Script17();
        break;
      case "5ajMHK7UiT7":
        Script18();
        break;
      case "6ilKYVQQaeI":
        Script19();
        break;
      case "5u969K5Z4vD":
        Script20();
        break;
      case "5nycSsFJ6vQ":
        Script21();
        break;
      case "6cW64OhWIvC":
        Script22();
        break;
      case "6TtYAU9QhqG":
        Script23();
        break;
      case "6f11NP7ZOtK":
        Script24();
        break;
      case "6I6zOr4iGq7":
        Script25();
        break;
      case "6IQoIsyxDiy":
        Script26();
        break;
      case "6hmh3jksFB0":
        Script27();
        break;
      case "5f1Ma9MhDGp":
        Script28();
        break;
      case "5ueg9Psh9rJ":
        Script29();
        break;
      case "6OUQanUlfDN":
        Script30();
        break;
      case "61ya6IOsagz":
        Script31();
        break;
      case "5l6wJRVrEtX":
        Script32();
        break;
      case "6bV7OPvqQlG":
        Script33();
        break;
      case "6Eak8deOg1s":
        Script34();
        break;
      case "6Xf7DUX63J5":
        Script35();
        break;
      case "5ozbGJErxU5":
        Script36();
        break;
      case "6ScSUuz6tqN":
        Script37();
        break;
      case "6RN7lKF1b0m":
        Script38();
        break;
      case "6OOqYEvQUWC":
        Script39();
        break;
      case "6cgCXu8KbgW":
        Script40();
        break;
      case "6IGf6JEdRB4":
        Script41();
        break;
      case "6U4ZOXJIl1o":
        Script42();
        break;
      case "6HejJTMilBm":
        Script43();
        break;
      case "6GkLyPVKgHH":
        Script44();
        break;
      case "6d49pxuaHOu":
        Script45();
        break;
      case "6JyLEXvYOZI":
        Script46();
        break;
      case "5sYnT168zp1":
        Script47();
        break;
      case "6D97JyTSun5":
        Script48();
        break;
      case "614xPGeVZNF":
        Script49();
        break;
      case "5geoSCK3Y67":
        Script50();
        break;
      case "5qeVgSV4T6O":
        Script51();
        break;
      case "5WFQJ5rLCDq":
        Script52();
        break;
      case "6VP04FZ3VbH":
        Script53();
        break;
      case "6RyEy4KOrfr":
        Script54();
        break;
      case "6LCnHG996zy":
        Script55();
        break;
      case "6V96I6BIXME":
        Script56();
        break;
      case "6h7lVXet0vC":
        Script57();
        break;
      case "668ZX9Bx457":
        Script58();
        break;
      case "65LRHRtZqgB":
        Script59();
        break;
      case "5WJsWfIFwjs":
        Script60();
        break;
      case "5VOCH4q4XzV":
        Script61();
        break;
      case "5tK2bKPb9nx":
        Script62();
        break;
      case "6U93W7E9asP":
        Script63();
        break;
      case "65CdZga6IlE":
        Script64();
        break;
      case "5hxzGSVeOj6":
        Script65();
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
  const target = object('5tfQgUMMT6p');
const duration = 500;
const easing = 'ease-out';
const id = '6Z7kbynT45n';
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
