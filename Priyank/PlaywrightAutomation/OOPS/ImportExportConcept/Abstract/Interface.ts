/*
Interface ------------

----- Abstract/Non abstract Methods store kar skte hai
- Non Abstract -- jisme body/block hota h {}
------- Implementation Hide
- Abstract -- without body

Abstraction -- Process --
Data --- hide
Implementation Body -- hide

Abstraction achieve through --
1.Abstract class
2.Interface

interface inter1{

add(a,b):number

sub(a,b):number


}

class cal implements inter1{
add(a,b):number{
return a+b
}

sub(a,b):number{
return a-b
}

}

const yy: inter1 = new cal()
console.log(yy.add(20,10))

*/

interface ss {
  // abstract method

  details(add: string, location: any): any;
}

class sss implements ss {
  // without implements bhi working hai ??????????
  // non abstracts method
  details(add: string, location: any) {
    return { add, location };
  }

  newMethod() {
    console.log("NEW Method");
  }
}

const ll: ss = new sss();
console.log(ll.details("NN", "DD"));

// Multiple Interface
// can we create interface with Same name ??

interface S1 {
  animal(name: string, counts: number): any;
}
interface S2 {
  Birds(name: string, counts: number): any;
}

class forest implements S1, S2 {
  animal(name: string, counts: number) {
    console.log(name + counts);
  }
  Birds(name: string, counts: number) {
    return { name, counts };
  }
}

const uu = new forest();
uu.animal("Tiger", 100);
console.log(uu.Birds("Peacock", 110));

//////////////////////////////////////////////////////////////////

interface Country {
  name1: string;
  countryname(name: string): string;
}

interface State {
  statename(name: string): string;
}

class CC implements Country, State {
  name1: string;

  constructor(ab: string) {
    this.name1 = ab;
    console.log(this.name1);
  }
  countryname(name: string) {
    return name;
  }

  statename(name: string) {
    return name;
  }
}

const hh: Country = new CC("Hi Team"); ///// type casting
console.log(hh.countryname("India"));

const hh1: State = new CC("Hi Team Again");
console.log(hh1.statename("UP"));

////////////////////////////////////////

// Multiple classes and one interface
// incase 10 abstract methods mentioned, if we will implements in clas then we need to call all methods??
// is it necessary?? or we can do it with another way??

interface AB1 {
  name(name: string): string;
  ABCD?(): any;
}

class Empl {
  emplName() {
    console.log("Priyank");
  }
}

class newdetails extends Empl implements AB1 {
  ABCD() {
    const kk = new newdetails();
    kk.emplName();
  }

  name(name: string) {
    return name;
  }
}

// const as = new newdetails();
// as.ABCD();

const as1: AB1 = new newdetails();
console.log(as1.name("Swati"));
as1.ABCD();
