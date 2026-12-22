class zz {
  sh() {
    console.log("happy");
  }
}
class zz1 extends zz {
  sh() {
    super.sh();
    console.log("happy me");
  }
}
const sup = new zz1();
sup.sh();
