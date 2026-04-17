cube(`bug_status`, {
  sql_table: `opendata.bug_status`,
  data_source: `default`,

  description: `Lookup table for the allowed status values of a bug in its workflow lifecycle.`,

  joins: {
    bug: {
      relationship: `one_to_many`,
      sql: `${CUBE}.id = ${bug}.bug_status_id`,
    },
  },

  dimensions: {
    id: {
      sql: `id`,
      type: `number`,
      primary_key: true,
      public: true,
      description: `Unique identifier for the bug status`,
    },
    title: {
      sql: `title`,
      type: `string`,
      description: `Status label: Open, Confirmed, Feedback, In Progress, Resolved, Tests, Reopen, Verified, or Closed`,
    },
  },

  measures: {
    count: {
      type: `count`,
      description: `Total number of bug status options`,
    },
  },

  pre_aggregations: {},
});
