CREATE DATABASE IF NOT EXISTS opendata
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE opendata;

CREATE TABLE project_phase (
  id    INT          NOT NULL AUTO_INCREMENT,
  title VARCHAR(255) NOT NULL,
  PRIMARY KEY (id)
);

CREATE TABLE activity (
  id    INT          NOT NULL AUTO_INCREMENT,
  title VARCHAR(255) NOT NULL,
  PRIMARY KEY (id)
);

CREATE TABLE bug_status (
  id    INT          NOT NULL AUTO_INCREMENT,
  title VARCHAR(100) NOT NULL,
  PRIMARY KEY (id)
);

CREATE TABLE bug_resolution (
  id    INT          NOT NULL AUTO_INCREMENT,
  title VARCHAR(100) NOT NULL,
  PRIMARY KEY (id)
);

CREATE TABLE `user` (
  id          INT          NOT NULL AUTO_INCREMENT,
  bio         TEXT,
  email       VARCHAR(255),
  name        VARCHAR(255),
  phone       VARCHAR(50),
  picture     VARCHAR(500),
  system_role VARCHAR(50),
  username    VARCHAR(100),
  created_on  DATETIME,
  updated_on  DATETIME,
  PRIMARY KEY (id)
);

CREATE TABLE project (
  id            INT          NOT NULL AUTO_INCREMENT,
  description   TEXT,
  full_name     VARCHAR(255),
  is_private    TINYINT(1)   DEFAULT 0,
  short_name    VARCHAR(50),
  webhook_token VARCHAR(255),
  created_on    DATETIME,
  updated_on    DATETIME,
  begin_date    DATE,
  finish_date   DATE,
  PRIMARY KEY (id)
);

CREATE TABLE releases (
  id         INT          NOT NULL AUTO_INCREMENT,
  project_id INT,
  name       VARCHAR(255),
  status     VARCHAR(50),
  created_on DATETIME,
  updated_on DATETIME,
  begin_date DATE,
  end_date   DATE,
  PRIMARY KEY (id),
  FOREIGN KEY (project_id) REFERENCES project(id)
);

CREATE TABLE sprint (
  id         INT          NOT NULL AUTO_INCREMENT,
  project_id INT,
  release_id INT,
  name       VARCHAR(255),
  status     VARCHAR(50),
  created_on DATETIME,
  updated_on DATETIME,
  begin_date DATE,
  end_date   DATE,
  PRIMARY KEY (id),
  FOREIGN KEY (project_id) REFERENCES project(id),
  FOREIGN KEY (release_id) REFERENCES releases(id)
);

CREATE TABLE issue (
  id                  INT          NOT NULL AUTO_INCREMENT,
  project_id          INT,
  release_id          INT,
  sprint_id           INT,
  acceptance_criteria TEXT,
  cardwall_status     VARCHAR(50),
  description         TEXT,
  details             TEXT,
  dtype               VARCHAR(50),
  issue_type          VARCHAR(50),
  motivation          TEXT,
  scope               TEXT,
  status              VARCHAR(50),
  title               VARCHAR(255),
  created_on          DATETIME,
  updated_on          DATETIME,
  due_date            DATE,
  generated_in        DATETIME,
  start_date          DATE,
  PRIMARY KEY (id),
  FOREIGN KEY (project_id) REFERENCES project(id),
  FOREIGN KEY (release_id) REFERENCES releases(id),
  FOREIGN KEY (sprint_id)  REFERENCES sprint(id)
);

CREATE TABLE task (
  id              INT          NOT NULL AUTO_INCREMENT,
  issue_id        INT,
  cardwall_status VARCHAR(50),
  details         TEXT,
  status          VARCHAR(50),
  title           VARCHAR(255),
  created_on      DATETIME,
  updated_on      DATETIME,
  due_date        DATE,
  start_date      DATE,
  PRIMARY KEY (id),
  FOREIGN KEY (issue_id) REFERENCES issue(id)
);

CREATE TABLE task_impediments (
  id          INT  NOT NULL AUTO_INCREMENT,
  task_id     INT,
  impediments TEXT,
  PRIMARY KEY (id),
  FOREIGN KEY (task_id) REFERENCES task(id)
);

CREATE TABLE bug (
  id                INT          NOT NULL AUTO_INCREMENT,
  project_id        INT,
  sprint_id         INT,
  project_phase_id  INT,
  activity_id       INT,
  bug_status_id     INT,
  bug_resolution_id INT,
  component         VARCHAR(255),
  current_results   TEXT,
  description       TEXT,
  environment       VARCHAR(255),
  expected_results  TEXT,
  priority          VARCHAR(50),
  revision_number   VARCHAR(50),
  severity          VARCHAR(50),
  status            VARCHAR(50),
  steps             TEXT,
  title             VARCHAR(255),
  created_on        DATETIME,
  updated_on        DATETIME,
  submitted_on      DATETIME,
  PRIMARY KEY (id),
  FOREIGN KEY (project_id)        REFERENCES project(id),
  FOREIGN KEY (sprint_id)         REFERENCES sprint(id),
  FOREIGN KEY (project_phase_id)  REFERENCES project_phase(id),
  FOREIGN KEY (activity_id)       REFERENCES activity(id),
  FOREIGN KEY (bug_status_id)     REFERENCES bug_status(id),
  FOREIGN KEY (bug_resolution_id) REFERENCES bug_resolution(id)
);

CREATE TABLE daily (
  id            INT      NOT NULL AUTO_INCREMENT,
  sprint_id     INT,
  begin_time    DATETIME,
  creation_date DATETIME,
  end_time      DATETIME,
  PRIMARY KEY (id),
  FOREIGN KEY (sprint_id) REFERENCES sprint(id)
);

CREATE TABLE daily_user (
  id       INT NOT NULL AUTO_INCREMENT,
  daily_id INT,
  user_id  INT,
  PRIMARY KEY (id),
  FOREIGN KEY (daily_id) REFERENCES daily(id),
  FOREIGN KEY (user_id)  REFERENCES `user`(id)
);

CREATE TABLE daily_data_task (
  id           INT          NOT NULL AUTO_INCREMENT,
  daily_id     INT,
  assigned_to  VARCHAR(255),
  begin_status VARCHAR(50),
  description  TEXT,
  details      TEXT,
  end_status   VARCHAR(50),
  story_name   VARCHAR(255),
  start_date   DATETIME,
  PRIMARY KEY (id),
  FOREIGN KEY (daily_id) REFERENCES daily(id)
);
