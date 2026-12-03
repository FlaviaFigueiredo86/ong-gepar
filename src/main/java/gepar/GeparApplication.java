package gepar;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.persistence.autoconfigure.EntityScan;

@SpringBootApplication
@EntityScan(basePackages = "gepar.model")
public class GeparApplication {

    public static void main(String[] args) {
        SpringApplication.run(GeparApplication.class, args);
    }
}