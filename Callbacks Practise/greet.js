function greet(name, callback) {
  const message = `Hello, ${name}!`;
  return callback(message);
}
const result = greet("Santhosh", (msg) => {
  return msg.toUpperCase();
});
console.log(result);
