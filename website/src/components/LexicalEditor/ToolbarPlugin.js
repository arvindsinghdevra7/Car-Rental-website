import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CAN_REDO_COMMAND,
  CAN_UNDO_COMMAND,
  REDO_COMMAND,
  UNDO_COMMAND,
  SELECTION_CHANGE_COMMAND,
  FORMAT_TEXT_COMMAND,
  FORMAT_ELEMENT_COMMAND,
  $getSelection,
  $isRangeSelection,
  $createParagraphNode,
  $getNodeByKey,
  $getRoot,
  TextNode,
} from 'lexical';
import { $isLinkNode, TOGGLE_LINK_COMMAND } from '@lexical/link';
import {
  $wrapNodes,
  $isAtNodeEnd,
} from '@lexical/selection';
import { $getNearestNodeOfType, mergeRegister } from '@lexical/utils';
import {
  INSERT_ORDERED_LIST_COMMAND,
  INSERT_UNORDERED_LIST_COMMAND,
  REMOVE_LIST_COMMAND,
  $isListNode,
  ListNode,
} from '@lexical/list';
import { createPortal } from 'react-dom';
import {
  $createHeadingNode,
  $createQuoteNode,
  $isHeadingNode,
} from '@lexical/rich-text';
import {
  $createCodeNode,
  $isCodeNode,
  getDefaultCodeLanguage,
  getCodeLanguages,
} from '@lexical/code';
import { INSERT_TABLE_COMMAND } from '@lexical/table';
import { $createImageNode } from './ImageNode';

const LowPriority = 1;

const supportedBlockTypes = new Set([
  'paragraph',
  'quote',
  'code',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'ul',
  'ol',
]);

// const blockTypeToBlockName = {
//   code: 'Code Block',
//   h1: 'Heading 1',
//   h2: 'Heading 2',
//   h3: 'Heading 3',
//   h4: 'Heading 4',
//   h5: 'Heading 5',
//   h6: 'Heading 6',
//   ol: 'Numbered List',
//   paragraph: 'Normal',
//   quote: 'Quote',
//   ul: 'Bulleted List',
// };

// Color palette options
const COLOR_OPTIONS = [
  { name: 'Black', value: '#000000' },
  { name: 'Dark Gray', value: '#3c3c3c' },
  { name: 'Gray', value: '#666666' },
  { name: 'Light Gray', value: '#999999' },
  { name: 'White', value: '#ffffff' },
  { name: 'Red', value: '#e74c3c' },
  { name: 'Orange', value: '#e67e22' },
  { name: 'Yellow', value: '#f1c40f' },
  { name: 'Green', value: '#27ae60' },
  { name: 'Teal', value: '#16a085' },
  { name: 'Blue', value: '#2980b9' },
  { name: 'Purple', value: '#8e44ad' },
  { name: 'Pink', value: '#e91e63' },
  { name: 'Light Red', value: '#ffcdd2' },
  { name: 'Light Orange', value: '#ffe0b2' },
  { name: 'Light Yellow', value: '#fff9c4' },
  { name: 'Light Green', value: '#c8e6c9' },
  { name: 'Light Blue', value: '#bbdefb' },
  { name: 'Light Purple', value: '#e1bee7' },
];

function Divider() {
  return <div className="divider" />;
}

function ColorPicker({
  color,
  onChange,
  label,
}) {
  const [showPicker, setShowPicker] = useState(false);
  const pickerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (pickerRef.current && !pickerRef.current.contains(event.target)) {
        setShowPicker(false);
      }
    };

    if (showPicker) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [showPicker]);

  return (
    <div className="color-picker-wrapper" ref={pickerRef}>
      <button
        type="button"
        className="toolbar-item color-picker-button"
        onClick={() => setShowPicker(!showPicker)}
        title={label}
        aria-label={label}
      >
        <div className="color-picker-icon">
          <span className="color-picker-label">{label === 'Text Color' ? 'A' : 'H'}</span>
          <div
            className="color-indicator"
            style={{ backgroundColor: color || 'transparent' }}
          />
        </div>
      </button>
      {showPicker && (
        <div className="color-picker-dropdown">
          <div className="color-picker-title">{label}</div>
          <div className="color-picker-grid">
            <button
              className="color-option color-option-none"
              onClick={() => {
                onChange('');
                setShowPicker(false);
              }}
              title="Default"
            >
              <span className="color-option-default">Default</span>
            </button>
            {COLOR_OPTIONS.map((colorOption) => (
              <button
                key={colorOption.value}
                className={`color-option ${color === colorOption.value ? 'selected' : ''}`}
                style={{ backgroundColor: colorOption.value }}
                onClick={() => {
                  onChange(colorOption.value);
                  setShowPicker(false);
                }}
                title={colorOption.name}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function positionEditorElement(editor, rect) {
  if (rect === null) {
    editor.style.opacity = '0';
    editor.style.top = '-1000px';
    editor.style.left = '-1000px';
  } else {
    editor.style.opacity = '1';
    editor.style.top = `${rect.top + rect.height + window.pageYOffset + 2}px`;
    editor.style.left = `${rect.left + window.pageXOffset - editor.offsetWidth / 2 + rect.width / 2}px`;
  }
}

function FloatingLinkEditor({ editor }) {
  const editorRef = useRef(null);
  const inputRef = useRef(null);
  const mouseDownRef = useRef(false);
  const [linkUrl, setLinkUrl] = useState('');
  const [target, setTarget] = useState(null);
  const [rel, setRel] = useState(null);
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);
  const [isEditMode, setEditMode] = useState(false);
  const [lastSelection, setLastSelection] = useState(null);

  const updateLinkEditor = useCallback(() => {
    const selection = $getSelection();
    if ($isRangeSelection(selection)) {
      const node = getSelectedNode(selection);
      const parent = node.getParent();
      if ($isLinkNode(parent)) {
        setLinkUrl(parent.getURL());
        setTarget(parent.getTarget() );
        setRel(parent.getRel());
      } else if ($isLinkNode(node)) {
        setLinkUrl(node.getURL());
        setTarget(node.getTarget() );
        setRel(node.getRel());
      } else {
        setLinkUrl('');
        setTarget(null);
        setRel(null);
      }
    }
    const editorElem = editorRef.current;
    const nativeSelection = window.getSelection();
    const activeElement = document.activeElement;

    if (editorElem === null) {
      return;
    }

    const rootElement = editor.getRootElement();
    if (
      selection !== null &&
      !nativeSelection?.isCollapsed &&
      rootElement !== null &&
      rootElement.contains(nativeSelection?.anchorNode)
    ) {
      const domRange = nativeSelection?.getRangeAt(0);
      let rect;
      if (nativeSelection?.anchorNode === rootElement) {
        let inner = rootElement;
        while (inner.firstElementChild != null) {
          inner = inner.firstElementChild;
        }
        rect = inner.getBoundingClientRect();
      } else {
        rect = domRange?.getBoundingClientRect();
      }

      if (!mouseDownRef.current) {
        positionEditorElement(editorElem, rect || null);
      }
      setLastSelection(selection);
    } else if (!activeElement || activeElement.className !== 'link-input') {
      positionEditorElement(editorElem, null);
      setLastSelection(null);
      setEditMode(false);
      setLinkUrl('');
      setTarget(null);
      setRel(null);
      setIsAdvancedOpen(false);
    }

    return true;
  }, [editor]);

  useEffect(() => {
    return mergeRegister(
      editor.registerUpdateListener(({ editorState }) => {
        editorState.read(() => {
          updateLinkEditor();
        });
      }),

      editor.registerCommand(
        SELECTION_CHANGE_COMMAND,
        () => {
          updateLinkEditor();
          return true;
        },
        LowPriority,
      ),
    );
  }, [editor, updateLinkEditor]);

  useEffect(() => {
    editor.getEditorState().read(() => {
      updateLinkEditor();
    });
  }, [editor, updateLinkEditor]);

  useEffect(() => {
    if (isEditMode && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditMode]);

  return (
    <div ref={editorRef} className="link-editor">
      {isEditMode ? (
        <>
          <input
            ref={inputRef}
            className="link-input"
            value={linkUrl}
            onChange={(event) => {
              setLinkUrl(event.target.value);
            }}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                event.preventDefault();
                if (lastSelection !== null) {
                  if (linkUrl !== '') {
                    editor.dispatchCommand(TOGGLE_LINK_COMMAND, {
                      url: linkUrl,
                      target: target || undefined,
                      rel: rel || undefined,
                    });
                  }
                  setEditMode(false);
                  setIsAdvancedOpen(false);
                }
              } else if (event.key === 'Escape') {
                event.preventDefault();
                setEditMode(false);
                setIsAdvancedOpen(false);
              }
            }}
          />
          <div className="link-advanced-toggle" onClick={() => setIsAdvancedOpen(!isAdvancedOpen)}>
             <span className={`chevron ${isAdvancedOpen ? 'open' : ''}`}>▼</span> Advanced
          </div>
          {isAdvancedOpen && (
            <div className="link-advanced-options">
              <label>
                <input 
                  type="checkbox" 
                  checked={target === '_blank'} 
                  onChange={(e) => setTarget(e.target.checked ? '_blank' : null)} 
                />
                Open in new tab
              </label>
              <label>
                <input 
                  type="checkbox" 
                  checked={rel?.includes('nofollow')} 
                  onChange={(e) => setRel(e.target.checked ? 'nofollow' : null)} 
                />
                Set to nofollow
              </label>
            </div>
          )}
          <button 
            className="link-confirm-btn"
            onClick={() => {
              if (lastSelection !== null && linkUrl !== '') {
                editor.dispatchCommand(TOGGLE_LINK_COMMAND, {
                  url: linkUrl,
                  target: target || undefined,
                  rel: rel || undefined,
                });
                setEditMode(false);
                setIsAdvancedOpen(false);
              }
            }}
          >
            Apply
          </button>
        </>
      ) : (
        <>
          <div className="link-input">
            <a href={linkUrl} target="_blank" rel="noopener noreferrer">
              {linkUrl}
            </a>
            <div
              className="link-edit"
              role="button"
              tabIndex={0}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => {
                setEditMode(true);
              }}
            />
          </div>
        </>
      )}
    </div>
  );
}

function getSelectedNode(selection) {
  const anchor = selection.anchor;
  const focus = selection.focus;
  const anchorNode = selection.anchor.getNode();
  const focusNode = selection.focus.getNode();
  if (anchorNode === focusNode) {
    return anchorNode;
  }
  const isBackward = selection.isBackward();
  if (isBackward) {
    return $isAtNodeEnd(focus) ? anchorNode : focusNode;
  } else {
    return $isAtNodeEnd(anchor) ? focusNode : anchorNode;
  }
}

export default function ToolbarPlugin() {
  const [editor] = useLexicalComposerContext();
  const toolbarRef = useRef(null);
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);
  const [blockType, setBlockType] = useState('paragraph');
  const [selectedElementKey, setSelectedElementKey] = useState(null);
  const [codeLanguage, setCodeLanguage] = useState('');
  const [isLink, setIsLink] = useState(false);
  const [isBold, setIsBold] = useState(false);
  const [isItalic, setIsItalic] = useState(false);
  const [isUnderline, setIsUnderline] = useState(false);
  const [isStrikethrough, setIsStrikethrough] = useState(false);
  const [isCode, setIsCode] = useState(false);
  const [isSubscript, setIsSubscript] = useState(false);
  const [isSuperscript, setIsSuperscript] = useState(false);
  const [textColor, setTextColor] = useState('');
  const [bgColor, setBgColor] = useState('');

  const updateToolbar = useCallback(() => {
    const selection = $getSelection();
    if ($isRangeSelection(selection)) {
      const anchorNode = selection.anchor.getNode();
      const element =
        anchorNode.getKey() === 'root'
          ? anchorNode
          : anchorNode.getTopLevelElementOrThrow();
      const elementKey = element.getKey();
      const elementDOM = editor.getElementByKey(elementKey);
      if (elementDOM !== null) {
        setSelectedElementKey(elementKey);
        if ($isListNode(element)) {
          const parentList = $getNearestNodeOfType(anchorNode, ListNode);
          const type = parentList ? parentList.getListType() : element.getListType();
          setBlockType(type);
        } else {
          const type = $isHeadingNode(element)
            ? element.getTag()
            : element.getType();
          setBlockType(type);
          if ($isCodeNode(element)) {
            setCodeLanguage(element.getLanguage() || getDefaultCodeLanguage());
          }
        }
      }
      // Update text format
      setIsBold(selection.hasFormat('bold'));
      setIsItalic(selection.hasFormat('italic'));
      setIsUnderline(selection.hasFormat('underline'));
      setIsStrikethrough(selection.hasFormat('strikethrough'));
      setIsCode(selection.hasFormat('code'));
      setIsSubscript(selection.hasFormat('subscript'));
      setIsSuperscript(selection.hasFormat('superscript'));

      // Get text color
      const textColorValue = selection.getNodes().reduce((color, node) => {
        if (node instanceof TextNode) {
          const style = node.getStyle();
          const match = style.match(/color:\s*([^;]+)/);
          if (match) return match[1].trim();
        }
        return color;
      }, '');
      setTextColor(textColorValue);

      // Get background color
      const bgColorValue = selection.getNodes().reduce((color, node) => {
        if (node instanceof TextNode) {
          const style = node.getStyle();
          const match = style.match(/background-color:\s*([^;]+)/);
          if (match) return match[1].trim();
        }
        return color;
      }, '');
      setBgColor(bgColorValue);

      // Update link
      const node = getSelectedNode(selection);
      const parent = node.getParent();
      if ($isLinkNode(parent) || $isLinkNode(node)) {
        setIsLink(true);
      } else {
        setIsLink(false);
      }
    }
  }, [editor]);

  useEffect(() => {
    return mergeRegister(
      editor.registerUpdateListener(({ editorState }) => {
        editorState.read(() => {
          updateToolbar();
        });
      }),
      editor.registerCommand(
        SELECTION_CHANGE_COMMAND,
        (_payload) => {
          updateToolbar();
          return false;
        },
        LowPriority,
      ),
      editor.registerCommand(
        CAN_UNDO_COMMAND,
        (payload) => {
          setCanUndo(payload);
          return false;
        },
        LowPriority,
      ),
      editor.registerCommand(
        CAN_REDO_COMMAND,
        (payload) => {
          setCanRedo(payload);
          return false;
        },
        LowPriority,
      ),
    );
  }, [editor, updateToolbar]);

  const codeLanguages = useMemo(() => getCodeLanguages(), []);
  const onCodeLanguageSelect = useCallback(
    (e) => {
      editor.update(() => {
        if (selectedElementKey !== null) {
          const node = $getNodeByKey(selectedElementKey);
          if ($isCodeNode(node)) {
            node.setLanguage(e.target.value);
          }
        }
      });
    },
    [editor, selectedElementKey],
  );

  const insertLink = useCallback(() => {
    if (!isLink) {
      editor.dispatchCommand(TOGGLE_LINK_COMMAND, 'https://');
    } else {
      editor.dispatchCommand(TOGGLE_LINK_COMMAND, null);
    }
  }, [editor, isLink]);

  const applyTextColor = useCallback(
    (color) => {
      editor.update(() => {
        const selection = $getSelection();
        if ($isRangeSelection(selection)) {
          const selectedNodes = selection.extract();
          selectedNodes.forEach((node) => {
            if (node instanceof TextNode) {
              const existingStyles = node.getStyle();
              const newStyles = existingStyles
                .split(';')
                .filter((style) => style.trim() && !style.trim().startsWith('color'))
                .join(';');
              if (color) {
                node.setStyle(
                  newStyles ? `${newStyles}; color: ${color}` : `color: ${color}`
                );
              } else {
                node.setStyle(newStyles);
              }
            }
          });
        }
      });
    },
    [editor]
  );

  const applyBgColor = useCallback(
    (color) => {
      editor.update(() => {
        const selection = $getSelection();
        if ($isRangeSelection(selection)) {
          const selectedNodes = selection.extract();
          selectedNodes.forEach((node) => {
            if (node instanceof TextNode) {
              const existingStyles = node.getStyle();
              const newStyles = existingStyles
                .split(';')
                .filter((style) => style.trim() && !style.trim().startsWith('background-color'))
                .join(';');
              if (color) {
                node.setStyle(
                  newStyles
                    ? `${newStyles}; background-color: ${color}`
                    : `background-color: ${color}`
                );
              } else {
                node.setStyle(newStyles);
              }
            }
          });
        }
      });
    },
    [editor]
  );

  const formatParagraph = () => {
    if (blockType !== 'paragraph') {
      editor.update(() => {
        const selection = $getSelection();
        if ($isRangeSelection(selection)) {
          $wrapNodes(selection, () => $createParagraphNode());
        }
      });
    }
  };

  const formatHeading = (headingTag) => {
    if (blockType !== headingTag) {
      editor.update(() => {
        const selection = $getSelection();
        if ($isRangeSelection(selection)) {
          $wrapNodes(selection, () => $createHeadingNode(headingTag));
        }
      });
    }
  };

  const formatBulletList = () => {
    if (blockType !== 'ul') {
      editor.dispatchCommand(INSERT_UNORDERED_LIST_COMMAND, undefined);
    } else {
      editor.dispatchCommand(REMOVE_LIST_COMMAND, undefined);
    }
  };

  const formatNumberedList = () => {
    if (blockType !== 'ol') {
      editor.dispatchCommand(INSERT_ORDERED_LIST_COMMAND, undefined);
    } else {
      editor.dispatchCommand(REMOVE_LIST_COMMAND, undefined);
    }
  };

  const formatQuote = () => {
    if (blockType !== 'quote') {
      editor.update(() => {
        const selection = $getSelection();
        if ($isRangeSelection(selection)) {
          $wrapNodes(selection, () => $createQuoteNode());
        }
      });
    }
  };

  const formatCode = () => {
    if (blockType !== 'code') {
      editor.update(() => {
        const selection = $getSelection();
        if ($isRangeSelection(selection)) {
          $wrapNodes(selection, () => $createCodeNode());
        }
      });
    }
  };

  const insertImage = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.click();

    input.onchange = () => {
      const file = input.files?.[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = () => {
        editor.update(() => {
          const imageNode = $createImageNode(reader.result, file.name);
          const selection = $getSelection();
          if ($isRangeSelection(selection)) {
            selection.insertNodes([imageNode]);
          } else {
            // If no selection, insert at the end
            const root = $getRoot();
            root.append(imageNode);
          }
        });
      };
      reader.readAsDataURL(file);
    };
  };

  return (
    <div className="toolbar sticky top-0 z-10" ref={toolbarRef}>
      <button
        type="button"
        disabled={!canUndo}
        onClick={() => {
          editor.dispatchCommand(UNDO_COMMAND, undefined);
        }}
        className="toolbar-item spaced"
        aria-label="Undo"
        title="Undo"
      >
        <i className="format undo" />
      </button>
      <button
        type="button"
        disabled={!canRedo}
        onClick={() => {
          editor.dispatchCommand(REDO_COMMAND, undefined);
        }}
        className="toolbar-item"
        aria-label="Redo"
        title="Redo"
      >
        <i className="format redo" />
      </button>
      <Divider />
      {supportedBlockTypes.has(blockType) && (
        <>
          <div className="toolbar-item block-controls">
            <select
              className="toolbar-select"
              onChange={(e) => {
                const value = e.target.value;
                if (value === 'paragraph') {
                  formatParagraph();
                } else if (value === 'h1') {
                  formatHeading('h1');
                } else if (value === 'h2') {
                  formatHeading('h2');
                } else if (value === 'h3') {
                  formatHeading('h3');
                } else if (value === 'h4') {
                  formatHeading('h4');
                } else if (value === 'h5') {
                  formatHeading('h5');
                } else if (value === 'h6') {
                  formatHeading('h6');
                } else if (value === 'ul') {
                  formatBulletList();
                } else if (value === 'ol') {
                  formatNumberedList();
                } else if (value === 'quote') {
                  formatQuote();
                } else if (value === 'code') {
                  formatCode();
                }
              }}
              value={blockType}
            >
              <option value="paragraph">Normal</option>
              <option value="h1">Heading 1</option>
              <option value="h2">Heading 2</option>
              <option value="h3">Heading 3</option>
              <option value="h4">Heading 4</option>
              <option value="h5">Heading 5</option>
              <option value="h6">Heading 6</option>
              <option value="ul">Bulleted List</option>
              <option value="ol">Numbered List</option>
              <option value="quote">Quote</option>
              <option value="code">Code Block</option>
            </select>
          </div>
          <Divider />
        </>
      )}
      {blockType === 'code' ? (
        <>
          <select
            className="toolbar-select code-language"
            onChange={onCodeLanguageSelect}
            value={codeLanguage}
          >
            <option value="">Select language</option>
            {codeLanguages.map((lang) => (
              <option key={lang} value={lang}>
                {lang}
              </option>
            ))}
          </select>
          <Divider />
        </>
      ) : (
        <>
          <button
            type="button"
            onClick={() => {
              editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'bold');
            }}
            className={'toolbar-item spaced ' + (isBold ? 'active' : '')}
            aria-label="Format Bold"
            title="Bold"
          >
            <i className="format bold" />
          </button>
          <button
            type="button"
            onClick={() => {
              editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'italic');
            }}
            className={'toolbar-item spaced ' + (isItalic ? 'active' : '')}
            aria-label="Format Italics"
            title="Italic"
          >
            <i className="format italic" />
          </button>
          <button
            type="button"
            onClick={() => {
              editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'underline');
            }}
            className={'toolbar-item spaced ' + (isUnderline ? 'active' : '')}
            aria-label="Format Underline"
            title="Underline"
          >
            <i className="format underline" />
          </button>
          <button
            type="button"
            onClick={() => {
              editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'strikethrough');
            }}
            className={'toolbar-item spaced ' + (isStrikethrough ? 'active' : '')}
            aria-label="Format Strikethrough"
            title="Strikethrough"
          >
            <i className="format strikethrough" />
          </button>
          <button
            type="button"
            onClick={() => {
              editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'code');
            }}
            className={'toolbar-item spaced ' + (isCode ? 'active' : '')}
            aria-label="Insert Code"
            title="Insert Code"
          >
            <i className="format code" />
          </button>
          <button
            type="button"
            onClick={() => {
              editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'subscript');
            }}
            className={'toolbar-item spaced ' + (isSubscript ? 'active' : '')}
            aria-label="Subscript"
            title="Subscript"
          >
            <i className="format subscript">x₂</i>
          </button>
          <button
            type="button"
            onClick={() => {
              editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'superscript');
            }}
            className={'toolbar-item spaced ' + (isSuperscript ? 'active' : '')}
            aria-label="Superscript"
            title="Superscript"
          >
            <i className="format superscript">x²</i>
          </button>
          <Divider />
          <ColorPicker
            color={textColor}
            onChange={(color) => {
              setTextColor(color);
              applyTextColor(color);
            }}
            label="Text Color"
          />
          <ColorPicker
            color={bgColor}
            onChange={(color) => {
              setBgColor(color);
              applyBgColor(color);
            }}
            label="Highlight"
          />
          <Divider />
          <button
            type="button"
            onClick={insertLink}
            className={'toolbar-item spaced ' + (isLink ? 'active' : '')}
            aria-label="Insert Link"
            title="Insert Link"
          >
            <i className="format link" />
          </button>
          {isLink &&
            createPortal(<FloatingLinkEditor editor={editor} />, document.body)}
          <Divider />
          <button
            type="button"
            onClick={formatBulletList}
            className={'toolbar-item spaced ' + (blockType === 'ul' ? 'active' : '')}
            aria-label="Bulleted List"
            title="Bulleted List"
          >
            <i className="format bullet-list" />
          </button>
          <button
            type="button"
            onClick={formatNumberedList}
            className={'toolbar-item spaced ' + (blockType === 'ol' ? 'active' : '')}
            aria-label="Numbered List"
            title="Numbered List"
          >
            <i className="format numbered-list" />
          </button>
          <button
            type="button"
            onClick={formatQuote}
            className={'toolbar-item spaced ' + (blockType === 'quote' ? 'active' : '')}
            aria-label="Quote"
            title="Quote"
          >
            <i className="format quote" />
          </button>
          <Divider />
          <button
            type="button"
            onClick={() => {
              editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, 'left');
            }}
            className="toolbar-item spaced"
            aria-label="Left Align"
            title="Left Align"
          >
            <i className="format left-align" />
          </button>
          <button
            type="button"
            onClick={() => {
              editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, 'center');
            }}
            className="toolbar-item spaced"
            aria-label="Center Align"
            title="Center Align"
          >
            <i className="format center-align" />
          </button>
          <button
            type="button"
            onClick={() => {
              editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, 'right');
            }}
            className="toolbar-item spaced"
            aria-label="Right Align"
            title="Right Align"
          >
            <i className="format right-align" />
          </button>
          <button
            type="button"
            onClick={() => {
              editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, 'justify');
            }}
            className="toolbar-item"
            aria-label="Justify Align"
            title="Justify Align"
          >
            <i className="format justify-align" />
          </button>
          <Divider />
          <button
            type="button"
            onClick={insertImage}
            className="toolbar-item"
            aria-label="Insert Image"
            title="Insert Image"
          >
            📷
          </button>
          <button
            type="button"
            onClick={() => {
              editor.dispatchCommand(INSERT_TABLE_COMMAND, {
                columns: '3',
                rows: '3',
              });
            }}
            className="toolbar-item"
            aria-label="Insert Table"
            title="Insert Table"
          >
            ⊞
          </button>
        </>
      )}
    </div>
  );
}