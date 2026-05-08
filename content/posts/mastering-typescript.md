---
title: "Mastering TypeScript: Advanced Patterns for Production Apps"
date: "2024-02-03"
excerpt: "Deep dive into advanced TypeScript patterns including discriminated unions, template literal types, conditional types, and utility types that will level up your codebase."
tags: ["TypeScript", "JavaScript", "Best Practices"]
coverImage: "/images/typescript-advanced-patterns.jpg"
author:
  name: "Alex Rivera"
  bio: "Full-stack developer passionate about React, TypeScript, and building great developer experiences."
  avatar: "/images/author-alex-rivera.jpg"
  twitter: "alexrivera_dev"
  github: "alexrivera"
---

# Mastering TypeScript: Advanced Patterns for Production Apps

TypeScript has become the de facto standard for large-scale JavaScript applications. But many developers only scratch the surface of what TypeScript can do. Let's explore some advanced patterns that will make your code more robust and expressive.

## Discriminated Unions

Discriminated unions are one of TypeScript's most powerful features for modeling complex state:

```typescript
type LoadingState = {
  status: 'loading';
};

type SuccessState<T> = {
  status: 'success';
  data: T;
};

type ErrorState = {
  status: 'error';
  error: Error;
};

type AsyncState<T> = LoadingState | SuccessState<T> | ErrorState;

function renderState<T>(state: AsyncState<T>) {
  switch (state.status) {
    case 'loading':
      return <Spinner />;
    case 'success':
      return <DataView data={state.data} />;
    case 'error':
      return <ErrorMessage error={state.error} />;
  }
}
```

## Template Literal Types

Template literal types allow you to create string types with specific patterns:

```typescript
type EventName = 'click' | 'focus' | 'blur';
type HandlerName = `on${Capitalize<EventName>}`;
// Result: "onClick" | "onFocus" | "onBlur"

type CSSProperty = 'margin' | 'padding';
type CSSDirection = 'Top' | 'Right' | 'Bottom' | 'Left';
type CSSPropertyWithDirection = `${CSSProperty}${CSSDirection}`;
// Result: "marginTop" | "marginRight" | ... | "paddingLeft"
```

## Conditional Types

Conditional types let you create types that depend on other types:

```typescript
type NonNullable<T> = T extends null | undefined ? never : T;

type Flatten<T> = T extends Array<infer Item> ? Item : T;
// Flatten<string[]> = string
// Flatten<number> = number

type ReturnType<T extends (...args: any) => any> = 
  T extends (...args: any) => infer R ? R : any;
```

## Mapped Types

Mapped types allow you to transform existing types:

```typescript
type Readonly<T> = {
  readonly [P in keyof T]: T[P];
};

type Partial<T> = {
  [P in keyof T]?: T[P];
};

// Custom: make all properties nullable
type Nullable<T> = {
  [P in keyof T]: T[P] | null;
};

// Custom: deep partial
type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};
```

## The `satisfies` Operator

Introduced in TypeScript 4.9, `satisfies` validates a value against a type without widening:

```typescript
type Colors = 'red' | 'green' | 'blue';
type ColorMap = Record<Colors, string | [number, number, number]>;

const palette = {
  red: [255, 0, 0],
  green: '#00ff00',
  blue: [0, 0, 255],
} satisfies ColorMap;

// TypeScript knows palette.red is [number, number, number]
// not string | [number, number, number]
const redValue = palette.red[0]; // ✅ Works!
```

## Branded Types

Branded types prevent mixing up values of the same primitive type:

```typescript
type UserId = string & { readonly brand: unique symbol };
type PostId = string & { readonly brand: unique symbol };

function createUserId(id: string): UserId {
  return id as UserId;
}

function getUser(id: UserId) { /* ... */ }
function getPost(id: PostId) { /* ... */ }

const userId = createUserId('user-123');
const postId = 'post-456' as PostId;

getUser(userId); // ✅ Works
getUser(postId); // ❌ Error: PostId is not assignable to UserId
```

## Conclusion

These advanced TypeScript patterns help you write more expressive, type-safe code. The key is knowing when to apply them — use discriminated unions for state machines, template literals for string patterns, and branded types when you need to distinguish between values of the same primitive type.

TypeScript's type system is incredibly powerful. Invest time learning these patterns and you'll catch entire classes of bugs at compile time rather than runtime.
