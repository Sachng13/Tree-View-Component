import React, { useState, useRef, useEffect } from "react";
import {
  ChevronRight,
  ChevronDown,
  Plus,
  Trash2,
  Edit2,
  Loader,
} from "lucide-react";
import { TreeNodeComponentProps } from "./types";

const TreeNode: React.FC<TreeNodeComponentProps> = ({
  node,
  level,
  onToggle,
  onAdd,
  onDelete,
  onEdit,
  onDragStart,
  onDragOver,
  onDrop,
  expandedNodes,
  loadingNodes,
  index,
}) => {
  const [isEditing, setIsEditing] = useState(!!node.isNew);
  const [editValue, setEditValue] = useState(node.name);
  const [showAddInput, setShowAddInput] = useState(false);
  const [newNodeName, setNewNodeName] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const addInputRef = useRef<HTMLInputElement>(null);

  const isExpanded = expandedNodes.has(node.id);
  const isLoading = loadingNodes.has(node.id);
  const hasChildren =
    node.hasChildren || (node.children && node.children.length > 0);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  useEffect(() => {
    if (showAddInput && addInputRef.current) {
      addInputRef.current.focus();
    }
  }, [showAddInput]);

  const handleEditSubmit = () => {
    if (editValue.trim() && editValue !== node.name) {
      onEdit(node.id, editValue.trim());
    }
    setIsEditing(false);
  };

  const handleAddSubmit = () => {
    if (newNodeName.trim()) {
      onAdd(node.id, newNodeName.trim());
      setNewNodeName("");
      setShowAddInput(false);
    }
  };

  const handleDeleteClick = () => {
    if (
      window.confirm(
        `Are you sure you want to delete "${node.name}" and all its children?`
      )
    ) {
      onDelete(node.id);
    }
  };

  return (
    <div>
      <div
        draggable
        onDragStart={(e) => onDragStart(e, node.id)}
        onDragOver={onDragOver}
        onDrop={(e) => onDrop(e, node.id)}
        className="tree-node"
        style={{ paddingLeft: `${level * 20 + 8}px` }}
      >
        {level === 0 ? <span>{index + 1}</span> : ""}
        <button
          onClick={() => hasChildren && onToggle(node.id)}
          className="expand-button"
          disabled={!hasChildren}
        >
          {isLoading ? (
            <Loader size={14} className="loader" />
          ) : hasChildren ? (
            isExpanded ? (
              <ChevronDown size={14} />
            ) : (
              <ChevronRight size={14} />
            )
          ) : (
            <span
              style={{ width: "14px", height: "14px", display: "inline-block" }}
            />
          )}
        </button>

        {isEditing ? (
          <input
            ref={inputRef}
            type="text"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onBlur={handleEditSubmit}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleEditSubmit();
              if (e.key === "Escape") {
                setEditValue(node.name);
                setIsEditing(false);
              }
            }}
            className="edit-input"
          />
        ) : (
          <span onDoubleClick={() => setIsEditing(true)} className="node-name">
            {node.name}
          </span>
        )}

        <div className="action-buttons">
          <button
            onClick={() => setIsEditing(true)}
            className="action-btn edit-btn"
            title="Edit"
          >
            <Edit2 size={14} />
          </button>
          <button
            onClick={() => setShowAddInput(true)}
            className="action-btn add-btn"
            title="Add child"
          >
            <Plus size={14} />
          </button>
          <button
            onClick={handleDeleteClick}
            className="action-btn delete-btn"
            title="Delete"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
      {showAddInput && (
        <div
          className="add-node-input"
          style={{ paddingLeft: `${(level + 1) * 20 + 8}px` }}
        >
          <span style={{ width: "20px" }} />
          <input
            ref={addInputRef}
            type="text"
            value={newNodeName}
            onChange={(e) => setNewNodeName(e.target.value)}
            onBlur={() => {
              if (!newNodeName.trim()) setShowAddInput(false);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleAddSubmit();
              if (e.key === "Escape") {
                setNewNodeName("");
                setShowAddInput(false);
              }
            }}
            placeholder="Enter node name..."
            className="new-node-input"
          />
          <button onClick={handleAddSubmit} className="add-submit-btn">
            Add
          </button>
        </div>
      )}
      {isExpanded && node.children && (
        <div>
          {node.children.map((child, index) => (
            <TreeNode
              key={child.id}
              node={child}
              level={level + 1}
              onToggle={onToggle}
              onAdd={onAdd}
              onDelete={onDelete}
              onEdit={onEdit}
              onDragStart={onDragStart}
              onDragOver={onDragOver}
              onDrop={onDrop}
              expandedNodes={expandedNodes}
              loadingNodes={loadingNodes}
              index={index}
            />
          ))}
        </div>
      )}
      <style>{`
        .tree-node {
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 4px 8px;
          border-radius: 4px;
          cursor: move;
          transition: background-color 0.2s;
        }

        .tree-node:hover {
          background-color: #f3f4f6;
        }

        .expand-button {
          width: 20px;
          height: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          background: transparent;
          cursor: pointer;
          border-radius: 4px;
          transition: background-color 0.2s;
        }

        .expand-button:hover:not(:disabled) {
          background-color: #e5e7eb;
        }

        .expand-button:disabled {
          cursor: default;
        }

        .loader {
          animation: spin 1s linear infinite;
          color: #3b82f6;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .node-name {
          flex: 1;
          user-select: none;
        }

        .edit-input {
          flex: 1;
          padding: 2px 8px;
          border: 1px solid #d1d5db;
          border-radius: 4px;
          outline: none;
        }

        .edit-input:focus {
          border-color: #3b82f6;
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
        }

        .action-buttons {
          display: flex;
          gap: 4px;
          opacity: 0;
          transition: opacity 0.2s;
        }

        .tree-node:hover .action-buttons {
          opacity: 1;
        }

        .action-btn {
          padding: 4px;
          border: none;
          background: transparent;
          cursor: pointer;
          border-radius: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background-color 0.2s;
        }

        .action-btn:hover {
          background-color: #e5e7eb;
        }

        .delete-btn:hover {
          background-color: #fee2e2;
          color: #dc2626;
        }

        .add-node-input {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 4px 8px;
          background-color: #eff6ff;
        }

        .new-node-input {
          flex: 1;
          padding: 4px 8px;
          border: 1px solid #d1d5db;
          border-radius: 4px;
          outline: none;
        }

        .new-node-input:focus {
          border-color: #3b82f6;
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
        }

        .add-submit-btn {
          padding: 4px 12px;
          background-color: #3b82f6;
          color: white;
          border: none;
          border-radius: 4px;
          font-size: 0.875rem;
          cursor: pointer;
          transition: background-color 0.2s;
        }

        .add-submit-btn:hover {
          background-color: #2563eb;
        }
      `}</style>
    </div>
  );
};

export default TreeNode;
