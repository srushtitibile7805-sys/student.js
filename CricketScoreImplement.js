
class CricketScore {
    public static void main(String[] args) {

        int score[] = {281, 344, 265, 272, 236, 324, 287};

        int sum = 0;
        int above = 0;
        int equal = 0;
        int below = 0;

        // Calculate total score
        for (int i = 0; i < score.length; i++) {
            sum = sum + score[i];
        }

        // Calculate average
        int average = sum / score.length;

        // Compare each score with average
        for (int i = 0; i < score.length; i++) {

            if (score[i] > average) {
                above++;
            }
            else if (score[i] == average) {
                equal++;
            }
            else {
                below++;
            }
        }

        // Display output
        System.out.println("The average score of the team is "
                           + average + " runs");

        System.out.println("No. of matches having a score above average is "
                           + above);

        System.out.println("No. of matches having a score equal to average is "
                           + equal);

        System.out.println("No. of matches having score below average is "
                           + below);
    }
}
