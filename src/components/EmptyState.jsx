import React from 'react';
import { Button, Container, Typography } from '@material-ui/core';
import { useNavigate } from 'react-router-dom';

const EmptyState = () => {
  const navigate = useNavigate();
  return (
    <Container style={{ textAlign: 'center', padding: '40px' }}>
      <Typography variant="h5" gutterBottom>
        No habits yet
      </Typography>
      <Typography color="textSecondary" paragraph>
        Add your first habit to start tracking consistency and build streaks.
      </Typography>
      <Button
        variant="contained"
        color="primary"
        onClick={() => navigate('/addHabits')}
      >
        Add Habit
      </Button>
    </Container>
  );
};

export default EmptyState;
