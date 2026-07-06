package com.cineseat;

import com.cineseat.seat.domain.Seat;
import com.cineseat.seat.domain.SeatStatus;
import com.cineseat.seat.repository.SeatRepository;
import java.util.ArrayList;
import java.util.List;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class CineSeatApplication {

	public static void main(String[] args) {
		SpringApplication.run(CineSeatApplication.class, args);
	}

	@Bean
	CommandLineRunner seedSeats(SeatRepository seatRepository) {
		return args -> {
			if (seatRepository.count() > 0) {
				return;
			}

			List<Seat> seats = new ArrayList<>();
			char row = 'A';
			for (int rowIndex = 0; rowIndex < 3; rowIndex++) {
				for (int number = 1; number <= 6; number++) {
					Seat seat = new Seat();
					seat.setSeatCode(row + String.valueOf(number));
					seat.setSeatRow(String.valueOf(row));
					seat.setSeatNumber(number);
					seat.setStatus(SeatStatus.AVAILABLE);
					seats.add(seat);
				}
				row++;
			}

			seatRepository.saveAll(seats);
		};
	}
}
