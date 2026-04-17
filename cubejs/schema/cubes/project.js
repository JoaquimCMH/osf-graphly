cube(`project`, {
  sql_table: `opendata.project`,
  data_source: `default`,

  description: `A Research and Development Project tracked in the system.`,

  joins: {
    releases: {
      relationship: `one_to_many`,
      sql: `${CUBE}.id = ${releases}.project_id`,
    },
    sprint: {
      relationship: `one_to_many`,
      sql: `${CUBE}.id = ${sprint}.project_id`,
    },
    bug: {
      relationship: `one_to_many`,
      sql: `${CUBE}.id = ${bug}.project_id`,
    },
    issue: {
      relationship: `one_to_many`,
      sql: `${CUBE}.id = ${issue}.project_id`,
    },
  },

  dimensions: {
    id: {
      sql: `id`,
      type: `number`,
      primary_key: true,
      public: true,
      description: `Unique identifier for the project`,
    },
    name: {
      sql: `full_name`,
      type: `string`,
      description: `The full title name of the project`,
    },
    short_name: {
      sql: `short_name`,
      type: `string`,
      description: `Abbreviated project identifier used in URLs and references`,
    },
    description: {
      sql: `description`,
      type: `string`,
      description: `Detailed description of the project goals and scope`,
    },
    is_private: {
      sql: `is_private`,
      type: `string`,
      description: `Whether the project is private (1) or public (0)`,
    },
    begin_date: {
      sql: `begin_date`,
      type: `time`,
      description: `The scheduled start date of the project`,
    },
    finish_date: {
      sql: `finish_date`,
      type: `time`,
      description: `The scheduled end date of the project`,
    },
    created_on: {
      sql: `created_on`,
      type: `time`,
      description: `Timestamp when the project record was created`,
    },
    updated_on: {
      sql: `updated_on`,
      type: `time`,
      description: `Timestamp of the last update to the project record`,
    },
  },

  measures: {
    count: {
      type: `count`,
      description: `Total number of projects`,
    },
  },

  pre_aggregations: {
    projects_per_year: {
      type: `rollup`,
      dimensions: [CUBE.name, CUBE.short_name],
      measures: [CUBE.count],
      time_dimension: CUBE.begin_date,
      granularity: `year`,
    },
  },
});
