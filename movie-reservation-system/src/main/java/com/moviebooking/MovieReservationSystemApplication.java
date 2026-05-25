package com.moviebooking;

import com.moviebooking.entity.Movie;
import com.moviebooking.entity.Show;
import com.moviebooking.entity.Theatre;
import com.moviebooking.repository.MovieRepository;
import com.moviebooking.repository.ShowRepository;
import com.moviebooking.repository.TheatreRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;

@SpringBootApplication
public class MovieReservationSystemApplication {

	public static void main(String[] args) {
		SpringApplication.run(MovieReservationSystemApplication.class, args);
	}

	@Bean
	public CommandLineRunner seedData(
			MovieRepository movieRepository,
			TheatreRepository theatreRepository,
			ShowRepository showRepository
	) {
		return args -> {
			if (movieRepository.count() == 0) {
				Movie m1 = Movie.builder().title("Inception").genre("Sci-Fi").duration(148).releaseDate(LocalDate.of(2010, 7, 16)).build();
				Movie m2 = Movie.builder().title("The Dark Knight").genre("Action").duration(152).releaseDate(LocalDate.of(2008, 7, 18)).build();
				Movie m3 = Movie.builder().title("Interstellar").genre("Sci-Fi").duration(169).releaseDate(LocalDate.of(2014, 11, 7)).build();
				movieRepository.saveAll(List.of(m1, m2, m3));

				Theatre t1 = Theatre.builder().name("Grand Cinema").location("Downtown").totalSeats(100).build();
				Theatre t2 = Theatre.builder().name("Star Theatre").location("Uptown").totalSeats(80).build();
				theatreRepository.saveAll(List.of(t1, t2));

				LocalDate today = LocalDate.now();
				
				// Inception Shows
				showRepository.save(Show.builder().movie(m1).theatre(t1).startTime(LocalDateTime.of(today, LocalTime.of(10, 30))).price(250.0).build());
				showRepository.save(Show.builder().movie(m1).theatre(t2).startTime(LocalDateTime.of(today, LocalTime.of(14, 0))).price(200.0).build());
				
				// Dark Knight Shows
				showRepository.save(Show.builder().movie(m2).theatre(t1).startTime(LocalDateTime.of(today, LocalTime.of(18, 30))).price(300.0).build());
				showRepository.save(Show.builder().movie(m2).theatre(t2).startTime(LocalDateTime.of(today, LocalTime.of(21, 30))).price(250.0).build());

				// Interstellar Shows
				showRepository.save(Show.builder().movie(m3).theatre(t1).startTime(LocalDateTime.of(today, LocalTime.of(13, 0))).price(280.0).build());
				showRepository.save(Show.builder().movie(m3).theatre(t2).startTime(LocalDateTime.of(today, LocalTime.of(17, 30))).price(220.0).build());

				System.out.println("Sample data seeded successfully!");
			}
		};
	}
}
