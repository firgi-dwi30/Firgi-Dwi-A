"use client";
import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    
    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (res.ok) {
      router.push("/dashboard"); 
      router.refresh();
    } else {
      setError("Waduh! Email atau Password salah tuh.");
    }
  };

  return (
    <div style={{ 
      backgroundColor: '#FFDE03', 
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
          transform: 'rotate(-1deg)'
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
            <div style={{ 
                backgroundColor: '#A2D2FF', 
                border: '4px solid #000', 
                display: 'inline-block', 
                padding: '10px 20px', 
                borderRadius: '15px', 
                transform: 'rotate(2deg)',
                boxShadow: '4px 4px 0px #000',
                marginBottom: '15px'
            }}>
                <h1 style={{ fontSize: '32px', fontWeight: '900', margin: 0, color: '#000' }}>LOGIN_SYS</h1>
            </div>
            {/* Teks ini sekarang jadi Hitam Pekat (Bold) */}
            <p style={{ fontWeight: '900', fontSize: '14px', color: '#000' }}>MASUK BUAT CARI DRIP TERBARU! 🔥</p>
        </div>
        
        {error && (
            <div style={{ 
                backgroundColor: '#FF3131', 
                color: '#fff', 
                border: '3px solid #000', 
                padding: '10px', 
                marginBottom: '20px', 
                fontWeight: '900', 
                textAlign: 'center',
                borderRadius: '10px'
            }}>
                {error}
            </div>
        )}
        
        <div style={{ marginBottom: '20px' }}>
          {/* Label dikasih background dikit biar makin pop-out */}
          <span style={{ 
            backgroundColor: '#000', 
            color: '#fff', 
            padding: '2px 8px', 
            fontSize: '12px', 
            fontWeight: '900',
            display: 'inline-block',
            marginBottom: '5px'
          }}>EMAIL_ADDRESS</span>
          <input 
            type="email" 
            style={{ 
                width: '100%', 
                padding: '12px', 
                border: '4px solid #000', 
                borderRadius: '12px', 
                fontWeight: 'bold',
                outline: 'none',
                boxSizing: 'border-box',
                color: '#000', // Pastikan teks input warna hitam
                backgroundColor: '#F0F0F0'
            }}
            placeholder="your@email.com"
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div style={{ marginBottom: '30px' }}>
          <span style={{ 
            backgroundColor: '#000', 
            color: '#fff', 
            padding: '2px 8px', 
            fontSize: '12px', 
            fontWeight: '900',
            display: 'inline-block',
            marginBottom: '5px'
          }}>PASSWORD</span>
          <input 
            type="password" 
            style={{ 
                width: '100%', 
                padding: '12px', 
                border: '4px solid #000', 
                borderRadius: '12px', 
                fontWeight: 'bold',
                outline: 'none',
                boxSizing: 'border-box',
                color: '#000', // Pastikan teks input warna hitam
                backgroundColor: '#F0F0F0'
            }}
            placeholder="********"
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button 
            type="submit" 
            style={{ 
                width: '100%', 
                backgroundColor: '#00FF41', 
                color: '#000', 
                padding: '15px', 
                borderRadius: '15px', 
                border: '4px solid #000', 
                fontWeight: '900', 
                fontSize: '18px',
                cursor: 'pointer',
                boxShadow: '6px 6px 0px #000',
                transition: '0.2s'
            }}
        >
          GAS LOGIN! 🚀
        </button>

        <p style={{ marginTop: '25px', textAlign: 'center', fontWeight: '900', fontSize: '14px', color: '#000' }}>
          BELUM PUNYA AKUN?{" "}
          <Link href="/register" style={{ 
            color: '#000', 
            textDecoration: 'none', 
            backgroundColor: '#FFBDFF', 
            padding: '4px 10px',
            border: '3px solid #000',
            display: 'inline-block',
            marginLeft: '5px'
          }}>
            DAFTAR DI SINI
          </Link>
        </p>
      </form>
    </div>
  );
}