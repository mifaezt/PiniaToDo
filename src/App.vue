<script setup>
import { ref } from 'vue'
import { useTodoStore } from './stores/todoStore'

const todoStore = useTodoStore()
const newTodo = ref('')
const priority = ref('medium')
</script>

<template>
	<div class="todo-app">
		<h1 class="app-title">Мои задачи</h1>

		<div class="input-group">
			<input
				v-model="newTodo"
				@keyup.enter="todoStore.addTodo(newTodo, priority), (newTodo = '')"
				placeholder="Добавить новую задачу..."
				class="todo-input"
			/>
			<select v-model="priority" class="priority-select">
				<option value="low">Низкий</option>
				<option value="medium">Средний</option>
				<option value="high">Высокий</option>
			</select>
		</div>

		<ul class="todo-list">
			<li
				v-for="todo in todoStore.sortedTodos"
				:key="todo.id"
				class="todo-item"
				:class="{
					done: todo.done,
					'priority-low': todo.priority === 'low',
					'priority-medium': todo.priority === 'medium',
					'priority-high': todo.priority === 'high',
				}"
			>
				<div class="todo-content">
					<span class="todo-text">{{ todo.text }}</span>
					<span class="todo-priority"></span>
				</div>
				<div class="todo-actions">
					<button
						@click.stop="todoStore.toggleTodo(todo.id)"
						class="action-btn done-btn"
					>
						{{ todo.done ? '↩' : '✓' }}
					</button>
					<button
						@click.stop="todoStore.deleteTodo(todo.id)"
						class="action-btn delete-btn"
					>
						✕
					</button>
				</div>
			</li>
		</ul>

		<div class="stats">
			<span class="stat">Активные: {{ todoStore.activeTodos.length }}</span>
			<span class="stat">Выполнено: {{ todoStore.completedTodos.length }}</span>
		</div>
	</div>
</template>

<style>
:root {
	--primary: #4a6fa5;
	--primary-light: #6b8cbc;
	--danger: #e74c3c;
	--success: #2ecc71;
	--warning: #f39c12;
	--text: #2c3e50;
	--text-light: #7f8c8d;
	--bg: #87bcc4;
	--card-bg: #c7e8f1;
	--border: #e0e0e0;
	--radius: 8px;
	--shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
	--transition: all 0.2s ease;
}

* {
	box-sizing: border-box;
	margin: 0;
	padding: 0;
}

body {
	font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
	background-color: var(--bg);
	color: var(--text);
	line-height: 1.6;
	padding: 20px;
}

.todo-app {
	max-width: 600px;
	margin: 0 auto;
	background: var(--card-bg);
	border-radius: var(--radius);
	box-shadow: var(--shadow);
	padding: 25px;
}

.app-title {
	text-align: center;
	margin-bottom: 20px;
	color: var(--primary);
	font-weight: 600;
}

.input-group {
	display: flex;
	gap: 10px;
	margin-bottom: 20px;
}

.todo-input {
	flex: 1;
	padding: 12px 15px;
	border: 1px solid var(--border);
	border-radius: var(--radius);
	font-size: 16px;
	transition: var(--transition);
}

.todo-input:focus {
	outline: none;
	border-color: var(--primary);
	box-shadow: 0 0 0 2px rgba(74, 111, 165, 0.2);
}

.priority-select {
	padding: 12px 15px;
	border: 1px solid var(--border);
	border-radius: var(--radius);
	background-color: white;
	cursor: pointer;
	transition: var(--transition);
}

.priority-select:focus {
	outline: none;
	border-color: var(--primary);
}

.todo-list {
	list-style: none;
	margin-bottom: 20px;
}

.todo-item {
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding: 15px;
	background: white;
	border-radius: var(--radius);
	margin-bottom: 10px;
	transition: var(--transition);
	border-left: 4px solid;
}

.todo-item:hover {
	transform: translateY(-2px);
	box-shadow: var(--shadow);
}

.todo-content {
	display: flex;
	align-items: center;
	gap: 8px;
}

.todo-text {
	flex: 1;
}

.todo-priority {
	font-size: 0.8em;
	opacity: 0.8;
}

.done .todo-text {
	text-decoration: line-through;
	color: var(--text-light);
}

.priority-low {
	border-left-color: var(--success);
}

.priority-medium {
	border-left-color: var(--warning);
}

.priority-high {
	border-left-color: var(--danger);
}

.todo-actions {
	display: flex;
	gap: 8px;
}

.action-btn {
	width: 32px;
	height: 32px;
	border: none;
	border-radius: 50%;
	cursor: pointer;
	display: flex;
	align-items: center;
	justify-content: center;
	transition: var(--transition);
}

.done-btn {
	background-color: var(--success);
	color: white;
}

.delete-btn {
	background-color: var(--danger);
	color: white;
}

.action-btn:hover {
	opacity: 0.9;
	transform: scale(1.1);
}

.stats {
	display: flex;
	justify-content: space-between;
	margin-top: 20px;
	padding-top: 15px;
	border-top: 1px solid var(--border);
	color: var(--text-light);
	font-size: 0.9em;
}

.stat {
	padding: 5px 10px;
	border-radius: var(--radius);
}

@media (max-width: 480px) {
	.todo-app {
		padding: 15px;
	}

	.input-group {
		flex-direction: column;
	}
}
</style>
