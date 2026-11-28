import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.io.File;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.Map;

/**
 * Manages student records using ArrayList, HashMap, and HashSet.
 * Prevents duplicate student IDs and supports file loading & saving
 * with proper exception handling (try-catch, throw, throws).
 */
public class StudentRepository {

    private final ArrayList<Student> records = new ArrayList<>();
    private final HashMap<String, Student> recordById = new HashMap<>();
    private final HashSet<String> studentIdSet = new HashSet<>();

    private String normalizeId(String id) {
        return id == null ? "" : id.trim().toLowerCase();
    }

    /**
     * Adds a student after checking for duplicate IDs in the HashSet.
     */
    public void addStudent(Student student) throws InvalidStudentException {
        if (student == null) {
            throw new InvalidStudentException("Cannot add a null student record.");
        }
        String key = normalizeId(student.getStudentId());
        if (studentIdSet.contains(key)) {
            throw new InvalidStudentException(
                    "Duplicate Student ID '" + student.getStudentId() + "' is not allowed.");
        }
        studentIdSet.add(key);
        recordById.put(key, student);
        records.add(student);
    }

    public Student findById(String studentId) {
        return recordById.get(normalizeId(studentId));
    }

    public ArrayList<Student> getAllStudents() {
        return new ArrayList<>(records);
    }

    /**
     * Searches student records by ID, name, class/course, parent names, or blood group.
     */
    public ArrayList<Student> searchStudents(String query) {
        ArrayList<Student> matches = new ArrayList<>();
        String q = query == null ? "" : query.trim().toLowerCase();
        if (q.isEmpty()) {
            return getAllStudents();
        }
        for (Student s : records) {
            String searchable = (s.getStudentId() + " " + s.getStudentName() + " "
                    + s.getClassOrCourse() + " " + s.getFatherName() + " "
                    + s.getMotherName() + " " + s.getBloodGroup()).toLowerCase();
            if (searchable.contains(q)) {
                matches.add(s);
            }
        }
        return matches;
    }

    public boolean deleteStudent(String studentId) {
        String key = normalizeId(studentId);
        Student removed = recordById.remove(key);
        if (removed == null) {
            return false;
        }
        studentIdSet.remove(key);
        records.remove(removed);
        return true;
    }

    /**
     * Saves all records to a pipe-delimited text file so records persist on disk.
     */
    public void saveToFile(String filePath) throws IOException {
        File file = new File(filePath);
        File parent = file.getParentFile();
        if (parent != null && !parent.exists()) {
            parent.mkdirs();
        }

        try (BufferedWriter writer = new BufferedWriter(new FileWriter(file))) {
            for (Student s : records) {
                StringBuilder subjectsPart = new StringBuilder();
                for (Map.Entry<String, Integer> entry : s.getSubjectMarks().entrySet()) {
                    if (subjectsPart.length() > 0) {
                        subjectsPart.append(";");
                    }
                    subjectsPart.append(sanitize(entry.getKey())).append(":").append(entry.getValue());
                }

                String line = String.join("|",
                        sanitize(s.getStudentId()),
                        sanitize(s.getStudentName()),
                        sanitize(s.getInstitutionType()),
                        sanitize(s.getClassOrCourse()),
                        sanitize(s.getFatherName()),
                        sanitize(s.getMotherName()),
                        sanitize(s.getBloodGroup()),
                        sanitize(s.getConduct()),
                        sanitize(s.getTeacherReview()),
                        subjectsPart.toString());
                writer.write(line);
                writer.newLine();
            }
        }
    }

    /**
     * Loads records from a file while validating duplicates and malformed lines.
     */
    public int loadFromFile(String filePath) throws IOException, InvalidStudentException {
        File file = new File(filePath);
        if (!file.exists()) {
            throw new IOException("Records file not found: " + filePath);
        }

        records.clear();
        recordById.clear();
        studentIdSet.clear();
        int loadedCount = 0;

        try (BufferedReader reader = new BufferedReader(new FileReader(file))) {
            String line;
            int lineNumber = 0;
            while ((line = reader.readLine()) != null) {
                lineNumber++;
                if (line.trim().isEmpty()) {
                    continue;
                }
                String[] parts = line.split("\\|", -1);
                if (parts.length < 10) {
                    throw new InvalidStudentException("Malformed record on line " + lineNumber);
                }

                Student s = new Student(
                        parts[0], parts[1], parts[2], parts[3],
                        parts[4], parts[5], parts[6], parts[7], parts[8]);

                if (!parts[9].trim().isEmpty()) {
                    String[] subjTokens = parts[9].split(";");
                    for (String token : subjTokens) {
                        String[] kv = token.split(":", 2);
                        if (kv.length == 2) {
                            try {
                                int mark = Integer.parseInt(kv[1].trim());
                                s.addSubjectMark(kv[0].trim(), mark);
                            } catch (NumberFormatException ex) {
                                throw new InvalidStudentException(
                                        "Invalid numeric mark on line " + lineNumber + ": " + kv[1]);
                            }
                        }
                    }
                }
                addStudent(s);
                loadedCount++;
            }
        }
        return loadedCount;
    }

    private String sanitize(String value) {
        return value == null ? "" : value.replace("|", "/").replace("\n", " ").trim();
    }
}
