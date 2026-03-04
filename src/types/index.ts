export type TreeNode = {
  name: string;
  children?: TreeNode[];
  handle: FileSystemFileHandle | FileSystemDirectoryHandle;
};