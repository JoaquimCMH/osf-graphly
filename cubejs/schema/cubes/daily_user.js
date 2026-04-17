cube(`daily_user`, {
  sql_table: `opendata.daily_user`,
  data_source: `default`,

  description: `Association between a daily stand-up meeting and a user participant.`,

  joins: {
    daily: {
      relationship: `many_to_one`,
      sql: `${CUBE}.daily_id = ${daily}.id`,
    },
    user: {
      relationship: `many_to_one`,
      sql: `${CUBE}.user_id = ${user}.id`,
    },
  },

  dimensions: {
    id: {
      sql: `id`,
      type: `number`,
      primary_key: true,
      public: true,
      description: `Unique identifier for the daily–user association`,
    },
  },

  measures: {
    count: {
      type: `count`,
      description: `Total number of daily participation records`,
    },
  },

  pre_aggregations: {},
});
