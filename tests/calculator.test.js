const add = require("../src/calculator");

test("adds two positive numbers", () => {
  expect(add(2, 3)).toBe(5);
});

test("adds a number and zero", () => {
  expect(add(7, 0)).toBe(7);
});

test("adds two different numbers", () => {
  expect(add(4, 9)).toBe(13);
});
