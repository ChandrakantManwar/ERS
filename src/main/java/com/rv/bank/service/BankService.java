package com.rv.bank.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.data.crossstore.ChangeSetPersister.NotFoundException;
import org.springframework.stereotype.Service;

import com.rv.bank.dto.UserDataDto;
import com.rv.bank.entity.UserData;
import com.rv.bank.exceptionHandler.GlobalExceptionHandler;
import com.rv.bank.repo.BankRepo;

@Service
public class BankService {

	final BankRepo bRepo;

	BankService(BankRepo bRepo) {
		this.bRepo = bRepo;
	}

	public UserDataDto saveUserData(UserDataDto udata) {
		UserData data = new UserData();
		UserDataDto dtoData = new UserDataDto();

		data.setDesignation(udata.getDesignation());
		data.setId(udata.getId());
		data.setJoiningDate(udata.getJoiningDate());
		data.setName(udata.getName());
		data.setlName(udata.getLastName());
		data.setMobileNo(udata.getMobileNo());

		var save = bRepo.save(data);

		dtoData.setName(save.getName());
		dtoData.setLastName(save.getlName());
		dtoData.setDesignation(save.getDesignation());
		dtoData.setId(save.getId());
		dtoData.setMobileNo(save.getMobileNo());
		dtoData.setJoiningDate(save.getJoiningDate());

		return dtoData;
	}

	
//	@Cacheable(key="getAllData")
	public List<UserDataDto> getAlldata() throws NotFoundException 
	{

		var dtoDataList = new ArrayList<UserDataDto>();

		System.out.println("No of entities : "+bRepo.count());
		
		var dataList = bRepo.getAlldata();

//		if (dataList.isEmpty()) {
//			throw new NotFoundException();
//		}

		for (UserData d : dataList) {
			var dto = new UserDataDto();

			dto.setName(d.getName());
			dto.setLastName(d.getlName());
			dto.setDesignation(d.getDesignation());
			dto.setMobileNo(d.getMobileNo());
			dto.setId(d.getId());
			dto.setJoiningDate(d.getJoiningDate());

			dtoDataList.add(dto);
		}
		return dtoDataList;
	}
	
	
	public UserDataDto findById(long id) 
	{
		UserData userData = bRepo.findById(id).get();
		
		UserDataDto dto = new UserDataDto();
		dto.setDesignation(userData.getDesignation());
		dto.setId(userData.getId());
		dto.setJoiningDate(userData.getJoiningDate());
		dto.setLastName(userData.getlName());
		dto.setName(userData.getName());
		dto.setMobileNo(userData.getMobileNo());
		
		return dto;
	}

}
