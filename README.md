[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

# ARA 2017 — Hospital Logistics Robot Board

![logo](assets/logo.svg)

**The right delivery, down the right corridor, on time.**

## What it does

Boards hospital delivery robot runs by distance, elevator wait, urgency and sterile priority, estimating arrival and flagging tight routes.

> Logistics board only: it does not replace hospital protocols, infection control or clinical prioritisation.

Input format: JSON `{"items":[{"name": "...", `distance_m` (Distance (m)), `elevator_wait_min` (Elevator wait (min)), `urgency_pct` (Urgency (%)), `sterile_priority_pct` (Sterile priority (%))}]}`. Each item gets a 0–100 score, a level (`strong`/`steady`/`review`), flags, and estimated arrival minutes; the summary reports count, average, best item, items needing attention and total derived.

## Screenshot

![print](assets/print.png)

## Demo (deterministic, offline, fictional data)

```bash
./bin/ara2017 demo
./bin/ara2017 board exemplo/items.json
./bin/ara2017 grafico assets/grafico.svg
./bin/ara2017 serve   # http://127.0.0.1:20170
./bin/ara2017 --version
```

```json
{
 "agent": "ara2017",
 "date": "2026-12-18",
 "items": [
  {
   "name": "Pharmacy to ward 4B",
   "score": 66.8,
   "level": "steady",
   "derived": 13.0,
   "flags": []
  },
  {
   "name": "Lab samples to analysis",
   "score": 82.1,
   "level": "strong",
   "derived": 8.6,
   "flags": [
    "strong"
   ]
  },
  {
   "name": "Sterile kits to operating theatre",
   "score": 68.9,
   "level": "steady",
   "derived": 18.9,
   "flags": []
  },
  {
   "name": "Linen round, night shift",
   "score": 38.3,
   "level": "review",
   "derived": 16.4,
   "flags": [
    "watch:distance_m",
    "review"
   ]
  },
  {
   "name": "Meal trays to recovery",
   "score": 56.1,
   "level": "steady",
   "derived": 11.0,
   "flags": []
  }
 ],
 "summary": {
  "count": 5,
  "average": 62.4,
  "best": "Lab samples to analysis",
  "caution": 2,
  "total_derived": 67.9
 }
}
```

## Score chart

![grafico](assets/grafico.svg)

## API

- `GET /api/health` → `{"ok":true,"agente":"ara2017","porta":20170}`
- `GET /api/demo` → demo analysis JSON
- `POST /api/board` with the input JSON above → analysis JSON

The web UI is fully trilingual (EN/PT/ES selector, preference saved in localStorage, English by default).

## Tests

```bash
make check
```

## Privacy

Local and private: the server binds only to 127.0.0.1:20170, no external network, no CDN, no telemetry, standard library only, zero dependencies.

## Honest limits

Scores are transparent weighted estimates from the four inputs, not measurements. Derived values are planning estimates; validate with real data and qualified professionals before acting.

## License

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
