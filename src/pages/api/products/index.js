import { prisma } from "@/lib/prisma";

export default async function handler(req, res) {
  // Hanya boleh metode GET (ambil data)
  if (req.method !== "GET") {
    return res.status(405).end();
  }

  try {
    const products = await prisma.product.findMany({
      orderBy: { createdAt: "desc" }, // Produk terbaru muncul di atas
    });
    return res.status(200).json(products);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Gagal mengambil data produk" });
  }
}