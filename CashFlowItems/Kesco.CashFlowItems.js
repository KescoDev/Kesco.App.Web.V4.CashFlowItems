function CloseDialog(form, ifrIdp, addFocus) {

    if (null == form) return;
    if (ifrIdp == null) {
        var _idp = $("#ifr")[0].contentWindow.idp;
        v4_closeIFrameSrc("ifr", _idp);
    }

    form.dialog("close");
    form = null;
    _ifrIsLoaded = false;

    if (addFocus != "") {
        $("#" + addFocus).focus();
    }
}

function cashFlowItem_refreshSearch(id, isNew, closeForm) {

    if (parent.RefreshTreeView) {
        parent.RefreshTreeView(id, isNew);
    }

    if (closeForm)
        cmd("cmd", "CloseForm");

}