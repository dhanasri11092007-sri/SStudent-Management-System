import java.util.Map;

/**
 * Generates report card evaluations and formatted layouts.
 * Demonstrates methods with parameters and return values, method overloading,
 * and local vs. class-level variable scope.
 */
public class ReportCardService {

    private static final int PASS_MARK = 35;

    /**
     * Calculates total obtained marks for a student.
     */
    public int calculateTotalMarks(Student student) {
        int total = 0; // local variable scope
        for (int mark : student.getSubjectMarks().values()) {
            total += mark;
        }
        return total;
    }

    /**
     * Calculates percentage from a student's subject marks.
     */
    public double calculatePercentage(Student student) {
        int subjectCount = student.getSubjectMarks().size();
        if (subjectCount == 0) {
            return 0.0;
        }
        int totalMarks = calculateTotalMarks(student);
        int maxTotal = subjectCount * Student.DEFAULT_MAX_MARK;
        return (totalMarks * 100.0) / maxTotal;
    }

    /**
     * Method Overload 1: Calculates grade from percentage.
     */
    public String calculateGrade(double percentage) {
        if (percentage >= 90.0) return "O / A+";
        if (percentage >= 80.0) return "A+ / A";
        if (percentage >= 70.0) return "A / B+";
        if (percentage >= 60.0) return "B+ / B";
        if (percentage >= 50.0) return "B / C";
        if (percentage >= 40.0) return "C";
        if (percentage >= PASS_MARK) return "P";
        return "F";
    }

    /**
     * Method Overload 2: Calculates grade from raw obtained and max marks.
     */
    public String calculateGrade(int obtainedMarks, int maxMarks) {
        if (maxMarks <= 0) {
            return "F";
        }
        double percentage = (obtainedMarks * 100.0) / maxMarks;
        return calculateGrade(percentage);
    }

    /**
     * Calculates 10-point grade points from percentage.
     */
    public double calculateGradePoints(double percentage) {
        if (percentage >= 90.0) return 10.0;
        if (percentage >= 80.0) return 9.0;
        if (percentage >= 70.0) return 8.0;
        if (percentage >= 60.0) return 7.0;
        if (percentage >= 50.0) return 6.0;
        if (percentage >= 40.0) return 5.0;
        if (percentage >= PASS_MARK) return 4.0;
        return 0.0;
    }

    /**
     * Determines overall performance label.
     */
    public String determineOverallPerformance(Student student) {
        boolean allPassed = !student.getSubjectMarks().isEmpty();
        for (int mark : student.getSubjectMarks().values()) {
            if (mark < PASS_MARK) {
                allPassed = false;
                break;
            }
        }
        if (!allPassed) {
            return "Needs Improvement";
        }
        double pct = calculatePercentage(student);
        if (pct >= 90.0) return "Outstanding";
        if (pct >= 75.0) return "Distinction";
        if (pct >= 60.0) return "First Class";
        if (pct >= 50.0) return "Good";
        return "Pass";
    }

    /**
     * Method Overload 1: Default classic portrait report card (1 copy).
     */
    public String generateReportCard(Student student) {
        return generateReportCard(student, "Classic Academic");
    }

    /**
     * Method Overload 2: Report card with chosen style.
     */
    public String generateReportCard(Student student, String style) {
        return generateReportCard(student, style, "Portrait", 1);
    }

    /**
     * Method Overload 3: Full report card with style, orientation, and copies count.
     */
    public String generateReportCard(Student student, String style, String orientation, int copies) {
        int safeCopies = Math.max(1, copies);
        int totalMarks = calculateTotalMarks(student);
        int maxTotal = student.getSubjectMarks().size() * Student.DEFAULT_MAX_MARK;
        double percentage = calculatePercentage(student);
        String grade = calculateGrade(percentage);
        double gradePoints = calculateGradePoints(percentage);
        String performance = determineOverallPerformance(student);

        StringBuilder sb = new StringBuilder();
        for (int copy = 1; copy <= safeCopies; copy++) {
            sb.append("============================================================\n");
            sb.append(String.format(" REPORT CARD [%s | %s | Copy %d of %d]%n",
                    style, orientation, copy, safeCopies));
            sb.append("============================================================\n");
            sb.append("Student Name  : ").append(student.getStudentName()).append('\n');
            sb.append("Student ID    : ").append(student.getStudentId()).append('\n');
            sb.append("Level / Class : ").append(student.getInstitutionType())
              .append(" - ").append(student.getClassOrCourse()).append('\n');
            sb.append("Father's Name : ").append(student.getFatherName()).append('\n');
            sb.append("Mother's Name : ").append(student.getMotherName()).append('\n');
            sb.append("Blood Group   : ").append(student.getBloodGroup()).append('\n');
            sb.append("Conduct       : ").append(student.getConduct()).append('\n');
            sb.append("------------------------------------------------------------\n");
            sb.append(String.format("%-24s %-10s %-10s%n", "Subject", "Marks", "Grade"));
            sb.append("------------------------------------------------------------\n");

            for (Map.Entry<String, Integer> entry : student.getSubjectMarks().entrySet()) {
                int mark = entry.getValue();
                sb.append(String.format("%-24s %-10d %-10s%n",
                        entry.getKey(), mark, calculateGrade(mark, Student.DEFAULT_MAX_MARK)));
            }

            sb.append("------------------------------------------------------------\n");
            sb.append(String.format("Total Marks         : %d / %d (%.1f%%)%n", totalMarks, maxTotal, percentage));
            sb.append(String.format("Grade & Grade Points: %s (%.1f GP)%n", grade, gradePoints));
            sb.append("Overall Performance : ").append(performance).append('\n');
            sb.append("Teacher Review      : ").append(student.getTeacherReview()).append('\n');
            sb.append("============================================================\n\n");
        }
        return sb.toString();
    }
}
