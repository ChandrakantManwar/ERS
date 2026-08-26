package com.rv.bank.exceptionHandler;

import org.apache.tomcat.util.http.fileupload.FileUploadException;
import org.springframework.data.crossstore.ChangeSetPersister.NotFoundException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;



@RestControllerAdvice
public class GlobalExceptionHandler {

	
	@ExceptionHandler(NotFoundException.class)
	public ResponseEntity<ApiResponse>handelNotFoundException()
	{
		ApiResponse response = new ApiResponse("User not found in data base ","404 : ");
		return new ResponseEntity<ApiResponse>(response,HttpStatus.NOT_FOUND);
	}
	
	
	@ExceptionHandler(CustomExceptionClass.class)
	public ResponseEntity<ApiResponse> handleCustomeException()
	{
		ApiResponse response = new ApiResponse();
		return new ResponseEntity<ApiResponse>(response,HttpStatus.EXPECTATION_FAILED);
	}
	
	  @ExceptionHandler(FileUploadException.class)
	    public ResponseEntity<ApiResponse> handleImageException() 
		{
			ApiResponse response = new ApiResponse("file cant be upload due to some error", "500");
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
		}
	
}
