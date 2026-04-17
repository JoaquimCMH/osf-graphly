cube(`project_phase`, {
  sql_table: `opendata.project_phase`,
  data_source: `default`,

  description: `A lifecycle phase of a project: Planning, Development, Testing, Review, or Deployment.`,

  joins: {
    bug: {
      relationship: `one_to_many`,
      sql: `${CUBE}.id = ${bug}.project_phase_id`,
    },
  },

  dimensions: {
    id: {
      sql: `id`,
      type: `number`,
      primary_key: true,
      public: true,
      description: `Unique identifier for the project phase`,
    },
    title: {
      sql: `title`,
      type: `string`,
      description: `Phase label: Planning, Development, Testing, Review, or Deployment`,
    },
  },

  measures: {
    count: {
      type: `count`,
      description: `Total number of project phases`,
    },
  },

  pre_aggregations: {},
});
