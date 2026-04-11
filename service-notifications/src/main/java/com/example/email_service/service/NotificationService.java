package com.example.email_service.service;

import com.example.email_service.dto.EmailRequest;
import com.example.email_service.dto.SmsRequest;
import org.springframework.stereotype.Service;

@Service
public class NotificationService {
    public String sendEmail(EmailRequest request) {
        return String.format("Email envoyé à %s avec sujet '%s'", request.getTo(), request.getSubject());
    }

    public String sendSms(SmsRequest request) {
        return String.format("SMS envoyé à %s : %s", request.getPhoneNumber(), request.getMessage());
    }
}
