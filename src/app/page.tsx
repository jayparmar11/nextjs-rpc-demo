'use client';
import { trpc } from '@/trpc/client';
import { useEffect, useState } from 'react';

export default function CombinedPage() {
  const [user, setUser] = useState<{ name: string } | null>(null);
  const [students, setStudents] = useState<{ id: number; name: string }[]>([]);
  const [inputName, setInputName] = useState('');

  // --- Auth Logic ---
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const loggedInUser = await trpc.auth.login.mutate({ username: inputName });
    setUser(loggedInUser);
    setInputName('');
    fetchStudents(); // Load data after login
  };

  // --- Student Logic ---
  const fetchStudents = async () => {
    const data = await trpc.student.getStudents.query();
    setStudents(data);
  };

  const addStudent = async () => {
    await trpc.student.addStudent.mutate({ name: "New Student " + (students.length + 1) });
    fetchStudents();
  };

  // 1. Conditional View: Login
  if (!user) {
    return (
      <div className="p-20 text-center">
        <h1 className="text-xl mb-4">Demo Login</h1>
        <form onSubmit={handleLogin} className="flex flex-col gap-2 max-w-xs mx-auto">
          <input 
            className="border p-2 text-black" 
            placeholder="Username"
            value={inputName}
            onChange={(e) => setInputName(e.target.value)}
          />
          <button className="bg-green-500 p-2 rounded">Sign In</button>
        </form>
      </div>
    );
  }

  // 2. Conditional View: Student CRUD
  return (
    <div className="p-8 min-h-screen flex flex-col  max-w-xl mx-auto ">
      <div className="flex justify-between items-center mb-8 bg-gray-100 p-4 rounded text-black">
        <span>Welcome, <b>{user.name}</b>!</span>
        <button onClick={() => setUser(null)} className="text-red-500 underline">Logout</button>
      </div>

      <h2 className="text-2xl font-bold mb-4">Student Management</h2>
      <button 
        onClick={addStudent}
        className="bg-blue-600 text-white px-4 py-2 rounded mb-4"
      >
        Quick Add Student
      </button>

      <ul className="border rounded">
        {students.map(s => (
          <li key={s.id} className="p-2 border-b last:border-0">{s.name}</li>
        ))}
      </ul>
    </div>
  );
}