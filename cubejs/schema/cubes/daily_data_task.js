cube(`daily_data_task`, {
  sql_table: `opendata.daily_data_task`,
  data_source: `default`,

  // Note: in the full schema this table links through a daily_data aggregate;
  // in the open dataset it references daily directly for simplicity.
  description: `Task progress update shared during a daily stand-up: what was done, what will be done, and what blocked it.`,

  joins: {
    daily: {
      relationship: `many_to_one`,
      sql: `${CUBE}.daily_id = ${daily}.id`,
    },
  },

  dimensions: {
    id: {
      sql: `id`,
      type: `number`,
      primary_key: true,
      public: true,
      description: `Unique identifier for the daily task update`,
    },
    assigned_to: {
      sql: `assigned_to`,
      type: `string`,
      description: `Name of the team member responsible for this task update`,
    },
    story_name: {
      sql: `story_name`,
      type: `string`,
      description: `Name of the user story or issue this task update relates to`,
    },
    description: {
      sql: `description`,
      type: `string`,
      description: `Brief description of the task discussed in the stand-up`,
    },
    details: {
      sql: `details`,
      type: `string`,
      description: `Additional implementation details shared during the stand-up`,
    },
    begin_status: {
      sql: `begin_status`,
      type: `string`,
      description: `Task status at the start of the daily period`,
    },
    end_status: {
      sql: `end_status`,
      type: `string`,
      description: `Task status at the end of the daily period`,
    },
    start_date: {
      sql: `start_date`,
      type: `time`,
      description: `Date the task was started or last progressed`,
    },
  },

  measures: {
    count: {
      type: `count`,
      description: `Total number of daily task updates`,
    },
  },

  pre_aggregations: {},
});
