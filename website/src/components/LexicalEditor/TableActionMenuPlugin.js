import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { useEffect, useCallback, useState } from 'react';
import {
  $getSelection,
  $isRangeSelection,
  COMMAND_PRIORITY_LOW,
  SELECTION_CHANGE_COMMAND,
} from 'lexical';
import {
  $getTableCellNodeFromLexicalNode,
  $getTableNodeFromLexicalNodeOrThrow,
  $insertTableColumn__EXPERIMENTAL,
  $insertTableRow__EXPERIMENTAL,
  $deleteTableColumn__EXPERIMENTAL,
  $deleteTableRow__EXPERIMENTAL,
} from '@lexical/table';
 
export default function TableActionMenuPlugin() {
  const [editor] = useLexicalComposerContext();
  const [isInTable, setIsInTable] = useState(false);
 
  const deleteTable = useCallback(() => {
    editor.update(() => {
      const selection = $getSelection();
      if ($isRangeSelection(selection)) {
        const nodes = selection.getNodes();
        const anchor = nodes.length > 0 ? nodes[0] : selection.anchor.getNode();
        const tableCell = $getTableCellNodeFromLexicalNode(anchor);
       
        if (tableCell) {
          const tableNode = $getTableNodeFromLexicalNodeOrThrow(tableCell);
          tableNode.remove();
          setIsInTable(false);
        }
      }
    });
  }, [editor]);
 
  const insertTableRowAbove = useCallback(() => {
    editor.update(() => {
      try {
        $insertTableRow__EXPERIMENTAL(false);
      } catch (e) {
        console.error('Error inserting row:', e);
      }
    });
  }, [editor]);
 
  const insertTableRowBelow = useCallback(() => {
    editor.update(() => {
      try {
        $insertTableRow__EXPERIMENTAL(true);
      } catch (e) {
        console.error('Error inserting row:', e);
      }
    });
  }, [editor]);
 
  const insertTableColumnBefore = useCallback(() => {
    editor.update(() => {
      try {
        $insertTableColumn__EXPERIMENTAL(false);
      } catch (e) {
        console.error('Error inserting column:', e);
      }
    });
  }, [editor]);
 
  const insertTableColumnAfter = useCallback(() => {
    editor.update(() => {
      try {
        $insertTableColumn__EXPERIMENTAL(true);
      } catch (e) {
        console.error('Error inserting column:', e);
      }
    });
  }, [editor]);
 
  const deleteTableRow = useCallback(() => {
    editor.update(() => {
      try {
        $deleteTableRow__EXPERIMENTAL();
      } catch (e) {
        console.error('Error deleting row:', e);
      }
    });
  }, [editor]);
 
  const deleteTableColumn = useCallback(() => {
    editor.update(() => {
      try {
        $deleteTableColumn__EXPERIMENTAL();
      } catch (e) {
        console.error('Error deleting column:', e);
      }
    });
  }, [editor]);
 
  const checkIfInTable = useCallback(() => {
    editor.getEditorState().read(() => {
      const selection = $getSelection();
      if ($isRangeSelection(selection)) {
        const nodes = selection.getNodes();
        const anchor = nodes.length > 0 ? nodes[0] : selection.anchor.getNode();
        const tableCell = $getTableCellNodeFromLexicalNode(anchor);
        setIsInTable(tableCell !== null);
      } else {
        setIsInTable(false);
      }
    });
  }, [editor]);
 
  useEffect(() => {
    return editor.registerCommand(
      SELECTION_CHANGE_COMMAND,
      () => {
        checkIfInTable();
        return false;
      },
      COMMAND_PRIORITY_LOW
    );
  }, [editor, checkIfInTable]);
 
  useEffect(() => {
    return editor.registerUpdateListener(() => {
      checkIfInTable();
    });
  }, [editor, checkIfInTable]);
 
  if (!isInTable) {
    return null;
  }
 
  return (
    <div className="table-action-menu">
      <span className="table-action-menu-title">Table:</span>
      <button
        onClick={insertTableRowAbove}
        className="table-action-button"
        title="Insert row above"
      >
        ↑ Row
      </button>
      <button
        onClick={insertTableRowBelow}
        className="table-action-button"
        title="Insert row below"
      >
        ↓ Row
      </button>
      <button
        onClick={insertTableColumnBefore}
        className="table-action-button"
        title="Insert column before"
      >
        ← Col
      </button>
      <button
        onClick={insertTableColumnAfter}
        className="table-action-button"
        title="Insert column after"
      >
        → Col
      </button>
      <button
        onClick={deleteTableRow}
        className="table-action-button danger"
        title="Delete row"
      >
        ✕ Row
      </button>
      <button
        onClick={deleteTableColumn}
        className="table-action-button danger"
        title="Delete column"
      >
        ✕ Col
      </button>
      <button
        onClick={deleteTable}
        className="table-action-button danger"
        title="Delete entire table"
      >
        ✕ Table
      </button>
    </div>
  );
}
