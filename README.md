## How to install

```js
npm install
```

## How to run the project

```js
npm run dev
```

## Technologies used

This project use React working in Vite + react-router v6 with HMR and some ESLint rules.

## Folder structure

```js
src -> api
    -> assets
    -> components
    -> hooks
    -> pages
    -> store
    -> types
```

## Brief explanation of the architecture

src  
The main source folder where all application code lives.

api  
Contains API client setup (e.g., Axios instance, interceptors) and functions for making requests.
Example: todoApi.ts with methods like getTodos, addTodo, editTodo.

assets  
Stores static files such as images, icons, fonts, or global styles (CSS/SCSS).

components  
Reusable UI building blocks (buttons, tables, modals, forms).
Example: CustomButton.tsx, TodoTable.tsx.

hooks  
Custom React hooks for encapsulating logic.
Example: useFetchTodos.ts or useAuth.ts.

pages  
Full-page views that represent routes in the app.
Example: HomePage.tsx, TodoPage.tsx, EditTodoPage.tsx.

store  
State management layer (Zustand, Redux, or Context).
Example: todoStore.ts with actions like addTodo, editTodo, toggleTodo.

types  
TypeScript type definitions and interfaces.
Example: Todo.ts defining the shape of a Todo object.
