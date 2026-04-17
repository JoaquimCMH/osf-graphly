module.exports = {
  driverFactory: () => {
    const MySQLDriver = require("@cubejs-backend/mysql-driver");
    return new MySQLDriver({
      host: process.env.CUBEJS_DB_HOST,
      database: process.env.CUBEJS_DB_NAME,
      user: process.env.CUBEJS_DB_USER,
      password: process.env.CUBEJS_DB_PASS,
      typeCast: function (field, next) {
        if (field.type === "BIT" && field.length === 1) {
          const bytes = field.buffer();
          return bytes ? bytes[0] === 1 : null;
        } else if (field.type === "TINY" && field.length === 1) {
          const value = field.string();
          return value ? parseInt(value, 10) === 1 : null;
        }
        return next();
      },
    });
  },
};
