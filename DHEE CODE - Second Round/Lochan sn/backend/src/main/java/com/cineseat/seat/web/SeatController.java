package com.cineseat.seat.web;

import com.cineseat.seat.domain.Seat;
import com.cineseat.seat.repository.SeatRepository;
import com.cineseat.seat.service.SeatService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/seats")
public class SeatController {

    private final SeatRepository seatRepository;

    private final SeatService seatService;

    public SeatController(SeatService seatService, SeatRepository seatRepository) {
        this.seatService = seatService;
        this.seatRepository = seatRepository;
    }

    @GetMapping
    public List<Seat> getSeats() {
        return seatService.getSeats();
    }

    @PostMapping("/{seatCode}/hold")
    public Seat holdSeat(@PathVariable String seatCode) {
        return seatService.holdSeat(seatCode);
    }

    @PostMapping("/{seatCode}/book")
    public Seat bookSeat(@PathVariable String seatCode) {
        return seatService.bookSeat(seatCode);
    }
}
