'use client';

import { Button } from '@/components/ui/button';
import { Sidebar } from '@/components/views/Home/Sidebar/Sidebar';
import { TextEditor } from '@/components/views/Home/TextEditor/TextEditor';
import useRepoStore from '@/store/repoStore';
import { TreeNode } from '@/types';

export default function Home() {
  const { setRepoTree } = useRepoStore();

  const getRepoTree = async (
    folder: FileSystemDirectoryHandle,
  ): Promise<TreeNode[]> => {
    const nodes: TreeNode[] = [];
    for await (const entry of folder.values()) {
      if (entry.kind === 'directory') {
        const children = await getRepoTree(entry);
        nodes.push({ name: entry.name, children, handle: entry });
      } else if (entry.kind === 'file') {
        nodes.push({ name: entry.name, handle: entry });
      }
    }
    return nodes;
  };

  const handleOpenFolder = async () => {
    if (!window.showDirectoryPicker) return;
    const folder = await window.showDirectoryPicker();
    const tree = await getRepoTree(folder);
    setRepoTree(tree);
  };

  return (
    <main className="max-h-screen h-screen flex flex-col">
      <header className="flex justify-between items-center border-b border-slate-200 bg-white px-4 py-3 h-[72px]">
        <div>
          <h1 className="text-xl font-semibold text-slate-800">Test Pilot</h1>
          <p className="text-sm text-slate-500">Repo Explorer</p>
        </div>
        <Button onClick={handleOpenFolder}>Open Folder</Button>
      </header>
      <div className="flex h-[calc(100vh-72px)]">
        <Sidebar />
        <TextEditor />
      </div>
    </main>
  );
}
