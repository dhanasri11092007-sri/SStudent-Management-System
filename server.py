"""Simple local HTTP server with JSON file persistence for EduPulse."""

from __future__ import annotations

import json
import os
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
DATA_FILE = DATA_DIR / "students.json"

SEED_DATA = [
    {
        "id": "SCH-101",
        "name": "Kavya Sundaram",
        "institutionType": "School",
        "classOrCourse": "Grade 10 - Section A",
        "fatherName": "Sundaram Murugan",
        "motherName": "Meenakshi Sundaram",
        "bloodGroup": "O+",
        "conduct": "Exemplary",
        "academicTerm": "Annual Examination 2026",
        "teacherReview": (
            "Kavya demonstrates consistent curiosity in Mathematics and Science, "
            "submits neat lab work on time, and actively supports classmates."
        ),
        "subjects": [
            {"name": "Tamil", "mark": 92, "maxMark": 100},
            {"name": "English", "mark": 89, "maxMark": 100},
            {"name": "Mathematics", "mark": 96, "maxMark": 100},
            {"name": "Science", "mark": 94, "maxMark": 100},
            {"name": "Social Science", "mark": 90, "maxMark": 100},
        ],
    },
    {
        "id": "COL-204",
        "name": "Arjun Karthikeyan",
        "institutionType": "College",
        "classOrCourse": "B.Sc. Computer Science (Semester IV)",
        "fatherName": "Karthikeyan Velu",
        "motherName": "Lakshmi Karthikeyan",
        "bloodGroup": "B+",
        "conduct": "Very Good",
        "academicTerm": "Even Semester Examinations 2026",
        "teacherReview": (
            "Strong analytical skills in problem-solving and programming. "
            "Shows commendable leadership during technical seminars and project reviews."
        ),
        "subjects": [
            {"name": "Tamil", "mark": 84, "maxMark": 100},
            {"name": "English", "mark": 86, "maxMark": 100},
            {"name": "Mathematics", "mark": 91, "maxMark": 100},
            {"name": "Science", "mark": 87, "maxMark": 100},
            {"name": "Data Structures", "mark": 95, "maxMark": 100},
        ],
    },
    {
        "id": "SCH-118",
        "name": "Nithya Prakash",
        "institutionType": "School",
        "classOrCourse": "Grade 12 - Bio-Maths",
        "fatherName": "Prakash Natarajan",
        "motherName": "Revathi Prakash",
        "bloodGroup": "A+",
        "conduct": "Good",
        "academicTerm": "Model Board Examination 2026",
        "teacherReview": (
            "Diligent student with steady improvement in language papers and keen "
            "interest in practical laboratory investigations."
        ),
        "subjects": [
            {"name": "Tamil", "mark": 78, "maxMark": 100},
            {"name": "English", "mark": 81, "maxMark": 100},
            {"name": "Mathematics", "mark": 76, "maxMark": 100},
            {"name": "Science", "mark": 83, "maxMark": 100},
        ],
    },
    {
        "id": "COL-309",
        "name": "Harish Kumar R.",
        "institutionType": "College",
        "classOrCourse": "B.Com. Accounting & Finance (Year II)",
        "fatherName": "Rajendran Pillai",
        "motherName": "Saraswathi Rajendran",
        "bloodGroup": "AB+",
        "conduct": "Very Good",
        "academicTerm": "Semester IV Assessment 2026",
        "teacherReview": (
            "Maintains punctuality and strong quantitative accuracy. Encouraged to "
            "participate even more in inter-collegiate case competitions."
        ),
        "subjects": [
            {"name": "Tamil", "mark": 80, "maxMark": 100},
            {"name": "English", "mark": 85, "maxMark": 100},
            {"name": "Mathematics", "mark": 88, "maxMark": 100},
            {"name": "Science", "mark": 79, "maxMark": 100},
            {"name": "Corporate Accounting", "mark": 91, "maxMark": 100},
        ],
    },
]


def ensure_data_file() -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    if not DATA_FILE.exists():
        DATA_FILE.write_text(json.dumps(SEED_DATA, indent=2), encoding="utf-8")


class EduPulseHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(BASE_DIR), **kwargs)

    def _send_json(self, status: int, payload: object) -> None:
        body = json.dumps(payload, indent=2).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self) -> None:
        if self.path == "/api/students":
            ensure_data_file()
            try:
                data = json.loads(DATA_FILE.read_text(encoding="utf-8"))
                self._send_json(200, data)
            except (OSError, json.JSONDecodeError) as exc:
                self._send_json(500, {"error": f"Failed to read student file: {exc}"})
            return
        super().do_GET()

    def do_POST(self) -> None:
        if self.path == "/api/students":
            length = int(self.headers.get("Content-Length", "0"))
            raw = self.rfile.read(length)
            try:
                records = json.loads(raw.decode("utf-8"))
                if not isinstance(records, list):
                    self._send_json(400, {"error": "Expected a JSON array of student records."})
                    return
                ensure_data_file()
                DATA_FILE.write_text(json.dumps(records, indent=2), encoding="utf-8")
                self._send_json(200, {"saved": len(records)})
            except (OSError, json.JSONDecodeError) as exc:
                self._send_json(400, {"error": f"Invalid payload or write error: {exc}"})
            return
        self.send_error(404, "Endpoint not found")


def main() -> None:
    port = int(os.environ.get("PORT", "8085"))
    ensure_data_file()
    server = ThreadingHTTPServer(("127.0.0.1", port), EduPulseHandler)
    print(f"EduPulse Student Management System running at http://127.0.0.1:{port}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down server.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
