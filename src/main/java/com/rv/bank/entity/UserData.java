package com.rv.bank.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;

import java.util.Date;


import org.springframework.format.annotation.DateTimeFormat;

import jakarta.persistence.*;

@Entity
@Table(name="user")
public class UserData 
{
	@Id
	@GeneratedValue(strategy = GenerationType.AUTO)
	private Long id;
	private String name;
	private String lName;
	private Long mobileNo;
	private String designation;
	
	@Temporal(TemporalType.TIMESTAMP)
	private Date joiningDate;
	
	
	public Long getId() {
		return id;
	}
	public void setId(Long id) {
		this.id = id;
	}
	public String getName() {
		return name;
	}
	public void setName(String name) {
		this.name = name;
	}
	public String getlName() {
		return lName;
	}
	public void setlName(String lName) {
		this.lName = lName;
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
	public Date getJoiningDate() {
		return joiningDate;
	}
	public void setJoiningDate(Date joiningDate) {
		this.joiningDate = joiningDate;
	}
	
	
	public UserData(Long id, String name, String lName, Long mobileNo, String designation, Date joiningDate) {
		super();
		this.id = id;
		this.name = name;
		this.lName = lName;
		this.mobileNo = mobileNo;
		this.designation = designation;
		this.joiningDate = joiningDate;
	}
	public UserData() {
		super();
		// TODO Auto-generated constructor stub
	}
	@Override
	public String toString() {
		return "UserData [id=" + id + ", name=" + name + ", lName=" + lName + ", mobileNo=" + mobileNo
				+ ", designation=" + designation + ", joiningDate=" + joiningDate + "]";
	}
	
	

}
