package gepar.repository;

import gepar.model.Adocao;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AdocaoRepository
        extends JpaRepository<Adocao, Integer> {
}