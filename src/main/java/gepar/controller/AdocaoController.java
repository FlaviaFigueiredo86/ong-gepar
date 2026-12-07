package gepar.controller;

import gepar.model.Adocao;
import gepar.service.AdocaoService;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;
import java.util.Map;
import java.util.List;

@RestController
@RequestMapping("/api/adocoes")
@CrossOrigin(origins = "http://localhost:5173")
public class AdocaoController {

    private final AdocaoService service;

    public AdocaoController(AdocaoService service) {
        this.service = service;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, Object> criar(
            @RequestBody Adocao adocao) {

        Adocao salva = service.salvar(adocao);

        return Map.of(
            "id", salva.id,
            "mensagem", "Solicitação enviada com sucesso!"
        );
    }

    @GetMapping
    public List<Adocao> listar() {
        return service.listarTodas();
    }

    @PutMapping("/{id}")
    public Adocao avaliar(
            @PathVariable Integer id,
            @RequestBody Map<String, String> dados) {

        return service.avaliar(
            id,
            dados.get("situacao"),
            dados.get("observacoes")
        );
    }
}