import React, { useEffect, useState, useRef } from 'react';
import { LexicalComposer } from '@lexical/react/LexicalComposer';
import { RichTextPlugin } from '@lexical/react/LexicalRichTextPlugin';
import { ContentEditable } from '@lexical/react/LexicalContentEditable';
import { HistoryPlugin } from '@lexical/react/LexicalHistoryPlugin';
import { AutoFocusPlugin } from '@lexical/react/LexicalAutoFocusPlugin';
import { LexicalErrorBoundary } from '@lexical/react/LexicalErrorBoundary';
import { HeadingNode, QuoteNode } from '@lexical/rich-text';
import { ListItemNode, ListNode } from '@lexical/list';
import { CodeHighlightNode, CodeNode } from '@lexical/code';
import { AutoLinkNode, LinkNode } from '@lexical/link';
import { LinkPlugin } from '@lexical/react/LexicalLinkPlugin';
import { ListPlugin } from '@lexical/react/LexicalListPlugin';
import { TablePlugin } from '@lexical/react/LexicalTablePlugin';
import { TableCellNode, TableNode, TableRowNode } from '@lexical/table';
import { MarkdownShortcutPlugin } from '@lexical/react/LexicalMarkdownShortcutPlugin';
import { TRANSFORMERS } from '@lexical/markdown';
import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { $generateHtmlFromNodes, $generateNodesFromDOM } from '@lexical/html';
import { $getRoot, $insertNodes } from 'lexical';
import ToolbarPlugin from "./ToolbarPlugin";
import TableActionMenuPlugin from './TableActionMenuPlugin';
import { ImageNode } from './ImageNode';
import './Lexical.css';
 
// Internal component that has access to the editor context
function EditorContent({ value, onChange, placeholder }) {
  const [editor] = useLexicalComposerContext();
  const [isFirstRender, setIsFirstRender] = useState(true);
  const isUpdatingFromOutside = useRef(false);
  const lastValueRef = useRef(value);
 
  // Set initial content only once
  useEffect(() => {
    if (value && isFirstRender) {
      isUpdatingFromOutside.current = true;
     
      editor.update(() => {
        const parser = new DOMParser();
        const dom = parser.parseFromString(value, 'text/html');
        const nodes = $generateNodesFromDOM(editor, dom);
        const root = $getRoot();
        root.clear();
        $insertNodes(nodes);
      });
     
      setIsFirstRender(false);
      lastValueRef.current = value;
     
      // Reset the flag after a short delay
      setTimeout(() => {
        isUpdatingFromOutside.current = false;
      }, 100);
    }
  }, [value, isFirstRender, editor]);
 
  // Handle content changes and call onChange
  useEffect(() => {
    return editor.registerUpdateListener(({ editorState, dirtyElements, dirtyLeaves }) => {
      // Only trigger onChange if there are actual changes and not from external update
      if ((dirtyElements.size > 0 || dirtyLeaves.size > 0) && !isUpdatingFromOutside.current) {
        editorState.read(() => {
          const htmlString = $generateHtmlFromNodes(editor, null);
         
          // Prevent infinite loop by checking if value actually changed
          if (htmlString !== lastValueRef.current) {
            lastValueRef.current = htmlString;
            onChange(htmlString);
          }
        });
      }
    });
  }, [editor, onChange]);
 
  return (
    <div className="editor-shell">
      <ToolbarPlugin />
      <TableActionMenuPlugin />
      <div className="editor-container">
        <RichTextPlugin
          contentEditable={
            <ContentEditable
              className="editor-input"
              aria-placeholder={placeholder || ''}
              placeholder={
                <div className="editor-placeholder">{placeholder || 'Write your blog content here...'}</div>
              }
            />
          }
          placeholder={null}
          ErrorBoundary={LexicalErrorBoundary}
        />
        <HistoryPlugin />
        <AutoFocusPlugin />
        <ListPlugin />
        <LinkPlugin />
        <TablePlugin />
        <MarkdownShortcutPlugin transformers={TRANSFORMERS} />
      </div>
    </div>
  );
}
 
const LexicalEditor = ({
  value,
  onChange,
  placeholder = 'Write your blog content here...'
}) => {
  const initialConfig = {
    namespace: 'BlogEditor',
    theme: {
      paragraph: 'editor-paragraph',
      text: {
        bold: 'editor-text-bold',
        italic: 'editor-text-italic',
        underline: 'editor-text-underline',
        strikethrough: 'editor-text-strikethrough',
        code: 'editor-text-code',
      },
      heading: {
        h1: 'editor-heading-h1',
        h2: 'editor-heading-h2',
        h3: 'editor-heading-h3',
        h4: 'editor-heading-h4',
        h5: 'editor-heading-h5',
        h6: 'editor-heading-h6',
      },
      list: {
        nested: {
          listitem: 'editor-nested-listitem',
        },
        ol: 'editor-list-ol',
        ul: 'editor-list-ul',
        listitem: 'editor-listitem',
      },
      link: 'editor-link',
      quote: 'editor-quote',
      code: 'editor-code',
      table: 'editor-table',
      tableCell: 'editor-tableCell',
      tableCellHeader: 'editor-tableCellHeader',
      tableRow: 'editor-tableRow',
      codeHighlight: {
        atrule: 'editor-tokenAttr',
        attr: 'editor-tokenAttr',
        boolean: 'editor-tokenProperty',
        builtin: 'editor-tokenSelector',
        cdata: 'editor-tokenComment',
        char: 'editor-tokenSelector',
        class: 'editor-tokenFunction',
        'class-name': 'editor-tokenFunction',
        comment: 'editor-tokenComment',
        constant: 'editor-tokenProperty',
        deleted: 'editor-tokenProperty',
        doctype: 'editor-tokenComment',
        entity: 'editor-tokenOperator',
        function: 'editor-tokenFunction',
        important: 'editor-tokenVariable',
        inserted: 'editor-tokenSelector',
        keyword: 'editor-tokenAttr',
        namespace: 'editor-tokenVariable',
        number: 'editor-tokenProperty',
        operator: 'editor-tokenOperator',
        prolog: 'editor-tokenComment',
        property: 'editor-tokenProperty',
        punctuation: 'editor-tokenPunctuation',
        regex: 'editor-tokenVariable',
        selector: 'editor-tokenSelector',
        string: 'editor-tokenSelector',
        symbol: 'editor-tokenProperty',
        tag: 'editor-tokenProperty',
        url: 'editor-tokenOperator',
        variable: 'editor-tokenVariable',
      },
    },
    onError: (error) => {
      console.error(error);
    },
    nodes: [
      HeadingNode,
      ListNode,
      ListItemNode,
      QuoteNode,
      CodeNode,
      CodeHighlightNode,
      AutoLinkNode,
      LinkNode,
      ImageNode,
      TableNode,
      TableCellNode,
      TableRowNode,
    ],
  };
 
  return (
    <div className="lexical-editor-container !overflow-visible">
      <LexicalComposer initialConfig={initialConfig}>
        <EditorContent
          value={value}
          onChange={onChange}
          placeholder={placeholder}
        />
      </LexicalComposer>
    </div>
  );
};
 
export default LexicalEditor;
