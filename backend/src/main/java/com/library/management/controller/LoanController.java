package com.library.management.controller;

import com.library.management.model.Loan;
import com.library.management.service.LoanService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/loans")
public class LoanController {

    @Autowired
    private LoanService loanService;

    @GetMapping
    public List<Loan> getAllLoans() {
        return loanService.getAllLoans();
    }

    @GetMapping("/{id}")
    public Loan getLoanById(@PathVariable Long id) {
        return loanService.getLoanById(id).orElse(null);
    }

    @PostMapping
    public Loan createLoan(@RequestBody Loan loan) {
        return loanService.saveLoan(loan);
    }

    @PostMapping("/borrow")
    public Loan borrowBook(@RequestParam Long userId, @RequestParam Long bookId) {
        return loanService.borrowBook(userId, bookId);
    }

    @PostMapping("/return/{loanId}")
    public boolean returnBook(@PathVariable Long loanId) {
        return loanService.returnBook(loanId);
    }

    @DeleteMapping("/{id}")
    public void deleteLoan(@PathVariable Long id) {
        loanService.deleteLoan(id);
    }
}