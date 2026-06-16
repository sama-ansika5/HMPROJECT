import Header from "./Components/Header";
import Dashboard from "./Components/Dashboard";
import AddPatient from "./Components/AddPatient";
import PatientList from "./Components/PatientList";
import DoctorList from "./Components/DoctorList";
import BookAppointment from "./Components/BookAppointment";
import Footer from "./Components/Footer";
import ErrorBoundary from "./Components/ErrorBoundary";
import { HospitalProvider } from "./Components/HospitalContext";

import "./App.css";

export default function App() {
  return (
    <HospitalProvider>
      <ErrorBoundary>
        <div className="app-bg">

          <Header />

          <Dashboard />

          <AddPatient />

          <PatientList />

          <DoctorList />

          <BookAppointment />

          <Footer />

        </div>
      </ErrorBoundary>
    </HospitalProvider>
  );
}