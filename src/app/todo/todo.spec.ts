import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Todo } from './todo';

describe('Todo', () => {
  let component: Todo;
  let fixture: ComponentFixture<Todo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Todo],
    }).compileComponents();

    fixture = TestBed.createComponent(Todo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('adds a trimmed, non-empty task and clears the input', () => {
    component.addInputBar = '  Buy milk  ';
    component.addTodo();

    expect(component.todos()).toEqual([{ id: 1, value: 'Buy milk', completed: false }]);
    expect(component.addInputBar).toBe('');
  });

  it('ignores blank input', () => {
    component.addInputBar = '   ';
    component.addTodo();

    expect(component.todos()).toEqual([]);
  });

  it('assigns unique ids after removing an item', () => {
    component.addInputBar = 'First';
    component.addTodo();
    component.addInputBar = 'Second';
    component.addTodo();

    component.removeTodo(2);
    component.addInputBar = 'Third';
    component.addTodo();

    expect(component.todos().map((item) => item.id)).toEqual([1, 3]);
  });

  it('toggles completion and updates counts', () => {
    component.addInputBar = 'Task';
    component.addTodo();
    component.toggleTodo(1);

    expect(component.completedCount()).toBe(1);
    expect(component.remainingCount()).toBe(0);
  });

  it('clears only completed tasks', () => {
    component.addInputBar = 'Done';
    component.addTodo();
    component.addInputBar = 'Pending';
    component.addTodo();
    component.toggleTodo(1);

    component.clearCompleted();

    expect(component.todos().map((item) => item.value)).toEqual(['Pending']);
  });
});
