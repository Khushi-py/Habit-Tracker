import React from 'react';
import { Container } from '@material-ui/core';
import { useSelector } from 'react-redux';
import HabitComponent from '../components/HabitComponent';
import EmptyState from '../components/EmptyState';

const Habits = () => {
  const habits = useSelector((state) => state.habits);
  // console.log(habits);
  if (!habits || habits.length === 0) return <EmptyState />;

  return (
    <Container style={{ padding: '10px' }}>
      {habits.map((habit) => (
        <HabitComponent habit={habit} key={habit.id || habit.title} />
      ))}
    </Container>
  );
};

export default Habits;
