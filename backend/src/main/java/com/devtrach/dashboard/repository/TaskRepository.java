package com.devtrach.dashboard.repository;

import com.devtrach.dashboard.model.Task;
import com.devtrach.dashboard.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TaskRepository extends JpaRepository<Task, Long> {
    List<Task> findByOwner(User owner);
}

