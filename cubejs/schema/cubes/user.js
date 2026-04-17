cube(`user`, {
  sql_table: `opendata.user`,
  data_source: `default`,

  description: `A system user who participates in projects, stand-ups, and reviews.`,

  joins: {
    daily_user: {
      relationship: `one_to_many`,
      sql: `${CUBE}.id = ${daily_user}.user_id`,
    },
  },

  dimensions: {
    id: {
      sql: `id`,
      type: `number`,
      primary_key: true,
      public: true,
      description: `Unique identifier for the user`,
    },
    name: {
      sql: `name`,
      type: `string`,
      description: `Full display name of the user`,
    },
    username: {
      sql: `username`,
      type: `string`,
      description: `Login username (unique)`,
    },
    email: {
      sql: `email`,
      type: `string`,
      description: `Email address of the user`,
    },
    phone: {
      sql: `phone`,
      type: `string`,
      description: `Contact phone number`,
    },
    bio: {
      sql: `bio`,
      type: `string`,
      description: `Short biography or role description`,
    },
    system_role: {
      sql: `system_role`,
      type: `string`,
      description: `Role in the system: DEVELOPER, TESTER, DESIGNER, or MANAGER`,
    },
    created_on: {
      sql: `created_on`,
      type: `time`,
      description: `Timestamp when the user account was created`,
    },
    updated_on: {
      sql: `updated_on`,
      type: `time`,
      description: `Timestamp of the last update to the user account`,
    },
  },

  measures: {
    count: {
      type: `count`,
      description: `Total number of users`,
    },
  },

  pre_aggregations: {
    users_by_role: {
      type: `rollup`,
      dimensions: [CUBE.system_role],
      measures: [CUBE.count],
    },
  },
});
