# API reference

## Scope and conventions

This repository is the Angular client, not the API server. This reference documents the HTTP calls made by `ApiService` in `src/app/api.service.ts`; it does not define server-side validation, request schemas, response fields, status codes, or authentication requirements.

- **Base URL:** `environment.apiUrl`, currently configured as `https://smart.johnsonliftsltd.com:3000/api/` in both environment files.
- **Path:** append the listed route to the base URL. Route spelling follows the client, including existing misspellings such as `managment`.
- **Request body:** methods marked `POST` or `PUT` pass their `data` argument as the JSON body unless noted otherwise.
- **Response:** methods return the Angular `HttpClient` Observable. Response types are not declared in this service.
- **Errors:** HTTP failures are surfaced through the returned Observable; callers should subscribe and handle them.

## API functions

Each method below is a convenience wrapper around the HTTP request shown. “List”, “create”, “edit”, “delete”, “filter”, and “fetch” describe the client method's apparent purpose; the server's exact behavior is not available in this repository.

### User types

| `ApiService` function | HTTP request | Function |
|---|---|---|
| `user_type_list()` | `GET usertype/admin/getlist` | Lists user types. |
| `user_type_insert(data)` | `POST usertype/create` | Creates a user type. |
| `user_type_edit(data)` | `POST usertype/edit` | Updates a user type. |
| `user_type_delete(data)` | `POST usertype/admin_delete` | Deletes a user type. |
| `user_type_filter_date(data)` | `POST usertype/filter_date` | Filters user types by date. |

### Service, field, and active-detail management

| `ApiService` function | HTTP request | Function |
|---|---|---|
| `service_list()` | `GET service_management/getlist` | Lists services. |
| `service_insert(data)` | `POST service_management/create` | Creates a service. |
| `service_edit(data)` | `POST service_management/edit` | Updates a service. |
| `service_delete(data)` | `POST service_management/admin_delete` | Deletes a service. |
| `service_filter_date(data)` | `POST service_management/filter_date` | Filters services by date. |
| `Field_list()` | `GET field_management/getlist` | Lists fields. |
| `Field_insert(data)` | `POST field_management/create` | Creates a field. |
| `Field_edit(data)` | `POST field_management/edit` | Updates a field. |
| `Field_delete(data)` | `POST field_management/admin_delete` | Deletes a field. |
| `Field_filter_date(data)` | `POST field_management/filter_date` | Filters fields by date. |
| `Field_list_by_group(data)` | `POST field_management/getlist_by_group_id` | Lists fields for a group. |
| `Field_list_by_sub_group(data)` | `POST field_management/getlist_by_sub_group_id` | Lists fields for a subgroup. |
| `activedetail_list()` | `GET activedetail_management/getlist` | Lists active details. |
| `activedetail_insert(data)` | `POST activedetail_management/create` | Creates an active detail. |
| `activedetail_edit(data)` | `POST activedetail_management/edit` | Updates an active detail. |
| `activedetail_delete(data)` | `POST activedetail_management/admin_delete` | Deletes an active detail. |
| `activedetail_filter_date(data)` | `POST activedetail_management/filter_date` | Filters active details by date. |

### Jobs, groups, and subgroups

| `ApiService` function | HTTP request | Function |
|---|---|---|
| `jobdetail_list()` | `GET job_no_managment/getlist` | Lists job details. |
| `jobdetail_insert(data)` | `POST job_no_managment/create` | Creates a job detail. |
| `jobdetail_edit(data)` | `POST job_no_managment/edit` | Updates a job detail. |
| `jobdetail_delete(data)` | `POST job_no_managment/admin_delete` | Deletes a job detail. |
| `jobdetail_filter_date(data)` | `POST job_no_managment/filter_date` | Filters job details by date. |
| `jobdetail_fetch_by_id(data)` | `POST job_no_managment/fetch_by_id` | Fetches a job detail by identifier. |
| `groupdetail_list()` | `GET group_detail_managment/getlist` | Lists group details. |
| `groupdetail_insert(data)` | `POST group_detail_managment/create` | Creates a group detail. |
| `groupdetail_edit(data)` | `POST group_detail_managment/edit` | Updates a group detail. |
| `groupdetail_delete(data)` | `POST group_detail_managment/admin_delete` | Deletes a group detail. |
| `groupdetail_filter_date(data)` | `POST group_detail_managment/filter_date` | Filters group details by date. |
| `groupdetail_fetch_by_id(data)` | `POST group_detail_managment/fetch_by_id` | Fetches a group detail by identifier. |
| `groupdetail_rearrange()` | `GET group_detail_managment/reload_data` | Requests group data reload/rearrangement. |
| `groupdetail_list_subgroup()` | `GET new_group_detail_managment/groupdetail_list_subgroup1` | Lists group/subgroup options. |
| `fielddetail_rearrange(data)` | `POST field_management/reload_data` | Requests field data reload/rearrangement. |
| `sub_groupdetail_list()` | `GET sub_group_detail_managment/getlist` | Lists subgroup details. |
| `sub_groupdetail_insert(data)` | `POST sub_group_detail_managment/create` | Creates a subgroup detail. |
| `sub_groupdetail_edit(data)` | `POST sub_group_detail_managment/edit` | Updates a subgroup detail. |
| `sub_groupdetail_delete(data)` | `POST sub_group_detail_managment/admin_delete` | Deletes a subgroup detail. |
| `sub_groupdetail_filter_date(data)` | `POST sub_group_detail_managment/filter_date` | Filters subgroup details by date. |
| `sub_groupdetail_fetch_by_id(data)` | `POST sub_group_detail_managment/fetch_by_id` | Fetches a subgroup detail by identifier. |

### Data entry

| `ApiService` function | HTTP request | Function |
|---|---|---|
| `data_entry_detail_list()` | `GET data_store_management/getlist` | Lists data-entry records. |
| `fetch_entry_detail_list(data)` | `POST data_store_management/fetch_data` | Fetches data-entry records using the supplied criteria. |
| `entry_detail_delete(data)` | `POST data_store_management/admin_delete` | Deletes a data-entry record. |
| `fetch_entry_detail_activity_list(data)` | `POST data_store_management/activity_list` | Fetches activity associated with data-entry records. |
| `fetch_data_admin(data)` | `POST data_store_management/fetch_data_admin` | Fetches admin data-entry records. |
| `fetch_data_admin_form2(data)` | `POST data_store_management/fetch_data_admin_form2` | Fetches admin data for form 2. |
| `fetch_address(data)` | `POST job_no_managment/fetch_address` | Fetches an address associated with the supplied job data. |

### User accounts

| `ApiService` function | HTTP request | Function |
|---|---|---|
| `getlist_userdetail()` | `GET user_management/getlist` | Lists operation users. |
| `getuserdetailInOracle(data)` | `POST user_management/search_opr_employee` | Searches for an operation employee in the Oracle-backed lookup. |
| `userdetail_insert(data)` | `POST user_management/create` | Creates an operation user. |
| `userdetail_edit(data)` | `POST user_management/edit` | Updates an operation user. |
| `userdetail_delete(data)` | `POST user_management/admin_delete` | Deletes an operation user. |
| `userdetail_filter_date(data)` | `POST user_management/filter_date` | Filters operation users by date. |
| `fetch_userdetail(data)` | `POST user_management/getlist_fetch_id` | Fetches user details using the supplied identifier data. |
| `clear_employee_deviceId()` | `GET user_management/operationUserClearDeviceID` | Requests clearing operation-user device IDs. |
| `clear_device_id_by_number(data)` | `POST user_management/clear_device_id_by_number` | Requests clearing a device ID using the supplied number. |
| `getUserDesignation()` | `GET user_management/designation_list` | Lists user designations. |

### Audit and tablet users

| `ApiService` function | HTTP request | Function |
|---|---|---|
| `audit_getlist_userdetail()` | `GET audit_user_management/getlist` | Lists audit users. |
| `audit_userdetail_insert(data)` | `POST audit_user_management/create` | Creates an audit user. |
| `audit_userdetail_edit(data)` | `POST audit_user_management/edit` | Updates an audit user. |
| `audit_userdetail_delete(data)` | `POST audit_user_management/admin_delete` | Deletes an audit user. |
| `audit_userdetail_filter_date(data)` | `POST audit_user_management/filter_date` | Filters audit users by date. |
| `audit_userdetail_login(data)` | `POST audit_user_management/mobile/login_page` | Sends audit-user login data. |
| `getBranchListByuserId()` | `POST audit_user_management/getbranch` | Fetches branches for the stored user's employee ID; sends `{ "JEMPNO": user_details.emp_id }`. |
| `tab_getlist_userdetail()` | `GET tab_usermanager/getlist` | Lists tablet users. |
| `tab_userdetail_insert(data)` | `POST tab_usermanager/create` | Creates a tablet user. |
| `tab_userdetail_edit(data)` | `POST tab_usermanager/edit` | Updates a tablet user. |
| `tab_userdetail_delete(data)` | `POST tab_usermanager/admin_delete` | Deletes a tablet user. |
| `tab_userdetail_filter_date(data)` | `POST tab_usermanager/filter_date` | Filters tablet users by date. |

### Attendance and flash messages

| `ApiService` function | HTTP request | Function |
|---|---|---|
| `attendance_list(data)` | `GET attendance/getlist?fromDate=...&toDate=...&BRCODE=...` | Lists attendance for a date range and optional branch code(s). `BRCODE` is repeated when `data.BRCODE` is an array. |
| `attendance_insert(data)` | `POST attendance/create` | Creates an attendance record. |
| `attendance_edit(data)` | `POST attendance/edit` | Updates an attendance record. |
| `attendance_delete(data)` | `POST attendance/admin_delete` | Deletes an attendance record. |
| `attendance_filter_date(data)` | `POST attendance/filter_date` | Filters attendance by date. |
| `getmessage(data)` | `POST flashmessage/list` | Lists flash messages using the supplied criteria. |
| `flashMessageCreate(data)` | `POST flashmessage/create` | Creates a flash message. |
| `note_delete(data)` | `POST flashmessage/delete` | Deletes a flash message/note. |

### Joint inspections and group data

| `ApiService` function | HTTP request | Function |
|---|---|---|
| `Joint_inspection_jobdetail_list()` | `GET joininspection/getlist` | Lists joint-inspection jobs. |
| `Joint_inspection_jobdetail_insert(data)` | `POST joininspection/create` | Creates a joint-inspection record. |
| `Joint_inspection_jobdetail_edit(data)` | `POST joininspection/edit` | Updates a joint-inspection record. |
| `Joint_inspection_jobdetail_delete(data)` | `POST joininspection/admin_delete` | Deletes a joint-inspection record. |
| `Joint_inspection_jobdetail_filter_date(data)` | `POST joininspection/filter_date` | Filters joint-inspection records by date. |
| `Joint_inspection_jobdetail_fetch_by_id(data)` | `POST joininspection/fetch_by_id` | Fetches a joint-inspection record by identifier. |
| `Joint_inspection_jobdetail_fetch_by_job(data)` | `POST joininspection/fetch_by_job` | Fetches joint-inspection data for a job. |
| `Joint_inspection_jobdetail_sub_group_list(data)` | `POST joininspection/getlist_subgroup_list` | Lists joint-inspection subgroups. |
| `new_groupdetail_list()` | `GET new_group_detail_managment/getlist` | Lists new group details. |
| `fetch_data_activity()` | `GET new_group_detail_managment/fetch_data_activity` | Fetches activity for new group data. |
| `Joint_inspection_jobdetail_list_two()` | `GET joininspection/getlist_two` | Fetches the second joint-inspection job list. |
| `update_join_key_data(data)` | `POST joininspection/update_status` | Updates joint-inspection status/key data. |
| `pull_and_upload_datas(data)` | `POST new_group_detail_managment/pull_and_upload_datas` | Requests pulling and uploading group data. |
| `new_groupdetail_insert(data)` | `POST new_group_detail_managment/create` | Creates a new group detail. |
| `new_groupdetail_edit(data)` | `POST new_group_detail_managment/edit` | Updates a new group detail. |
| `new_groupdetail_delete(data)` | `POST new_group_detail_managment/admin_delete` | Deletes a new group detail. |
| `new_groupdetail_filter_date(data)` | `POST new_group_detail_managment/filter_date` | Filters new group details by date. |
| `new_groupdetail_fetch_by_id(data)` | `POST new_group_detail_managment/fetch_by_id` | Fetches a new group detail by identifier. |
| `new_groupdetail_rearrange()` | `GET new_group_detail_managment/reload_data` | Requests new group data reload/rearrangement. |
| `new_groupdetail_list_subgroup()` | `GET new_group_detail_managment/groupdetail_list_subgroup` | Lists new group subgroup options. |

### Tablet cheque collection

| `ApiService` function | HTTP request | Function |
|---|---|---|
| `tab_chqcollection_list()` | `GET tab_form_three/getlist` | Lists cheque-collection form records. |
| `tab_chqcollection_insert(data)` | `POST tab_form_three/create` | Creates a cheque-collection record. |
| `tab_chqcollection_edit(data)` | `POST tab_form_three/edit` | Updates a cheque-collection record. |
| `tab_chqcollection_delete(data)` | `POST tab_form_three/admin_delete` | Deletes a cheque-collection record. |
| `tab_chqcollection_filter_date(data)` | `POST tab_form_three/filter_date` | Filters cheque-collection records by date. |
| `tab_chqcollection_fetch_by_id(data)` | `POST tab_form_three/fetch_by_id` | Fetches a cheque-collection record by identifier. |

### Service operations

| `ApiService` function | HTTP request | Function |
|---|---|---|
| `service_employee(data)` | `POST service_userdetails/create` | Creates a service employee. |
| `service_employee_list()` | `GET service_userdetails/getlist` | Lists service employees. |
| `employee_delete(data)` | `POST service_userdetails/delete` | Deletes a service employee. |
| `employee_edit(data)` | `POST service_userdetails/edit` | Updates a service employee. |
| `agent_attendence()` | `GET service_attendance/getlist` | Lists service-agent attendance. |
| `service_activity(data)` | `POST service_activity/create` | Creates a service activity. |
| `service_activity_list()` | `GET service_activity/getlist` | Lists service activities. |
| `service_activity_delete(data)` | `POST service_activity/delete` | Deletes a service activity. |
| `service_activity_edit(data)` | `POST service_activity/edit` | Updates a service activity. |
| `service_employee_activity(data)` | `POST service_employee_activity_allocation/create` | Assigns an activity to a service employee. |
| `service_employee_activity_delete(data)` | `POST service_employee_activity_allocation/delete` | Removes an employee activity assignment. |
| `service_employee_activity_getlist(data)` | `POST service_employee_activity_allocation/fetch_allocation` | Fetches employee activity allocations. |
| `getBranchList()` | `GET mod/kyc/branch_code` | Fetches branch codes from the KYC route. |
| `getbreak_down()` | `GET breakdown_data_management/getlist` | Lists breakdown records. |
| `breakdown_data_details(data)` | `POST breakdown_data_management/fetch_job_id` | Fetches breakdown details for the supplied job data. |
| `fetch_iso_number(data)` | `POST service_userdetails/fetch_iso_number` | Fetches an ISO number for the supplied data. |
| `fetch_branch_address(data)` | `POST service_userdetails/fetch_branch_address` | Fetches a branch address. |
| `fetch_breakdown_job_detail(data)` | `POST service_userdetails/fetch_breakdown_job_detail` | Fetches breakdown job details. |
| `fetch_area_breakdown(data)` | `POST service_userdetails/fetch_area_breakdown` | Fetches breakdown data by area. |

### Error logs and device data

| `ApiService` function | HTTP request | Function |
|---|---|---|
| `error_log_with_job_no(data)` | `POST activity/check_error_log_job_no` | Checks error-log data for a job number. |
| `liftwell_data_delete(data)` | `POST activity/delete_lift_well_data` | Deletes lift-well data. |
| `liftwell_data_delete_error_log(data)` | `POST activity/check_error_log_job_no_delete` | Checks error-log data before deletion. |

### Timesheets

| `ApiService` function | HTTP request | Function |
|---|---|---|
| `time_sheet(data)` | `POST operation-timesheet/getTimeSheetForAdmin` | Fetches admin timesheet data. |
| `time_sheet_ercTrainee(data)` | `POST operation-timesheet/get_erec_ts_admin` | Fetches admin timesheet data for EREC trainees. |
| `updateWorkTimeSheetAction(data)` | `POST operation-timesheet/workTimeSheetAction` | Submits an operation timesheet action. |
| `updateWorkTimeSheetErcTrainee(data)` | `POST operation-timesheet/ts_erc_workTimeSheetAction` | Submits an EREC trainee timesheet action. |

### Materials and job locations

| `ApiService` function | HTTP request | Function |
|---|---|---|
| `materialByJobNo(data)` | `POST joininspection/fetch_materialid_list` | Fetches material IDs associated with a job. |
| `removeMaterial(data)` | `POST joininspection/create_material_mongo` | Records a material removal. |
| `revertMaterial(data)` | `POST joininspection/revert_material_mongo` | Reverts a material change. |
| `getRemovedMaterial(data)` | `POST joininspection/get_created_material_mongo` | Fetches recorded/removed material data. |
| `getJobsLocationDetails()` | `GET` *(base URL only)* | Requests job-location details, but the client currently supplies no route after `apiUrl`. |
| `updateJobsLocation(data)` | `POST` *(base URL only)* | Submits job-location data, but the client currently supplies no route after `apiUrl`. |

### IoT branches and ADHO access

| `ApiService` function | HTTP request | Function |
|---|---|---|
| `addBranch(data)` | `POST iot_branch_code/create` | Creates an IoT branch code. |
| `editBranch(data)` | `POST iot_branch_code/edit` | Updates an IoT branch code. |
| `getBranch()` | `GET iot_branch_code/getlist` | Lists IoT branch codes. |
| `deleteBranch(data)` | `POST iot_branch_code/delete` | Deletes an IoT branch code. |
| `listAdhoAccess(page, limit, searchQR?)` | `GET opr-phase2/adho-access/get_all_adho_access?page=…&limit=…&searchKey=…` | Lists ADHO access records with pagination and optional search text. |
| `saveAdhoAccess(data)` | `POST opr-phase2/adho-access/create_adho_access` | Creates an ADHO access record. |
| `updateAdhoAccess(adhoId, data)` | `PUT opr-phase2/adho-access/update_adho_access/{adhoId}` | Updates an ADHO access record. |
| `deleteAdhoAccess(id)` | `DELETE opr-phase2/adho-access/delete_adho_access/{id}` | Deletes an ADHO access record. |
| `getAdhoAccessById(id)` | `GET opr-phase2/adho-access/get_adho_access/{id}` | Fetches one ADHO access record. |

## Non-HTTP helper

| Function | What it does |
|---|---|
| `backNavigation()` | Calls Angular `Location.back()` to navigate to the previous client-side location; it does not call the API. |
