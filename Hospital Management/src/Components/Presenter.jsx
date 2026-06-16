import { useContext } from "react";
import { HospitalContext } from "./HospitalContext";

export default function Presenter() {
  const {
    patients = [],
    appointments = []
  } = useContext(HospitalContext);

  const doctors = ["Dr. Sharma", "Dr. Reddy", "Dr. Mehta"];

  return (
    <div className="card">
      <h2>Hospital Overview</h2>

      <div className="presenter-grid">
        <div className="presenter-box">
          <h3>Total Patients</h3>
          <p>{patients.length}</p>
        </div>

        <div className="presenter-box">
          <h3>Total Doctors</h3>
          <p>{doctors.length}</p>
        </div>

        <div className="presenter-box">
          <h3>Total Appointments</h3>
          <p>{appointments.length}</p>
        </div>
      </div>
    </div>
  );
}