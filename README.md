# File-Folder Structure Replication using React

We created a simple demo to understand how we can use the recursion of a component itself to replicate a file explorer structure.

Below is the file structure of our application.

```
file-folder
├──public
│   └──vite.svg
├──src
│   ├──assets
│   │   └──react.svg
│   ├──components
│   │   └──FileExplorer
│   │   │   └──FileExplorer.tsx
│   ├──types
│   │   └──interface.ts
│   ├──App.css
│   ├──App.tsx
│   ├──index.css
│   └──main.tsx
├──data.json
├──eslint.config.js
├──index.html
├──package-lock.json
├──package.json
├──README.md
├──tsconfig.app.json
├──tsconfig.json
├──tsconfig.node.json
├──vite.config.ts
└──.gitignore
```

data.json will be having the below structure
{
name: "string",
type: "folder" | "file",
children: []
}
note: children array will be having the same name, type and children nested inside it