package com.sync.example.demo.repositories;

import org.springframework.data.jpa.repository.JpaRepository;

import com.sync.example.demo.entities.Person;

public interface PersonRepository extends JpaRepository<Person, Long> {

}
