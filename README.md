# EduPulse — Student Management & Report Card System

A responsive web application for **schools and colleges** to manage student records and print customized report cards, paired with a companion Java CLI implementation that demonstrates core Java collections, method overloading, exception handling, and file I/O.

## Features

- **Dark, Vibrant UI**: Responsive web interface with a welcome loading screen, dark gradient backdrop, crisp typography, and campus mode filtering (`School` / `College`).
- **Student Records**: Add, view, search, edit, and delete records including Student Name, unique Student ID, Class/Grade/College Course, Father's & Mother's Names, Blood Group, Conduct/Behavior, Teacher Review, and Subject Marks.
- **Subjects**: Pre-populated with **Tamil**, **English**, **Mathematics**, and **Science**, plus quick-add chips and unlimited custom subjects.
- **Report Card Studio**:
  - Shows student details, every subject & mark, total marks, grade & 10-point grade points, overall performance, conduct/behavior, and teacher review.
  - Choose between **Classic Academic**, **Modern Executive**, and **Minimalist Transcript** styles.
  - Switch between **Portrait** and **Landscape** orientation.
  - Choose the **number of copies** (1–10) and print clean black-on-white pages via the **Print Report Card** button.
- **File Saving & Loading**: Automatic browser `localStorage` persistence, JSON file export/import, plus optional local disk persistence (`data/students.json`) when served via `server.py`.

## Running the Web App

### Option 1: With Local Disk Persistence (Python)
```powershell
python server.py
```
Then open `http://127.0.0.1:8085` in your browser.

### Option 2: Direct Browser Open
Open `index.html` directly in any modern browser. Records persist in `localStorage`, and you can save/load `.json` files from the top bar.

## Java Learning Companion (`java/`)

The `java/` folder includes:
- `InvalidStudentException.java` — custom exception for validation and duplicate IDs.
- `Student.java` — model using `HashMap<String, Integer>` for subject marks, overloaded `addSubjectMark` methods, and encapsulated fields.
- `ReportCardService.java` — methods with parameters & return values, overloaded `calculateGrade(...)` and `generateReportCard(...)` methods, and local/class variable scoping.
- `StudentRepository.java` — `ArrayList`, `HashMap`, and `HashSet` (to prevent duplicate student IDs), plus `BufferedReader`/`BufferedWriter` file reading/writing with `try-catch`, `throw`, and `throws`.
- `StudentManagementApp.java` — interactive console application.

To compile and run with a JDK installed:
```powershell
javac -d out java\*.java
java -cp out StudentManagementApp
```
