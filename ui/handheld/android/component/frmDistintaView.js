var









App=require("/lib/setup").App,
soundManager=require("libraries/soundManager/soundManager").createSoundManager();

exports.getCenterView=function(p){







































































































































































function onBtnCreaDistintaClick(){


App.settingsManager.setValue("iStatoDistinta",1),
FrameDistinta.visible=!1,
FrameCodiceDistinta.visible=!1,
txtCodiceDistinta.enabled=!1,
FrameCreaDistinta.visible=!0,
FrameLeggiDistinta.visible=!1,


buttonView.setButtonVisibileStatus(0,!0),

buttonView.setButtonVisibileStatus(1,!0),

buttonView.setButtonVisibileStatus(2,!0),

buttonView.setButtonVisibileStatus(3,!1),

buttonView.setButtonVisibileStatus(4,!1),


m_buttonClicked=!1;

}
















function onBtnLeggiDistintaClick(){
App.settingsManager.setValue("iStatoDistinta",2),
FrameDistinta.visible=!1,
FrameCodiceDistinta.visible=!1,
txtCodiceDistinta.enabled=!1,
FrameCreaDistinta.visible=!1,
FrameLeggiDistint