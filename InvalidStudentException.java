/**
 * Custom checked exception thrown when student input is invalid
 * or a duplicate student ID is detected.
 */
public class InvalidStudentException extends Exception {

    public InvalidStudentException(String message) {
        super(message);
    }
}
