package com.library.management.config;

import com.library.management.model.Author;
import com.library.management.model.Book;
import com.library.management.repository.AuthorRepository;
import com.library.management.repository.BookRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner loadSampleBooks(AuthorRepository authorRepository, BookRepository bookRepository) {
        return args -> {
            createBookIfMissing(
                    authorRepository,
                    bookRepository,
                    "George Orwell",
                    "1984",
                    "9780451524935",
                    "https://covers.openlibrary.org/b/isbn/9780451524935-L.jpg"
            );
            createBookIfMissing(
                    authorRepository,
                    bookRepository,
                    "J.R.R. Tolkien",
                    "The Hobbit",
                    "9780547928227",
                    "https://covers.openlibrary.org/b/isbn/9780547928227-L.jpg"
            );
            createBookIfMissing(
                    authorRepository,
                    bookRepository,
                    "F. Scott Fitzgerald",
                    "The Great Gatsby",
                    "9780743273565",
                    "https://covers.openlibrary.org/b/isbn/9780743273565-L.jpg"
            );
            createBookIfMissing(
                    authorRepository,
                    bookRepository,
                    "Harper Lee",
                    "To Kill a Mockingbird",
                    "9780061120084",
                    "https://covers.openlibrary.org/b/isbn/9780061120084-L.jpg"
            );
            createBookIfMissing(
                    authorRepository,
                    bookRepository,
                    "Paulo Coelho",
                    "The Alchemist",
                    "9780062315007",
                    "https://covers.openlibrary.org/b/isbn/9780062315007-L.jpg"
            );
        };
    }

    private void createBookIfMissing(
            AuthorRepository authorRepository,
            BookRepository bookRepository,
            String authorName,
            String title,
            String isbn,
            String imageUrl
    ) {
        if (bookRepository.existsByIsbn(isbn)) {
            return;
        }

        Author author = authorRepository.findByName(authorName)
                .orElseGet(() -> authorRepository.save(new Author(authorName)));

        bookRepository.save(new Book(title, isbn, imageUrl, author));
    }
}
