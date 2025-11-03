export default function handler(req, res) {
  // Тут мав би прилітати підтверджений платіж від x402-клієнта
  // Але за вимогою — просто повертаємо Mint success
  res.status(200).json({
    ok: true,
    message: "Mint success"
  });
}
