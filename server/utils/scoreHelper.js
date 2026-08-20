const getTaskWeight = (task) => (task.important ? 2 : 1);

const calculateProductivity = (tasks = []) => {
  const totalPoints = tasks.reduce((sum, task) => sum + getTaskWeight(task), 0);
  const completedPoints = tasks
    .filter((task) => task.completed)
    .reduce((sum, task) => sum + getTaskWeight(task), 0);

  return {
    value: totalPoints === 0 ? 0 : Math.round((completedPoints / totalPoints) * 100),
    completedPoints,
    totalPoints,
    completedCount: tasks.filter((task) => task.completed).length,
    totalCount: tasks.length,
    importantCompleted: tasks.filter((task) => task.important && task.completed).length,
    importantTotal: tasks.filter((task) => task.important).length,
  };
};

module.exports = {
  calculateProductivity,
  getTaskWeight,
};
