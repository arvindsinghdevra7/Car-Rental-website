const fs = require('fs');
const path = require('path');

const targetPath = path.resolve(__dirname, '../src/components/LexicalEditor/ToolbarPlugin.js');

if (!fs.existsSync(targetPath)) {
  console.error("Target file does not exist at:", targetPath);
  process.exit(1);
}

let code = fs.readFileSync(targetPath, 'utf8');

// Replace ColorPicker parameters
const colorPickerOld = `function ColorPicker({
  color,
  onChange,
  label,
}: {
  color;
  onChange: (color) => void;
  label;
}) {`;

const colorPickerNew = `function ColorPicker({
  color,
  onChange,
  label,
}) {`;

code = code.replace(colorPickerOld, colorPickerNew);

// Replace positionEditorElement parameters
code = code.replace('function positionEditorElement(editor: HTMLElement, rect: DOMRect | null)', 'function positionEditorElement(editor, rect)');

// Replace FloatingLinkEditor parameter
code = code.replace('function FloatingLinkEditor({ editor }: { editor }) {', 'function FloatingLinkEditor({ editor }) {');

// Replace linkUrl as casts
code = code.replace(/as '_blank' \| null/g, '');

// Replace MouseEvent type
code = code.replace('(event: MouseEvent) =>', '(event) =>');

fs.writeFileSync(targetPath, code, 'utf8');
console.log("Cleanup script completed successfully. ToolbarPlugin.js is now vanilla JS.");
