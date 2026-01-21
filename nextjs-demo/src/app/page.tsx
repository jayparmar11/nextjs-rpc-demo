'use client';

import { useState } from 'react';
import { useTRPC } from '@/trpc/client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

export default function CombinedPage() {
  const trpc = useTRPC();
  const queryClient = useQueryClient();
  
  const [user, setUser] = useState<{ name: string } | null>(null);
  const [inputName, setInputName] = useState('');

  const studentsQuery = useQuery(
    trpc.student.getStudents.queryOptions()
  );

  const loginMutation = useMutation(
    trpc.auth.login.mutationOptions({
      onSuccess: (loggedInUser) => {
        setUser(loggedInUser);
        setInputName('');
      },
    })
  );

  const addStudentMutation = useMutation(
    trpc.student.addStudent.mutationOptions({
      onSuccess: () => {
        queryClient.invalidateQueries(trpc.student.getStudents.queryFilter());
      },
    })
  );

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    loginMutation.mutate({ username: inputName });
  };

  const addStudent = () => {
    addStudentMutation.mutate({ 
      name: "New Student " + ((studentsQuery.data?.length ?? 0) + 1) 
    });
  };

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
          <button 
            disabled={loginMutation.isPending}
            className="bg-blue-400 p-2 rounded disabled:bg-gray-400"
          >
            {loginMutation.isPending ? 'Signing In...' : 'Sign In'}
          </button>
        </form>
      </div>
    );
  }

  // 2. Conditional View: Student CRUD
  return (
    <div className="p-8 min-h-screen flex flex-col max-w-xl mx-auto ">
      <div className="flex justify-between items-center mb-8 bg-gray-100 p-4 rounded text-black">
        <span>Welcome, <b>{user.name}</b>!</span>
        <button onClick={() => setUser(null)} className="text-red-500 underline">Logout</button>
      </div>

      <h2 className="text-2xl font-bold mb-4">Student Management</h2>
      
      <button
        onClick={addStudent}
        disabled={addStudentMutation.isPending}
        className="bg-blue-400 text-white px-4 py-2 rounded mb-4 disabled:bg-blue-100"
      >
        {addStudentMutation.isPending ? 'Adding...' : 'Quick Add Student'}
      </button>

      {studentsQuery.isLoading ? (
        <p>Loading students...</p>
      ) : (
        <ul className="border rounded">
          {studentsQuery.data?.map(s => (
            <li key={s.id} className="p-2 border-b last:border-0">{s.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
}