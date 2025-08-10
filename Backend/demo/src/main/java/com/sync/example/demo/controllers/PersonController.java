package com.sync.example.demo.controllers;

import com.sync.example.demo.entities.Person;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.sync.example.demo.repositories.PersonRepository;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/person")
public class PersonController {
    private final PersonRepository repository;

    public PersonController(PersonRepository repository){
        this.repository = repository;
    }

    @PostMapping("/add")
    public Person createPerson(@Valid @RequestBody Person person){
        return repository.save(person);
    }

    @GetMapping("/{id}")
    public Person getPersonById(@PathVariable Long id){
        return repository.findById(id).orElseThrow(()-> new RuntimeException("Pessoa não existe"));
    }

    @GetMapping("/all")
    public List<Person> getAllPerson(){
        return repository.findAll();
    }
}
