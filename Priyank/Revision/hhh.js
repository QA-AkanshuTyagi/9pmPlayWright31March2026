let food1 = "Fruits";
let food2 = "Vegetables";
let food3 = "Cheese";

const promise_abcd = Promise.any([food1, food2, food3]);

promise_abcd
  .then((final_result) => {
    console.log(final_result);
  })
  .catch((error) => {
    console.log(error);
  });
