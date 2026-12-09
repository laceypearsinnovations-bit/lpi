# Graph Report - lpi  (2026-12-09)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 177 nodes · 267 edges · 23 communities (11 shown, 12 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `81935ee9`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Community 0
- Community 1
- Community 2
- Community 3
- Community 4
- Community 5
- Community 6
- Community 7
- Community 8
- Community 9
- Community 10
- Community 11
- Community 12
- Community 13
- Community 14
- Community 15
- Community 16
- Community 17
- Community 18
- Community 19
- Community 20
- Community 21
- Community 22

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 22 edges
2. `react-i18next` - 10 edges
3. `react-router` - 8 edges
4. `scripts` - 8 edges
5. `PageMetadata()` - 7 edges
6. `compilerOptions` - 6 edges
7. `SiteLayout()` - 5 edges
8. `Capabilities()` - 5 edges
9. `WebsitePackages()` - 5 edges
10. `react` - 5 edges

## Surprising Connections (you probably didn't know these)
- `Root()` --calls--> `SiteLayout()`  [EXTRACTED]
  ui/src/root.tsx → ui/src/components/layout/SiteLayout.tsx
- `Contact()` --calls--> `PageMetadata()`  [EXTRACTED]
  ui/src/pages/Contact.tsx → ui/src/components/PageMetadata.tsx
- `CustomTypeOptions` --references--> `defaultNS`  [EXTRACTED]
  ui/src/i18next.d.ts → ui/src/common/i18n.ts
- `CustomTypeOptions` --references--> `resources`  [EXTRACTED]
  ui/src/i18next.d.ts → ui/src/common/i18n.ts
- `Layout()` --calls--> `detectBrowserLanguage()`  [EXTRACTED]
  ui/src/root.tsx → ui/src/common/i18n.ts

## Import Cycles
- None detected.

## Communities (23 total, 12 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.08
Nodes (23): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, jsx, lib, module, moduleResolution (+15 more)

### Community 1 - "Community 1"
Cohesion: 0.11
Nodes (19): @emotion/react, @emotion/styled, @fontsource/barlow-condensed, graphify, isbot, react-dom, @react-router/node, dependencies (+11 more)

### Community 2 - "Community 2"
Cohesion: 0.13
Nodes (14): @eslint/compat, typescript-eslint, @typescript-eslint/parser, baseESLintConfig, eslintConfig, jsxA11yConfig, patchedImportPlugin, patchedReactHooksPlugin (+6 more)

### Community 3 - "Community 3"
Cohesion: 0.23
Nodes (10): @mui/material, react, detectBrowserLanguage(), setLanguage(), AppTheme(), theme, SiteLayout(), Wordmark() (+2 more)

### Community 4 - "Community 4"
Cohesion: 0.35
Nodes (9): react-i18next, react-router, Capabilities(), PageMetadata(), PageMetadataProps, WebsitePackages(), Contact(), Home() (+1 more)

### Community 5 - "Community 5"
Cohesion: 0.19
Nodes (10): i18next, i18next-browser-languagedetector, i18next@^26.3.1, i18next-browser-languagedetector@^8.2.1, defaultNS, i18nOptions, languageDetector, resources (+2 more)

### Community 6 - "Community 6"
Cohesion: 0.15
Nodes (12): prettier, @types/react, @types/react-dom, description, prettier@^3.8.4, @types/react@^19.2.17, @types/react-dom@^19.2.3, license (+4 more)

### Community 7 - "Community 7"
Cohesion: 0.18
Nodes (11): eslint, globals, @types/node, typescript, @typescript-eslint/eslint-plugin, devDependencies, eslint@9.39.4, globals@^17.6.0 (+3 more)

### Community 8 - "Community 8"
Cohesion: 0.20
Nodes (4): @react-router/dev, vite, @react-router/dev@^7.18.7, vite@8.0.16

### Community 9 - "Community 9"
Cohesion: 0.25
Nodes (8): scripts, build, dev, format, lint, lint:fix, preview, typecheck

### Community 10 - "Community 10"
Cohesion: 0.25
Nodes (7): compilerOptions, allowSyntheticDefaultImports, module, moduleResolution, noEmit, skipLibCheck, include

## Knowledge Gaps
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react-i18next` connect `Community 4` to `Community 1`, `Community 3`, `Community 5`, `Community 6`?**
  _High betweenness centrality (0.109) - this node is a cross-community bridge._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.08333333333333333 - nodes in this community are weakly interconnected._
- **Why does `devDependencies` connect `Community 7` to `Community 2`, `Community 6`, `Community 8`, `Community 11`, `Community 12`, `Community 13`, `Community 14`, `Community 15`, `Community 16`, `Community 17`, `Community 18`, `Community 19`?**
  _High betweenness centrality (0.099) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Why does `scripts` connect `Community 9` to `Community 6`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._