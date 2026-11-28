import java.io.IOException;
import java.util.ArrayList;
import java.util.Scanner;

/**
 * Console-based Student Management System demonstrating Java learning goals:
 * - Methods with parameters & return values
 * - Method overloading (via ReportCardService and Student)
 * - ArrayList, HashMap, and HashSet for record management & duplicate prevention
 * - try-catch, throw, and throws for input validation and file I/O
 */
public class StudentManagementApp {

    private static final String DEFAULT_DATA_FILE = "data/students-java.txt";
    private final StudentRepository repository = new StudentRepository();
    private final ReportCardService reportCardService = new ReportCardService();

    public static void main(String[] args) {
        StudentManagementApp app = new StudentManagementApp();
        app.seedSampleRecords();
        app.runMenuLoop();
    }

    private void seedSampleRecords() {
        try {
            Student s1 = new Student(
                    "SCH-101", "Kavya Sundaram", "School", "Grade 10 - Section A",
                    "Sundaram Murugan", "Meenakshi Sundaram", "O+", "Exemplary",
                    "Consistent academic excellence and helpful classroom conduct.");
            s1.addSubjectMark("Tamil", 92);
            s1.addSubjectMark("English", 89);
            s1.addSubjectMark("Mathematics", 96);
            s1.addSubjectMark("Science", 94);
            repository.addStudent(s1);

            Student s2 = new Student(
                    "COL-204", "Arjun Karthikeyan", "College", "B.Sc. Computer Science",
                    "Karthikeyan Velu", "Lakshmi Karthikeyan", "B+", "Very Good",
                    "Strong analytical skills and active participation in lab seminars.");
            s2.addSubjectMark("Tamil", 84);
            s2.addSubjectMark("English", 86);
            s2.addSubjectMark("Mathematics", 91);
            s2.addSubjectMark("Science", 87);
            s2.addSubjectMark("Data Structures", 95);
            repository.addStudent(s2);
        } catch (InvalidStudentException e) {
            System.err.println("Seed error: " + e.getMessage());
        }
    }

    private void runMenuLoop() {
        try (Scanner scanner = new Scanner(System.in)) {
            boolean running = true;
            System.out.println("================================================");
            System.out.println(" Welcome to EduPulse Student Management (Java)");
            System.out.println("================================================");

            while (running) {
                printMenu();
                String choice = scanner.nextLine().trim();

                switch (choice) {
                    case "1" -> handleAddStudent(scanner);
                    case "2" -> handleListStudents();
                    case "3" -> handleSearchStudents(scanner);
                    case "4" -> handlePrintReportCard(scanner);
                    case "5" -> handleDeleteStudent(scanner);
                    case "6" -> handleSaveFile();
                    case "7" -> handleLoadFile();
                    case "0" -> {
                        running = false;
                        System.out.println("Goodbye!");
                    }
                    default -> System.out.println("Invalid option. Please choose 0-7.");
                }
            }
        }
    }

    private void printMenu() {
        System.out.println("\n--- MENU ---");
        System.out.println("1. Add Student Record");
        System.out.println("2. View All Students");
        System.out.println("3. Search Students");
        System.out.println("4. Generate Report Card");
        System.out.println("5. Delete Student");
        System.out.println("6. Save Records to File");
        System.out.println("7. Load Records from File");
        System.out.println("0. Exit");
        System.out.print("Enter choice: ");
    }

    private void handleAddStudent(Scanner scanner) {
        try {
            System.out.print("Student ID: ");
            String id = scanner.nextLine();
            System.out.print("Student Name: ");
            String name = scanner.nextLine();
            System.out.print("Level (School/College): ");
            String level = scanner.nextLine();
            System.out.print("Class / Grade / College Course: ");
            String classOrCourse = scanner.nextLine();
            System.out.print("Father's Name: ");
            String father = scanner.nextLine();
            System.out.print("Mother's Name: ");
            String mother = scanner.nextLine();
            System.out.print("Blood Group (e.g., O+): ");
            String blood = scanner.nextLine();
            System.out.print("Conduct / Behavior (e.g., Very Good): ");
            String conduct = scanner.nextLine();
            System.out.print("Teacher Review: ");
            String review = scanner.nextLine();

            Student student = new Student(id, name, level, classOrCourse, father, mother, blood, conduct, review);

            String[] defaultSubjects = {"Tamil", "English", "Mathematics", "Science"};
            for (String subj : defaultSubjects) {
                int mark = readValidMark(scanner, "Enter marks for " + subj + " (0-100): ");
                student.addSubjectMark(subj, mark);
            }

            System.out.print("Add extra subjects? (y/n): ");
            while (scanner.nextLine().trim().equalsIgnoreCase("y")) {
                System.out.print("Extra Subject Name: ");
                String extraName = scanner.nextLine();
                int mark = readValidMark(scanner, "Enter marks for " + extraName + " (0-100): ");
                student.addSubjectMark(extraName, mark);
                System.out.print("Add another subject? (y/n): ");
            }

            repository.addStudent(student);
            System.out.println("Saved student record for " + student.getStudentName() + ".");
        } catch (InvalidStudentException e) {
            System.out.println("Validation Error: " + e.getMessage());
        }
    }

    private int readValidMark(Scanner scanner, String prompt) throws InvalidStudentException {
        System.out.print(prompt);
        String raw = scanner.nextLine().trim();
        try {
            return Integer.parseInt(raw);
        } catch (NumberFormatException e) {
            throw new InvalidStudentException("Expected a whole number for marks, got: '" + raw + "'");
        }
    }

    private void handleListStudents() {
        ArrayList<Student> list = repository.getAllStudents();
        if (list.isEmpty()) {
            System.out.println("No student records found.");
            return;
        }
        for (Student s : list) {
            double pct = reportCardService.calculatePercentage(s);
            System.out.printf("- [%s] %s | %s (%s) | Blood: %s | %.1f%%%n",
                    s.getStudentId(), s.getStudentName(), s.getClassOrCourse(),
                    s.getInstitutionType(), s.getBloodGroup(), pct);
        }
    }

    private void handleSearchStudents(Scanner scanner) {
        System.out.print("Enter search keyword (Name, ID, Class/Course, Blood Group): ");
        String query = scanner.nextLine();
        ArrayList<Student> matches = repository.searchStudents(query);
        if (matches.isEmpty()) {
            System.out.println("No matching records found.");
            return;
        }
        for (Student s : matches) {
            System.out.printf("Found: [%s] %s - %s%n", s.getStudentId(), s.getStudentName(), s.getClassOrCourse());
        }
    }

    private void handlePrintReportCard(Scanner scanner) {
        System.out.print("Enter Student ID: ");
        String id = scanner.nextLine();
        Student student = repository.findById(id);
        if (student == null) {
            System.out.println("No student found with ID: " + id);
            return;
        }
        System.out.print("Style (Classic / Modern / Minimal): ");
        String style = scanner.nextLine().trim();
        if (style.isEmpty()) style = "Classic";

        System.out.print("Orientation (Portrait / Landscape): ");
        String orientation = scanner.nextLine().trim();
        if (orientation.isEmpty()) orientation = "Portrait";

        int copies = 1;
        System.out.print("Number of copies: ");
        try {
            copies = Integer.parseInt(scanner.nextLine().trim());
        } catch (NumberFormatException ignored) {
            System.out.println("Invalid copy count; defaulting to 1.");
        }

        String formatted = reportCardService.generateReportCard(student, style, orientation, copies);
        System.out.println(formatted);
    }

    private void handleDeleteStudent(Scanner scanner) {
        System.out.print("Enter Student ID to delete: ");
        String id = scanner.nextLine();
        if (repository.deleteStudent(id)) {
            System.out.println("Deleted record " + id + ".");
        } else {
            System.out.println("Student ID not found.");
        }
    }

    private void handleSaveFile() {
        try {
            repository.saveToFile(DEFAULT_DATA_FILE);
            System.out.println("Records saved to " + DEFAULT_DATA_FILE);
        } catch (IOException e) {
            System.out.println("File Save Error: " + e.getMessage());
        }
    }

    private void handleLoadFile() {
        try {
            int count = repository.loadFromFile(DEFAULT_DATA_FILE);
            System.out.println("Loaded " + count + " records from " + DEFAULT_DATA_FILE);
        } catch (IOException | InvalidStudentException e) {
            System.out.println("File Load Error: " + e.getMessage());
        }
    }
}
