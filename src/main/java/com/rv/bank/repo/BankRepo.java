package com.rv.bank.repo;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import com.rv.bank.entity.UserData;

public interface BankRepo extends JpaRepository<UserData, Long> {

	@Query("from UserData")
	public List<UserData> getAlldata();
}
