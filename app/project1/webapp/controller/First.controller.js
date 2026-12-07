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

            var oEmployee = oContext.getObject();
            var sEmployeeId = oEmployee.ID;
            var sEmployeeData = encodeURIComponent(JSON.stringify(oEmployee));

            this.getOwnerComponent().getModel("selectionModel").setData({});
            this.getOwnerComponent().getModel("selectionModel").setProperty("/selectedEmployee", oEmployee);

            this.getOwnerComponent().getRouter().navTo("routeEmployeeDetail", {
                employeeId: sEmployeeId,
                query: {
                    employeeData: sEmployeeData
                }
            });
        }
    });
});
