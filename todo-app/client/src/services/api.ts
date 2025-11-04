const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export interface Todo {
  id: number;
  title: string;
  description: string;
  date: string;
  completed?: boolean;
}

// Get all todos
export const getTodos = async (): Promise<Todo[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/todos`);
    if (!response.ok) {
      throw new Error('Failed to fetch todos');
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching todos:', error);
    throw error;
  }
};

// Create a new todo
export const createTodo = async (todo: Omit<Todo, 'id'>): Promise<Todo> => {
  try {
    const response = await fetch(`${API_BASE_URL}/todos`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(todo),
    });
    if (!response.ok) {
      throw new Error('Failed to create todo');
    }
    return await response.json();
  } catch (error) {
    console.error('Error creating todo:', error);
    throw error;
  }
};

// Update a todo
export const updateTodo = async (id: number, todo: Partial<Todo>): Promise<Todo> => {
  try {
    const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(todo),
    });
    if (!response.ok) {
      throw new Error('Failed to update todo');
    }
    return await response.json();
  } catch (error) {
    console.error('Error updating todo:', error);
    throw error;
  }
};

// Delete a todo
export const deleteTodo = async (id: number): Promise<void> => {
  try {
    const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new Error('Failed to delete todo');
    }
  } catch (error) {
    console.error('Error deleting todo:', error);
    throw error;
  }
};

// Create a todo using AI (V2 endpoint)
export const createTodoWithAI = async (text: string, tier: string = 'go'): Promise<Todo> => {
  try {
    const response = await fetch(`${API_BASE_URL}/todos/v2`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ text, tier }),
    });
    if (!response.ok) {
      throw new Error('Failed to create todo with AI');
    }
    const data = await response.json();
    return data.todo;
  } catch (error) {
    console.error('Error creating todo with AI:', error);
    throw error;
  }
};

