package com.example.notification_service.service;

import com.example.notification_service.dto.NotificationRequest;
import com.example.notification_service.model.Notification;
import com.example.notification_service.repository.NotificationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class NotificationService {

    @Autowired
    private NotificationRepository notificationRepository;

    public Notification envoyerNotification(NotificationRequest request) {
        Notification notification = new Notification();
        notification.setDestinataireEmail(request.getDestinataireEmail());
        notification.setMessage(request.getMessage());
        notification.setType(request.getType());
        notification.setDateEnvoi(LocalDateTime.now());
        
        // Simulating actual email/sms logic
        System.out.println("Envoi de notification à " + request.getDestinataireEmail() + " : " + request.getMessage());
        
        return notificationRepository.save(notification);
    }
}
