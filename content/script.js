var StormwindskyToolbar = {
    openUrl: function(targetUrl) {
        if (!targetUrl) {
            return;
        }
        var newTab = gBrowser.addTab(targetUrl);
        gBrowser.selectedTab = newTab;
    }
};
