package com.cineseat.seat.repository;

import com.cineseat.seat.domain.Seat;
import com.cineseat.seat.domain.SeatStatus;
import java.time.LocalDateTime;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import jakarta.persistence.LockModeType;

@Repository
public interface SeatRepository extends JpaRepository<Seat, Long> {

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    Optional<Seat> findBySeatCode(String seatCode);

    @Modifying
    @Query("update Seat s set s.status = 'AVAILABLE', s.holdToken = null, s.holdExpiresAt = null " +
           "where s.status = 'HELD' and s.holdExpiresAt < :now")
    int releaseExpiredHolds(@Param("now") LocalDateTime now);
}
