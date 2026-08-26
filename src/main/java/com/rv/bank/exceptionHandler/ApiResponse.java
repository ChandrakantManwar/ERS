package com.rv.bank.exceptionHandler;

public class ApiResponse {

	
	String message;
	String httpStatus;
	
	
	public String getMessage() {
		return message;
	}
	public void setMessage(String message) {
		this.message = message;
	}
	public String getHttpStatus() {
		return httpStatus;
	}
	public void setHttpStatus(String httpStatus) {
		this.httpStatus = httpStatus;
	}
	
	
	public ApiResponse(String message, String httpStatus) {
		super();
		this.message = message;
		this.httpStatus = httpStatus;
	}
	@Override
	public String toString() {
		return "ApiResponse [message=" + message + ", httpStatus=" + httpStatus + "]";
	}
	public ApiResponse() {
		super();
	}
	
	
}
