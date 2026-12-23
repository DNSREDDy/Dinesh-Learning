import { myName, getStudent } from './TsBasics';
// import * as appModule from './TsBasics';

abstract class Address {
  protected dNo: string;
  protected street: string;
  protected city: string;

  constructor(stdDno: string, stdStreet: string, stdCity: string) {
    this.dNo = stdDno;
    this.street = stdStreet;
    this.city = stdCity;
  }
  abstract getAddress(): string;
}

class Student extends Address {
  //By default, all class members are public. In Ts, public , private , protected access modifiers are exist.
  //Data members which are declared in class and outside of methods.
  //Data members are initialized at the time of declaration (OR) in the constructor
  private sNo: number;
  //protected members are accessed  by inheritance.(extends)

  protected sName: string;
  private sCourse: string;
  static studentsCount: number = 0;

  constructor(
    stdNo: number,
    stdName: string,
    stdCourse: string,
    stdDno: string,
    stdStreet: string,
    stdCity: string
  ) {
    super(stdDno, stdStreet, stdCity);
    (this.sNo = stdNo), (this.sName = stdName), (this.sCourse = stdCourse);
    //If it is not a static property, It always incremented as 1
    //Student count is incremented everytime at the time of object creation
    Student.studentsCount++;
  }

  get _sNo(): number {
    return this.sNo;
  }
  set _sNo(stdSno: number) {
    this.sNo = stdSno;
  }

  //Inside a class, function keyword is not used to create a function
  getStudentDatails(): string {
    //return this.sNo + " " + this.sName + " " +this.sCourse;
    return `${this.sNo} - ${this.sName} - ${this.sCourse}`;
  }

  static getStudentsCount(): string {
    return `Students Count is ${Student.studentsCount}`;
  }

  getAddress(): string {
    return `Student Address: ${this.dNo} , ${this.street} , ${this.city}`;
  }
}

class Marks extends Student {
  private sub1: number;
  private sub2: number;
  private sub3: number;

  //When create object for child class, first parent class constructor will be called.
  //For parent class constructor, child class will pass the parameters to parent.
  //So, parent class params have to declare in the child class constructor to pass.
  constructor(
    stdNo: number,
    stdName: string,
    stdCourse: string,
    stdDno: string,
    stdStreet: string,
    stdCity: string,
    sub1: number,
    sub2: number,
    sub3: number
  ) {
    //super keyword is used to call parent class members
    super(stdNo, stdName, stdCourse, stdDno, stdStreet, stdCity);
    this.sub1 = sub1;
    this.sub2 = sub2;
    this.sub3 = sub3;
  }
  override getStudentDatails(): string {
    return `${super.getStudentDatails()} => ${
      this.sub1 + this.sub2 + this.sub3
    }`;
  }
}

let MyMarks = new Marks(
  101,
  'Dinesh',
  'B.Tech',
  '73 / A',
  'Jubilee Hills',
  'Hyderabad',
  99,
  98,
  78
);
//when create object for child class which having the same methods as in parent class,
//child class methods will be called.
console.log(MyMarks.getStudentDatails());
MyMarks._sNo = 150; //Calling setter()
console.log(MyMarks.getStudentDatails());
let mySno = MyMarks._sNo; //Calling getter();
console.log(mySno);
console.log(Student.getStudentsCount());
console.log(MyMarks.getAddress());

let Shiva = new Marks(
  101,
  'Shiva',
  'B.Tech',
  '1-44',
  'Banaganapalli',
  'Kurnool',
  96,
  97,
  78
);
console.log(Shiva.getStudentDatails());
console.log(Student.getStudentsCount());
console.log(Shiva.getAddress());
//console.log(Shiva.getStudentCount());

//===========================================================================================
//===========================================================================================
//===========================================================================================
//===========================================================================================
//                  INTERFACES

interface IBook {
  bNo: number;
  bName: string;
  bCost: number;

  getBookCost(bookNo: number): number;
}

interface IBookDetails extends IBook {
  bAuthor: string;
  bPublisher: string;
}

class Library implements IBookDetails {
  bNo: number;
  bName: string;
  bCost: number;
  bAuthor: string;
  bPublisher: string;
  noOfCopies: number;
  constructor(
    bookNo: number,
    bookName: string,
    bkCost: number,
    bkAuthor: string,
    bkPublisher: string,
    bkCopies: number
  ) {
    this.bNo = bookNo;
    this.bName = bookName;
    this.bCost = bkCost;
    this.bAuthor = bkAuthor;
    this.bPublisher = bkPublisher;
    this.noOfCopies = bkCopies;
  }

  getBookDetails(): {
    bookNo: number;
    bookName: string;
    bookCost: number;
    bookAuthor: string;
    bookPublisher: string;
    bookCopies: number;
  } {
    return {
      bookNo: this.bNo,
      bookName: this.bName,
      bookCost: this.bCost,
      bookAuthor: this.bAuthor,
      bookPublisher: this.bPublisher,
      bookCopies: this.noOfCopies,
    };
  }

  getBookCost(bookNo: number): number {
    if (bookNo == this.bNo) return this.bCost;
    else return -1;
  }
}

let bookLibrary = new Library(101, 'Angular', 2000, 'Author', 'Google', 10);
console.log(bookLibrary.getBookDetails());
console.log(bookLibrary.getBookCost(101));

//===========================================================================================
//===========================================================================================
//===========================================================================================
//===========================================================================================
//                  EXCEPTION HANDLING
try {
  throw new Error('Something bad happened');
  //console.log(result);
} catch (error) {
  console.log(error);
}

//===========================================================================================
//typeof operator is used to find the type of variable

let stdId: string | number;
stdId = 2007;
stdId = 'WSIND2007';
function typeOfStdId(sId: string | number) {
  if (typeof sId == 'number') {
    return 'Student Id is of type number';
  } else if (typeof sId == 'string') {
    return 'Student ID is of type string';
  }
  throw new Error(`Student ID is neither string nor number`);
}
console.log(typeOfStdId(stdId));

//===========================================================================================
//Type casting is needed when datatype of variable is unknown.

let sId: unknown = '2007';
//console.log(sId.length);//It not showing the suggestions for string methods

let sId1: unknown = 'WSIND2007';
let stdLen1 = (<string>sId).length;
let stdLen2 = (sId as string).length;
console.log(stdLen1, stdLen2);

//===========================================================================================
//Modules: used to use the variables, functions , classes , interfaces
//         from one file to another file using export and import keywords.
// Use 'export' keyword infront of functions that are used to export
// export let myName:string = "Dinesh";
//import { myName , getStudent } from "./TsBasics";

// //import * as appModule from './TsBasics';
// appModule.getStudent(); appModule.myName;

console.log(myName);
console.log(getStudent());
