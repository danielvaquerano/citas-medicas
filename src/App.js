import { useState, useEffect } from "react";
import { db } from "./firebaseConfig";
import { collection, addDoc, getDocs } from "firebase/firestore";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

function App() {
  // Estados para formulario
  const [doctor, setDoctor] = useState("");
  const [paciente, setPaciente] = useState("");
  const [fecha, setFecha] = useState("");
  const [hora, setHora] = useState("");

  // Estados para citas y calendario
  const [citas, setCitas] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date());

  // 📥 Traer citas desde Firebase
  useEffect(() => {
    const fetchCitas = async () => {
      const querySnapshot = await getDocs(collection(db, "citas"));
      const data = querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));

      // Ordenar por fecha y hora
      data.sort((a, b) => new Date(`${a.fecha}T${a.hora}`) - new Date(`${b.fecha}T${b.hora}`));

      setCitas(data);
    };
    fetchCitas();
  }, []);

  // 📤 Registrar cita en Firebase
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!doctor || !paciente || !fecha || !hora) return;

    try {
      await addDoc(collection(db, "citas"), { doctor, paciente, fecha, hora });
      
      // Actualizar listado local
      const nuevaCita = { doctor, paciente, fecha, hora };
      const nuevasCitas = [...citas, nuevaCita];
      nuevasCitas.sort((a, b) => new Date(`${a.fecha}T${a.hora}`) - new Date(`${b.fecha}T${b.hora}`));
      setCitas(nuevasCitas);

      // Limpiar formulario
      setDoctor("");
      setPaciente("");
      setFecha("");
      setHora("");
    } catch (error) {
      console.error("Error al guardar la cita: ", error);
    }
  };

  // 🔹 Función para filtrar citas por mes seleccionado
  const citasMes = citas.filter(c => {
    const fechaCita = new Date(c.fecha);
    return (
      fechaCita.getMonth() === selectedDate.getMonth() &&
      fechaCita.getFullYear() === selectedDate.getFullYear()
    );
  });

  return (
    <div className="p-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Columna izquierda - Formulario */}
      <div className="lg:col-span-1 bg-white shadow-lg rounded-xl p-6 border">
        <h1 className="text-3xl font-bold mb-6 text-blue-700 text-center">
          📋 Registro de Citas
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          <select
            value={doctor}
            onChange={(e) => setDoctor(e.target.value)}
            className="w-full p-4 text-lg border rounded-lg focus:ring-2 focus:ring-blue-400"
          >
            <option value="">Selecciona un doctor</option>
            <option value="Dr. Ramírez">Dr. Ramírez</option>
            <option value="Dra. Gómez">Dra. Gómez</option>
            <option value="Dr. López">Dr. López</option>
          </select>

          <input
            type="text"
            placeholder="Nombre del paciente"
            value={paciente}
            onChange={(e) => setPaciente(e.target.value)}
            className="w-full p-4 text-lg border rounded-lg focus:ring-2 focus:ring-blue-400"
          />

          <input
            type="date"
            value={fecha}
            onChange={(e) => setFecha(e.target.value)}
            min="2025-09-01"
            max="2025-12-31"
            className="w-full p-4 text-lg border rounded-lg focus:ring-2 focus:ring-blue-400"
          />

          <input
            type="time"
            value={hora}
            onChange={(e) => setHora(e.target.value)}
            className="w-full p-4 text-lg border rounded-lg focus:ring-2 focus:ring-blue-400"
          />

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-lg w-full font-semibold text-lg shadow-md transition"
          >
            ➕ Registrar Cita
          </button>
        </form>
      </div>

      {/* Columna central - Calendario */}
      <div className="lg:col-span-1 bg-white shadow-lg rounded-xl p-6 border">
        <h2 className="text-xl font-bold mb-4 text-purple-700 text-center">📅 Calendario</h2>
        <Calendar
          onChange={setSelectedDate}
          value={selectedDate}
          minDate={new Date(2025, 8, 1)}   // Septiembre 2025
          maxDate={new Date(2025, 11, 31)} // Diciembre 2025
          className="rounded-2xl shadow-xl border border-gray-300"
        />
        <p className="mt-4 text-center text-gray-600">
          Mes seleccionado: <strong>{selectedDate.toLocaleDateString("es-ES", { month: "long", year: "numeric" })}</strong> <br />
          Citas en este mes: <strong>{citasMes.length}</strong>
        </p>
      </div>

      {/* Columna derecha - Próximas citas */}
      <div className="lg:col-span-1 bg-white shadow-lg rounded-xl p-6 border overflow-x-auto">
        <h2 className="text-xl font-bold mb-6 text-green-700 text-center">📌 Próximas Citas</h2>

        <table className="min-w-full border-collapse border border-gray-300 text-base">
          <thead className="bg-gray-100">
            <tr>
              <th className="border border-gray-600 px-4 py-2 text-left">Doctor</th>
              <th className="border border-gray-600 px-4 py-2 text-left">Paciente</th>
              <th className="border border-gray-600 px-4 py-2 text-left">Fecha</th>
              <th className="border border-gray-600 px-4 py-2 text-left">Hora</th>
            </tr>
          </thead>
          <tbody>
            {citasMes.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center py-4 text-gray-500">
                  No hay citas este mes
                </td>
              </tr>
            ) : (
              citasMes.map((cita, index) => (
                <tr key={index} className="hover:bg-gray-50 transition">
                  <td className="border border-gray-300 px-4 py-2">{cita.doctor}</td>
                  <td className="border border-gray-300 px-4 py-2">{cita.paciente}</td>
                  <td className="border border-gray-300 px-4 py-2">{cita.fecha}</td>
                  <td className="border border-gray-300 px-4 py-2">{cita.hora}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
