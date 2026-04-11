package com.example.reservation_service.service;

import com.example.reservation_service.dto.ReservationRequest;
import com.example.reservation_service.model.Reservation;
import com.example.reservation_service.model.Trajet;
import com.example.reservation_service.repository.ReservationRepository;
import com.example.reservation_service.repository.TrajetRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ReservationService {

    @Autowired
    private TrajetRepository trajetRepository;

    @Autowired
    private ReservationRepository reservationRepository;

    public List<Trajet> listerTrajets() {
        return trajetRepository.findAll();
    }

    public void ajouterTrajet(Trajet trajet) {
        trajetRepository.save(trajet);
    }

    public Reservation reserver(ReservationRequest request) {
        Optional<Trajet> optTrajet = trajetRepository.findById(request.getTrajetId());
        if (optTrajet.isEmpty()) {
            throw new RuntimeException("Trajet non trouvé");
        }
        
        Trajet trajet = optTrajet.get();
        if (trajet.getNombreSiegesTotal() < request.getNombreSieges()) {
            throw new RuntimeException("Pas assez de places disponibles");
        }
        
        trajet.setNombreSiegesTotal(trajet.getNombreSiegesTotal() - request.getNombreSieges());
        trajetRepository.save(trajet);
        
        Reservation reservation = new Reservation();
        reservation.setTrajetId(request.getTrajetId());
        reservation.setUtilisateurId(request.getUtilisateurId());
        reservation.setNombreSieges(request.getNombreSieges());
        reservation.setStatut("EN_ATTENTE");
        
        return reservationRepository.save(reservation);
    }
}
