cube(`task_impediments`, {
  sql_table: `opendata.task_impediments`,
  data_source: `default`,

  description: `Impediments (blockers) associated with a task that prevent its completion.`,

  joins: {
    task: {
      relationship: `many_to_one`,
      sql: `${CUBE}.task_id = ${task}.id`,
    },
  },

  dimensions: {
    id: {
      sql: `id`,
      type: `number`,
      primary_key: true,
      public: true,
      description: `Unique identifier for the impediment record`,
    },
    impediments: {
      sql: `impediments`,
      type: `string`,
      description: `Description of the impediment or blocker preventing task progress`,
    },
  },

  measures: {
    count: {
      type: `count`,
      description: `Total number of impediments`,
    },
  },

  pre_aggregations: {},
});
