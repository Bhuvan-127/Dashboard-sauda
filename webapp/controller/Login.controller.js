sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function (Controller) {
    "use strict";

    return Controller.extend("distributor.controller.Login", {
        onInit: function () {
            if (!window.loginApp) {
                window.loginApp = this;
            }
        },

        formatLoginLogo: function () {
            var sLogoPath = sap.ui.require.toUrl("distributor/images/sauda_logo.png");
            return '<img src="' + sLogoPath + '" class="w-full h-full object-contain" alt="Sauda Logo" />';
        },

        togglePassword: function() {
            var oInput = document.getElementById(this.createId("loginPasswordInput"));
            if (!oInput) oInput = document.getElementById("loginPasswordInput");
            
            var oEyeOpen = document.getElementById("eyeOpenIcon");
            var oEyeClosed = document.getElementById("eyeClosedIcon");
            
            if (oInput && oInput.type === "password") {
                oInput.type = "text";
                if(oEyeOpen) oEyeOpen.classList.remove("hidden");
                if(oEyeClosed) oEyeClosed.classList.add("hidden");
            } else if (oInput) {
                oInput.type = "password";
                if(oEyeOpen) oEyeOpen.classList.add("hidden");
                if(oEyeClosed) oEyeClosed.classList.remove("hidden");
            }
        },

        onLoginPress: function () {
            var oAppState = this.getOwnerComponent().getModel("appState");
            if (oAppState) {
                oAppState.setProperty("/isLoggedIn", true);
            }
            
            // Navigate to Home Dashboard
            var oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("home", {}, true);
            
            // Reset tab selection to home just in case
            var oModel = this.getOwnerComponent().getModel();
            if (oModel) {
                oModel.setProperty("/selectedNavTab", "home");
            }
        }
    });
});
