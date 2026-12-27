import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface TodoItem {
  id: number;
  value: string;
  completed: boolean;
}

@Component({
  imports: [FormsModule],
  selector: 'app-todo',
  styleUrl: './todo.css',
  templateUrl: './todo.html',
})
export class Todo {
  readonly todos = signal<TodoItem[]>([]);
  addInputBar = '';

  private nextId = 1;

  readonly completedCount = computed(() => this.todos().filter((item) => item.completed).length);
  readonly remainingCount = computed(() => this.todos().length - this.completedCount());

  addTodo(): void {
    const value = this.addInputBar.trim();
    if (!value) {
      return;
    }

    this.todos.update((items) => [...items, { id: this.nextId++, value, completed: false }]);
    this.addInputBar = '';
  }

  removeTodo(id: number): void {
    this.todos.update((items) => items.filter((item) => item.id !== id));
  }

  toggleTodo(id: number): void {
    this.todos.update((items) =>
      items.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item)),
    );
  }

  clearCompleted(): void {
    this.todos.update((items) => items.filter((item) => !item.completed));
  }
}
