package com.booking;

import java.io.IOException;
import java.sql.Connection;
import java.sql.PreparedStatement;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@WebServlet("/BookingServlet")
public class BookingServlet extends HttpServlet {
  
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        String name = request.getParameter("name");
        String phone = request.getParameter("phone");
        String movieId = request.getParameter("movieId");
        String seats = request.getParameter("seats");
        String total = request.getParameter("total");
        try {
            Connection con = DBConnection.getConnection();
            String query = "INSERT INTO bookings(customer_name, phone, movie_id, seats, total_amount) VALUES(?,?,?,?,?)";
            PreparedStatement ps = con.prepareStatement(query);
            ps.setString(1, name);
            ps.setString(2, phone);
            ps.setInt(3, Integer.parseInt(movieId));
            ps.setString(4, seats);
            ps.setInt(5, Integer.parseInt(total));
            int result = ps.executeUpdate();
            if (result > 0) {
                response.sendRedirect("success.jsp");
            } else {
                response.getWriter().println("Booking Failed Brother");
            }
            ps.close();
            con.close();
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}