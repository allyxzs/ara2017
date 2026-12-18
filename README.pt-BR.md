[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

# ARA 2017 — Painel de Robôs de Logística Hospitalar

![logo](assets/logo.svg)

**A entrega certa, pelo corredor certo, na hora certa.**

## O que faz

Organiza entregas de robôs hospitalares por distância, espera de elevador, urgência e prioridade estéril, estimando chegada e sinalizando rotas apertadas.

> Painel de logística apenas: não substitui protocolos hospitalares, controle de infecção ou priorização clínica.

Formato de entrada: JSON `{"items":[{"name": "...", `distance_m` (Distância (m)), `elevator_wait_min` (Espera de elevador (min)), `urgency_pct` (Urgência (%)), `sterile_priority_pct` (Prioridade estéril (%))}]}`. Each item gets a 0–100 score, a level (`strong`/`steady`/`review`), flags, and minutos estimados de chegada; the summary reports count, average, best item, items needing attention and total derived.

## Captura de tela

![print](assets/print.png)

## Demonstração (determinística, offline, dados fictícios)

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
   "name": "Farmácia para enfermaria 4B",
   "score": 66.8,
   "level": "steady",
   "derived": 13.0,
   "flags": []
  },
  {
   "name": "Amostras de laboratório para análise",
   "score": 82.1,
   "level": "strong",
   "derived": 8.6,
   "flags": [
    "strong"
   ]
  },
  {
   "name": "Kits estéreis para centro cirúrgico",
   "score": 68.9,
   "level": "steady",
   "derived": 18.9,
   "flags": []
  },
  {
   "name": "Ronda de rouparia, turno da noite",
   "score": 38.3,
   "level": "review",
   "derived": 16.4,
   "flags": [
    "watch:distance_m",
    "review"
   ]
  },
  {
   "name": "Bandejas de refeição para recuperação",
   "score": 56.1,
   "level": "steady",
   "derived": 11.0,
   "flags": []
  }
 ],
 "summary": {
  "count": 5,
  "average": 62.4,
  "best": "Amostras de laboratório para análise",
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

## Testes

```bash
make check
```

## Privacidade

Local e privado: o servidor escuta só em 127.0.0.1:20170, sem rede externa, sem CDN, sem telemetria, só biblioteca padrão, zero dependências.

## Limites honestos

As notas são estimativas ponderadas transparentes das quatro entradas, não medições. Valores derivados são estimativas de planejamento; valide com dados reais e profissionais qualificados antes de agir.

## Licença

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
