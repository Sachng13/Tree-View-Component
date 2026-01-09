import { TreeNode } from '../components/TreeView/types';

export const initialTreeData: TreeNode[] = [
  {
    id: '1',
    name: 'Root Folder',
    hasChildren: true,
    childrenLoaded: false
  },
  {
    id: '2',
    name: 'Documents',
    hasChildren: true,
    childrenLoaded: false
  },
  {
    id: '3',
    name: 'Images',
    children: []
  }
];

export const simulateAsyncLoad = async (nodeId: string): Promise<TreeNode[]> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 800));
  
  const childrenMap: { [key: string]: TreeNode[] } = {
    '1': [
      { id: '1-1', name: 'Subfolder 1', hasChildren: true, childrenLoaded: false },
      { id: '1-2', name: 'Subfolder 2', children: [] },
      { id: '1-3', name: 'File 1.txt', children: [] }
    ],
    '2': [
      { id: '2-1', name: 'Work', hasChildren: true, childrenLoaded: false },
      { id: '2-2', name: 'Personal', children: [] },
      { id: '2-3', name: 'Resume.pdf', children: [] }
    ],
    '1-1': [
      { id: '1-1-1', name: 'Deep File 1', children: [] },
      { id: '1-1-2', name: 'Deep File 2', children: [] }
    ],
    '2-1': [
      { id: '2-1-1', name: 'Projects', children: [] },
      { id: '2-1-2', name: 'Reports', children: [] }
    ]
  };

  return childrenMap[nodeId] || [];
};
