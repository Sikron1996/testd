# x402 + Vercel demo (Mint success)

Готовий проєкт під Vercel.

## Що є

- `/.well-known/x402` → віддає x402-конфіг з твоїми параметрами
- `/api/mint` → повертає `{ ok: true, message: "Mint success" }`

Параметри вшиті:
- network: bsc
- payTo: 0xF97a410f2f0b64Cb5820baD63d878c3A967235AA
- description: NFT MINT x402bpunk
- maxAmountRequired: 1
- asset: USD1
- resource: /api/mint

## Деплой

1. Створи новий проєкт у Vercel
2. Завантаж цей код (або запуш в GitHub і під’єднай)
3. Після деплою відкрий:
   - https://your-app.vercel.app/.well-known/x402
   - https://your-app.vercel.app/api/mint
