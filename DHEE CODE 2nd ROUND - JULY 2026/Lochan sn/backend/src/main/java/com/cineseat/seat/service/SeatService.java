package com.cineseat.seat.service;

import com.cineseat.seat.domain.Seat;
import com.cineseat.seat.domain.SeatStatus;
import com.cineseat.seat.repository.SeatRepository;
import com.cineseat.seat.web.SeatView;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
public class SeatService {

    private static final int HOLD_MINUTES = 3;
    private final SeatRepository seatRepository;

    public SeatService(SeatRepository seatRepository) {
        this.seatRepository = seatRepository;
    }

    @Transactional
    public List<Seat> getSeats() {
        seatRepository.releaseExpiredHolds(LocalDateTime.now());
        return seatRepository.findAll();
    }

    @Transactional
    public Seat holdSeat(String seatCode) {
        seatRepository.releaseExpiredHolds(LocalDateTime.now());
        Seat seat = seatRepository.findBySeatCode(seatCode)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));

        if (seat.getStatus() == SeatStatus.BOOKED) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Already booked");
        }
        if (seat.getStatus() == SeatStatus.HELD && seat.getHoldExpiresAt().isAfter(LocalDateTime.now())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Temporarily held");
        }

        seat.setStatus(SeatStatus.HELD);
        seat.setHoldToken(UUID.randomUUID().toString());
        seat.setHoldExpiresAt(LocalDateTime.now().plusMinutes(HOLD_MINUTES));
        return seatRepository.save(seat);
    }

    @Transactional
    public Seat bookSeat(String seatCode) {
        Seat seat = seatRepository.findBySeatCode(seatCode)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));

        if (seat.getStatus() != SeatStatus.HELD || seat.getHoldExpiresAt().isBefore(LocalDateTime.now())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Seat not held or expired");
        }

        seat.setStatus(SeatStatus.BOOKED);
        seat.setHoldToken(null);
        seat.setHoldExpiresAt(null);
        return seatRepository.save(seat);
    }
}
