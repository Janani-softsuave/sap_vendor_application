sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox",
    "project1/model/formatter"
], function (Controller, MessageBox, formatter) {
    "use strict";

    return Controller.extend("project1.controller.EmployeeDetail", {
        formatter: formatter,

        onInit: function () {
            var oRouter = this.getOwnerComponent().getRouter();
            oRouter.getRoute("routeEmployeeDetail").attachPatternMatched(this._onRouteMatched, this);
        },

        _onRouteMatched: function (oEvent) {
            var oArguments = oEvent.getParameter("arguments");
            var sEmployeeId = oArguments.employeeId;
            var oQuery = oArguments["?query"];
            var oSelectionModel = this.getOwnerComponent().getModel("selectionModel");

            this.getView().byId("employeeNumber").setText(sEmployeeId);

            if (oQuery && oQuery.employeeData) {
                var oEmployee = JSON.parse(decodeURIComponent(oQuery.employeeData));
                oSelectionModel.setProperty("/selectedEmployee", oEmployee);
            }

            this._readContracts(sEmployeeId);
        },

        _readContracts: function (sEmployeeId) {
            var oBackendModel = this.getOwnerComponent().getModel();
            var oSelectionModel = this.getOwnerComponent().getModel("selectionModel");
            var sServiceUrl = "/Employees(guid'" + sEmployeeId + "')";

            oBackendModel.read(sServiceUrl, {
                urlParameters: {
                    "$expand": "contracts"
                },
                success: function (oData) {
                    oSelectionModel.setProperty("/contracts", oData.contracts.results);
                },
                error: function (oError) {
                    MessageBox.error("Read failed: " + oError.message);
                }
            });
        },

        onNavBack: function () {
            this.getOwnerComponent().getRouter().navTo("routeFirst");
        },

        onExit: function () {
            this.getOwnerComponent().getModel("selectionModel").setData({});
        }
    });
});
