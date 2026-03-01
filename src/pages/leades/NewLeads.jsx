import React, { useEffect } from "react";
import { Formik } from "formik";
import ReactDOM from "react-dom";

const NewLeads = ({
  visible,
  onClose,
  clickOutside,
  schema,
  handleSubmits,
  isEdit,
  editData
}) => {
  if (!visible) return null;

  const handleOnClose = (e) => {
    if (clickOutside) {
      if (e.target.id === "modal-container2") onClose();
    }
  };

  const editDatas = editData

  const initialValues = {
    company_name: "",
    owner: "",
    email: "",
    phone: "",
    website: "",
    location: "",
    founding_year: "",
    funding_status: "",
    segment: "",
    poc: "",
    poc_email: "",
    notes: "",
    project_code: "",
    status: "",
    // priority: "",
  };

  return ReactDOM.createPortal(
    <div
      id="modal-container2"
      onClick={handleOnClose}
      className="overflow-y-auto fixed w-screen inset-0 z-[9999] bg-black bg-opacity-80 backdrop-blur-sm flex justify-center items-center"
    >
      {/* Body Wrapper */}
      <Formik
        initialValues={isEdit ? editDatas : initialValues}
        validationSchema={schema}
        onSubmit={(values) => {
          handleSubmits(values);
        }}
      >
        {(fields) => {
          return (
            <div className="bg-[#1e293b] rounded-[10px] shadow-xl">
              <div className="flex justify-between px-[18px] pt-[20px] ">
                <div className="">
                  <p className="fieldTitle">Leads Detail</p>
                </div>
                <button
                  className="flex justify-center"
                  onClick={onClose}
                  title="close"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M10 20C15.5228 20 20 15.5228 20 10C20 4.47715 15.5228 0 10 0C4.47715 0 0 4.47715 0 10C0 15.5228 4.47715 20 10 20Z"
                      fill="#E1262A"
                    />
                    <path
                      d="M7.33789 7.33789L12.4297 12.4297"
                      stroke="white"
                      strokeWidth="1.45866"
                      strokeLinecap="round"
                    />
                    <path
                      d="M7.33789 12.4297L12.4297 7.33792"
                      stroke="white"
                      strokeWidth="1.45866"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </div>
              <div className="px-[18px] py-5 max-w-full overflow-y-auto max-h-[500px]">
                <div className="bg-[#1e293b] max-w-[1130px] flex flex-col  justify-center">
                  <div className="grid sm:grid-cols-4 ss:grid-cols-3 grid-cols-2 mb-8 gap-5">
                    <div className="flex flex-col">
                      <input
                        type="text"
                        name="company_name"
                        id="company_name"
                        placeholder="Company Name*"
                        // disabled={isView}
                        onChange={fields.handleChange}
                        value={fields.values.company_name}
                        onBlur={fields.handleBlur}
                      />
                      <p className='danger'>{fields.touched.company_name && fields.errors.company_name}</p>
                    </div>
                    <div className="flex flex-col">
                      <input
                        type="text"
                        name="owner"
                        id="owner"
                        placeholder="Owner*"
                        // disabled={isView}
                        onChange={fields.handleChange}
                        onBlur={fields.handleBlur}
                        value={fields.values.owner}
                      />
                      {/* <p className='danger'>{fields.touched.owner && fields.errors.owner}</p> */}
                    </div>
                    <div className="flex flex-col">
                      <input
                        type="text"
                        name="email"
                        id="email"
                        placeholder="Email"
                        // disabled={isView}
                        onChange={fields.handleChange}
                        onBlur={fields.handleBlur}
                        value={fields.values.email}
                      />
                      {/* <p className='danger'>{fields.touched.email && fields.errors.email}</p> */}
                    </div>
                    <div className="flex flex-col">
                      <input
                        type="text"
                        name="phone"
                        id="phone"
                        placeholder="Phone"
                        // disabled={isView}
                        onChange={fields.handleChange}
                        onBlur={fields.handleBlur}
                        value={fields.values.phone}
                      />
                      {/* <p className='danger'>{fields.touched.phone && fields.errors.phone}</p> */}
                    </div>
                    <div className="flex flex-col">
                      <select
                        className=""
                        name="status"
                        id="status"
                        // disabled={isView}
                        value={fields.values.status}
                        onChange={fields.handleChange}
                        onBlur={fields.handleBlur}
                      >
                        <option value="">Select Status</option>
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="qualified">Qualified</option>
                        <option value="pi_shared">PI Shared</option>
                        <option value="sampling">Proposal</option>
                        <option value="won">Won</option>
                        <option value="lost">Lost</option>
                      </select>
                      {/* <p className="danger">{fields.touched.status && fields.errors.status}</p> */}
                    </div>
                    <div className="flex flex-col">
                      <input
                        type="text"
                        name="location"
                        id="location"
                        placeholder="Location"
                        // disabled={isView}
                        onChange={fields.handleChange}
                        onBlur={fields.handleBlur}
                        value={fields.values.location}
                      />
                      {/* <p className='danger'>{fields.touched.location && fields.errors.location}</p> */}
                    </div>
                    <div className="flex flex-col">
                      <input
                        type="text"
                        name="segment"
                        id="segment"
                        placeholder="Segment"
                        // disabled={isView}
                        onChange={fields.handleChange}
                        onBlur={fields.handleBlur}
                        value={fields.values.segment}
                      />
                      {/* <p className='danger'>{fields.touched.segment && fields.errors.segment}</p> */}
                    </div>
                    <div className="flex flex-col">
                      <input
                        type="text"
                        name="project_code"
                        id="project_code"
                        placeholder="Project Code"
                        // disabled={isView}
                        onChange={fields.handleChange}
                        onBlur={fields.handleBlur}
                        value={fields.values.project_code}
                      />
                      {/* <p className='danger'>{fields.touched.project_code && fields.errors.project_code}</p> */}
                    </div>
                    <div className="col-span-full">
                      <div className="flex flex-col">
                        <textarea
                          type="text"
                          name="notes"
                          id="notes"
                          placeholder="Notes"
                          //   disabled={isView}
                          onChange={fields.handleChange}
                          onBlur={fields.handleBlur}
                          value={fields.values.notes}
                        />
                        {/* <p className='danger'>{fields.touched.notes && fields.errors.notes}</p> */}
                      </div>
                    </div>
                  </div>
                  <div className=" w-[150px]">
                    <button
                      className="btn"
                      type="submit"
                      onClick={fields.handleSubmit}
                    >
                      Save
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        }}
      </Formik>
    </div>,
    document.body, // Ensure the modal is rendered at the root level of the document
  );
};

export default NewLeads;
