
package gepar.controller;

import gepar.exception.AnimalNotFoundException;
import gepar.model.Animal;
import gepar.service.AnimalService;

import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.CrossOrigin;

import java.util.List;

@RestController
@RequestMapping("/api/animais")
@CrossOrigin(origins = "http://localhost:5173")
public class AnimalController {

    private final AnimalService animalService;

    public AnimalController(AnimalService animalService) {
        this.animalService = animalService;
    }

    @GetMapping
    public List<Animal> listarTodos() {
        return animalService.listarTodos();
    }

    @PostMapping
    public Animal salvar(@RequestBody Animal animal) {
        return animalService.salvar(animal);
    }

    @GetMapping("/{id}")
    public Animal buscarPorId(@PathVariable Long id) {
        return animalService.buscarPorId(id)
                .orElseThrow(() -> new AnimalNotFoundException());
    }

    @PutMapping("/{id}")
    public Animal atualizar(
            @PathVariable Long id,
            @RequestBody Animal animalAtualizado) {

        Animal animal = animalService.buscarPorId(id)
                .orElseThrow(() -> new AnimalNotFoundException());

        animal.setNome(animalAtualizado.getNome());
        animal.setEspecie(animalAtualizado.getEspecie());
        animal.setIdade(animalAtualizado.getIdade());
        animal.setCastracao(animalAtualizado.getCastracao());
        animal.setSexo(animalAtualizado.getSexo());
        animal.setPelagem(animalAtualizado.getPelagem());
        animal.setPorte(animalAtualizado.getPorte());
        animal.setDescricao(animalAtualizado.getDescricao());
        animal.setFoto(animalAtualizado.getFoto());
        animal.setSituacao(animalAtualizado.getSituacao());

        return animalService.salvar(animal);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void excluir(@PathVariable Long id) {
        animalService.excluir(id);
    }
}
