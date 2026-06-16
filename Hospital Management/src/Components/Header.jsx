export default function Header() {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <div className="header">
      <h1>SmartCare Hospital</h1>

      <div className="nav">
        <button onClick={() => scrollToSection("dashboard")}>
          Dashboard
        </button>

        <button onClick={() => scrollToSection("addpatient")}>
          Add Patient
        </button>

        <button onClick={() => scrollToSection("patients")}>
          Patients
        </button>

        <button onClick={() => scrollToSection("doctors")}>
          Doctors
        </button>

        <button onClick={() => scrollToSection("appointment")}>
          Book Appointment
        </button>
      </div>
    </div>
  );
}