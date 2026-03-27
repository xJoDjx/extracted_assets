exports.alert=function(message){var

App=require("/lib/setup").App,

alertDialog=Ti.UI.createAlertDialog({
message:message,
title:App.localeManager.i18n.getString("alert.title"),
persistent:!1,
buttonNames:[App.localeManager.i18n.getString("alert.buttonOk")]});


alertDialog.show();
};