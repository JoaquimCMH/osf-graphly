cube(`activity`, {
  sql_table: `opendata.activity`,
  data_source: `default`,

  description: `A development or QA activity type linked to bugs (e.g. Unit Testing, Code Review, Backend Development).`,

  joins: {
    bug: {
      relationship: `one_to_many`,
      sql: `${CUBE}.id = ${bug}.activity_id`,
    },
  },

  dimensions: {
    id: {
      sql: `id`,
      type: `number`,
      primary_key: true,
      public: true,
      description: `Unique identifier for the activity`,
    },
    title: {
      sql: `title`,
      type: `string`,
      description: `Activity label such as Unit Testing, Integration Testing, Code Review, Frontend Development, etc.`,
    },
  },

  measures: {
    count: {
      type: `count`,
      description: `Total number of activities`,
    },
  },

  pre_aggregations: {},
});
