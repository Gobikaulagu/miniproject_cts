const form = document.getElementById('taskForm');
const categorySelect = document.getElementById('category');
const customCategoryInput = document.getElementById('customCategory');
const taskList = document.getElementById('taskList');

// Show custom category input if "Others" is selected
categorySelect.addEventListener('change', function() {
  if (this.value === "Others") {
    customCategoryInput.style.display = "inline-block";
    customCategoryInput.required = true;
  } else {
    customCategoryInput.style.display = "none";
    customCategoryInput.required = false;
  }
});

form.addEventListener('submit', function(e) {
  e.preventDefault();

  // Get values
  const name = document.getElementById('taskName').value;
  let category = categorySelect.value;
  if (category === "Others") {
    category = customCategoryInput.value || "Others";
  }
  const priority = document.getElementById('priority').value;
  const dueDate = document.getElementById('dueDate').value;

  // Create task element
  const task = document.createElement('div');
  task.classList.add('task');
  task.innerHTML = `
    <strong>${name}</strong><br>
    Category: ${category}<br>
    Priority: <span class="priority-${priority}"></span><br>
    Due Date: ${dueDate}
  `;

  // Add to list
  taskList.appendChild(task);

  // Reset form
  form.reset();
  customCategoryInput.style.display = "none";
});
