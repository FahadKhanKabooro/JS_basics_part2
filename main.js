/*
                                  Section 1: JavaScript Basics (1–5)

1. JavaScript kya hoti hai?
JavaScript ek programming language hai jo web pages ko interactive banati hai.
Is se buttons, forms aur animations control kiye jate hain.

2. JavaScript ka use kaha hota hai?

Websites (interactive UI)
Games development
Mobile apps (React Native etc.)

3. Browser JavaScript ko kaise run karta hai?
Browser ke andar JavaScript engine hota hai (jaise Chrome ka V8), jo code ko read aur execute karta hai.

4. JavaScript compiled hai ya interpreted?
JavaScript traditionally interpreted language hai (modern engines JIT bhi use karte hain).

5. Hello World program:
*/
console.log("Hello World");

/**
                                            Section 2: Interpreter vs Compiler (6–10)

6. Interpreter kya hota hai?
Line by line code run karta hai.

7. Compiler kya hota hai?
Poora code ek baar mein machine code mein convert karta hai.

8. JavaScript interpreter-based kyun hai?
Kyuki yeh code ko line by line execute karti hai browser mein.

9. 2 Differences:

Interpreter: line by line | Compiler: poora code ek sath
Interpreter slow | Compiler fast

10. Compiler wali language example:
C, C++

                                 Section 3: Variables (11–20)

11. Variable kya hota hai?
Data store karne ka container.

12. var, let, const difference:

var: function scoped
let: block scoped
const: constant (change nahi hota)

13. var ka scope:
Function scope

14. let ka scope:
Block scope

15. const ka use:
Jab value change nahi karni ho

16. Kya const reassign ho sakta hai?
❌ Nahi


 */
var x = 10;
var x = 20;
console.log(x);
/**



 */
let y = 10;
y = 15;
console.log(y);
/**
//15

19. Error:
 */
const z = 5;
z = 10;
//➡️ ❌ Error: Assignment to constant variable

/**
 *                                                     Section 4: Data Types 

20. Kitne types?
2 types: Primitive & Non-Primitive

21. Primitive types:
string, number, boolean, null, undefined, symbol, bigint

22. String kya hai?
Text data
Example: "Hello"

23. Number kya hai?
Numeric values
Example: 10

24. Boolean kya hai?
True ya False

25. null vs undefined:

null: intentional empty value
undefined: value assign nahi hui

26. Object kya hai?
Key-value pair
Example:
 */
let obj = { name: "Ali" };
/**
 * 27. Array kya hai?
List of values
Example:
 */
let arr = [1, 2, 3];

/**
 *                                                 Section 5: typeof 

28. typeof kya karta hai?
Data type batata hai

29.
typeof "Hello"
Data Type "String"
30.

typeof 123

"number"

31.

typeof null

"object" (yeh JavaScript bug hai)
 */

/**
 *                                      Section 6: Truthy & Falsy 

32. Truthy kya hoti hai?
Jo true consider hoti hai

33. Falsy values:
false, 0, "", null, undefined, NaN


 */
if (0) {
  console.log("Yes");
} else {
  console.log("No");
}
//"NO"
if ("Hello") {
  console.log("True");
}
//True
/**
 * 36. false, 0, "" kya hain?
          Sab Falsy
 */
/**
 * Section 7: Operators (38–42)

37. Arithmetic operators:
+, -, *, /, %
 */
let a = 5 + 3 * 2;
console.log(a);
//11
/**
 * 39. = vs ==:

= → assignment
== → value compare

40. === kyun use hota hai?
Value + type dono compare karta hai
 */
5 == "5";
//True
//                                            Section 8: Comparison Operators
//
//  , <, >=, <=, ==, ===, !=
10 > 5;
//True
10 === "10";
//False

//                                              Section 9: Logical Operators
//
//  &&, ||, !
true && false;
//False
true || false;
//True
//                                                Section 10: Increment / Decrement (
let x = 5;
x++;
console.log(x);
//6
let y = 5;
console.log(++y);
//6
