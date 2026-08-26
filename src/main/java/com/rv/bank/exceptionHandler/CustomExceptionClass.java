package com.rv.bank.exceptionHandler;

public class CustomExceptionClass extends RuntimeException{
	
	private static final long serialVersionUID = 1L;

	public CustomExceptionClass(String msg) 
	{
		super(msg);
	}

}
