//Q1 変数
let nickname = 'ごっしー';
let age = '28';
console.log('私のニックネームは'+nickname+'です。年齢は'+age+'歳です。');

//Q2 配列
let languages = ['JavaScript', 'PHP', 'Ruby', 'Python', 'Go'];
let template = `私の好きな言語は${languages[0]}です。次は${languages[3]}を勉強してみたいです。`;
console.log(template);

//Q3 オブジェクト
let user = {
  name: 'John',
  age: 26,
  bloodType: 'A',
  favorite: 'card',
};
console.log(user.age);

//Q4 配列 × オブジェクト
let playerList = [
  {
    name: 'John',
    age: 26,
    favorites: ['Card Game', 'Basket Ball', 'Programming'],
  },
  {
    name: 'Bob',
    age: 33,
    favorites: ['Tinder', 'The Legend of Zelda'],
  },
  {
    name: 'Michael',
    age: 22,
    favorites: ['Football', 'Smash Bros.'],
  },
];
console.log(playerList[1].favorites[1]);

//Q5 四則演算
console.log((playerList[0].age + playerList[1].age + playerList[2].age)/3);

//Q6 関数
function sayHello(){
  console.log('Hello');
}
sayHello();

const sayWorld = function(){
  console.log('World');
}
sayWorld();

//Q7 メソッド
user.birthday = '2000-09-27';
user.sayHello = function() {
    console.log('Hello!');
};
user.sayHello();

//Q8 引数
let calc = {};
calc.add = function(x, y){console.log(x+y);};
calc.add(3, 4);
calc.subtract = function(x, y){console.log(x-y);};
calc.subtract(15, 5);
calc.multiply = function(x, y){console.log(x*y);};
calc.multiply(7, 7);
calc.divide = function(x, y){console.log(x/y);};
calc.divide(20, 4);

//Q9 返り値
function remainder(x, y){
  return x % y ;
}
let result = remainder(5, 3);
console.log('5を3で割った余りは'+ result +'です。');

//Q10 スコープ
function foo() {
  let x = 1;
}
console.log(x);
//変数ｘはスコープが関数内でしか参照できないローカル変数のため、関数外で実行できない。