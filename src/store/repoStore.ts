import { TreeNode } from "@/types";
import { create } from "zustand";

type RepoStore = {
  repoTree: TreeNode[];
  setRepoTree: (repoTree: TreeNode[]) => void;
};

const useRepoStore = create<RepoStore>((set) => ({
  repoTree: [],
  setRepoTree: (repoTree: TreeNode[]) => set({ repoTree }),
}));

export default useRepoStore;
