import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "../../../app/api/auth/[...nextauth]/route";

export default async function handler(req, res) {
  if (req.method !== "DELETE") return res.status(405).end();

  const session = await getServerSession(req, res, authOptions);
  if (!session || session.user.role.toUpperCase() !== "ADMIN") {
    return res.status(401).json({ message: "Bukan Admin!" });
  }

  const { id } = req.query;

  try {
    await prisma.product.delete({
      where: { id: id },
    });
    return res.status(200).json({ message: "Produk dihapus" });
  } catch (error) {
    return res.status(500).json({ message: "Gagal hapus" });
  }
}