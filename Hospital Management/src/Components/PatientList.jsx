import { useContext } from "react";
import { HospitalContext } from "./HospitalContext";
export default function PatientList() {
  const { patients } = useContext(HospitalContext);

  return (
    <div className="card">
      <h2>Patients</h2>

      {patients.map((p, i) => (
        <p key={i}>
          {p.name} | {p.age} | {p.disease}
        </p>
      ))}
    </div>
  );
}