package com.rv.bank.controller;

import java.io.File;
import java.io.IOException;
import java.util.Date;
import java.util.List;
import java.util.Optional;

import org.apache.tomcat.util.http.fileupload.FileUploadException;
import org.jspecify.annotations.Nullable;
import org.springframework.data.crossstore.ChangeSetPersister.NotFoundException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestClient;
import org.springframework.web.multipart.MultipartFile;

import com.rv.bank.dto.UserDataDto;
import com.rv.bank.entity.UserData;
import com.rv.bank.repo.BankRepo;
import com.rv.bank.service.BankService;

@RestController
@RequestMapping("/bank")
@CrossOrigin(origins = "*")
public class BankController {

	final BankService bservice;
	final BankRepo bankRepo;
	final RestClient restClient;

	BankController(BankService bservice ,BankRepo bankRepo,RestClient restClient) 
	{
		this.bservice = bservice;
		this.bankRepo = bankRepo;
		this.restClient=restClient;
	}

	@PostMapping("/saveUser")
	public ResponseEntity<UserDataDto> saveUserData(@RequestBody UserDataDto user) {
		user.setJoiningDate(new Date());
		var userData = bservice.saveUserData(user);
		return new ResponseEntity<UserDataDto>(userData, HttpStatus.CREATED);
	}

	@GetMapping("/getAllUsers")
	public ResponseEntity<List<UserDataDto>> getAllData() throws NotFoundException
	{	
		List<UserDataDto> alldata = bservice.getAlldata();
		return new ResponseEntity<List<UserDataDto>>(alldata, HttpStatus.ACCEPTED);
	}
	
	@DeleteMapping("delete")
	public String delete() 
	{
		bankRepo.deleteAll();
		return "Deleted all Data";
	}
	
	@GetMapping("/findById/{id}")
	public ResponseEntity<UserDataDto> getById(@PathVariable("id") long id)
	{
		UserDataDto dto = bservice.findById(id);	  
		return new ResponseEntity<UserDataDto>(dto,HttpStatus.FOUND);
	}
	
	@GetMapping("/getGoogle")
	public String get() 
	{
		@Nullable
		String body = restClient.get().uri("https://www.google.com").retrieve().body(String.class);
		System.out.println(body);
		return body;
	}
	
	

	@PostMapping("/upload")
	public String uploadImage(@RequestParam("file") MultipartFile file) throws FileUploadException 
	{
		try {
			String uploadDir = "c:/images/";//C:/images/
			File directory = new File(uploadDir);
			System.out.println("request onboard");
			if (!directory.exists()) {
				directory.mkdirs();
			}

			File destination = new File(uploadDir +file.getOriginalFilename());
			file.transferTo(destination);

			return "Image uploaded successfully";

		} catch (IOException e) 
		{
			throw new FileUploadException();
			
		}
	}

}
