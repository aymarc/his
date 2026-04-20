import React from 'react';
import PropTypes from 'prop-types';
import Board from 'react-trello';
import Tag from 'react-trello/dist/components/Card/Tag';
import DeleteButton from 'react-trello/dist/widgets/DeleteButton';
import HeaderBoard from './HeaderBoard';
import useStyles from './taskBoard-jss';

function formatExpiryDateTime(value) {
  if (!value) {
    return '';
  }

  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return value;
  }

  const formatter = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
  const parts = formatter.formatToParts(parsed);
  const month = parts.find((part) => part.type === 'month')?.value || '';
  const day = parts.find((part) => part.type === 'day')?.value || '';
  const hour = parts.find((part) => part.type === 'hour')?.value || '';
  const minute = parts.find((part) => part.type === 'minute')?.value || '';
  const dayPeriod = parts.find((part) => part.type === 'dayPeriod')?.value || '';

  return `${month}${day}, ${hour}:${minute}${dayPeriod}`;
}

function isExpired(value) {
  if (!value) {
    return false;
  }

  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return false;
  }

  return parsed.getTime() < Date.now();
}

function buildDisplayTags(tags, expiryDateTime) {
  const safeTags = Array.isArray(tags) ? tags : [];

  if (!isExpired(expiryDateTime) || safeTags.some((tag) => tag?.title === 'Expired')) {
    return safeTags;
  }

  return [
    {
      title: 'Expired',
      color: 'white',
      bgcolor: '#D32F2F',
    },
    ...safeTags,
  ];
}

function CustomCard({ title, expiryDateTime, description, tags, assignedEmployee, laneId, onDelete }) {
  const { classes } = useStyles();
  const formattedExpiryDateTime = formatExpiryDateTime(expiryDateTime);
  const displayTags = buildDisplayTags(tags, expiryDateTime);
  const canCloseTask = laneId === 'COMPLETED';

  return (
    <div className={classes.card}>
      <header className={classes.headerCard}>
        <div className={classes.title}>{title}</div>
        {canCloseTask ? (
          <DeleteButton onClick={(e) => { onDelete(); e.stopPropagation(); }} />
        ) : (
          <span className={classes.closeButtonDisabled} title="Only completed tasks can be closed">
            ×
          </span>
        )}
      </header>
      {formattedExpiryDateTime && <div className={classes.label}>Expire: {formattedExpiryDateTime}</div>}
      {displayTags.length > 0 && <div className={classes.tags}>{displayTags.map((tag, index) => <Tag key={`${title}-${index}`} {...tag} />)}</div>}
      <div className={classes.content}>
        {assignedEmployee && (
          <div className={classes.assignee}>
            <span className={classes.assigneeLabel}>Assigned to:</span> {assignedEmployee}
          </div>
        )}
        <div>{description}</div>
      </div>
    </div>
  );
}

CustomCard.propTypes = {
  tags: PropTypes.array,
  title: PropTypes.string.isRequired,
  expiryDateTime: PropTypes.string,
  description: PropTypes.string,
  assignedEmployee: PropTypes.string,
  laneId: PropTypes.string,
  onDelete: PropTypes.func.isRequired,
};

CustomCard.defaultProps = {
  tags: [],
  expiryDateTime: '',
  description: '',
  assignedEmployee: '',
  laneId: '',
};

function LaneHeaderRenderer(props) {
  return <HeaderBoard {...props} />;
}

LaneHeaderRenderer.propTypes = {
  id: PropTypes.string.isRequired,
  removeBoard: PropTypes.func.isRequired,
  title: PropTypes.string,
  label: PropTypes.string,
  color: PropTypes.string,
};

LaneHeaderRenderer.defaultProps = {
  title: '',
  label: '',
  color: '#FF5722',
};

function TaskBoardView({ data, dataLoaded, removeBoard }) {
  const { classes } = useStyles();

  const boardData = {
    ...data,
    lanes: data.lanes.map((lane) => ({
      ...lane,
      cards: lane.cards.map((card) => ({
        ...card,
        laneId: lane.id,
      })),
      removeBoard,
    })),
  };

  return (
    <div data-loaded={dataLoaded} className={classes.boardWrap}>
      <Board
        editable={false}
        data={boardData}
        draggable
        tagStyle={{ fontSize: '80%' }}
        components={{
          Card: CustomCard,
          LaneHeader: LaneHeaderRenderer,
        }}
      />
    </div>
  );
}

TaskBoardView.propTypes = {
  data: PropTypes.object.isRequired,
  removeBoard: PropTypes.func.isRequired,
  dataLoaded: PropTypes.bool.isRequired,
};

export default TaskBoardView;