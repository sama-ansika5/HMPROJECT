import { useContext } from "react";
import { HospitalContext } from "./HospitalContext";

export default function Dashboard() {
  const { patients, appointments } = useContext(HospitalContext);

  return (
    <div className="card">
      <h2>Dashboard</h2>

      <p>Total Patients: {patients.length}</p>
      <p>Total Appointments: {appointments.length}</p>
    </div>
  );
}