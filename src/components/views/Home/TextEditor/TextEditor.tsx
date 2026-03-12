'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import useRepoStore from '@/store/repoStore';

import { EditorView, keymap } from '@codemirror/view';
import { indentWithTab } from '@codemirror/commands';
import { indentationMarkers } from '@replit/codemirror-indentation-markers';
import { nord } from 'cm6-theme-nord';

import { TreeNode } from '@/types';
import { customTheme } from '@/app/features/editor/extensions/theme';
import { getLanguageExtension } from '@/app/features/editor/extensions/language-extension';
import { customSetup } from '@/app/features/editor/extensions/custom-setup';

export const TextEditor = () => {
  const { selectedFile } = useRepoStore();
  const [fileContent, setFileContent] = useState<string | undefined>(undefined);

  const editorRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<EditorView | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const getFileContent = async (file: TreeNode | null) => {
    if (!file || file.handle instanceof FileSystemDirectoryHandle) return '';

    const fileHandle = await file.handle.getFile();
    const fileContent = await fileHandle.text();
    setFileContent(fileContent);
  };

  const handleSave = async (content: string) => {
    if (!selectedFile || !content) return;
    if (selectedFile.handle instanceof FileSystemDirectoryHandle) return;

    const writable = await selectedFile.handle.createWritable();
    await writable.write(content);
    await writable.close();
  };

  const languageExtension = useMemo(
    () => getLanguageExtension(selectedFile?.name ?? ''),
    [selectedFile?.name],
  );

  useEffect(() => {
    getFileContent(selectedFile);
  }, [selectedFile]);

  useEffect(() => {
    if (!editorRef.current) return;
    viewRef.current = new EditorView({
      doc: fileContent ?? 'Start typing...',
      parent: editorRef.current,
      extensions: [
        customSetup,
        customTheme,
        languageExtension,
        nord,
        keymap.of([indentWithTab]),
        indentationMarkers(),
        EditorView.updateListener.of((update) => {
          if (update.docChanged) {
            if (timeoutRef.current) {
              clearTimeout(timeoutRef.current);
            }

            timeoutRef.current = setTimeout(() => {
              handleSave(update.state.doc.toString());
            }, 1000);
          }
        }),
      ],
    });

    return () => {
      viewRef.current?.destroy();
    };
  }, [languageExtension]);

  useEffect(() => {
    if (!viewRef.current || fileContent === undefined) return;

    const view = viewRef.current;
    view.dispatch({
      changes: { from: 0, to: view.state.doc.length, insert: fileContent },
    });
  }, [fileContent]);

  return <div ref={editorRef} className="h-full w-full"></div>;
};
