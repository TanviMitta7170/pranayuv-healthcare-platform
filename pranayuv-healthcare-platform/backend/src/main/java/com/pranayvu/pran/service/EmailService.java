package com.pranayvu.pran.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    @Value("${app.mail.to:sales@pranayuv.com}")
    private String mailTo;

    @Value("${spring.mail.username}")
    private String mailFrom;

    public void sendContactEmail(String senderName, String senderEmail, String subject, String message) {
        try {
            SimpleMailMessage mail = new SimpleMailMessage();
            mail.setFrom(mailFrom);
            mail.setTo(mailTo);
            mail.setReplyTo(senderEmail);
            mail.setSubject(subject != null && !subject.isBlank() ? subject : "New Contact Message from " + senderName);
            mail.setText(
                "You have a new message from the Pranayuv website.\n\n" +
                "Name: " + senderName + "\n" +
                "Email: " + senderEmail + "\n" +
                "Subject: " + (subject != null ? subject : "N/A") + "\n\n" +
                "Message:\n" + message + "\n\n" +
                "--\nPranayuv Healthcare Platform"
            );
            mailSender.send(mail);
        } catch (Exception e) {
            // Log but don't fail — message is already saved to DB
            System.err.println("Email sending failed: " + e.getMessage());
        }
    }
}