const LS_KEY_USERS = "culturaapp_users";
const LS_KEY_RESERVATIONS = "culturaapp_reservations";

function wait(ms = 500) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function ensureSeed() {
  if (!localStorage.getItem(LS_KEY_USERS)) {
    const users = [
      { id: "u1", username: "usuario1", password: "1234", name: "Usuario Uno" },
      { id: "u2", username: "visitante", password: "abcd", name: "Visitante" }
    ];
    localStorage.setItem(LS_KEY_USERS, JSON.stringify(users));
  }
  if (!localStorage.getItem(LS_KEY_RESERVATIONS)) {
    const reservations = [
      {
        id: "r1",
        userId: "u1",
        eventTitle: "Concierto de Cámara",
        date: "2025-12-05T19:00:00.000Z",
        seats: 2,
        status: "active",
        createdAt: new Date().toISOString()
      }
    ];
    localStorage.setItem(LS_KEY_RESERVATIONS, JSON.stringify(reservations));
  }
}

function readUsers() { return JSON.parse(localStorage.getItem(LS_KEY_USERS) || "[]"); }
function readReservations() { return JSON.parse(localStorage.getItem(LS_KEY_RESERVATIONS) || "[]"); }
function writeReservations(data) { localStorage.setItem(LS_KEY_RESERVATIONS, JSON.stringify(data)); }

ensureSeed();

export const mockApi = {
  async login(username, password) {
    await wait(700);
    const users = readUsers();
    const user = users.find(u => u.username === username && u.password === password);
    if (!user) {
      return Promise.reject({ message: "Usuario o contraseña inválidos" });
    }
    const token = btoa(`${user.id}:${Date.now()}`);
    return Promise.resolve({ token, user: { id: user.id, name: user.name, username: user.username } });
  },

  async getReservations(userId) {
    await wait(400);
    const reservations = readReservations().filter(r => r.userId === userId && r.status !== "cancelled");
    return Promise.resolve(reservations);
  },

  async createReservation({ userId, eventTitle, date, seats, fileBase64 = null }) {
    await wait(600);
    if (!userId || !eventTitle || !date || !seats) {
      return Promise.reject({ message: "Faltan campos obligatorios" });
    }
    const reservations = readReservations();
    const id = `r${Date.now()}`;
    const newRes = { id, userId, eventTitle, date, seats, status: "active", file: fileBase64, createdAt: new Date().toISOString() };
    reservations.push(newRes);
    writeReservations(reservations);
    return Promise.resolve(newRes);
  },

  async cancelReservation(id, userId) {
    await wait(400);
    const reservations = readReservations();
    const idx = reservations.findIndex(r => r.id === id && r.userId === userId);
    if (idx === -1) return Promise.reject({ message: "Reserva no encontrada" });
    reservations[idx].status = "cancelled";
    reservations[idx].cancelledAt = new Date().toISOString();
    writeReservations(reservations);
    return Promise.resolve(reservations[idx]);
  },

  async fileToDataUrl(file) {
    return new Promise((resolve, reject) => {
      if (!file) return resolve(null);
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = err => reject(err);
      reader.readAsDataURL(file);
    });
  }
};
