sap.ui.define([], function () {
    "use strict";

    return {
        riskState: function (vRiskScore) {
            if (vRiskScore === null || vRiskScore === undefined || vRiskScore === "") {
                return null;
            }

            var fScore = parseFloat(vRiskScore);

            if (isNaN(fScore)) {
                return "None";
            }

            if (fScore > 70) {
                return "Error";
            }

            if (fScore > 50) {
                return "Warning";
            }

            return "Success";
        },

        riskText: function (vRiskScore) {
            if (vRiskScore === null || vRiskScore === undefined || vRiskScore === "") {
                return null;
            }

            var fScore = parseFloat(vRiskScore);

            if (isNaN(fScore)) {
                return "";
            }

            if (fScore > 70) {
                return "Risk is high";
            }

            if (fScore > 50) {
                return "Risk is moderate";
            }

            return "Risk is low";
        }
    };
});
