const { executeHttpRequest } = require('@sap-cloud-sdk/http-client');
class DestinationService {
  async ping(destinationName) { return executeHttpRequest({ destinationName }, { method: 'GET', url: '/sap/opu/odata/sap/API_BUSINESS_PARTNER/$metadata' }); }
}
module.exports = { DestinationService };
