# ARA 1381 — Guía de Genealogía Cultural

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

![logo](assets/logo.svg)

> Ramas azul tinta, una historia a la vez.

**Cuenta historias e itinerarios de genealogía cultural.** (TypeScript, azul tinta / árbol de historias.)

![print](assets/print.png)

## Qué hace

Local/private agent: analyzes the JSON you provide, scores each entry, ranks the
results and surfaces explicit warnings (missing consent/provenance/sources/metadata,
depending on the domain). Trilingual interface EN (default) / PT / ES with a visible
selector and saved preference.

## Resultado real de la demo

Fixed offline demo (`./bin/ara1381 demo`, reference date 2026-12-17) — average score **73**:

| Elemento | Puntuación |
|---|---|
| A travessia de Maria | 95 |
| A oficina do avô | 78 |
| A casa da colina | 46 |

![chart](assets/grafico.svg)

## Cómo ejecutar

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

## Pruebas

`make check` runs the test suite (including trilingual EN/PT/ES coverage: same i18n
keys, selector, saved preference, three linked READMEs), regenerates the chart and
diffs it byte-for-byte, and runs the demo and the main command on the example.

## Privacidad

Runs only on `127.0.0.1:13810`. No external network, no CDN, no telemetry,
standard library only, zero dependencies. Your data never leaves your machine.

## Límites honestos

Scores are transparent heuristics over the fields you provide — they do not verify
facts, authenticity, consent or rights in the real world, and do not replace
community consultation, professional archivists/curators, or official records.
Fictional demo data only.

## Licencia

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
