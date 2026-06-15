package com.devtrach.dashboard.controller;

import com.devtrach.dashboard.model.Task;
import com.devtrach.dashboard.model.User;
import com.devtrach.dashboard.repository.UserRepository;
import com.devtrach.dashboard.service.TaskService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tasks")
public class TaskController {
    private final TaskService taskService;
    private final UserRepository userRepository;

    public TaskController(TaskService taskService, UserRepository userRepository) {
        this.taskService = taskService;
        this.userRepository = userRepository;
    }

    // Helper: get current user entity
    private User currentUser(Authentication auth) {
        return userRepository.findByUsername(auth.getName()).orElse(null);
    }

    @GetMapping
    public ResponseEntity<?> list(Authentication auth) {
        User u = currentUser(auth);
        if (u == null) return ResponseEntity.status(401).build();
        List<Task> tasks = taskService.findByOwner(u);
        return ResponseEntity.ok(tasks);
    }

    @PostMapping
    public ResponseEntity<?> create(Authentication auth, @RequestBody Task t) {
        User u = currentUser(auth);
        if (u == null) return ResponseEntity.status(401).build();
        Task created = taskService.create(t, u);
        return ResponseEntity.ok(created);
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> update(Authentication auth, @PathVariable Long id, @RequestBody Task t) {
        User u = currentUser(auth);
        if (u == null) return ResponseEntity.status(401).build();
        Task updated = taskService.update(id, t, u);
        if (updated == null) return ResponseEntity.status(404).build();
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(Authentication auth, @PathVariable Long id) {
        User u = currentUser(auth);
        if (u == null) return ResponseEntity.status(401).build();
        boolean ok = taskService.delete(id, u);
        if (!ok) return ResponseEntity.status(404).build();
        return ResponseEntity.noContent().build();
    }
}

