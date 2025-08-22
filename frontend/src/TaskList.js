import React from 'react';
import PropTypes from 'prop-types';

function TaskList({ tasks = [] }) {
  return (
    <div className="task-list">
      {tasks.length === 0 && <div style={{ color: '#888' }}>No tasks yet</div>}
      {tasks.map((task, index) => (
        <div key={task.id ?? index} className="task-item">
          {task.title}
        </div>
      ))}
    </div>
  );
}

TaskList.propTypes = {
  tasks: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
      title: PropTypes.string.isRequired
    })
  )
};

export default TaskList;
