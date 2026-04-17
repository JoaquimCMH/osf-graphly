cube(`releases`, {
  sql_table: `opendata.releases`,
  data_source: `default`,

  description: `A planned software release belonging to a project, grouping one or more sprints.`,

  joins: {
    project: {
      relationship: `many_to_one`,
      sql: `${CUBE}.project_id = ${project}.id`,
    },
    sprint: {
      relationship: `one_to_many`,
      sql: `${CUBE}.id = ${sprint}.release_id`,
    },
  },

  dimensions: {
    id: {
      sql: `id`,
      type: `number`,
      primary_key: true,
      public: true,
      description: `Unique identifier for the release`,
    },
    name: {
      sql: `name`,
      type: `string`,
      description: `Name or version label of the release (e.g. v1.0 – Core Features)`,
    },
    status: {
      sql: `status`,
      type: `string`,
      description: `Current release status: Planning, In Progress, or Released`,
    },
    begin_date: {
      sql: `begin_date`,
      type: `time`,
      description: `Scheduled start date of the release`,
    },
    end_date: {
      sql: `end_date`,
      type: `time`,
      description: `Scheduled end date of the release`,
    },
    created_on: {
      sql: `created_on`,
      type: `time`,
      description: `Timestamp when the release was created`,
    },
    updated_on: {
      sql: `updated_on`,
      type: `time`,
      description: `Timestamp of the last update to the release`,
    },
  },

  measures: {
    count: {
      type: `count`,
      description: `Total number of releases`,
    },
  },

  pre_aggregations: {
    releases_by_status: {
      type: `rollup`,
      dimensions: [CUBE.status],
      measures: [CUBE.count],
    },
  },
});
