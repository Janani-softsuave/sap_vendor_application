sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox",
    "project1/model/formatter"
], function (Controller, MessageBox, formatter) {
    "use strict";

    return Controller.extend("project1.controller.VendorDetail", {
        formatter: formatter,

        onInit: function () {
            var oRouter = this.getOwnerComponent().getRouter();
            oRouter.getRoute("routeVendorDetail").attachPatternMatched(this._onRouteMatched, this);
        },

        _onRouteMatched: function (oEvent) {
            var oArguments = oEvent.getParameter("arguments");
            var sVendorId = oArguments.vendorId;
            var oQuery = oArguments["?query"];
            var oSelectionModel = this.getOwnerComponent().getModel("selectionModel");

            this.getView().byId("vendorNumber").setText(sVendorId);

            if (oQuery && oQuery.vendorData) {
                var oVendor = JSON.parse(decodeURIComponent(oQuery.vendorData));
                oSelectionModel.setProperty("/selectedVendor", oVendor);
            }

            this._readContracts(sVendorId);
        },

        _readContracts: function (sVendorId) {
            var oBackendModel = this.getOwnerComponent().getModel();
            var oSelectionModel = this.getOwnerComponent().getModel("selectionModel");
            var sServiceUrl = "/Vendors(guid'" + sVendorId + "')";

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
