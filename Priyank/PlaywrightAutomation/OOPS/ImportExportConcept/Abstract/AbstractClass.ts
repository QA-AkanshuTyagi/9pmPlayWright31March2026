// abstract ----

abstract class Fruits {
  // abstract methods --- block define nahi karte

  abstract FName(name: string): string;

  // non abstract

  //Lname() {}
}
/// implement keyword will not work below, if above we have any non abstract methods enabled

class FruitsName extends Fruits {
  FName(name: string) {
    return name;
  }
}

const ii: Fruits = new FruitsName(); /// Type Casting
console.log(ii.FName("Apple"));
