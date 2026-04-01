import { api, formDataApi, getClient } from "../../../core/service/apiService";

const jobPositionApiService = {
  getPositionsByRequisition: (requisitionId) =>
    api.get(
      `/recruiter/job-positions/get-job-position-by-requisition/${requisitionId}`
    ),

  getPositionById: (positionId) =>
    api.get(
      `/recruiter/job-positions/get-job-position-by-id/${positionId}`
    ),

  /** ✅ multipart/form-data */
  createPosition: ({ dto, indentFile }) => {
    const formData = new FormData();

    formData.append(
      "jobPositionsDTO",
      new Blob([JSON.stringify(dto)], { type: "application/json" })
    );

    if (indentFile) {
      formData.append("indentFile", indentFile);
    }

    return api.post(
      "/recruiter/job-positions/create-job-position",
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
      }
    );
  },


  updatePosition: ({ dto, indentFile }) => {
    const formData = new FormData();

    // REQUIRED by backend
    formData.append(
      "jobPositionsDTO",
      new Blob([JSON.stringify(dto)], { type: "application/json" })
    );

    // optional
    if (indentFile) {
      formData.append("indentFile", indentFile);
    }

    return api.post(
      "/recruiter/job-positions/update-job-position",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          "X-Client": getClient,
        },
      }
    );
  },


  deletePositionById: (positionId) =>
    api.delete(
      `/recruiter/job-positions/delete-job-position-by-id/${positionId}`
    ),


  getRequisitionById: (id) => api.get(`/recruiter/job-requisitions/${id}`),

  downloadTemplate: () => api.get("/recruiter/job-positions/download-template", { responseType: 'blob' }),


  bulkImport: (requisitionId, file) => {
    const formData = new FormData();
    formData.append("file", file);

    return api.post(
      `/recruiter/job-positions/create-bulk-positions/${requisitionId}`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          "X-Client": getClient,
        }
      }
    );
  },


  // CANDIDATE SCREENING APIs
  getRequisitions: (name = "") =>
    api.get("/recruiter/job-requisitions/get-requisitions", {
      params: { name },
      headers: { "X-Client": getClient }
    }),

  getPositionsByReqId: ({ requisitionId, searchText = "" }) =>
    api.get("/recruiter/job-positions/get-positions", {
      params: { requisitionId, searchText },
      headers: { "X-Client": getClient },
    }),

  getCandidatesByPosition: (payload) =>
    api.post(
      "/recruiter/candidate-screening/get-candidate-details",
      payload,
      {
        headers: { "X-Client": getClient },
      }
    ),

  getScreeningCommitteeStatus: (applicationId) =>
    api.get(
      `/recruiter/document-verification/get-screening-committee/${applicationId}`,
      {
        headers: {
          "X-Client": getClient,
        },
      }
    ),


  getZonalDocumentStatus: (applicationId) =>
    api.get(
      `/recruiter/zonal-verification/documents/${applicationId}`,
      {
        headers: {
          "X-Client": getClient,
        },
      }
    ),


  saveScreeningDecision: (payload) =>
    api.post(
      "/recruiter/document-verification/save-screening-committee/verify",
      payload,
      {
        headers: { "X-Client": getClient },
      }
    ),

  saveCandidateDiscrepancyDetails(payload) {
    return api.post(
      "/recruiter/candidate-screening/save-candidate-discrepancy-details",
      payload,
      {
        headers: {
          "X-Client": getClient,
        },
      }
    );
  },











  submitOverallZonalVerification(payload) {
    return api.post(
      "/recruiter/zonal-verification/submit-overall-verification",
      payload
    );
  },



  verifyZonalDocument(payload) {
    return api.post(
      "/recruiter/zonal-verification/verify-document",
      payload,
      {
        headers: {
          "X-Client": getClient,
        }
      }
    );
  },


  updateZonalAbsent(applicationId, isAbsent) {
    return api.post(
      `/recruiter/zonal-verification/update-absent-status`,
      null,
      {
        params: { applicationId, isAbsent },
        headers: {
          "X-Client": getClient,
        }
      }
    );
  },

  getCandidateDiscrepancyDetails(applicationId) {
    return api.get(
      "/recruiter/candidate-screening/get-candidate-discrepancy-details",
      {
        params: { applicationId },
        headers: {
          "X-Client": getClient,
        },
      }
    );
  },

  downloadInterviewScheduleTemplate: (positionId) =>
    api.get(
      `/recruiter/interview-scheduling/download-template/${positionId}`,
      {
        responseType: "blob",
        headers: {
          "X-Client": getClient,
        },
      }
    ),

  bulkScheduleInterviews: ({ file, applicationIds, positionId }) => {
    const formData = new FormData();

    // file (xlsx)
    formData.append("file", file);

    // model object → must be JSON blob
    formData.append(
      "model",
      new Blob(
        [
          JSON.stringify({
            applicationIds,
            positionId,
          }),
        ],
        { type: "application/json" }
      )
    );

    return api.post(
      "/recruiter/interview-scheduling/bulk-schedule",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          "X-Client": getClient,
        },
      }
    );
  },

  downloadCandidateDetails: (payload) =>
    api.post(
      "/recruiter/candidate-details/download",
      payload,
      {
        responseType: "blob",
        headers: {
          "X-Client": getClient,
        },
      }
    ),

  getL1Requisitions: ({ year, search, page, size, statuses }) =>
    api.get("/recruiter/job-requisitions/l1-requisitions", {
      params: { year, search, page, size, statuses },
      headers: { "X-Client": getClient, }
    }),
  getL2Requisitions: ({ year, search, page, size, statuses }) =>
    api.get("/recruiter/job-requisitions/l2-requisitions", {
      params: { year, search, page, size, statuses },
      headers: { "X-Client": getClient, }
    }),
  getRequisitionApprovalHistory: (requisitionId) =>
    api.get(
      `/recruiter/workflow-approval/get-requisition-approval-history/${requisitionId}`,
      {
        headers: {
          "X-Client": getClient,
        },
      }
    ),
  approveRequisitions: ({ ids, postingStatus, comments }) =>
    api.post(
      "/recruiter/job-requisitions/approve-job-requisitions",
      {
        jobRequisitionIds: ids,
        postingStatus,
        comments
      },
      {
        headers: {
          "X-Client": getClient,
        }
      }
    ),

  sendToOfferPool(applicationIds) {
    return api.post(
      "/recruiter/candidate-offer/send-to-offer-pool",
      applicationIds,
      {
        headers: {
          "X-Client": getClient,
        },
      }
    );
  },

  getOffersByPosition(positionId) {
    return api.get(`/recruiter/candidate-offer/get-offers/${positionId}`, {
      headers: {
        "X-Client": getClient,
      }
    });
  },

  downloadRankListExcel: (offerIds) => {
    return api.post(
      "/recruiter/candidate-offer/download-offers-excel",
      offerIds,
      {
        headers: {
          "X-Client": getClient,
        },
        responseType: "blob", // VERY IMPORTANT
      }
    );
  },

  uploadRanksExcel: (file) => {
    const formData = new FormData();
    formData.append("file", file);

    return formDataApi.post(
      "/recruiter/candidate-offer/upload-ranks-excel",
      formData,
      {
        headers: {
          "X-Client": getClient,
        },
      }
    );
  },

  sendOffer(payload) {
    return api.post("/recruiter/candidate-offer/send-offer", payload);
  },
};

export default jobPositionApiService;
