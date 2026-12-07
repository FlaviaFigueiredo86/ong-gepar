package gepar.service;

import gepar.model.Adocao;
import gepar.repository.AdocaoRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;
import java.time.OffsetDateTime;
import java.util.Map;
import java.util.List;

@Service
public class AdocaoService {

    private final AdocaoRepository repository;

    public AdocaoService(AdocaoRepository repository) {
        this.repository = repository;
    }

    private String converter(String valor, Map<String, String> opcoes) {
        if (valor == null || !opcoes.containsKey(valor)) {
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST, "Resposta inválida."
            );
        }
        return opcoes.get(valor);
    }

    public Adocao salvar(Adocao adocao) {

        if (!Boolean.TRUE.equals(adocao.maiorIdade)) {
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "É necessário ter 18 anos ou mais."
            );
        }

        if (!Boolean.TRUE.equals(adocao.leuGuia)) {
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "É necessário ler o guia de adoção."
            );
        }

        if (adocao.nome == null || adocao.nome.isBlank()
                || adocao.nome.length() > 150
                || adocao.telefone == null
                || adocao.telefone.isBlank()
                || adocao.telefone.length() > 20) {
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Informe nome e telefone válidos."
            );
        }

        if ("especifico".equals(adocao.animalPreferido)) {
            if (adocao.animalId == null) {
                throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Selecione um animal."
                );
            }
        } else {
            adocao.animalId = null;
        }

        adocao.animalPreferido = converter(
            adocao.animalPreferido, Map.of(
                "cachorro", "Um cachorrinho",
                "gato", "Um gatinho",
                "especifico", "Já me apaixonei por um específico do site"
            )
        );

        adocao.moradia = converter(
            adocao.moradia, Map.of(
                "patio", "Casa com pátio fechado e portão seguro (sem rotas de fuga)",
                "telado", "Apartamento ou casa com janelas/sacadas teladas",
                "telar", "Ainda vou telar as janelas ou ajustar o portão antes de buscar",
                "rua", "Ele poderá dar voltinhas na rua livremente"
            )
        );

        adocao.familia = converter(
            adocao.familia, Map.of(
                "todos_concordam", "Sim! Imóvel próprio (ou alugado com autorização) e todos da casa querem muito",
                "confirmar", "Quase tudo certo, só falta confirmar com o proprietário ou alguém da família",
                "nao_sabe", "Ainda não sei se permitem animais aqui"
            )
        );

        adocao.rotina = converter(
            adocao.rotina, Map.of(
                "dentro", "Vai ficar dentro de casa com a família, com ração, vacinas e veterinário em dia",
                "externa", "Vai ficar em área externa coberta, com todo cuidado e visitas ao veterinário",
                "quintal", "Vai ficar solto no quintal ou preso para cuidar da casa"
            )
        );
        adocao.classificacao = classificarPerfil(adocao);
        adocao.observacoes = null;
        adocao.id = null;
        adocao.situacao = "Pendente";
        adocao.dataEnvio = OffsetDateTime.now();

               return repository.save(adocao);
    }

    private String classificarPerfil(Adocao adocao) {

        if ("Ele poderá dar voltinhas na rua livremente"
                .equals(adocao.moradia)
            || "Vai ficar solto no quintal ou preso para cuidar da casa"
                .equals(adocao.rotina)) {

            return "Perfil requer atenção";
        }

        if ("Ainda vou telar as janelas ou ajustar o portão antes de buscar"
                .equals(adocao.moradia)
            || "Quase tudo certo, só falta confirmar com o proprietário ou alguém da família"
                .equals(adocao.familia)
            || "Ainda não sei se permitem animais aqui"
                .equals(adocao.familia)
            || "Vai ficar em área externa coberta, com todo cuidado e visitas ao veterinário"
                .equals(adocao.rotina)) {

            return "Perfil requer orientação";
        }

        return "Perfil compatível";
    }

    public List<Adocao> listarTodas() {

        List<Adocao> fichas = repository.findAll();

        for (Adocao ficha : fichas) {
            if (ficha.classificacao == null) {
                ficha.classificacao = classificarPerfil(ficha);
                repository.save(ficha);
            }
        }

        return fichas;
    }

    public Adocao avaliar(
            Integer id,
            String situacao,
            String observacoes) {

        Adocao ficha = repository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Ficha não encontrada."
            ));

        if (situacao == null || !List.of(
                "Pendente",
                "Em análise",
                "Aprovada",
                "Não aprovada"
            ).contains(situacao)) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Situação inválida."
            );
        }

        ficha.situacao = situacao;
        ficha.observacoes = observacoes;

        return repository.save(ficha);
    }
}