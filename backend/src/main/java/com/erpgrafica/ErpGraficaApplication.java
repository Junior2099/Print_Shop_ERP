package com.erpgrafica;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class ErpGraficaApplication {

    public static void main(String[] args) {
        SpringApplication.run(ErpGraficaApplication.class, args);
    }
}
