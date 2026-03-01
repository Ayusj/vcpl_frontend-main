import React, { useEffect } from "react";
import { Formik } from "formik";
import ReactDOM from "react-dom";
import MultiSelect from "../../components/MultiSelect";

const RegisterUser = ({
  visible,
  onClose,
  clickOutside,
  schema,
  handleSubmits,
  isEdit,
  editData,
  permissions,
}) => {
  if (!visible) return null;

  const handleOnClose = (e) => {
    if (clickOutside) {
      if (e.target.id === "modal-container2") onClose();
    }
  };

  const editDatas = editData;

  const initialValues = {
    username: "",
    email: "",
    full_name: "",
    password: "",
    permissions: [],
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
                  <p className="fieldTitle">Users Detail</p>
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
                        name="full_name"
                        id="full_name"
                        placeholder="Full Name*"
                        // disabled={isView}
                        onChange={fields.handleChange}
                        value={fields.values.full_name}
                        onBlur={fields.handleBlur}
                      />
                      <p className="danger">
                        {fields.touched.full_name && fields.errors.full_name}
                      </p>
                    </div>
                    <div className="flex flex-col">
                      <input
                        type="text"
                        name="username"
                        id="username"
                        placeholder="Username*"
                        // disabled={isView}
                        onChange={fields.handleChange}
                        onBlur={fields.handleBlur}
                        value={fields.values.username}
                      />
                      <p className="danger">
                        {fields.touched.username && fields.errors.username}
                      </p>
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
                      <p className="danger">
                        {fields.touched.email && fields.errors.email}
                      </p>
                    </div>
                    <div className="flex flex-col">
                      <input
                        type="text"
                        name="password"
                        id="password"
                        placeholder="Password"
                        // disabled={isView}
                        onChange={fields.handleChange}
                        onBlur={fields.handleBlur}
                        value={fields.values.password}
                      />
                      <p className="danger">
                        {fields.touched.password && fields.errors.password}
                      </p>
                    </div>
                    {/* <div className="flex flex-col col-span-full">
                      <MultiSelect options={permissions} />
                    </div> */}
                    <div className="flex flex-col col-span-full">
                      <MultiSelect
                        options={permissions}
                        value={fields.values.permissions} // 👈 important
                        onChange={(ids) =>
                          fields.setFieldValue("permissions", ids)
                        }
                      />
                    </div>
                  </div>
                  <div className=" w-[150px]">
                    <button
                      className="btn h-8"
                      type="submit"
                      onClick={fields.handleSubmit}
                    >
                      Submit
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

export default RegisterUser;
