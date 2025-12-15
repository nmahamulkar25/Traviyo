package com.example.myproject.service;

import java.util.List;

import com.example.myproject.model.Adminlogin;
import com.example.myproject.model.Register;

public interface AdminloginService {
	Adminlogin insert(Adminlogin a);
	void delete(int id);
	Adminlogin update(int id,Adminlogin a);
	Adminlogin search(int id);
	List<Adminlogin> getAll();
	List<Adminlogin> login(String email, String password);
	
}