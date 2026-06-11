sap.ui.define([
    "sap/ui/core/UIComponent",
    "distributor/model/models",
    "sap/ui/model/json/JSONModel"
], (UIComponent, models, JSONModel) => {
    "use strict";

    return UIComponent.extend("distributor.Component", {
        metadata: {
            manifest: "json",
            interfaces: [
                "sap.ui.core.IAsyncContentCreation"
            ]
        },

        init() {
            // call the base component's init function
            UIComponent.prototype.init.apply(this, arguments);

            // Inject Tailwind CSS dynamically to ensure it runs in Fiori Launchpad preview
            if (!document.getElementById("tailwind-cdn")) {
                var script = document.createElement("script");
                script.id = "tailwind-cdn";
                script.src = "https://cdn.tailwindcss.com";
                document.head.appendChild(script);
            }

            // Synchronous local state model to guarantee UI hides immediately before paint
            var oStateModel = new JSONModel({
                isLoggedIn: false
            });
            this.setModel(oStateModel, "appState");

            // set the device model
            this.setModel(models.createDeviceModel(), "device");

            // enable routing
            this.getRouter().initialize();
        }
    });
});