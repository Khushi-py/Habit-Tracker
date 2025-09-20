import { ADD_HABIT, UPDATE_HABIT_STATUS } from '../constants/actionTypes';
import { DELETE_HABIT } from '../constants/actionTypes';

export const addHabit = (habit) => {
  return {
    type: ADD_HABIT,
    payload: habit,
  };
};

export const updateStatus = (status, day, title) => {
  return {
    type: UPDATE_HABIT_STATUS,
    payload: status,
    day,
    title,
  };
};

export const deleteHabit = (id) => {
  return {
    type: DELETE_HABIT,
    id,
  };
};
