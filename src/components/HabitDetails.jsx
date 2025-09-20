import React from 'react';
import { Typography, makeStyles, useTheme } from '@material-ui/core';
import { Done, Cancel, HourglassEmptyOutlined } from '@material-ui/icons';
import { DONE, NONE, NOT_DONE } from '../constants/habitStatus';
import { updateStatus } from '../actions/habitActions';
import { useDispatch } from 'react-redux';

const useStyles = makeStyles({
  container: {
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'center',
    padding: '10px',
  },
  statusBox: {
    height: '20px',
    width: '20px',
    margin: '20px',
    marginLeft: '10px',
    cursor: 'pointer',
  },
});

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const HabitDetails = ({ element, day, id }) => {
  const dispatch = useDispatch();
  const classes = useStyles();
  const onClickStatusChange = () => {
    // pass current status to action; reducer will compute next status
    dispatch(updateStatus(element.status, day, id));
  };
  const theme = useTheme();
  return (
    <div>
      <Typography>{WEEKDAYS[day - 1]}</Typography>
      <div
        className={classes.statusBox}
        onClick={() => onClickStatusChange()}
        style={{
          color:
            element.status === DONE
              ? theme.palette.success.main
              : element.status === NOT_DONE
              ? theme.palette.error.main
              : theme.palette.text.secondary,
        }}
      >
        {element.status === DONE ? <Done /> : null}
        {element.status === NOT_DONE ? <Cancel /> : null}
        {element.status === NONE ? <HourglassEmptyOutlined /> : null}
      </div>
    </div>
  );
};

export default HabitDetails;
