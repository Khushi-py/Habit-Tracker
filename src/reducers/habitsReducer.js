import {
  ADD_HABIT,
  UPDATE_HABIT_STATUS,
  DELETE_HABIT,
  UPDATE_HABIT,
} from '../constants/actionTypes';
import { DONE, NOT_DONE, NONE } from '../constants/habitStatus';

const STORAGE_KEY = 'habit_tracker_state_v1';

const defaultHabits = [
  {
    id: 'h1',
    title: 'Go to Gym',
    description: 'Workout for at least 30 minutes',
    consistency: [
      { day: 1, status: DONE },
      { day: 2, status: NOT_DONE },
      { day: 3, status: NONE },
      { day: 4, status: DONE },
      { day: 5, status: NONE },
      { day: 6, status: NOT_DONE },
      { day: 7, status: NOT_DONE },
    ],
  },
  {
    id: 'h2',
    title: 'Read a book',
    description: 'Try to finish at least one book',
    consistency: [
      { day: 1, status: NONE },
      { day: 2, status: NONE },
      { day: 3, status: NONE },
      { day: 4, status: DONE },
      { day: 5, status: DONE },
      { day: 6, status: NOT_DONE },
      { day: 7, status: DONE },
    ],
  },
];

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      // first run: persist default habits and return them
      saveToStorage(defaultHabits);
      return defaultHabits;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    // If stored array is empty or invalid, treat as first-run and seed defaults
    saveToStorage(defaultHabits);
    return defaultHabits;
  } catch (e) {
    return defaultHabits;
  }
}

function saveToStorage(habits) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
  } catch (e) {
    // ignore storage errors
  }
}

const initialState = {
  habits: loadFromStorage(),
};

const createEmptyWeek = () =>
  [1, 2, 3, 4, 5, 6, 7].map((d) => ({ day: d, status: NONE }));

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_HABIT: {
      const id = Date.now().toString();
      const newHabit = {
        id,
        title: action.payload.title,
        description: action.payload.description,
        consistency: action.payload.consistency || createEmptyWeek(),
      };
      const next = { habits: [...state.habits, newHabit] };
      saveToStorage(next.habits);
      return next;
    }

    case UPDATE_HABIT_STATUS: {
      const { id, day, payload } = action;
      const nextHabits = state.habits.map((h) => {
        if (h.id !== id) return h;
        const newConsistency = h.consistency.map((c) => {
          if (c.day !== day) return c;
          // cycle status: done -> not_done -> none -> done
          let nextStatus = DONE;
          if (payload === DONE) nextStatus = NOT_DONE;
          else if (payload === NOT_DONE) nextStatus = NONE;
          else if (payload === NONE) nextStatus = DONE;
          return { ...c, status: nextStatus };
        });
        return { ...h, consistency: newConsistency };
      });
      saveToStorage(nextHabits);
      return { habits: nextHabits };
    }

    case DELETE_HABIT: {
      const nextHabits = state.habits.filter((h) => h.id !== action.id);
      saveToStorage(nextHabits);
      return { habits: nextHabits };
    }

    case UPDATE_HABIT: {
      const { id, updates } = action;
      const nextHabits = state.habits.map((h) => {
        if (h.id !== id) return h;
        return { ...h, ...updates };
      });
      saveToStorage(nextHabits);
      return { habits: nextHabits };
    }

    default:
      return state;
  }
};

export default reducer;
