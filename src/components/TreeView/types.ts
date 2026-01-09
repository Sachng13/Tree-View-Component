export interface TreeNode {
  id: string;
  name: string;
  children?: TreeNode[];
  hasChildren?: boolean;
  childrenLoaded?: boolean;
  isNew?: boolean;
}

export interface TreeNodeComponentProps {
  node: TreeNode;
  level: number;
  onToggle: (nodeId: string) => void;
  onAdd: (parentId: string, newNodeName: string) => void;
  onDelete: (nodeId: string) => void;
  onEdit: (nodeId: string, newName: string) => void;
  onDragStart: (e: React.DragEvent, nodeId: string) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent, targetId: string) => void;
  expandedNodes: Set<string>;
  loadingNodes: Set<string>;
  index: number;
}
