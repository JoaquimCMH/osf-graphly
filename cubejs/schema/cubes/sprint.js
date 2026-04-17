cube(`sprint`, {
  sql_table: `opendata.sprint`,
  data_source: `default`,

  description: `A time-boxed iteration within a project release, used to track a subset of backlog items.`,

  joins: {
    project: {
      relationship: `many_to_one`,
      sql: `${CUBE}.project_id = ${project}.id`,
    },
    releases: {
      relationship: `many_to_one`,
      sql: `${CUBE}.release_id = ${releases}.id`,
    },
    issue: {
      relationship: `one_to_many`,
      sql: `${CUBE}.id = ${issue}.sprint_id`,
    },
    daily: {
      relationship: `one_to_many`,
      sql: `${CUBE}.id = ${daily}.sprint_id`,
    },
    bug: {
      relationship: `one_to_many`,
      sql: `${CUBE}.id = ${bug}.sprint_id`,
    },
  },

  dimensions: {
    id: {
      sql: `id`,
      type: `number`,
      primary_key: true,
      public: true,
      description: `Unique identifier for the sprint`,
    },
    name: {
      sql: `name`,
      type: `string`,
      description: `Descriptive name of the sprint (e.g. Sprint 1 – Setup & Authentication)`,
    },
    status: {
      sql: `status`,
      type: `string`,
      description: `Current sprint status: Planning, Active, or Completed`,
    },
    begin_date: {
      sql: `begin_date`,
      type: `time`,
      description: `Start date of the sprint`,
    },
    end_date: {
      sql: `end_date`,
      type: `time`,
      description: `End date of the sprint`,
    },
    created_on: {
      sql: `created_on`,
      type: `time`,
      description: `Timestamp when the sprint was created`,
    },
    updated_on: {
      sql: `updated_on`,
      type: `time`,
      description: `Timestamp of the last update to the sprint`,
    },
  },

  measures: {
    count: {
      type: `count`,
      description: `Total number of sprints`,
    },
  },

  pre_aggregations: {
    sprints_by_status: {
      type: `rollup`,
      dimensions: [CUBE.status],
      measures: [CUBE.count],
      time_dimension: CUBE.begin_date,
      granularity: `month`,
    },
  },
});
