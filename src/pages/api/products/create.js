import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "../../../app/api/auth/[...nextauth]/route";
export default async function handler(req, res) {
  // Hanya boleh metode POST (tambah data)
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  // Cek Keamanan: Gunakan .toUpperCase() agar sinkron dengan database
  const session = await getServerSession(req, res, authOptions);
  if (!session || session.user.role.toUpperCase() !== "ADMIN") {
    return res.status(401).json({ message: "Unauthorized: Khusus Admin" });
  }

  const { name, price, description, image } = req.body;

  // Validasi data
  if (!name || !price) {
    return res.status(400).json({ message: "Nama dan Harga produk wajib diisi" });
  }

  try {
    const product = await prisma.product.create({
      data: {
        name: name,
        description: description || "",
        image: image || "",
        price: Number(price), 
      },
    });
    return res.status(201).json(product);
  } catch (error) {
    console.error("Database Error:", error);
    return res.status(500).json({ message: "Gagal menyimpan ke database" });
  }
}