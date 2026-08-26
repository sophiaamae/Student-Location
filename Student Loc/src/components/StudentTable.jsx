import { Table, Button, Badge } from "react-bootstrap";

export default function StudentTable({ students, onSelectStudent, onDeleteClick }) {
  return (
    <div className="table-responsive">
      <Table hover className="align-middle mb-0 text-sm">
        <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
          <tr>
            <th className="py-3 px-4">Name</th>
            <th className="py-3 px-4">Course</th>
            <th className="py-3 px-4">Email</th>
            <th className="py-3 px-4">Address</th>
            <th className="py-3 px-4 text-center">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {students.length === 0 ? (
            <tr>
              <td colSpan={5} className="text-center py-6 text-slate-400">
                No student records registered yet.
              </td>
            </tr>
          ) : (
            students.map((student) => (
              <tr
                key={student.id}
                onClick={() => onSelectStudent(student.id)}
                className="cursor-pointer hover:bg-slate-50"
              >
                <td className="py-3 px-4 font-semibold text-slate-800">
                  {student.firstName} {student.lastName}
                </td>
                <td className="py-3 px-4">
                  <Badge bg="primary">{student.course}</Badge>
                </td>
                <td className="py-3 px-4 text-slate-600">{student.email}</td>
                <td className="py-3 px-4 text-slate-600">{student.address}</td>
                <td className="py-3 px-4 text-center" onClick={(e) => e.stopPropagation()}>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => onDeleteClick(student)}
                    className="px-3 py-1 text-xs border-0"
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </Table>
    </div>
  );
}