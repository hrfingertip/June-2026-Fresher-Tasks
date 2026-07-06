import java.util.Scanner;

public class BookingSystem {

    Seat[] seats = new Seat[20];

    public BookingSystem() {

        for(int i=0;i<20;i++) {
            seats[i] = new Seat(i+1);
        }

    }

    public void displaySeats() {

        System.out.println("\nSeat Status");

        for(Seat s : seats) {

            if(s.isBooked())
                System.out.print("[X] ");
            else
                System.out.print("[" + s.getSeatNo() + "] ");

        }

        System.out.println();

    }

    public void bookSeat(int seatNo) {

        Seat seat = seats[seatNo-1];

        if(seat.isBooked()) {
            System.out.println("Seat already booked.");
        }
        else {
            seat.bookSeat();
            System.out.println("Seat booked successfully.");
        }

    }

    public void cancelSeat(int seatNo) {

        Seat seat = seats[seatNo-1];

        if(seat.isBooked()) {
            seat.cancelSeat();
            System.out.println("Booking cancelled.");
        }
        else {
            System.out.println("Seat is already available.");
        }

    }

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        BookingSystem system = new BookingSystem();

        while(true) {

            system.displaySeats();

            System.out.println("\n1.Book Seat");
            System.out.println("2.Cancel Seat");
            System.out.println("3.Exit");

            int choice = sc.nextInt();

            switch(choice) {

                case 1:
                    System.out.print("Enter Seat Number: ");
                    system.bookSeat(sc.nextInt());
                    break;

                case 2:
                    System.out.print("Enter Seat Number: ");
                    system.cancelSeat(sc.nextInt());
                    break;

                case 3:
                    System.exit(0);

                default:
                    System.out.println("Invalid Choice");

            }

        }

    }

}