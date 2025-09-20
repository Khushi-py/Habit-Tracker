import { ADD_HABIT, UPDATE_HABIT_STATUS } from '../constants/actionTypes';
import { DELETE_HABIT } from '../constants/actionTypes';
import { UPDATE_HABIT } from '../constants/actionTypes';

export const addHabit = (habit) => {
  return {
    type: ADD_HABIT,
    payload: habit,
  };
};

export const updateStatus = (status, day, id) => {
  return {
    type: UPDATE_HABIT_STATUS,
    payload: status,
    day,
    id,
  };
};

export const deleteHabit = (id) => {
  return {
    type: DELETE_HABIT,
    id,
  };
};

export const updateHabit = (id, updates) => {
  return {
    type: UPDATE_HABIT,
    id,
    updates,
  };
};
