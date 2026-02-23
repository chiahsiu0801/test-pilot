# Test Pilot

AI-powered test generation and review — 7–8 week side project.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Week 1: Repo Explorer

The repo explorer shows:

- **File list** — Tree of files (mock data from `src/lib/mockRepo.ts`)
- **Function list** — Functions in the selected file
- **Risk score** — 0–100 with reason (file or function level)
- **Coverage summary** — Statement coverage % and bar

### How it’s built

| Layer | What |
|-------|------|
| **Types** | `src/types/repo.ts` — `FileNode`, `FunctionInfo`, `RiskScore`, `CoverageSummary` |
| **State** | `src/stores/repoStore.ts` — Zustand store for tree, selection, functions, risk, coverage |
| **Hooks** | `useRepoTree()` loads file tree into store; `useFunctionList(fileId, functionId)` loads functions + risk + coverage for selected file/function |
| **UI** | `src/components/repo-explorer/` — `FileTree`, `FunctionList`, `RiskScoreCard`, `CoverageSummaryCard`, `RepoExplorer` (orchestrator) |

Flow: `RepoExplorer` calls `useRepoTree()` and `useFunctionList(selectedFileId, selectedFunctionId)`. User selects a file → store updates → `useFunctionList` runs → functions/risk/coverage filled. Selecting a function can switch risk to function-level (see mock `val-2` in `validate.ts`).

### Replacing mock data

- **File tree:** Replace `MOCK_FILE_TREE` in `useRepoTree` with a `fetch('/api/repo/tree')` (or similar) that returns `FileNode[]`.
- **Functions / risk / coverage:** Replace the logic in `useFunctionList` with API calls keyed by `fileId` (and optionally `functionId` for risk), returning the same types.

## Roadmap

- Week 3: AI streaming panel
- Week 4: Monaco diff + code viewer
- Week 5: Validation loop UI
- Week 6: Coverage charts
- Week 7–8: Collaboration (optional)
