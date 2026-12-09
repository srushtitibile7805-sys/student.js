class Student{
	private String studentId;
	private String name;
	private String examId;
		
	public String getStudentId() {
		return studentId;
	}

	public void setStudentId(String studentId) {
		this.studentId = studentId;
	}

	public String getName() {
		return name;
	}

	public void setName(String name) {
		this.name = name;
	}

	public String getExamId() {
		return examId;
	}

	public void setExamId(String examId) {
		this.examId = examId;
	}

	public String generateExamId() {
		Integer.parseInt(this.getStudentId());
		return null;
		
	}
	
}

class Tester{
	public static void main(String[] args) {
		Student stud1 = new Student();
		Student stud2 = new Student();
		
	}
}
