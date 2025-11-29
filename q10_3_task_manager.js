// Q3 - Task Manager with filters using jQuery AJAX + Query Params

const API_URL = 'http://localhost:3003/tasks';

function loadTasks(filter = '') {
  let url = API_URL;

  // Add query params based on filter
  if (filter === 'low') url += '?priority=low';
  else if (filter === 'medium') url += '?priority=medium';
  else if (filter === 'high') url += '?priority=high';
  else if (filter === 'completed') url += '?completed=true';

  // Use jQuery AJAX
  $.ajax({
    url: url,
    type: 'GET',
    dataType: 'json',
    success: function (tasks) {
      renderTasks(tasks);
    },
    error: function () {
      $('#taskList').html('<li>Error loading tasks</li>');
    }
  });
}

function renderTasks(tasks) {
  const $list = $('#taskList');
  $list.empty();

  if (tasks.length === 0) {
    $list.html('<li>No tasks found</li>');
    return;
  }

  tasks.forEach(task => {
    const priorityClass = task.priority;
    const isCompleted = task.completed ? 'completed' : '';
    const checkedAttr = task.completed ? 'checked' : '';

    const $item = $(`
      <li class="task-item ${isCompleted}">
        <input type="checkbox" class="task-checkbox" data-id="${task.id}" ${checkedAttr} />
        <span class="task-priority ${priorityClass}">${task.priority.toUpperCase()}</span>
        <span class="task-title">${task.title}</span>
      </li>
    `);

    $item.find('.task-checkbox').on('change', function () {
      toggleTaskComplete(task.id, this.checked);
    });

    $list.append($item);
  });
}

function toggleTaskComplete(taskId, completed) {
  $.ajax({
    url: `${API_URL}/${taskId}`,
    type: 'PATCH',
    contentType: 'application/json',
    data: JSON.stringify({ completed: completed }),
    success: function () {
      // Reload with current filter
      const currentFilter = $('#priorityFilter').val();
      loadTasks(currentFilter);
    },
    error: function () {
      alert('Failed to update task');
    }
  });
}

$(function () {
  // Initial load
  loadTasks();

  // Handle filter change
  $('#priorityFilter').on('change', function () {
    loadTasks($(this).val());
  });
});
