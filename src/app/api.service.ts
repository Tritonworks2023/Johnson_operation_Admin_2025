import { Inject, Injectable } from "@angular/core";
import { HttpClient, HttpHeaders, HttpRequest } from "@angular/common/http";
import { Location } from "@angular/common";
import { environment } from "../environments/environment";
import { SESSION_STORAGE, StorageService } from "ngx-webstorage-service";

@Injectable({
  providedIn: "root",
})
export class ApiService {
  [x: string]: any;
  apiUrl = environment.apiUrl;
  imgUrl = environment.imageURL;
  constructor(private http: HttpClient, private location: Location, @Inject(SESSION_STORAGE) private storage: StorageService) {}

  private authHeaders(): HttpHeaders {
    const userRole = this.storage.get("user_typess");
    if (!userRole || userRole.toLowerCase() === "admin") {
      return new HttpHeaders();
    }

    const userDetails = this.storage.get("user_details");
    let headers = new HttpHeaders();

    if (userDetails?.accessToken) {
      headers = headers.set("Authorization", `Bearer ${userDetails.accessToken}`);
    }
    if (userDetails?.device_id) {
      headers = headers.set("x-device-id", userDetails.device_id);
    }

    return headers;
  }

  private authRequestOptions() {
    return { headers: this.authHeaders() };
  }

  ////User type API//////
  user_type_list() {
    return this.http.get(this.apiUrl + "usertype/admin/getlist");
  }
  user_type_insert(data) {
    return this.http.post(this.apiUrl + "usertype/create", data);
  }
  user_type_edit(data) {
    return this.http.post(this.apiUrl + "usertype/edit", data);
  }
  user_type_delete(data) {
    return this.http.post(this.apiUrl + "usertype/admin_delete", data);
  }
  user_type_filter_date(data) {
    return this.http.post(this.apiUrl + "usertype/filter_date", data);
  }

  //////////////

  ////Service Management API//////
  service_list() {
    return this.http.get(this.apiUrl + "service_management/getlist");
  }
  service_insert(data) {
    return this.http.post(this.apiUrl + "service_management/create", data);
  }
  service_edit(data) {
    return this.http.post(this.apiUrl + "service_management/edit", data);
  }
  service_delete(data) {
    return this.http.post(
      this.apiUrl + "service_management/admin_delete",
      data
    );
  }
  service_filter_date(data) {
    return this.http.post(this.apiUrl + "service_management/filter_date", data);
  }

  //////////////

  ////Field Management API//////
  Field_list() {
    return this.http.get(this.apiUrl + "field_management/getlist");
  }
  Field_insert(data) {
    return this.http.post(this.apiUrl + "field_management/create", data);
  }
  Field_edit(data) {
    return this.http.post(this.apiUrl + "field_management/edit", data);
  }
  Field_delete(data) {
    return this.http.post(this.apiUrl + "field_management/admin_delete", data);
  }
  Field_filter_date(data) {
    return this.http.post(this.apiUrl + "field_management/filter_date", data);
  }
  Field_list_by_group(data) {
    return this.http.post(
      this.apiUrl + "field_management/getlist_by_group_id",
      data
    );
  }

  Field_list_by_sub_group(data) {
    return this.http.post(
      this.apiUrl + "field_management/getlist_by_sub_group_id",
      data
    );
  }

  //////////////

  ////Active Details Management API//////
  activedetail_list() {
    return this.http.get(
      this.apiUrl + "activedetail_management/getlist",
      this.authRequestOptions()
    );
  }
  activedetail_insert(data) {
    return this.http.post(this.apiUrl + "activedetail_management/create", data);
  }
  activedetail_edit(data) {
    return this.http.post(this.apiUrl + "activedetail_management/edit", data);
  }
  activedetail_delete(data) {
    return this.http.post(
      this.apiUrl + "activedetail_management/admin_delete",
      data
    );
  }
  activedetail_filter_date(data) {
    return this.http.post(
      this.apiUrl + "activedetail_management/filter_date",
      data
    );
  }

  ////Job Management API//////
  jobdetail_list() {
    return this.http.get(this.apiUrl + "job_no_managment/getlist");
  }
  jobdetail_insert(data) {
    return this.http.post(this.apiUrl + "job_no_managment/create", data);
  }
  jobdetail_edit(data) {
    return this.http.post(this.apiUrl + "job_no_managment/edit", data);
  }
  jobdetail_delete(data) {
    return this.http.post(this.apiUrl + "job_no_managment/admin_delete", data);
  }
  jobdetail_filter_date(data) {
    return this.http.post(this.apiUrl + "job_no_managment/filter_date", data);
  }

  jobdetail_fetch_by_id(data) {
    return this.http.post(this.apiUrl + "job_no_managment/fetch_by_id", data);
  }

  ////Group Management API//////
  groupdetail_list() {
    return this.http.get(this.apiUrl + "group_detail_managment/getlist");
  }
  groupdetail_insert(data) {
    return this.http.post(this.apiUrl + "group_detail_managment/create", data);
  }
  groupdetail_edit(data) {
    return this.http.post(this.apiUrl + "group_detail_managment/edit", data);
  }
  groupdetail_delete(data) {
    return this.http.post(
      this.apiUrl + "group_detail_managment/admin_delete",
      data
    );
  }
  groupdetail_filter_date(data) {
    return this.http.post(
      this.apiUrl + "group_detail_managment/filter_date",
      data
    );
  }

  groupdetail_fetch_by_id(data) {
    return this.http.post(
      this.apiUrl + "group_detail_managment/fetch_by_id",
      data
    );
  }
  groupdetail_rearrange() {
    return this.http.get(this.apiUrl + "group_detail_managment/reload_data");
  }

  groupdetail_list_subgroup() {
    return this.http.get(
      this.apiUrl + "new_group_detail_managment/groupdetail_list_subgroup1"
    );
  }

  fielddetail_rearrange(data) {
    return this.http.post(this.apiUrl + "field_management/reload_data", data);
  }

  ////Sub Group Management API//////
  sub_groupdetail_list() {
    return this.http.get(this.apiUrl + "sub_group_detail_managment/getlist");
  }
  sub_groupdetail_insert(data) {
    return this.http.post(
      this.apiUrl + "sub_group_detail_managment/create",
      data
    );
  }
  sub_groupdetail_edit(data) {
    return this.http.post(
      this.apiUrl + "sub_group_detail_managment/edit",
      data
    );
  }
  sub_groupdetail_delete(data) {
    return this.http.post(
      this.apiUrl + "sub_group_detail_managment/admin_delete",
      data
    );
  }
  sub_groupdetail_filter_date(data) {
    return this.http.post(
      this.apiUrl + "sub_group_detail_managment/filter_date",
      data
    );
  }

  sub_groupdetail_fetch_by_id(data) {
    return this.http.post(
      this.apiUrl + "sub_group_detail_managment/fetch_by_id",
      data
    );
  }

  ////Data Entry Detail/////

  data_entry_detail_list() {
    return this.http.get(this.apiUrl + "data_store_management/getlist");
  }

  fetch_entry_detail_list(data) {
    return this.http.post(
      this.apiUrl + "data_store_management/fetch_data",
      data
    );
  }

  entry_detail_delete(data) {
    return this.http.post(
      this.apiUrl + "data_store_management/admin_delete",
      data
    );
  }

  fetch_entry_detail_activity_list(data) {
    return this.http.post(
      this.apiUrl + "data_store_management/activity_list",
      data
    );
  }

  fetch_data_admin(data) {
    return this.http.post(
      this.apiUrl + "data_store_management/fetch_data_admin",
      data,
      this.authRequestOptions()
    );
  }

  fetch_data_admin_form2(data) {
    return this.http.post(
      this.apiUrl + "data_store_management/fetch_data_admin_form2",
      data
    );
  }

  fetch_address(data) {
    return this.http.post(
      this.apiUrl + "job_no_managment/fetch_address",
      data,
      this.authRequestOptions()
    );
  }

  getlist_userdetail() {
    return this.http.get(
      this.apiUrl + "user_management/getlist",
      this.authRequestOptions()
    );
  }
  getuserdetailInOracle(data:any) {
    return this.http.post(this.apiUrl + "user_management/search_opr_employee", data);
  }
  userdetail_insert(data) {
    return this.http.post(this.apiUrl + "user_management/create", data);
  }
  userdetail_edit(data) {
    return this.http.post(this.apiUrl + "user_management/edit", data);
  }
  userdetail_delete(data) {
    return this.http.post(this.apiUrl + "user_management/admin_delete", data);
  }
  userdetail_filter_date(data) {
    return this.http.post(this.apiUrl + "user_management/filter_date", data);
  }

  fetch_userdetail(data) {
    return this.http.post(
      this.apiUrl + "user_management/getlist_fetch_id",
      data
    );
  }

  /////// Audit Manager /////

  audit_getlist_userdetail() {
    return this.http.get(this.apiUrl + "audit_user_management/getlist");
  }
  audit_userdetail_insert(data) {
    return this.http.post(this.apiUrl + "audit_user_management/create", data);
  }
  audit_userdetail_edit(data) {
    return this.http.post(this.apiUrl + "audit_user_management/edit", data);
  }
  audit_userdetail_delete(data) {
    return this.http.post(
      this.apiUrl + "audit_user_management/admin_delete",
      data
    );
  }
  audit_userdetail_filter_date(data) {
    return this.http.post(
      this.apiUrl + "audit_user_management/filter_date",
      data
    );
  }

  audit_userdetail_login(data) {
    return this.http.post(
      this.apiUrl + "audit_user_management/mobile/login_page",
      data,
      this.authRequestOptions()
    );
  }

  ////// Tab Details////
  tab_getlist_userdetail() {
    return this.http.get(this.apiUrl + "tab_usermanager/getlist");
  }
  tab_userdetail_insert(data) {
    return this.http.post(this.apiUrl + "tab_usermanager/create", data);
  }
  tab_userdetail_edit(data) {
    return this.http.post(this.apiUrl + "tab_usermanager/edit", data);
  }
  tab_userdetail_delete(data) {
    return this.http.post(this.apiUrl + "tab_usermanager/admin_delete", data);
  }
  tab_userdetail_filter_date(data) {
    return this.http.post(this.apiUrl + "tab_usermanager/filter_date", data);
  }

  ////Attendance Details Management API//////
  attendance_list(data: any) {
    let endPoint = this.apiUrl + `attendance/getlist?fromDate=${data.fromDate}&toDate=${data.toDate}`
    if (Array.isArray(data.BRCODE)) {
      for (let code of data.BRCODE) {
        endPoint += `&BRCODE=${code}`;
      }
    } else if (data.BRCODE) {
      endPoint += `&BRCODE=${data.BRCODE}`;
    }
    return this.http.get(endPoint, this.authRequestOptions());
  }
  attendance_insert(data) {
    return this.http.post(this.apiUrl + "attendance/create", data);
  }
  attendance_edit(data) {
    return this.http.post(this.apiUrl + "attendance/edit", data);
  }
  attendance_delete(data) {
    return this.http.post(this.apiUrl + "attendance/admin_delete", data);
  }

    note_delete(data) {
    return this.http.post(this.apiUrl + "flashmessage/delete", data);
  }
  attendance_filter_date(data) {
    return this.http.post(this.apiUrl + "attendance/filter_date", data);
  }

  ////Job Management API//////
  Joint_inspection_jobdetail_list() {
    return this.http.get(
      this.apiUrl + "joininspection/getlist",
      this.authRequestOptions()
    );
  }
  Joint_inspection_jobdetail_insert(data) {
    return this.http.post(this.apiUrl + "joininspection/create", data);
  }
  Joint_inspection_jobdetail_edit(data) {
    return this.http.post(this.apiUrl + "joininspection/edit", data);
  }
  Joint_inspection_jobdetail_delete(data) {
    return this.http.post(this.apiUrl + "joininspection/admin_delete", data);
  }
  Joint_inspection_jobdetail_filter_date(data) {
    return this.http.post(this.apiUrl + "joininspection/filter_date", data);
  }

  Joint_inspection_jobdetail_fetch_by_id(data) {
    return this.http.post(this.apiUrl + "joininspection/fetch_by_id", data);
  }

  Joint_inspection_jobdetail_fetch_by_job(data) {
    return this.http.post(this.apiUrl + "joininspection/fetch_by_job", data);
  }

  Joint_inspection_jobdetail_sub_group_list(data) {
    return this.http.post(
      this.apiUrl + "joininspection/getlist_subgroup_list",
      data
    );
  }

  ///////Oracle Data /////

  ////New Group Management API//////
  new_groupdetail_list() {
    return this.http.get(
      this.apiUrl + "new_group_detail_managment/getlist",
      this.authRequestOptions()
    );
  }

  fetch_data_activity() {
    return this.http.get(
      this.apiUrl + "new_group_detail_managment/fetch_data_activity"
    );
  }

  Joint_inspection_jobdetail_list_two() {
    return this.http.get(this.apiUrl + "joininspection/getlist_two");
  }

  update_join_key_data(data) {
    return this.http.post(this.apiUrl + "joininspection/update_status", data);
  }

  pull_and_upload_datas(data) {
    return this.http.post(
      this.apiUrl + "new_group_detail_managment/pull_and_upload_datas",
      data
    );
  }

  new_groupdetail_insert(data) {
    return this.http.post(
      this.apiUrl + "new_group_detail_managment/create",
      data
    );
  }
  new_groupdetail_edit(data) {
    return this.http.post(
      this.apiUrl + "new_group_detail_managment/edit",
      data
    );
  }
  new_groupdetail_delete(data) {
    return this.http.post(
      this.apiUrl + "new_group_detail_managment/admin_delete",
      data
    );
  }
  new_groupdetail_filter_date(data) {
    return this.http.post(
      this.apiUrl + "new_group_detail_managment/filter_date",
      data
    );
  }

  new_groupdetail_fetch_by_id(data) {
    return this.http.post(
      this.apiUrl + "new_group_detail_managment/fetch_by_id",
      data
    );
  }
  new_groupdetail_rearrange() {
    return this.http.get(
      this.apiUrl + "new_group_detail_managment/reload_data"
    );
  }

  new_groupdetail_list_subgroup() {
    return this.http.get(
      this.apiUrl + "new_group_detail_managment/groupdetail_list_subgroup"
    );
  }

  ////Form 3 //////
  tab_chqcollection_list() {
    return this.http.get(this.apiUrl + "tab_form_three/getlist");
  }
  tab_chqcollection_insert(data) {
    return this.http.post(this.apiUrl + "tab_form_three/create", data);
  }
  tab_chqcollection_edit(data) {
    return this.http.post(this.apiUrl + "tab_form_three/edit", data);
  }
  tab_chqcollection_delete(data) {
    return this.http.post(this.apiUrl + "tab_form_three/admin_delete", data);
  }
  tab_chqcollection_filter_date(data) {
    return this.http.post(this.apiUrl + "tab_form_three/filter_date", data);
  }
  tab_chqcollection_fetch_by_id(data) {
    return this.http.post(this.apiUrl + "tab_form_three/fetch_by_id", data);
  }

  //service employee
  service_employee(data) {
    return this.http.post(this.apiUrl + "service_userdetails/create", data);
  }
  service_employee_list() {
    return this.http.get(this.apiUrl + "service_userdetails/getlist");
  }
  employee_delete(data) {
    return this.http.post(this.apiUrl + "service_userdetails/delete", data);
  }

  employee_edit(data) {
    return this.http.post(this.apiUrl + "service_userdetails/edit", data);
  }
  //attendance
  agent_attendence() {
    return this.http.get(this.apiUrl + "service_attendance/getlist");
  }

  //service_activity service_activity/create
  service_activity(data) {
    return this.http.post(this.apiUrl + "service_activity/create", data);
  }
  service_activity_list() {
    return this.http.get(this.apiUrl + "service_activity/getlist");
  }
  service_activity_delete(data) {
    return this.http.post(this.apiUrl + "service_activity/delete", data);
  }

  service_activity_edit(data) {
    return this.http.post(this.apiUrl + "service_activity/edit", data);
  }
  // service agent
  service_employee_activity(data) {
    return this.http.post(
      this.apiUrl + "service_employee_activity_allocation/create",
      data
    );
  }
  service_employee_activity_delete(data) {
    return this.http.post(
      this.apiUrl + "service_employee_activity_allocation/delete",
      data
    );
  }
  service_employee_activity_getlist(data) {
    return this.http.post(
      this.apiUrl + "service_employee_activity_allocation/fetch_allocation",
      data
    );
  }
  //location mapping
  getBranchList() {
    return this.http.get(
      this.apiUrl + "mod/kyc/branch_code",
      this.authRequestOptions()
    );
  }

  getBranchListByuserId() {
    const user_details = this.storage.get('user_details');
    const data = {
      JEMPNO: user_details?.emp_id
    }
    return this.http.post(
      this.apiUrl + "audit_user_management/getbranch",
      data,
      this.authRequestOptions()
    );
  }
  //break down
  getbreak_down() {
    return this.http.get(this.apiUrl + "breakdown_data_management/getlist");
  }


  getmessage(data) {
    return this.http.post(this.apiUrl + "flashmessage/list", data);
  }

  flashMessageCreate(data) {
    return this.http.post(this.apiUrl + "flashmessage/create", data);
  }

  breakdown_data_details(data) {
    return this.http.post(
      this.apiUrl + "breakdown_data_management/fetch_job_id",
      data
    );
  }

  fetch_iso_number(data) {
    return this.http.post(
      this.apiUrl + "service_userdetails/fetch_iso_number",
      data
    );
  }

  fetch_branch_address(data) {
    return this.http.post(
      this.apiUrl + "service_userdetails/fetch_branch_address",
      data
    );
  }

  fetch_breakdown_job_detail(data) {
    return this.http.post(
      this.apiUrl + "service_userdetails/fetch_breakdown_job_detail",
      data
    );
  }

  fetch_area_breakdown(data) {
    return this.http.post(
      this.apiUrl + "service_userdetails/fetch_area_breakdown",
      data
    );
  }

  ////Error Log//////

  error_log_with_job_no(data) {
    return this.http.post(
      this.apiUrl + "activity/check_error_log_job_no",
      data
    );
  }

  liftwell_data_delete(data) {
    return this.http.post(this.apiUrl + "activity/delete_lift_well_data", data);
  }

  liftwell_data_delete_error_log(data) {
    return this.http.post(
      this.apiUrl + "activity/check_error_log_job_no_delete",
      data
    );
  }

  clear_employee_deviceId() {
    return this.http.get(
      this.apiUrl + "user_management/operationUserClearDeviceID"
    );
  }

  clear_device_id_by_number(data) {
    return this.http.post(
      this.apiUrl + "user_management/clear_device_id_by_number",
      data
    );
  }

  time_sheet(data) {
    return this.http.post(
      this.apiUrl + "operation-timesheet/getTimeSheetForAdmin",
      data,
      this.authRequestOptions()
    );
  }

  time_sheet_ercTrainee(data:any) {
    return this.http.post(
      this.apiUrl + "operation-timesheet/get_erec_ts_admin",
      data,
      this.authRequestOptions()
    );
  }

  // Back Navigation

  backNavigation() {
    return this.location.back();
  }

  updateWorkTimeSheetAction(data:any){
     return this.http.post(this.apiUrl + "operation-timesheet/workTimeSheetAction", data);
  }

  updateWorkTimeSheetErcTrainee(data:any){
     return this.http.post(this.apiUrl + "operation-timesheet/ts_erc_workTimeSheetAction", data);
  }

  materialByJobNo(data:any) {
    return this.http.post(this.apiUrl + "joininspection/fetch_materialid_list",data);
  }

  removeMaterial(data:any) {
    return this.http.post(this.apiUrl + "joininspection/create_material_mongo",data);
  }

  revertMaterial(data:any) {
    return this.http.post(this.apiUrl + "joininspection/revert_material_mongo",data);
  }

  getRemovedMaterial(data:any) {
    return this.http.post(this.apiUrl + "joininspection/get_created_material_mongo",data);
  }

  getJobsLocationDetails() {
    return this.http.get(this.apiUrl + "");
  }

  updateJobsLocation(data:any) {
    return this.http.post(this.apiUrl + "",data);
  }

  addBranch(data:any){
    return this.http.post(this.apiUrl+'iot_branch_code/create',data);
  }
  editBranch(data:any){
    return this.http.post(this.apiUrl+'iot_branch_code/edit',data);
  }
  getBranch(){
    return this.http.get(this.apiUrl+'iot_branch_code/getlist');
  }
  deleteBranch(data:any){
    return this.http.post(this.apiUrl+'iot_branch_code/delete',data);
  }

  listAdhoAccess(page:any, limit:any, searchQR?: string) {
    let endPoint = this.apiUrl + 'opr-phase2/adho-access/get_all_adho_access' +'?page='+ page +'&limit='+ limit;
    if(searchQR){
      endPoint += '&searchKey=' + searchQR;
    }
    return this.http.get(endPoint);
  }
  saveAdhoAccess(data:any) {
    return this.http.post(this.apiUrl+'opr-phase2/adho-access/create_adho_access',data);
  }
  updateAdhoAccess(adhoId:any, data:any) {
    const endPoint = this.apiUrl + 'opr-phase2/adho-access/update_adho_access/' + adhoId;
    return this.http.put(endPoint,data);
  }
  deleteAdhoAccess(id:any) {
    const endPoint = this.apiUrl + 'opr-phase2/adho-access/delete_adho_access/' + id;
    return this.http.delete(endPoint); 
  }
  getAdhoAccessById(id:any) {
    let endPoint = this.apiUrl + 'opr-phase2/adho-access/get_adho_access/'+ id;
    return this.http.get(endPoint);
  }
  getUserDesignation() {
    return this.http.get(
      this.apiUrl + "user_management/designation_list",
      this.authRequestOptions()
    );
  }
}
