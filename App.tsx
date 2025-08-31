import React, { useState, useEffect } from 'react';
import { Todo } from './types';
import { supabase } from './supabaseClient';
import Header from './components/Header';
import TodoForm from './components/TodoForm';
import TodoItem from './components/TodoItem';

const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTodos = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('todos')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching todos:', error.message);
      } else if (data) {
        setTodos(data);
      }
      setLoading(false);
    };

    fetchTodos();
  }, []);

  const addTodo = async (text: string) => {
    const { data, error } = await supabase
      .from('todos')
      .insert([{ text }])
      .select()
      .single();

    if (error) {
      console.error('Error adding todo:', error.message);
    } else if (data) {
      setTodos(currentTodos => [data, ...currentTodos]);
    }
  };

  const toggleComplete = async (id: string) => {
    const todoToUpdate = todos.find(todo => todo.id === id);
    if (!todoToUpdate) return;

    const { data, error } = await supabase
      .from('todos')
      .update({ completed: !todoToUpdate.completed })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Error updating todo:', error.message);
    } else if (data) {
      setTodos(currentTodos =>
        currentTodos.map(todo => (todo.id === id ? data : todo))
      );
    }
  };

  const deleteTodo = async (id: string) => {
    const { error } = await supabase.from('todos').delete().eq('id', id);

    if (error) {
      console.error('Error deleting todo:', error.message);
    } else {
      setTodos(currentTodos => currentTodos.filter(todo => todo.id !== id));
    }
  };

  const editTodo = async (id: string, newText: string) => {
    const { data, error } = await supabase
      .from('todos')
      .update({ text: newText })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Error editing todo:', error.message);
    } else if (data) {
      setTodos(currentTodos =>
        currentTodos.map(todo => (todo.id === id ? data : todo))
      );
    }
  };
  
  const renderContent = () => {
    if (loading) {
      return (
         <div className="text-center text-slate-500 py-10 px-6 bg-slate-800/50 rounded-lg">
           <p className="text-lg animate-pulse">Loading tasks...</p>
         </div>
      );
    }
    
    if (todos.length > 0) {
      return todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggleComplete={toggleComplete}
          onDelete={deleteTodo}
          onEdit={editTodo}
        />
      ));
    }
    
    return (
       <div className="text-center text-slate-500 py-10 px-6 bg-slate-800/50 rounded-lg">
         <p className="text-lg">Your task list is empty.</p>
         <p className="text-sm mt-1">Add a task to get started!</p>
       </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-white font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-2xl mx-auto">
        <Header />
        <TodoForm onAddTodo={addTodo} />
        <div className="mt-8 space-y-4">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default App;