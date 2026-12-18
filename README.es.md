[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

# ARA 2017 — Panel de Robots de Logística Hospitalaria

![logo](assets/logo.svg)

**La entrega correcta, por el pasillo correcto, a tiempo.**

## Qué hace

Organiza entregas de robots hospitalarios por distancia, espera de ascensor, urgencia y prioridad estéril, estimando llegada y señalando rutas ajustadas.

> Panel de logística solamente: no sustituye protocolos hospitalarios, control de infecciones ni priorización clínica.

Formato de entrada: JSON `{"items":[{"name": "...", `distance_m` (Distancia (m)), `elevator_wait_min` (Espera de ascensor (min)), `urgency_pct` (Urgencia (%)), `sterile_priority_pct` (Prioridad estéril (%))}]}`. Each item gets a 0–100 score, a level (`strong`/`steady`/`review`), flags, and minutos estimados de llegada; the summary reports count, average, best item, items needing attention and total derived.

## Captura de pantalla

![print](assets/print.png)

## Demostración (determinística, sin conexión, datos ficticios)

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
   "name": "Farmacia a sala 4B",
   "score": 66.8,
   "level": "steady",
   "derived": 13.0,
   "flags": []
  },
  {
   "name": "Muestras de laboratorio a análisis",
   "score": 82.1,
   "level": "strong",
   "derived": 8.6,
   "flags": [
    "strong"
   ]
  },
  {
   "name": "Kits estériles a quirófano",
   "score": 68.9,
   "level": "steady",
   "derived": 18.9,
   "flags": []
  },
  {
   "name": "Ronda de ropa blanca, turno noche",
   "score": 38.3,
   "level": "review",
   "derived": 16.4,
   "flags": [
    "watch:distance_m",
    "review"
   ]
  },
  {
   "name": "Bandejas de comida a recuperación",
   "score": 56.1,
   "level": "steady",
   "derived": 11.0,
   "flags": []
  }
 ],
 "summary": {
  "count": 5,
  "average": 62.4,
  "best": "Muestras de laboratorio a análisis",
  "caution": 2,
  "total_derived": 67.9
 }
}
```

## Gráfico de notas

![grafico](assets/grafico.svg)

## API

- `GET /api/health` → `{"ok":true,"agente":"ara2017","porta":20170}`
- `GET /api/demo` → demo analysis JSON
- `POST /api/board` with the input JSON above → analysis JSON

The web UI is fully trilingual (EN/PT/ES selector, preference saved in localStorage, English by default).

## Pruebas

```bash
make check
```

## Privacidad

Local y privado: el servidor escucha solo en 127.0.0.1:20170, sin red externa, sin CDN, sin telemetría, solo biblioteca estándar, cero dependencias.

## Límites honestos

Las notas son estimaciones ponderadas transparentes de las cuatro entradas, no mediciones. Los valores derivados son estimaciones de planificación; valida con datos reales y profesionales cualificados antes de actuar.

## Licencia

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
