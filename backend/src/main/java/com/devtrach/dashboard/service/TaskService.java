package com.devtrach.dashboard.service;

import com.devtrach.dashboard.model.Task;
import com.devtrach.dashboard.model.User;
import com.devtrach.dashboard.repository.TaskRepository;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;

@Service
public class TaskService {
    private final TaskRepository taskRepository;

    public TaskService(TaskRepository taskRepository) { this.taskRepository = taskRepository; }

    public Task create(Task t, User owner) {
        t.setOwner(owner);
        t.setCreatedAt(Instant.now());
        t.setUpdatedAt(Instant.now());
        return taskRepository.save(t);
    }

    public List<Task> findByOwner(User owner) { return taskRepository.findByOwner(owner); }

    public Task update(Long id, Task update, User owner) {
        return taskRepository.findById(id).map(existing -> {
            if (!existing.getOwner().getId().equals(owner.getId())) return null;
            existing.setTitle(update.getTitle());
            existing.setDescription(update.getDescription());
            existing.setStatus(update.getStatus());
            existing.setUpdatedAt(Instant.now());
            return taskRepository.save(existing);
        }).orElse(null);
    }

    public boolean delete(Long id, User owner) {
        return taskRepository.findById(id).map(existing -> {
            if (!existing.getOwner().getId().equals(owner.getId())) return false;
            taskRepository.delete(existing);
            return true;
        }).orElse(false);
    }
}

