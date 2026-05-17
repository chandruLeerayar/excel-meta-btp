namespace etl.onboarding;

using { managed, cuid } from '@sap/cds/common';

type TemplateType : String enum {
  CUSTOMER;
  VENDOR;
}

entity TemplateRegistry : cuid, managed {
  templateCode       : String(60) @mandatory;
  templateType       : TemplateType @mandatory;
  targetEntity       : String(120) @mandatory;
  sheetName          : String(80) default 'Sheet1';
  headerRow          : Integer default 1;
  isActive           : Boolean default true;
  mappings           : Composition of many ColumnMapping on mappings.template = $self;
  validationRules    : Composition of many ValidationRule on validationRules.template = $self;
}

entity ColumnMapping : cuid, managed {
  template           : Association to TemplateRegistry @mandatory;
  sourceColumn       : String(120) @mandatory;
  targetField        : String(120) @mandatory;
  dataType           : String(30) @mandatory;
  sequenceNo         : Integer @mandatory;
  isMandatory        : Boolean default false;
  defaultValue       : String(255);
}

entity ValidationRule : cuid, managed {
  template           : Association to TemplateRegistry @mandatory;
  targetField        : String(120) @mandatory;
  ruleType           : String(40) @mandatory; // MANDATORY, DATATYPE
  ruleConfig         : String(500);
  severity           : String(20) default 'ERROR';
}

entity UploadLog : cuid, managed {
  template           : Association to TemplateRegistry;
  fileName           : String(255);
  correlationId      : String(64);
  uploadedBy         : String(255);
  status             : String(40);
  totalRows          : Integer default 0;
  successRows        : Integer default 0;
  failedRows         : Integer default 0;
  errorPayload       : LargeString;
}

entity CustomerStaging : cuid, managed {
  uploadLog          : Association to UploadLog @mandatory;
  correlationId      : String(64);
  customerId         : String(40);
  customerName       : String(255);
  countryCode        : String(3);
  email              : String(255);
  phone              : String(40);
}

entity VendorStaging : cuid, managed {
  uploadLog          : Association to UploadLog @mandatory;
  correlationId      : String(64);
  vendorId           : String(40);
  vendorName         : String(255);
  paymentTerms       : String(20);
  bankCountry        : String(3);
  email              : String(255);
}
