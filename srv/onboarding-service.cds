using etl.onboarding as db from '../db/schema';

service OnboardingService @(path:'/onboarding') {
  @restrict: [{grant:['READ'],to:['Admin','Viewer']}]
  entity TemplateRegistry as projection on db.TemplateRegistry;

  @restrict: [{grant:['READ'],to:['Admin','Viewer']}]
  entity UploadLog as projection on db.UploadLog;

  @restrict: [{grant:['READ'],to:['Admin','Viewer']}]
  entity CustomerStaging as projection on db.CustomerStaging;

  @restrict: [{grant:['READ'],to:['Admin','Viewer']}]
  entity VendorStaging as projection on db.VendorStaging;

  @restrict: [{grant:['READ'],to:['Admin','Viewer']}]
  action previewExcel(templateCode:String, fileName:String, fileContent: LargeBinary) returns PreviewResult;

  @restrict: [{grant:['EXECUTE'],to:['Admin']}]
  action uploadExcel(templateCode:String, fileName:String, fileContent: LargeBinary) returns UploadResult;

  type RowError { rowNumber: Integer; field: String; message: String; category: String; }
  type PreviewResult { correlationId: String; headers: array of String; sampleRows: array of String; rowErrors: array of RowError; }
  type UploadResult { correlationId: String; uploadLogId: UUID; status: String; successRows: Integer; failedRows: Integer; rowErrors: array of RowError; }
}
