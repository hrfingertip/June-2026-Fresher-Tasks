package basePackage.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import basePackage.entity.Users;

public interface UserRepository extends JpaRepository<Users, Integer>{
	   Users findByEmail(String email);
	}