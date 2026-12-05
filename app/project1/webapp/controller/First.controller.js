sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox",
    "project1/model/formatter"
], function (Controller, MessageBox, formatter) {
    "use strict";

    return Controller.extend("project1.controller.First", {
        formatter: formatter,

        onInit: function () {
        },

        onBeforeExport: function (oEvent) {
            var sFileName = oEvent.getParameters().exportSettings.fileName;
            MessageBox.error(this.getOwnerComponent().getModel("i18n").getResourceBundle().getText("exportFile", [sFileName]));
        },

        onPress: function (oEvent) {
            var oContext = oEvent.getSource().getBindingContext();

            if (!oContext) {
                return;
            }

            var oVendor = oContext.getObject();
            var sVendorId = oVendor.ID;
            var sVendorData = encodeURIComponent(JSON.stringify(oVendor));

            this.getOwnerComponent().getModel("selectionModel").setData({});
            this.getOwnerComponent().getModel("selectionModel").setProperty("/selectedVendor", oVendor);

            this.getOwnerComponent().getRouter().navTo("routeVendorDetail", {
                vendorId: sVendorId,
                query: {
                    vendorData: sVendorData
                }
            });
        }
    });
});
