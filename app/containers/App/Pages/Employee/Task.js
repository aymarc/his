import React, { useEffect, useState } from 'react';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Snackbar from '@mui/material/Snackbar';
import BlankPage from '../BlankPage';
import TaskFormDialog from '../../shared/components/TaskBoard/TaskFormDialog';
import TaskBoardView from '../../shared/components/TaskBoard/TaskBoardView';
import taskBoardData from '../../shared/components/TaskBoard/taskBoardData';
import request from '../../../../utils/request';

const initialTaskValues = {
  title: '',
  expiryDateTime: '',
  description: '',
  tags: [],
  employeeId: '',
};

const fallbackEmployeeOptions = [
  { label: 'Dr. Miriam Njoroge', value: 'fallback-miriam' },
  { label: 'Samuel Otieno', value: 'fallback-samuel' },
  { label: 'Lydia Achieng', value: 'fallback-lydia' },
  { label: 'Daniel Mwangi', value: 'fallback-daniel' },
];

const tagColorMap = {
  Urgent: '#F44336',
  'Medium Priority': '#FF9800',
  'High Priority': '#8E24AA',
  Clinical: '#0288D1',
  'Non Clinical': '#388E3C',
};

function buildTaskTags(tags) {
  return tags.map((tag) => ({
    title: tag,
    color: 'white',
    bgcolor: tagColorMap[tag] || '#607D8B',
  }));
}

function buildTaskCard(values, assignedEmployee) {
  return {
    id: values.title.toUpperCase().replaceAll(/[^A-Z0-9]+/g, '_') || `TASK_${Date.now()}`,
    title: values.title,
    expiryDateTime: values.expiryDateTime,
    description: values.description,
    assignedEmployee: assignedEmployee?.label || '',
    tags: buildTaskTags(values.tags),
  };
}

function Task() {
  const [boardData, setBoardData] = useState(taskBoardData);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [employeeOptions, setEmployeeOptions] = useState(fallbackEmployeeOptions);

  useEffect(() => {
    let isActive = true;

    async function loadEmployeeOptions() {
      try {
        const response = await request('/api/employees?Page=1&PageSize=100');

        if (!isActive) {
          return;
        }

        const options = (response?.employees || []).map((employee) => ({
          label: `${employee.firstName} ${employee.lastName}`.trim(),
          value: employee.id,
        })).filter((employee) => employee.label);

        if (options.length > 0) {
          setEmployeeOptions(options);
        }
      } catch {
        if (isActive) {
          setEmployeeOptions(fallbackEmployeeOptions);
        }
      }
    }

    void loadEmployeeOptions();

    return () => {
      isActive = false;
    };
  }, []);

  const handleAddTask = (values) => {
    const assignedEmployee = employeeOptions.find((employee) => employee.value === values.employeeId);
    const nextTaskCard = buildTaskCard(values, assignedEmployee);

    setBoardData((current) => ({
      ...current,
      lanes: current.lanes.map((lane) => {
        if (lane.id !== 'PLANNED') {
          return lane;
        }

        return {
          ...lane,
          cards: lane.cards.concat(nextTaskCard),
        };
      }),
    }));
    setDialogOpen(false);
    setMessage('Task added.');
  };

  const handleRemoveBoard = (boardId) => {
    setBoardData((current) => ({
      ...current,
      lanes: current.lanes.filter((lane) => lane.id !== boardId),
    }));
    setMessage('Board removed.');
  };

  const headerActionsContent = (
    <Button variant="contained" color="primary" onClick={() => setDialogOpen(true)}>
      Add New Task
    </Button>
  );

  return (
    <BlankPage
      title="Task"
      entity="task"
      showNewButton={false}
      showDepartmentFilter={false}
      showSearchBox={false}
      headerActionsContent={headerActionsContent}
    >
      <div id="task_wrap">
        <TaskBoardView dataLoaded data={boardData} removeBoard={handleRemoveBoard} />
      </div>
      <TaskFormDialog
        open={dialogOpen}
        initialValues={initialTaskValues}
        employeeOptions={employeeOptions}
        onClose={() => setDialogOpen(false)}
        onSubmit={handleAddTask}
      />
      <Snackbar open={Boolean(message)} autoHideDuration={3000} onClose={() => setMessage('')}>
        <Alert severity="success" onClose={() => setMessage('')} variant="filled">{message}</Alert>
      </Snackbar>
    </BlankPage>
  );
}

export default Task;