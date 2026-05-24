//Section2 変数
//変数let
let text = 'JavaScriptの練習';
console.log(text);

//letの再代入
text = 'JavaScriptをマスターした';
console.log(text);

//メリット：名前が付けられる（23がなんの値か一目で分かる）
let age = 23;
console.log(age)

//文字列の連結
let name = 'ジョニー';
let greet = '私は' + name + '！';
console.log(greet);

//テンプレートリテラル
let template = 'テンプレートリテラル';
let templateText = `これが${template}です。
${template}は改行もできます。`;
console.log(templateText);

//数列の四則演算
let num1 = 25;
let num2 = 2;
console.log(num1 + num2); //27が表示される

let number = 5;
number += 3; // number = number + 3と同じ（再代入）
console.log(number); //8が表示される

let increment = 0;
increment++; // increment += 1と同じ（インクリメント）
console.log(increment); //1が表示される

let decrement = 10;
decrement--; // decrement -= 1と同じ（デクリメント）
console.log(decrement); //9が表示される

//配列型
let names = ['John', 'Bob', 'Michael', 'Emma'];
console.log(names[0]); //Johnが表示される
console.log(names.length); //データの個数(4)が表示される

//オブジェクト型
let John = {
  name: 'John', // key（キー）: value（バリュー）
  age: 26,
  bloodType: 'A',
  favorite: 'card',
};
console.log(John.bloodType); //Aが表示される

//配列とオブジェクトのミックス
let vehicles = [
  { name: 'car', color: 'red', speed: 'normal' },
  { name: 'train', color: 'green', speed: 'fast' },
  { name: 'airplane', color: 'grey', speed: 'faster' },
];
console.log(vehicles [0].name); //carが表示される

let mix = {
  name: ['car', 'train', 'airplane'],
  color: ['red', 'green', 'grey']
}
console.log(mix.name[0]); //carが表示される

//データ型の確認方法（typeof演算子）
let one = '1';
let two = 2;
console.log('one →', typeof one, one); // one → string 1
console.log('two →', typeof two, two); // one → number 2

//Section3 関数
//関数の定義１
function getArea() {
  let radius = 2;
  let circle = radius * radius * 3.14;
  console.log('円の面積は' + circle + 'です');
}

//関数の定義２（無名関数）
const define = function() {
  return 'This is console in showConsole function!';
}

//関数の呼び出し
getArea();
define();

//引数
function getArea(radius) {
  let circle = radius * radius * 3.14;
  console.log('円の面積は' + circle + 'です');
}
getArea(5);

//返り値
function getArea(radius) {
  let circle = radius * radius * 3.14;
  return circle;
}
console.log('円の面積は' + getArea(5) + 'です');

//コールバック関数
function doFunc(callback) {
  console.log('doFuncが呼び出されました');
  callback();
}

function output() {
  console.log('コールバック関数が呼び出されました');
}

doFunc(output);

let Maria = {
  name: 'Maria',  // key（キー）: value（バリュー）
  age: 26,
  bloodType: 'A',
  favorite: 'card',
  sing: function() {
    console.log('LA~LA~LA~~~♪');
  }
};

Maria.sing();

//スコープ
let userAge = 0;  // 変数の定義を関数の外で行う（グローバル関数）
myFunc(); //再代入が実行

function myFunc() {
  userAge = 27;  // ここは再代入するように変更
  console.log(userAge); // => 27がConsoleに表示される
}

console.log(userAge); // => 27がConsoleに表示される

//Section4
//比較演算子
let val = 26;
console.log(val >= 20); //t
console.log(val === '26'); //f
console.log(val == '26'); //t
console.log('hello' === 'world'); //f