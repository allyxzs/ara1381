# ARA 1381 — Guia de Genealogia Cultural

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

![logo](assets/logo.svg)

> Galhos azul-tinta, uma história de cada vez.

**Conta histórias e roteiros de genealogia cultural.** (TypeScript, azul tinta / árvore de histórias.)

![print](assets/print.png)

## O que faz

Local/private agent: analyzes the JSON you provide, scores each entry, ranks the
results and surfaces explicit warnings (missing consent/provenance/sources/metadata,
depending on the domain). Trilingual interface EN (default) / PT / ES with a visible
selector and saved preference.

## Resultado real da demo

Fixed offline demo (`./bin/ara1381 demo`, reference date 2026-12-17) — average score **73**:

| Item | Pontuação |
|---|---|
| A travessia de Maria | 95 |
| A oficina do avô | 78 |
| A casa da colina | 46 |

![chart](assets/grafico.svg)

## Como rodar

```sh
./bin/ara1381 demo
./bin/ara1381 guide exemplo/historias.json
./bin/ara1381 grafico assets/grafico.svg
./bin/ara1381 serve   # http://127.0.0.1:13810
make check
```

## API

- `GET /api/health` → `{"ok":true,"agente":"ara1381","porta":13810}`
- `GET /api/demo`
- `POST /api/guide` with the JSON shown in `exemplo/historias.json`

## Testes

`make check` runs the test suite (including trilingual EN/PT/ES coverage: same i18n
keys, selector, saved preference, three linked READMEs), regenerates the chart and
diffs it byte-for-byte, and runs the demo and the main command on the example.

## Privacidade

Runs only on `127.0.0.1:13810`. No external network, no CDN, no telemetry,
standard library only, zero dependencies. Your data never leaves your machine.

## Limites honestos

Scores are transparent heuristics over the fields you provide — they do not verify
facts, authenticity, consent or rights in the real world, and do not replace
community consultation, professional archivists/curators, or official records.
Fictional demo data only.

## Licença

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
