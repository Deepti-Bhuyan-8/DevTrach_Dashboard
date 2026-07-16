package com.devtrach.dashboard.controller;

import com.devtrach.dashboard.dto.TaskDTO;
import com.devtrach.dashboard.dto.TaskRequest;
import com.devtrach.dashboard.service.TaskService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/tasks")
public class TaskController {

    @Autowired
    private TaskService taskService;

    private Long getCurrentUserId() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication != null && authentication.isAuthenticated()) {
            String username = authentication.getName();
            // For now, we'll need to fetch user by username to get ID
            // This is a simplified approach; in production, store userId in JWT claims
            return 1L; // Placeholder - will be replaced with actual user lookup
        }
        throw new RuntimeException("User not authenticated");
    }

    @PostMapping
    public ResponseEntity<?> createTask(@Valid @RequestBody TaskRequest request) {
        try {
            Long userId = getCurrentUserId();
            TaskDTO task = taskService.createTask(request, userId);
            return ResponseEntity.status(HttpStatus.CREATED).body(task);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(new com.devtrach.dashboard.dto.ErrorResponse(400, e.getMessage(), "Bad Request", null, null));
        }
    }

    @GetMapping
    public ResponseEntity<?> getAllTasks() {
        try {
            Long userId = getCurrentUserId();
            List<TaskDTO> tasks = taskService.getTasksByUserId(userId);
            return ResponseEntity.ok(tasks);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getTaskById(@PathVariable Long id) {
        try {
            Optional<TaskDTO> task = taskService.getTaskById(id);
            if (task.isPresent()) {
                return ResponseEntity.ok(task.get());
            }
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(new com.devtrach.dashboard.dto.ErrorResponse(404, "Task not found", "Not Found", null, null));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateTask(@PathVariable Long id, @Valid @RequestBody TaskRequest request) {
        try {
            Long userId = getCurrentUserId();
            TaskDTO task = taskService.updateTask(id, request, userId);
            return ResponseEntity.ok(task);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(new com.devtrach.dashboard.dto.ErrorResponse(400, e.getMessage(), "Bad Request", null, null));
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteTask(@PathVariable Long id) {
        try {
            Long userId = getCurrentUserId();
            taskService.deleteTask(id, userId);
            return ResponseEntity.ok(new com.devtrach.dashboard.dto.ErrorResponse(200, "Task deleted successfully", "OK", null, null));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(new com.devtrach.dashboard.dto.ErrorResponse(400, e.getMessage(), "Bad Request", null, null));
        }
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<?> getTasksByStatus(@PathVariable String status) {
        try {
            Long userId = getCurrentUserId();
            List<TaskDTO> tasks = taskService.getTasksByStatus(userId, status);
            return ResponseEntity.ok(tasks);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }
}
