const cds = require('@sap/cds');

module.exports = class EmployeeService extends cds.ApplicationService {
    init() {
        this.on('welcomeCapm', (req) => {
            return 'Welcome ' + req.data.message;
        });

        return super.init();
    }
};
