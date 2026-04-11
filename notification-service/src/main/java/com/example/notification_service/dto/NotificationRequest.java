package com.example.notification_service.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class NotificationRequest {
    private String destinataireEmail;
    private String message;
    private String type;
}
