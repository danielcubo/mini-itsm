package cnj.itsm.sigetic.service;

import cnj.itsm.sigetic.model.Ticket;
import cnj.itsm.sigetic.repository.TicketRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class TicketService {

    private final TicketRepository ticketRepository;

    public TicketService(TicketRepository ticketRepository) {
        this.ticketRepository = ticketRepository;
    }

    public List<Ticket> buscarTodos() {
        return ticketRepository.findAll();
    }

    public Optional<Ticket> buscarPorId(Long id) {
        return ticketRepository.findById(id);
    }

    public Ticket salvar(Ticket ticket) {
        return ticketRepository.save(ticket);
    }

    public void deletar(Long id) {
        ticketRepository.deleteById(id);
    }
}
