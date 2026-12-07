package gepar.model;

import jakarta.persistence.*;
import java.time.OffsetDateTime;

@Entity
@Table(name = "solicitacoes_adocao")
public class Adocao {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_solicitacao")
    public Integer id;

    @Column(name = "nome_interessado", nullable = false, length = 150)
    public String nome;

    @Column(name = "whatsapp", nullable = false, length = 20)
    public String telefone;

    @Column(name = "maior_18", nullable = false)
    public Boolean maiorIdade;

    @Column(name = "animal_procurado", nullable = false, length = 100)
    public String animalPreferido;

    @Column(name = "id_animal")
    public Long animalId;

    @Column(name = "condicoes_moradia", nullable = false, columnDefinition = "text")
    public String moradia;

    @Column(name = "situacao_imovel_familia", nullable = false, columnDefinition = "text")
    public String familia;

    @Column(name = "rotina_cuidados", nullable = false, columnDefinition = "text")
    public String rotina;

    @Column(name = "leu_guia", nullable = false)
    public Boolean leuGuia;

    @Column(name = "data_envio")
    public OffsetDateTime dataEnvio = OffsetDateTime.now();

    @Column(name = "status_analise", length = 30)
public String situacao = "Pendente";

@Column(name = "classificacao", length = 100)
public String classificacao;

@Column(name = "observacoes", columnDefinition = "text")
public String observacoes;
}