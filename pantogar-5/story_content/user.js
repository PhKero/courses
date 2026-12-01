window.InitUserScripts = function()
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
window.Script12 = function()
{
  var p = GetPlayer();
function f(s){ s = Math.max(0, Math.floor(s)); var m = Math.floor(s/60), x = s%60; return (m<10?'0':'')+m+':'+(x<10?'0':'')+x; }
var last = -1, beat = 0, baseMax = 0, started = Date.now();
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (!b) return;
  var c = +b.value || 0, t = +b.max || 0;
  if (!baseMax) {
    if (t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t; else return;
  }
  if (t !== baseMax) { p.SetVar('LiveDot', '○'); last = -1; return; }   /* a layer's timeline: keep base time */
  var d = c - last, playing = last >= 0 && d > 0 && d < 1500 && c < t;
  last = c;
  beat = (beat + 1) % 4;
  p.SetVar('TimeLabel', f(c/1000) + ' / ' + f(t/1000));
  p.SetVar('LiveDot', playing && beat < 2 ? '●' : '○');
}
if (window.__timeLabelTimer) clearInterval(window.__timeLabelTimer);
p.SetVar('TimeLabel', '00:00 / 00:00');
tick();
window.__timeLabelTimer = setInterval(tick, 250);
}

window.Script13 = function()
{
  var p = GetPlayer(), K = 0, N = 48, KEY = '';
var baseMax = 0, frac = 0, started = Date.now();
function el(){ return document.querySelector('.slide-object[data-acc-text^="Progress Fill"]'); }
function draw(v){
  var e = el(), cut = (100 - v) + '%';
  if (e) { e.style.clipPath = 'inset(' + cut + ' 0 0 0 round 9px)'; e.style.webkitClipPath = e.style.clipPath; return; }
  try { var o = object(KEY); if (!o.__h) { o.__h = o.height; o.__b = o.y + o.height; }
        var h = Math.max(0.01, o.__h * v / 100); o.height = h; o.y = o.__b - h; } catch (err) {}
}
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (b) {
    var c = +b.value || 0, t = +b.max || 0;
    if (!baseMax && t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t;
    if (baseMax && t === baseMax) frac = Math.min(1, c / t);      /* base timeline only, not layers */
  }
  var v = N > 1 ? Math.min(100, Math.floor(100 * (K + frac) / (N - 1) + 1e-9)) : 100;
  var best = Math.max(+p.GetVar('LectureProgress') || 0, v);
  if (best !== +p.GetVar('LectureProgress')) p.SetVar('LectureProgress', best);
  p.SetVar('ProgressLabel', best + '%');
  draw(best);
}
if (window.__progressTimer) clearInterval(window.__progressTimer);
tick();
window.__progressTimer = setInterval(tick, 250);
}

window.Script14 = function()
{
  var p = GetPlayer();
function f(s){ s = Math.max(0, Math.floor(s)); var m = Math.floor(s/60), x = s%60; return (m<10?'0':'')+m+':'+(x<10?'0':'')+x; }
var last = -1, beat = 0, baseMax = 0, started = Date.now();
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (!b) return;
  var c = +b.value || 0, t = +b.max || 0;
  if (!baseMax) {
    if (t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t; else return;
  }
  if (t !== baseMax) { p.SetVar('LiveDot', '○'); last = -1; return; }   /* a layer's timeline: keep base time */
  var d = c - last, playing = last >= 0 && d > 0 && d < 1500 && c < t;
  last = c;
  beat = (beat + 1) % 4;
  p.SetVar('TimeLabel', f(c/1000) + ' / ' + f(t/1000));
  p.SetVar('LiveDot', playing && beat < 2 ? '●' : '○');
}
if (window.__timeLabelTimer) clearInterval(window.__timeLabelTimer);
p.SetVar('TimeLabel', '00:00 / 00:00');
tick();
window.__timeLabelTimer = setInterval(tick, 250);
}

window.Script15 = function()
{
  var p = GetPlayer(), K = 1, N = 48, KEY = '';
var baseMax = 0, frac = 0, started = Date.now();
function el(){ return document.querySelector('.slide-object[data-acc-text^="Progress Fill"]'); }
function draw(v){
  var e = el(), cut = (100 - v) + '%';
  if (e) { e.style.clipPath = 'inset(' + cut + ' 0 0 0 round 9px)'; e.style.webkitClipPath = e.style.clipPath; return; }
  try { var o = object(KEY); if (!o.__h) { o.__h = o.height; o.__b = o.y + o.height; }
        var h = Math.max(0.01, o.__h * v / 100); o.height = h; o.y = o.__b - h; } catch (err) {}
}
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (b) {
    var c = +b.value || 0, t = +b.max || 0;
    if (!baseMax && t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t;
    if (baseMax && t === baseMax) frac = Math.min(1, c / t);      /* base timeline only, not layers */
  }
  var v = N > 1 ? Math.min(100, Math.floor(100 * (K + frac) / (N - 1) + 1e-9)) : 100;
  var best = Math.max(+p.GetVar('LectureProgress') || 0, v);
  if (best !== +p.GetVar('LectureProgress')) p.SetVar('LectureProgress', best);
  p.SetVar('ProgressLabel', best + '%');
  draw(best);
}
if (window.__progressTimer) clearInterval(window.__progressTimer);
tick();
window.__progressTimer = setInterval(tick, 250);
}

window.Script16 = function()
{
  var p = GetPlayer();
function f(s){ s = Math.max(0, Math.floor(s)); var m = Math.floor(s/60), x = s%60; return (m<10?'0':'')+m+':'+(x<10?'0':'')+x; }
var last = -1, beat = 0, baseMax = 0, started = Date.now();
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (!b) return;
  var c = +b.value || 0, t = +b.max || 0;
  if (!baseMax) {
    if (t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t; else return;
  }
  if (t !== baseMax) { p.SetVar('LiveDot', '○'); last = -1; return; }   /* a layer's timeline: keep base time */
  var d = c - last, playing = last >= 0 && d > 0 && d < 1500 && c < t;
  last = c;
  beat = (beat + 1) % 4;
  p.SetVar('TimeLabel', f(c/1000) + ' / ' + f(t/1000));
  p.SetVar('LiveDot', playing && beat < 2 ? '●' : '○');
}
if (window.__timeLabelTimer) clearInterval(window.__timeLabelTimer);
p.SetVar('TimeLabel', '00:00 / 00:00');
tick();
window.__timeLabelTimer = setInterval(tick, 250);
}

window.Script17 = function()
{
  var p = GetPlayer(), K = 2, N = 48, KEY = '';
var baseMax = 0, frac = 0, started = Date.now();
function el(){ return document.querySelector('.slide-object[data-acc-text^="Progress Fill"]'); }
function draw(v){
  var e = el(), cut = (100 - v) + '%';
  if (e) { e.style.clipPath = 'inset(' + cut + ' 0 0 0 round 9px)'; e.style.webkitClipPath = e.style.clipPath; return; }
  try { var o = object(KEY); if (!o.__h) { o.__h = o.height; o.__b = o.y + o.height; }
        var h = Math.max(0.01, o.__h * v / 100); o.height = h; o.y = o.__b - h; } catch (err) {}
}
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (b) {
    var c = +b.value || 0, t = +b.max || 0;
    if (!baseMax && t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t;
    if (baseMax && t === baseMax) frac = Math.min(1, c / t);      /* base timeline only, not layers */
  }
  var v = N > 1 ? Math.min(100, Math.floor(100 * (K + frac) / (N - 1) + 1e-9)) : 100;
  var best = Math.max(+p.GetVar('LectureProgress') || 0, v);
  if (best !== +p.GetVar('LectureProgress')) p.SetVar('LectureProgress', best);
  p.SetVar('ProgressLabel', best + '%');
  draw(best);
}
if (window.__progressTimer) clearInterval(window.__progressTimer);
tick();
window.__progressTimer = setInterval(tick, 250);
}

window.Script18 = function()
{
  var p = GetPlayer();
function f(s){ s = Math.max(0, Math.floor(s)); var m = Math.floor(s/60), x = s%60; return (m<10?'0':'')+m+':'+(x<10?'0':'')+x; }
var last = -1, beat = 0, baseMax = 0, started = Date.now();
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (!b) return;
  var c = +b.value || 0, t = +b.max || 0;
  if (!baseMax) {
    if (t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t; else return;
  }
  if (t !== baseMax) { p.SetVar('LiveDot', '○'); last = -1; return; }   /* a layer's timeline: keep base time */
  var d = c - last, playing = last >= 0 && d > 0 && d < 1500 && c < t;
  last = c;
  beat = (beat + 1) % 4;
  p.SetVar('TimeLabel', f(c/1000) + ' / ' + f(t/1000));
  p.SetVar('LiveDot', playing && beat < 2 ? '●' : '○');
}
if (window.__timeLabelTimer) clearInterval(window.__timeLabelTimer);
p.SetVar('TimeLabel', '00:00 / 00:00');
tick();
window.__timeLabelTimer = setInterval(tick, 250);
}

window.Script19 = function()
{
  var p = GetPlayer(), K = 3, N = 48, KEY = '';
var baseMax = 0, frac = 0, started = Date.now();
function el(){ return document.querySelector('.slide-object[data-acc-text^="Progress Fill"]'); }
function draw(v){
  var e = el(), cut = (100 - v) + '%';
  if (e) { e.style.clipPath = 'inset(' + cut + ' 0 0 0 round 9px)'; e.style.webkitClipPath = e.style.clipPath; return; }
  try { var o = object(KEY); if (!o.__h) { o.__h = o.height; o.__b = o.y + o.height; }
        var h = Math.max(0.01, o.__h * v / 100); o.height = h; o.y = o.__b - h; } catch (err) {}
}
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (b) {
    var c = +b.value || 0, t = +b.max || 0;
    if (!baseMax && t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t;
    if (baseMax && t === baseMax) frac = Math.min(1, c / t);      /* base timeline only, not layers */
  }
  var v = N > 1 ? Math.min(100, Math.floor(100 * (K + frac) / (N - 1) + 1e-9)) : 100;
  var best = Math.max(+p.GetVar('LectureProgress') || 0, v);
  if (best !== +p.GetVar('LectureProgress')) p.SetVar('LectureProgress', best);
  p.SetVar('ProgressLabel', best + '%');
  draw(best);
}
if (window.__progressTimer) clearInterval(window.__progressTimer);
tick();
window.__progressTimer = setInterval(tick, 250);
}

window.Script20 = function()
{
  var p = GetPlayer();
function f(s){ s = Math.max(0, Math.floor(s)); var m = Math.floor(s/60), x = s%60; return (m<10?'0':'')+m+':'+(x<10?'0':'')+x; }
var last = -1, beat = 0, baseMax = 0, started = Date.now();
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (!b) return;
  var c = +b.value || 0, t = +b.max || 0;
  if (!baseMax) {
    if (t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t; else return;
  }
  if (t !== baseMax) { p.SetVar('LiveDot', '○'); last = -1; return; }   /* a layer's timeline: keep base time */
  var d = c - last, playing = last >= 0 && d > 0 && d < 1500 && c < t;
  last = c;
  beat = (beat + 1) % 4;
  p.SetVar('TimeLabel', f(c/1000) + ' / ' + f(t/1000));
  p.SetVar('LiveDot', playing && beat < 2 ? '●' : '○');
}
if (window.__timeLabelTimer) clearInterval(window.__timeLabelTimer);
p.SetVar('TimeLabel', '00:00 / 00:00');
tick();
window.__timeLabelTimer = setInterval(tick, 250);
}

window.Script21 = function()
{
  var p = GetPlayer(), K = 4, N = 48, KEY = '';
var baseMax = 0, frac = 0, started = Date.now();
function el(){ return document.querySelector('.slide-object[data-acc-text^="Progress Fill"]'); }
function draw(v){
  var e = el(), cut = (100 - v) + '%';
  if (e) { e.style.clipPath = 'inset(' + cut + ' 0 0 0 round 9px)'; e.style.webkitClipPath = e.style.clipPath; return; }
  try { var o = object(KEY); if (!o.__h) { o.__h = o.height; o.__b = o.y + o.height; }
        var h = Math.max(0.01, o.__h * v / 100); o.height = h; o.y = o.__b - h; } catch (err) {}
}
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (b) {
    var c = +b.value || 0, t = +b.max || 0;
    if (!baseMax && t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t;
    if (baseMax && t === baseMax) frac = Math.min(1, c / t);      /* base timeline only, not layers */
  }
  var v = N > 1 ? Math.min(100, Math.floor(100 * (K + frac) / (N - 1) + 1e-9)) : 100;
  var best = Math.max(+p.GetVar('LectureProgress') || 0, v);
  if (best !== +p.GetVar('LectureProgress')) p.SetVar('LectureProgress', best);
  p.SetVar('ProgressLabel', best + '%');
  draw(best);
}
if (window.__progressTimer) clearInterval(window.__progressTimer);
tick();
window.__progressTimer = setInterval(tick, 250);
}

window.Script22 = function()
{
  var p = GetPlayer();
function f(s){ s = Math.max(0, Math.floor(s)); var m = Math.floor(s/60), x = s%60; return (m<10?'0':'')+m+':'+(x<10?'0':'')+x; }
var last = -1, beat = 0, baseMax = 0, started = Date.now();
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (!b) return;
  var c = +b.value || 0, t = +b.max || 0;
  if (!baseMax) {
    if (t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t; else return;
  }
  if (t !== baseMax) { p.SetVar('LiveDot', '○'); last = -1; return; }   /* a layer's timeline: keep base time */
  var d = c - last, playing = last >= 0 && d > 0 && d < 1500 && c < t;
  last = c;
  beat = (beat + 1) % 4;
  p.SetVar('TimeLabel', f(c/1000) + ' / ' + f(t/1000));
  p.SetVar('LiveDot', playing && beat < 2 ? '●' : '○');
}
if (window.__timeLabelTimer) clearInterval(window.__timeLabelTimer);
p.SetVar('TimeLabel', '00:00 / 00:00');
tick();
window.__timeLabelTimer = setInterval(tick, 250);
}

window.Script23 = function()
{
  var p = GetPlayer(), K = 5, N = 48, KEY = '';
var baseMax = 0, frac = 0, started = Date.now();
function el(){ return document.querySelector('.slide-object[data-acc-text^="Progress Fill"]'); }
function draw(v){
  var e = el(), cut = (100 - v) + '%';
  if (e) { e.style.clipPath = 'inset(' + cut + ' 0 0 0 round 9px)'; e.style.webkitClipPath = e.style.clipPath; return; }
  try { var o = object(KEY); if (!o.__h) { o.__h = o.height; o.__b = o.y + o.height; }
        var h = Math.max(0.01, o.__h * v / 100); o.height = h; o.y = o.__b - h; } catch (err) {}
}
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (b) {
    var c = +b.value || 0, t = +b.max || 0;
    if (!baseMax && t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t;
    if (baseMax && t === baseMax) frac = Math.min(1, c / t);      /* base timeline only, not layers */
  }
  var v = N > 1 ? Math.min(100, Math.floor(100 * (K + frac) / (N - 1) + 1e-9)) : 100;
  var best = Math.max(+p.GetVar('LectureProgress') || 0, v);
  if (best !== +p.GetVar('LectureProgress')) p.SetVar('LectureProgress', best);
  p.SetVar('ProgressLabel', best + '%');
  draw(best);
}
if (window.__progressTimer) clearInterval(window.__progressTimer);
tick();
window.__progressTimer = setInterval(tick, 250);
}

window.Script24 = function()
{
  var p = GetPlayer();
function f(s){ s = Math.max(0, Math.floor(s)); var m = Math.floor(s/60), x = s%60; return (m<10?'0':'')+m+':'+(x<10?'0':'')+x; }
var last = -1, beat = 0, baseMax = 0, started = Date.now();
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (!b) return;
  var c = +b.value || 0, t = +b.max || 0;
  if (!baseMax) {
    if (t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t; else return;
  }
  if (t !== baseMax) { p.SetVar('LiveDot', '○'); last = -1; return; }   /* a layer's timeline: keep base time */
  var d = c - last, playing = last >= 0 && d > 0 && d < 1500 && c < t;
  last = c;
  beat = (beat + 1) % 4;
  p.SetVar('TimeLabel', f(c/1000) + ' / ' + f(t/1000));
  p.SetVar('LiveDot', playing && beat < 2 ? '●' : '○');
}
if (window.__timeLabelTimer) clearInterval(window.__timeLabelTimer);
p.SetVar('TimeLabel', '00:00 / 00:00');
tick();
window.__timeLabelTimer = setInterval(tick, 250);
}

window.Script25 = function()
{
  var p = GetPlayer(), K = 6, N = 48, KEY = '';
var baseMax = 0, frac = 0, started = Date.now();
function el(){ return document.querySelector('.slide-object[data-acc-text^="Progress Fill"]'); }
function draw(v){
  var e = el(), cut = (100 - v) + '%';
  if (e) { e.style.clipPath = 'inset(' + cut + ' 0 0 0 round 9px)'; e.style.webkitClipPath = e.style.clipPath; return; }
  try { var o = object(KEY); if (!o.__h) { o.__h = o.height; o.__b = o.y + o.height; }
        var h = Math.max(0.01, o.__h * v / 100); o.height = h; o.y = o.__b - h; } catch (err) {}
}
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (b) {
    var c = +b.value || 0, t = +b.max || 0;
    if (!baseMax && t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t;
    if (baseMax && t === baseMax) frac = Math.min(1, c / t);      /* base timeline only, not layers */
  }
  var v = N > 1 ? Math.min(100, Math.floor(100 * (K + frac) / (N - 1) + 1e-9)) : 100;
  var best = Math.max(+p.GetVar('LectureProgress') || 0, v);
  if (best !== +p.GetVar('LectureProgress')) p.SetVar('LectureProgress', best);
  p.SetVar('ProgressLabel', best + '%');
  draw(best);
}
if (window.__progressTimer) clearInterval(window.__progressTimer);
tick();
window.__progressTimer = setInterval(tick, 250);
}

window.Script26 = function()
{
  var p = GetPlayer();
function f(s){ s = Math.max(0, Math.floor(s)); var m = Math.floor(s/60), x = s%60; return (m<10?'0':'')+m+':'+(x<10?'0':'')+x; }
var last = -1, beat = 0, baseMax = 0, started = Date.now();
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (!b) return;
  var c = +b.value || 0, t = +b.max || 0;
  if (!baseMax) {
    if (t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t; else return;
  }
  if (t !== baseMax) { p.SetVar('LiveDot', '○'); last = -1; return; }   /* a layer's timeline: keep base time */
  var d = c - last, playing = last >= 0 && d > 0 && d < 1500 && c < t;
  last = c;
  beat = (beat + 1) % 4;
  p.SetVar('TimeLabel', f(c/1000) + ' / ' + f(t/1000));
  p.SetVar('LiveDot', playing && beat < 2 ? '●' : '○');
}
if (window.__timeLabelTimer) clearInterval(window.__timeLabelTimer);
p.SetVar('TimeLabel', '00:00 / 00:00');
tick();
window.__timeLabelTimer = setInterval(tick, 250);
}

window.Script27 = function()
{
  var p = GetPlayer(), K = 7, N = 48, KEY = '';
var baseMax = 0, frac = 0, started = Date.now();
function el(){ return document.querySelector('.slide-object[data-acc-text^="Progress Fill"]'); }
function draw(v){
  var e = el(), cut = (100 - v) + '%';
  if (e) { e.style.clipPath = 'inset(' + cut + ' 0 0 0 round 9px)'; e.style.webkitClipPath = e.style.clipPath; return; }
  try { var o = object(KEY); if (!o.__h) { o.__h = o.height; o.__b = o.y + o.height; }
        var h = Math.max(0.01, o.__h * v / 100); o.height = h; o.y = o.__b - h; } catch (err) {}
}
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (b) {
    var c = +b.value || 0, t = +b.max || 0;
    if (!baseMax && t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t;
    if (baseMax && t === baseMax) frac = Math.min(1, c / t);      /* base timeline only, not layers */
  }
  var v = N > 1 ? Math.min(100, Math.floor(100 * (K + frac) / (N - 1) + 1e-9)) : 100;
  var best = Math.max(+p.GetVar('LectureProgress') || 0, v);
  if (best !== +p.GetVar('LectureProgress')) p.SetVar('LectureProgress', best);
  p.SetVar('ProgressLabel', best + '%');
  draw(best);
}
if (window.__progressTimer) clearInterval(window.__progressTimer);
tick();
window.__progressTimer = setInterval(tick, 250);
}

window.Script28 = function()
{
  var p = GetPlayer();
function f(s){ s = Math.max(0, Math.floor(s)); var m = Math.floor(s/60), x = s%60; return (m<10?'0':'')+m+':'+(x<10?'0':'')+x; }
var last = -1, beat = 0, baseMax = 0, started = Date.now();
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (!b) return;
  var c = +b.value || 0, t = +b.max || 0;
  if (!baseMax) {
    if (t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t; else return;
  }
  if (t !== baseMax) { p.SetVar('LiveDot', '○'); last = -1; return; }   /* a layer's timeline: keep base time */
  var d = c - last, playing = last >= 0 && d > 0 && d < 1500 && c < t;
  last = c;
  beat = (beat + 1) % 4;
  p.SetVar('TimeLabel', f(c/1000) + ' / ' + f(t/1000));
  p.SetVar('LiveDot', playing && beat < 2 ? '●' : '○');
}
if (window.__timeLabelTimer) clearInterval(window.__timeLabelTimer);
p.SetVar('TimeLabel', '00:00 / 00:00');
tick();
window.__timeLabelTimer = setInterval(tick, 250);
}

window.Script29 = function()
{
  var p = GetPlayer(), K = 8, N = 48, KEY = '';
var baseMax = 0, frac = 0, started = Date.now();
function el(){ return document.querySelector('.slide-object[data-acc-text^="Progress Fill"]'); }
function draw(v){
  var e = el(), cut = (100 - v) + '%';
  if (e) { e.style.clipPath = 'inset(' + cut + ' 0 0 0 round 9px)'; e.style.webkitClipPath = e.style.clipPath; return; }
  try { var o = object(KEY); if (!o.__h) { o.__h = o.height; o.__b = o.y + o.height; }
        var h = Math.max(0.01, o.__h * v / 100); o.height = h; o.y = o.__b - h; } catch (err) {}
}
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (b) {
    var c = +b.value || 0, t = +b.max || 0;
    if (!baseMax && t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t;
    if (baseMax && t === baseMax) frac = Math.min(1, c / t);      /* base timeline only, not layers */
  }
  var v = N > 1 ? Math.min(100, Math.floor(100 * (K + frac) / (N - 1) + 1e-9)) : 100;
  var best = Math.max(+p.GetVar('LectureProgress') || 0, v);
  if (best !== +p.GetVar('LectureProgress')) p.SetVar('LectureProgress', best);
  p.SetVar('ProgressLabel', best + '%');
  draw(best);
}
if (window.__progressTimer) clearInterval(window.__progressTimer);
tick();
window.__progressTimer = setInterval(tick, 250);
}

window.Script30 = function()
{
  var p = GetPlayer();
function f(s){ s = Math.max(0, Math.floor(s)); var m = Math.floor(s/60), x = s%60; return (m<10?'0':'')+m+':'+(x<10?'0':'')+x; }
var last = -1, beat = 0, baseMax = 0, started = Date.now();
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (!b) return;
  var c = +b.value || 0, t = +b.max || 0;
  if (!baseMax) {
    if (t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t; else return;
  }
  if (t !== baseMax) { p.SetVar('LiveDot', '○'); last = -1; return; }   /* a layer's timeline: keep base time */
  var d = c - last, playing = last >= 0 && d > 0 && d < 1500 && c < t;
  last = c;
  beat = (beat + 1) % 4;
  p.SetVar('TimeLabel', f(c/1000) + ' / ' + f(t/1000));
  p.SetVar('LiveDot', playing && beat < 2 ? '●' : '○');
}
if (window.__timeLabelTimer) clearInterval(window.__timeLabelTimer);
p.SetVar('TimeLabel', '00:00 / 00:00');
tick();
window.__timeLabelTimer = setInterval(tick, 250);
}

window.Script31 = function()
{
  var p = GetPlayer(), K = 9, N = 48, KEY = '';
var baseMax = 0, frac = 0, started = Date.now();
function el(){ return document.querySelector('.slide-object[data-acc-text^="Progress Fill"]'); }
function draw(v){
  var e = el(), cut = (100 - v) + '%';
  if (e) { e.style.clipPath = 'inset(' + cut + ' 0 0 0 round 9px)'; e.style.webkitClipPath = e.style.clipPath; return; }
  try { var o = object(KEY); if (!o.__h) { o.__h = o.height; o.__b = o.y + o.height; }
        var h = Math.max(0.01, o.__h * v / 100); o.height = h; o.y = o.__b - h; } catch (err) {}
}
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (b) {
    var c = +b.value || 0, t = +b.max || 0;
    if (!baseMax && t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t;
    if (baseMax && t === baseMax) frac = Math.min(1, c / t);      /* base timeline only, not layers */
  }
  var v = N > 1 ? Math.min(100, Math.floor(100 * (K + frac) / (N - 1) + 1e-9)) : 100;
  var best = Math.max(+p.GetVar('LectureProgress') || 0, v);
  if (best !== +p.GetVar('LectureProgress')) p.SetVar('LectureProgress', best);
  p.SetVar('ProgressLabel', best + '%');
  draw(best);
}
if (window.__progressTimer) clearInterval(window.__progressTimer);
tick();
window.__progressTimer = setInterval(tick, 250);
}

window.Script32 = function()
{
  var p = GetPlayer();
function f(s){ s = Math.max(0, Math.floor(s)); var m = Math.floor(s/60), x = s%60; return (m<10?'0':'')+m+':'+(x<10?'0':'')+x; }
var last = -1, beat = 0, baseMax = 0, started = Date.now();
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (!b) return;
  var c = +b.value || 0, t = +b.max || 0;
  if (!baseMax) {
    if (t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t; else return;
  }
  if (t !== baseMax) { p.SetVar('LiveDot', '○'); last = -1; return; }   /* a layer's timeline: keep base time */
  var d = c - last, playing = last >= 0 && d > 0 && d < 1500 && c < t;
  last = c;
  beat = (beat + 1) % 4;
  p.SetVar('TimeLabel', f(c/1000) + ' / ' + f(t/1000));
  p.SetVar('LiveDot', playing && beat < 2 ? '●' : '○');
}
if (window.__timeLabelTimer) clearInterval(window.__timeLabelTimer);
p.SetVar('TimeLabel', '00:00 / 00:00');
tick();
window.__timeLabelTimer = setInterval(tick, 250);
}

window.Script33 = function()
{
  var p = GetPlayer(), K = 10, N = 48, KEY = '';
var baseMax = 0, frac = 0, started = Date.now();
function el(){ return document.querySelector('.slide-object[data-acc-text^="Progress Fill"]'); }
function draw(v){
  var e = el(), cut = (100 - v) + '%';
  if (e) { e.style.clipPath = 'inset(' + cut + ' 0 0 0 round 9px)'; e.style.webkitClipPath = e.style.clipPath; return; }
  try { var o = object(KEY); if (!o.__h) { o.__h = o.height; o.__b = o.y + o.height; }
        var h = Math.max(0.01, o.__h * v / 100); o.height = h; o.y = o.__b - h; } catch (err) {}
}
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (b) {
    var c = +b.value || 0, t = +b.max || 0;
    if (!baseMax && t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t;
    if (baseMax && t === baseMax) frac = Math.min(1, c / t);      /* base timeline only, not layers */
  }
  var v = N > 1 ? Math.min(100, Math.floor(100 * (K + frac) / (N - 1) + 1e-9)) : 100;
  var best = Math.max(+p.GetVar('LectureProgress') || 0, v);
  if (best !== +p.GetVar('LectureProgress')) p.SetVar('LectureProgress', best);
  p.SetVar('ProgressLabel', best + '%');
  draw(best);
}
if (window.__progressTimer) clearInterval(window.__progressTimer);
tick();
window.__progressTimer = setInterval(tick, 250);
}

window.Script34 = function()
{
  var p = GetPlayer();
function f(s){ s = Math.max(0, Math.floor(s)); var m = Math.floor(s/60), x = s%60; return (m<10?'0':'')+m+':'+(x<10?'0':'')+x; }
var last = -1, beat = 0, baseMax = 0, started = Date.now();
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (!b) return;
  var c = +b.value || 0, t = +b.max || 0;
  if (!baseMax) {
    if (t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t; else return;
  }
  if (t !== baseMax) { p.SetVar('LiveDot', '○'); last = -1; return; }   /* a layer's timeline: keep base time */
  var d = c - last, playing = last >= 0 && d > 0 && d < 1500 && c < t;
  last = c;
  beat = (beat + 1) % 4;
  p.SetVar('TimeLabel', f(c/1000) + ' / ' + f(t/1000));
  p.SetVar('LiveDot', playing && beat < 2 ? '●' : '○');
}
if (window.__timeLabelTimer) clearInterval(window.__timeLabelTimer);
p.SetVar('TimeLabel', '00:00 / 00:00');
tick();
window.__timeLabelTimer = setInterval(tick, 250);
}

window.Script35 = function()
{
  var p = GetPlayer(), K = 11, N = 48, KEY = '';
var baseMax = 0, frac = 0, started = Date.now();
function el(){ return document.querySelector('.slide-object[data-acc-text^="Progress Fill"]'); }
function draw(v){
  var e = el(), cut = (100 - v) + '%';
  if (e) { e.style.clipPath = 'inset(' + cut + ' 0 0 0 round 9px)'; e.style.webkitClipPath = e.style.clipPath; return; }
  try { var o = object(KEY); if (!o.__h) { o.__h = o.height; o.__b = o.y + o.height; }
        var h = Math.max(0.01, o.__h * v / 100); o.height = h; o.y = o.__b - h; } catch (err) {}
}
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (b) {
    var c = +b.value || 0, t = +b.max || 0;
    if (!baseMax && t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t;
    if (baseMax && t === baseMax) frac = Math.min(1, c / t);      /* base timeline only, not layers */
  }
  var v = N > 1 ? Math.min(100, Math.floor(100 * (K + frac) / (N - 1) + 1e-9)) : 100;
  var best = Math.max(+p.GetVar('LectureProgress') || 0, v);
  if (best !== +p.GetVar('LectureProgress')) p.SetVar('LectureProgress', best);
  p.SetVar('ProgressLabel', best + '%');
  draw(best);
}
if (window.__progressTimer) clearInterval(window.__progressTimer);
tick();
window.__progressTimer = setInterval(tick, 250);
}

window.Script36 = function()
{
  var p = GetPlayer();
function f(s){ s = Math.max(0, Math.floor(s)); var m = Math.floor(s/60), x = s%60; return (m<10?'0':'')+m+':'+(x<10?'0':'')+x; }
var last = -1, beat = 0, baseMax = 0, started = Date.now();
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (!b) return;
  var c = +b.value || 0, t = +b.max || 0;
  if (!baseMax) {
    if (t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t; else return;
  }
  if (t !== baseMax) { p.SetVar('LiveDot', '○'); last = -1; return; }   /* a layer's timeline: keep base time */
  var d = c - last, playing = last >= 0 && d > 0 && d < 1500 && c < t;
  last = c;
  beat = (beat + 1) % 4;
  p.SetVar('TimeLabel', f(c/1000) + ' / ' + f(t/1000));
  p.SetVar('LiveDot', playing && beat < 2 ? '●' : '○');
}
if (window.__timeLabelTimer) clearInterval(window.__timeLabelTimer);
p.SetVar('TimeLabel', '00:00 / 00:00');
tick();
window.__timeLabelTimer = setInterval(tick, 250);
}

window.Script37 = function()
{
  var p = GetPlayer(), K = 12, N = 48, KEY = '';
var baseMax = 0, frac = 0, started = Date.now();
function el(){ return document.querySelector('.slide-object[data-acc-text^="Progress Fill"]'); }
function draw(v){
  var e = el(), cut = (100 - v) + '%';
  if (e) { e.style.clipPath = 'inset(' + cut + ' 0 0 0 round 9px)'; e.style.webkitClipPath = e.style.clipPath; return; }
  try { var o = object(KEY); if (!o.__h) { o.__h = o.height; o.__b = o.y + o.height; }
        var h = Math.max(0.01, o.__h * v / 100); o.height = h; o.y = o.__b - h; } catch (err) {}
}
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (b) {
    var c = +b.value || 0, t = +b.max || 0;
    if (!baseMax && t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t;
    if (baseMax && t === baseMax) frac = Math.min(1, c / t);      /* base timeline only, not layers */
  }
  var v = N > 1 ? Math.min(100, Math.floor(100 * (K + frac) / (N - 1) + 1e-9)) : 100;
  var best = Math.max(+p.GetVar('LectureProgress') || 0, v);
  if (best !== +p.GetVar('LectureProgress')) p.SetVar('LectureProgress', best);
  p.SetVar('ProgressLabel', best + '%');
  draw(best);
}
if (window.__progressTimer) clearInterval(window.__progressTimer);
tick();
window.__progressTimer = setInterval(tick, 250);
}

window.Script38 = function()
{
  var p = GetPlayer();
function f(s){ s = Math.max(0, Math.floor(s)); var m = Math.floor(s/60), x = s%60; return (m<10?'0':'')+m+':'+(x<10?'0':'')+x; }
var last = -1, beat = 0, baseMax = 0, started = Date.now();
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (!b) return;
  var c = +b.value || 0, t = +b.max || 0;
  if (!baseMax) {
    if (t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t; else return;
  }
  if (t !== baseMax) { p.SetVar('LiveDot', '○'); last = -1; return; }   /* a layer's timeline: keep base time */
  var d = c - last, playing = last >= 0 && d > 0 && d < 1500 && c < t;
  last = c;
  beat = (beat + 1) % 4;
  p.SetVar('TimeLabel', f(c/1000) + ' / ' + f(t/1000));
  p.SetVar('LiveDot', playing && beat < 2 ? '●' : '○');
}
if (window.__timeLabelTimer) clearInterval(window.__timeLabelTimer);
p.SetVar('TimeLabel', '00:00 / 00:00');
tick();
window.__timeLabelTimer = setInterval(tick, 250);
}

window.Script39 = function()
{
  var p = GetPlayer(), K = 13, N = 48, KEY = '';
var baseMax = 0, frac = 0, started = Date.now();
function el(){ return document.querySelector('.slide-object[data-acc-text^="Progress Fill"]'); }
function draw(v){
  var e = el(), cut = (100 - v) + '%';
  if (e) { e.style.clipPath = 'inset(' + cut + ' 0 0 0 round 9px)'; e.style.webkitClipPath = e.style.clipPath; return; }
  try { var o = object(KEY); if (!o.__h) { o.__h = o.height; o.__b = o.y + o.height; }
        var h = Math.max(0.01, o.__h * v / 100); o.height = h; o.y = o.__b - h; } catch (err) {}
}
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (b) {
    var c = +b.value || 0, t = +b.max || 0;
    if (!baseMax && t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t;
    if (baseMax && t === baseMax) frac = Math.min(1, c / t);      /* base timeline only, not layers */
  }
  var v = N > 1 ? Math.min(100, Math.floor(100 * (K + frac) / (N - 1) + 1e-9)) : 100;
  var best = Math.max(+p.GetVar('LectureProgress') || 0, v);
  if (best !== +p.GetVar('LectureProgress')) p.SetVar('LectureProgress', best);
  p.SetVar('ProgressLabel', best + '%');
  draw(best);
}
if (window.__progressTimer) clearInterval(window.__progressTimer);
tick();
window.__progressTimer = setInterval(tick, 250);
}

window.Script40 = function()
{
  var p = GetPlayer();
function f(s){ s = Math.max(0, Math.floor(s)); var m = Math.floor(s/60), x = s%60; return (m<10?'0':'')+m+':'+(x<10?'0':'')+x; }
var last = -1, beat = 0, baseMax = 0, started = Date.now();
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (!b) return;
  var c = +b.value || 0, t = +b.max || 0;
  if (!baseMax) {
    if (t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t; else return;
  }
  if (t !== baseMax) { p.SetVar('LiveDot', '○'); last = -1; return; }   /* a layer's timeline: keep base time */
  var d = c - last, playing = last >= 0 && d > 0 && d < 1500 && c < t;
  last = c;
  beat = (beat + 1) % 4;
  p.SetVar('TimeLabel', f(c/1000) + ' / ' + f(t/1000));
  p.SetVar('LiveDot', playing && beat < 2 ? '●' : '○');
}
if (window.__timeLabelTimer) clearInterval(window.__timeLabelTimer);
p.SetVar('TimeLabel', '00:00 / 00:00');
tick();
window.__timeLabelTimer = setInterval(tick, 250);
}

window.Script41 = function()
{
  var p = GetPlayer(), K = 14, N = 48, KEY = '';
var baseMax = 0, frac = 0, started = Date.now();
function el(){ return document.querySelector('.slide-object[data-acc-text^="Progress Fill"]'); }
function draw(v){
  var e = el(), cut = (100 - v) + '%';
  if (e) { e.style.clipPath = 'inset(' + cut + ' 0 0 0 round 9px)'; e.style.webkitClipPath = e.style.clipPath; return; }
  try { var o = object(KEY); if (!o.__h) { o.__h = o.height; o.__b = o.y + o.height; }
        var h = Math.max(0.01, o.__h * v / 100); o.height = h; o.y = o.__b - h; } catch (err) {}
}
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (b) {
    var c = +b.value || 0, t = +b.max || 0;
    if (!baseMax && t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t;
    if (baseMax && t === baseMax) frac = Math.min(1, c / t);      /* base timeline only, not layers */
  }
  var v = N > 1 ? Math.min(100, Math.floor(100 * (K + frac) / (N - 1) + 1e-9)) : 100;
  var best = Math.max(+p.GetVar('LectureProgress') || 0, v);
  if (best !== +p.GetVar('LectureProgress')) p.SetVar('LectureProgress', best);
  p.SetVar('ProgressLabel', best + '%');
  draw(best);
}
if (window.__progressTimer) clearInterval(window.__progressTimer);
tick();
window.__progressTimer = setInterval(tick, 250);
}

window.Script42 = function()
{
  var p = GetPlayer();
function f(s){ s = Math.max(0, Math.floor(s)); var m = Math.floor(s/60), x = s%60; return (m<10?'0':'')+m+':'+(x<10?'0':'')+x; }
var last = -1, beat = 0, baseMax = 0, started = Date.now();
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (!b) return;
  var c = +b.value || 0, t = +b.max || 0;
  if (!baseMax) {
    if (t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t; else return;
  }
  if (t !== baseMax) { p.SetVar('LiveDot', '○'); last = -1; return; }   /* a layer's timeline: keep base time */
  var d = c - last, playing = last >= 0 && d > 0 && d < 1500 && c < t;
  last = c;
  beat = (beat + 1) % 4;
  p.SetVar('TimeLabel', f(c/1000) + ' / ' + f(t/1000));
  p.SetVar('LiveDot', playing && beat < 2 ? '●' : '○');
}
if (window.__timeLabelTimer) clearInterval(window.__timeLabelTimer);
p.SetVar('TimeLabel', '00:00 / 00:00');
tick();
window.__timeLabelTimer = setInterval(tick, 250);
}

window.Script43 = function()
{
  var p = GetPlayer(), K = 15, N = 48, KEY = '';
var baseMax = 0, frac = 0, started = Date.now();
function el(){ return document.querySelector('.slide-object[data-acc-text^="Progress Fill"]'); }
function draw(v){
  var e = el(), cut = (100 - v) + '%';
  if (e) { e.style.clipPath = 'inset(' + cut + ' 0 0 0 round 9px)'; e.style.webkitClipPath = e.style.clipPath; return; }
  try { var o = object(KEY); if (!o.__h) { o.__h = o.height; o.__b = o.y + o.height; }
        var h = Math.max(0.01, o.__h * v / 100); o.height = h; o.y = o.__b - h; } catch (err) {}
}
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (b) {
    var c = +b.value || 0, t = +b.max || 0;
    if (!baseMax && t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t;
    if (baseMax && t === baseMax) frac = Math.min(1, c / t);      /* base timeline only, not layers */
  }
  var v = N > 1 ? Math.min(100, Math.floor(100 * (K + frac) / (N - 1) + 1e-9)) : 100;
  var best = Math.max(+p.GetVar('LectureProgress') || 0, v);
  if (best !== +p.GetVar('LectureProgress')) p.SetVar('LectureProgress', best);
  p.SetVar('ProgressLabel', best + '%');
  draw(best);
}
if (window.__progressTimer) clearInterval(window.__progressTimer);
tick();
window.__progressTimer = setInterval(tick, 250);
}

window.Script44 = function()
{
  var p = GetPlayer();
function f(s){ s = Math.max(0, Math.floor(s)); var m = Math.floor(s/60), x = s%60; return (m<10?'0':'')+m+':'+(x<10?'0':'')+x; }
var last = -1, beat = 0, baseMax = 0, started = Date.now();
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (!b) return;
  var c = +b.value || 0, t = +b.max || 0;
  if (!baseMax) {
    if (t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t; else return;
  }
  if (t !== baseMax) { p.SetVar('LiveDot', '○'); last = -1; return; }   /* a layer's timeline: keep base time */
  var d = c - last, playing = last >= 0 && d > 0 && d < 1500 && c < t;
  last = c;
  beat = (beat + 1) % 4;
  p.SetVar('TimeLabel', f(c/1000) + ' / ' + f(t/1000));
  p.SetVar('LiveDot', playing && beat < 2 ? '●' : '○');
}
if (window.__timeLabelTimer) clearInterval(window.__timeLabelTimer);
p.SetVar('TimeLabel', '00:00 / 00:00');
tick();
window.__timeLabelTimer = setInterval(tick, 250);
}

window.Script45 = function()
{
  var p = GetPlayer(), K = 16, N = 48, KEY = '';
var baseMax = 0, frac = 0, started = Date.now();
function el(){ return document.querySelector('.slide-object[data-acc-text^="Progress Fill"]'); }
function draw(v){
  var e = el(), cut = (100 - v) + '%';
  if (e) { e.style.clipPath = 'inset(' + cut + ' 0 0 0 round 9px)'; e.style.webkitClipPath = e.style.clipPath; return; }
  try { var o = object(KEY); if (!o.__h) { o.__h = o.height; o.__b = o.y + o.height; }
        var h = Math.max(0.01, o.__h * v / 100); o.height = h; o.y = o.__b - h; } catch (err) {}
}
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (b) {
    var c = +b.value || 0, t = +b.max || 0;
    if (!baseMax && t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t;
    if (baseMax && t === baseMax) frac = Math.min(1, c / t);      /* base timeline only, not layers */
  }
  var v = N > 1 ? Math.min(100, Math.floor(100 * (K + frac) / (N - 1) + 1e-9)) : 100;
  var best = Math.max(+p.GetVar('LectureProgress') || 0, v);
  if (best !== +p.GetVar('LectureProgress')) p.SetVar('LectureProgress', best);
  p.SetVar('ProgressLabel', best + '%');
  draw(best);
}
if (window.__progressTimer) clearInterval(window.__progressTimer);
tick();
window.__progressTimer = setInterval(tick, 250);
}

window.Script46 = function()
{
  var p = GetPlayer();
function f(s){ s = Math.max(0, Math.floor(s)); var m = Math.floor(s/60), x = s%60; return (m<10?'0':'')+m+':'+(x<10?'0':'')+x; }
var last = -1, beat = 0, baseMax = 0, started = Date.now();
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (!b) return;
  var c = +b.value || 0, t = +b.max || 0;
  if (!baseMax) {
    if (t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t; else return;
  }
  if (t !== baseMax) { p.SetVar('LiveDot', '○'); last = -1; return; }   /* a layer's timeline: keep base time */
  var d = c - last, playing = last >= 0 && d > 0 && d < 1500 && c < t;
  last = c;
  beat = (beat + 1) % 4;
  p.SetVar('TimeLabel', f(c/1000) + ' / ' + f(t/1000));
  p.SetVar('LiveDot', playing && beat < 2 ? '●' : '○');
}
if (window.__timeLabelTimer) clearInterval(window.__timeLabelTimer);
p.SetVar('TimeLabel', '00:00 / 00:00');
tick();
window.__timeLabelTimer = setInterval(tick, 250);
}

window.Script47 = function()
{
  var p = GetPlayer(), K = 17, N = 48, KEY = '';
var baseMax = 0, frac = 0, started = Date.now();
function el(){ return document.querySelector('.slide-object[data-acc-text^="Progress Fill"]'); }
function draw(v){
  var e = el(), cut = (100 - v) + '%';
  if (e) { e.style.clipPath = 'inset(' + cut + ' 0 0 0 round 9px)'; e.style.webkitClipPath = e.style.clipPath; return; }
  try { var o = object(KEY); if (!o.__h) { o.__h = o.height; o.__b = o.y + o.height; }
        var h = Math.max(0.01, o.__h * v / 100); o.height = h; o.y = o.__b - h; } catch (err) {}
}
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (b) {
    var c = +b.value || 0, t = +b.max || 0;
    if (!baseMax && t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t;
    if (baseMax && t === baseMax) frac = Math.min(1, c / t);      /* base timeline only, not layers */
  }
  var v = N > 1 ? Math.min(100, Math.floor(100 * (K + frac) / (N - 1) + 1e-9)) : 100;
  var best = Math.max(+p.GetVar('LectureProgress') || 0, v);
  if (best !== +p.GetVar('LectureProgress')) p.SetVar('LectureProgress', best);
  p.SetVar('ProgressLabel', best + '%');
  draw(best);
}
if (window.__progressTimer) clearInterval(window.__progressTimer);
tick();
window.__progressTimer = setInterval(tick, 250);
}

window.Script48 = function()
{
  var p = GetPlayer();
function f(s){ s = Math.max(0, Math.floor(s)); var m = Math.floor(s/60), x = s%60; return (m<10?'0':'')+m+':'+(x<10?'0':'')+x; }
var last = -1, beat = 0, baseMax = 0, started = Date.now();
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (!b) return;
  var c = +b.value || 0, t = +b.max || 0;
  if (!baseMax) {
    if (t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t; else return;
  }
  if (t !== baseMax) { p.SetVar('LiveDot', '○'); last = -1; return; }   /* a layer's timeline: keep base time */
  var d = c - last, playing = last >= 0 && d > 0 && d < 1500 && c < t;
  last = c;
  beat = (beat + 1) % 4;
  p.SetVar('TimeLabel', f(c/1000) + ' / ' + f(t/1000));
  p.SetVar('LiveDot', playing && beat < 2 ? '●' : '○');
}
if (window.__timeLabelTimer) clearInterval(window.__timeLabelTimer);
p.SetVar('TimeLabel', '00:00 / 00:00');
tick();
window.__timeLabelTimer = setInterval(tick, 250);
}

window.Script49 = function()
{
  var p = GetPlayer(), K = 18, N = 48, KEY = '';
var baseMax = 0, frac = 0, started = Date.now();
function el(){ return document.querySelector('.slide-object[data-acc-text^="Progress Fill"]'); }
function draw(v){
  var e = el(), cut = (100 - v) + '%';
  if (e) { e.style.clipPath = 'inset(' + cut + ' 0 0 0 round 9px)'; e.style.webkitClipPath = e.style.clipPath; return; }
  try { var o = object(KEY); if (!o.__h) { o.__h = o.height; o.__b = o.y + o.height; }
        var h = Math.max(0.01, o.__h * v / 100); o.height = h; o.y = o.__b - h; } catch (err) {}
}
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (b) {
    var c = +b.value || 0, t = +b.max || 0;
    if (!baseMax && t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t;
    if (baseMax && t === baseMax) frac = Math.min(1, c / t);      /* base timeline only, not layers */
  }
  var v = N > 1 ? Math.min(100, Math.floor(100 * (K + frac) / (N - 1) + 1e-9)) : 100;
  var best = Math.max(+p.GetVar('LectureProgress') || 0, v);
  if (best !== +p.GetVar('LectureProgress')) p.SetVar('LectureProgress', best);
  p.SetVar('ProgressLabel', best + '%');
  draw(best);
}
if (window.__progressTimer) clearInterval(window.__progressTimer);
tick();
window.__progressTimer = setInterval(tick, 250);
}

window.Script50 = function()
{
  var p = GetPlayer();
function f(s){ s = Math.max(0, Math.floor(s)); var m = Math.floor(s/60), x = s%60; return (m<10?'0':'')+m+':'+(x<10?'0':'')+x; }
var last = -1, beat = 0, baseMax = 0, started = Date.now();
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (!b) return;
  var c = +b.value || 0, t = +b.max || 0;
  if (!baseMax) {
    if (t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t; else return;
  }
  if (t !== baseMax) { p.SetVar('LiveDot', '○'); last = -1; return; }   /* a layer's timeline: keep base time */
  var d = c - last, playing = last >= 0 && d > 0 && d < 1500 && c < t;
  last = c;
  beat = (beat + 1) % 4;
  p.SetVar('TimeLabel', f(c/1000) + ' / ' + f(t/1000));
  p.SetVar('LiveDot', playing && beat < 2 ? '●' : '○');
}
if (window.__timeLabelTimer) clearInterval(window.__timeLabelTimer);
p.SetVar('TimeLabel', '00:00 / 00:00');
tick();
window.__timeLabelTimer = setInterval(tick, 250);
}

window.Script51 = function()
{
  var p = GetPlayer(), K = 19, N = 48, KEY = '';
var baseMax = 0, frac = 0, started = Date.now();
function el(){ return document.querySelector('.slide-object[data-acc-text^="Progress Fill"]'); }
function draw(v){
  var e = el(), cut = (100 - v) + '%';
  if (e) { e.style.clipPath = 'inset(' + cut + ' 0 0 0 round 9px)'; e.style.webkitClipPath = e.style.clipPath; return; }
  try { var o = object(KEY); if (!o.__h) { o.__h = o.height; o.__b = o.y + o.height; }
        var h = Math.max(0.01, o.__h * v / 100); o.height = h; o.y = o.__b - h; } catch (err) {}
}
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (b) {
    var c = +b.value || 0, t = +b.max || 0;
    if (!baseMax && t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t;
    if (baseMax && t === baseMax) frac = Math.min(1, c / t);      /* base timeline only, not layers */
  }
  var v = N > 1 ? Math.min(100, Math.floor(100 * (K + frac) / (N - 1) + 1e-9)) : 100;
  var best = Math.max(+p.GetVar('LectureProgress') || 0, v);
  if (best !== +p.GetVar('LectureProgress')) p.SetVar('LectureProgress', best);
  p.SetVar('ProgressLabel', best + '%');
  draw(best);
}
if (window.__progressTimer) clearInterval(window.__progressTimer);
tick();
window.__progressTimer = setInterval(tick, 250);
}

window.Script52 = function()
{
  var p = GetPlayer();
function f(s){ s = Math.max(0, Math.floor(s)); var m = Math.floor(s/60), x = s%60; return (m<10?'0':'')+m+':'+(x<10?'0':'')+x; }
var last = -1, beat = 0, baseMax = 0, started = Date.now();
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (!b) return;
  var c = +b.value || 0, t = +b.max || 0;
  if (!baseMax) {
    if (t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t; else return;
  }
  if (t !== baseMax) { p.SetVar('LiveDot', '○'); last = -1; return; }   /* a layer's timeline: keep base time */
  var d = c - last, playing = last >= 0 && d > 0 && d < 1500 && c < t;
  last = c;
  beat = (beat + 1) % 4;
  p.SetVar('TimeLabel', f(c/1000) + ' / ' + f(t/1000));
  p.SetVar('LiveDot', playing && beat < 2 ? '●' : '○');
}
if (window.__timeLabelTimer) clearInterval(window.__timeLabelTimer);
p.SetVar('TimeLabel', '00:00 / 00:00');
tick();
window.__timeLabelTimer = setInterval(tick, 250);
}

window.Script53 = function()
{
  var p = GetPlayer(), K = 20, N = 48, KEY = '';
var baseMax = 0, frac = 0, started = Date.now();
function el(){ return document.querySelector('.slide-object[data-acc-text^="Progress Fill"]'); }
function draw(v){
  var e = el(), cut = (100 - v) + '%';
  if (e) { e.style.clipPath = 'inset(' + cut + ' 0 0 0 round 9px)'; e.style.webkitClipPath = e.style.clipPath; return; }
  try { var o = object(KEY); if (!o.__h) { o.__h = o.height; o.__b = o.y + o.height; }
        var h = Math.max(0.01, o.__h * v / 100); o.height = h; o.y = o.__b - h; } catch (err) {}
}
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (b) {
    var c = +b.value || 0, t = +b.max || 0;
    if (!baseMax && t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t;
    if (baseMax && t === baseMax) frac = Math.min(1, c / t);      /* base timeline only, not layers */
  }
  var v = N > 1 ? Math.min(100, Math.floor(100 * (K + frac) / (N - 1) + 1e-9)) : 100;
  var best = Math.max(+p.GetVar('LectureProgress') || 0, v);
  if (best !== +p.GetVar('LectureProgress')) p.SetVar('LectureProgress', best);
  p.SetVar('ProgressLabel', best + '%');
  draw(best);
}
if (window.__progressTimer) clearInterval(window.__progressTimer);
tick();
window.__progressTimer = setInterval(tick, 250);
}

window.Script54 = function()
{
  var p = GetPlayer();
function f(s){ s = Math.max(0, Math.floor(s)); var m = Math.floor(s/60), x = s%60; return (m<10?'0':'')+m+':'+(x<10?'0':'')+x; }
var last = -1, beat = 0, baseMax = 0, started = Date.now();
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (!b) return;
  var c = +b.value || 0, t = +b.max || 0;
  if (!baseMax) {
    if (t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t; else return;
  }
  if (t !== baseMax) { p.SetVar('LiveDot', '○'); last = -1; return; }   /* a layer's timeline: keep base time */
  var d = c - last, playing = last >= 0 && d > 0 && d < 1500 && c < t;
  last = c;
  beat = (beat + 1) % 4;
  p.SetVar('TimeLabel', f(c/1000) + ' / ' + f(t/1000));
  p.SetVar('LiveDot', playing && beat < 2 ? '●' : '○');
}
if (window.__timeLabelTimer) clearInterval(window.__timeLabelTimer);
p.SetVar('TimeLabel', '00:00 / 00:00');
tick();
window.__timeLabelTimer = setInterval(tick, 250);
}

window.Script55 = function()
{
  var p = GetPlayer(), K = 21, N = 48, KEY = '';
var baseMax = 0, frac = 0, started = Date.now();
function el(){ return document.querySelector('.slide-object[data-acc-text^="Progress Fill"]'); }
function draw(v){
  var e = el(), cut = (100 - v) + '%';
  if (e) { e.style.clipPath = 'inset(' + cut + ' 0 0 0 round 9px)'; e.style.webkitClipPath = e.style.clipPath; return; }
  try { var o = object(KEY); if (!o.__h) { o.__h = o.height; o.__b = o.y + o.height; }
        var h = Math.max(0.01, o.__h * v / 100); o.height = h; o.y = o.__b - h; } catch (err) {}
}
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (b) {
    var c = +b.value || 0, t = +b.max || 0;
    if (!baseMax && t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t;
    if (baseMax && t === baseMax) frac = Math.min(1, c / t);      /* base timeline only, not layers */
  }
  var v = N > 1 ? Math.min(100, Math.floor(100 * (K + frac) / (N - 1) + 1e-9)) : 100;
  var best = Math.max(+p.GetVar('LectureProgress') || 0, v);
  if (best !== +p.GetVar('LectureProgress')) p.SetVar('LectureProgress', best);
  p.SetVar('ProgressLabel', best + '%');
  draw(best);
}
if (window.__progressTimer) clearInterval(window.__progressTimer);
tick();
window.__progressTimer = setInterval(tick, 250);
}

window.Script56 = function()
{
  var p = GetPlayer();
function f(s){ s = Math.max(0, Math.floor(s)); var m = Math.floor(s/60), x = s%60; return (m<10?'0':'')+m+':'+(x<10?'0':'')+x; }
var last = -1, beat = 0, baseMax = 0, started = Date.now();
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (!b) return;
  var c = +b.value || 0, t = +b.max || 0;
  if (!baseMax) {
    if (t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t; else return;
  }
  if (t !== baseMax) { p.SetVar('LiveDot', '○'); last = -1; return; }   /* a layer's timeline: keep base time */
  var d = c - last, playing = last >= 0 && d > 0 && d < 1500 && c < t;
  last = c;
  beat = (beat + 1) % 4;
  p.SetVar('TimeLabel', f(c/1000) + ' / ' + f(t/1000));
  p.SetVar('LiveDot', playing && beat < 2 ? '●' : '○');
}
if (window.__timeLabelTimer) clearInterval(window.__timeLabelTimer);
p.SetVar('TimeLabel', '00:00 / 00:00');
tick();
window.__timeLabelTimer = setInterval(tick, 250);
}

window.Script57 = function()
{
  var p = GetPlayer(), K = 22, N = 48, KEY = '';
var baseMax = 0, frac = 0, started = Date.now();
function el(){ return document.querySelector('.slide-object[data-acc-text^="Progress Fill"]'); }
function draw(v){
  var e = el(), cut = (100 - v) + '%';
  if (e) { e.style.clipPath = 'inset(' + cut + ' 0 0 0 round 9px)'; e.style.webkitClipPath = e.style.clipPath; return; }
  try { var o = object(KEY); if (!o.__h) { o.__h = o.height; o.__b = o.y + o.height; }
        var h = Math.max(0.01, o.__h * v / 100); o.height = h; o.y = o.__b - h; } catch (err) {}
}
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (b) {
    var c = +b.value || 0, t = +b.max || 0;
    if (!baseMax && t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t;
    if (baseMax && t === baseMax) frac = Math.min(1, c / t);      /* base timeline only, not layers */
  }
  var v = N > 1 ? Math.min(100, Math.floor(100 * (K + frac) / (N - 1) + 1e-9)) : 100;
  var best = Math.max(+p.GetVar('LectureProgress') || 0, v);
  if (best !== +p.GetVar('LectureProgress')) p.SetVar('LectureProgress', best);
  p.SetVar('ProgressLabel', best + '%');
  draw(best);
}
if (window.__progressTimer) clearInterval(window.__progressTimer);
tick();
window.__progressTimer = setInterval(tick, 250);
}

window.Script58 = function()
{
  var p = GetPlayer();
function f(s){ s = Math.max(0, Math.floor(s)); var m = Math.floor(s/60), x = s%60; return (m<10?'0':'')+m+':'+(x<10?'0':'')+x; }
var last = -1, beat = 0, baseMax = 0, started = Date.now();
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (!b) return;
  var c = +b.value || 0, t = +b.max || 0;
  if (!baseMax) {
    if (t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t; else return;
  }
  if (t !== baseMax) { p.SetVar('LiveDot', '○'); last = -1; return; }   /* a layer's timeline: keep base time */
  var d = c - last, playing = last >= 0 && d > 0 && d < 1500 && c < t;
  last = c;
  beat = (beat + 1) % 4;
  p.SetVar('TimeLabel', f(c/1000) + ' / ' + f(t/1000));
  p.SetVar('LiveDot', playing && beat < 2 ? '●' : '○');
}
if (window.__timeLabelTimer) clearInterval(window.__timeLabelTimer);
p.SetVar('TimeLabel', '00:00 / 00:00');
tick();
window.__timeLabelTimer = setInterval(tick, 250);
}

window.Script59 = function()
{
  var p = GetPlayer(), K = 23, N = 48, KEY = '';
var baseMax = 0, frac = 0, started = Date.now();
function el(){ return document.querySelector('.slide-object[data-acc-text^="Progress Fill"]'); }
function draw(v){
  var e = el(), cut = (100 - v) + '%';
  if (e) { e.style.clipPath = 'inset(' + cut + ' 0 0 0 round 9px)'; e.style.webkitClipPath = e.style.clipPath; return; }
  try { var o = object(KEY); if (!o.__h) { o.__h = o.height; o.__b = o.y + o.height; }
        var h = Math.max(0.01, o.__h * v / 100); o.height = h; o.y = o.__b - h; } catch (err) {}
}
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (b) {
    var c = +b.value || 0, t = +b.max || 0;
    if (!baseMax && t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t;
    if (baseMax && t === baseMax) frac = Math.min(1, c / t);      /* base timeline only, not layers */
  }
  var v = N > 1 ? Math.min(100, Math.floor(100 * (K + frac) / (N - 1) + 1e-9)) : 100;
  var best = Math.max(+p.GetVar('LectureProgress') || 0, v);
  if (best !== +p.GetVar('LectureProgress')) p.SetVar('LectureProgress', best);
  p.SetVar('ProgressLabel', best + '%');
  draw(best);
}
if (window.__progressTimer) clearInterval(window.__progressTimer);
tick();
window.__progressTimer = setInterval(tick, 250);
}

window.Script60 = function()
{
  var p = GetPlayer();
function f(s){ s = Math.max(0, Math.floor(s)); var m = Math.floor(s/60), x = s%60; return (m<10?'0':'')+m+':'+(x<10?'0':'')+x; }
var last = -1, beat = 0, baseMax = 0, started = Date.now();
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (!b) return;
  var c = +b.value || 0, t = +b.max || 0;
  if (!baseMax) {
    if (t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t; else return;
  }
  if (t !== baseMax) { p.SetVar('LiveDot', '○'); last = -1; return; }   /* a layer's timeline: keep base time */
  var d = c - last, playing = last >= 0 && d > 0 && d < 1500 && c < t;
  last = c;
  beat = (beat + 1) % 4;
  p.SetVar('TimeLabel', f(c/1000) + ' / ' + f(t/1000));
  p.SetVar('LiveDot', playing && beat < 2 ? '●' : '○');
}
if (window.__timeLabelTimer) clearInterval(window.__timeLabelTimer);
p.SetVar('TimeLabel', '00:00 / 00:00');
tick();
window.__timeLabelTimer = setInterval(tick, 250);
}

window.Script61 = function()
{
  var p = GetPlayer(), K = 24, N = 48, KEY = '';
var baseMax = 0, frac = 0, started = Date.now();
function el(){ return document.querySelector('.slide-object[data-acc-text^="Progress Fill"]'); }
function draw(v){
  var e = el(), cut = (100 - v) + '%';
  if (e) { e.style.clipPath = 'inset(' + cut + ' 0 0 0 round 9px)'; e.style.webkitClipPath = e.style.clipPath; return; }
  try { var o = object(KEY); if (!o.__h) { o.__h = o.height; o.__b = o.y + o.height; }
        var h = Math.max(0.01, o.__h * v / 100); o.height = h; o.y = o.__b - h; } catch (err) {}
}
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (b) {
    var c = +b.value || 0, t = +b.max || 0;
    if (!baseMax && t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t;
    if (baseMax && t === baseMax) frac = Math.min(1, c / t);      /* base timeline only, not layers */
  }
  var v = N > 1 ? Math.min(100, Math.floor(100 * (K + frac) / (N - 1) + 1e-9)) : 100;
  var best = Math.max(+p.GetVar('LectureProgress') || 0, v);
  if (best !== +p.GetVar('LectureProgress')) p.SetVar('LectureProgress', best);
  p.SetVar('ProgressLabel', best + '%');
  draw(best);
}
if (window.__progressTimer) clearInterval(window.__progressTimer);
tick();
window.__progressTimer = setInterval(tick, 250);
}

window.Script62 = function()
{
  var p = GetPlayer();
function f(s){ s = Math.max(0, Math.floor(s)); var m = Math.floor(s/60), x = s%60; return (m<10?'0':'')+m+':'+(x<10?'0':'')+x; }
var last = -1, beat = 0, baseMax = 0, started = Date.now();
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (!b) return;
  var c = +b.value || 0, t = +b.max || 0;
  if (!baseMax) {
    if (t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t; else return;
  }
  if (t !== baseMax) { p.SetVar('LiveDot', '○'); last = -1; return; }   /* a layer's timeline: keep base time */
  var d = c - last, playing = last >= 0 && d > 0 && d < 1500 && c < t;
  last = c;
  beat = (beat + 1) % 4;
  p.SetVar('TimeLabel', f(c/1000) + ' / ' + f(t/1000));
  p.SetVar('LiveDot', playing && beat < 2 ? '●' : '○');
}
if (window.__timeLabelTimer) clearInterval(window.__timeLabelTimer);
p.SetVar('TimeLabel', '00:00 / 00:00');
tick();
window.__timeLabelTimer = setInterval(tick, 250);
}

window.Script63 = function()
{
  var p = GetPlayer(), K = 25, N = 48, KEY = '';
var baseMax = 0, frac = 0, started = Date.now();
function el(){ return document.querySelector('.slide-object[data-acc-text^="Progress Fill"]'); }
function draw(v){
  var e = el(), cut = (100 - v) + '%';
  if (e) { e.style.clipPath = 'inset(' + cut + ' 0 0 0 round 9px)'; e.style.webkitClipPath = e.style.clipPath; return; }
  try { var o = object(KEY); if (!o.__h) { o.__h = o.height; o.__b = o.y + o.height; }
        var h = Math.max(0.01, o.__h * v / 100); o.height = h; o.y = o.__b - h; } catch (err) {}
}
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (b) {
    var c = +b.value || 0, t = +b.max || 0;
    if (!baseMax && t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t;
    if (baseMax && t === baseMax) frac = Math.min(1, c / t);      /* base timeline only, not layers */
  }
  var v = N > 1 ? Math.min(100, Math.floor(100 * (K + frac) / (N - 1) + 1e-9)) : 100;
  var best = Math.max(+p.GetVar('LectureProgress') || 0, v);
  if (best !== +p.GetVar('LectureProgress')) p.SetVar('LectureProgress', best);
  p.SetVar('ProgressLabel', best + '%');
  draw(best);
}
if (window.__progressTimer) clearInterval(window.__progressTimer);
tick();
window.__progressTimer = setInterval(tick, 250);
}

window.Script64 = function()
{
  var p = GetPlayer();
function f(s){ s = Math.max(0, Math.floor(s)); var m = Math.floor(s/60), x = s%60; return (m<10?'0':'')+m+':'+(x<10?'0':'')+x; }
var last = -1, beat = 0, baseMax = 0, started = Date.now();
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (!b) return;
  var c = +b.value || 0, t = +b.max || 0;
  if (!baseMax) {
    if (t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t; else return;
  }
  if (t !== baseMax) { p.SetVar('LiveDot', '○'); last = -1; return; }   /* a layer's timeline: keep base time */
  var d = c - last, playing = last >= 0 && d > 0 && d < 1500 && c < t;
  last = c;
  beat = (beat + 1) % 4;
  p.SetVar('TimeLabel', f(c/1000) + ' / ' + f(t/1000));
  p.SetVar('LiveDot', playing && beat < 2 ? '●' : '○');
}
if (window.__timeLabelTimer) clearInterval(window.__timeLabelTimer);
p.SetVar('TimeLabel', '00:00 / 00:00');
tick();
window.__timeLabelTimer = setInterval(tick, 250);
}

window.Script65 = function()
{
  var p = GetPlayer(), K = 26, N = 48, KEY = '';
var baseMax = 0, frac = 0, started = Date.now();
function el(){ return document.querySelector('.slide-object[data-acc-text^="Progress Fill"]'); }
function draw(v){
  var e = el(), cut = (100 - v) + '%';
  if (e) { e.style.clipPath = 'inset(' + cut + ' 0 0 0 round 9px)'; e.style.webkitClipPath = e.style.clipPath; return; }
  try { var o = object(KEY); if (!o.__h) { o.__h = o.height; o.__b = o.y + o.height; }
        var h = Math.max(0.01, o.__h * v / 100); o.height = h; o.y = o.__b - h; } catch (err) {}
}
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (b) {
    var c = +b.value || 0, t = +b.max || 0;
    if (!baseMax && t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t;
    if (baseMax && t === baseMax) frac = Math.min(1, c / t);      /* base timeline only, not layers */
  }
  var v = N > 1 ? Math.min(100, Math.floor(100 * (K + frac) / (N - 1) + 1e-9)) : 100;
  var best = Math.max(+p.GetVar('LectureProgress') || 0, v);
  if (best !== +p.GetVar('LectureProgress')) p.SetVar('LectureProgress', best);
  p.SetVar('ProgressLabel', best + '%');
  draw(best);
}
if (window.__progressTimer) clearInterval(window.__progressTimer);
tick();
window.__progressTimer = setInterval(tick, 250);
}

window.Script66 = function()
{
  var p = GetPlayer();
function f(s){ s = Math.max(0, Math.floor(s)); var m = Math.floor(s/60), x = s%60; return (m<10?'0':'')+m+':'+(x<10?'0':'')+x; }
var last = -1, beat = 0, baseMax = 0, started = Date.now();
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (!b) return;
  var c = +b.value || 0, t = +b.max || 0;
  if (!baseMax) {
    if (t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t; else return;
  }
  if (t !== baseMax) { p.SetVar('LiveDot', '○'); last = -1; return; }   /* a layer's timeline: keep base time */
  var d = c - last, playing = last >= 0 && d > 0 && d < 1500 && c < t;
  last = c;
  beat = (beat + 1) % 4;
  p.SetVar('TimeLabel', f(c/1000) + ' / ' + f(t/1000));
  p.SetVar('LiveDot', playing && beat < 2 ? '●' : '○');
}
if (window.__timeLabelTimer) clearInterval(window.__timeLabelTimer);
p.SetVar('TimeLabel', '00:00 / 00:00');
tick();
window.__timeLabelTimer = setInterval(tick, 250);
}

window.Script67 = function()
{
  var p = GetPlayer(), K = 27, N = 48, KEY = '';
var baseMax = 0, frac = 0, started = Date.now();
function el(){ return document.querySelector('.slide-object[data-acc-text^="Progress Fill"]'); }
function draw(v){
  var e = el(), cut = (100 - v) + '%';
  if (e) { e.style.clipPath = 'inset(' + cut + ' 0 0 0 round 9px)'; e.style.webkitClipPath = e.style.clipPath; return; }
  try { var o = object(KEY); if (!o.__h) { o.__h = o.height; o.__b = o.y + o.height; }
        var h = Math.max(0.01, o.__h * v / 100); o.height = h; o.y = o.__b - h; } catch (err) {}
}
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (b) {
    var c = +b.value || 0, t = +b.max || 0;
    if (!baseMax && t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t;
    if (baseMax && t === baseMax) frac = Math.min(1, c / t);      /* base timeline only, not layers */
  }
  var v = N > 1 ? Math.min(100, Math.floor(100 * (K + frac) / (N - 1) + 1e-9)) : 100;
  var best = Math.max(+p.GetVar('LectureProgress') || 0, v);
  if (best !== +p.GetVar('LectureProgress')) p.SetVar('LectureProgress', best);
  p.SetVar('ProgressLabel', best + '%');
  draw(best);
}
if (window.__progressTimer) clearInterval(window.__progressTimer);
tick();
window.__progressTimer = setInterval(tick, 250);
}

window.Script68 = function()
{
  var p = GetPlayer();
function f(s){ s = Math.max(0, Math.floor(s)); var m = Math.floor(s/60), x = s%60; return (m<10?'0':'')+m+':'+(x<10?'0':'')+x; }
var last = -1, beat = 0, baseMax = 0, started = Date.now();
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (!b) return;
  var c = +b.value || 0, t = +b.max || 0;
  if (!baseMax) {
    if (t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t; else return;
  }
  if (t !== baseMax) { p.SetVar('LiveDot', '○'); last = -1; return; }   /* a layer's timeline: keep base time */
  var d = c - last, playing = last >= 0 && d > 0 && d < 1500 && c < t;
  last = c;
  beat = (beat + 1) % 4;
  p.SetVar('TimeLabel', f(c/1000) + ' / ' + f(t/1000));
  p.SetVar('LiveDot', playing && beat < 2 ? '●' : '○');
}
if (window.__timeLabelTimer) clearInterval(window.__timeLabelTimer);
p.SetVar('TimeLabel', '00:00 / 00:00');
tick();
window.__timeLabelTimer = setInterval(tick, 250);
}

window.Script69 = function()
{
  var p = GetPlayer(), K = 28, N = 48, KEY = '';
var baseMax = 0, frac = 0, started = Date.now();
function el(){ return document.querySelector('.slide-object[data-acc-text^="Progress Fill"]'); }
function draw(v){
  var e = el(), cut = (100 - v) + '%';
  if (e) { e.style.clipPath = 'inset(' + cut + ' 0 0 0 round 9px)'; e.style.webkitClipPath = e.style.clipPath; return; }
  try { var o = object(KEY); if (!o.__h) { o.__h = o.height; o.__b = o.y + o.height; }
        var h = Math.max(0.01, o.__h * v / 100); o.height = h; o.y = o.__b - h; } catch (err) {}
}
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (b) {
    var c = +b.value || 0, t = +b.max || 0;
    if (!baseMax && t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t;
    if (baseMax && t === baseMax) frac = Math.min(1, c / t);      /* base timeline only, not layers */
  }
  var v = N > 1 ? Math.min(100, Math.floor(100 * (K + frac) / (N - 1) + 1e-9)) : 100;
  var best = Math.max(+p.GetVar('LectureProgress') || 0, v);
  if (best !== +p.GetVar('LectureProgress')) p.SetVar('LectureProgress', best);
  p.SetVar('ProgressLabel', best + '%');
  draw(best);
}
if (window.__progressTimer) clearInterval(window.__progressTimer);
tick();
window.__progressTimer = setInterval(tick, 250);
}

window.Script70 = function()
{
  var p = GetPlayer();
function f(s){ s = Math.max(0, Math.floor(s)); var m = Math.floor(s/60), x = s%60; return (m<10?'0':'')+m+':'+(x<10?'0':'')+x; }
var last = -1, beat = 0, baseMax = 0, started = Date.now();
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (!b) return;
  var c = +b.value || 0, t = +b.max || 0;
  if (!baseMax) {
    if (t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t; else return;
  }
  if (t !== baseMax) { p.SetVar('LiveDot', '○'); last = -1; return; }   /* a layer's timeline: keep base time */
  var d = c - last, playing = last >= 0 && d > 0 && d < 1500 && c < t;
  last = c;
  beat = (beat + 1) % 4;
  p.SetVar('TimeLabel', f(c/1000) + ' / ' + f(t/1000));
  p.SetVar('LiveDot', playing && beat < 2 ? '●' : '○');
}
if (window.__timeLabelTimer) clearInterval(window.__timeLabelTimer);
p.SetVar('TimeLabel', '00:00 / 00:00');
tick();
window.__timeLabelTimer = setInterval(tick, 250);
}

window.Script71 = function()
{
  var p = GetPlayer(), K = 29, N = 48, KEY = '';
var baseMax = 0, frac = 0, started = Date.now();
function el(){ return document.querySelector('.slide-object[data-acc-text^="Progress Fill"]'); }
function draw(v){
  var e = el(), cut = (100 - v) + '%';
  if (e) { e.style.clipPath = 'inset(' + cut + ' 0 0 0 round 9px)'; e.style.webkitClipPath = e.style.clipPath; return; }
  try { var o = object(KEY); if (!o.__h) { o.__h = o.height; o.__b = o.y + o.height; }
        var h = Math.max(0.01, o.__h * v / 100); o.height = h; o.y = o.__b - h; } catch (err) {}
}
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (b) {
    var c = +b.value || 0, t = +b.max || 0;
    if (!baseMax && t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t;
    if (baseMax && t === baseMax) frac = Math.min(1, c / t);      /* base timeline only, not layers */
  }
  var v = N > 1 ? Math.min(100, Math.floor(100 * (K + frac) / (N - 1) + 1e-9)) : 100;
  var best = Math.max(+p.GetVar('LectureProgress') || 0, v);
  if (best !== +p.GetVar('LectureProgress')) p.SetVar('LectureProgress', best);
  p.SetVar('ProgressLabel', best + '%');
  draw(best);
}
if (window.__progressTimer) clearInterval(window.__progressTimer);
tick();
window.__progressTimer = setInterval(tick, 250);
}

window.Script72 = function()
{
  var p = GetPlayer();
function f(s){ s = Math.max(0, Math.floor(s)); var m = Math.floor(s/60), x = s%60; return (m<10?'0':'')+m+':'+(x<10?'0':'')+x; }
var last = -1, beat = 0, baseMax = 0, started = Date.now();
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (!b) return;
  var c = +b.value || 0, t = +b.max || 0;
  if (!baseMax) {
    if (t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t; else return;
  }
  if (t !== baseMax) { p.SetVar('LiveDot', '○'); last = -1; return; }   /* a layer's timeline: keep base time */
  var d = c - last, playing = last >= 0 && d > 0 && d < 1500 && c < t;
  last = c;
  beat = (beat + 1) % 4;
  p.SetVar('TimeLabel', f(c/1000) + ' / ' + f(t/1000));
  p.SetVar('LiveDot', playing && beat < 2 ? '●' : '○');
}
if (window.__timeLabelTimer) clearInterval(window.__timeLabelTimer);
p.SetVar('TimeLabel', '00:00 / 00:00');
tick();
window.__timeLabelTimer = setInterval(tick, 250);
}

window.Script73 = function()
{
  var p = GetPlayer(), K = 30, N = 48, KEY = '';
var baseMax = 0, frac = 0, started = Date.now();
function el(){ return document.querySelector('.slide-object[data-acc-text^="Progress Fill"]'); }
function draw(v){
  var e = el(), cut = (100 - v) + '%';
  if (e) { e.style.clipPath = 'inset(' + cut + ' 0 0 0 round 9px)'; e.style.webkitClipPath = e.style.clipPath; return; }
  try { var o = object(KEY); if (!o.__h) { o.__h = o.height; o.__b = o.y + o.height; }
        var h = Math.max(0.01, o.__h * v / 100); o.height = h; o.y = o.__b - h; } catch (err) {}
}
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (b) {
    var c = +b.value || 0, t = +b.max || 0;
    if (!baseMax && t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t;
    if (baseMax && t === baseMax) frac = Math.min(1, c / t);      /* base timeline only, not layers */
  }
  var v = N > 1 ? Math.min(100, Math.floor(100 * (K + frac) / (N - 1) + 1e-9)) : 100;
  var best = Math.max(+p.GetVar('LectureProgress') || 0, v);
  if (best !== +p.GetVar('LectureProgress')) p.SetVar('LectureProgress', best);
  p.SetVar('ProgressLabel', best + '%');
  draw(best);
}
if (window.__progressTimer) clearInterval(window.__progressTimer);
tick();
window.__progressTimer = setInterval(tick, 250);
}

window.Script74 = function()
{
  var p = GetPlayer();
function f(s){ s = Math.max(0, Math.floor(s)); var m = Math.floor(s/60), x = s%60; return (m<10?'0':'')+m+':'+(x<10?'0':'')+x; }
var last = -1, beat = 0, baseMax = 0, started = Date.now();
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (!b) return;
  var c = +b.value || 0, t = +b.max || 0;
  if (!baseMax) {
    if (t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t; else return;
  }
  if (t !== baseMax) { p.SetVar('LiveDot', '○'); last = -1; return; }   /* a layer's timeline: keep base time */
  var d = c - last, playing = last >= 0 && d > 0 && d < 1500 && c < t;
  last = c;
  beat = (beat + 1) % 4;
  p.SetVar('TimeLabel', f(c/1000) + ' / ' + f(t/1000));
  p.SetVar('LiveDot', playing && beat < 2 ? '●' : '○');
}
if (window.__timeLabelTimer) clearInterval(window.__timeLabelTimer);
p.SetVar('TimeLabel', '00:00 / 00:00');
tick();
window.__timeLabelTimer = setInterval(tick, 250);
}

window.Script75 = function()
{
  var p = GetPlayer(), K = 31, N = 48, KEY = '';
var baseMax = 0, frac = 0, started = Date.now();
function el(){ return document.querySelector('.slide-object[data-acc-text^="Progress Fill"]'); }
function draw(v){
  var e = el(), cut = (100 - v) + '%';
  if (e) { e.style.clipPath = 'inset(' + cut + ' 0 0 0 round 9px)'; e.style.webkitClipPath = e.style.clipPath; return; }
  try { var o = object(KEY); if (!o.__h) { o.__h = o.height; o.__b = o.y + o.height; }
        var h = Math.max(0.01, o.__h * v / 100); o.height = h; o.y = o.__b - h; } catch (err) {}
}
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (b) {
    var c = +b.value || 0, t = +b.max || 0;
    if (!baseMax && t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t;
    if (baseMax && t === baseMax) frac = Math.min(1, c / t);      /* base timeline only, not layers */
  }
  var v = N > 1 ? Math.min(100, Math.floor(100 * (K + frac) / (N - 1) + 1e-9)) : 100;
  var best = Math.max(+p.GetVar('LectureProgress') || 0, v);
  if (best !== +p.GetVar('LectureProgress')) p.SetVar('LectureProgress', best);
  p.SetVar('ProgressLabel', best + '%');
  draw(best);
}
if (window.__progressTimer) clearInterval(window.__progressTimer);
tick();
window.__progressTimer = setInterval(tick, 250);
}

window.Script76 = function()
{
  var p = GetPlayer();
function f(s){ s = Math.max(0, Math.floor(s)); var m = Math.floor(s/60), x = s%60; return (m<10?'0':'')+m+':'+(x<10?'0':'')+x; }
var last = -1, beat = 0, baseMax = 0, started = Date.now();
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (!b) return;
  var c = +b.value || 0, t = +b.max || 0;
  if (!baseMax) {
    if (t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t; else return;
  }
  if (t !== baseMax) { p.SetVar('LiveDot', '○'); last = -1; return; }   /* a layer's timeline: keep base time */
  var d = c - last, playing = last >= 0 && d > 0 && d < 1500 && c < t;
  last = c;
  beat = (beat + 1) % 4;
  p.SetVar('TimeLabel', f(c/1000) + ' / ' + f(t/1000));
  p.SetVar('LiveDot', playing && beat < 2 ? '●' : '○');
}
if (window.__timeLabelTimer) clearInterval(window.__timeLabelTimer);
p.SetVar('TimeLabel', '00:00 / 00:00');
tick();
window.__timeLabelTimer = setInterval(tick, 250);
}

window.Script77 = function()
{
  var p = GetPlayer(), K = 32, N = 48, KEY = '';
var baseMax = 0, frac = 0, started = Date.now();
function el(){ return document.querySelector('.slide-object[data-acc-text^="Progress Fill"]'); }
function draw(v){
  var e = el(), cut = (100 - v) + '%';
  if (e) { e.style.clipPath = 'inset(' + cut + ' 0 0 0 round 9px)'; e.style.webkitClipPath = e.style.clipPath; return; }
  try { var o = object(KEY); if (!o.__h) { o.__h = o.height; o.__b = o.y + o.height; }
        var h = Math.max(0.01, o.__h * v / 100); o.height = h; o.y = o.__b - h; } catch (err) {}
}
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (b) {
    var c = +b.value || 0, t = +b.max || 0;
    if (!baseMax && t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t;
    if (baseMax && t === baseMax) frac = Math.min(1, c / t);      /* base timeline only, not layers */
  }
  var v = N > 1 ? Math.min(100, Math.floor(100 * (K + frac) / (N - 1) + 1e-9)) : 100;
  var best = Math.max(+p.GetVar('LectureProgress') || 0, v);
  if (best !== +p.GetVar('LectureProgress')) p.SetVar('LectureProgress', best);
  p.SetVar('ProgressLabel', best + '%');
  draw(best);
}
if (window.__progressTimer) clearInterval(window.__progressTimer);
tick();
window.__progressTimer = setInterval(tick, 250);
}

window.Script78 = function()
{
  var p = GetPlayer();
function f(s){ s = Math.max(0, Math.floor(s)); var m = Math.floor(s/60), x = s%60; return (m<10?'0':'')+m+':'+(x<10?'0':'')+x; }
var last = -1, beat = 0, baseMax = 0, started = Date.now();
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (!b) return;
  var c = +b.value || 0, t = +b.max || 0;
  if (!baseMax) {
    if (t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t; else return;
  }
  if (t !== baseMax) { p.SetVar('LiveDot', '○'); last = -1; return; }   /* a layer's timeline: keep base time */
  var d = c - last, playing = last >= 0 && d > 0 && d < 1500 && c < t;
  last = c;
  beat = (beat + 1) % 4;
  p.SetVar('TimeLabel', f(c/1000) + ' / ' + f(t/1000));
  p.SetVar('LiveDot', playing && beat < 2 ? '●' : '○');
}
if (window.__timeLabelTimer) clearInterval(window.__timeLabelTimer);
p.SetVar('TimeLabel', '00:00 / 00:00');
tick();
window.__timeLabelTimer = setInterval(tick, 250);
}

window.Script79 = function()
{
  var p = GetPlayer(), K = 33, N = 48, KEY = '';
var baseMax = 0, frac = 0, started = Date.now();
function el(){ return document.querySelector('.slide-object[data-acc-text^="Progress Fill"]'); }
function draw(v){
  var e = el(), cut = (100 - v) + '%';
  if (e) { e.style.clipPath = 'inset(' + cut + ' 0 0 0 round 9px)'; e.style.webkitClipPath = e.style.clipPath; return; }
  try { var o = object(KEY); if (!o.__h) { o.__h = o.height; o.__b = o.y + o.height; }
        var h = Math.max(0.01, o.__h * v / 100); o.height = h; o.y = o.__b - h; } catch (err) {}
}
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (b) {
    var c = +b.value || 0, t = +b.max || 0;
    if (!baseMax && t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t;
    if (baseMax && t === baseMax) frac = Math.min(1, c / t);      /* base timeline only, not layers */
  }
  var v = N > 1 ? Math.min(100, Math.floor(100 * (K + frac) / (N - 1) + 1e-9)) : 100;
  var best = Math.max(+p.GetVar('LectureProgress') || 0, v);
  if (best !== +p.GetVar('LectureProgress')) p.SetVar('LectureProgress', best);
  p.SetVar('ProgressLabel', best + '%');
  draw(best);
}
if (window.__progressTimer) clearInterval(window.__progressTimer);
tick();
window.__progressTimer = setInterval(tick, 250);
}

window.Script80 = function()
{
  var p = GetPlayer();
function f(s){ s = Math.max(0, Math.floor(s)); var m = Math.floor(s/60), x = s%60; return (m<10?'0':'')+m+':'+(x<10?'0':'')+x; }
var last = -1, beat = 0, baseMax = 0, started = Date.now();
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (!b) return;
  var c = +b.value || 0, t = +b.max || 0;
  if (!baseMax) {
    if (t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t; else return;
  }
  if (t !== baseMax) { p.SetVar('LiveDot', '○'); last = -1; return; }   /* a layer's timeline: keep base time */
  var d = c - last, playing = last >= 0 && d > 0 && d < 1500 && c < t;
  last = c;
  beat = (beat + 1) % 4;
  p.SetVar('TimeLabel', f(c/1000) + ' / ' + f(t/1000));
  p.SetVar('LiveDot', playing && beat < 2 ? '●' : '○');
}
if (window.__timeLabelTimer) clearInterval(window.__timeLabelTimer);
p.SetVar('TimeLabel', '00:00 / 00:00');
tick();
window.__timeLabelTimer = setInterval(tick, 250);
}

window.Script81 = function()
{
  var p = GetPlayer(), K = 34, N = 48, KEY = '';
var baseMax = 0, frac = 0, started = Date.now();
function el(){ return document.querySelector('.slide-object[data-acc-text^="Progress Fill"]'); }
function draw(v){
  var e = el(), cut = (100 - v) + '%';
  if (e) { e.style.clipPath = 'inset(' + cut + ' 0 0 0 round 9px)'; e.style.webkitClipPath = e.style.clipPath; return; }
  try { var o = object(KEY); if (!o.__h) { o.__h = o.height; o.__b = o.y + o.height; }
        var h = Math.max(0.01, o.__h * v / 100); o.height = h; o.y = o.__b - h; } catch (err) {}
}
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (b) {
    var c = +b.value || 0, t = +b.max || 0;
    if (!baseMax && t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t;
    if (baseMax && t === baseMax) frac = Math.min(1, c / t);      /* base timeline only, not layers */
  }
  var v = N > 1 ? Math.min(100, Math.floor(100 * (K + frac) / (N - 1) + 1e-9)) : 100;
  var best = Math.max(+p.GetVar('LectureProgress') || 0, v);
  if (best !== +p.GetVar('LectureProgress')) p.SetVar('LectureProgress', best);
  p.SetVar('ProgressLabel', best + '%');
  draw(best);
}
if (window.__progressTimer) clearInterval(window.__progressTimer);
tick();
window.__progressTimer = setInterval(tick, 250);
}

window.Script82 = function()
{
  var p = GetPlayer();
function f(s){ s = Math.max(0, Math.floor(s)); var m = Math.floor(s/60), x = s%60; return (m<10?'0':'')+m+':'+(x<10?'0':'')+x; }
var last = -1, beat = 0, baseMax = 0, started = Date.now();
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (!b) return;
  var c = +b.value || 0, t = +b.max || 0;
  if (!baseMax) {
    if (t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t; else return;
  }
  if (t !== baseMax) { p.SetVar('LiveDot', '○'); last = -1; return; }   /* a layer's timeline: keep base time */
  var d = c - last, playing = last >= 0 && d > 0 && d < 1500 && c < t;
  last = c;
  beat = (beat + 1) % 4;
  p.SetVar('TimeLabel', f(c/1000) + ' / ' + f(t/1000));
  p.SetVar('LiveDot', playing && beat < 2 ? '●' : '○');
}
if (window.__timeLabelTimer) clearInterval(window.__timeLabelTimer);
p.SetVar('TimeLabel', '00:00 / 00:00');
tick();
window.__timeLabelTimer = setInterval(tick, 250);
}

window.Script83 = function()
{
  var p = GetPlayer(), K = 35, N = 48, KEY = '';
var baseMax = 0, frac = 0, started = Date.now();
function el(){ return document.querySelector('.slide-object[data-acc-text^="Progress Fill"]'); }
function draw(v){
  var e = el(), cut = (100 - v) + '%';
  if (e) { e.style.clipPath = 'inset(' + cut + ' 0 0 0 round 9px)'; e.style.webkitClipPath = e.style.clipPath; return; }
  try { var o = object(KEY); if (!o.__h) { o.__h = o.height; o.__b = o.y + o.height; }
        var h = Math.max(0.01, o.__h * v / 100); o.height = h; o.y = o.__b - h; } catch (err) {}
}
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (b) {
    var c = +b.value || 0, t = +b.max || 0;
    if (!baseMax && t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t;
    if (baseMax && t === baseMax) frac = Math.min(1, c / t);      /* base timeline only, not layers */
  }
  var v = N > 1 ? Math.min(100, Math.floor(100 * (K + frac) / (N - 1) + 1e-9)) : 100;
  var best = Math.max(+p.GetVar('LectureProgress') || 0, v);
  if (best !== +p.GetVar('LectureProgress')) p.SetVar('LectureProgress', best);
  p.SetVar('ProgressLabel', best + '%');
  draw(best);
}
if (window.__progressTimer) clearInterval(window.__progressTimer);
tick();
window.__progressTimer = setInterval(tick, 250);
}

window.Script84 = function()
{
  var p = GetPlayer();
function f(s){ s = Math.max(0, Math.floor(s)); var m = Math.floor(s/60), x = s%60; return (m<10?'0':'')+m+':'+(x<10?'0':'')+x; }
var last = -1, beat = 0, baseMax = 0, started = Date.now();
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (!b) return;
  var c = +b.value || 0, t = +b.max || 0;
  if (!baseMax) {
    if (t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t; else return;
  }
  if (t !== baseMax) { p.SetVar('LiveDot', '○'); last = -1; return; }   /* a layer's timeline: keep base time */
  var d = c - last, playing = last >= 0 && d > 0 && d < 1500 && c < t;
  last = c;
  beat = (beat + 1) % 4;
  p.SetVar('TimeLabel', f(c/1000) + ' / ' + f(t/1000));
  p.SetVar('LiveDot', playing && beat < 2 ? '●' : '○');
}
if (window.__timeLabelTimer) clearInterval(window.__timeLabelTimer);
p.SetVar('TimeLabel', '00:00 / 00:00');
tick();
window.__timeLabelTimer = setInterval(tick, 250);
}

window.Script85 = function()
{
  var p = GetPlayer(), K = 36, N = 48, KEY = '';
var baseMax = 0, frac = 0, started = Date.now();
function el(){ return document.querySelector('.slide-object[data-acc-text^="Progress Fill"]'); }
function draw(v){
  var e = el(), cut = (100 - v) + '%';
  if (e) { e.style.clipPath = 'inset(' + cut + ' 0 0 0 round 9px)'; e.style.webkitClipPath = e.style.clipPath; return; }
  try { var o = object(KEY); if (!o.__h) { o.__h = o.height; o.__b = o.y + o.height; }
        var h = Math.max(0.01, o.__h * v / 100); o.height = h; o.y = o.__b - h; } catch (err) {}
}
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (b) {
    var c = +b.value || 0, t = +b.max || 0;
    if (!baseMax && t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t;
    if (baseMax && t === baseMax) frac = Math.min(1, c / t);      /* base timeline only, not layers */
  }
  var v = N > 1 ? Math.min(100, Math.floor(100 * (K + frac) / (N - 1) + 1e-9)) : 100;
  var best = Math.max(+p.GetVar('LectureProgress') || 0, v);
  if (best !== +p.GetVar('LectureProgress')) p.SetVar('LectureProgress', best);
  p.SetVar('ProgressLabel', best + '%');
  draw(best);
}
if (window.__progressTimer) clearInterval(window.__progressTimer);
tick();
window.__progressTimer = setInterval(tick, 250);
}

window.Script86 = function()
{
  var p = GetPlayer();
function f(s){ s = Math.max(0, Math.floor(s)); var m = Math.floor(s/60), x = s%60; return (m<10?'0':'')+m+':'+(x<10?'0':'')+x; }
var last = -1, beat = 0, baseMax = 0, started = Date.now();
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (!b) return;
  var c = +b.value || 0, t = +b.max || 0;
  if (!baseMax) {
    if (t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t; else return;
  }
  if (t !== baseMax) { p.SetVar('LiveDot', '○'); last = -1; return; }   /* a layer's timeline: keep base time */
  var d = c - last, playing = last >= 0 && d > 0 && d < 1500 && c < t;
  last = c;
  beat = (beat + 1) % 4;
  p.SetVar('TimeLabel', f(c/1000) + ' / ' + f(t/1000));
  p.SetVar('LiveDot', playing && beat < 2 ? '●' : '○');
}
if (window.__timeLabelTimer) clearInterval(window.__timeLabelTimer);
p.SetVar('TimeLabel', '00:00 / 00:00');
tick();
window.__timeLabelTimer = setInterval(tick, 250);
}

window.Script87 = function()
{
  var p = GetPlayer(), K = 37, N = 48, KEY = '';
var baseMax = 0, frac = 0, started = Date.now();
function el(){ return document.querySelector('.slide-object[data-acc-text^="Progress Fill"]'); }
function draw(v){
  var e = el(), cut = (100 - v) + '%';
  if (e) { e.style.clipPath = 'inset(' + cut + ' 0 0 0 round 9px)'; e.style.webkitClipPath = e.style.clipPath; return; }
  try { var o = object(KEY); if (!o.__h) { o.__h = o.height; o.__b = o.y + o.height; }
        var h = Math.max(0.01, o.__h * v / 100); o.height = h; o.y = o.__b - h; } catch (err) {}
}
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (b) {
    var c = +b.value || 0, t = +b.max || 0;
    if (!baseMax && t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t;
    if (baseMax && t === baseMax) frac = Math.min(1, c / t);      /* base timeline only, not layers */
  }
  var v = N > 1 ? Math.min(100, Math.floor(100 * (K + frac) / (N - 1) + 1e-9)) : 100;
  var best = Math.max(+p.GetVar('LectureProgress') || 0, v);
  if (best !== +p.GetVar('LectureProgress')) p.SetVar('LectureProgress', best);
  p.SetVar('ProgressLabel', best + '%');
  draw(best);
}
if (window.__progressTimer) clearInterval(window.__progressTimer);
tick();
window.__progressTimer = setInterval(tick, 250);
}

window.Script88 = function()
{
  var p = GetPlayer();
function f(s){ s = Math.max(0, Math.floor(s)); var m = Math.floor(s/60), x = s%60; return (m<10?'0':'')+m+':'+(x<10?'0':'')+x; }
var last = -1, beat = 0, baseMax = 0, started = Date.now();
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (!b) return;
  var c = +b.value || 0, t = +b.max || 0;
  if (!baseMax) {
    if (t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t; else return;
  }
  if (t !== baseMax) { p.SetVar('LiveDot', '○'); last = -1; return; }   /* a layer's timeline: keep base time */
  var d = c - last, playing = last >= 0 && d > 0 && d < 1500 && c < t;
  last = c;
  beat = (beat + 1) % 4;
  p.SetVar('TimeLabel', f(c/1000) + ' / ' + f(t/1000));
  p.SetVar('LiveDot', playing && beat < 2 ? '●' : '○');
}
if (window.__timeLabelTimer) clearInterval(window.__timeLabelTimer);
p.SetVar('TimeLabel', '00:00 / 00:00');
tick();
window.__timeLabelTimer = setInterval(tick, 250);
}

window.Script89 = function()
{
  var p = GetPlayer(), K = 38, N = 48, KEY = '';
var baseMax = 0, frac = 0, started = Date.now();
function el(){ return document.querySelector('.slide-object[data-acc-text^="Progress Fill"]'); }
function draw(v){
  var e = el(), cut = (100 - v) + '%';
  if (e) { e.style.clipPath = 'inset(' + cut + ' 0 0 0 round 9px)'; e.style.webkitClipPath = e.style.clipPath; return; }
  try { var o = object(KEY); if (!o.__h) { o.__h = o.height; o.__b = o.y + o.height; }
        var h = Math.max(0.01, o.__h * v / 100); o.height = h; o.y = o.__b - h; } catch (err) {}
}
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (b) {
    var c = +b.value || 0, t = +b.max || 0;
    if (!baseMax && t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t;
    if (baseMax && t === baseMax) frac = Math.min(1, c / t);      /* base timeline only, not layers */
  }
  var v = N > 1 ? Math.min(100, Math.floor(100 * (K + frac) / (N - 1) + 1e-9)) : 100;
  var best = Math.max(+p.GetVar('LectureProgress') || 0, v);
  if (best !== +p.GetVar('LectureProgress')) p.SetVar('LectureProgress', best);
  p.SetVar('ProgressLabel', best + '%');
  draw(best);
}
if (window.__progressTimer) clearInterval(window.__progressTimer);
tick();
window.__progressTimer = setInterval(tick, 250);
}

window.Script90 = function()
{
  var p = GetPlayer();
function f(s){ s = Math.max(0, Math.floor(s)); var m = Math.floor(s/60), x = s%60; return (m<10?'0':'')+m+':'+(x<10?'0':'')+x; }
var last = -1, beat = 0, baseMax = 0, started = Date.now();
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (!b) return;
  var c = +b.value || 0, t = +b.max || 0;
  if (!baseMax) {
    if (t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t; else return;
  }
  if (t !== baseMax) { p.SetVar('LiveDot', '○'); last = -1; return; }   /* a layer's timeline: keep base time */
  var d = c - last, playing = last >= 0 && d > 0 && d < 1500 && c < t;
  last = c;
  beat = (beat + 1) % 4;
  p.SetVar('TimeLabel', f(c/1000) + ' / ' + f(t/1000));
  p.SetVar('LiveDot', playing && beat < 2 ? '●' : '○');
}
if (window.__timeLabelTimer) clearInterval(window.__timeLabelTimer);
p.SetVar('TimeLabel', '00:00 / 00:00');
tick();
window.__timeLabelTimer = setInterval(tick, 250);
}

window.Script91 = function()
{
  var p = GetPlayer(), K = 39, N = 48, KEY = '';
var baseMax = 0, frac = 0, started = Date.now();
function el(){ return document.querySelector('.slide-object[data-acc-text^="Progress Fill"]'); }
function draw(v){
  var e = el(), cut = (100 - v) + '%';
  if (e) { e.style.clipPath = 'inset(' + cut + ' 0 0 0 round 9px)'; e.style.webkitClipPath = e.style.clipPath; return; }
  try { var o = object(KEY); if (!o.__h) { o.__h = o.height; o.__b = o.y + o.height; }
        var h = Math.max(0.01, o.__h * v / 100); o.height = h; o.y = o.__b - h; } catch (err) {}
}
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (b) {
    var c = +b.value || 0, t = +b.max || 0;
    if (!baseMax && t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t;
    if (baseMax && t === baseMax) frac = Math.min(1, c / t);      /* base timeline only, not layers */
  }
  var v = N > 1 ? Math.min(100, Math.floor(100 * (K + frac) / (N - 1) + 1e-9)) : 100;
  var best = Math.max(+p.GetVar('LectureProgress') || 0, v);
  if (best !== +p.GetVar('LectureProgress')) p.SetVar('LectureProgress', best);
  p.SetVar('ProgressLabel', best + '%');
  draw(best);
}
if (window.__progressTimer) clearInterval(window.__progressTimer);
tick();
window.__progressTimer = setInterval(tick, 250);
}

window.Script92 = function()
{
  var p = GetPlayer();
function f(s){ s = Math.max(0, Math.floor(s)); var m = Math.floor(s/60), x = s%60; return (m<10?'0':'')+m+':'+(x<10?'0':'')+x; }
var last = -1, beat = 0, baseMax = 0, started = Date.now();
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (!b) return;
  var c = +b.value || 0, t = +b.max || 0;
  if (!baseMax) {
    if (t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t; else return;
  }
  if (t !== baseMax) { p.SetVar('LiveDot', '○'); last = -1; return; }   /* a layer's timeline: keep base time */
  var d = c - last, playing = last >= 0 && d > 0 && d < 1500 && c < t;
  last = c;
  beat = (beat + 1) % 4;
  p.SetVar('TimeLabel', f(c/1000) + ' / ' + f(t/1000));
  p.SetVar('LiveDot', playing && beat < 2 ? '●' : '○');
}
if (window.__timeLabelTimer) clearInterval(window.__timeLabelTimer);
p.SetVar('TimeLabel', '00:00 / 00:00');
tick();
window.__timeLabelTimer = setInterval(tick, 250);
}

window.Script93 = function()
{
  var p = GetPlayer(), K = 40, N = 48, KEY = '';
var baseMax = 0, frac = 0, started = Date.now();
function el(){ return document.querySelector('.slide-object[data-acc-text^="Progress Fill"]'); }
function draw(v){
  var e = el(), cut = (100 - v) + '%';
  if (e) { e.style.clipPath = 'inset(' + cut + ' 0 0 0 round 9px)'; e.style.webkitClipPath = e.style.clipPath; return; }
  try { var o = object(KEY); if (!o.__h) { o.__h = o.height; o.__b = o.y + o.height; }
        var h = Math.max(0.01, o.__h * v / 100); o.height = h; o.y = o.__b - h; } catch (err) {}
}
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (b) {
    var c = +b.value || 0, t = +b.max || 0;
    if (!baseMax && t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t;
    if (baseMax && t === baseMax) frac = Math.min(1, c / t);      /* base timeline only, not layers */
  }
  var v = N > 1 ? Math.min(100, Math.floor(100 * (K + frac) / (N - 1) + 1e-9)) : 100;
  var best = Math.max(+p.GetVar('LectureProgress') || 0, v);
  if (best !== +p.GetVar('LectureProgress')) p.SetVar('LectureProgress', best);
  p.SetVar('ProgressLabel', best + '%');
  draw(best);
}
if (window.__progressTimer) clearInterval(window.__progressTimer);
tick();
window.__progressTimer = setInterval(tick, 250);
}

window.Script94 = function()
{
  var p = GetPlayer();
function f(s){ s = Math.max(0, Math.floor(s)); var m = Math.floor(s/60), x = s%60; return (m<10?'0':'')+m+':'+(x<10?'0':'')+x; }
var last = -1, beat = 0, baseMax = 0, started = Date.now();
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (!b) return;
  var c = +b.value || 0, t = +b.max || 0;
  if (!baseMax) {
    if (t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t; else return;
  }
  if (t !== baseMax) { p.SetVar('LiveDot', '○'); last = -1; return; }   /* a layer's timeline: keep base time */
  var d = c - last, playing = last >= 0 && d > 0 && d < 1500 && c < t;
  last = c;
  beat = (beat + 1) % 4;
  p.SetVar('TimeLabel', f(c/1000) + ' / ' + f(t/1000));
  p.SetVar('LiveDot', playing && beat < 2 ? '●' : '○');
}
if (window.__timeLabelTimer) clearInterval(window.__timeLabelTimer);
p.SetVar('TimeLabel', '00:00 / 00:00');
tick();
window.__timeLabelTimer = setInterval(tick, 250);
}

window.Script95 = function()
{
  var p = GetPlayer(), K = 41, N = 48, KEY = '';
var baseMax = 0, frac = 0, started = Date.now();
function el(){ return document.querySelector('.slide-object[data-acc-text^="Progress Fill"]'); }
function draw(v){
  var e = el(), cut = (100 - v) + '%';
  if (e) { e.style.clipPath = 'inset(' + cut + ' 0 0 0 round 9px)'; e.style.webkitClipPath = e.style.clipPath; return; }
  try { var o = object(KEY); if (!o.__h) { o.__h = o.height; o.__b = o.y + o.height; }
        var h = Math.max(0.01, o.__h * v / 100); o.height = h; o.y = o.__b - h; } catch (err) {}
}
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (b) {
    var c = +b.value || 0, t = +b.max || 0;
    if (!baseMax && t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t;
    if (baseMax && t === baseMax) frac = Math.min(1, c / t);      /* base timeline only, not layers */
  }
  var v = N > 1 ? Math.min(100, Math.floor(100 * (K + frac) / (N - 1) + 1e-9)) : 100;
  var best = Math.max(+p.GetVar('LectureProgress') || 0, v);
  if (best !== +p.GetVar('LectureProgress')) p.SetVar('LectureProgress', best);
  p.SetVar('ProgressLabel', best + '%');
  draw(best);
}
if (window.__progressTimer) clearInterval(window.__progressTimer);
tick();
window.__progressTimer = setInterval(tick, 250);
}

window.Script96 = function()
{
  var p = GetPlayer();
function f(s){ s = Math.max(0, Math.floor(s)); var m = Math.floor(s/60), x = s%60; return (m<10?'0':'')+m+':'+(x<10?'0':'')+x; }
var last = -1, beat = 0, baseMax = 0, started = Date.now();
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (!b) return;
  var c = +b.value || 0, t = +b.max || 0;
  if (!baseMax) {
    if (t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t; else return;
  }
  if (t !== baseMax) { p.SetVar('LiveDot', '○'); last = -1; return; }   /* a layer's timeline: keep base time */
  var d = c - last, playing = last >= 0 && d > 0 && d < 1500 && c < t;
  last = c;
  beat = (beat + 1) % 4;
  p.SetVar('TimeLabel', f(c/1000) + ' / ' + f(t/1000));
  p.SetVar('LiveDot', playing && beat < 2 ? '●' : '○');
}
if (window.__timeLabelTimer) clearInterval(window.__timeLabelTimer);
p.SetVar('TimeLabel', '00:00 / 00:00');
tick();
window.__timeLabelTimer = setInterval(tick, 250);
}

window.Script97 = function()
{
  var p = GetPlayer(), K = 42, N = 48, KEY = '';
var baseMax = 0, frac = 0, started = Date.now();
function el(){ return document.querySelector('.slide-object[data-acc-text^="Progress Fill"]'); }
function draw(v){
  var e = el(), cut = (100 - v) + '%';
  if (e) { e.style.clipPath = 'inset(' + cut + ' 0 0 0 round 9px)'; e.style.webkitClipPath = e.style.clipPath; return; }
  try { var o = object(KEY); if (!o.__h) { o.__h = o.height; o.__b = o.y + o.height; }
        var h = Math.max(0.01, o.__h * v / 100); o.height = h; o.y = o.__b - h; } catch (err) {}
}
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (b) {
    var c = +b.value || 0, t = +b.max || 0;
    if (!baseMax && t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t;
    if (baseMax && t === baseMax) frac = Math.min(1, c / t);      /* base timeline only, not layers */
  }
  var v = N > 1 ? Math.min(100, Math.floor(100 * (K + frac) / (N - 1) + 1e-9)) : 100;
  var best = Math.max(+p.GetVar('LectureProgress') || 0, v);
  if (best !== +p.GetVar('LectureProgress')) p.SetVar('LectureProgress', best);
  p.SetVar('ProgressLabel', best + '%');
  draw(best);
}
if (window.__progressTimer) clearInterval(window.__progressTimer);
tick();
window.__progressTimer = setInterval(tick, 250);
}

window.Script98 = function()
{
  var p = GetPlayer();
function f(s){ s = Math.max(0, Math.floor(s)); var m = Math.floor(s/60), x = s%60; return (m<10?'0':'')+m+':'+(x<10?'0':'')+x; }
var last = -1, beat = 0, baseMax = 0, started = Date.now();
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (!b) return;
  var c = +b.value || 0, t = +b.max || 0;
  if (!baseMax) {
    if (t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t; else return;
  }
  if (t !== baseMax) { p.SetVar('LiveDot', '○'); last = -1; return; }   /* a layer's timeline: keep base time */
  var d = c - last, playing = last >= 0 && d > 0 && d < 1500 && c < t;
  last = c;
  beat = (beat + 1) % 4;
  p.SetVar('TimeLabel', f(c/1000) + ' / ' + f(t/1000));
  p.SetVar('LiveDot', playing && beat < 2 ? '●' : '○');
}
if (window.__timeLabelTimer) clearInterval(window.__timeLabelTimer);
p.SetVar('TimeLabel', '00:00 / 00:00');
tick();
window.__timeLabelTimer = setInterval(tick, 250);
}

window.Script99 = function()
{
  var p = GetPlayer(), K = 43, N = 48, KEY = '';
var baseMax = 0, frac = 0, started = Date.now();
function el(){ return document.querySelector('.slide-object[data-acc-text^="Progress Fill"]'); }
function draw(v){
  var e = el(), cut = (100 - v) + '%';
  if (e) { e.style.clipPath = 'inset(' + cut + ' 0 0 0 round 9px)'; e.style.webkitClipPath = e.style.clipPath; return; }
  try { var o = object(KEY); if (!o.__h) { o.__h = o.height; o.__b = o.y + o.height; }
        var h = Math.max(0.01, o.__h * v / 100); o.height = h; o.y = o.__b - h; } catch (err) {}
}
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (b) {
    var c = +b.value || 0, t = +b.max || 0;
    if (!baseMax && t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t;
    if (baseMax && t === baseMax) frac = Math.min(1, c / t);      /* base timeline only, not layers */
  }
  var v = N > 1 ? Math.min(100, Math.floor(100 * (K + frac) / (N - 1) + 1e-9)) : 100;
  var best = Math.max(+p.GetVar('LectureProgress') || 0, v);
  if (best !== +p.GetVar('LectureProgress')) p.SetVar('LectureProgress', best);
  p.SetVar('ProgressLabel', best + '%');
  draw(best);
}
if (window.__progressTimer) clearInterval(window.__progressTimer);
tick();
window.__progressTimer = setInterval(tick, 250);
}

window.Script100 = function()
{
  var p = GetPlayer();
function f(s){ s = Math.max(0, Math.floor(s)); var m = Math.floor(s/60), x = s%60; return (m<10?'0':'')+m+':'+(x<10?'0':'')+x; }
var last = -1, beat = 0, baseMax = 0, started = Date.now();
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (!b) return;
  var c = +b.value || 0, t = +b.max || 0;
  if (!baseMax) {
    if (t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t; else return;
  }
  if (t !== baseMax) { p.SetVar('LiveDot', '○'); last = -1; return; }   /* a layer's timeline: keep base time */
  var d = c - last, playing = last >= 0 && d > 0 && d < 1500 && c < t;
  last = c;
  beat = (beat + 1) % 4;
  p.SetVar('TimeLabel', f(c/1000) + ' / ' + f(t/1000));
  p.SetVar('LiveDot', playing && beat < 2 ? '●' : '○');
}
if (window.__timeLabelTimer) clearInterval(window.__timeLabelTimer);
p.SetVar('TimeLabel', '00:00 / 00:00');
tick();
window.__timeLabelTimer = setInterval(tick, 250);
}

window.Script101 = function()
{
  var p = GetPlayer(), K = 44, N = 48, KEY = '';
var baseMax = 0, frac = 0, started = Date.now();
function el(){ return document.querySelector('.slide-object[data-acc-text^="Progress Fill"]'); }
function draw(v){
  var e = el(), cut = (100 - v) + '%';
  if (e) { e.style.clipPath = 'inset(' + cut + ' 0 0 0 round 9px)'; e.style.webkitClipPath = e.style.clipPath; return; }
  try { var o = object(KEY); if (!o.__h) { o.__h = o.height; o.__b = o.y + o.height; }
        var h = Math.max(0.01, o.__h * v / 100); o.height = h; o.y = o.__b - h; } catch (err) {}
}
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (b) {
    var c = +b.value || 0, t = +b.max || 0;
    if (!baseMax && t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t;
    if (baseMax && t === baseMax) frac = Math.min(1, c / t);      /* base timeline only, not layers */
  }
  var v = N > 1 ? Math.min(100, Math.floor(100 * (K + frac) / (N - 1) + 1e-9)) : 100;
  var best = Math.max(+p.GetVar('LectureProgress') || 0, v);
  if (best !== +p.GetVar('LectureProgress')) p.SetVar('LectureProgress', best);
  p.SetVar('ProgressLabel', best + '%');
  draw(best);
}
if (window.__progressTimer) clearInterval(window.__progressTimer);
tick();
window.__progressTimer = setInterval(tick, 250);
}

window.Script102 = function()
{
  var p = GetPlayer();
function f(s){ s = Math.max(0, Math.floor(s)); var m = Math.floor(s/60), x = s%60; return (m<10?'0':'')+m+':'+(x<10?'0':'')+x; }
var last = -1, beat = 0, baseMax = 0, started = Date.now();
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (!b) return;
  var c = +b.value || 0, t = +b.max || 0;
  if (!baseMax) {
    if (t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t; else return;
  }
  if (t !== baseMax) { p.SetVar('LiveDot', '○'); last = -1; return; }   /* a layer's timeline: keep base time */
  var d = c - last, playing = last >= 0 && d > 0 && d < 1500 && c < t;
  last = c;
  beat = (beat + 1) % 4;
  p.SetVar('TimeLabel', f(c/1000) + ' / ' + f(t/1000));
  p.SetVar('LiveDot', playing && beat < 2 ? '●' : '○');
}
if (window.__timeLabelTimer) clearInterval(window.__timeLabelTimer);
p.SetVar('TimeLabel', '00:00 / 00:00');
tick();
window.__timeLabelTimer = setInterval(tick, 250);
}

window.Script103 = function()
{
  var p = GetPlayer(), K = 45, N = 48, KEY = '';
var baseMax = 0, frac = 0, started = Date.now();
function el(){ return document.querySelector('.slide-object[data-acc-text^="Progress Fill"]'); }
function draw(v){
  var e = el(), cut = (100 - v) + '%';
  if (e) { e.style.clipPath = 'inset(' + cut + ' 0 0 0 round 9px)'; e.style.webkitClipPath = e.style.clipPath; return; }
  try { var o = object(KEY); if (!o.__h) { o.__h = o.height; o.__b = o.y + o.height; }
        var h = Math.max(0.01, o.__h * v / 100); o.height = h; o.y = o.__b - h; } catch (err) {}
}
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (b) {
    var c = +b.value || 0, t = +b.max || 0;
    if (!baseMax && t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t;
    if (baseMax && t === baseMax) frac = Math.min(1, c / t);      /* base timeline only, not layers */
  }
  var v = N > 1 ? Math.min(100, Math.floor(100 * (K + frac) / (N - 1) + 1e-9)) : 100;
  var best = Math.max(+p.GetVar('LectureProgress') || 0, v);
  if (best !== +p.GetVar('LectureProgress')) p.SetVar('LectureProgress', best);
  p.SetVar('ProgressLabel', best + '%');
  draw(best);
}
if (window.__progressTimer) clearInterval(window.__progressTimer);
tick();
window.__progressTimer = setInterval(tick, 250);
}

window.Script104 = function()
{
  var p = GetPlayer();
function f(s){ s = Math.max(0, Math.floor(s)); var m = Math.floor(s/60), x = s%60; return (m<10?'0':'')+m+':'+(x<10?'0':'')+x; }
var last = -1, beat = 0, baseMax = 0, started = Date.now();
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (!b) return;
  var c = +b.value || 0, t = +b.max || 0;
  if (!baseMax) {
    if (t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t; else return;
  }
  if (t !== baseMax) { p.SetVar('LiveDot', '○'); last = -1; return; }   /* a layer's timeline: keep base time */
  var d = c - last, playing = last >= 0 && d > 0 && d < 1500 && c < t;
  last = c;
  beat = (beat + 1) % 4;
  p.SetVar('TimeLabel', f(c/1000) + ' / ' + f(t/1000));
  p.SetVar('LiveDot', playing && beat < 2 ? '●' : '○');
}
if (window.__timeLabelTimer) clearInterval(window.__timeLabelTimer);
p.SetVar('TimeLabel', '00:00 / 00:00');
tick();
window.__timeLabelTimer = setInterval(tick, 250);
}

window.Script105 = function()
{
  var p = GetPlayer(), K = 46, N = 48, KEY = '';
var baseMax = 0, frac = 0, started = Date.now();
function el(){ return document.querySelector('.slide-object[data-acc-text^="Progress Fill"]'); }
function draw(v){
  var e = el(), cut = (100 - v) + '%';
  if (e) { e.style.clipPath = 'inset(' + cut + ' 0 0 0 round 9px)'; e.style.webkitClipPath = e.style.clipPath; return; }
  try { var o = object(KEY); if (!o.__h) { o.__h = o.height; o.__b = o.y + o.height; }
        var h = Math.max(0.01, o.__h * v / 100); o.height = h; o.y = o.__b - h; } catch (err) {}
}
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (b) {
    var c = +b.value || 0, t = +b.max || 0;
    if (!baseMax && t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t;
    if (baseMax && t === baseMax) frac = Math.min(1, c / t);      /* base timeline only, not layers */
  }
  var v = N > 1 ? Math.min(100, Math.floor(100 * (K + frac) / (N - 1) + 1e-9)) : 100;
  var best = Math.max(+p.GetVar('LectureProgress') || 0, v);
  if (best !== +p.GetVar('LectureProgress')) p.SetVar('LectureProgress', best);
  p.SetVar('ProgressLabel', best + '%');
  draw(best);
}
if (window.__progressTimer) clearInterval(window.__progressTimer);
tick();
window.__progressTimer = setInterval(tick, 250);
}

window.Script106 = function()
{
  var p = GetPlayer();
function f(s){ s = Math.max(0, Math.floor(s)); var m = Math.floor(s/60), x = s%60; return (m<10?'0':'')+m+':'+(x<10?'0':'')+x; }
var last = -1, beat = 0, baseMax = 0, started = Date.now();
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (!b) return;
  var c = +b.value || 0, t = +b.max || 0;
  if (!baseMax) {
    if (t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t; else return;
  }
  if (t !== baseMax) { p.SetVar('LiveDot', '○'); last = -1; return; }   /* a layer's timeline: keep base time */
  var d = c - last, playing = last >= 0 && d > 0 && d < 1500 && c < t;
  last = c;
  beat = (beat + 1) % 4;
  p.SetVar('TimeLabel', f(c/1000) + ' / ' + f(t/1000));
  p.SetVar('LiveDot', playing && beat < 2 ? '●' : '○');
}
if (window.__timeLabelTimer) clearInterval(window.__timeLabelTimer);
p.SetVar('TimeLabel', '00:00 / 00:00');
tick();
window.__timeLabelTimer = setInterval(tick, 250);
}

window.Script107 = function()
{
  var p = GetPlayer(), K = 47, N = 48, KEY = '';
var baseMax = 0, frac = 0, started = Date.now();
function el(){ return document.querySelector('.slide-object[data-acc-text^="Progress Fill"]'); }
function draw(v){
  var e = el(), cut = (100 - v) + '%';
  if (e) { e.style.clipPath = 'inset(' + cut + ' 0 0 0 round 9px)'; e.style.webkitClipPath = e.style.clipPath; return; }
  try { var o = object(KEY); if (!o.__h) { o.__h = o.height; o.__b = o.y + o.height; }
        var h = Math.max(0.01, o.__h * v / 100); o.height = h; o.y = o.__b - h; } catch (err) {}
}
function tick(){
  var b = document.querySelector('input[data-ref="progressBar"]') || document.querySelector('.cs-seekbar input[type=range]');
  if (b) {
    var c = +b.value || 0, t = +b.max || 0;
    if (!baseMax && t > 0 && (c < 1500 || Date.now() - started > 2000)) baseMax = t;
    if (baseMax && t === baseMax) frac = Math.min(1, c / t);      /* base timeline only, not layers */
  }
  var v = N > 1 ? Math.min(100, Math.floor(100 * (K + frac) / (N - 1) + 1e-9)) : 100;
  var best = Math.max(+p.GetVar('LectureProgress') || 0, v);
  if (best !== +p.GetVar('LectureProgress')) p.SetVar('LectureProgress', best);
  p.SetVar('ProgressLabel', best + '%');
  draw(best);
}
if (window.__progressTimer) clearInterval(window.__progressTimer);
tick();
window.__progressTimer = setInterval(tick, 250);
}

};
