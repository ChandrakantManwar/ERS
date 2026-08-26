package com.rv.bank;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.util.List;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import com.rv.bank.dto.UserDataDto;
import com.rv.bank.entity.UserData;

import tools.jackson.core.JacksonException;
import tools.jackson.core.type.TypeReference;
import tools.jackson.databind.ObjectMapper;

@SpringBootTest
@AutoConfigureMockMvc
//@ActiveProfiles("test")
class BankingApplicationTests {

	@Autowired
	private MockMvc mockMvc;

	@Autowired
	private ObjectMapper objectMapper;


	@Test
	void getUserById() throws Exception {
				
		String contentAsString = mockMvc.perform(get("/bank/findById/452")).andReturn().getResponse().getContentAsString();
		UserData value = objectMapper.readValue(contentAsString, UserData.class);
		assertThat(452L).isEqualTo(value.getId());
		
	}

	@Test
	void getAllUsersTest() throws Exception {

		 String response = mockMvc.perform(get("/bank/getAllUsers")).andReturn().getResponse().getContentAsString();
		
		 List<UserData> value = objectMapper.readValue(response, new TypeReference<List<UserData>>(){});
		
	}

	@Test
	void saveUserTest() throws JacksonException, Exception 
	{
		UserDataDto dto = new UserDataDto();
//		
//		dto.setName("Ravi");
//		dto.setLastName("Manwar");
//		dto.setDesignation("Developer");
//		dto.setMobileNo(9876543210L);
		
		String writeValueAsString = objectMapper.writeValueAsString(dto);
	
		mockMvc.perform(post("/bank/saveUser")
				.contentType(MediaType.APPLICATION_JSON)
				.content(objectMapper.writeValueAsString(dto)))
				.andExpect(status().is2xxSuccessful())
				.andExpect(jsonPath("$.name").value("Ravi"))
				.andExpect(jsonPath("$.lastName").value("Manwar"))
				.andExpect(jsonPath("$.designation").value("Developer"))
				.andExpect(jsonPath("$.mobileNo").value("9876543210"));
	}
}
