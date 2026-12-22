// in -- Object

let obj = {
  Name1: "Priyank",
  Name2: "QA 1",
  Name3: "QA 2",
  Name4: "QA 3",
};

for (let i = 0; i < 5; i++) {
  console.log(obj.Name1);
}

for (let new1 in obj) {
  console.log(new1, obj[new1]);
}

for (let new2 in obj) {
  if (obj[new2] === "QA 3") {
    console.log(new2);
  }
}
