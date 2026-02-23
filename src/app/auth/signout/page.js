"use client";
import { signOut } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function SignOutPage() {
  const router = useRouter();

  return (
    <div style={{ 
      backgroundColor: '#FFDE03', 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      fontFamily: '"Lexend", "Arial Black", sans-serif',
    }}>
      <div style={{ 
        backgroundColor: '#fff', 
        border: '6px solid #000', 
        padding: '40px', 
        borderRadius: '30px', 
        boxShadow: '15px 15px 0px #000', 
        width: '100%',
        maxWidth: '400px',
        textAlign: 'center',
        transform: 'rotate(1.5deg)'
      }}>
        <div style={{ 
            backgroundColor: '#FF3131', 
            border: '4px solid #000', 
            display: 'inline-block', 
            padding: '10px 25px', 
            borderRadius: '15px', 
            transform: 'rotate(-3deg)',
            boxShadow: '5px 5px 0px #000',
            marginBottom: '25px'
        }}>
            <h1 style={{ fontSize: '24px', fontWeight: '900', margin: 0, color: '#fff' }}>EXIT_SESSION_?</h1>
        </div>

        <p style={{ fontWeight: '900', fontSize: '18px', color: '#000', marginBottom: '30px' }}>
            YAKIN MAU LOGOUT? 🔥
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <button 
                onClick={() => signOut({ callbackUrl: '/login' })}
                style={{ 
                    backgroundColor: '#00FF41', 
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
                YUP, LOGOUT! ✌️
            </button>

            <button 
                onClick={() => router.push('/dashboard')}
                style={{ 
                    backgroundColor: '#A2D2FF', 
                    color: '#000', 
                    padding: '12px', 
                    borderRadius: '15px', 
                    border: '4px solid #000', 
                    fontWeight: '900', 
                    fontSize: '16px',
                    cursor: 'pointer',
                    boxShadow: '4px 4px 0px #000',
                }}
            >
                NGGAK JADI DEH
            </button>
        </div>
      </div>
    </div>
  );
}