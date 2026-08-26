package com.rv.bank.configuration;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestTemplate;

@Configuration
public class Config {

	@Bean
	public RestClient getRestClient() {
		return RestClient.create();
	}
	
	@Bean
	public RestTemplate restTemplate() 
	{
		return new RestTemplate();
	}

}
