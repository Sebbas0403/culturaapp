import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useReservations } from "../context/ReservationContext";
import { mockApi } from "../services/mockApi";

export default function ReservePage() {
  const { createReservation } = useReservations();
  const navigate = useNavigate();
  const [form, setForm] = useState({ eventTitle: "", date: "", seats: 1, file: null });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const fileBase64 = form.file ? await mockApi.fileToDataUrl(form.file) : null;
      const res = await createReservation({ eventTitle: form.eventTitle, date: new Date(form.date).toISOString(), seats: Number(form.seats), fileBase64 });
      setLoading(false);
      if (res.ok) navigate("/dashboard");
      else setError(res.error);
    } catch (err) {
      setLoading(false);
      setError("Error creando reserva");
    }
  }

  return (
    <div className="container">
      <div className="card" style={{maxWidth:680, margin:"20px auto"}}>
        <h3>Nueva reserva</h3>
        {error && <div style={{color:"#ffb4b4"}}>{error}</div>}
        <form onSubmit={handleSubmit} style={{marginTop:10,display:"grid",gap:10}}>
          <div>
            <label>Título del evento</label>
            <input value={form.eventTitle} onChange={e=>setForm({...form,eventTitle:e.target.value})} placeholder="Ej: Taller de poesía" />
          </div>
          <div>
            <label>Fecha y hora</label>
            <input type="datetime-local" value={form.date} onChange={e=>setForm({...form,date:e.target.value})} />
          </div>
          <div>
            <label>Asientos</label>
            <input type="number" min="1" value={form.seats} onChange={e=>setForm({...form,seats:e.target.value})} />
          </div>
          <div>
            <label>Comprobante (opcional)</label>
            <input type="file" onChange={e=>setForm({...form,file: e.target.files[0] || null})} />
          </div>
          <div style={{display:"flex",gap:8}}>
            <button className="btn" type="submit" disabled={loading}>{loading ? "Creando..." : "Crear reserva"}</button>
            <button type="button" className="btn ghost" onClick={()=>navigate("/dashboard")}>Cancelar</button>
          </div>
        </form>
      </div>
    </div>
  );
}
