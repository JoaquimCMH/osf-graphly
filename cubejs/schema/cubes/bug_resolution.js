cube(`bug_resolution`, {
  sql_table: `opendata.bug_resolution`,
  data_source: `default`,

  description: `Lookup table for the allowed resolution values when a bug is closed or resolved.`,

  joins: {
    bug: {
      relationship: `one_to_many`,
      sql: `${CUBE}.id = ${bug}.bug_resolution_id`,
    },
  },

  dimensions: {
    id: {
      sql: `id`,
      type: `number`,
      primary_key: true,
      public: true,
      description: `Unique identifier for the bug resolution`,
    },
    title: {
      sql: `title`,
      type: `string`,
      description: `Resolution label: None, Duplicate, Fixed, Not Bug, Wontfix, Worksforme, or Aborted`,
    },
  },

  measures: {
    count: {
      type: `count`,
      description: `Total number of bug resolution options`,
    },
  },

  pre_aggregations: {},
});
