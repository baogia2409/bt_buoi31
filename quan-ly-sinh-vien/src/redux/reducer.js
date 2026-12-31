import { ADD, DELETE, EDIT, UPDATE, CANCEL, SEARCH } from './actions';

const initialState = {
  students: [
    { maSV: '1', hoTen: 'Nguyễn Văn A', soDT: '09381111111', email: 'nguyenvana@gmail.com' },
    { maSV: '2', hoTen: 'Nguyễn Văn B', soDT: '093822232232', email: 'nguyenvanb@gmail.com' },
  ],
  editing: null, // sinh viên đang được sửa
  keyword: '',
};

export function studentReducer(state = initialState, { type, payload }) {
  switch (type) {
    case ADD:
      return { ...state, students: [...state.students, payload] };
    case DELETE:
      return {
        ...state,
        students: state.students.filter((sv) => sv.maSV !== payload),
        editing: state.editing?.maSV === payload ? null : state.editing,
      };
    case EDIT:
      return { ...state, editing: payload };
    case UPDATE:
      return {
        ...state,
        students: state.students.map((sv) => (sv.maSV === payload.maSV ? payload : sv)),
        editing: null,
      };
    case CANCEL:
      return { ...state, editing: null };
    case SEARCH:
      return { ...state, keyword: payload };
    default:
      return state;
  }
}
