import React, { useEffect, useState } from "react";
import { useGetDepartmentListMutation, useGetUsersListMutation } from "../../features/UserSlice";
import { useLoginApiMutation } from "../../features/auth/AuthApiSlice";
import { useFormik } from "formik";
import * as Yup from 'yup';
import { useDispatch } from "react-redux";
import { setUserDetail } from "../../features/auth/AuthSlice";
import { useNavigate } from "react-router-dom";

const Login = () => {
  // const [getDeptList, { isLoading: detpLoad }] = useGetUsersListMutation();
  const [getDeptList, { isLoading: detpLoad }] = useGetDepartmentListMutation();
  const [login, { isLoading: loginLoad }] = useLoginApiMutation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [deptList, setDeptList] = useState();

  const handleLogin = async () => {
    try {
      const res = await login(fields.values);
      console.log(res);
      if (res?.data?.status_code === 200){
        dispatch(setUserDetail(res?.data?.data))
        navigate("/dashboard")
      }
    } catch (error) {
      console.log(error);
    }
  };

  const schema = Yup.object({
    username: Yup.string().required("Please Enter Username"),
    password: Yup.string().required("Please Enter Password"),
  });

  const fields = useFormik({
    initialValues: {
      username: "",
      password: "",
      department: null,
    },
    validationSchema: schema,
    onSubmit: handleLogin,
  });

  const handleDeptData = async () => {
    try {
      const res = await getDeptList();
      setDeptList(res?.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    handleDeptData();
  }, []);

  return (
    <div className="h-lvh flex justify-center items-center">
      <div className="">
        <div className="loginCard">
          <h1 className="text-center mb-3 text-[32px] text-[#111827]">
            Welcome Back
          </h1>
          <p className="text-center text-sm mb-5 text-[#6b7280]">
            Sign in to your account
          </p>
          <div>
            <div className="flex flex-col mb-4">
              <label htmlFor="username" className="mb-2">
                Username<span className="danger"> *</span>
              </label>
              <input
                type="text"
                name="username"
                id="username"
                placeholder="Enter Username"
                onChange={fields.handleChange}
                onBlur={fields.handleBlur}
                value={fields.values.username}
              />
              <p className="danger">
                {fields.touched.username && fields.errors.username}
              </p>
            </div>
            <div className="flex flex-col mb-10">
              <label htmlFor="password" className="mb-2">
                Password<span className="danger"> *</span>
              </label>
              <input
                type="password"
                name="password"
                id="password"
                placeholder="Enter Password"
                onChange={fields.handleChange}
                onBlur={fields.handleBlur}
                value={fields.values.password}
              />
              <p className="danger">
                {fields.touched.password && fields.errors.password}
              </p>
            </div>
            <button type="submit" onClick={fields.handleSubmit} className="btn">
              Sign In
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
