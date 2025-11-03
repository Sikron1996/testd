export default function handler(req, res) {
  const config = {
    x402Version: 1,
    accepts: [
      {
        scheme: "exact",
        network: "bsc",
        maxAmountRequired: "1",
        resource: "/api/mint",
        description: "NFT MINT x402bpunk",
        mimeType: "application/json",
        payTo: "0xF97a410f2f0b64Cb5820baD63d878c3A967235AA",
        maxTimeoutSeconds: 300,
        asset: "USD1"
      }
    ]
  };
  res.status(200).json(config);
}
