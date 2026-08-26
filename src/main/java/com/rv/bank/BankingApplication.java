package com.rv.bank;

import java.util.Date;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
//@EnableCaching
@SpringBootApplication
public class BankingApplication {

	@RequestMapping("/")
	public String home() {
		return "Hello World";
	}

//	@Bean
//	public CacheManager cacheManager() {
//		return new ConcurrentMapCacheManager("getAllData");
//	}

	public static void main(String[] args) {
		System.out.println(new Date());
		SpringApplication.run(BankingApplication.class, args);
	}

}
