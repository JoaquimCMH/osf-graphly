cube(`issue`, {
  sql_table: `opendata.issue`,
  data_source: `default`,

  description: `A backlog item (User Story, Feature, or Task) associated with a project, release, and sprint.`,

  joins: {
    project: {
      relationship: `many_to_one`,
      sql: `${CUBE}.project_id = ${project}.id`,
    },
    releases: {
      relationship: `many_to_one`,
      sql: `${CUBE}.release_id = ${releases}.id`,
    },
    sprint: {
      relationship: `many_to_one`,
      sql: `${CUBE}.sprint_id = ${sprint}.id`,
    },
    task: {
      relationship: `one_to_many`,
      sql: `${CUBE}.id = ${task}.issue_id`,
    },
  },

  dimensions: {
    id: {
      sql: `id`,
      type: `number`,
      primary_key: true,
      public: true,
      description: `Unique identifier for the issue`,
    },
    title: {
      sql: `title`,
      type: `string`,
      description: `Short title summarizing the issue`,
    },
    issue_type: {
      sql: `issue_type`,
      type: `string`,
      description: `Type of issue: UserStory, Feature, or Task`,
    },
    status: {
      sql: `status`,
      type: `string`,
      description: `Current workflow status: Open, In Progress, In Review, Done, or Closed`,
    },
    cardwall_status: {
      sql: `cardwall_status`,
      type: `string`,
      description: `Kanban board column: Backlog, To Do, In Progress, In Review, or Done`,
    },
    description: {
      sql: `description`,
      type: `string`,
      description: `Detailed description of the issue`,
    },
    acceptance_criteria: {
      sql: `acceptance_criteria`,
      type: `string`,
      description: `Conditions that must be met for the issue to be considered done`,
    },
    motivation: {
      sql: `motivation`,
      type: `string`,
      description: `Business motivation or rationale behind the issue`,
    },
    scope: {
      sql: `scope`,
      type: `string`,
      description: `Scope boundaries: what is included and excluded`,
    },
    dtype: {
      sql: `dtype`,
      type: `string`,
      description: `Discriminator type inherited from the domain model`,
    },
    start_date: {
      sql: `start_date`,
      type: `time`,
      description: `Date work on the issue was started`,
    },
    due_date: {
      sql: `due_date`,
      type: `time`,
      description: `Target completion date for the issue`,
    },
    created_on: {
      sql: `created_on`,
      type: `time`,
      description: `Timestamp when the issue was created`,
    },
    updated_on: {
      sql: `updated_on`,
      type: `time`,
      description: `Timestamp of the last update to the issue`,
    },
  },

  measures: {
    count: {
      type: `count`,
      description: `Total number of issues`,
    },
  },

  pre_aggregations: {
    issues_by_status_and_type: {
      type: `rollup`,
      dimensions: [CUBE.status, CUBE.issue_type],
      measures: [CUBE.count],
      time_dimension: CUBE.created_on,
      granularity: `month`,
    },
  },
});
