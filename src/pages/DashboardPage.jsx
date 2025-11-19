import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useReservations } from "../context/ReservationContext";

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const { reservations, loadReservations, loading, cancelReservation } = useReservations();

  useEffect(() => { loadReservations(); }, []);

  return (
    <div className="container">
      <header className="card app-header">
        <div className="brand">
          <div className="logo">CA</div>
          <div>
            <div style={{fontSize:18,fontWeight:700}}>CulturaApp</div>
            <div className="small muted">Panel de usuario</div>
          </div>
        </div>
        <div className="top-actions">
          <div className="small muted">Hola, {user?.name}</div>
          <Link to="/reserve" className="btn ghost">Nueva reserva</Link>
          <button className="btn" onClick={logout}>Salir</button>
        </div>
      </header>

      <div style={{marginTop:16}} className="card">
        <h3 style={{marginTop:0}}>Mis reservas</h3>
        {loading && <div className="small muted">Cargando...</div>}
        {!loading && reservations.length === 0 && <div className="small muted">No hay reservas próximas.</div>}
        <div style={{display:"grid",gap:10,marginTop:10}}>
          {reservations.map(r => (
            <div key={r.id} className="list-item">
              <div>
                <div style={{fontWeight:700}}>{r.eventTitle}</div>
                <div className="small muted">Fecha: {new Date(r.date).toLocaleString()}</div>
                <div className="small muted">Asientos: {r.seats}</div>
              </div>
              <div style={{textAlign:"right"}}>
                <Link to={`/reservation/${r.id}`} className="small muted">Ver detalle</Link>
                <div style={{height:8}}/>
                <button onClick={async ()=> {
                  if (!confirm("¿Cancelar esta reserva?")) return;
                  await cancelReservation(r.id);
                  await loadReservations();
                }} className="btn" style={{background:"#ff8a8a"}}>Cancelar</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
