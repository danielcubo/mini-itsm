package cnj.itsm.sigetic.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "tb_tickets")
public class Ticket {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "id_ativo_antigo")
    private String idAtivoAntigo;

    @Column(name = "id_ativo_novo")
    private String idAtivoNovo;

    @Column(nullable = false)
    private String status; // PENDENTE, AGENDADO, CONCLUIDO

    @Column(name = "data_troca")
    private LocalDateTime dataTroca;

    @Column(name = "tecnico_responsavel")
    private String tecnicoResponsavel;

    @Column(columnDefinition = "TEXT")
    private String descricao;

    public Ticket() {}

    public Ticket(Long id, String idAtivoAntigo, String idAtivoNovo, String status, LocalDateTime dataTroca, String tecnicoResponsavel, String descricao) {
        this.id = id;
        this.idAtivoAntigo = idAtivoAntigo;
        this.idAtivoNovo = idAtivoNovo;
        this.status = status;
        this.dataTroca = dataTroca;
        this.tecnicoResponsavel = tecnicoResponsavel;
        this.descricao = descricao;
    }

    public Long   getId()                 { return id; }
    public String getIdAtivoAntigo()      { return idAtivoAntigo; }
    public String getIdAtivoNovo()        { return idAtivoNovo; }
    public String getStatus()             { return status; }
    public LocalDateTime getDataTroca()   { return dataTroca; }
    public String getTecnicoResponsavel() { return tecnicoResponsavel; }
    public String getDescricao()          { return descricao; }
    
    public void setId(Long id)                                   { this.id = id; }
    public void setIdAtivoAntigo(String idAtivoAntigo)           { this.idAtivoAntigo = idAtivoAntigo; }
    public void setIdAtivoNovo(String idAtivoNovo)               { this.idAtivoNovo = idAtivoNovo; }
    public void setStatus(String status)                         { this.status = status; }
    public void setDataTroca(LocalDateTime dataTroca)            { this.dataTroca = dataTroca; }
    public void setTecnicoResponsavel(String tecnicoResponsavel) { this.tecnicoResponsavel = tecnicoResponsavel; }
    public void setDescricao(String descricao)                   { this.descricao = descricao; }   
}
