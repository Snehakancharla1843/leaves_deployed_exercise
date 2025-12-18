using { hr as my } from '../db/schema';

service LeaveService @(requires:'authenticated-user'){

  // Leave Requests
  @(restrict: [
    { grant: '*',             to: 'AdminRole' },
    { grant: ['READ'], to: 'ManagerRole' }
  ])
  entity LeaveRequests as projection on my.LeaveRequests;

  // Leave Days (items)
//   @(restrict: [
//     { grant: '*',             to: 'AdminRole' },
//     { grant: ['READ'], to: 'ManagerRole' }
//   ])
  entity LeaveDays as projection on my.LeaveDays;

}
