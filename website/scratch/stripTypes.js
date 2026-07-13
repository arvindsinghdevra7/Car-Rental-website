const fs = require('fs');
const path = require('path');

const srcPath = path.resolve(__dirname, '../../gofinance-website/admin/frontend/src/Component/LexicalEditor/Toolbarplugin 3.tsx');
const destPath = path.resolve(__dirname, '../src/components/LexicalEditor/ToolbarPlugin.js');

if (!fs.existsSync(srcPath)) {
  console.error("Source file does not exist at:", srcPath);
  process.exit(1);
}

let code = fs.readFileSync(srcPath, 'utf8');

// 1. Remove all typescript imports and interface type imports
code = code.replace(/import type \{[^}]*\} from '[^']+'\s*;/g, '');
code = code.replace(/import type [a-zA-Z0-9_,\s{}]+ from '[^']+'\s*;/g, '');

// 2. Remove Type declarations and Interfaces
code = code.replace(/interface\s+[A-Za-z0-9_]+\s*\{[^}]*\}/gs, '');
code = code.replace(/type\s+[A-Za-z0-9_]+\s*=\s*[^;]+;/g, '');

// 3. Remove function parameter type annotations
// e.g. function Divider(): JSX.Element => function Divider()
// e.g. (color: string) => (color)
code = code.replace(/:\s*JSX\.Element/g, '');
code = code.replace(/:\s*React\.FC<[^>]*>/g, '');
code = code.replace(/:\s*React\.ReactNode/g, '');
code = code.replace(/:\s*string/g, '');
code = code.replace(/:\s*boolean/g, '');
code = code.replace(/:\s*number/g, '');
code = code.replace(/:\s*any/g, '');
code = code.replace(/:\s*NodeKey/g, '');
code = code.replace(/:\s*unknown/g, '');

// 4. Remove TypeScript type castings "as Type"
code = code.replace(/\s+as\s+[A-Za-z0-9_\[\]|]+/g, '');

// 5. Remove TypeScript generics in function calls or state hooks
// e.g. useState<string>('') => useState('')
// e.g. useRef<HTMLDivElement | null>(null) => useRef(null)
code = code.replace(/useState<[^>]*>/g, 'useState');
code = code.replace(/useRef<[^>]*>/g, 'useRef');
code = code.replace(/useCallback<[^>]*>/g, 'useCallback');

// 6. Fix remaining parameter listings in functions
// e.g. color, onChange, label in ColorPicker component parameter block
code = code.replace(/:\s*\{\s*color:\s*string;\s*onChange:\s*\(color:\s*string\)\s*=>\s*void;\s*label:\s*string;\s*\}/g, '');
code = code.replace(/:\s*\{\s*editor:\s*any;\s*\}/g, '');

// 7. Fix bad relative imports
code = code.replace(/\.\.\/\.\.\/API\/badWordsService/g, '');
code = code.replace(/\.\.\/\.\.\/Component\/Common\/Toast/g, '');

fs.writeFileSync(destPath, code, 'utf8');
console.log("TypeScript types stripped successfully. Copied to:", destPath);
