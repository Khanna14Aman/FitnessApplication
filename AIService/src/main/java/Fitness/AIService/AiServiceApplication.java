package Fitness.AIService;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class AiServiceApplication {

	public static void main(String[] args) {
        System.out.println("ENV URL = " + System.getenv("GEMINI_URL"));
        System.out.println("ENV KEY = " + System.getenv("GEMINI_KEY"));
		SpringApplication.run(AiServiceApplication.class, args);
	}

}
