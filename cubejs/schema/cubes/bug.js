cube(`bug`, {
  sql_table: `opendata.bug`,
  data_source: `default`,

  description: `A Bug, Error, Failure or Defect identified and reported during development or testing.`,

  joins: {
    project: {
      relationship: `many_to_one`,
      sql: `${CUBE}.project_id = ${project}.id`,
    },
    sprint: {
      relationship: `many_to_one`,
      sql: `${CUBE}.sprint_id = ${sprint}.id`,
    },
    project_phase: {
      relationship: `many_to_one`,
      sql: `${CUBE}.project_phase_id = ${project_phase}.id`,
    },
    activity: {
      relationship: `many_to_one`,
      sql: `${CUBE}.activity_id = ${activity}.id`,
    },
    bug_status: {
      relationship: `many_to_one`,
      sql: `${CUBE}.bug_status_id = ${bug_status}.id`,
    },
    bug_resolution: {
      relationship: `many_to_one`,
      sql: `${CUBE}.bug_resolution_id = ${bug_resolution}.id`,
    },
  },

  dimensions: {
    id: {
      sql: `id`,
      type: `number`,
      primary_key: true,
      public: true,
      description: `Unique identifier for the bug`,
    },
    title: {
      sql: `title`,
      type: `string`,
      description: `Short name or summary of the bug`,
    },
    component: {
      sql: `component`,
      type: `string`,
      description: `The affected component or module where the bug was identified`,
    },
    description: {
      sql: `description`,
      type: `string`,
      description: `Detailed description explaining the bug`,
    },
    steps: {
      sql: `steps`,
      type: `string`,
      description: `Step-by-step reproduction instructions`,
    },
    expected_results: {
      sql: `expected_results`,
      type: `string`,
      description: `The intended, correct outcome`,
    },
    current_results: {
      sql: `current_results`,
      type: `string`,
      description: `The actual, incorrect behaviour currently observed`,
    },
    environment: {
      sql: `environment`,
      type: `string`,
      description: `The environment where the bug was found: Staging or Production`,
    },
    priority: {
      sql: `priority`,
      type: `string`,
      description: `Priority level: CRITICAL, HIGH, MEDIUM, or LOW`,
    },
    severity: {
      sql: `severity`,
      type: `string`,
      description: `Severity level: CRITICAL, HIGH, MEDIUM, or LOW`,
    },
    status: {
      sql: `status`,
      type: `string`,
      description: `Workflow status: Open, Confirmed, Feedback, In Progress, Resolved, Tests, Reopen, Verified, or Closed`,
    },
    revision_number: {
      sql: `revision_number`,
      type: `string`,
      description: `Revision identifier associated with the bug report`,
    },
    submitted_on: {
      sql: `submitted_on`,
      type: `time`,
      description: `Date the bug was first reported`,
    },
    created_on: {
      sql: `created_on`,
      type: `time`,
      description: `Timestamp when the bug record was created`,
    },
    updated_on: {
      sql: `updated_on`,
      type: `time`,
      description: `Timestamp of the last update to the bug record`,
    },
  },

  measures: {
    count: {
      type: `count`,
      description: `Total number of bugs`,
    },
  },

  pre_aggregations: {
    bugs_by_priority_status: {
      type: `rollup`,
      dimensions: [CUBE.priority, CUBE.status, CUBE.environment],
      measures: [CUBE.count],
      time_dimension: CUBE.submitted_on,
      granularity: `month`,
    },
  },
});
