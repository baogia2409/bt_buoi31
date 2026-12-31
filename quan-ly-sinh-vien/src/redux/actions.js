export const ADD = 'student/ADD';
export const DELETE = 'student/DELETE';
export const EDIT = 'student/EDIT';
export const UPDATE = 'student/UPDATE';
export const CANCEL = 'student/CANCEL';
export const SEARCH = 'student/SEARCH';

export const addStudent = (student) => ({ type: ADD, payload: student });
export const deleteStudent = (maSV) => ({ type: DELETE, payload: maSV });
export const editStudent = (student) => ({ type: EDIT, payload: student });
export const updateStudent = (student) => ({ type: UPDATE, payload: student });
export const cancelEdit = () => ({ type: CANCEL });
export const searchStudent = (keyword) => ({ type: SEARCH, payload: keyword });
