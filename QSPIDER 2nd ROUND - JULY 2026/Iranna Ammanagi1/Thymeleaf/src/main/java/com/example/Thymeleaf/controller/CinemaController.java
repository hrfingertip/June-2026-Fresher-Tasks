package com.example.Thymeleaf.controller;
 
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import com.example.Thymeleaf.entity.Cinema;
import com.example.Thymeleaf.service.CinemaService;

@Controller
public class CinemaController {

    @Autowired
    CinemaService Service;
    @GetMapping("/")
    public String loadForm() {
        return "insert";
    }
    
    @PostMapping("/insertData")
    public String insert(@ModelAttribute Cinema cinema) {
        Service.insertData(cinema);
        return "success";
    }
    @GetMapping("/fetchAll")
    public String fetchAll(Model model) {
        List<Cinema> list = Service.fetchAll();
        model.addAttribute("cinemas", list);
        return "display";
    }
    @GetMapping("/fetchById/{id}")
    public String fetchById(@PathVariable int id, Model model) {
        Cinema cinema = Service.fetchById(id);
        model.addAttribute("cinemas", cinema);
        return "view";
    }
    @GetMapping("/update")
    public String update(@ModelAttribute Cinema cinema) {
        Service.updateById(cinema);
        return "success";
    }
    @GetMapping("/edit/{id}")
    public String edit(@PathVariable int id, Model model) {
        Cinema cinema = Service.fetchById(id);
        model.addAttribute("cinema", cinema);
        return "update";
    }
    @GetMapping("/delete/{id}")
    public String delete(@PathVariable int id) {
        Service.deleteById(id);
        return "redirect:/fetchAll";
    }
    @GetMapping("/deleteAll")
    public String deleteAll() {
        Service.deleteAll();
        return "redirect:/";
    }

}