import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function ReservationDetailPage() {
  const { id } = useParams();
  const [reservation, setReservation] = useState(null);

  useEffect(() => {
    const all = JSON.parse(localStorage.getItem("culturaapp_reservations")||"[]");
    const r = all.find(x=>x.id===id);
    setReservation(r);
  }, [id]);

  if (!reservation) return <div style={{padding:20}}>Reserva no encontrada.</div>;

  return (
    <div className="container">
      <div className="card" style={{maxWidth:720, margin:"20px auto"}}>
        <h3 style={{marginTop:0}}>{reservation.eventTitle}</h3>
        <div className="small muted">Fecha: {new Date(reservation.date).toLocaleString()}</div>
        <div className="small muted">Asientos: {reservation.seats}</div>
        <div className="small muted">Estado: {reservation.status}</div>
        {reservation.file && <div style={{marginTop:12}}><img src={reservation.file} alt="comprobante" style={{maxWidth:"100%",borderRadius:8}}/></div>}
        <div style={{marginTop:12}}>
          <Link to="/dashboard" className="btn ghost">Volver</Link>
        </div>
      </div>
    </div>
  );
}
