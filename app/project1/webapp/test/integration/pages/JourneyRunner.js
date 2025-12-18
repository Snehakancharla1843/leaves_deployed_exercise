sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"project1/test/integration/pages/LeaveRequestsList",
	"project1/test/integration/pages/LeaveRequestsObjectPage",
	"project1/test/integration/pages/LeaveDaysObjectPage"
], function (JourneyRunner, LeaveRequestsList, LeaveRequestsObjectPage, LeaveDaysObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('project1') + '/test/flp.html#app-preview',
        pages: {
			onTheLeaveRequestsList: LeaveRequestsList,
			onTheLeaveRequestsObjectPage: LeaveRequestsObjectPage,
			onTheLeaveDaysObjectPage: LeaveDaysObjectPage
        },
        async: true
    });

    return runner;
});

