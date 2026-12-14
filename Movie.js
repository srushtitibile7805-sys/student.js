class BookMyMovie {

private int movieId;
private int noOfTickets;
private double discount;
private double totalAmount;
private double baseFare;

public BookMyMovie(int movieId, int noOfTickets) {
this.movieId = movieId;
this.noOfTickets = noOfTickets;
}

public void calculateDiscount() {
if (movieId == 101) {
if (noOfTickets >= 5) {
discount = 15;
} else {
discount = 0;
}
} else if (movieId == 102) {
if (noOfTickets >= 4) {
discount = 10;
} else {
discount = 0;
}
} else if (movieId == 103) {
if (noOfTickets >= 8) {
discount = 15;
} else {
discount = 0;
}
}
}

public void calculateTicketAmount() {
if (movieId == 101) {
baseFare = 120;
} else if (movieId == 102) {
baseFare = 200;
} else if (movieId == 103) {
baseFare = 150;
} else {
System.out.println("Sorry! Invalid Movie ID!");
System.out.println("Please check the Movie ID and enter once again.");
return;
}

if (noOfTickets < 1 || noOfTickets > 15) {
System.out.println("Invalid number of tickets!");
return;
}

calculateDiscount();

totalAmount = baseFare * noOfTickets
- (baseFare * noOfTickets * (discount / 100));

System.out.println("Total amount for booking: " + totalAmount);
}
}

public class Tester {

public static void main(String[] args) {

BookMyMovie movie1 = new BookMyMovie(101, 5);
movie1.calculateTicketAmount();

BookMyMovie movie2 = new BookMyMovie(102, 4);
movie2.calculateTicketAmount();

BookMyMovie movie3 = new BookMyMovie(103, 8);
movie3.calculateTicketAmount();
}