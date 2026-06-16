import { useContext, useState } from "react";
import { HospitalContext } from "./HospitalContext";

export default function BookAppointment() {
  const { patients = [], appointments = [], bookAppointment } =
    useContext(HospitalContext);

  const [patient, setPatient] = useState("");
  const [doctor, setDoctor] = useState("");

  const doctors = [
    "Dr. Sharma",
    "Dr. Reddy",
    "Dr. Mehta",
  ];

  const submit = (e) => {
    e.preventDefault();

    if (!patient || !doctor) {
      alert("Please select both patient and doctor");
      return;
    }

    bookAppointment({
      patient,
      doctor,
    });

    setPatient("");
    setDoctor("");
  };

  return (
    <div className="card">
      <h2>Book Appointment</h2>

      <form onSubmit={submit}>
        <select
          value={patient}
          onChange={(e) => setPatient(e.target.value)}
        >
          <option value="">Select Patient</option>

          {patients.map((p, i) => (
            <option key={i} value={p.name}>
              {p.name}
            </option>
          ))}
        </select>

        <select
          value={doctor}
          onChange={(e) => setDoctor(e.target.value)}
        >
          <option value="">Select Doctor</option>

          {doctors.map((d, i) => (
            <option key={i} value={d}>
              {d}
            </option>
          ))}
        </select>

        <button type="submit">Book</button>
      </form>

      <h3>Appointments</h3>

      {appointments.length === 0 ? (
        <p>No appointments booked yet.</p>
      ) : (
        appointments.map((a, i) => (
          <p key={i}>
            {a.patient} → {a.doctor}
          </p>
        ))
      )}
    </div>
  );
}