cube(`task`, {
  sql_table: `opendata.task`,
  data_source: `default`,

  description: `A concrete unit of work derived from an issue, assigned to a developer during a sprint.`,

  joins: {
    issue: {
      relationship: `many_to_one`,
      sql: `${CUBE}.issue_id = ${issue}.id`,
    },
    task_impediments: {
      relationship: `one_to_many`,
      sql: `${CUBE}.id = ${task_impediments}.task_id`,
    },
  },

  dimensions: {
    id: {
      sql: `id`,
      type: `number`,
      primary_key: true,
      public: true,
      description: `Unique identifier for the task`,
    },
    title: {
      sql: `title`,
      type: `string`,
      description: `Short title describing the task`,
    },
    status: {
      sql: `status`,
      type: `string`,
      description: `Current task status: Open, In Progress, In Review, or Done`,
    },
    cardwall_status: {
      sql: `cardwall_status`,
      type: `string`,
      description: `Kanban column: Backlog, To Do, In Progress, In Review, or Done`,
    },
    details: {
      sql: `details`,
      type: `string`,
      description: `Additional implementation details for the task`,
    },
    start_date: {
      sql: `start_date`,
      type: `time`,
      description: `Date work on the task was started`,
    },
    due_date: {
      sql: `due_date`,
      type: `time`,
      description: `Target completion date for the task`,
    },
    created_on: {
      sql: `created_on`,
      type: `time`,
      description: `Timestamp when the task was created`,
    },
    updated_on: {
      sql: `updated_on`,
      type: `time`,
      description: `Timestamp of the last update to the task`,
    },
  },

  measures: {
    count: {
      type: `count`,
      description: `Total number of tasks`,
    },
  },

  pre_aggregations: {
    tasks_by_status: {
      type: `rollup`,
      dimensions: [CUBE.status],
      measures: [CUBE.count],
      time_dimension: CUBE.created_on,
      granularity: `month`,
    },
  },
});
