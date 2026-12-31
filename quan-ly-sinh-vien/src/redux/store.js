import { legacy_createStore as createStore } from 'redux';
import { studentReducer } from './reducer';

export const store = createStore(studentReducer);
