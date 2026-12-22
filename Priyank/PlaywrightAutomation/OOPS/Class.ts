// /*

// OOPS Concept ---

// // Class and Object

// // oops - Object oriented programming system
// {}

// class className{

// }

// -- Inheritance
// -- Encapsulation
// -- Abstraction
// -- Polymorphism

// // class --- Blueprint which contains methods, variables, constructor
// class --- block
// which contains -{ }
// {} -- jiske andr sare methods hote hai

// // jb koi method {} bahar hota hai use hum function bol dete hai aur agr iske andr to use method keh dete h

// JAVA -- access_specifier modifer returntype method_name
// public static void method1(){}

// TS/JS -- access_specifier modifer method_name returntype
// public static method1 (){
// }

// // JS syntax ---- Access specifier -- Modifier Name(): returntype{

// }

// // public non static Login():void{
// }

// // if we write like - Login():void{

// // by default specifier is public
// // by default modifier is non static

// // Access Specifier -- mera method kaha kaha use ho skta hai --- Only for TS not in JS
// in JS by default it will be public only
// -- public extends
// -- private
// -- protected  -- extends

// public --- it can be access anywhere
// - class 1 - method A
// - class 2 - we can use method A here too without inheritance concept

// private --- it can not be access anywhere

// protected --- it can be use only by Inheritance outside the class (Extends keyword)

// // obj create krte h phle
// login.f1()
// eg ---

// class Login{

//  static F1(){

// }
// public loginpage():void{

// }

// }

// -- Modifier
// - Static -- when we want to call method by name
// - Non static -- when we don't want to call method by name

// */

// class LoginPage {
//   static login() {
//     console.log("Public login method");
//   }
// }

// //LoginPage.login() // outside the class -- classname.method

// class home {
//   hp() {
//     LoginPage.login();
//   }
// }

// const homePage = new home();
// homePage.hp();

// class newone {
//   static newone() {
//     // all access specifier not working in JS

//     console.log("Protected method");
//   }
// }

class New {
  public static method1() {
    console.log("method1");
  }

  public method2() {
    console.log("method2");
  }

  private static method3() {
    console.log("method3");
  }

  private method4() {
    console.log("method4");
  }

  protected static method5() {
    console.log("method5");
  }

  protected method6() {
    console.log("method6");
  }

  // how to call pvt method -

  public static methodToCallPrivate() {
    this.method3();
  }
}

// how to call public static and non static

New.method1();

const ab = new New();
ab.method2();

//pvt

New.methodToCallPrivate();

//Protected ?? --- through Inhertitance (use extends keyword)

class new2 extends New {
  public newMethod() {
    this.method6();
  }
}

const ac = new new2();
ac.newMethod();

////////////////////////////////////////////////////

class ConstructorNew {
  public a: number;
  public b: number;
  constructor(a1: number, b1: number) {
    this.a = a1;
    this.b = b1;
    console.log("Constructor");
  }

  abc1() {
    return this.a + this.b;
  }
}

const ll = new ConstructorNew(10, 20);
console.log(ll.abc1());

////////////////////////////////////////////

//super

class ABCD {
  constructor() {
    console.log("1st Constructor");
  }
  methodN() {
    console.log("1st Method");
  }
}

class ABCD1 extends ABCD {
  constructor() {
    super();
    console.log("2nd Constructor");
  }
  methodN() {
    super.methodN();
    console.log("2nd Method");
  }
}

const h = new ABCD1();
h.methodN();
