package com.moviebooking.controller;

import com.moviebooking.entity.Booking;
import com.moviebooking.service.BookingService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/bookings")
@RequiredArgsConstructor
public class BookingController {

    private final BookingService bookingService;

    @PostMapping("/book")
    public ResponseEntity<Booking> bookTickets(@RequestParam Long showId, @RequestParam int seats) {
        return ResponseEntity.ok(bookingService.bookTickets(showId, seats));
    }

    @GetMapping("/history")
    public ResponseEntity<List<Booking>> getBookingHistory() {
        return ResponseEntity.ok(bookingService.getUserBookingHistory());
    }
}
