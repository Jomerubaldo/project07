import { useState } from 'react';
import Button from './components/Button';
import Input from './components/Input';
import List from './components/List';

type Todo = {
  id: number;
  text: string;
};

function App() {
  // not done useState
  const [todos, setTodos] = useState<Todo[]>([]);
  const [text, setText] = useState('');

  const addTodoButton = () => {
    if (!text.trim()) return;

    const newTodo: Todo = { id: Date.now(), text };
    setTodos([...todos, newTodo]);
    setText('');
  };

  return (
    <div className="text-center pt-16">
      <h1 className="pb-16">Todo App</h1>
      <div className="space-x-2">
        <Input value={text} onChange={(e: any) => setText(e.target.value)} />
        <Button onClick={addTodoButton} />
      </div>
      <List />
    </div>
  );
}

export default App;

// need to fix input and button components
