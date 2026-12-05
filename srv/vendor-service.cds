using { vendorportal as db } from '../db/schema';

service VendorService {
    @cds.redirection.target
    entity Vendors         as projection on db.Vendors;
    entity VendorContracts as projection on db.VendorContracts;

    entity VendorSummary as select from db.Vendors {
        key ID,
        name,
        country,
        status,
        riskScore
    };

    function welcomeCapm(message : String) returns String;
}
