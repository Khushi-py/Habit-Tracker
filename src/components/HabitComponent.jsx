import React from 'react';
import {
  Container,
  Divider,
  makeStyles,
  Typography,
  IconButton,
  Paper,
} from '@material-ui/core';
import { DeleteOutline } from '@material-ui/icons';
import { useDispatch } from 'react-redux';
import { deleteHabit } from '../actions/habitActions';

import HabitDetails from './HabitDetails';

const useStyles = makeStyles({
  container: {
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'center',
    padding: '10px',
  },
});

const HabitComponent = ({ habit }) => {
  const classes = useStyles();
  const dispatch = useDispatch();
  const handleDelete = () => {
    dispatch(deleteHabit(habit.id));
  };
  return (
    <Paper style={{ padding: '12px', marginBottom: '12px' }} elevation={2}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Typography variant="subtitle1">
          {habit.title}: {habit.description}
        </Typography>
        <IconButton aria-label="delete" onClick={handleDelete}>
          <DeleteOutline />
        </IconButton>
      </div>
      <Container className={classes.container}>
        {habit.consistency.map((element) => {
          return (
            <HabitDetails
              element={element}
              key={element.day}
              day={element.day}
              id={habit.id}
            />
          );
        })}
      </Container>
      <Divider />
    </Paper>
  );
};

export default HabitComponent;
