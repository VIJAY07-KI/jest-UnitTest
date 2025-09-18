import "@testing-library/jest-dom"
import {render, fireEvent,screen} from "@testing-library/react"

function add(a: number, b: number): number {
  return a + b;
}

let message: string;





describe('add function', () => {
  it('add 2 and 3 is equal to 5', () => {
    expect(add(2, 3)).toBe(5);
  });

  it('add 5 and subtract -2 is 3', () => {
    expect(add(5, -2)).not.toBe(13);
  });
})
 test('object asssignment', () => {
  const data:any ={one:1}
  data["two"] = 2;
  expect(data).toEqual({one:1,two:2})
 })

  test('There is a "stop" in christoph', () => {
  expect("christoph").toMatch(/stop/)
 })

const getMessage = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("hello world");
    }, 500);
  });
};

test("getMessage returns 'hello world' after timeout", async () => {
  const result = await getMessage();
  expect(result).toBe("hello world");
});
