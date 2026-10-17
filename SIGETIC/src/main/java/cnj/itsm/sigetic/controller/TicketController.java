package cnj.itsm.sigetic.controller;

import cnj.itsm.sigetic.model.Ticket;
import cnj.itsm.sigetic.service.TicketService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/sigetic")
@CrossOrigin(origins = "*") // Permite o frontend chamar a API
public class TicketController {

    private final TicketService ticketService;

    public TicketController(TicketService ticketService) {
        this.ticketService = ticketService;
    }

    @GetMapping("/tickets")
    public List<Ticket> listarTickets() {
        return ticketService.buscarTodos(); // O Spring converte automaticamente para JSON!
    }

    @GetMapping("/tickets/{id}")
    public ResponseEntity<Ticket> buscarPorId(@PathVariable Long id) {
        return ticketService.buscarPorId(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/tickets")
    public ResponseEntity<Ticket> criarTicket(@RequestBody Ticket ticket) {
        return ResponseEntity.ok(ticketService.salvar(ticket));
    }

    @DeleteMapping("/tickets/{id}")
    public ResponseEntity<Void> deletarTicket(@PathVariable Long id) {
        ticketService.deletar(id);
        return ResponseEntity.noContent().build();
    }
}
