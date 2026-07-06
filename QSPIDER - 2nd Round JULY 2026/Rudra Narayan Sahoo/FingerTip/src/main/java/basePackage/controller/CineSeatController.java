package basePackage.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;

import basePackage.entity.LoginUser;
import basePackage.entity.Users;
import basePackage.repository.UserRepository;
import jakarta.servlet.http.HttpSession;

@Controller
public class CineSeatController {
	
	 @Autowired 
     UserRepository repo;
	
	 @GetMapping("/register")
	    public String register() {
	        return "register";
	    }
	 
	 @PostMapping("/createuser")
	 
	 public String saveuser(Users user) {
		 Users save=repo.save(user);
		 if(save!=null) 
			 return "login";
		 else 
			 return "register";	 
	 }
	 
	 @GetMapping("/haveAccount")
	 public String directLogin() {
		 return "login";
	 }
	 @PostMapping("/login")
	 public String loginUser(Model model,LoginUser loginuser,HttpSession session) {
		 Users user=repo.findByEmail(loginuser.getEmail());
		 
		 
		 if(user!=null) {
			 if(user.getPassword().equals(loginuser.getPassword())) {
			 session.setAttribute("user", user.getEmail());
			 return "home";
			 }else {
				 model.addAttribute("msg", "INCORRECT PASSWORD !!!");
				 return "login";
			 }
		 }else {
			 model.addAttribute("msg", "FAILED LOGIN !!!");
			 return "login";
		 }
			 
	 }

//	@GetMapping("/home")
//	public String goHome() {
//		return "home";
//	}
//	@GetMapping("/mybookings")
//	public String goMybooking() {
//		return "mybookings";
//	}
	
	
	
	
}
