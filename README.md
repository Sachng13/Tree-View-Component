# Tree View Component

A fully functional Tree View component built with React and TypeScript.

## Features

- ✅ Expand/Collapse nodes with lazy loading
- ✅ Add new child nodes
- ✅ Remove nodes with confirmation
- ✅ Edit node names (double-click)
- ✅ Drag & Drop support
- ✅ Full TypeScript support
- ✅ Clean component architecture

## Installation

```bash
npm install
```

## Run the Project

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Usage

The TreeView component is fully self-contained and can be easily integrated into your React application.

```tsx
import TreeView from './components/TreeView';

function App() {
  return <TreeView />;
}
```

## Project Structure

- `src/components/TreeView/` - Main tree view components
- `src/components/TreeView/types.ts` - TypeScript type definitions
- `src/utils/mockData.ts` - Mock data and async loading simulation

## Build

```bash
npm run build
```

Builds the app for production to the `build` folder.

Give it a Try  --- https://tree-view-component.vercel.app/
