import React, { useEffect, useState } from "react";
import { useChangePasswordMutation } from "../../features/auth/AuthApiSlice";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectUserDetail } from "../../features/auth/AuthSlice";

const ChangePassword = () => {
  // const [getDeptList, { isLoading: detpLoad }] = useGetUsersListMutation();
  const [changePassword, { isLoading: loginLoad }] =
    useChangePasswordMutation();
  const navigate = useNavigate();
  const userDetails = useSelector(selectUserDetail)
  console.log(userDetails)

  const handleChangePassword = async () => {
    try {
      const res = await changePassword(fields.values);
      console.log(res);
      if (res?.data?.status_code === 200) {
        navigate("/dashboard");
      }
    } catch (error) {
      console.log(error);
    }
  };

  const schema = Yup.object({
    old_password: Yup.string().required("Please enter old password"),

    new_password: Yup.string()
      .required("Please enter new password")
      .min(6, "Password must be at least 6 characters"),

    confirm_password: Yup.string()
      .required("Please confirm your password")
      .oneOf([Yup.ref("new_password"), null], "Passwords must match"),
  });

  const fields = useFormik({
    initialValues: {
      old_password: "",
      new_password: "",
      confirm_password: "",
    },
    validationSchema: schema,
    onSubmit: handleChangePassword,
  });

  return (
    <div className="mt-10 flex justify-center items-center">
      <div className="">
        <div className="loginCard">
          <h1 className="text-center mb-3 text-[32px] text-[#111827]">
            Change Password
          </h1>
          <div>
            <div className="flex flex-col mb-4">
              <label htmlFor="username" className="mb-2">
                Old Password<span className="danger"> *</span>
              </label>
              <input
                type="text"
                name="old_password"
                id="old_password"
                placeholder="Enter Old Password"
                onChange={fields.handleChange}
                onBlur={fields.handleBlur}
                value={fields.values.old_password}
              />
              <p className="danger">
                {fields.touched.old_password && fields.errors.old_password}
              </p>
            </div>
            <div className="flex flex-col mb-4">
              <label htmlFor="new_password" className="mb-2">
                New Password<span className="danger"> *</span>
              </label>
              <input
                type="text"
                name="new_password"
                id="new_password"
                placeholder="Enter New Password"
                onChange={fields.handleChange}
                onBlur={fields.handleBlur}
                value={fields.values.new_password}
              />
              <p className="danger">
                {fields.touched.new_password && fields.errors.new_password}
              </p>
            </div>
            <div className="flex flex-col mb-10">
              <label htmlFor="confirm_password" className="mb-2">
                Confirm Password<span className="danger"> *</span>
              </label>
              <input
                type="password"
                name="confirm_password"
                id="confirm_password"
                placeholder="Enter Password"
                onChange={fields.handleChange}
                onBlur={fields.handleBlur}
                value={fields.values.confirm_password}
              />
              <p className="danger">
                {fields.touched.confirm_password && fields.errors.confirm_password}
              </p>
            </div>
            <button
              type="submit"
              onClick={fields.handleSubmit}
              className="btn h-8"
            >
              Change Password
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChangePassword;
