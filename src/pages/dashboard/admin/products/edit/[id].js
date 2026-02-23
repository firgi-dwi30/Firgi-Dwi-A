"use client";
import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation"; // Pakai hooks terbaru Next.js
import Link from "next/link";

export default function EditProduct() {
  const router = useRouter();
  const params = useParams(); // Ambil ID produk
  const id = params?.id;
  
  const [form, setForm] = useState({ name: "", price: "", description: "", image: "" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      fetch("/api/products")
        .then((res) => res.json())
        .then((data) => {
          const product = data.find((p) => p.id === id);
          if (product) setForm(product);
          setLoading(false);
        });
    }
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("/api/products/update", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, id }),
    });

    if (res.ok) {
      router.push("/dashboard");
    }
  };

  if (loading) return (
    <div style={{ backgroundColor: '#D5AAFF', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Lexend, sans-serif' }}>
        <h2 style={{ fontWeight: '900', border: '4px solid #000', padding: '10px 20px', backgroundColor: '#fff' }}>FETCHING_DATA...</h2>
    </div>
  );

  return (
    <div style={{ 
      backgroundColor: '#D5AAFF', // Ungu Pastel biar beda dari Create Product
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      fontFamily: '"Lexend", "Arial Black", sans-serif',
      padding: '20px'
    }}>
      <div style={{ 
        backgroundColor: '#fff', 
        border: '5px solid #000', 
        padding: '30px', 
        borderRadius: '25px', 
        boxShadow: '10px 10px 0px #000', 
        width: '100%',
        maxWidth: '380px',
        transform: 'rotate(-1.5deg)' // Miring berlawanan arah dari Create biar variasi
      }}>
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
            <div style={{ 
                backgroundColor: '#B8FF25', // Hijau Stabilo buat pemanis
                border: '3px solid #000', 
                display: 'inline-block', 
                padding: '6px 15px', 
                borderRadius: '12px', 
                transform: 'rotate(3deg)',
                boxShadow: '4px 4px 0px #000',
                marginBottom: '10px'
            }}>
                <h1 style={{ fontSize: '18px', fontWeight: '900', margin: 0, color: '#000' }}>EDIT_DRIP_</h1>
            </div>
            <p style={{ fontSize: '12px', fontWeight: '900', color: '#000' }}>UPDATE INFORMASI PRODUK 📝</p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* NAMA */}
          <div style={{ marginBottom: '12px' }}>
            <label style={{ fontWeight: '900', fontSize: '11px', display: 'block', marginBottom: '4px' }}>PRODUCT_NAME</label>
            <input 
              value={form.name}
              style={{ width: '100%', padding: '10px', border: '3px solid #000', borderRadius: '10px', fontWeight: 'bold', fontSize: '13px', outline: 'none', boxSizing: 'border-box', backgroundColor: '#FDFDFF' }}
              onChange={e => setForm({...form, name: e.target.value})} 
              required 
            />
          </div>

          {/* HARGA */}
          <div style={{ marginBottom: '12px' }}>
            <label style={{ fontWeight: '900', fontSize: '11px', display: 'block', marginBottom: '4px' }}>PRICE_(RP)</label>
            <input 
              type="number" 
              value={form.price}
              style={{ width: '100%', padding: '10px', border: '3px solid #000', borderRadius: '10px', fontWeight: 'bold', fontSize: '13px', outline: 'none', boxSizing: 'border-box', backgroundColor: '#FDFDFF' }}
              onChange={e => setForm({...form, price: e.target.value})} 
              required 
            />
          </div>

          {/* GAMBAR */}
          <div style={{ marginBottom: '12px' }}>
            <label style={{ fontWeight: '900', fontSize: '11px', display: 'block', marginBottom: '4px' }}>IMAGE_URL</label>
            <input 
              value={form.image}
              style={{ width: '100%', padding: '10px', border: '3px solid #000', borderRadius: '10px', fontWeight: 'bold', fontSize: '13px', outline: 'none', boxSizing: 'border-box', backgroundColor: '#FDFDFF' }}
              onChange={e => setForm({...form, image: e.target.value})} 
            />
          </div>

          {/* DESKRIPSI */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ fontWeight: '900', fontSize: '11px', display: 'block', marginBottom: '4px' }}>DESCRIPTION</label>
            <textarea 
              value={form.description}
              style={{ width: '100%', padding: '10px', border: '3px solid #000', borderRadius: '10px', fontWeight: 'bold', fontSize: '13px', outline: 'none', boxSizing: 'border-box', backgroundColor: '#FDFDFF', height: '60px', resize: 'none' }}
              onChange={e => setForm({...form, description: e.target.value})} 
            />
          </div>

          <button 
            type="submit" 
            style={{ 
                width: '100%', 
                backgroundColor: '#00FF41', // Hijau neon tetap buat aksi sukses
                color: '#000', 
                padding: '12px', 
                borderRadius: '12px', 
                border: '3px solid #000', 
                fontWeight: '900', 
                fontSize: '15px',
                cursor: 'pointer',
                boxShadow: '4px 4px 0px #000',
            }}
          >
            UPDATE_CHANGES_💾
          </button>
        </form>

        <Link href="/dashboard" style={{ 
          display: 'block', 
          textAlign: 'center', 
          marginTop: '15px', 
          color: '#000', 
          fontWeight: '900', 
          fontSize: '11px',
          textDecoration: 'none',
          opacity: 0.7
        }}>
          [ DISCARD_CHANGES ]
        </Link>
      </div>
    </div>
  );
}