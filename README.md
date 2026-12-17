# ARA 1381 — Cultural Genealogy Guide

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

![logo](assets/logo.svg)

> Ink-blue branches, one story at a time.

**Tells stories and itineraries of cultural genealogy.** (TypeScript, ink blue / story tree.)

![print](assets/print.png)

## What it does

Local/private agent: analyzes the JSON you provide, scores each entry, ranks the
results and surfaces explicit warnings (missing consent/provenance/sources/metadata,
depending on the domain). Trilingual interface EN (default) / PT / ES with a visible
selector and saved preference.

## Real demo result

Fixed offline demo (`./bin/ara1381 demo`, reference date 2026-12-17) — average score **73**:

| Item | Score |
|---|---|
| A travessia de Maria | 95 |
| A oficina do avô | 78 |
| A casa da colina | 46 |

![chart](assets/grafico.svg)

## Run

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

## Tests

`make check` runs the test suite (including trilingual EN/PT/ES coverage: same i18n
keys, selector, saved preference, three linked READMEs), regenerates the chart and
diffs it byte-for-byte, and runs the demo and the main command on the example.

## Privacy

Runs only on `127.0.0.1:13810`. No external network, no CDN, no telemetry,
standard library only, zero dependencies. Your data never leaves your machine.

## Honest limits

Scores are transparent heuristics over the fields you provide — they do not verify
facts, authenticity, consent or rights in the real world, and do not replace
community consultation, professional archivists/curators, or official records.
Fictional demo data only.

## License

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
