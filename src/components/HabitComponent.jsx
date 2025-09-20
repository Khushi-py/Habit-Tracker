import React from 'react';
import {
  Container,
  Divider,
  makeStyles,
  Typography,
  IconButton,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
} from '@material-ui/core';
import { DeleteOutline, EditOutlined } from '@material-ui/icons';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
} from '@material-ui/core';
import { updateHabit } from '../actions/habitActions';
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
  const [deleteOpen, setDeleteOpen] = React.useState(false);
  const [editOpen, setEditOpen] = React.useState(false);
  const [editTitle, setEditTitle] = React.useState(habit.title);
  const [editDescription, setEditDescription] = React.useState(habit.description);
  const openDelete = () => setDeleteOpen(true);
  const closeDelete = () => setDeleteOpen(false);
  const openEdit = () => setEditOpen(true);
  const closeEdit = () => setEditOpen(false);
  const confirmDelete = () => {
    dispatch(deleteHabit(habit.id));
    closeDelete();
  };
  const saveEdit = () => {
    dispatch(updateHabit(habit.id, { title: editTitle, description: editDescription }));
    closeEdit();
  };
  return (
    <Paper style={{ padding: '12px', marginBottom: '12px' }} elevation={2}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Typography variant="subtitle1">
          {habit.title}: {habit.description}
        </Typography>
        <div>
          <IconButton aria-label="edit" onClick={openEdit}>
            <EditOutlined />
          </IconButton>
          <IconButton aria-label="delete" onClick={openDelete}>
            <DeleteOutline />
          </IconButton>
        </div>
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
      {/* Delete confirmation dialog */}
      <Dialog open={deleteOpen} onClose={closeDelete}>
        <DialogTitle>Delete habit</DialogTitle>
        <DialogContent>
          Are you sure you want to delete "{habit.title}"? This action cannot be undone.
        </DialogContent>
        <DialogActions>
          <Button onClick={closeDelete}>Cancel</Button>
          <Button onClick={confirmDelete} color="secondary">Delete</Button>
        </DialogActions>
      </Dialog>

      {/* Edit habit dialog */}
      <Dialog open={editOpen} onClose={closeEdit} fullWidth>
        <DialogTitle>Edit Habit</DialogTitle>
        <DialogContent>
          <TextField
            label="Title"
            fullWidth
            margin="dense"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
          />
          <TextField
            label="Description"
            fullWidth
            margin="dense"
            multiline
            rows={3}
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={closeEdit}>Cancel</Button>
          <Button onClick={saveEdit} color="primary">Save</Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
};

export default HabitComponent;
