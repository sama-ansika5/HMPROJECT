import { useState } from "react";

export default function DoctorList() {
  const doctors = [
    {
      name: "Dr. Sharma",
      specialization: "Cardiologist",
      experience: "12 years",
      timing: "10:00 AM - 1:00 PM",
    },
    {
      name: "Dr. Reddy",
      specialization: "Neurologist",
      experience: "10 years",
      timing: "2:00 PM - 5:00 PM",
    },
    {
      name: "Dr. Mehta",
      specialization: "Orthopedic",
      experience: "15 years",
      timing: "9:00 AM - 12:00 PM",
    },
    {
      name: "Dr. Anil",
      specialization: "Dermatologist",
      experience: "8 years",
      timing: "11:00 AM - 2:00 PM",
    },
    {
      name: "Dr. Priya",
      specialization: "Pediatrician",
      experience: "9 years",
      timing: "3:00 PM - 6:00 PM",
    },
  ];

  const [selectedDoctor, setSelectedDoctor] = useState(null);

  return (
    <div className="card">
      <h2>Doctors</h2>

      <div className="doctor-grid">
        {doctors.map((doc, i) => (
          <div
            key={i}
            className="doctor-card"
            onClick={() => setSelectedDoctor(doc)}
          >
            <h3>{doc.name}</h3>
            <p>{doc.specialization}</p>
          </div>
        ))}
      </div>

      {selectedDoctor && (
        <div className="doctor-info">
          <h3>Doctor Details</h3>
          <p><b>Name:</b> {selectedDoctor.name}</p>
          <p><b>Specialization:</b> {selectedDoctor.specialization}</p>
          <p><b>Experience:</b> {selectedDoctor.experience}</p>
          <p><b>Timing:</b> {selectedDoctor.timing}</p>

          <button onClick={() => setSelectedDoctor(null)}>
            Close
          </button>
        </div>
      )}
    </div>
  );
}