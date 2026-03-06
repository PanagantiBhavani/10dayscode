//let full_name;
//full_name=Radha;
//console.log(full_name);

//let full_name;
//full_name="Renuka";

//full_name="bhagyaSri";
//console.log(full_name);
//var last_name;
//last_name="J";
//last_name="R"
//console.log(last_name);
//const profession="webdeveloper";
//profession="software developer"
//console.log(profession);

//let num1=10;
//let num2="10";
//console.log(num1==num2);
//console.log(num1===num2);
//const num3=5;
//num3 > 3 ? console.log("True") : console.log("False")

//functions
//function greet(){
  //  console.log("Hello,Good Morning");
//}
//greet();

//let callFirstName=function(){
   // console.log("Hi");
//}
//callFirstName();
//
//let arrowfn=()=>{
  //  console.log("arrow function");
//}
//arrowfn();

//parameters and arguments
//function sum(a,b){
   // console.log(a,b);
//}
//sum(3,4);

//arrays
//let full_name;
//full_name="Renuka";

//full_name="bhagyaSri";
//console.log(full_name);
//var last_name;
//last_name="J";
//last_name="R"
//console.log(last_name);
//const profession="webdeveloper";
//profession="software developer"
//console.log(profession);

//let num1=10;
//let num2="10";
//console.log(num1==num2);
//console.log(num1===num2);
//const num3=5;
//num3 > 3 ? console.log("True") : console.log("False")

//functions
//function greet(){
  //  console.log("Hello,Good Morning");
//}
//greet();

//let callFirstName=function(){
   // console.log("Hi");
//}
//callFirstName();
//
//let arrowfn=()=>{
  //  console.log("arrow function");
//}
//arrowfn();

//parameters and arguments
//function sum(a,b){
  //  console.log(a,b);
//}
//sum(3,4);

//arrays
//let arr1=[1,"Hi",true]
//console.log(arr1);
//console.log(arr1[0]);
//arr1[0]="2";
//console.log(arr1[0]);

//methods
//let arr2 = [1,2,3,4,7,6];
//console.log(typeof arr2);
//arr2.push(5);
//arr2.pop();
//console.log(arr2);
//let newarr2=arr2.slice(1,4)
//arr2.slice(1, 4);
//console.log(newarr2);

//map method
//let arr3=[1,2,3,4,5,6];
//let newarray3=arr3.map((ele,index)=>{
//console.log(ele);
//return ele*2;
//});
//console.log(newarray3);

let arr2=[1,2,3,4,5,6];
//let newa=arr2.filter((ele,index)=>{
 // return ele<5;
//});
let newar=arr2.filter((ele,index)=>ele<5);
console.log(arr2);
let laptopObj = {
  name: "kavya",
  age: 25,
  cost: 50000,
  execution: () => {
    console.log("Obj is executed - index.js:147");
  },
};
console.log(laptopObj.name); //kavya
console.log(laptopObj["age - index.js:151"]); //25
console.log(laptopObj["cost - index.js:152"]); //50000
laptopObj.execution(); //Obj is executed

let arr4 = [1, 2, 3, 4, 5];
console.log(arr4.length);

for (let eachkey in laptopObj) {
  console.log(eachkey); //name,age,cost,execution
  console.log(laptopObj[eachkey]); //kavya,25,50000,function //[] notation
}

let arr5 = [1, 2, 3, 4, 5];
arr5.forEach((eachEle) => {
  console.log(eachEle); //1,2,3,4,5
});

let [firstvalue, secondvalue] = arr5;
console.log(firstvalue); //1
console.log(secondvalue); //2

//let [core] = laptopObj;

//template literals : it is a way to embed expressions in a string
let num3 = 1;
let num4 = 2;
console.log(`The sum of num3 and num4 is ${num3 + num4} - index.js:177`);

function sum(...nums) {
  console.log(nums); // [1, 2, 3, 4, 5]
}
sum(1, 5);