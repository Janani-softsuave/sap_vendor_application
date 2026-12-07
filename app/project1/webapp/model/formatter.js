sap.ui.define([], function () {
    "use strict";

    return {
        performanceState: function (vPerformanceScore) {
            if (vPerformanceScore === null || vPerformanceScore === undefined || vPerformanceScore === "") {
                return null;
            }

            var fScore = parseFloat(vPerformanceScore);

            if (isNaN(fScore)) {
                return "None";
            }

            if (fScore > 70) {
                return "Success";
            }

            if (fScore > 50) {
                return "Warning";
            }

            return "Error";
        },

        performanceText: function (vPerformanceScore) {
            if (vPerformanceScore === null || vPerformanceScore === undefined || vPerformanceScore === "") {
                return null;
            }

            var fScore = parseFloat(vPerformanceScore);

            if (isNaN(fScore)) {
                return "";
            }

            if (fScore > 70) {
                return "Performance is high";
            }

            if (fScore > 50) {
                return "Performance is moderate";
            }

            return "Performance is low";
        }
    };
});
