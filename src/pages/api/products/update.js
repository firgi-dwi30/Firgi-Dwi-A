import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "../../../app/api/auth/[...nextauth]/route";

export default async function handler(req, res) {
  if (req.method !== "PUT") return res.status(405).end();

  const session = await getServerSession(req, res, authOptions);
  if (!session || session.user.role.toUpperCase() !== "ADMIN") {
    return res.status(401).json({ message: "Akses Ditolak" });
  }

  const { id, name, price, description, image } = req.body;

  try {
    const updatedProduct = await prisma.product.update({
      where: { id: id },
      data: {
        name,
        description,
        image,
        price: Number(price),
      },
    });
    return res.status(200).json(updatedProduct);
  } catch (error) {
    return res.status(500).json({ message: "Gagal update produk" });
  }
}