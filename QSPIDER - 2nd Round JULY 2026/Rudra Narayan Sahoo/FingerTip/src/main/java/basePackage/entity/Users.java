package basePackage.entity;

import java.util.List;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;

@Entity
public class Users {
@Id
private int email;
private String name;
private int phone;
private String password;

@OneToMany(mappedBy = "user",cascade = CascadeType.ALL)
private List<Tickets> tickets;

public int getEmail() {
	return email;
}

public void setEmail(int email) {
	this.email = email;
}

public String getName() {
	return name;
}

public void setName(String name) {
	name = name;
}

public int getPhone() {
	return phone;
}

public void setPhone(int phone) {
	this.phone = phone;
}

public String getPassword() {
	return password;
}

public void setPassword(String password) {
	this.password = password;
}

public List<Tickets> getTickets() {
	return tickets;
}

public void setTickets(List<Tickets> tickets) {
	this.tickets = tickets;
}







}
