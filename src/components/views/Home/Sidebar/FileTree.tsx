import { DTooltip } from '@/components/DTooltip';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import useRepoStore from '@/store/repoStore';
import { TreeNode } from '@/types';
import { ChevronRightIcon, FileIcon, FolderIcon } from 'lucide-react';

export const FileTree = () => {
  const { repoTree, selectedFile, setSelectedFile } = useRepoStore();

  const renderItem = (fileItem: TreeNode) => {
    if ('children' in fileItem) {
      return (
        <Collapsible key={fileItem.name}>
          <CollapsibleTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              className="group hover:bg-accent hover:text-accent-foreground w-full justify-start transition-none px-0"
            >
              <DTooltip content={fileItem.name}>
                <div className="flex items-center gap-2 w-full h-full px-2">
                  <ChevronRightIcon className="transition-transform group-data-[state=open]:rotate-90" />
                  <FolderIcon />
                  <span className="truncate">{fileItem.name}</span>
                </div>
              </DTooltip>
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="style-lyra:ml-4 mt-1 ml-5">
            <div className="flex flex-col gap-1">
              {fileItem.children?.map((child) => renderItem(child))}
            </div>
          </CollapsibleContent>
        </Collapsible>
      );
    }
    return (
      <DTooltip key={fileItem.name} content={fileItem.name}>
        <Button
          onClick={() => setSelectedFile(fileItem)}
          variant="link"
          size="sm"
          className="text-foreground w-full justify-start gap-2"
        >
          <FileIcon />
          <span className="truncate">{fileItem.name}</span>
        </Button>
      </DTooltip>
    );
  };

  return (
    <Card className="gap-2 w-full min-w-[176px] h-full pt-6 rounded-none border-t-0 max-h-full overflow-y-auto">
      <CardContent className="px-4">
        <div className="flex flex-col gap-1">
          {repoTree.map((node) => renderItem(node))}
        </div>
      </CardContent>
    </Card>
  );
};
