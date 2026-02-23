"use client";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const fetchProducts = async () => {
    try {
      const res = await fetch("/api/products");
      const data = await res.json();
      setProducts(data);
    } catch (err) { console.error(err); } finally { setLoading(false); }
  };

  const handleDelete = async (id) => {
    if (confirm("HAPUS DATA INI?")) {
      const res = await fetch(`/api/products/delete?id=${id}`, { method: "DELETE" });
      if (res.ok) fetchProducts();
    }
  };

  useEffect(() => {
    if (status === "authenticated") fetchProducts();
  }, [status]);

  if (status === "loading") return <div style={{ textAlign: 'center', padding: '100px', fontFamily: 'monospace', fontWeight: '900' }}>LOADING_DATABASE_...</div>;
  if (!session) { router.push("/login"); return null; }

  const isAdmin = session.user.role.toLowerCase() === "admin";

  // ============================================================================
  // 1. LAYOUT USER: ULTRA NEO-BRUTALISM (YELLOW VIBE)
  // ============================================================================
  if (!isAdmin) {
    return (
      <div style={{ 
        backgroundColor: '#A2D2FF', 
        minHeight: '100vh', 
        fontFamily: '"Lexend", "Arial Black", sans-serif', 
        color: '#000',
        backgroundImage: 'fixed',
        paddingBottom: '100px'
      }}>
        <nav style={{ 
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
          margin: '20px 40px', padding: '15px 35px', 
          border: '5px solid #000', backgroundColor: '#fff', 
          borderRadius: '100px', 
          boxShadow: '8px 8px 0px #000',
          position: 'sticky', top: 20, zIndex: 100 
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ backgroundColor: '#FFD600', border: '3px solid #000', borderRadius: '50%', width: '35px', height: '35px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '900' }}>S</div>
              <h1 style={{ fontSize: '20px', fontWeight: '900', margin: 0 }}>SHOESKUU_</h1>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button onClick={() => router.push('/dashboard/admin-only')} style={{ background: '#00FF41', border: '3px solid #000', padding: '8px 18px', borderRadius: '50px', fontWeight: '900', cursor: 'pointer', boxShadow: '4px 4px 0px #000' }}>LOCK</button>
            <button onClick={() => window.location.href='/api/auth/signout'} style={{ backgroundColor: '#FF3131', color: '#fff', border: '3px solid #000', padding: '8px 18px', borderRadius: '50px', fontWeight: '900', cursor: 'pointer', boxShadow: '4px 4px 0px #000' }}>EXIT</button>
          </div>
        </nav>

        <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
          <div style={{ position: 'relative', marginBottom: '80px', marginTop: '40px' }}>
              <div style={{ backgroundColor: '#BDB2FF', border: '5px solid #000', padding: '30px', borderRadius: '20px', boxShadow: '12px 12px 0px #000', transform: 'rotate(-1deg)' }}>
                  <h2 style={{ fontSize: '40px', margin: 0, color: '#fff', textShadow: '3px 3px 0px #000' }}>YO, {session.user.name.split(' ')[0]}! 👋</h2>
                  <p style={{ fontSize: '18px', fontWeight: '900', marginTop: '5px' }}>SIAP CARI DRIP BARU HARI INI?</p>
              </div>
              <div style={{ position: 'absolute', top: '-20px', right: '20px', backgroundColor: '#FFD600', border: '4px solid #000', padding: '10px 20px', borderRadius: '15px', fontWeight: '900', transform: 'rotate(5deg)', boxShadow: '5px 5px 0px #000' }}>HOT_DEALS_2026</div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '40px' }}>
            {products.map((product, idx) => (
              <div key={product.id} className="card-pop" style={{ backgroundColor: '#fff', border: '5px solid #000', borderRadius: '25px', boxShadow: '10px 10px 0px #000', padding: '15px', transition: '0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)' }}>
                <div style={{ width: '100%', aspectRatio: '1/1', border: '4px solid #000', borderRadius: '20px', overflow: 'hidden', marginBottom: '15px', backgroundColor: idx % 2 === 0 ? '#FFDE03' : '#FFBDFF' }}>
                  <img src={product.image} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <h4 style={{ fontSize: '20px', margin: '0 0 5px 0', fontWeight: '900' }}>{product.name}</h4>
                <p style={{ fontSize: '13px', lineHeight: '1.3', color: '#444', height: '35px', overflow: 'hidden', marginBottom: '15px' }}>{product.description || "Fresh from the store!"}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ fontSize: '20px', fontWeight: '900', color: '#0066ff' }}>${product.price}</div>
                  <button className="btn-pop" style={{ backgroundColor: '#000', color: '#fff', border: '3px solid #000', padding: '10px 20px', borderRadius: '15px', fontWeight: '900', cursor: 'pointer', boxShadow: '4px 4px 0px #00FF41' }}>BUY</button>
                </div>
                <style jsx>{`
                  .card-pop:hover { transform: scale(1.05) rotate(${idx % 2 === 0 ? '2' : '-2'}deg); }
                  .btn-pop:hover { background-color: #00FF41; color: #000; box-shadow: 4px 4px 0px #000; }
                `}</style>
              </div>
            ))}
          </div>
        </main>
      </div>
    );
  }

  // ============================================================================
  // 2. LAYOUT ADMIN: NEO-BRUTALISM PANEL (CYAN & PURPLE VIBE)
  // ============================================================================
  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#A2D2FF', color: '#000', fontFamily: 'monospace' }}>
      <aside style={{ width: '280px', borderRight: '6px solid #000', padding: '30px', backgroundColor: '#BDB2FF', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div style={{ fontSize: '28px', fontWeight: '900', borderBottom: '6px solid #000', paddingBottom: '20px' }}>ADMIN_FIRGI</div>
        <Link href="/dashboard" style={{ textDecoration: 'none', fontWeight: '900', padding: '15px', border: '4px solid #000', textAlign: 'center', backgroundColor: '#fff', boxShadow: '5px 5px 0px #000' }}>DASHBOARD</Link>
        <Link href="/dashboard/admin/products/create" style={{ textDecoration: 'none', fontWeight: '900', padding: '15px', border: '4px solid #000', textAlign: 'center', backgroundColor: '#00FF41', boxShadow: '5px 5px 0px #000' }}>+ ADD_PRODUCT</Link>
        <button onClick={() => window.location.href='/api/auth/signout'} style={{ marginTop: 'auto', padding: '15px', border: '4px solid #000', backgroundColor: '#FF3131', color: '#fff', fontWeight: '900', cursor: 'pointer', boxShadow: '5px 5px 0px #000' }}>LOGOUT</button>
      </aside>

      <main style={{ flex: 1, padding: '50px' }}>
        {/* Welcome Section Admin yang lebih dinamis */}
        <div style={{ position: 'relative', marginBottom: '50px' }}>
            <div style={{ 
                backgroundColor: '#fff', border: '6px solid #000', padding: '30px', 
                borderRadius: '30px', boxShadow: '12px 12px 0px #000', 
                transform: 'rotate(-0.5deg)'
            }}>
                <h1 style={{ fontSize: '40px', margin: 0, textShadow: '2px 2px 0px #00FF41' }}>WELCOME BACK, MASTER ADMIN! ⚡</h1>
                <p style={{ fontWeight: 'bold', marginTop: '10px' }}>SYSTEM_STATUS: <span style={{color: '#FF00FF', textDecoration: 'underline'}}>ACTIVE</span> | USER: {session.user.email}</p>
            </div>
            <div style={{ position: 'absolute', top: '-15px', right: '30px', backgroundColor: '#FFD600', border: '4px solid #000', padding: '5px 15px', borderRadius: '12px', fontWeight: '900', transform: 'rotate(3deg)', boxShadow: '4px 4px 0px #000', fontSize: '12px' }}>
                SECURE_ACCESS_2026
            </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '30px' }}>
          {products.map(product => (
            <div key={product.id} style={{ border: '5px solid #000', padding: '20px', boxShadow: '10px 10px 0px #000', backgroundColor: '#fff' }}>
              <div style={{ width: '100%', aspectRatio: '4/3', border: '4px solid #000', marginBottom: '15px', overflow: 'hidden' }}>
                <img src={product.image} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <h4 style={{ margin: '0', fontSize: '20px', fontWeight: '900' }}>{product.name.toUpperCase()}</h4>
              
              <p style={{ fontSize: '11px', color: '#666', margin: '8px 0', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {product.description || "No description."}
              </p>

              <p style={{ fontWeight: '900' }}>PRICE: RP {product.price.toLocaleString()}</p>
              <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                <button onClick={() => router.push(`/dashboard/admin/products/edit/${product.id}`)} style={{ flex: 1, padding: '10px', border: '3px solid #000', backgroundColor: '#FFD600', fontWeight: '900', cursor: 'pointer', boxShadow: '3px 3px 0px #000' }}>EDIT</button>
                <button onClick={() => handleDelete(product.id)} style={{ flex: 1, padding: '10px', border: '3px solid #000', backgroundColor: '#FF3131', color: '#fff', fontWeight: '900', cursor: 'pointer', boxShadow: '3px 3px 0px #000' }}>DELETE</button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}