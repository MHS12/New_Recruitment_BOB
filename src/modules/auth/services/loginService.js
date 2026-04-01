import { nodeApi } from "../../../core/service/apiService"; // reuse axios instances + interceptors
import { toast } from "react-toastify";
import { mapUserApiToState } from "../mappers/user.mapper";
import { setPrivileges, setUser } from "../../../app/providers/userSlice";

const loginApi = {
  recruiterLogin: (email, password) =>
    nodeApi.post("/recruiter-auth/recruiter-login", { email, password }),
  getRecruiterDetails: () => nodeApi.get(`/getdetails/user`),
  resendVerification: (user_id) =>
    nodeApi.post("/recruiter-auth/recruiter-resend-verification", { user_id }),
  forgotPassword: (email) =>
    nodeApi.post(`/recruiter-auth/recruiter-forgot-password?email=${email}`),
};

export const handlePrivileges = async (dispatch, navigate) => {
  const userApiRes = await loginApi.getRecruiterDetails();
  dispatch(setUser(mapUserApiToState(userApiRes)));
  dispatch(setPrivileges(userApiRes.preveileges));

  const privileges = userApiRes.preveileges || {};

  if (privileges.Admin) {
    navigate("/users", { replace: true });
  } else if (privileges["JobPostings"]) {
    navigate("/job-posting", { replace: true });
  } else if (privileges["Candidate Pool"] || privileges["Compensation Pool"]) {
    navigate("/candidate-workflow", { replace: true });
  } else if (privileges.Verification) {
    navigate("/candidate-verification", { replace: true });
  } else if (privileges.Interview) {
    navigate("/candidate-interviewer", { replace: true });
  } else if (privileges["Committee Management"]) {
    navigate("/interviewpanel", { replace: true });
  } else if (privileges["Requisition Approval"]) {
    navigate("/requisition-requests", { replace: true });
  } else {
    toast.error("No access assigned to this user");
  }
};

export default loginApi;
