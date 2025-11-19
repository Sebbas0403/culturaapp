import React, { createContext, useContext, useState } from "react";
import { mockApi } from "../services/mockApi";
import { useAuth } from "./AuthContext";

const ReservationContext = createContext();

export function ReservationProvider({ children }) {
  const { user } = useAuth();
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(false);

  async function loadReservations() {
    if (!user) return;
    setLoading(true);
    try {
      const res = await mockApi.getReservations(user.id);
      setReservations(res);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function createReservation(data) {
    if (!user) return { ok: false, error: "No autenticado" };
    setLoading(true);
    try {
      const created = await mockApi.createReservation({ ...data, userId: user.id });
      setReservations(prev => [...prev, created]);
      return { ok: true, reservation: created };
    } catch (err) {
      return { ok: false, error: err.message || "Error creando reserva" };
    } finally {
      setLoading(false);
    }
  }

  async function cancelReservation(id) {
    if (!user) return { ok: false, error: "No autenticado" };
    setLoading(true);
    try {
      const res = await mockApi.cancelReservation(id, user.id);
      setReservations(prev => prev.map(r => (r.id === id ? res : r)));
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err.message || "Error cancelando" };
    } finally {
      setLoading(false);
    }
  }

  return (
    <ReservationContext.Provider value={{ reservations, loading, loadReservations, createReservation, cancelReservation }}>
      {children}
    </ReservationContext.Provider>
  );
}

export function useReservations() { return useContext(ReservationContext); }
