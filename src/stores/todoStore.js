import { defineStore } from 'pinia'

export const useTodoStore = defineStore('todo', {
	//создаем хранилище, обзываем todo
	state: () => ({
		//функция, возвыращщает начальное состояние
		todos: [
			//массив обьектов задач
			{ id: 1, text: 'Купить хлеб', done: false, priority: 'medium' },
			{ id: 2, text: 'Написать код', done: true, priority: 'high' },
		],
	}),
	getters: {
		//вычисляемые свойства на основе состояния
		completedTodos() {
			//возвращаем только выполненные задачи
			return this.todos.filter(todo => todo.done)
		},
		activeTodos() {
			//возвращаем только выполненные задачи
			return this.todos.filter(todo => !todo.done)
		},
		sortedTodos() {
			const priorityOrder = { high: 3, medium: 2, low: 1 } // Веса приоритетов
			return [...this.todos].sort(
				(a, b) => priorityOrder[b.priority] - priorityOrder[a.priority]
			)
		},
	},
	actions: {
		// методы для изменения состояния
		addTodo(text, priority = 'medium') {
			// По умолчанию 'medium'
			this.todos.push({
				id: Date.now(),
				text,
				done: false,
				priority,
			})
		},
		toggleTodo(id) {
			//Находит задачу по ID
			const todo = this.todos.find(todo => todo.id === id)
			if (todo) todo.done = !todo.done
		},
		deleteTodo(id) {
			//Удаляем задачу
			this.todos = this.todos.filter(todo => todo.id !== id)
		},
	},
})
