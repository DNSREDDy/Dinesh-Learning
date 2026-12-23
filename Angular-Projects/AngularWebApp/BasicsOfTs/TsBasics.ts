//variable declaration
let sNo: number = 1000;
let average: number;
average = 73.45;
export let myName: string = 'Dinesh';
let attendance: boolean = true;

//const varaible is assigned at the time of declaration. can't change its value
const pincode: string = '518124';

//===========================================================================================
//===========================================================================================

//Declaration of an object
//syntax:  let variablename =  { }; variablename = { key : value, key:value };

let stdDetails1: object;
let stdDetails = {};
stdDetails = { stdId: 100, stdName: 'Dinesh', result: true };

let empDetails: { empId: number; empName: string; empStatus: boolean } = {
  empId: 200,
  empName: 'Dinesh',
  empStatus: true,
};

//Accessing object
console.log(stdDetails);
console.log(empDetails.empName);

//===========================================================================================
//===========================================================================================

//ARRAYS DECLARATION
let custIds: number[] = [];
custIds = [101, 102, 103, -104];
for (let i = 0; i < custIds.length; i++) {
  const cIds = custIds[i];
  if (i == 2) {
    // break;//stops execution from the 2nd index element. i.e, 102 , 103
    continue; // skips the 2nd index element and continues the flow
  }
  console.log(cIds);
}

let custNames: string[] = ['Dinesh', 'Shiva', 'Mukesh'];
custNames.forEach((cNames) => {
  console.log(cNames);
});

//                          ARRAY METHODS
//(1). map(): It iterates an array and returns an array

let customerIds: number[] = custIds.map(function (
  value: number,
  index: number
) {
  return value + 100;
});
console.log(customerIds);

//(2).reduce() method applies a function simultaneously against two values of the array
//as to reduce it to a single value.

let reducedValue = custIds.reduce(function (
  preValue: number,
  curValue: number,
  curIndex: number
) {
  return preValue + curValue;
});
console.log(reducedValue);

//(3).reduceRight(callback) : This method applies a function simultaneously against two values
// of the array (from right to left) to reduce it to a single value.
let reduceRightValue = custIds.reduceRight(function (
  preValue: number,
  curValue: number,
  curIndex: number
) {
  return preValue + curValue;
});
console.log(reduceRightValue);

//(4).filter() used to creates a new array with all elements
// that pass the test implemented by the provided function.

function isPositive(value: number, index: number, array: number[]) {
  if (value > 0) return value;
}
console.log(custIds.filter(isPositive));

//(5)array.every(callback): This method tests whether all the elements in an array
// pass the test implemented lby the provided function.
//If all elements pass the condition, It returns true else false.
console.log(custIds.every(isPositive));

//(6).array.sort(callback) -->arranges array elements in sorting orders.t will sort in descending order,
// with the condition b-a instead of a-b.
let nums: number[] = custIds.sort(function (a, b) {
  return b - a;
});
console.log(nums);

//===========================================================================================
//===========================================================================================
//enum DECLARATION:An enum is a group of named constant values. Enum stands for enumerated type.
// Syn:  enum enumname { namedconstants };

enum Cities {
  Hyderabad,
  Kurnool,
  Kakinada,
  Kadapa,
} //By default, Starts from zero and incremented by 1.
enum Months {
  Jan = 1,
  Feb,
  march,
  April,
  May,
  June,
} //Starts from 1 and incremented by 1
enum Status {
  Approved = 1,
  Rejected = 7,
  Cancelled = 3,
  Postponed,
}
//If value is not defined, It increments the previous value
let sttatus = 4;
switch (sttatus) {
  case Status.Approved:
    console.log('Approved');
    break;
  case Status.Rejected:
    console.log('Rejected');
    break;
  case Status.Cancelled:
    console.log('Cancelled');
    break;
  case Status.Postponed:
    console.log('Postponed');
    break;

  default:
    console.log('Status is not updated');
}

//===========================================================================================
//===========================================================================================
//                                  FUNCTIONS

//(1). FUNCTION WITH DEFAULT PARAMETERS:
//c is the optional parameter. Default value of d is 10. If d value is not passed,It takes default value.
//Req parameters are not defined after optional parameter.
//If return type is not specified, based on the return value, return type is decided.
function sumOfNumbers(
  a: number,
  b: number,
  c?: number,
  d: number = 10
): number {
  let res = c ? a + b + c - d : a + b - d;
  return res;
}
console.log(sumOfNumbers(10, 20, 30, 40));

// (2). FUNCTION WITH REST PARAMETER:
//If you want to pass zero or more arguments to a function, we can use rest parameter.
//Rest parameter should be specified at last in parameter list.
//Rest parameter type should be an array type.
//function functionname(… rest: datatype [ ] ) {}

function sumNumbers(...rest: number[]) {
  let sum = 0;
  for (let index = 0; index < rest.length; index++) {
    const element = rest[index];
    sum += element;
  }
  return sum;
}

console.log(sumNumbers(1, 2, 3, 4, 5, 6, 7, 8, 9, 10));

//function to return an array
function getMonths(): string[] {
  //return ["Jan" , "Feb" , "March"];
  return new Array('Jan', 'Feb', 'March');
}

//function to return an object
export function getStudent(): { sNo: number; sName: string } {
  return { sNo: 150, sName: 'Chiranjeevi' };
}

//Arrow functions
function sumOfNum(a: number, b: number): number {
  return a + b;
}
let sumByArrow1 = (a: number, b: number): number => {
  return a + b;
};
let sumByArrow2 = (a: number, b: number): number => a + b;
let sumByArrow3 = (a: number, b: number) => console.log(a + b);
