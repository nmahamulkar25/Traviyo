package com.example.myproject.service;

import java.util.List;

import com.example.myproject.model.Register;

public interface RegisterService {
Register insert(Register r);
void delete(int id);
Register update(int id,Register r);
Register search(int id);
List<Register> getAll();
List<Register>login(String email,String Password);
Register searchByEmail(String email);

}
