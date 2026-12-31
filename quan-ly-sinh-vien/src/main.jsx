import React from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import 'bootstrap/dist/css/bootstrap.min.css';
import { store } from './redux/store';
import StudentForm from './components/StudentForm';
import StudentTable from './components/StudentTable';

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <main className="container py-4">
      <StudentForm />
      <StudentTable />
    </main>
  </Provider>
);
