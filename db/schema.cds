using { cuid, managed } from '@sap/cds/common';

namespace vendorportal;

entity Vendors : cuid, managed {
    vendorCode : Integer;
    name       : String(100);
    country    : String(50);
    riskScore  : Decimal(5, 2);
    status     : String(20) default 'Pending';
    contracts  : Composition of many VendorContracts on contracts.vendor = $self;
}

entity VendorContracts : cuid, managed {
    vendor        : Association to Vendors;
    contractName  : String(100);
    contractValue : Decimal(15, 2);
    startDate     : Date;
    endDate       : Date;
}
