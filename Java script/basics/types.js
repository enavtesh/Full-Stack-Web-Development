// types of datatypes

/*Primitive Data Types

Definition: Basic, built-in data types provided by a programming language.

Stored in: Stack memory (directly stores the actual value).

Examples (Java / C / C++ / C#):

int, float, double, char, boolean, byte, short, long

Characteristics:

Predefined by the language.

Simple and fast to use.

Do not have additional methods.

Store only single values.

Size depends on the data type (e.g., int = 4 bytes in Java).

2. Non-Primitive (Reference) Data Types

Definition: Derived data types created by the programmer or provided as objects.

Stored in: Heap memory (reference stored in stack, actual object stored in heap).

Examples (Java / C++ / C#):

String, Array, Class, Object, Interface, Collections

Characteristics:

Can store multiple values.

Not predefined, except a few like String.

Can have methods and properties.

More flexible but slower compared to primitives.

Default value is null (not 0 or false).

Key Differences Table
Feature     	Primitive Data Types	        Non-Primitive Data Types
Definition	  Basic, fundamental types	        Complex, user-defined types
Examples	  int, float, char, boolean	         String, Array, Class, Object
Stored in	   Stack memory	                    Heap memory (reference in stack)
Default Value  Depends on type (0, false)                null
Methods	         No methods	                    Have methods & properties
Flexibility	      imited	                        Highly flexible
Creation	   Language-defined	                Programmer-defined / library

👉 In short:

Primitives = simple, fast, fixed-size, store values directly.

Non-primitives = complex, objects, store references, can have methods.

Do you want me to also show with a Java example how primitive vs non-primitive behaves in memory?
*/










// Stack and Heap memmory 

//  Stack memory : it is primitve type of memory where the data is extract in the form of variable 
// heap memory : it is the nonprimitve type of datatype where the data is extract as orginal value 

// example of stack
let myname = "navtesh rathod ";
let anothername = myname; 
comsole.log(myname);
console.log(anothername);

