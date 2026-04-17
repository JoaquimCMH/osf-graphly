cube(`daily`, {
  sql_table: `opendata.daily`,
  data_source: `default`,

  description: `A daily stand-up meeting conducted within a sprint, recording its start and end times.`,

  joins: {
    sprint: {
      relationship: `many_to_one`,
      sql: `${CUBE}.sprint_id = ${sprint}.id`,
    },
    daily_user: {
      relationship: `one_to_many`,
      sql: `${CUBE}.id = ${daily_user}.daily_id`,
    },
    daily_data_task: {
      relationship: `one_to_many`,
      sql: `${CUBE}.id = ${daily_data_task}.daily_id`,
    },
  },

  dimensions: {
    id: {
      sql: `id`,
      type: `number`,
      primary_key: true,
      public: true,
      description: `Unique identifier for the daily stand-up meeting`,
    },
    creation_date: {
      sql: `creation_date`,
      type: `time`,
      description: `Date and time the daily meeting was recorded`,
    },
    begin_time: {
      sql: `begin_time`,
      type: `time`,
      description: `Time the daily stand-up started`,
    },
    end_time: {
      sql: `end_time`,
      type: `time`,
      description: `Time the daily stand-up ended`,
    },
  },

  measures: {
    count: {
      type: `count`,
      description: `Total number of daily stand-up meetings`,
    },
  },

  pre_aggregations: {
    dailies_per_month: {
      type: `rollup`,
      measures: [CUBE.count],
      time_dimension: CUBE.creation_date,
      granularity: `month`,
    },
  },
});
