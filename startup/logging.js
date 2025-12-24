const winston = require('winston');
require('winston-mongodb');
require('express-async-errors');

module.exports = function() {
  winston.exceptions.handle(
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.prettyPrint()
      )
    }),
    new winston.transports.File({ filename: 'uncaughtExceptions.log' })
  );

  process.on('unhandledRejection', (ex) => {
    throw ex;
  });

  winston.add(
    new winston.transports.File({ filename: 'logfile.log' })
  );

  winston.add(
    new winston.transports.Console()
  );

  winston.add(
    new winston.transports.MongoDB({ 
      db: 'mongodb://localhost/inventory_rental', // تغییر نام دیتابیس برای پروژه جدید
      level: 'info' 
    })
  );
}
