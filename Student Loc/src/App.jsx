import { useState } from "react";
import { Modal, Button, Badge } from "react-bootstrap";
import StudentForm from "./components/StudentForm.jsx";
import StudentMap from "./components/StudentMap.jsx";
import StudentTable from "./components/StudentTable.jsx";


export default function App() {
  const [students, setStudents] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [studentToDelete, setStudentToDelete] = useState(null);

  function handleAddStudent(student) {
    setStudents((prev) => [...prev, student]);
    setSelectedId(student.id);
  }

  function handleConfirmDelete() {
    if (!studentToDelete) return;
    setStudents((prev) => prev.filter((s) => s.id !== studentToDelete.id));
    if (selectedId === studentToDelete.id) setSelectedId(null);
    setStudentToDelete(null);
  }

  return (
    <div className="min-h-screen bg-slate-50 font-body">
      {/* Header */}
      <header className="bg-slate-900 text-white py-4 px-6 mb-6 shadow-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold m-0">Student Location System</h1>
          <Badge bg="secondary">Active Records: {students.length}</Badge>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Form Column */}
          <div className="lg:col-span-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h2 className="text-xl font-bold text-slate-800 mb-1">Student Registration</h2>
            <p className="text-xs text-slate-500 mb-4">Enter the student's information and address.</p>
            <StudentForm onAddStudent={handleAddStudent} />
          </div>

          {/* Map Column */}
          <div className="lg:col-span-8 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h2 className="text-lg font-bold text-slate-800 mb-3">Interactive student location map</h2>
            <StudentMap
              students={students}
              selectedId={selectedId}
              onSelectStudent={setSelectedId}
            />
          </div>
        </div>

        {/* Directory Table */}
        <div className="mt-8 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h2 className="text-lg font-bold text-slate-800 mb-4">Registered Students Directory</h2>
          <StudentTable
            students={students}
            onSelectStudent={setSelectedId}
            onDeleteClick={setStudentToDelete}
          />
        </div>
      </main>

      {/* Delete Confirmation Modal */}
      <Modal show={!!studentToDelete} onHide={() => setStudentToDelete(null)} centered>
        <Modal.Header closeButton>
          <Modal.Title className="text-base font-bold">Confirm Deletion</Modal.Title>
        </Modal.Header>
        <Modal.Body className="text-sm">
          Are you sure you want to delete <strong>{studentToDelete?.firstName} {studentToDelete?.lastName}</strong>?
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" size="sm" onClick={() => setStudentToDelete(null)}>
            Cancel
          </Button>
          <Button variant="danger" size="sm" onClick={handleConfirmDelete}>
            Delete
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}