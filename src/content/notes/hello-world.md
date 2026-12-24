---
title: "Hello World"
description: "The same first program in TypeScript, Go, C++, C, Lua, and Python."
tags: [programming]
pubDate: "2026-08-18"
updatedDate: "2026-12-04"
---

"Hello, World!" is often the first program people write. It is a tiny program, but it teaches an important lesson: even one line of output requires a language, a toolchain, and a way to run the code.

In a time when AI can generate code in seconds, writing and running a small program yourself is still valuable. It helps you understand what the code does and gives you the confidence to build more.

Here is the same program in the languages I like to work with.

## TypeScript

```ts
const greeting: string = "Hello, World!";
console.log(greeting);
```

## Go

```go
package main

import "fmt"

func main() {
	// Println writes the greeting followed by a newline.
	fmt.Println("Hello, World!")
}
```

## C++

```cpp
#include <iostream>

int main() {
    std::cout << "Hello, World!\n";
    return 0;
}
```

## C

```c
#include <stdio.h>

int main(void) {
    printf("Hello, World!\n");
    return 0;
}
```

## Lua

```lua
print("Hello, World!")
```

## Python

```python
print("Hello, World!")
```

## What this leaves out

Printing one line tells me very little about how a language handles errors or how much work it takes to ship a real program. It does tell me whether I can run a program on my machine.

## Same output, different setup

The amount of ceremony changes a lot: C needs a header and a return value, C++ adds a stream, Go brings a package and an import, while Lua and Python need one line. The result is always the same.

## References

- [Go’s getting started tutorial](https://go.dev/doc/tutorial/getting-started)
- [The Python tutorial](https://docs.python.org/3/tutorial/)
