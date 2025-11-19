import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const res = await login(username.trim(), password);
    setLoading(false);
    if (res.ok) {
      navigate("/dashboard");
    } else {
      setError(res.error);
    }
  }

  return (
    <div className="container">
      <div className="card" style={{maxWidth:480, margin:"36px auto"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
          <div>
            <div style={{fontWeight:700,fontSize:20}}>CulturaApp</div>
            <div className="small muted">Panel de usuario — Reservas culturales</div>
          </div>
          <div className="logo">CA</div>
        </div>

        <form onSubmit={handleSubmit} style={{marginTop:10}}>
          {error && <div style={{color:"#ffb4b4",marginBottom:10}}>{error}</div>}
          <label>Usuario</label>
          <input value={username} onChange={e=>setUsername(e.target.value)} placeholder="usuario1" />
          <label style={{marginTop:8}}>Contraseña</label>
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="1234" />
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:12}}>
            <button className="btn" type="submit" disabled={loading}>{loading ? "Ingresando..." : "Ingresar"}</button>
            <div className="small muted">Prueba: usuario1 / 1234</div>
          </div>
        </form>
      </div>
    </div>
  );
}
