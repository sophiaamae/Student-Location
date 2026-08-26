import React, { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix para sa Leaflet default marker icons sa React
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});

function MapRecenter({ selectedStudent }) {
  const map = useMap();
  useEffect(() => {
    if (selectedStudent && selectedStudent.coordinates) {
      map.setView(selectedStudent.coordinates, 13, { animate: true });
    }
  }, [selectedStudent, map]);
  return null;
}

export default function StudentMap({ students = [], selectedId, onSelectStudent }) {
  const selectedStudent = students.find((s) => s.id === selectedId);
  const defaultCenter = [14.55679, 121.02112]; // Default Manila/Taguig center

  return (
    <div className="w-full rounded-xl overflow-hidden border shadow-inner">
      <MapContainer
        center={defaultCenter}
        zoom={12}
        scrollWheelZoom={true}
        style={{ height: "450px", width: "100%" }}
        className="z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapRecenter selectedStudent={selectedStudent} />
        {students.map((student) => (
          <Marker
            key={student.id}
            position={student.coordinates}
            eventHandlers={{
              click: () => onSelectStudent(student.id),
            }}
          >
            <Popup>
              <div className="p-1 font-sans text-slate-800">
                <h5 className="font-extrabold text-slate-900 text-base mb-1">
                  {student.firstName} {student.lastName}
                </h5>
                <span className="inline-block bg-indigo-100 text-indigo-700 font-bold text-[11px] px-2 py-0.5 rounded-full mb-2">
                  {student.course}
                </span>
                <div className="text-xs space-y-1">
                  <p className="m-0"><span className="font-bold">Email:</span> {student.email}</p>
                  <p className="m-0"><span className="font-bold">Address:</span> {student.address}</p>
                  <p className="m-0">
                    <span className="font-bold">Coordinates:</span>{" "}
                    {student.coordinates ? `${student.coordinates[0].toFixed(4)}, ${student.coordinates[1].toFixed(4)}` : 'N/A'}
                  </p>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}