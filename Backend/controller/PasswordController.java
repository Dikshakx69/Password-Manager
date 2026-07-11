package com.example.PasswordManager.controller;

import com.example.PasswordManager.model.PasswordEntry;
import com.example.PasswordManager.repository.PasswordRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/passwords")
@CrossOrigin(origins = "*")
public class PasswordController {
    @Autowired
    private PasswordRepository passRepository;

    @GetMapping
    public List<PasswordEntry> getAllPassword(){
        return passRepository.findAll();
    }

    @PostMapping
    public PasswordEntry savePassword(@RequestBody PasswordEntry entry){
        return passRepository.save(entry);
    }

    @DeleteMapping("/{id}")
    public void deletePassword(@PathVariable Long id){
        passRepository.deleteById(id);
    }
}
