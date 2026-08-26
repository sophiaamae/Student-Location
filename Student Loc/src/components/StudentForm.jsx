import { useState } from "react";
import { Form, Button, Alert } from "react-bootstrap";

export default function StudentForm({ onAddStudent }) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    course: "",
    email: "",
    address: ""
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [geoError, setGeoError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.firstName.trim()) newErrors.firstName = "Firstname is required";
    if (!formData.lastName.trim()) newErrors.lastName = "Lastname is required";
    if (!formData.course) newErrors.course = "Please select a course";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Enter a valid email";
    }
    if (!formData.address.trim()) newErrors.address = "Address is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setGeoError("");

    if (!validate()) return;

    setLoading(true);
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
          formData.address
        )}`
      );
      const data = await res.json();

      if (!data || data.length === 0) {
        throw new Error("Address not found");
      }

      const coordinates = [parseFloat(data[0].lat), parseFloat(data[0].lon)];

      const newStudent = {
        id: Date.now(),
        ...formData,
        coordinates
      };

      onAddStudent(newStudent);

      setFormData({
        firstName: "",
        lastName: "",
        course: "",
        email: "",
        address: ""
      });
    } catch (err) {
      setGeoError("Could not locate address on map. Try entering a clearer city/street.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form onSubmit={handleSubmit} noValidate className="text-left w-full">
      {geoError && <Alert variant="danger" className="py-2 text-xs text-left">{geoError}</Alert>}

      <Form.Group className="mb-3 text-left">
        <Form.Label className="text-xs font-bold text-slate-700 block text-left mb-1">Firstname</Form.Label>
        <Form.Control
          type="text"
          name="firstName"
          value={formData.firstName}
          onChange={handleChange}
          isInvalid={!!errors.firstName}
          placeholder="Enter firstname"
          className="rounded-lg text-sm text-left"
        />
        <Form.Control.Feedback type="invalid" className="text-left">{errors.firstName}</Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-3 text-left">
        <Form.Label className="text-xs font-bold text-slate-700 block text-left mb-1">Lastname</Form.Label>
        <Form.Control
          type="text"
          name="lastName"
          value={formData.lastName}
          onChange={handleChange}
          isInvalid={!!errors.lastName}
          placeholder="Enter lastname"
          className="rounded-lg text-sm text-left"
        />
        <Form.Control.Feedback type="invalid" className="text-left">{errors.lastName}</Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-3 text-left">
        <Form.Label className="text-xs font-bold text-slate-700 block text-left mb-1">Course</Form.Label>
        <Form.Select
          name="course"
          value={formData.course}
          onChange={handleChange}
          isInvalid={!!errors.course}
          className="rounded-lg text-sm text-left"
        >
          <option value="">Select Course</option>
          <option value="BSIT">BSIT</option>
          <option value="BSCS">BSCS</option>
          <option value="BSIS">BSIS</option>
          <option value="BSEMC">BSEMC</option>
        </Form.Select>
        <Form.Control.Feedback type="invalid" className="text-left">{errors.course}</Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-3 text-left">
        <Form.Label className="text-xs font-bold text-slate-700 block text-left mb-1">Email</Form.Label>
        <Form.Control
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          isInvalid={!!errors.email}
          placeholder="student@email.com"
          className="rounded-lg text-sm text-left"
        />
        <Form.Control.Feedback type="invalid" className="text-left">{errors.email}</Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-4 text-left">
        <Form.Label className="text-xs font-bold text-slate-700 block text-left mb-1">Address</Form.Label>
        <Form.Control
          as="textarea"
          rows={2}
          name="address"
          value={formData.address}
          onChange={handleChange}
          isInvalid={!!errors.address}
          placeholder="Enter address"
          className="rounded-lg text-sm resize-none text-left"
        />
        <Form.Control.Feedback type="invalid" className="text-left">{errors.address}</Form.Control.Feedback>
      </Form.Group>

      <Button
        type="submit"
        disabled={loading}
        className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-2 rounded-lg border-0"
      >
        {loading ? "Locating..." : "Register Student"}
      </Button>
    </Form>
  );
}