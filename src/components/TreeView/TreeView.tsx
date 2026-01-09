import React, { useState } from "react";
import TreeNode from "./TreeNode";
import { TreeNode as TreeNodeType } from "./types";
import { simulateAsyncLoad, initialTreeData } from "../../utils/mockData";
import { Plus, PlusCircleIcon } from "lucide-react";

const TreeView: React.FC = () => {
  const [treeData, setTreeData] = useState<TreeNodeType[]>(initialTreeData);
  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(new Set());
  const [loadingNodes, setLoadingNodes] = useState<Set<string>>(new Set());
  const [draggedNodeId, setDraggedNodeId] = useState<string | null>(null);

  const findNodeById = (
    nodes: TreeNodeType[],
    id: string
  ): TreeNodeType | null => {
    for (const node of nodes) {
      if (node.id === id) return node;
      if (node.children) {
        const found = findNodeById(node.children, id);
        if (found) return found;
      }
    }
    return null;
  };

  const updateNodeInTree = (
    nodes: TreeNodeType[],
    nodeId: string,
    updater: (node: TreeNodeType) => TreeNodeType
  ): TreeNodeType[] => {
    return nodes.map((node) => {
      if (node.id === nodeId) {
        return updater(node);
      }
      if (node.children) {
        return {
          ...node,
          children: updateNodeInTree(node.children, nodeId, updater),
        };
      }
      return node;
    });
  };

  const removeNodeFromTree = (
    nodes: TreeNodeType[],
    nodeId: string
  ): TreeNodeType[] => {
    return nodes
      .filter((node) => node.id !== nodeId)
      .map((node) => ({
        ...node,
        children: node.children
          ? removeNodeFromTree(node.children, nodeId)
          : node.children,
      }));
  };

  const handleToggle = async (nodeId: string) => {
    const isCurrentlyExpanded = expandedNodes.has(nodeId);
    const newExpanded = new Set(expandedNodes);

    if (isCurrentlyExpanded) {
      newExpanded.delete(nodeId);
      setExpandedNodes(newExpanded);
    } else {
      newExpanded.add(nodeId);
      setExpandedNodes(newExpanded);

      const node = findNodeById(treeData, nodeId);
      if (node && !node.childrenLoaded) {
        setLoadingNodes(new Set(loadingNodes).add(nodeId));

        const children = await simulateAsyncLoad(nodeId);

        setTreeData((prev) =>
          updateNodeInTree(prev, nodeId, (node) => ({
            ...node,
            children,
            childrenLoaded: true,
            hasChildren: children.length > 0,
          }))
        );

        setLoadingNodes((prev) => {
          const newLoading = new Set(prev);
          newLoading.delete(nodeId);
          return newLoading;
        });
      }
    }
  };

  const handleAdd = (parentId: string, newNodeName: string) => {
    const newNode: TreeNodeType = {
      id: `${parentId}-${Date.now()}`,
      name: newNodeName,
      children: [],
    };

    setTreeData((prev) =>
      updateNodeInTree(prev, parentId, (node) => ({
        ...node,
        children: [...(node.children || []), newNode],
        hasChildren: true,
      }))
    );

    if (!expandedNodes.has(parentId)) {
      setExpandedNodes(new Set(expandedNodes).add(parentId));
    }
  };

  const handleDelete = (nodeId: string) => {
    setTreeData((prev) => removeNodeFromTree(prev, nodeId));
    setExpandedNodes((prev) => {
      const newExpanded = new Set(prev);
      newExpanded.delete(nodeId);
      return newExpanded;
    });
  };

  const handleEdit = (nodeId: string, newName: string) => {
    setTreeData((prev) =>
      updateNodeInTree(prev, nodeId, (node) => ({
        ...node,
        name: newName,
        isNew: false,
      }))
    );
  };

  const handleDragStart = (e: React.DragEvent, nodeId: string) => {
    setDraggedNodeId(nodeId);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDrop = (e: React.DragEvent, targetId: string) => {
    e.preventDefault();

    if (!draggedNodeId || draggedNodeId === targetId) {
      setDraggedNodeId(null);
      return;
    }

    const draggedNode = findNodeById(treeData, draggedNodeId);
    if (!draggedNode) return;

    setTreeData((prev) => {
      let newTree = removeNodeFromTree(prev, draggedNodeId);
      newTree = updateNodeInTree(newTree, targetId, (node) => ({
        ...node,
        children: [...(node.children || []), draggedNode],
        hasChildren: true,
      }));
      return newTree;
    });

    if (!expandedNodes.has(targetId)) {
      setExpandedNodes(new Set(expandedNodes).add(targetId));
    }

    setDraggedNodeId(null);
  };

  const handleAddNeighbourNode = () => {
    const newNodeId = `root-${Date.now()}`;
    setTreeData((prev) => [
      ...prev,
      {
        id: newNodeId,
        name: "",
        isNew: true,
      },
    ]);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f9fafb",
        padding: "32px",
      }}
    >
      <div
        style={{
          maxWidth: "1024px",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            backgroundColor: "white",
            borderRadius: "8px",
            boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
            padding: "24px",
          }}
        >
          <h1
            style={{
              fontSize: "1.5rem",
              fontWeight: "bold",
              marginBottom: "24px",
              color: "#1f2937",
            }}
          >
            Tree View Component
          </h1>

          <div
            style={{
              border: "1px solid #e5e7eb",
              borderRadius: "8px",
              padding: "16px",
              backgroundColor: "#f9fafb",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
              }}
            >
              <button
                onClick={() => handleAddNeighbourNode()}
                className="action-btn add-btn"
                title="Add Parent"
              >
                <PlusCircleIcon size={22} />
              </button>
            </div>
            {treeData.map((node, index) => (
              <TreeNode
                key={node.id}
                node={node}
                level={0}
                onToggle={handleToggle}
                onAdd={handleAdd}
                onDelete={handleDelete}
                onEdit={handleEdit}
                onDragStart={handleDragStart}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                expandedNodes={expandedNodes}
                loadingNodes={loadingNodes}
                index={index}
              />
            ))}
          </div>

          <div
            style={{
              marginTop: "24px",
              padding: "16px",
              backgroundColor: "#eff6ff",
              borderRadius: "8px",
              border: "1px solid #bfdbfe",
            }}
          >
            <h3
              style={{
                fontWeight: "600",
                marginBottom: "8px",
                fontSize: "0.875rem",
                color: "#1e3a8a",
              }}
            >
              Features:
            </h3>
            <ul
              style={{
                fontSize: "0.875rem",
                color: "#1e40af",
                lineHeight: "1.5",
              }}
            >
              <li>Click chevron to expand/collapse nodes</li>
              <li>Hover over nodes to see action buttons</li>
              <li>Double-click node name to edit inline</li>
              <li>Drag and drop nodes to reorder/move</li>
              <li>Lazy loading simulates async data fetching</li>
              <li>Add/delete with confirmation</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TreeView;
