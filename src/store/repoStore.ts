import { TreeNode } from '@/types';
import { create } from 'zustand';

type RepoStore = {
  repoTree: TreeNode[];
  setRepoTree: (repoTree: TreeNode[]) => void;
  selectedFile: TreeNode | null;
  setSelectedFile: (selectedFile: TreeNode | null) => void;
};

const useRepoStore = create<RepoStore>((set) => ({
  repoTree: [],
  selectedFile: null,
  setRepoTree: (repoTree: TreeNode[]) => set({ repoTree }),
  setSelectedFile: (selectedFile: TreeNode | null) => set({ selectedFile }),
}));

export default useRepoStore;
