import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.Map;

/**
 * Represents a single school or college student record.
 * Demonstrates encapsulation, appropriate variable scope, and HashMap usage
 * for storing subject names and marks.
 */
public class Student {

    public static final int DEFAULT_MAX_MARK = 100;

    // Instance-level fields (private scope for encapsulation)
    private String studentId;
    private String studentName;
    private String institutionType; // "School" or "College"
    private String classOrCourse;
    private String fatherName;
    private String motherName;
    private String bloodGroup;
    private String conduct;
    private String teacherReview;
    private final HashMap<String, Integer> subjectMarks;

    public Student(
            String studentId,
            String studentName,
            String institutionType,
            String classOrCourse,
            String fatherName,
            String motherName,
            String bloodGroup,
            String conduct,
            String teacherReview) throws InvalidStudentException {

        if (studentId == null || studentId.trim().isEmpty()) {
            throw new InvalidStudentException("Student ID cannot be empty.");
        }
        if (studentName == null || studentName.trim().isEmpty()) {
            throw new InvalidStudentException("Student name cannot be empty.");
        }
        if (classOrCourse == null || classOrCourse.trim().isEmpty()) {
            throw new InvalidStudentException("Class, grade, or college course cannot be empty.");
        }

        this.studentId = studentId.trim();
        this.studentName = studentName.trim();
        this.institutionType = (institutionType == null || institutionType.trim().isEmpty())
                ? "School"
                : institutionType.trim();
        this.classOrCourse = classOrCourse.trim();
        this.fatherName = fatherName == null ? "" : fatherName.trim();
        this.motherName = motherName == null ? "" : motherName.trim();
        this.bloodGroup = bloodGroup == null ? "" : bloodGroup.trim();
        this.conduct = (conduct == null || conduct.trim().isEmpty()) ? "Good" : conduct.trim();
        this.teacherReview = (teacherReview == null || teacherReview.trim().isEmpty())
                ? "Steady progress and positive classroom conduct."
                : teacherReview.trim();
        this.subjectMarks = new LinkedHashMap<>();
    }

    /**
     * Adds or updates a subject mark with validation.
     */
    public void addSubjectMark(String subjectName, int mark) throws InvalidStudentException {
        addSubjectMark(subjectName, mark, DEFAULT_MAX_MARK);
    }

    /**
     * Overloaded method accepting a custom maximum mark boundary.
     */
    public void addSubjectMark(String subjectName, int mark, int maxMark) throws InvalidStudentException {
        if (subjectName == null || subjectName.trim().isEmpty()) {
            throw new InvalidStudentException("Subject name cannot be empty.");
        }
        if (maxMark <= 0) {
            throw new InvalidStudentException("Maximum marks must be positive.");
        }
        if (mark < 0 || mark > maxMark) {
            throw new InvalidStudentException(
                    "Invalid mark " + mark + " for " + subjectName + " (must be 0 to " + maxMark + ").");
        }
        subjectMarks.put(subjectName.trim(), mark);
    }

    public String getStudentId() {
        return studentId;
    }

    public String getStudentName() {
        return studentName;
    }

    public void setStudentName(String studentName) throws InvalidStudentException {
        if (studentName == null || studentName.trim().isEmpty()) {
            throw new InvalidStudentException("Student name cannot be empty.");
        }
        this.studentName = studentName.trim();
    }

    public String getInstitutionType() {
        return institutionType;
    }

    public void setInstitutionType(String institutionType) {
        this.institutionType = institutionType;
    }

    public String getClassOrCourse() {
        return classOrCourse;
    }

    public void setClassOrCourse(String classOrCourse) {
        this.classOrCourse = classOrCourse;
    }

    public String getFatherName() {
        return fatherName;
    }

    public void setFatherName(String fatherName) {
        this.fatherName = fatherName;
    }

    public String getMotherName() {
        return motherName;
    }

    public void setMotherName(String motherName) {
        this.motherName = motherName;
    }

    public String getBloodGroup() {
        return bloodGroup;
    }

    public void setBloodGroup(String bloodGroup) {
        this.bloodGroup = bloodGroup;
    }

    public String getConduct() {
        return conduct;
    }

    public void setConduct(String conduct) {
        this.conduct = conduct;
    }

    public String getTeacherReview() {
        return teacherReview;
    }

    public void setTeacherReview(String teacherReview) {
        this.teacherReview = teacherReview;
    }

    public Map<String, Integer> getSubjectMarks() {
        return new LinkedHashMap<>(subjectMarks);
    }
}
