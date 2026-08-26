package com.rv.bank.dto;

import java.util.Date;

public class UserDataDto {
	
	private Long id;
	private String name;
	private String lastName;
	private Long mobileNo;
	private String designation;
	private Date joiningDate;
	
	public String getName() {
		return name;
	}
	public void setName(String name) {
		this.name = name;
	}
	public String getLastName() {
		return lastName;
	}
	public void setLastName(String lastName) {
		this.lastName = lastName;
	}
	public Long getMobileNo() {
		return mobileNo;
	}
	public void setMobileNo(Long mobileNo) {
		this.mobileNo = mobileNo;
	}
	public String getDesignation() {
		return designation;
	}
	public void setDesignation(String designation) {
		this.designation = designation;
	}
	public Long getId() {
		return id;
	}
	public void setId(Long id) {
		this.id = id;
	}
	public Date getJoiningDate() {
		return joiningDate;
	}
	public void setJoiningDate(Date joiningDate) {
		this.joiningDate = joiningDate;
	}
		
	
	
	public UserDataDto() {
		super();
		// TODO Auto-generated constructor stub
	}
	public UserDataDto(Long id, String name, String lastName, Long mobileNo, String designation, Date joiningDate) {
		super();
		this.id = id;
		this.name = name;
		this.lastName = lastName;
		this.mobileNo = mobileNo;
		this.designation = designation;
		this.joiningDate = joiningDate;
	}
	@Override
	public String toString() {
		return "UserDataDto [id=" + id + ", name=" + name + ", lastName=" + lastName + ", mobileNo=" + mobileNo
				+ ", designation=" + designation + ", joiningDate=" + joiningDate + "]";
	}
	
	


}
