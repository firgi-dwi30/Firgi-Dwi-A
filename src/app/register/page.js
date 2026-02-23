"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const res = await fetch("/api/auth/register", {
      method: "POST",
      body: JSON.stringify(form),
      headers: { "Content-Type": "application/json" },
    });

    if (res.ok) {
      router.push("/login");
    } else {
      alert("Registrasi Gagal! Coba cek lagi datanya.");
    }
  };

  return (
    <div style={{ 
      backgroundColor: '#A2D2FF', // Biru langit selaras sama dashboard
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      fontFamily: '"Lexend", "Arial Black", sans-serif',
      padding: '20px'
    }}>
      <form 
        onSubmit={handleSubmit} 
        style={{ 
          backgroundColor: '#fff', 
          border: '6px solid #000', 
          padding: '40px', 
          borderRadius: '30px', 
          boxShadow: '15px 15px 0px #000', 
          width: '100%',
          maxWidth: '400px',
          transform: 'rotate(1deg)' 
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
            <div style={{ 
                backgroundColor: '#FFBDFF', // Pink cerah buat badge header
                border: '4px solid #000', 
                display: 'inline-block', 
                padding: '10px 20px', 
                borderRadius: '15px', 
                transform: 'rotate(-2deg)',
                boxShadow: '4px 4px 0px #000',
                marginBottom: '15px'
            }}>
                <h1 style={{ fontSize: '28px', fontWeight: '900', margin: 0, color: '#000' }}>JOIN_SQUAD!</h1>
            </div>
            <p style={{ fontWeight: '900', fontSize: '14px', color: '#000' }}>BUAT AKUN BIAR BISA BELANJA 👟</p>
        </div>
        
        <div style={{ marginBottom: '15px' }}>
          <span style={{ backgroundColor: '#000', color: '#fff', padding: '2px 8px', fontSize: '12px', fontWeight: '900', display: 'inline-block', marginBottom: '5px' }}>FULL_NAME</span>
          <input 
            type="text" 
            style={{ width: '100%', padding: '12px', border: '4px solid #000', borderRadius: '12px', fontWeight: 'bold', color: '#000', outline: 'none', boxSizing: 'border-box', backgroundColor: '#F0F0F0' }}
            placeholder="Siapa namamu?"
            onChange={(e) => setForm({...form, name: e.target.value})} 
            required 
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <span style={{ backgroundColor: '#000', color: '#fff', padding: '2px 8px', fontSize: '12px', fontWeight: '900', display: 'inline-block', marginBottom: '5px' }}>EMAIL_ADDRESS</span>
          <input 
            type="email" 
            style={{ width: '100%', padding: '12px', border: '4px solid #000', borderRadius: '12px', fontWeight: 'bold', color: '#000', outline: 'none', boxSizing: 'border-box', backgroundColor: '#F0F0F0' }}
            placeholder="email@keren.com"
            onChange={(e) => setForm({...form, email: e.target.value})} 
            required 
          />
        </div>

        <div style={{ marginBottom: '25px' }}>
          <span style={{ backgroundColor: '#000', color: '#fff', padding: '2px 8px', fontSize: '12px', fontWeight: '900', display: 'inline-block', marginBottom: '5px' }}>PASSWORD</span>
          <input 
            type="password" 
            style={{ width: '100%', padding: '12px', border: '4px solid #000', borderRadius: '12px', fontWeight: 'bold', color: '#000', outline: 'none', boxSizing: 'border-box', backgroundColor: '#F0F0F0' }}
            placeholder="Minimal 6 karakter"
            onChange={(e) => setForm({...form, password: e.target.value})} 
            required 
          />
        </div>

        <button 
            type="submit" 
            style={{ 
                width: '100%', 
                backgroundColor: '#00FF41', // Hijau selaras sama tombol "Logout" tadi
                color: '#000', 
                padding: '15px', 
                borderRadius: '15px', 
                border: '4px solid #000', 
                fontWeight: '900', 
                fontSize: '18px',
                cursor: 'pointer',
                boxShadow: '6px 6px 0px #000',
            }}
        >
          DAFTAR SEKARANG! 🚀
        </button>

        <p style={{ marginTop: '25px', textAlign: 'center', fontWeight: '900', fontSize: '14px', color: '#000' }}>
          SUDAH PUNYA AKUN?{" "}
          <Link href="/login" style={{ 
            color: '#000', 
            textDecoration: 'none', 
            backgroundColor: '#FFDE03', // Kuning (warna Login Page) buat penanda balik
            padding: '4px 10px',
            border: '3px solid #000',
            display: 'inline-block',
            marginLeft: '5px'
          }}>
            LOGIN AJA
          </Link>
        </p>
      </form>
    </div>
  );
}