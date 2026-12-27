const EventEmitter = require("events");

// Part 1: Custom EventEmitter with "greet" and "exit" events
const appEmitter = new EventEmitter();

appEmitter.on("greet", (name) => {
  console.log(`Hello, ${name}!`);
});

appEmitter.on("exit", (code) => {
  console.log(`Exit event received with code ${code}.`);
});

appEmitter.emit("greet", "Student");
appEmitter.emit("exit", 0);

// Part 2: Simulating a DOM-like button click with two listeners
const button = new EventEmitter();

button.on("click", () => {
  console.log("Listener 1: button clicked");
});

button.on("click", () => {
  console.log("Listener 2: update interface");
});

button.emit("click");

// Part 3: Event loop execution order demo
console.log("1. Synchronous start");

process.nextTick(() => {
  console.log("2. process.nextTick callback");
});

setTimeout(() => {
  console.log("3. setTimeout callback");
}, 0);

setImmediate(() => {
  console.log("4. setImmediate callback");
});

console.log("5. Synchronous end");
