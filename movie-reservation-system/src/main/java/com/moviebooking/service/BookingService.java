package com.moviebooking.service;

import com.moviebooking.entity.Booking;
import com.moviebooking.entity.Show;
import com.moviebooking.entity.User;
import com.moviebooking.repository.BookingRepository;
import com.moviebooking.repository.ShowRepository;
import com.moviebooking.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class BookingService {

    private final BookingRepository bookingRepository;
    private final ShowRepository showRepository;
    private final UserRepository userRepository;

    @Transactional
    public Booking bookTickets(Long showId, int seats) {
        // Fetch the user from security context
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Fetch the show (Use pessimistic lock in a real scenario, but here we can check availability)
        Show show = showRepository.findById(showId)
                .orElseThrow(() -> new RuntimeException("Show not found"));

        // Calculate available seats
        int alreadyBooked = bookingRepository.findByShowId(showId).stream()
                .filter(b -> !"CANCELLED".equals(b.getStatus()))
                .mapToInt(Booking::getNumberOfSeats)
                .sum();

        if (show.getTheatre().getTotalSeats() - alreadyBooked < seats) {
            throw new RuntimeException("Not enough seats available");
        }

        Booking booking = Booking.builder()
                .user(user)
                .show(show)
                .numberOfSeats(seats)
                .totalPrice(show.getPrice() * seats)
                .bookingTime(LocalDateTime.now())
                .status("CONFIRMED")
                .build();

        return bookingRepository.save(booking);
    }

    public List<Booking> getUserBookingHistory() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return bookingRepository.findByUserId(user.getId());
    }
}
