"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function CreateProduct() {
  const [form, setForm] = useState({ name: "", price: "", description: "", image: "" });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/products/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        router.push("/dashboard");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      backgroundColor: '#B4F8C8', // Hijau Mint Pastel (Khas Admin)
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
        maxWidth: '380px', // Makin compact makin ganteng
        transform: 'rotate(1.5deg)' 
      }}>
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
            <div style={{ 
                backgroundColor: '#FFAEBC', // Pink Pastel buat Header
                border: '3px solid #000', 
                display: 'inline-block', 
                padding: '6px 15px', 
                borderRadius: '12px', 
                transform: 'rotate(-3deg)',
                boxShadow: '4px 4px 0px #000',
                marginBottom: '10px'
            }}>
                <h1 style={{ fontSize: '18px', fontWeight: '900', margin: 0, color: '#000' }}>ADMIN_ENTRY_</h1>
            </div>
            <p style={{ fontSize: '12px', fontWeight: '900', color: '#000', margin: 0 }}>TAMBAH STOK BARU 👟</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '12px' }}>
            <label style={{ fontWeight: '900', fontSize: '11px', display: 'block', marginBottom: '4px' }}>PRODUCT_NAME</label>
            <input 
              style={{ width: '100%', padding: '10px', border: '3px solid #000', borderRadius: '10px', fontWeight: 'bold', fontSize: '13px', outline: 'none', boxSizing: 'border-box', backgroundColor: '#FDFDFF' }}
              placeholder="Vans, Jordan, etc..." 
              onChange={e => setForm({...form, name: e.target.value})} 
              required 
            />
          </div>

          <div style={{ marginBottom: '12px' }}>
            <label style={{ fontWeight: '900', fontSize: '11px', display: 'block', marginBottom: '4px' }}>PRICE_(RP)</label>
            <input 
              type="number"
              style={{ width: '100%', padding: '10px', border: '3px solid #000', borderRadius: '10px', fontWeight: 'bold', fontSize: '13px', outline: 'none', boxSizing: 'border-box', backgroundColor: '#FDFDFF' }}
              placeholder="Contoh: 1200000" 
              onChange={e => setForm({...form, price: e.target.value})} 
              required 
            />
          </div>

          <div style={{ marginBottom: '12px' }}>
            <label style={{ fontWeight: '900', fontSize: '11px', display: 'block', marginBottom: '4px' }}>IMAGE_URL</label>
            <input 
              style={{ width: '100%', padding: '10px', border: '3px solid #000', borderRadius: '10px', fontWeight: 'bold', fontSize: '13px', outline: 'none', boxSizing: 'border-box', backgroundColor: '#FDFDFF' }}
              placeholder="https://link-foto.com/foto.jpg" 
              onChange={e => setForm({...form, image: e.target.value})} 
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ fontWeight: '900', fontSize: '11px', display: 'block', marginBottom: '4px' }}>DESCRIPTION</label>
            <textarea 
              style={{ width: '100%', padding: '10px', border: '3px solid #000', borderRadius: '10px', fontWeight: 'bold', fontSize: '13px', outline: 'none', boxSizing: 'border-box', backgroundColor: '#FDFDFF', height: '60px', resize: 'none' }}
              placeholder="Deskripsi singkat..." 
              onChange={e => setForm({...form, description: e.target.value})} 
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            style={{ 
                width: '100%', 
                backgroundColor: '#A2D2FF', // Biru Pastel buat Tombol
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
            {loading ? "SAVING..." : "SAVE_PRODUCT_🚀"}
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
          [ GO BACK ]
        </Link>
      </div>
    </div>
  );
}