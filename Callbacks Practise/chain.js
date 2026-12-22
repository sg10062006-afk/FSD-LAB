function multiplyByTwo(num, callback) {
  const result = num * 2;
  callback(result);
}

function subtractThree(num, callback) {
  const result = num - 3;
  callback(result);
}

function addTen(num, callback) {
  const result = num + 10;
  callback(result);
}

multiplyByTwo(5, (step1) => {
  subtractThree(step1, (step2) => {
    addTen(step2, (finalResult) => {
      console.log(`Final Result: ${finalResult}`);
    });
  });
});
