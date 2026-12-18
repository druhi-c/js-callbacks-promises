# Division Using Promises

A simple JavaScript program that performs division using Promises.

## Files
- `index.html` - page structure
- `style.css` - basic styling
- `script.js` - the division logic
- `README.md` - this file

## How it works
- `divide` is an arrow function that takes two numbers and returns a Promise.
- If the second number is `0`, the Promise is rejected with the message "Division by zero is not allowed."
- Otherwise, the Promise is resolved with the result of the division.
- `.then()` handles both the result (first function) and the error (second function).

## How to run
1. Put all the files in the same folder.
2. Open `index.html` in a browser.
3. The output appears on the page and in the browser console (right click > Inspect > Console).

## Test cases
| Case | Output |
|------|--------|
| 10 / 2 | Result: 5 |
| 10 / 0 | Error: Division by zero is not allowed. |
| 25 / 5 | Result: 5 |
| 7 / 2 | Result: 3.5 |
| -20 / 4 | Result: -5 |
| 0 / 9 | Result: 0 |

## Sample output
```
Dividing 10 by 2...
Result: 5
Dividing 10 by 0...
Error: Division by zero is not allowed.
```