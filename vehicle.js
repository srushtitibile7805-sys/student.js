
class Vehicle {   // Superclass
    void start() {
        System.out.println("Vehicle is starting");
    }
}

// Subclass 1
class Car extends Vehicle {
    void carType() {
        System.out.println("This is a Car");
    }
}

// Subclass 2
class Bike extends Vehicle {
    void bikeType() {
        System.out.println("This is a Bike");
    }
}

// Subclass 3
class Bus extends Vehicle {
    void busType() {
        System.out.println("This is a Bus");
    }
}

public class Main {
    public static void main(String[] args) {

        Car c = new Car();
        c.start();
        c.carType();

        Bike b = new Bike();
        b.start();
        b.bikeType();

        Bus bus = new Bus();
        bus.start();
        bus.busType();
    }
}